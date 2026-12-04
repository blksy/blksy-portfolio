export interface PlayerProfile {
  username: string;
  role: string;
  specialization: string;
  location: string;
  languages: string[];
  interests: string[];
  technologies: string[];
  available: boolean;
}

export const playerProfile: PlayerProfile = {
  username: "BLKSY_",
  role: "Software Developer",
  specialization: "Full-stack development",
  location: "Poznań, Poland",
  languages: ["Polish", "English C1"],
  interests: ["Coding", "Gaming", "Travels", "Music"],
  technologies: ["Python", "Django", "React", "TypeScript", "SQL"],
  available: true,
};
