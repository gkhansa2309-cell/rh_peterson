import logo from "@assets/logo_1768292751067.png";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-border shadow-sm h-20">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-10 w-auto overflow-hidden">
            <img 
              src={logo} 
              alt="RH Peterson Co." 
              className="h-full w-auto object-contain" 
            />
          </div>
          <div className="hidden sm:block w-px h-8 bg-border mx-2" />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-primary uppercase tracking-wider">
              Live Assistant
            </span>
            <span className="text-sm text-muted-foreground font-medium">
              AI Agentic Support
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
          <span className="text-xs font-medium text-muted-foreground">Online</span>
        </div>
      </div>
    </header>
  );
}
