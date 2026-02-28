import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Briefcase } from "lucide-react";

const Register = () => {
  const [role, setRole] = useState("candidate");

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <Briefcase className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold">Inscription</h1>
          <p className="mt-1 text-sm text-muted-foreground">Créez votre compte MonJob</p>
        </div>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <Label htmlFor="name">Nom complet</Label>
            <Input id="name" placeholder="Jean-Pierre Mbarga" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="vous@exemple.cm" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="password">Mot de passe</Label>
            <Input id="password" type="password" placeholder="••••••••" className="mt-1" />
          </div>
          <div>
            <Label>Je suis</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="candidate">Candidat</SelectItem>
                <SelectItem value="employer">Recruteur</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full" size="lg">Créer mon compte</Button>
        </form>
        <p className="text-center text-sm text-muted-foreground">
          Déjà inscrit ?{" "}
          <Link to="/login" className="text-primary hover:underline font-medium">Connexion</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
