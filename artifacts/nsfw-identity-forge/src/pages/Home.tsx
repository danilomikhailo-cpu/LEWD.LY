import { useState } from "react";
import { type Identity, generateIdentity, type Gender } from "@/lib/generator";
import { IdentityCard } from "@/components/IdentityCard";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ShieldAlert, Zap, Shuffle } from "lucide-react";

const CREATOR_HUBS = [
  { name: "OnlyFans Hub", url: "https://onlyfans.com/start" },
  { name: "Fansly Program", url: "https://fansly.com/application" },
  { name: "Pornhub ModelHub", url: "https://www.pornhub.com/partners/modelhub" },
  { name: "ManyVids", url: "https://www.manyvids.com/" },
  { name: "Chaturbate", url: "https://chaturbate.com/accounts/register/" },
  { name: "Clips4Sale", url: "https://www.clips4sale.com/" },
  { name: "LoyalFans", url: "https://www.loyalfans.com/" },
  { name: "AVN Stars", url: "https://stars.avn.com/" },
];

export default function Home() {
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [genderPref, setGenderPref] = useState<Gender | "any">("any");

  const handleGenerate = () => {
    setIdentity(null);
    setTimeout(() => {
      setIdentity(generateIdentity(genderPref));
    }, 50); // slight delay to re-trigger animation
  };

  const handleSurprise = () => {
    setIdentity(null);
    setTimeout(() => {
      setIdentity(generateIdentity("any"));
    }, 50);
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background flex flex-col font-sans selection:bg-primary/30">
      
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[50%] bg-blue-600/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <main className="flex-1 relative z-10 flex flex-col items-center px-4 py-12 md:py-24">
        
        {/* Header */}
        <div className="text-center max-w-2xl mb-12 space-y-4">
          <div className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-primary/10 neon-border">
            <Zap className="w-8 h-8 text-primary drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase neon-text">
            Identity Forge
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl font-light tracking-wide">
            Instant, believable fictional personas for adult content creator characters. 
          </p>
        </div>

        {/* Controls */}
        <div className="w-full max-w-xl bg-card border border-border rounded-xl p-6 shadow-xl mb-12 backdrop-blur-sm">
          <div className="space-y-6">
            
            <div className="space-y-3">
              <Label className="text-xs uppercase tracking-widest text-muted-foreground">Preferred Gender</Label>
              <RadioGroup 
                value={genderPref} 
                onValueChange={(val) => setGenderPref(val as any)}
                className="flex flex-wrap gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="any" id="any" />
                  <Label htmlFor="any">Any</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female">Female</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="non-binary" id="nb" />
                  <Label htmlFor="nb">Non-Binary</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border/50">
              <Button 
                onClick={handleGenerate} 
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 neon-glow py-6 text-lg font-bold tracking-wide"
              >
                <Zap className="w-5 h-5 mr-2" />
                Generate Identity
              </Button>
              <Button 
                variant="outline" 
                onClick={handleSurprise}
                className="flex-1 py-6 text-lg font-bold border-primary/30 hover:bg-primary/10 transition-colors"
              >
                <Shuffle className="w-5 h-5 mr-2 text-primary" />
                Surprise Me
              </Button>
            </div>
            
          </div>
        </div>

        {/* Output */}
        <div className="w-full min-h-[400px] flex justify-center">
          {identity ? (
            <IdentityCard identity={identity} />
          ) : (
            <div className="flex flex-col items-center justify-center text-muted-foreground/50 border-2 border-dashed border-border/50 rounded-xl w-full max-w-4xl p-12">
              <ShieldAlert className="w-12 h-12 mb-4 opacity-50" />
              <p className="text-lg">Click Generate to forge a new identity.</p>
            </div>
          )}
        </div>

        {/* Creator Hubs Links */}
        <div className="w-full max-w-4xl mt-24 mb-12">
          <h3 className="text-sm font-bold text-center text-primary uppercase tracking-widest mb-6">Real Creator Hubs</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {CREATOR_HUBS.map(hub => (
              <a 
                key={hub.name} 
                href={hub.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm bg-secondary/50 border border-border rounded-md hover:border-primary/50 hover:text-primary transition-colors"
              >
                {hub.name}
              </a>
            ))}
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 bg-background/80 backdrop-blur-md py-6 px-4">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-2">
          <ShieldAlert className="w-5 h-5 text-destructive mb-2" />
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            For fictional / entertainment / creative writing / role-play use only.
          </p>
          <p className="text-xs text-muted-foreground max-w-lg leading-relaxed">
            All generated characters are 18+. This is a client-side randomizer tool. 
            Not for impersonation, fraud, or illicit activities.
          </p>
        </div>
      </footer>
    </div>
  );
}
