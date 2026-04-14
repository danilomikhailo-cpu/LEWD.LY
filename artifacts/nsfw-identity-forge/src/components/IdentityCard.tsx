import { useState } from "react";
import { motion } from "framer-motion";
import { Identity } from "@/lib/generator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { SiOnlyfans, SiX, SiInstagram, SiLinktree } from "react-icons/si";
import { Copy, Download, Share2, ChevronDown, ChevronUp, DollarSign, Wallet, Star, ExternalLink } from "lucide-react";
import { PaymentDialog } from "./PaymentDialog";

interface IdentityCardProps {
  identity: Identity;
  isSaved?: boolean;
  onSave?: () => void;
  isSaving?: boolean;
  savedId?: string;
  isAuthenticated?: boolean;
  onLoginRequired?: () => void;
}

const SECOND_NUMBER_APPS = [
  { name: "Google Voice", url: "https://voice.google.com", note: "Free" },
  { name: "TextNow", url: "https://www.textnow.com", note: "Free" },
  { name: "TextFree", url: "https://textfree.us", note: "Free" },
  { name: "Talkatone", url: "https://www.talkatone.com", note: "Free" },
  { name: "Burner", url: "https://www.burnerapp.com", note: "Paid" },
  { name: "Hushed", url: "https://hushed.com", note: "Paid" },
  { name: "Sideline", url: "https://www.sideline.com", note: "Paid" },
  { name: "Flyp", url: "https://www.getflyp.com", note: "Paid" },
  { name: "MySudo", url: "https://mysudo.com", note: "Paid" },
  { name: "2ndLine", url: "https://www.2ndline.co", note: "Free/Paid" },
  { name: "TextMe", url: "https://textmeapp.com", note: "Free" },
  { name: "Numero eSIM", url: "https://numero.app", note: "Paid" },
];

const PLATFORM_LINKS = [
  { name: "OnlyFans", url: "https://onlyfans.com/start", icon: SiOnlyfans },
  { name: "Fansly", url: "https://fansly.com/application", icon: ExternalLink },
  { name: "Pornhub ModelHub", url: "https://www.pornhub.com/partners/modelhub", icon: ExternalLink },
  { name: "ManyVids", url: "https://www.manyvids.com/", icon: ExternalLink },
  { name: "Chaturbate", url: "https://chaturbate.com/accounts/register/", icon: ExternalLink },
  { name: "Clips4Sale", url: "https://www.clips4sale.com/", icon: ExternalLink },
  { name: "LoyalFans", url: "https://www.loyalfans.com/", icon: ExternalLink },
  { name: "AVN Stars", url: "https://stars.avn.com/", icon: Star },
  { name: "NiteFlirt", url: "https://www.niteflirt.com/signup", icon: ExternalLink },
  { name: "AdultWork", url: "https://www.adultwork.com/", icon: ExternalLink },
];

