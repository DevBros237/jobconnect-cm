import { Job } from "@/lib/types";
import { ExternalLink, MapPin, Briefcase, Clock, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";

interface JobOverviewCardProps {
  job: Job;
}

const JobOverviewCard = ({ job }: JobOverviewCardProps) => (
  <div className="rounded-lg border bg-card p-6 space-y-5 sticky top-20">
    <div className="flex items-center gap-3">
      <img src={job.companyLogo} alt={job.companyName} className="h-14 w-14 rounded-lg" />
      <div>
        <h3 className="font-display font-semibold">{job.companyName}</h3>
        <p className="text-sm text-muted-foreground">{job.category}</p>
      </div>
    </div>

    <div className="space-y-3 text-sm">
      <div className="flex items-center gap-2 text-muted-foreground">
        <MapPin className="h-4 w-4 shrink-0" />
        <span>{job.location}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Briefcase className="h-4 w-4 shrink-0" />
        <span>{job.jobType}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Clock className="h-4 w-4 shrink-0" />
        <span>{job.experienceLevel}</span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground">
        <DollarSign className="h-4 w-4 shrink-0" />
        <span>{(job.salaryMin / 1000).toFixed(0)}k – {(job.salaryMax / 1000).toFixed(0)}k FCFA/mois</span>
      </div>
    </div>

    <Button className="w-full gap-2" asChild>
      <a href={job.externalLink} target="_blank" rel="noopener noreferrer">
        <ExternalLink className="h-4 w-4" />
        Visiter le site du recruteur
      </a>
    </Button>

    <p className="text-xs text-center text-muted-foreground">
      Publié le {new Date(job.postedAt).toLocaleDateString("fr-FR")}
    </p>
  </div>
);

export default JobOverviewCard;
