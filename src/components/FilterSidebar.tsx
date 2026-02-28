import { CAMEROON_CITIES, JOB_CATEGORIES } from "@/lib/types";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Filters {
  category: string;
  location: string;
  jobType: string;
}

interface FilterSidebarProps {
  filters: Filters;
  onChange: (f: Filters) => void;
}

const jobTypes = ["Full-time", "Part-time", "Contract", "Freelance", "Internship"];

const FilterSidebar = ({ filters, onChange }: FilterSidebarProps) => (
  <aside className="space-y-6">
    <div>
      <Label className="font-display font-semibold text-sm mb-2 block">Catégorie</Label>
      <Select value={filters.category} onValueChange={(v) => onChange({ ...filters, category: v })}>
        <SelectTrigger><SelectValue placeholder="Toutes les catégories" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Toutes</SelectItem>
          {JOB_CATEGORIES.map((c) => (
            <SelectItem key={c} value={c}>{c}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>

    <div>
      <Label className="font-display font-semibold text-sm mb-2 block">Ville</Label>
      <Select value={filters.location} onValueChange={(v) => onChange({ ...filters, location: v })}>
        <SelectTrigger><SelectValue placeholder="Toutes les villes" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Toutes</SelectItem>
          {CAMEROON_CITIES.map((c) => (
            <SelectItem key={c} value={c}>{c}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>

    <div>
      <Label className="font-display font-semibold text-sm mb-3 block">Type d'emploi</Label>
      <div className="space-y-2">
        {jobTypes.map((t) => (
          <div key={t} className="flex items-center gap-2">
            <Checkbox
              id={t}
              checked={filters.jobType === t}
              onCheckedChange={(checked) => onChange({ ...filters, jobType: checked ? t : "" })}
            />
            <label htmlFor={t} className="text-sm cursor-pointer">{t}</label>
          </div>
        ))}
      </div>
    </div>

    <button
      className="text-sm text-primary hover:underline"
      onClick={() => onChange({ category: "", location: "", jobType: "" })}
    >
      Réinitialiser les filtres
    </button>
  </aside>
);

export default FilterSidebar;
