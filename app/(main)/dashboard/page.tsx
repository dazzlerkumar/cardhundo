import { Navbar } from "@/components/Navbar";

export default async function DashboardPage() {
  const user = { firstName: "Friend" };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container max-w-screen-2xl px-4 py-8 sm:px-8">
        <header className="mb-8">
          <h1 className="text-3xl font-black tracking-tighter text-foreground sm:text-4xl">
            Welcome back, <span className="text-primary">{user.firstName}</span>
          </h1>
          <p className="mt-2 text-muted-foreground">
            Continue your journey to finding the perfect car.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Action Cards */}
          <div className="glass group relative overflow-hidden rounded-3xl p-8 transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/5">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/10 transition-transform group-hover:scale-150" />
            <h2 className="relative z-10 text-xl font-bold">Start Questionnaire</h2>
            <p className="relative z-10 mt-2 text-sm text-muted-foreground">
              Let our AI guide you through a personalized car discovery process.
            </p>
            <button className="relative z-10 mt-6 inline-flex h-10 items-center justify-center rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95">
              Get Started
            </button>
          </div>

          <div className="glass group relative overflow-hidden rounded-3xl p-8 transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/5">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/5 transition-transform group-hover:scale-150" />
            <h2 className="relative z-10 text-xl font-bold">Your Shortlist</h2>
            <p className="relative z-10 mt-2 text-sm text-muted-foreground">
              Compare your saved recommendations and make the final choice.
            </p>
            <button className="relative z-10 mt-6 inline-flex h-10 items-center justify-center rounded-xl border border-primary/20 bg-background px-6 text-sm font-bold text-foreground transition-all hover:bg-primary/5 active:scale-95">
              View List
            </button>
          </div>
          
          <div className="glass group relative flex flex-col items-center justify-center rounded-3xl p-8 border-dashed border-2 border-primary/10">
            <div className="h-12 w-12 rounded-full bg-primary/5 text-primary flex items-center justify-center mb-4">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <p className="text-sm font-medium text-muted-foreground">Coming Soon: AI Expert Chat</p>
          </div>
        </div>
      </main>
    </div>
  );
}
