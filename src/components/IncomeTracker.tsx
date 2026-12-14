import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2 } from "lucide-react";
import { Income } from "@/lib/storage";
import { toast } from "sonner";

interface IncomeTrackerProps {
  incomes: Income[];
  onAddIncome: (income: Omit<Income, "id">) => void;
  onDeleteIncome: (id: string) => void;
}

const sources = ["Salary", "Freelance", "Business", "Investment", "Gift", "Other"];

const IncomeTracker = ({ incomes, onAddIncome, onDeleteIncome }: IncomeTrackerProps) => {
  const [amount, setAmount] = useState("");
  const [source, setSource] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !source) {
      toast.error("Please fill in all required fields");
      return;
    }

    const incomeAmount = parseFloat(amount);
    if (isNaN(incomeAmount) || incomeAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    onAddIncome({
      amount: incomeAmount,
      source,
      note,
      date: new Date().toISOString(),
    });

    setAmount("");
    setSource("");
    setNote("");
    toast.success("Income added successfully");
  };

  const sortedIncomes = [...incomes].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Income</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="income-amount">Amount (₹) *</Label>
                <Input
                  id="income-amount"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  step="0.01"
                  min="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="source">Source *</Label>
                <Select value={source} onValueChange={setSource}>
                  <SelectTrigger id="source">
                    <SelectValue placeholder="Select source" />
                  </SelectTrigger>
                  <SelectContent>
                    {sources.map((src) => (
                      <SelectItem key={src} value={src}>
                        {src}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="income-note">Note</Label>
              <Input
                id="income-note"
                type="text"
                placeholder="Add a note (optional)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">Add Income</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Income History</CardTitle>
        </CardHeader>
        <CardContent>
          {sortedIncomes.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No income recorded yet</p>
          ) : (
            <div className="space-y-3">
              {sortedIncomes.map((income) => (
                <div
                  key={income.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-muted-foreground bg-secondary px-2 py-1 rounded">
                        {income.source}
                      </span>
                      <span className="text-lg font-bold text-success">₹{income.amount.toLocaleString()}</span>
                    </div>
                    {income.note && <p className="text-sm text-muted-foreground mt-1">{income.note}</p>}
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(income.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      onDeleteIncome(income.id);
                      toast.success("Income deleted");
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default IncomeTracker;
