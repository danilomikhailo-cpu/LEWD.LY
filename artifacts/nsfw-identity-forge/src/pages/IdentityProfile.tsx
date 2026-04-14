import { useRoute } from "wouter";
import { useGetIdentity } from "@workspace/api-client-react";
import { IdentityCard } from "@/components/IdentityCard";
import { Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function IdentityProfile() {
  const [, params] = useRoute("/identity/:id");
  const id = params?.id;

  const { data: identity, isLoading, isError } = useGetIdentity(id || "", {
    query: { enabled: !!id }
  });

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Loading identity profile...</p>
      </div>
    );
  }

  if (isError || !identity) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
        <AlertCircle className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">Identity Not Found</h2>
        <p className="text-muted-foreground mb-6">
          The requested identity profile could not be found or has expired.
        </p>
        <Link href="/">
          <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <ArrowLeft className="mr-2 h-4 w-4" /> Return to Forge
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full bg-background relative flex flex-col font-sans">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[50%] bg-blue-600/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg mx-auto py-8 px-4 flex flex-col">
        <div className="mb-6 self-start">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" /> Forge Another
            </Button>
          </Link>
        </div>
        <IdentityCard identity={identity} isSaved={true} savedId={id} />
      </div>
    </div>
  );
}
