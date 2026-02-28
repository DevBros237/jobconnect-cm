import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { CAMEROON_CITIES, JOB_CATEGORIES } from "@/lib/types";
import TagInput from "@/components/TagInput";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";

const steps = ["Préférences", "Compétences", "Salaire"];
const jobTypes = ["Full-time", "Part-time", "Contract", "Freelance", "Internship"];
const expLevels = ["Entry", "Junior", "Mid", "Senior", "Lead"];

const Onboarding = () => {
  const [step, setStep] = useState(0);
  const [categories, setCategories] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);
  const [experience, setExperience] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const navigate = useNavigate();

  const toggleItem = (arr: string[], setArr: (a: string[]) => void, item: string) => {
    setArr(arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg space-y-8">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}>
                {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
              </div>
              <span className="hidden text-sm sm:inline">{s}</span>
              {i < steps.length - 1 && <div className={`h-px w-8 ${i < step ? "bg-primary" : "bg-border"}`} />}
            </div>
          ))}
        </div>

        {/* Step 1 */}
        {step === 0 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-display text-xl font-bold text-center">Quelles sont vos préférences ?</h2>
            <div>
              <Label className="font-medium mb-2 block">Catégories d'emploi</Label>
              <div className="flex flex-wrap gap-2">
                {JOB_CATEGORIES.map((c) => (
                  <button key={c} onClick={() => toggleItem(categories, setCategories, c)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
                      categories.includes(c) ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary/50"
                    }`}>{c}</button>
                ))}
              </div>
            </div>
            <div>
              <Label className="font-medium mb-2 block">Villes préférées</Label>
              <div className="flex flex-wrap gap-2">
                {CAMEROON_CITIES.map((c) => (
                  <button key={c} onClick={() => toggleItem(cities, setCities, c)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
                      cities.includes(c) ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary/50"
                    }`}>{c}</button>
                ))}
              </div>
            </div>
            <div>
              <Label className="font-medium mb-2 block">Type d'emploi</Label>
              <div className="flex flex-wrap gap-2">
                {jobTypes.map((t) => (
                  <button key={t} onClick={() => toggleItem(selectedJobTypes, setSelectedJobTypes, t)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
                      selectedJobTypes.includes(t) ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary/50"
                    }`}>{t}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-display text-xl font-bold text-center">Vos compétences</h2>
            <div>
              <Label className="font-medium mb-2 block">Niveau d'expérience</Label>
              <div className="flex flex-wrap gap-2">
                {expLevels.map((e) => (
                  <button key={e} onClick={() => toggleItem(experience, setExperience, e)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
                      experience.includes(e) ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary/50"
                    }`}>{e}</button>
                ))}
              </div>
            </div>
            <div>
              <Label className="font-medium mb-2 block">Compétences clés</Label>
              <TagInput tags={skills} onChange={setSkills} placeholder="Ex: React, Marketing, Excel..." />
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="font-display text-xl font-bold text-center">Préférence salariale</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Minimum (FCFA/mois)</Label>
                <Input type="number" value={salaryMin} onChange={(e) => setSalaryMin(e.target.value)} placeholder="200000" className="mt-1" />
              </div>
              <div>
                <Label>Maximum (FCFA/mois)</Label>
                <Input type="number" value={salaryMax} onChange={(e) => setSalaryMax(e.target.value)} placeholder="800000" className="mt-1" />
              </div>
            </div>
          </div>
        )}

        {/* Nav */}
        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={() => setStep(step - 1)} disabled={step === 0}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Précédent
          </Button>
          {step < 2 ? (
            <Button onClick={() => setStep(step + 1)}>
              Suivant <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={() => navigate("/jobs")}>
              Terminer <CheckCircle2 className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
