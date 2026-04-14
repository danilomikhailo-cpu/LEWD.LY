import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { DollarSign, Copy } from "lucide-react";
import { toast } from "sonner";

const OWNER_PAYMENTS = {
  cashapp: "$YourCashAppHandle",
  venmo: "@YourVenmoHandle",
  paypal: "paypal.me/YourPayPalHandle",
};

export function PayButton() {
  const [open, setOpen] = useState(false);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    toast.success(`${label} copied!`);
  };

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/40 font-bold shadow-[0_0_15px_-5px_rgba(217,70,239,0.5)] transition-all"
        size="sm"
      >
        <DollarSign className="h-4 w-4 mr-1" />
        Pay Me $12.99
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border border-primary/30 shadow-[0_0_40px_-10px_rgba(217,70,239,0.3)] max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-lg font-black tracking-tight neon-text flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              Send Payment
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Send <span className="font-bold text-foreground">$12.99</span> to unlock each identity you generate.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-3 py-2">
            {[
              { label: "CashApp", value: OWNER_PAYMENTS.cashapp, color: "#00D632" },
              { label: "Venmo", value: OWNER_PAYMENTS.venmo, color: "#008CFF" },
              { label: "PayPal", value: OWNER_PAYMENTS.paypal, color: "#00457C" },
            ].map(({ label, value, color }) => (
              <div key={label} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" style={{ color }} />
                  <div>
                    <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{label}</p>
                    <p className="text-sm font-bold text-foreground">{value}</p>
                  </div>
                </div>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => handleCopy(value, label)}>
                  <Copy className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
