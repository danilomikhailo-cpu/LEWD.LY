import { useState, useEffect } from "react";
import { type Identity, generateIdentity, type Gender } from "@/lib/generator";
import { IdentityCard } from "@/components/IdentityCard";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ShieldAlert, Zap, Shuffle, Plus, Users, Clock, Loader2 } from "lucide-react";
import { useCreateIdentity, useListIdentities } from "@workspace/api-client-react";
import { useAuth } from "@workspace/replit-auth-web";
import { toast } from "sonner";
import { useLocation, useSearch } from "wouter";
import { Link } from "wouter";

export default function Home() {
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [genderPref, setGenderPref] = useState<Gender | "any">("any");
  const [, setLocation] = useLocation();
  const search = useSearch();
  const [savedId, setSavedId] = useState<string | undefined>();

  const { isAuthenticated, login } = useAuth();
  const createIdentityMutation = useCreateIdentity();
  const { data: recentIdentities, isLoading: isLoadingRecent } = useListIdentities();

  useEffect(() => {
    const searchParams = new URLSearchParams(search);
    const id = searchParams.get("id");
    if (id) {
      setLocation(`/identity/${id}`);
    }
  }, [search, setLocation]);

  const handleGenerate = () => {
    setIdentity(null);
    setSavedId(undefined);
    setTimeout(() => {
      setIdentity(generateIdentity(genderPref));
    }, 50);
  };

  const handleSurprise = () => {
    setIdentity(null);
    setSavedId(undefined);
    setTimeout(() => {
      setIdentity(generateIdentity("any"));
    }, 50);
  };

  const handleSave = () => {
    if (!identity) return;

    const body = {
      ...identity,
      cupSize: identity.cupSize || null,
    };

    createIdentityMutation.mutate({ data: body }, {
      onSuccess: (savedIdentity) => {
        setSavedId(savedIdentity.id);
        toast.success("Identity saved successfully!");
      },
      onError: () => {
        toast.error("Failed to save identity");
      }
    });
  };

  return (
    <div className="flex-1 w-full bg-background relative flex flex-col font-sans">

      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[50%] bg-blue-600/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center px-4 py-12 md:py-20 w-full max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center max-w-2xl mb-12 space-y-4">
          <div className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-primary/10 border border-primary/30 shadow-[0_0_20px_-5px_rgba(217,70,239,0.5)]">
            <Zap className="w-8 h-8 text-primary drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase neon-text text-foreground">
            NSFW Identity Forge
          </h1>
          <p className="text-primary/80 font-mono text-sm tracking-widest uppercase">
            Generate Personas
          </p>
        </div>

        <div className="flex flex-col xl:flex-row gap-8 w-full items-start justify-center">
          {/* Main Content Area */}
          <div className="flex flex-col items-center w-full xl:max-w-xl">
            {/* Controls */}
            <div className="w-full bg-card/60 backdrop-blur-md border border-primary/20 rounded-xl p-6 md:p-8 shadow-xl mb-8">
              <div className="space-y-8">

                <div className="space-y-4">
                  <Label className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2 font-bold">
                    <Users className="w-4 h-4 text-primary" /> Preferred Gender
                  </Label>
                  <RadioGroup
                    value={genderPref}
                    onValueChange={(val) => setGenderPref(val as any)}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-3"
                  >
                    {[
                      { id: "any", label: "Any" },
                      { id: "female", label: "Female" },
                      { id: "male", label: "Male" },
                      { id: "non-binary", label: "Non-Binary" }
                    ].map(opt => (
                      <div key={opt.id}>
                        <RadioGroupItem value={opt.id} id={opt.id} className="peer sr-only" />
                        <Label
                          htmlFor={opt.id}
                          className="flex flex-col items-center justify-center rounded-md border-2 border-border bg-transparent p-3 hover:bg-muted peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                        >
                          {opt.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border/50">
                  <Button
                    onClick={handleGenerate}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_-5px_rgba(217,70,239,0.5)] py-6 text-base font-bold"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Generate Identity
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleSurprise}
                    className="flex-1 py-6 text-base font-bold border-primary/30 hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <Shuffle className="w-5 h-5 mr-2" />
                    Surprise Me
                  </Button>
                </div>
              </div>
            </div>

            {/* Output */}
            <div className="w-full flex justify-center">
              {identity ? (
                <div className="w-full relative">
                  <IdentityCard
                    identity={identity}
                    onSave={handleSave}
                    isSaved={!!savedId}
                    isSaving={createIdentityMutation.isPending}
                    savedId={savedId}
                    isAuthenticated={isAuthenticated}
                    onLoginRequired={login}
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-muted-foreground/50 border-2 border-dashed border-primary/20 rounded-xl w-full p-16 bg-card/20 backdrop-blur-sm">
                  <ShieldAlert className="w-16 h-16 mb-6 opacity-30 text-primary" />
                  <p className="text-lg font-medium text-center">Ready to forge a new persona?</p>
                  <p className="text-sm mt-2 text-center opacity-70">Select your preferences and hit Generate.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Area - Recent Identities */}
          <div className="w-full xl:w-80 flex flex-col bg-card/40 backdrop-blur-md border border-primary/10 rounded-xl overflow-hidden self-stretch sticky top-20">
            <div className="p-4 border-b border-border/50 bg-card/60 flex items-center justify-between">
              <h3 className="font-bold text-sm tracking-widest uppercase flex items-center gap-2 text-foreground">
                <Clock className="w-4 h-4 text-primary" /> Recent Forges
              </h3>
            </div>

            <div className="p-4 flex-1 overflow-y-auto max-h-[600px] xl:max-h-[calc(100vh-250px)]">
              {isLoadingRecent ? (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                  <Loader2 className="w-6 h-6 animate-spin mb-4 text-primary" />
                  <p className="text-sm">Loading history...</p>
                </div>
              ) : recentIdentities && recentIdentities.length > 0 ? (
                <div className="space-y-3">
                  {recentIdentities.map(recent => (
                    <Link key={recent.id} href={`/identity/${recent.id}`}>
                      <div className="group p-3 rounded-lg border border-border/50 bg-background/50 hover:bg-primary/10 hover:border-primary/30 transition-all cursor-pointer flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full border border-primary/30 bg-background flex items-center justify-center text-primary font-bold shadow-[0_0_10px_-2px_rgba(217,70,239,0.3)]">
                          {recent.stageName.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm text-foreground truncate group-hover:text-primary transition-colors">
                            {recent.stageName}
                          </h4>
                          <p className="text-xs font-mono text-muted-foreground truncate">
                            @{recent.username}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground/60 text-center">
                  <div className="h-12 w-12 rounded-full border-2 border-dashed border-border flex items-center justify-center mb-3">
                    <Users className="w-5 h-5 opacity-50" />
                  </div>
                  <p className="text-sm">No recent identities</p>
                  <p className="text-xs mt-1">Generate and save to see them here.</p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
