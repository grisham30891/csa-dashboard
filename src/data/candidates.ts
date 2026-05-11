export interface Candidate {
  rank: number
  rankChange: "up" | "down" | "same"
  handle: string
  avatarUrl: string
  avatarFallback: string
  fullName: string
  primarySkills: string[]
  groups: string[]
  status: "National Squad" | "In Testing" | "Shortlisted" | "Candidate"
  totalScore: number
}

export const candidates: Candidate[] = [
  { rank: 1, rankChange: "up", handle: "rootx", avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=rootx", avatarFallback: "RX", fullName: "Alex Johnson", primarySkills: ["Web Security", "Linux OS"], groups: ["thehackerscrew", "r3kapig"], status: "National Squad", totalScore: 1299 },
  { rank: 2, rankChange: "up", handle: "nullbyte", avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=nullbyte", avatarFallback: "NB", fullName: "Marcus Chen", primarySkills: ["Cryptography", "PWN - Binary"], groups: ["kalmarunionen", "Nu1L"], status: "National Squad", totalScore: 1130 },
  { rank: 3, rankChange: "same", handle: "hexray", avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=hexray", avatarFallback: "HR", fullName: "Sarah Mitchell", primarySkills: ["Digital Forensics", "Threat Hunting"], groups: ["Pudge Fun Club", "organizers"], status: "National Squad", totalScore: 560 },
  { rank: 4, rankChange: "up", handle: "0xShadow", avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=0xShadow", avatarFallback: "OS", fullName: "Ahmad Rahman", primarySkills: ["Linux OS", "PWN - Binary"], groups: ["Infobahn", "C4T BuT S4D"], status: "In Testing", totalScore: 480 },
  { rank: 5, rankChange: "down", handle: "bitflip", avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=bitflip", avatarFallback: "BF", fullName: "Emma Williams", primarySkills: ["Web Security", "Windows OS"], groups: ["thehackerscrew"], status: "In Testing", totalScore: 448 },
  { rank: 6, rankChange: "up", handle: "xorbyte", avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=xorbyte", avatarFallback: "XB", fullName: "Daniel Park", primarySkills: ["Cryptography"], groups: ["Nu1L", "r3kapig", "Infobahn"], status: "Shortlisted", totalScore: 432 },
  { rank: 7, rankChange: "down", handle: "root_92", avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=root92", avatarFallback: "R9", fullName: "Lily Thompson", primarySkills: ["Digital Forensics", "Linux OS"], groups: ["kalmarunionen"], status: "Shortlisted", totalScore: 390 },
  { rank: 8, rankChange: "same", handle: "crypt0", avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=crypt0", avatarFallback: "CR", fullName: "James Wilson", primarySkills: ["Web Security", "Threat Hunting"], groups: ["C4T BuT S4D", "Pudge Fun Club"], status: "Candidate", totalScore: 360 },
  { rank: 9, rankChange: "up", handle: "bufferOverflow", avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=bufferOverflow", avatarFallback: "BO", fullName: "Priya Sharma", primarySkills: ["PWN - Binary", "Windows OS"], groups: ["organizers"], status: "Candidate", totalScore: 320 },
  { rank: 10, rankChange: "down", handle: "stacktrace", avatarUrl: "https://api.dicebear.com/7.x/personas/svg?seed=stacktrace", avatarFallback: "ST", fullName: "Chris Anderson", primarySkills: ["Cryptography", "Digital Forensics", "Linux OS"], groups: ["Nu1L"], status: "Candidate", totalScore: 280 },
  { rank: 11, rankChange: "down", handle: "netrunner", avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=netrunner", avatarFallback: "NR", fullName: "Zoe Martinez", primarySkills: ["Web Security"], groups: ["Infobahn", "r3kapig"], status: "Candidate", totalScore: 220 },
]

export const statCards = [
  { label: "Candidate Pool", value: 125, icon: "bot" as const },
  { label: "In Testing", value: 14, icon: "clipboard" as const },
  { label: "Shortlisted", value: 21, icon: "listChecks" as const },
  { label: "National Squad", value: 10, icon: "medal" as const },
]
