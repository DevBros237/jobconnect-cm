import { Link, useLocation } from "react-router-dom";
import { Briefcase, LayoutDashboard, PlusCircle, List, LogOut } from "lucide-react";
import { ReactNode } from "react";

interface SidebarLayoutProps {
  children: ReactNode;
  type: "employer" | "admin";
}

const employerLinks = [
  { to: "/employer", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/employer/jobs", label: "Mes offres", icon: List },
  { to: "/employer/jobs/new", label: "Nouvelle offre", icon: PlusCircle },
];

const adminLinks = [
  { to: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/admin/jobs", label: "Validation", icon: List },
];

const SidebarLayout = ({ children, type }: SidebarLayoutProps) => {
  const location = useLocation();
  const links = type === "employer" ? employerLinks : adminLinks;
  const title = type === "employer" ? "Espace Recruteur" : "Administration";

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 flex-col border-r bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
            <Briefcase className="h-4 w-4 text-sidebar-primary-foreground" />
          </div>
          <span className="font-display font-bold text-sidebar-accent-foreground">{title}</span>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {links.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-sidebar-border p-4">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Retour au site
          </Link>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="border-b bg-background px-6 py-4 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold">{title}</span>
            <div className="flex gap-2 text-sm">
              {links.map((l) => (
                <Link key={l.to} to={l.to} className="rounded-md px-3 py-1.5 bg-muted text-muted-foreground hover:text-foreground transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
};

export default SidebarLayout;
