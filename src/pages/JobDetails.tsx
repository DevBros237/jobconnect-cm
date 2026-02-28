import { useParams, Link } from "react-router-dom";
import { mockJobs } from "@/lib/data";
import JobOverviewCard from "@/components/JobOverviewCard";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const JobDetails = () => {
  const { id } = useParams();
  const job = mockJobs.find((j) => j.id === id && j.status === "approved");

  if (!job) {
    return (
      <div className="container flex flex-col items-center justify-center py-24 text-center">
        <h1 className="font-display text-2xl font-bold">Offre non trouvée</h1>
        <p className="text-muted-foreground mt-2">Cette offre n'existe pas ou n'est plus disponible.</p>
        <Button className="mt-6" asChild><Link to="/jobs">Retour aux offres</Link></Button>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <Link to="/jobs" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Retour aux offres
      </Link>
      <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
        {/* Main */}
        <div className="space-y-8">
          <div>
            <h1 className="font-display text-3xl font-bold">{job.title}</h1>
            <p className="mt-1 text-lg text-muted-foreground">{job.companyName} • {job.location}</p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold mb-3">Description</h2>
            <p className="text-muted-foreground leading-relaxed">{job.description}</p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold mb-3">Responsabilités</h2>
            <ul className="space-y-2">
              {job.responsibilities.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold mb-3">Compétences requises</h2>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((s) => (
                <Badge key={s} variant="secondary">{s}</Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <JobOverviewCard job={job} />
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
