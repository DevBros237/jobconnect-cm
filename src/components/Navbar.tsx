import { Link, useLocation } from "react-router-dom";
import { Briefcase, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isEmployer = location.pathname.startsWith("/employer");
  const isAdmin = location.pathname.startsWith("/admin");

  if (isEmployer || isAdmin) return null;

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Briefcase className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold">MonJob</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/jobs" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Offres d'emploi
          </Link>
          <Link to="/employer" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Espace Recruteur
          </Link>
          <Link to="/admin" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Admin
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/login">Connexion</Link>
          </Button>
          <Button size="sm" asChild>
            <Link to="/register">Inscription</Link>
          </Button>
        </div>

        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {open && (
        <div className="border-t bg-background p-4 md:hidden">
          <nav className="flex flex-col gap-3">
            <Link to="/jobs" className="text-sm font-medium" onClick={() => setOpen(false)}>Offres d'emploi</Link>
            <Link to="/employer" className="text-sm font-medium" onClick={() => setOpen(false)}>Espace Recruteur</Link>
            <Link to="/admin" className="text-sm font-medium" onClick={() => setOpen(false)}>Admin</Link>
            <div className="flex gap-2 pt-2">
              <Button variant="ghost" size="sm" asChild><Link to="/login">Connexion</Link></Button>
              <Button size="sm" asChild><Link to="/register">Inscription</Link></Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
