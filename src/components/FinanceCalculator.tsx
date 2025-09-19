import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Calculator, TrendingUp } from "lucide-react";
import { vehicleService } from "@/services/vehicleService";
import { FinanceQuote } from "@/types/vehicle";
import { useToast } from "@/hooks/use-toast";

interface FinanceCalculatorProps {
  vehiclePrice: number;
}

export const FinanceCalculator = ({ vehiclePrice }: FinanceCalculatorProps) => {
  const { toast } = useToast();
  const [deposit, setDeposit] = useState(Math.round(vehiclePrice * 0.1)); // 10% default
  const [term, setTerm] = useState(60); // 60 months default
  const [quote, setQuote] = useState<FinanceQuote | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const calculateFinance = async () => {
    if (deposit < 0 || deposit >= vehiclePrice) {
      toast({
        title: "Invalid Deposit",
        description: "Deposit must be between $0 and the vehicle price.",
        variant: "destructive",
      });
      return;
    }

    if (term < 1 || term > 84) {
      toast({
        title: "Invalid Term",
        description: "Term must be between 1 and 84 months.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const financeQuote = await vehicleService.calculateFinance(
        vehiclePrice,
        deposit,
        term
      );
      setQuote(financeQuote);
    } catch (error) {
      toast({
        title: "Calculation Error",
        description: "Failed to calculate finance quote. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate initial quote on load
  useEffect(() => {
    calculateFinance();
  }, [vehiclePrice]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <Card className="shadow-card bg-gradient-card border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-automotive-dark">
          <Calculator className="h-5 w-5" />
          Finance Calculator
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="deposit" className="text-automotive-medium">
              Deposit Amount
            </Label>
            <Input
              id="deposit"
              type="number"
              value={deposit}
              onChange={(e) => setDeposit(Number(e.target.value))}
              className="text-lg"
              placeholder="Enter deposit amount"
            />
            <p className="text-sm text-muted-foreground">
              Default: {Math.round((deposit / vehiclePrice) * 100)}% of vehicle
              price
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="term" className="text-automotive-medium">
              Loan Term (Months)
            </Label>
            <Input
              id="term"
              type="number"
              value={term}
              onChange={(e) => setTerm(Number(e.target.value))}
              className="text-lg"
              placeholder="Enter loan term"
              min="1"
              max="84"
            />
            <p className="text-sm text-muted-foreground">
              Typically 12-84 months
            </p>
          </div>
        </div>

        <Button
          onClick={calculateFinance}
          className="w-full bg-gradient-primary hover:opacity-90"
          size="lg"
          disabled={isLoading}
        >
          {isLoading ? "Calculating..." : "Recalculate"}
        </Button>

        {quote && (
          <>
            <Separator />
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-automotive-dark flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Finance Quote
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-automotive-medium">
                      Vehicle Price:
                    </span>
                    <span className="font-semibold text-automotive-dark">
                      {formatCurrency(quote.onTheRoadPrice)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-automotive-medium">Deposit:</span>
                    <span className="font-semibold text-automotive-dark">
                      {formatCurrency(quote.totalDeposit)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-automotive-medium">
                      Amount Financed:
                    </span>
                    <span className="font-semibold text-automotive-dark">
                      {formatCurrency(quote.totalAmountOfCredit)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-automotive-medium">Term:</span>
                    <span className="font-semibold text-automotive-dark">
                      {quote.numberOfMonthlyPayments} months
                    </span>
                  </div>

                  <div className="bg-primary/10 p-4 rounded-lg">
                    <div className="text-center">
                      <p className="text-sm text-automotive-medium mb-1">
                        Monthly Payment
                      </p>
                      <p className="text-2xl font-bold text-primary">
                        {formatCurrency(quote.monthlyPayment)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};
