// Enum values shared with tap-backend. Keep in sync with the tap-app-structure skill.

export const ROLES = ["artist", "recruiter", "admin"] as const;
export type Role = (typeof ROLES)[number];

export const CATEGORIES = ["film", "tv", "ott", "music", "modelling", "theatre", "ad"] as const;
export type Category = (typeof CATEGORIES)[number];
export const CATEGORY_LABEL: Record<Category, string> = {
  film: "Film",
  tv: "Television",
  ott: "OTT / Web",
  music: "Music video",
  modelling: "Modelling",
  theatre: "Theatre",
  ad: "Ad / Promo",
};

export const GENDERS = ["male", "female", "non_binary", "any"] as const;
export type Gender = (typeof GENDERS)[number];
export const GENDER_LABEL: Record<Gender, string> = {
  male: "Male",
  female: "Female",
  non_binary: "Non-binary",
  any: "Any gender",
};

export const EXPERIENCE = ["fresher", "intermediate", "professional"] as const;
export type Experience = (typeof EXPERIENCE)[number];
export const EXPERIENCE_LABEL: Record<Experience, string> = {
  fresher: "Fresher",
  intermediate: "Some credits",
  professional: "Professional",
};

export const APPLICATION_STATUSES = ["applied", "shortlisted", "rejected", "selected"] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const PILLARS = ["dhillon", "nbfi", "stage_to_screen"] as const;
export type Pillar = (typeof PILLARS)[number];
export const PILLAR_LABEL: Record<Pillar, string> = {
  dhillon: "Dhillon Creations",
  nbfi: "NBFI",
  stage_to_screen: "Stage To Screen Club",
};
export const PILLAR_ROLE: Record<Pillar, string> = {
  dhillon: "Production & casting",
  nbfi: "Training & development",
  stage_to_screen: "Theatre & community",
};

export type WorkshopKind = "course" | "workshop" | "audition_prep" | "masterclass";
export const WORKSHOP_KIND_LABEL: Record<WorkshopKind, string> = {
  course: "Course",
  workshop: "Workshop",
  audition_prep: "Audition prep",
  masterclass: "Masterclass",
};
export type WorkshopMode = "online" | "offline";

export const SKILLS = [
  "Acting",
  "Dance",
  "Singing",
  "Modelling",
  "Anchoring",
  "Voice-over",
  "Theatre",
  "Stand-up",
  "Martial arts",
  "Horse riding",
  "Bhangra",
  "Giddha",
  "Classical dance",
  "Direction",
  "Cinematography",
  "Editing",
  "Makeup",
  "Writing",
] as const;

export const LANGUAGES = ["Hindi", "Punjabi", "English", "Haryanvi", "Urdu", "Marathi", "Bengali", "Tamil", "Telugu"] as const;

export const CITIES = ["Chandigarh", "Mohali", "Ludhiana", "Amritsar", "Jalandhar", "Delhi", "Mumbai", "Patiala"] as const;
