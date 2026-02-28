import { useParams, Link } from "react-router-dom";
import SidebarLayout from "@/components/SidebarLayout";
import { mockJobs } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const EditJob = () => {
  const { id } = useParams();
  const job = mockJobs.find((j) => j.id === id);
  const { toast } = useToast();

  if (!job) {
    return (
      <SidebarLayout type="employer">
        <div className="text-center py-12">
          <h2 className="font-display text-xl font-bold">Offre non trouvée</h2>
          <Button className="mt-4" asChild><Link to="/employer/jobs">Retour</Link></Button>
        </div>
      </SidebarLayout>
    );
  }

  return (
    <SidebarLayout type="employer">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl font-bold mb-6">Modifier l'offre</h1>
        <form className="space-y-5" onSubmit={(e) => {
          e.preventDefault();
          toast({ title: "Offre mise à jour !", description: "Les modifications ont été enregistrées." });
        }}>
          <div>
            <Label>Titre du poste</Label>
            <Input defaultValue={job.title} className="mt-1" />
          </div>
          <div>
            <Label>Entreprise</Label>
            <Input defaultValue={job.companyName} className="mt-1" />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea defaultValue={job.description} rows={4} className="mt-1" />
          </div>
          <div>
            <Label>Lien externe</Label>
            <Input defaultValue={job.externalLink} className="mt-1" />
          </div>
          <Button type="submit" size="lg">Enregistrer</Button>
        </form>
      </div>
    </SidebarLayout>
  );
};

export default EditJob;
