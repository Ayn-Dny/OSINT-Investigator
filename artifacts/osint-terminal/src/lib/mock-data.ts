export const FIRST_NAMES_BY_NATIONALITY: Record<string, string[]> = {
  american: ["James", "Michael", "Robert", "David", "William", "John", "Richard", "Thomas", "Charles", "Daniel"],
  british: ["Oliver", "Harry", "Jack", "George", "Noah", "Charlie", "Jacob", "Alfie", "Freddie", "Oscar"],
  french: ["Lucas", "Hugo", "Nathan", "Théo", "Maxime", "Tom", "Ethan", "Léo", "Louis", "Antoine"],
  german: ["Lukas", "Jonas", "Luca", "Tim", "Leon", "Finn", "Elias", "Paul", "Felix", "Max"],
  russian: ["Aleksandr", "Dmitri", "Ivan", "Sergei", "Nikolai", "Andrei", "Vladimir", "Mikhail", "Pavel", "Alexei"],
  chinese: ["Wei", "Fang", "Jian", "Ming", "Lei", "Hao", "Xin", "Tao", "Peng", "Chao"],
  default: ["Alex", "Jordan", "Morgan", "Taylor", "Casey", "Riley", "Dakota", "Avery", "Quinn", "Reese"],
};

export const LAST_NAMES_BY_NATIONALITY: Record<string, string[]> = {
  american: ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Wilson", "Anderson"],
  british: ["Smith", "Jones", "Williams", "Brown", "Taylor", "Davies", "Evans", "Wilson", "Thomas", "Roberts"],
  french: ["Martin", "Bernard", "Dubois", "Thomas", "Robert", "Richard", "Petit", "Durand", "Leroy", "Moreau"],
  german: ["Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker", "Schulz", "Hoffmann"],
  russian: ["Ivanov", "Petrov", "Sidorov", "Kuznetsov", "Popov", "Fedorov", "Morozov", "Sokolov", "Volkov", "Lebedev"],
  chinese: ["Wang", "Li", "Zhang", "Liu", "Chen", "Yang", "Huang", "Zhao", "Wu", "Zhou"],
  default: ["Anderson", "Taylor", "Martinez", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Davis", "Wilson"],
};

export const CITIES_BY_RESIDENCY: Record<string, { city: string; zip: string; country: string }[]> = {
  usa: [
    { city: "New York", zip: "10001", country: "USA" },
    { city: "Los Angeles", zip: "90001", country: "USA" },
    { city: "Chicago", zip: "60601", country: "USA" },
    { city: "Houston", zip: "77001", country: "USA" },
    { city: "Phoenix", zip: "85001", country: "USA" },
  ],
  uk: [
    { city: "London", zip: "EC1A", country: "United Kingdom" },
    { city: "Manchester", zip: "M1", country: "United Kingdom" },
    { city: "Birmingham", zip: "B1", country: "United Kingdom" },
    { city: "Leeds", zip: "LS1", country: "United Kingdom" },
    { city: "Glasgow", zip: "G1", country: "United Kingdom" },
  ],
  germany: [
    { city: "Berlin", zip: "10115", country: "Germany" },
    { city: "Munich", zip: "80331", country: "Germany" },
    { city: "Hamburg", zip: "20095", country: "Germany" },
    { city: "Frankfurt", zip: "60311", country: "Germany" },
    { city: "Cologne", zip: "50667", country: "Germany" },
  ],
  france: [
    { city: "Paris", zip: "75001", country: "France" },
    { city: "Lyon", zip: "69001", country: "France" },
    { city: "Marseille", zip: "13001", country: "France" },
    { city: "Toulouse", zip: "31000", country: "France" },
    { city: "Nice", zip: "06000", country: "France" },
  ],
  default: [
    { city: "Toronto", zip: "M5H", country: "Canada" },
    { city: "Sydney", zip: "2000", country: "Australia" },
    { city: "Amsterdam", zip: "1011", country: "Netherlands" },
    { city: "Stockholm", zip: "111 29", country: "Sweden" },
    { city: "Dubai", zip: "00000", country: "UAE" },
  ],
};

export const JOBS_BY_SECTOR: Record<string, string[]> = {
  tech: ["Software Engineer", "Data Scientist", "DevOps Engineer", "Product Manager", "UX Designer", "Systems Architect", "Security Analyst", "Machine Learning Engineer"],
  finance: ["Financial Analyst", "Investment Banker", "Portfolio Manager", "Risk Analyst", "Accountant", "CFO", "Hedge Fund Manager", "Compliance Officer"],
  healthcare: ["Physician", "Nurse Practitioner", "Medical Researcher", "Pharmacist", "Radiologist", "Surgeon", "Clinical Psychologist", "Hospital Administrator"],
  law: ["Attorney", "Legal Counsel", "Judge", "Public Defender", "Corporate Lawyer", "Criminal Defense Attorney", "Paralegal", "Legal Analyst"],
  education: ["Professor", "Research Scientist", "Academic Dean", "School Principal", "Curriculum Developer", "Department Chair", "Lecturer", "Academic Advisor"],
  default: ["Consultant", "Project Manager", "Business Analyst", "Operations Director", "Marketing Manager", "Sales Director", "HR Manager", "Executive Assistant"],
};

export const UNIVERSITIES: string[] = [
  "Harvard University", "MIT", "Stanford University", "Oxford University",
  "Cambridge University", "Yale University", "Columbia University", "UCLA",
  "University of Chicago", "Princeton University", "Johns Hopkins University",
  "Duke University", "University of Michigan", "NYU", "Georgetown University",
  "London School of Economics", "ETH Zurich", "Sorbonne University",
  "University of Toronto", "National University of Singapore",
];

export const SOCIAL_PLATFORMS: { name: string; domain: string }[] = [
  { name: "LinkedIn", domain: "linkedin.com" },
  { name: "Twitter/X", domain: "twitter.com" },
  { name: "GitHub", domain: "github.com" },
  { name: "Instagram", domain: "instagram.com" },
  { name: "Facebook", domain: "facebook.com" },
  { name: "Reddit", domain: "reddit.com" },
  { name: "Medium", domain: "medium.com" },
  { name: "YouTube", domain: "youtube.com" },
];

export const EMAIL_PROVIDERS = ["gmail.com", "outlook.com", "yahoo.com", "protonmail.com", "icloud.com"];

export const PHONE_COUNTRY_CODES: Record<string, string> = {
  american: "+1",
  british: "+44",
  french: "+33",
  german: "+49",
  russian: "+7",
  chinese: "+86",
  default: "+1",
};

export const IP_RANGES: Record<string, string> = {
  usa: "104.28.",
  uk: "81.2.",
  germany: "77.87.",
  france: "85.170.",
  russia: "5.188.",
  china: "180.149.",
  default: "192.168.",
};

export const SCAN_SOURCES = [
  "WHOIS Database",
  "Public Records Archive",
  "Social Media Aggregator",
  "LinkedIn Profile Index",
  "Email Breach Database",
  "Domain Registry",
  "Court Records API",
  "Phone Number Lookup",
  "Address History DB",
  "Professional Licensing Board",
  "Academic Records Repository",
  "Business Registry",
  "Electoral Roll",
  "Credit Header Data",
  "Public Tax Filings",
  "Web Scraper (Google Cache)",
  "PasteBin Archive",
  "Dark Web Monitor",
  "Geolocation API",
  "IP Intelligence Feed",
];
