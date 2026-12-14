import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { AlertCircle, TrendingUp, Shield, Zap } from "lucide-react";
import { Expense, Income } from "@/lib/storage";

interface InvestmentAdviceProps {
  riskProfile: "conservative" | "balanced" | "aggressive";
  onSetRiskProfile: (profile: "conservative" | "balanced" | "aggressive") => void;
  expenses: Expense[];
  incomes: Income[];
}

const InvestmentAdvice = ({ riskProfile, onSetRiskProfile, expenses, incomes }: InvestmentAdviceProps) => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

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

  const recommendations = {
    conservative: [
      { name: "Fixed Deposits (FD)", description: "Safe returns of 6-7% per annum", icon: Shield },
      { name: "Public Provident Fund (PPF)", description: "Government-backed, tax-free returns", icon: Shield },
      { name: "Debt Mutual Funds", description: "Low risk, steady returns of 7-9%", icon: Shield },
      { name: "Government Bonds", description: "Secure investment with fixed returns", icon: Shield },
    ],
    balanced: [
      { name: "Balanced Mutual Funds", description: "Mix of equity and debt, 10-12% returns", icon: TrendingUp },
      { name: "Index Funds", description: "Track market indices, diversified portfolio", icon: TrendingUp },
      { name: "Systematic Investment Plans (SIP)", description: "Disciplined investing in mutual funds", icon: TrendingUp },
      { name: "Corporate Bonds", description: "Higher returns than FD, moderate risk", icon: TrendingUp },
    ],
    aggressive: [
      { name: "Equity Mutual Funds", description: "High growth potential, 15-18% returns", icon: Zap },
      { name: "Direct Stocks", description: "Invest in individual companies, high returns", icon: Zap },
      { name: "Small Cap Funds", description: "High risk, high reward investment", icon: Zap },
      { name: "Sectoral Funds", description: "Focused on specific sectors, aggressive growth", icon: Zap },
    ],
  };

  return (
    <div className="space-y-6">
      {savings < 5000 && savings > 0 && (
        <Card className="bg-warning/10 border-warning">
          <CardContent className="pt-6 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-warning">Emergency Fund Warning</p>
              <p className="text-sm text-muted-foreground">
                Your savings are below ₹5,000. It's recommended to build an emergency fund of at least 3-6 months of expenses before investing.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Select Your Risk Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={riskProfile} onValueChange={(value) => onSetRiskProfile(value as any)}>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                <RadioGroupItem value="conservative" id="conservative" />
                <Label htmlFor="conservative" className="cursor-pointer flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="h-4 w-4 text-primary" />
                    <span className="font-semibold">Conservative</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Low risk, stable returns. Suitable for risk-averse investors.
                  </p>
                </Label>
              </div>

              <div className="flex items-start space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                <RadioGroupItem value="balanced" id="balanced" />
                <Label htmlFor="balanced" className="cursor-pointer flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="font-semibold">Balanced</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Moderate risk with balanced growth. Good for long-term investors.
                  </p>
                </Label>
              </div>

              <div className="flex items-start space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                <RadioGroupItem value="aggressive" id="aggressive" />
                <Label htmlFor="aggressive" className="cursor-pointer flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="h-4 w-4 text-primary" />
                    <span className="font-semibold">Aggressive</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    High risk, high returns. For experienced investors seeking growth.
                  </p>
                </Label>
              </div>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recommended Investments for {riskProfile.charAt(0).toUpperCase() + riskProfile.slice(1)} Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations[riskProfile].map((rec) => {
              const Icon = rec.icon;
              return (
                <div key={rec.name} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-start gap-3">
                    <Icon className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold mb-1">{rec.name}</h4>
                      <p className="text-sm text-muted-foreground">{rec.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-primary/5 border-primary">
        <CardContent className="pt-6">
          <h4 className="font-semibold mb-2">💡 Investment Tips</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Always maintain an emergency fund before investing</li>
            <li>• Diversify your portfolio to minimize risk</li>
            <li>• Start with SIPs for disciplined investing</li>
            <li>• Invest for long-term (5+ years) for better returns</li>
            <li>• Review your portfolio quarterly and rebalance if needed</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default InvestmentAdvice;
