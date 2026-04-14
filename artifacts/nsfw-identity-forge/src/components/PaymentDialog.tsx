import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DollarSign, CheckCircle2, Copy } from "lucide-react";
import { toast } from "sonner";

const OWNER_PAYMENTS = {
  cashapp: "$YourCashAppHandle",
  venmo: "@YourVenmoHandle",
  paypal: "paypal.me/YourPayPalHandle",
};

const PRICE = "$12.99";

interface PaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  itemLabel?: string;
}

export function PaymentDialog({ open, onOpenChange, onConfirm, itemLabel = "identity" }: PaymentDialogProps) {
  const [step, setStep] = useState<"pay" | "confirm">("pay");

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    toast.success(`${label} copied to clipboard`);
  };

  const handleConfirm = () => {
    onConfirm();
    onOpenChange(false);
    setStep("pay");
    toast.success("Payment confirmed — enjoy your identity!");
  };

  const handleClose = (val: boolean) => {
    onOpenChange(val);
    if (!val) setStep("pay");
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-card border border-primary/30 shadow-[0_0_40px_-10px_rgba(217,70,239,0.3)] max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-black tracking-tight neon-text flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-primary" />
            Unlock This {itemLabel.charAt(0).toUpperCase() + itemLabel.slice(1)}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            A one-time payment is required to save and share this identity.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-5 py-2">
          <div className="flex items-center justify-center">
            <div className="text-5xl font-black text-primary neon-text tracking-tighter">
              {PRICE}
            </div>
            <Badge variant="outline" className="ml-3 border-primary/30 text-muted-foreground self-end mb-1">
              per identity
            </Badge>
          </div>

          <Separator className="bg-border/50" />

          {step === "pay" && (
            <>
              <p className="text-sm text-muted-foreground text-center">
                Send <span className="font-bold text-foreground">{PRICE}</span> to any of the payment methods below, then click "I've Paid."
              </p>

              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-[#00D632]" />
                    <div>
                      <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">CashApp</p>
                      <p className="text-sm font-bold text-foreground">{OWNER_PAYMENTS.cashapp}</p>
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => handleCopy(OWNER_PAYMENTS.cashapp, "CashApp handle")}>
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-[#008CFF]" />
                    <div>
                      <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Venmo</p>
                      <p className="text-sm font-bold text-foreground">{OWNER_PAYMENTS.venmo}</p>
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => handleCopy(OWNER_PAYMENTS.venmo, "Venmo handle")}>
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-[#00457C]" />
                    <div>
                      <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">PayPal</p>
                      <p className="text-sm font-bold text-foreground">{OWNER_PAYMENTS.paypal}</p>
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => handleCopy(OWNER_PAYMENTS.paypal, "PayPal link")}>
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              <Button
                onClick={() => setStep("confirm")}
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-[0_0_20px_-5px_rgba(217,70,239,0.5)]"
              >
                I've Paid — Continue
              </Button>

              <Button variant="ghost" className="w-full text-muted-foreground text-xs" onClick={() => handleClose(false)}>
                Cancel
              </Button>
            </>
          )}

          {step === "confirm" && (
            <div className="flex flex-col items-center gap-5 py-4 text-center">
              <CheckCircle2 className="h-16 w-16 text-primary drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]" />
              <div>
                <p className="text-lg font-bold text-foreground">Thanks for your payment!</p>
                <p className="text-sm text-muted-foreground mt-1">Click below to unlock and save your identity.</p>
              </div>
              <Button
                onClick={handleConfirm}
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-[0_0_20px_-5px_rgba(217,70,239,0.5)]"
              >
                Unlock Identity
              </Button>
              <Button variant="ghost" className="text-xs text-muted-foreground" onClick={() => setStep("pay")}>
                Go back
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
