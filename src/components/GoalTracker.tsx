import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Trash2, Plus } from "lucide-react";
import { Goal } from "@/lib/storage";
import { toast } from "sonner";

interface GoalTrackerProps {
  goals: Goal[];
  onAddGoal: (goal: Omit<Goal, "id">) => void;
  onUpdateGoal: (id: string, currentAmount: number) => void;
  onDeleteGoal: (id: string) => void;
}

const GoalTracker = ({ goals, onAddGoal, onUpdateGoal, onDeleteGoal }: GoalTrackerProps) => {
  const [goalName, setGoalName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [addAmounts, setAddAmounts] = useState<{ [key: string]: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!goalName || !targetAmount) {
      toast.error("Please fill in all fields");
      return;
    }

    const target = parseFloat(targetAmount);
    if (isNaN(target) || target <= 0) {
      toast.error("Please enter a valid target amount");
      return;
    }

    onAddGoal({
      name: goalName,
      targetAmount: target,
      currentAmount: 0,
      date: new Date().toISOString(),
    });

    setGoalName("");
    setTargetAmount("");
    toast.success("Goal added successfully");
  };

  const handleAddToGoal = (goalId: string) => {
    const amount = parseFloat(addAmounts[goalId] || "0");
    if (isNaN(amount) || amount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    onUpdateGoal(goalId, amount);
    setAddAmounts({ ...addAmounts, [goalId]: "" });
    toast.success("Amount added to goal");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Create New Goal</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="goal-name">Goal Name</Label>
                <Input
                  id="goal-name"
                  type="text"
                  placeholder="e.g., Buy Laptop"
                  value={goalName}
                  onChange={(e) => setGoalName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="target-amount">Target Amount (₹)</Label>
                <Input
                  id="target-amount"
                  type="number"
                  placeholder="50000"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  step="0.01"
                  min="0"
                />
              </div>
            </div>
            <Button type="submit" className="w-full">Create Goal</Button>
          </form>
        </CardContent>
      </Card>

      {goals.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <p className="text-muted-foreground text-center">No goals set yet. Create your first savings goal!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {goals.map((goal) => {
            const progress = (goal.currentAmount / goal.targetAmount) * 100;
            const isComplete = goal.currentAmount >= goal.targetAmount;

            return (
              <Card key={goal.id} className={isComplete ? "border-success bg-success/5" : ""}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg font-bold">{goal.name}</CardTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      onDeleteGoal(goal.id);
                      toast.success("Goal deleted");
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{Math.min(progress, 100).toFixed(1)}%</span>
                    </div>
                    <Progress value={Math.min(progress, 100)} className="h-3" />
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-success">₹{goal.currentAmount.toLocaleString()}</span>
                      <span className="text-muted-foreground">/ ₹{goal.targetAmount.toLocaleString()}</span>
                    </div>
                  </div>

                  {isComplete ? (
                    <Card className="bg-success/10 border-success">
                      <CardContent className="py-3 text-center">
                        <p className="text-success font-semibold">🎉 Goal Achieved!</p>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        placeholder="Add amount"
                        value={addAmounts[goal.id] || ""}
                        onChange={(e) => setAddAmounts({ ...addAmounts, [goal.id]: e.target.value })}
                        step="0.01"
                        min="0"
                      />
                      <Button onClick={() => handleAddToGoal(goal.id)} size="icon">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default GoalTracker;
