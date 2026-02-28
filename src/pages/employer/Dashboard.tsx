import SidebarLayout from "@/components/SidebarLayout";
import StatsCard from "@/components/StatsCard";
import { mockJobs } from "@/lib/data";
import { Briefcase, Clock, CheckCircle2, XCircle } from "lucide-react";

const EmployerDashboard = () => {
  const jobs = mockJobs.filter((j) => j.employerId === "u2");
  const pending = jobs.filter((j) => j.status === "pending").length;
  const approved = jobs.filter((j) => j.status === "approved").length;
  const rejected = jobs.filter((j) => j.status === "rejected").length;

  return (
    <SidebarLayout type="employer">
      <h1 className="font-display text-2xl font-bold mb-6">Tableau de bord</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard label="Total offres" value={jobs.length} icon={Briefcase} />
        <StatsCard label="En attente" value={pending} icon={Clock} color="text-warning" />
        <StatsCard label="Approuvées" value={approved} icon={CheckCircle2} color="text-success" />
        <StatsCard label="Rejetées" value={rejected} icon={XCircle} color="text-destructive" />
      </div>
    </SidebarLayout>
  );
};

export default EmployerDashboard;
