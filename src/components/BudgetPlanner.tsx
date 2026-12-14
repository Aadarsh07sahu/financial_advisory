import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, CheckCircle } from "lucide-react";
import { Expense } from "@/lib/storage";
import { toast } from "sonner";

interface BudgetPlannerProps {
  budget: number;
  expenses: Expense[];
  onSetBudget: (budget: number) => void;
}

const BudgetPlanner = ({ budget, expenses, onSetBudget }: BudgetPlannerProps) => {
  const [budgetInput, setBudgetInput] = useState(budget.toString());
  const [hasShown80Alert, setHasShown80Alert] = useState(false);
  const [hasShown100Alert, setHasShown100Alert] = useState(false);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyExpenses = expenses.filter((exp) => {
    const expDate = new Date(exp.date);
    return expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear;
  });

  const totalExpense = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const budgetUsage = budget > 0 ? (totalExpense / budget) * 100 : 0;
  const remaining = budget - totalExpense;

  useEffect(() => {
    if (budget > 0) {
      if (budgetUsage >= 100 && !hasShown100Alert) {
        toast.error("⚠️ Budget Exceeded! You've spent more than your monthly budget.", {
          duration: 5000,
        });
        setHasShown100Alert(true);
        setHasShown80Alert(true);
      } else if (budgetUsage >= 80 && budgetUsage < 100 && !hasShown80Alert) {
        toast.warning("🔔 Warning: You've used 80% of your monthly budget!", {
          duration: 5000,
        });
        setHasShown80Alert(true);
      }
    }
  }, [budgetUsage, budget, hasShown80Alert, hasShown100Alert]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newBudget = parseFloat(budgetInput);
    if (isNaN(newBudget) || newBudget <= 0) {
      toast.error("Please enter a valid budget amount");
      return;
    }

    onSetBudget(newBudget);
    setHasShown80Alert(false);
    setHasShown100Alert(false);
    toast.success("Budget updated successfully");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Set Monthly Budget</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="budget">Monthly Budget (₹)</Label>
              <Input
                id="budget"
                type="number"
                placeholder="Enter your monthly budget"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                step="0.01"
                min="0"
              />
            </div>
            <Button type="submit" className="w-full">Update Budget</Button>
          </form>
        </CardContent>
      </Card>

      {budget > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Budget Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Budget Usage</span>
                <span className="font-medium">{budgetUsage.toFixed(1)}%</span>
              </div>
              <Progress 
                value={Math.min(budgetUsage, 100)} 
                className="h-3"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Budget</p>
                <p className="text-2xl font-bold">₹{budget.toLocaleString()}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Spent</p>
                <p className="text-2xl font-bold text-expense">₹{totalExpense.toLocaleString()}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Remaining</p>
                <p className={`text-2xl font-bold ${remaining >= 0 ? "text-success" : "text-expense"}`}>
                  ₹{remaining.toLocaleString()}
                </p>
              </div>
            </div>

            {budgetUsage >= 100 && (
              <Card className="bg-destructive/10 border-destructive">
                <CardContent className="pt-6 flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-destructive">Budget Exceeded!</p>
                    <p className="text-sm text-muted-foreground">
                      You've spent ₹{(totalExpense - budget).toLocaleString()} more than your budget this month.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {budgetUsage >= 80 && budgetUsage < 100 && (
              <Card className="bg-warning/10 border-warning">
                <CardContent className="pt-6 flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-warning">Budget Warning</p>
                    <p className="text-sm text-muted-foreground">
                      You've used {budgetUsage.toFixed(1)}% of your monthly budget. Consider reducing spending.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {budgetUsage < 80 && budgetUsage > 0 && (
              <Card className="bg-success/10 border-success">
                <CardContent className="pt-6 flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-success">On Track!</p>
                    <p className="text-sm text-muted-foreground">
                      You're managing your budget well. Keep it up!
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BudgetPlanner;
