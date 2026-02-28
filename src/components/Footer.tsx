import { Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t bg-muted/30">
    <div className="container py-12">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Briefcase className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold">MonJob</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            La plateforme emploi #1 au Cameroun. Trouvez votre prochain poste ou recrutez les meilleurs talents.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-3">Candidats</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/jobs" className="hover:text-foreground transition-colors">Offres d'emploi</Link></li>
            <li><Link to="/register" className="hover:text-foreground transition-colors">Créer un compte</Link></li>
            <li><Link to="/onboarding" className="hover:text-foreground transition-colors">Onboarding</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-3">Recruteurs</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/employer" className="hover:text-foreground transition-colors">Tableau de bord</Link></li>
            <li><Link to="/employer/jobs/new" className="hover:text-foreground transition-colors">Publier une offre</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>contact@monjob.cm</li>
            <li>+237 6XX XXX XXX</li>
            <li>Douala, Cameroun</li>
          </ul>
        </div>
      </div>
      <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
        © 2026 MonJob. Tous droits réservés.
      </div>
    </div>
  </footer>
);

export default Footer;
