import type {
  ApplicationStatus,
  Category,
  Experience,
  Gender,
  Pillar,
  Role,
  WorkshopKind,
  WorkshopMode,
} from "@/constants/options";

export type ArtistProfile = {
  stageName: string | null;
  bio: string | null;
  city: string | null;
  state: string | null;
  gender: Gender | null;
  dob: string | null;
  heightCm: number | null;
  languages: string[];
  skills: string[];
  categories: Category[];
  experience: Experience | null;
  avatarUrl: string | null;
  showreelUrl: string | null;
  instagram: string | null;
  available: boolean;
};

export type RecruiterProfile = {
  company: string | null;
  designation: string | null;
  city: string | null;
  verified: boolean;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone: string | null;
  createdAt: string;
  profile: ArtistProfile | null;
  company: RecruiterProfile | null;
};

export type Media = {
  id: string;
  kind: "photo" | "video";
  url: string;
  caption: string | null;
  createdAt: string;
};

export type ArtistCard = {
  id: string;
  name: string;
  stageName: string | null;
  avatarUrl: string | null;
  city: string | null;
  categories: Category[];
  skills: string[];
  experience: Experience | null;
  age: number | null;
  gender: Gender | null;
};

export type ArtistDetail = ArtistCard & {
  bio: string | null;
  state: string | null;
  languages: string[];
  heightCm: number | null;
  showreelUrl: string | null;
  instagram: string | null;
  available: boolean;
  media: Media[];
  contact: { email: string; phone: string | null } | null;
};

export type CallSummary = {
  id: string;
  ref: number;
  title: string;
  category: Category;
  production: string | null;
  roleName: string;
  city: string;
  gender: Gender;
  ageMin: number | null;
  ageMax: number | null;
  compensation: string | null;
  deadline: string | null;
  status: "open" | "closed";
  createdAt: string;
  applicantCount: number;
  recruiter: { id: string; name: string; company: string | null };
};

export type CallDetail = CallSummary & {
  description: string;
  languages: string[];
  auditionDate: string | null;
  auditionVenue: string | null;
  hasApplied: boolean;
  applicationStatus: ApplicationStatus | null;
  isOwner: boolean;
};

export type CallInput = {
  title: string;
  category: Category;
  production?: string;
  roleName: string;
  description: string;
  gender: Gender;
  ageMin?: number;
  ageMax?: number;
  languages: string[];
  city: string;
  compensation?: string;
  auditionDate?: string;
  auditionVenue?: string;
  deadline?: string;
};

export type MyApplication = {
  id: string;
  status: ApplicationStatus;
  note: string | null;
  createdAt: string;
  call: CallSummary;
};

export type Applicant = {
  id: string;
  status: ApplicationStatus;
  note: string | null;
  createdAt: string;
  artist: ArtistCard;
};

export type Workshop = {
  id: string;
  title: string;
  pillar: Pillar;
  kind: WorkshopKind;
  instructor: string;
  city: string | null;
  mode: WorkshopMode;
  startsOn: string;
  duration: string;
  feeInr: number;
  seats: number;
  seatsLeft: number;
  description: string;
  enrolled: boolean;
};

export type Paged<T> = { items: T[]; total: number };
