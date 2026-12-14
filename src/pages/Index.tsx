import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutDashboard, TrendingDown, TrendingUp, Target, Wallet, Lightbulb } from "lucide-react";
import Dashboard from "@/components/Dashboard";
import ExpenseTracker from "@/components/ExpenseTracker";
import IncomeTracker from "@/components/IncomeTracker";
import BudgetPlanner from "@/components/BudgetPlanner";
import GoalTracker from "@/components/GoalTracker";
import InvestmentAdvice from "@/components/InvestmentAdvice";
import {
  Expense,
  Income,
  Goal,
  getExpenses,
  saveExpenses,
  getIncomes,
  saveIncomes,
  getGoals,
  saveGoals,
  getBudget,
  saveBudget,
  getRiskProfile,
  saveRiskProfile,
} from "@/lib/storage";

const Index = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [budget, setBudget] = useState(0);
  const [riskProfile, setRiskProfile] = useState<"conservative" | "balanced" | "aggressive">("balanced");

  useEffect(() => {
    setExpenses(getExpenses());
    setIncomes(getIncomes());
    setGoals(getGoals());
    setBudget(getBudget().monthlyBudget);
    setRiskProfile(getRiskProfile().profile);
  }, []);

  const handleAddExpense = (expense: Omit<Expense, "id">) => {
    const newExpense = { ...expense, id: Date.now().toString() };
    const updated = [...expenses, newExpense];
    setExpenses(updated);
    saveExpenses(updated);
  };

  const handleDeleteExpense = (id: string) => {
    const updated = expenses.filter((exp) => exp.id !== id);
    setExpenses(updated);
    saveExpenses(updated);
  };

  const handleAddIncome = (income: Omit<Income, "id">) => {
    const newIncome = { ...income, id: Date.now().toString() };
    const updated = [...incomes, newIncome];
    setIncomes(updated);
    saveIncomes(updated);
  };

  const handleDeleteIncome = (id: string) => {
    const updated = incomes.filter((inc) => inc.id !== id);
    setIncomes(updated);
    saveIncomes(updated);
  };

  const handleAddGoal = (goal: Omit<Goal, "id">) => {
    const newGoal = { ...goal, id: Date.now().toString() };
    const updated = [...goals, newGoal];
    setGoals(updated);
    saveGoals(updated);
  };

  const handleUpdateGoal = (id: string, amount: number) => {
    const updated = goals.map((goal) =>
      goal.id === id ? { ...goal, currentAmount: goal.currentAmount + amount } : goal
    );
    setGoals(updated);
    saveGoals(updated);
  };

  const handleDeleteGoal = (id: string) => {
    const updated = goals.filter((goal) => goal.id !== id);
    setGoals(updated);
    saveGoals(updated);
  };

  const handleSetBudget = (newBudget: number) => {
    setBudget(newBudget);
    saveBudget({ monthlyBudget: newBudget });
  };

  const handleSetRiskProfile = (profile: "conservative" | "balanced" | "aggressive") => {
    setRiskProfile(profile);
    saveRiskProfile({ profile });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-primary">Financial Advisor</h1>
          <p className="text-muted-foreground mt-1">Manage your finances with confidence</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 h-auto">
            <TabsTrigger value="dashboard" className="flex items-center gap-2 py-3">
              <LayoutDashboard className="h-4 w-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="expenses" className="flex items-center gap-2 py-3">
              <TrendingDown className="h-4 w-4" />
              <span className="hidden sm:inline">Expenses</span>
            </TabsTrigger>
            <TabsTrigger value="income" className="flex items-center gap-2 py-3">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Income</span>
            </TabsTrigger>
            <TabsTrigger value="budget" className="flex items-center gap-2 py-3">
              <Wallet className="h-4 w-4" />
              <span className="hidden sm:inline">Budget</span>
            </TabsTrigger>
            <TabsTrigger value="goals" className="flex items-center gap-2 py-3">
              <Target className="h-4 w-4" />
              <span className="hidden sm:inline">Goals</span>
            </TabsTrigger>
            <TabsTrigger value="advice" className="flex items-center gap-2 py-3">
              <Lightbulb className="h-4 w-4" />
              <span className="hidden sm:inline">Advice</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard expenses={expenses} incomes={incomes} budget={budget} />
          </TabsContent>

          <TabsContent value="expenses">
            <ExpenseTracker
              expenses={expenses}
              onAddExpense={handleAddExpense}
              onDeleteExpense={handleDeleteExpense}
            />
          </TabsContent>

          <TabsContent value="income">
            <IncomeTracker
              incomes={incomes}
              onAddIncome={handleAddIncome}
              onDeleteIncome={handleDeleteIncome}
            />
          </TabsContent>

          <TabsContent value="budget">
            <BudgetPlanner
              budget={budget}
              expenses={expenses}
              onSetBudget={handleSetBudget}
            />
          </TabsContent>

          <TabsContent value="goals">
            <GoalTracker
              goals={goals}
              onAddGoal={handleAddGoal}
              onUpdateGoal={handleUpdateGoal}
              onDeleteGoal={handleDeleteGoal}
            />
          </TabsContent>

          <TabsContent value="advice">
            <InvestmentAdvice
              riskProfile={riskProfile}
              onSetRiskProfile={handleSetRiskProfile}
              expenses={expenses}
              incomes={incomes}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;
