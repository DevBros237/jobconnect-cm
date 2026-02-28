import { Job } from "@/lib/types";
import { MapPin, Clock, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

interface JobCardProps {
  job: Job;
}

const JobCard = ({ job }: JobCardProps) => (
  <Link
    to={`/jobs/${job.id}`}
    className="group block rounded-lg border bg-card p-5 card-hover"
  >
    <div className="flex items-start gap-4">
      <img
        src={job.companyLogo}
        alt={job.companyName}
        className="h-12 w-12 rounded-lg object-cover"
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-display font-semibold text-card-foreground group-hover:text-primary transition-colors truncate">
          {job.title}
        </h3>
        <p className="text-sm text-muted-foreground mt-0.5">{job.companyName}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {job.location}
          </span>
          <span className="flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5" />
            {job.jobType}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {job.experienceLevel}
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {job.skills.slice(0, 3).map((s) => (
            <Badge key={s} variant="secondary" className="text-xs font-normal">
              {s}
            </Badge>
          ))}
          {job.skills.length > 3 && (
            <Badge variant="secondary" className="text-xs font-normal">
              +{job.skills.length - 3}
            </Badge>
          )}
        </div>
      </div>
      <div className="hidden text-right sm:block">
        <p className="text-sm font-semibold text-foreground">
          {(job.salaryMin / 1000).toFixed(0)}k – {(job.salaryMax / 1000).toFixed(0)}k
        </p>
        <p className="text-xs text-muted-foreground">FCFA/mois</p>
      </div>
    </div>
  </Link>
);

export default JobCard;
