import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden">
        <Image
          src="/hero.png"
          alt="Premium Car Showroom"
          fill
          className="object-cover brightness-50"
          priority
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        <div className="relative z-10 container h-full max-w-screen-2xl flex flex-col items-center justify-center px-4 text-center sm:items-start sm:text-left sm:pl-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-md mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">AI Powered Discovery</span>
          </div>
          
          <h1 className="text-5xl font-black tracking-tighter text-white sm:text-7xl lg:text-8xl max-w-4xl drop-shadow-2xl">
            Find your <span className="text-primary text-glow underline decoration-white/10">perfect</span> car with AI.
          </h1>
          
          <p className="mt-6 max-w-xl text-lg text-zinc-300 sm:text-xl leading-relaxed">
            Stop scrolling through endless listings. Our advanced reasoning engine matches your lifestyle to the ideal vehicle in seconds.
          </p>
          
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/discovery">
              <button className="h-14 px-8 rounded-2xl bg-primary text-primary-foreground font-black text-lg transition-all hover:bg-primary/90 hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 cursor-pointer">
                Start Your Journey
              </button>
            </Link>
            
            <button className="h-14 px-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-lg transition-all hover:bg-white/20 active:scale-95">
              How it works
            </button>
          </div>
        </div>
      </section>

      {/* Social / Feature Bar */}
      <section className="py-12 border-y border-border/40 bg-muted/30">
        <div className="container max-w-screen-2xl px-4 flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:filter-none transition-all duration-700">
          <span className="text-2xl font-black tracking-tighter italic">TATA</span>
          <span className="text-2xl font-black tracking-tighter italic">MAHINDRA</span>
          <span className="text-2xl font-black tracking-tighter italic">MARUTI SUZUKI</span>
          <span className="text-2xl font-black tracking-tighter italic">HYUNDAI</span>
          <span className="text-2xl font-black tracking-tighter italic">KIA</span>
          <span className="text-2xl font-black tracking-tighter italic">BMW</span>
        </div>
      </section>
    </div>
  );
}
