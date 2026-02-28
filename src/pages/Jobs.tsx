import { useState } from "react";
import { mockJobs } from "@/lib/data";
import JobCard from "@/components/JobCard";
import FilterSidebar from "@/components/FilterSidebar";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Jobs = () => {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ category: "", location: "", jobType: "" });
  const [showFilters, setShowFilters] = useState(false);

  const approvedJobs = mockJobs.filter((j) => j.status === "approved");

  const filtered = approvedJobs.filter((j) => {
    if (search && !j.title.toLowerCase().includes(search.toLowerCase()) && !j.companyName.toLowerCase().includes(search.toLowerCase())) return false;
    if (filters.category && filters.category !== "all" && j.category !== filters.category) return false;
    if (filters.location && filters.location !== "all" && j.location !== filters.location) return false;
    if (filters.jobType && j.jobType !== filters.jobType) return false;
    return true;
  });

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">Offres d'emploi</h1>
        <p className="mt-1 text-muted-foreground">
          {filtered.length} offre{filtered.length !== 1 ? "s" : ""} disponible{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Search */}
      <div className="mb-6 flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un poste, une entreprise..."
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="gap-2 lg:hidden" onClick={() => setShowFilters(!showFilters)}>
          {showFilters ? <X className="h-4 w-4" /> : <SlidersHorizontal className="h-4 w-4" />}
          Filtres
        </Button>
      </div>

      <div className="flex gap-8">
        {/* Desktop filters */}
        <div className="hidden w-64 shrink-0 lg:block">
          <FilterSidebar filters={filters} onChange={setFilters} />
        </div>

        {/* Mobile filters */}
        {showFilters && (
          <div className="fixed inset-0 z-50 bg-background p-6 lg:hidden overflow-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-display font-bold text-lg">Filtres</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <FilterSidebar filters={filters} onChange={setFilters} />
            <Button className="w-full mt-6" onClick={() => setShowFilters(false)}>Appliquer</Button>
          </div>
        )}

        {/* Job list */}
        <div className="flex-1 space-y-3">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <h3 className="font-display font-semibold text-lg">Aucune offre trouvée</h3>
              <p className="text-sm text-muted-foreground mt-1">Essayez de modifier vos filtres</p>
            </div>
          ) : (
            filtered.map((job) => <JobCard key={job.id} job={job} />)
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
