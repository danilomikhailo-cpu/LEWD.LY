import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import IdentityProfile from "@/pages/IdentityProfile";
import { useAuth } from "@workspace/replit-auth-web";
import { PayButton } from "@/components/PayButton";
import { useEffect } from "react";
import { LogIn, LogOut } from "lucide-react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/identity/:id" component={IdentityProfile} />
      <Route component={NotFound} />
    </Switch>
  );
}

function Header() {
  const { user, isLoading, isAuthenticated, login, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
        <span className="font-black text-sm tracking-widest uppercase text-primary neon-text select-none hidden sm:block">
          NSFW Identity Forge
        </span>

        <div className="flex items-center gap-2 ml-auto">
          <PayButton />

          {isLoading ? null : isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8 border border-primary/30">
                {user?.profileImageUrl && <AvatarImage src={user.profileImageUrl} alt={user.firstName ?? "User"} />}
                <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                  {user?.firstName?.charAt(0) ?? "U"}
                </AvatarFallback>
              </Avatar>
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                <LogOut className="h-3.5 w-3.5 mr-1" />
                Log out
              </Button>
            </div>
          ) : (
            <Button
              onClick={login}
              size="sm"
              variant="outline"
              className="border-primary/30 hover:bg-primary/10 hover:text-primary text-xs font-bold"
            >
              <LogIn className="h-3.5 w-3.5 mr-1" />
              Log in
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <div className="min-h-[100dvh] flex flex-col bg-background text-foreground selection:bg-primary/30 selection:text-primary">
            <Header />
            <main className="flex-1 flex flex-col">
              <Router />
            </main>
            <footer className="py-6 px-4 text-center text-xs text-muted-foreground border-t border-border/50 mt-auto">
              For fictional / entertainment / creative writing / role-play use only. All characters are 18+. Not for impersonation or fraud.
            </footer>
          </div>
        </WouterRouter>
        <Toaster theme="dark" position="bottom-center" />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