export function IdentityCard({ identity, isSaved, onSave, isSaving, savedId, isAuthenticated, onLoginRequired }: IdentityCardProps) {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [paymentAction, setPaymentAction] = useState<"save" | "export" | null>(null);
  const [paidUnlocked, setPaidUnlocked] = useState(false);

  const initial = identity.stageName ? identity.stageName.charAt(0).toUpperCase() : "?";

  const handleCopyText = (text: string, description: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    toast.success(`${description} copied to clipboard`);
  };

  const handleShare = () => {
    if (!savedId) return;
    const url = `${window.location.origin}/identity/${savedId}`;
    navigator.clipboard.writeText(url).catch(() => {});
    toast.success("Profile link copied to clipboard");
  };

  const handleCopyAllLinks = () => {
    const links = [
      `**${identity.stageName}** (@${identity.username})`,
      ``,
      `OnlyFans: ${identity.links.onlyfans}`,
      `Fansly: ${identity.links.fansly}`,
      `Twitter: ${identity.links.twitter}`,
      `Instagram: ${identity.links.instagram}`,
      `Linktree: ${identity.links.linktree}`,
      ``,
      `**Payment**`,
      `CashApp: ${identity.payments.cashapp}`,
      `Venmo: ${identity.payments.venmo}`,
      `PayPal: ${identity.payments.paypal}`,
      `Crypto: ${identity.payments.crypto}`
    ].join('\n');

    navigator.clipboard.writeText(links).catch(() => {});
    toast.success("All links copied as Markdown");
  };

  const doExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(identity, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${identity.username}_identity.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    toast.success("Identity exported as JSON");
  };

  const requirePayment = (action: "save" | "export") => {
    if (!isAuthenticated) {
      onLoginRequired?.();
      return;
    }
    if (paidUnlocked) {
      if (action === "save") onSave?.();
      else doExportJson();
      return;
    }
    setPaymentAction(action);
    setPaymentDialogOpen(true);
  };

  const handlePaymentConfirmed = () => {
    setPaidUnlocked(true);
    if (paymentAction === "save") onSave?.();
    else if (paymentAction === "export") doExportJson();
    setPaymentAction(null);
  };

  return (
    <>
      <PaymentDialog
        open={paymentDialogOpen}
        onOpenChange={setPaymentDialogOpen}
        onConfirm={handlePaymentConfirmed}
        itemLabel="identity"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-lg mx-auto"
      >
        <Card className="relative border-primary/20 bg-card/40 backdrop-blur-xl shadow-[0_0_40px_-15px_rgba(217,70,239,0.15)] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

          <CardContent className="p-6 md:p-8 pt-10 md:pt-12 flex flex-col items-center relative z-10">
            <Avatar className="h-28 w-28 md:h-32 md:w-32 border-2 border-primary shadow-[0_0_20px_-5px_rgba(217,70,239,0.5)] mb-6">
              <AvatarFallback className="bg-background text-primary text-4xl md:text-5xl font-light neon-text">
                {initial}
              </AvatarFallback>
            </Avatar>

            <h2 className="text-3xl md:text-4xl font-bold text-foreground neon-text text-center tracking-tight mb-1">
              {identity.stageName}
            </h2>
            <p className="text-primary font-mono text-sm md:text-base mb-6 tracking-wider">
              @{identity.username}
            </p>

            <div className="flex flex-wrap justify-center gap-2 mb-6 w-full">
              <Badge variant="outline" className="bg-background/50 border-primary/30 text-foreground">
                {identity.gender.charAt(0).toUpperCase() + identity.gender.slice(1)}
              </Badge>
              <Badge variant="outline" className="bg-background/50 border-primary/30 text-foreground">
                {identity.age} y/o
              </Badge>
              <Badge variant="outline" className="bg-background/50 border-primary/30 text-foreground">
                {identity.bodyType}
              </Badge>
              <Badge variant="outline" className="bg-background/50 border-primary/30 text-foreground">
                {identity.height}
              </Badge>
              <Badge variant="outline" className="bg-background/50 border-primary/30 text-foreground">
                {identity.measurements}
              </Badge>
              {identity.cupSize && (
                <Badge variant="outline" className="bg-background/50 border-primary/30 text-foreground">
                  {identity.cupSize} Cup
                </Badge>
              )}
            </div>

            <p className="text-center text-muted-foreground italic text-sm md:text-base mb-6 max-w-sm">
              "{identity.shortBio}"
            </p>

            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {identity.tags.map(tag => (
                <Badge key={tag} className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors cursor-default">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Links Section */}
            <div className="w-full space-y-3 mb-8">
              <Button asChild variant="default" className="w-full h-14 justify-start px-4 md:px-6 bg-primary/10 hover:bg-primary/20 text-foreground border border-primary/30 neon-glow transition-all">
                <a href={identity.links.onlyfans} target="_blank" rel="noopener noreferrer">
                  <SiOnlyfans className="mr-3 h-5 w-5 text-[#00AFF0]" />
                  <span className="flex-1 text-left font-semibold">OnlyFans</span>
                  <span className="text-xs text-muted-foreground hidden sm:inline-block font-mono max-w-[150px] truncate">{identity.links.onlyfans.replace('https://', '')}</span>
                </a>
              </Button>
              <Button asChild variant="default" className="w-full h-14 justify-start px-4 md:px-6 bg-primary/10 hover:bg-primary/20 text-foreground border border-primary/30 neon-glow transition-all">
                <a href={identity.links.fansly} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-3 h-5 w-5 text-[#0091EA]" />
                  <span className="flex-1 text-left font-semibold">Fansly</span>
                  <span className="text-xs text-muted-foreground hidden sm:inline-block font-mono max-w-[150px] truncate">{identity.links.fansly.replace('https://', '')}</span>
                </a>
              </Button>
              <Button asChild variant="default" className="w-full h-14 justify-start px-4 md:px-6 bg-primary/10 hover:bg-primary/20 text-foreground border border-primary/30 transition-all">
                <a href={identity.links.twitter} target="_blank" rel="noopener noreferrer">
                  <SiX className="mr-3 h-5 w-5" />
                  <span className="flex-1 text-left font-semibold">Twitter / X</span>
                  <span className="text-xs text-muted-foreground hidden sm:inline-block font-mono max-w-[150px] truncate">{identity.links.twitter.replace('https://', '')}</span>
                </a>
              </Button>
              <Button asChild variant="default" className="w-full h-14 justify-start px-4 md:px-6 bg-primary/10 hover:bg-primary/20 text-foreground border border-primary/30 transition-all">
                <a href={identity.links.instagram} target="_blank" rel="noopener noreferrer">
                  <SiInstagram className="mr-3 h-5 w-5 text-[#E1306C]" />
                  <span className="flex-1 text-left font-semibold">Instagram</span>
                  <span className="text-xs text-muted-foreground hidden sm:inline-block font-mono max-w-[150px] truncate">{identity.links.instagram.replace('https://', '')}</span>
                </a>
              </Button>
              <Button asChild variant="default" className="w-full h-14 justify-start px-4 md:px-6 bg-primary/10 hover:bg-primary/20 text-foreground border border-primary/30 transition-all">
                <a href={identity.links.linktree} target="_blank" rel="noopener noreferrer">
                  <SiLinktree className="mr-3 h-5 w-5 text-[#43E660]" />
                  <span className="flex-1 text-left font-semibold">Linktree</span>
                  <span className="text-xs text-muted-foreground hidden sm:inline-block font-mono max-w-[150px] truncate">{identity.links.linktree.replace('https://', '')}</span>
                </a>
              </Button>
            </div>

            <Separator className="bg-border/50 mb-8" />

            {/* Payments Section */}
            <div className="w-full mb-8">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
                <DollarSign className="h-4 w-4" /> Payment Portals
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button onClick={() => handleCopyText(identity.payments.cashapp, 'CashApp link')} variant="outline" className="h-12 bg-background border-border hover:bg-muted hover:border-primary/50 justify-start">
                  <DollarSign className="mr-2 h-4 w-4 text-[#00D632]" />
                  <span className="flex-1 text-left">CashApp</span>
                </Button>
                <Button onClick={() => handleCopyText(identity.payments.venmo, 'Venmo link')} variant="outline" className="h-12 bg-background border-border hover:bg-muted hover:border-primary/50 justify-start">
                  <DollarSign className="mr-2 h-4 w-4 text-[#008CFF]" />
                  <span className="flex-1 text-left">Venmo</span>
                </Button>
                <Button onClick={() => handleCopyText(identity.payments.paypal, 'PayPal link')} variant="outline" className="h-12 bg-background border-border hover:bg-muted hover:border-primary/50 justify-start">
                  <DollarSign className="mr-2 h-4 w-4 text-[#00457C]" />
                  <span className="flex-1 text-left">PayPal</span>
                </Button>
                <Button onClick={() => handleCopyText(identity.payments.crypto, 'Crypto address')} variant="outline" className="h-12 bg-background border-border hover:bg-muted hover:border-primary/50 justify-start overflow-hidden">
                  <Wallet className="mr-2 h-4 w-4 text-[#F7931A]" />
                  <span className="flex-1 text-left truncate">Crypto Wallet</span>
                </Button>
              </div>
            </div>

            {/* Real Platforms Section */}
            <div className="w-full mb-4 p-5 rounded-lg border border-primary/20 bg-primary/5">
              <h3 className="text-sm font-bold text-primary mb-1">Want to become a real creator?</h3>
              <p className="text-xs text-muted-foreground mb-4">Get started on these platforms:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PLATFORM_LINKS.map(platform => (
                  <Button key={platform.name} asChild variant="outline" size="sm" className="h-9 justify-start text-xs border-primary/20 hover:border-primary/50 hover:bg-primary/10">
                    <a href={platform.url} target="_blank" rel="noopener noreferrer">
                      <platform.icon className="mr-2 h-3 w-3 opacity-70" />
                      <span className="truncate">{platform.name}</span>
                    </a>
                  </Button>
                ))}
              </div>
            </div>

            {/* Second Number Apps Section */}
            <div className="w-full mb-8 p-5 rounded-lg border border-blue-500/20 bg-blue-500/5">
              <h3 className="text-sm font-bold text-blue-400 mb-1">Get a Verification Number</h3>
              <p className="text-xs text-muted-foreground mb-4">Buy or get a free second phone number for account verification:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SECOND_NUMBER_APPS.map(app => (
                  <Button key={app.name} asChild variant="outline" size="sm" className="h-9 justify-start text-xs border-blue-500/20 hover:border-blue-500/50 hover:bg-blue-500/10">
                    <a href={app.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-3 w-3 opacity-70 text-blue-400" />
                      <span className="truncate flex-1">{app.name}</span>
                      <span className="ml-auto text-[10px] text-muted-foreground shrink-0">{app.note}</span>
                    </a>
                  </Button>
                ))}
              </div>
            </div>

            <Separator className="bg-border/50 mb-6" />

            {/* About Section */}
            <Collapsible open={aboutOpen} onOpenChange={setAboutOpen} className="w-full mb-8">
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full justify-between h-12 text-muted-foreground hover:text-foreground hover:bg-muted/50">
                  <span className="font-semibold">About Me</span>
                  {aboutOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-4 text-sm text-muted-foreground leading-relaxed space-y-4">
                {identity.aboutMe.split('\n\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </CollapsibleContent>
            </Collapsible>

            {/* Actions */}
            <div className="w-full flex flex-col gap-3">
              {!isSaved && onSave && (
                <Button
                  onClick={() => requirePayment("save")}
                  disabled={isSaving}
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-[0_0_20px_-5px_rgba(217,70,239,0.5)]"
                >
                  {isSaving ? "Saving..." : paidUnlocked ? "Save & Get Shareable Link" : "Pay $12.99 & Save Identity"}
                </Button>
              )}

              {savedId && isSaved && (
                <div className="w-full p-3 rounded-md border border-primary/30 bg-primary/10 flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-primary truncate flex-1 pl-2">
                    {`${window.location.origin}/identity/${savedId}`}
                  </span>
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-primary hover:bg-primary/20" onClick={handleShare}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              )}

              <div className="flex gap-2 w-full">
                <Button onClick={handleCopyAllLinks} variant="secondary" className="flex-1 text-xs bg-secondary/80 hover:bg-secondary border border-border">
                  <Copy className="mr-2 h-3.5 w-3.5" /> Copy Links
                </Button>
                <Button onClick={() => requirePayment("export")} variant="secondary" className="flex-1 text-xs bg-secondary/80 hover:bg-secondary border border-border">
                  <Download className="mr-2 h-3.5 w-3.5" /> Export JSON
                </Button>
                {isSaved && savedId && (
                  <Button onClick={handleShare} variant="secondary" className="flex-1 text-xs bg-secondary/80 hover:bg-secondary border border-border">
                    <Share2 className="mr-2 h-3.5 w-3.5" /> Share
                  </Button>
                )}
              </div>
            </div>

          </CardContent>
        </Card>
      </motion.div>
    </>
  );
}
