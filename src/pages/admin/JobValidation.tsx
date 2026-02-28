import { useState } from "react";
import SidebarLayout from "@/components/SidebarLayout";
import { mockJobs } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { CheckCircle2, XCircle, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { Job } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" }> = {
  pending: { label: "En attente", variant: "secondary" },
  approved: { label: "Approuvée", variant: "default" },
  rejected: { label: "Rejetée", variant: "destructive" },
};

const JobValidation = () => {
  const [jobs, setJobs] = useState<Job[]>([...mockJobs]);
  const { toast } = useToast();

  const updateStatus = (id: string, status: "approved" | "rejected") => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status } : j)));
    toast({
      title: status === "approved" ? "Offre approuvée" : "Offre rejetée",
      description: `L'offre a été ${status === "approved" ? "approuvée et est maintenant visible" : "rejetée"}.`,
    });
  };

  return (
    <SidebarLayout type="admin">
      <h1 className="font-display text-2xl font-bold mb-6">Validation des offres</h1>
      <div className="rounded-lg border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Titre</TableHead>
              <TableHead>Entreprise</TableHead>
              <TableHead>Ville</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jobs.map((job) => {
              const s = statusMap[job.status];
              return (
                <TableRow key={job.id}>
                  <TableCell className="font-medium">{job.title}</TableCell>
                  <TableCell>{job.companyName}</TableCell>
                  <TableCell>{job.location}</TableCell>
                  <TableCell><Badge variant={s.variant}>{s.label}</Badge></TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" asChild>
                        <Link to={`/jobs/${job.id}`}><Eye className="h-4 w-4" /></Link>
                      </Button>
                      {job.status === "pending" && (
                        <>
                          <Button variant="ghost" size="icon" onClick={() => updateStatus(job.id, "approved")}>
                            <CheckCircle2 className="h-4 w-4 text-success" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => updateStatus(job.id, "rejected")}>
                            <XCircle className="h-4 w-4 text-destructive" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </SidebarLayout>
  );
};

export default JobValidation;
