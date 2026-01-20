export function Footer() {
  return (
    <footer className="w-full py-1 bg-white/50 backdrop-blur-sm border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-xs text-muted-foreground font-medium">
          &copy; {new Date().getFullYear()} RH Peterson Co. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
