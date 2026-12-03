import type { User } from "@/lib/types";

/** Which profile fields casting teams actually filter or look at, and whether they're filled. */
export function profileChecklist(user: User, photoCount: number) {
  const p = user.profile;
  return [
    { key: "avatar", label: "Headshot", done: !!p?.avatarUrl },
    { key: "bio", label: "Short bio", done: !!p?.bio && p.bio.length > 20 },
    { key: "city", label: "City", done: !!p?.city },
    { key: "dob", label: "Date of birth (for playing age)", done: !!p?.dob },
    { key: "categories", label: "Kind of work", done: !!p?.categories.length },
    { key: "skills", label: "Skills", done: !!p?.skills.length },
    { key: "languages", label: "Languages", done: !!p?.languages.length },
    { key: "photos", label: "3+ portfolio photos", done: photoCount >= 3 },
    { key: "showreel", label: "Showreel link", done: !!p?.showreelUrl },
  ];
}
