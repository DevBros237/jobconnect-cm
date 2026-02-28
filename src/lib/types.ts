export type JobStatus = "pending" | "approved" | "rejected";
export type JobType = "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship";
export type ExperienceLevel = "Entry" | "Junior" | "Mid" | "Senior" | "Lead";

export interface Job {
  id: string;
  title: string;
  companyName: string;
  companyLogo: string;
  category: string;
  location: string;
  jobType: JobType;
  salaryMin: number;
  salaryMax: number;
  experienceLevel: ExperienceLevel;
  description: string;
  responsibilities: string[];
  skills: string[];
  externalLink: string;
  status: JobStatus;
  employerId: string;
  postedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "candidate" | "employer" | "admin";
  avatar?: string;
}

export interface OnboardingData {
  categories: string[];
  cities: string[];
  jobTypes: JobType[];
  experience: ExperienceLevel[];
  skills: string[];
  salaryPreference: { min: number; max: number };
}

export const CAMEROON_CITIES = [
  "Douala", "Yaoundé", "Bamenda", "Bafoussam", "Garoua",
  "Maroua", "Ngaoundéré", "Bertoua", "Ebolowa", "Kumba",
  "Limbe", "Buea", "Kribi", "Nkongsamba", "Dschang",
];

export const JOB_CATEGORIES = [
  "Technology", "Finance", "Marketing", "Healthcare", "Education",
  "Engineering", "Sales", "Design", "Human Resources", "Logistics",
  "Agriculture", "Construction", "Telecommunications", "Mining", "Legal",
];
