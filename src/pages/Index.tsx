import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, Briefcase, Users, Building2, ArrowRight } from "lucide-react";
import { mockJobs } from "@/lib/data";
import JobCard from "@/components/JobCard";

const Index = () => {
  const featuredJobs = mockJobs.filter((j) => j.status === "approved").slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(168_76%_36%_/_0.15),_transparent_50%)]" />
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="animate-fade-in font-display text-4xl font-bold tracking-tight text-hero-foreground md:text-6xl">
              Trouvez votre emploi
              <span className="text-gradient block mt-1">au Cameroun</span>
            </h1>
            <p className="mt-6 text-lg text-hero-muted animate-fade-in [animation-delay:200ms] opacity-0">
              MonJob connecte les meilleurs talents camerounais avec les entreprises qui recrutent.
              Parcourez des centaines d'offres dans tous les secteurs.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in [animation-delay:400ms] opacity-0">
              <Button size="lg" className="gap-2 px-8" asChild>
                <Link to="/jobs">
                  <Search className="h-4 w-4" />
                  Explorer les offres
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 border-hero-muted/30 text-hero-foreground hover:bg-hero-foreground/10" asChild>
                <Link to="/employer">
                  <Building2 className="h-4 w-4" />
                  Espace Recruteur
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-muted/30 py-12">
        <div className="container">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { label: "Offres actives", value: "150+", icon: Briefcase },
              { label: "Entreprises", value: "50+", icon: Building2 },
              { label: "Candidats", value: "2,000+", icon: Users },
              { label: "Villes", value: "15", icon: Search },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <s.icon className="h-5 w-5" />
                </div>
                <p className="font-display text-2xl font-bold">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl font-bold md:text-3xl">Offres en vedette</h2>
              <p className="mt-1 text-muted-foreground">Les dernières opportunités au Cameroun</p>
            </div>
            <Button variant="ghost" className="gap-1 hidden sm:flex" asChild>
              <Link to="/jobs">
                Voir tout <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="space-y-3">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Button variant="outline" asChild>
              <Link to="/jobs">Voir toutes les offres</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient py-16">
        <div className="container text-center">
          <h2 className="font-display text-2xl font-bold text-hero-foreground md:text-3xl">
            Vous recrutez au Cameroun ?
          </h2>
          <p className="mt-3 text-hero-muted max-w-lg mx-auto">
            Publiez vos offres d'emploi et atteignez des milliers de candidats qualifiés.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link to="/employer/jobs/new">Publier une offre</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
