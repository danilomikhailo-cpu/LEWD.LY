import { Identity } from "@/lib/generator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, ExternalLink, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface IdentityCardProps {
  identity: Identity;
}

export function IdentityCard({ identity }: IdentityCardProps) {
  const copyAllLinks = () => {
    const text = `
## Platform Links
- [OnlyFans](${identity.links.onlyfans})
- [Fansly](${identity.links.fansly})
- [Twitter/X](${identity.links.twitter})
- [Instagram](${identity.links.instagram})
- [Linktree](${identity.links.linktree})

## Payment Links
- [CashApp](${identity.payments.cashapp})
- [Venmo](${identity.payments.venmo})
- [PayPal](${identity.payments.paypal})
- [Crypto Wallet](${identity.payments.crypto})
    `.trim();

    navigator.clipboard.writeText(text);
    toast.success("Links copied to clipboard in markdown format!");
  };

  const exportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(identity, null, 2));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${identity.username}_identity.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    toast.success("Identity exported as JSON!");
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
      <Card className="neon-border bg-card/80 backdrop-blur-xl border-2 overflow-hidden shadow-2xl relative">
        {/* Glow effect background */}
        <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
        
        <CardHeader className="border-b border-border/50 pb-6 relative">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <CardTitle className="text-4xl font-black tracking-tight neon-text uppercase mb-2">
                {identity.stageName}
              </CardTitle>
              <div className="text-muted-foreground font-mono text-sm tracking-wider">
                AKA {identity.legalName} * @{identity.username}
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={copyAllLinks} className="border-primary/50 hover:bg-primary/20 transition-colors">
                <LinkIcon className="w-4 h-4 mr-2 text-primary" />
                Copy All Links
              </Button>
              <Button variant="outline" size="sm" onClick={exportJson} className="border-primary/50 hover:bg-primary/20 transition-colors">
                <Download className="w-4 h-4 mr-2 text-primary" />
                Export JSON
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Stats Column */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Vitals</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between border-b border-border/50 pb-1">
                  <dt className="text-muted-foreground">Age</dt>
                  <dd className="font-mono">{identity.age}</dd>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-1">
                  <dt className="text-muted-foreground">Gender</dt>
                  <dd className="font-mono capitalize">{identity.gender}</dd>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-1">
                  <dt className="text-muted-foreground">Height</dt>
                  <dd className="font-mono">{identity.height}</dd>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-1">
                  <dt className="text-muted-foreground">Body</dt>
                  <dd className="font-mono">{identity.bodyType}</dd>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-1">
                  <dt className="text-muted-foreground">Stats</dt>
                  <dd className="font-mono">{identity.measurements}</dd>
                </div>
                {identity.cupSize && (
                  <div className="flex justify-between border-b border-border/50 pb-1">
                    <dt className="text-muted-foreground">Cup Size</dt>
                    <dd className="font-mono">{identity.cupSize}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div>
              <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {identity.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="bg-secondary text-secondary-foreground border border-primary/20">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Bios Column */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Tagline</h3>
              <p className="text-lg font-serif italic text-foreground/90 border-l-2 border-primary pl-4">
                "{identity.shortBio}"
              </p>
            </div>
            
            <div>
              <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">About Me</h3>
              <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
                {identity.aboutMe}
              </p>
            </div>
          </div>

          {/* Links Row */}
          <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-border/50">
            <div>
              <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Profile Links</h3>
              <ul className="space-y-2">
                {Object.entries(identity.links).map(([platform, url]) => (
                  <li key={platform}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm hover:text-primary transition-colors group">
                      <ExternalLink className="w-3 h-3 mr-2 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="capitalize w-24 text-muted-foreground">{platform}</span>
                      <span className="font-mono text-xs truncate">{url}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Payment Portals</h3>
              <ul className="space-y-2">
                {Object.entries(identity.payments).map(([platform, url]) => (
                  <li key={platform}>
                    <a href={platform === 'crypto' ? '#' : url} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm hover:text-primary transition-colors group">
                      <ExternalLink className="w-3 h-3 mr-2 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="capitalize w-24 text-muted-foreground">{platform}</span>
                      <span className="font-mono text-xs truncate">{url}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
