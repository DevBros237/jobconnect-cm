import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SidebarLayout from "@/components/SidebarLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CAMEROON_CITIES, JOB_CATEGORIES } from "@/lib/types";
import TagInput from "@/components/TagInput";
import { useToast } from "@/hooks/use-toast";

const jobTypes = ["Full-time", "Part-time", "Contract", "Freelance", "Internship"];
const expLevels = ["Entry", "Junior", "Mid", "Senior", "Lead"];

const PostJob = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [skills, setSkills] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Offre soumise !",
      description: "Votre offre est en attente de validation par l'administrateur.",
    });
    navigate("/employer/jobs");
  };

  return (
    <SidebarLayout type="employer">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl font-bold mb-6">Publier une nouvelle offre</h1>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <Label htmlFor="title">Titre du poste *</Label>
            <Input id="title" required placeholder="Ex: Développeur Frontend Senior" className="mt-1" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="company">Nom de l'entreprise *</Label>
              <Input id="company" required placeholder="Ex: TechCorp" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="logo">URL du logo</Label>
              <Input id="logo" placeholder="https://..." className="mt-1" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Catégorie *</Label>
              <Select required>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Choisir" /></SelectTrigger>
                <SelectContent>
                  {JOB_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Ville *</Label>
              <Select required>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Choisir" /></SelectTrigger>
                <SelectContent>
                  {CAMEROON_CITIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Type d'emploi *</Label>
              <Select required>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Choisir" /></SelectTrigger>
                <SelectContent>
                  {jobTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Niveau d'expérience *</Label>
              <Select required>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Choisir" /></SelectTrigger>
                <SelectContent>
                  {expLevels.map((e) => <SelectItem key={e} value={e}>{e}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="salMin">Salaire min (FCFA) *</Label>
              <Input id="salMin" type="number" required placeholder="300000" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="salMax">Salaire max (FCFA) *</Label>
              <Input id="salMax" type="number" required placeholder="600000" className="mt-1" />
            </div>
          </div>
          <div>
            <Label htmlFor="desc">Description *</Label>
            <Textarea id="desc" required rows={4} placeholder="Décrivez le poste..." className="mt-1" />
          </div>
          <div>
            <Label htmlFor="resp">Responsabilités</Label>
            <Textarea id="resp" rows={3} placeholder="Une par ligne..." className="mt-1" />
          </div>
          <div>
            <Label>Compétences</Label>
            <div className="mt-1">
              <TagInput tags={skills} onChange={setSkills} placeholder="Ajoutez des compétences..." />
            </div>
          </div>
          <div>
            <Label htmlFor="link">Lien externe du recruteur *</Label>
            <Input id="link" required placeholder="https://votre-site.cm/careers" className="mt-1" />
          </div>
          <Button type="submit" size="lg">Soumettre l'offre</Button>
        </form>
      </div>
    </SidebarLayout>
  );
};

export default PostJob;
