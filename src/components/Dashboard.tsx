import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, PiggyBank, Wallet } from "lucide-react";
import { Expense, Income } from "@/lib/storage";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface DashboardProps {
  expenses: Expense[];
  incomes: Income[];
  budget: number;
}

const Dashboard = ({ expenses, incomes, budget }: DashboardProps) => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  // Filter current month data
  const monthlyExpenses = expenses.filter((exp) => {
    const expDate = new Date(exp.date);
    return expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear;
  });

  const monthlyIncomes = incomes.filter((inc) => {
    const incDate = new Date(inc.date);
    return incDate.getMonth() === currentMonth && incDate.getFullYear() === currentYear;
  });

  const totalExpense = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const totalIncome = monthlyIncomes.reduce((sum, inc) => sum + inc.amount, 0);
  const savings = totalIncome - totalExpense;

  // Category breakdown
  const categoryData: { [key: string]: number } = {};
  monthlyExpenses.forEach((exp) => {
    categoryData[exp.category] = (categoryData[exp.category] || 0) + exp.amount;
  });

  const chartData = {
    labels: Object.keys(categoryData),
    datasets: [
      {
        data: Object.values(categoryData),
        backgroundColor: [
          "hsl(188, 85%, 47%)",
          "hsl(142, 71%, 45%)",
          "hsl(38, 92%, 50%)",
          "hsl(280, 67%, 60%)",
          "hsl(340, 82%, 52%)",
        ],
        borderWidth: 0,
      },
    ],
  };

  const budgetUsage = budget > 0 ? (totalExpense / budget) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">₹{totalIncome.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-expense" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-expense">₹{totalExpense.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Savings</CardTitle>
            <PiggyBank className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${savings >= 0 ? "text-success" : "text-expense"}`}>
              ₹{savings.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Usage</CardTitle>
            <Wallet className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{budgetUsage.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">of ₹{budget.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      {savings > 0 && (
        <Card className="bg-success/10 border-success">
          <CardContent className="pt-6">
            <p className="text-success font-semibold text-lg">
              🎉 Great job! You saved ₹{savings.toLocaleString()} this month.
            </p>
          </CardContent>
        </Card>
      )}

      {savings < 0 && (
        <Card className="bg-expense/10 border-expense">
          <CardContent className="pt-6">
            <p className="text-expense font-semibold text-lg">
              ⚠️ You spent ₹{Math.abs(savings).toLocaleString()} more than your income this month.
            </p>
          </CardContent>
        </Card>
      )}

      {Object.keys(categoryData).length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Expenses by Category</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <div className="w-full max-w-md">
              <Doughnut data={chartData} options={{ maintainAspectRatio: true }} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;
