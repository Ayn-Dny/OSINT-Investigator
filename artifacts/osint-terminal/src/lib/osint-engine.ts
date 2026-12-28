import {
  FIRST_NAMES_BY_NATIONALITY,
  LAST_NAMES_BY_NATIONALITY,
  CITIES_BY_RESIDENCY,
  JOBS_BY_SECTOR,
  UNIVERSITIES,
  SOCIAL_PLATFORMS,
  EMAIL_PROVIDERS,
  PHONE_COUNTRY_CODES,
  IP_RANGES,
  SCAN_SOURCES,
} from "./mock-data";

export interface SubjectInput {
  name?: string;
  age?: string;
  nationality?: string;
  ethnicity?: string;
  residency?: string;
  job?: string;
  education?: string;
  languages?: string;
  email?: string;
  phone?: string;
  username?: string;
  notes?: string;
}

export interface SocialProfile {
  platform: string;
  username: string;
  url: string;
  followers: number;
  posts: number;
  active: boolean;
  lastSeen: string;
}

export interface LocationRecord {
  city: string;
  country: string;
  zip: string;
  period: string;
  confidence: number;
  source: string;
}

export interface AssociateRecord {
  name: string;
  relationship: string;
  confidence: number;
  sharedLocations: number;
}

export interface BreachRecord {
  source: string;
  date: string;
  dataExposed: string[];
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
}

export interface OsintReport {
  targetId: string;
  generatedAt: string;
  confidenceScore: number;
  fullName: string;
  aliases: string[];
  age: number;
  nationality: string;
  ethnicity: string;
  currentLocation: LocationRecord;
  locationHistory: LocationRecord[];
  occupation: string;
  employer: string;
  education: { institution: string; degree: string; year: string }[];
  languages: string[];
  emails: { address: string; breach: boolean; primary: boolean }[];
  phones: { number: string; type: string; carrier: string }[];
  socialProfiles: SocialProfile[];
  associates: AssociateRecord[];
  breaches: BreachRecord[];
  ipAddresses: string[];
  domains: string[];
  riskScore: number;
  riskFactors: string[];
  sourcesScanned: string[];
  rawDataPoints: number;
}

function hashString(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) + hash + str.charCodeAt(i);
    hash = hash & hash;
  }
  return Math.abs(hash);
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

function pickN<T>(arr: T[], n: number, rng: () => number): T[] {
  const shuffled = [...arr].sort(() => rng() - 0.5);
  return shuffled.slice(0, n);
}

function generatePhone(countryCode: string, rng: () => number): string {
  const area = Math.floor(rng() * 900) + 100;
  const mid = Math.floor(rng() * 900) + 100;
  const end = Math.floor(rng() * 9000) + 1000;
  return `${countryCode} (${area}) ${mid}-${end}`;
}

function generateIP(prefix: string, rng: () => number): string {
  const c = Math.floor(rng() * 254) + 1;
  const d = Math.floor(rng() * 254) + 1;
  return `${prefix}${c}.${d}`;
}

function yearAgo(years: number): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() - years);
  return d.toISOString().split("T")[0];
}

function formatDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split("T")[0];
}

export function generateReport(input: SubjectInput): OsintReport {
  const seedStr = JSON.stringify(input) + "osint-salt-v1";
  const seed = hashString(seedStr);
  const rng = seededRandom(seed);

  const natKey = (input.nationality || "default").toLowerCase().replace(/[^a-z]/g, "");
  const resKey = (input.residency || "usa").toLowerCase().replace(/[^a-z]/g, "");

  const firstNames = FIRST_NAMES_BY_NATIONALITY[natKey] || FIRST_NAMES_BY_NATIONALITY["default"];
  const lastNames = LAST_NAMES_BY_NATIONALITY[natKey] || LAST_NAMES_BY_NATIONALITY["default"];
  const cities = CITIES_BY_RESIDENCY[resKey] || CITIES_BY_RESIDENCY["default"];

  let firstName = "";
  let lastName = "";
  if (input.name) {
    const parts = input.name.trim().split(/\s+/);
    firstName = parts[0];
    lastName = parts.slice(1).join(" ") || pick(lastNames, rng);
  } else {
    firstName = pick(firstNames, rng);
    lastName = pick(lastNames, rng);
  }
  const fullName = `${firstName} ${lastName}`;

  const age = input.age ? parseInt(input.age) || Math.floor(rng() * 40) + 22 : Math.floor(rng() * 40) + 22;

  const jobSector = input.job ? input.job.toLowerCase() : "default";
  const jobKey = Object.keys(JOBS_BY_SECTOR).find(k => jobSector.includes(k)) || "default";
  const occupation = input.job || pick(JOBS_BY_SECTOR[jobKey], rng);

  const employers = [
    "Nexus Technologies", "Global Dynamics Inc.", "Cipher Analytics",
    "QuantumSoft Solutions", "Atlas Consulting Group", "Meridian Capital",
    "Vortex Systems", "Ironclad Security", "Apex Ventures", "Eclipse Corp",
    "Redstone Partners", "Horizon Digital", "Synapse AI", "Fortrex LLC",
  ];
  const employer = pick(employers, rng);

  const institution = input.education || pick(UNIVERSITIES, rng);
  const degrees = ["Bachelor of Science", "Master of Science", "Bachelor of Arts", "Master of Arts", "PhD", "MBA", "Bachelor of Engineering"];
  const majors = ["Computer Science", "Finance", "Political Science", "Engineering", "Mathematics", "Business Administration", "Law", "Physics", "Economics", "Psychology"];
  const gradYear = (new Date().getFullYear() - (age - 18) - Math.floor(rng() * 4)).toString();
  const education = [
    { institution, degree: `${pick(degrees, rng)} in ${pick(majors, rng)}`, year: gradYear },
  ];
  if (rng() > 0.4) {
    const gradYear2 = (parseInt(gradYear) + 2 + Math.floor(rng() * 3)).toString();
    education.push({
      institution: pick(UNIVERSITIES, rng),
      degree: `${pick(["Master of Science", "MBA", "PhD", "LLM"], rng)} in ${pick(majors, rng)}`,
      year: gradYear2,
    });
  }

  const langList = input.languages
    ? input.languages.split(",").map(l => l.trim())
    : [input.nationality?.toLowerCase().includes("french") ? "French" : input.nationality?.toLowerCase().includes("german") ? "German" : "English"];
  if (!langList.includes("English") && rng() > 0.3) langList.push("English");
  if (rng() > 0.6) langList.push(pick(["Spanish", "Mandarin", "Arabic", "Portuguese", "Japanese", "Russian", "Hindi"], rng));

  const countryCode = PHONE_COUNTRY_CODES[natKey] || PHONE_COUNTRY_CODES["default"];
  const phones = [
    { number: generatePhone(countryCode, rng), type: "Mobile", carrier: pick(["T-Mobile", "AT&T", "Verizon", "Vodafone", "Orange", "O2"], rng) },
  ];
  if (rng() > 0.5) {
    phones.push({ number: generatePhone(countryCode, rng), type: "Work", carrier: "VOIP/Corporate" });
  }

  const usernameBase = input.username || `${firstName.toLowerCase()}${lastName.toLowerCase()}`;
  const usernameSuffix = Math.floor(rng() * 999);
  const aliases = [
    usernameBase,
    `${usernameBase}${usernameSuffix}`,
    `${firstName.toLowerCase()}.${lastName.toLowerCase()}`,
    `${firstName.toLowerCase()[0]}${lastName.toLowerCase()}`,
  ];

  const primaryEmail = input.email || `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${pick(EMAIL_PROVIDERS, rng)}`;
  const emails = [
    { address: primaryEmail, breach: rng() > 0.5, primary: true },
    { address: `${usernameBase}@${pick(EMAIL_PROVIDERS, rng)}`, breach: rng() > 0.7, primary: false },
  ];
  if (rng() > 0.5) {
    emails.push({ address: `${firstName.toLowerCase()}${Math.floor(rng() * 99)}@protonmail.com`, breach: false, primary: false });
  }

  const ipPrefix = IP_RANGES[resKey] || IP_RANGES["default"];
  const ipAddresses = Array.from({ length: Math.floor(rng() * 3) + 2 }, () => generateIP(ipPrefix, rng));

  const numProfiles = Math.floor(rng() * 4) + 3;
  const platforms = pickN(SOCIAL_PLATFORMS, numProfiles, rng);
  const socialProfiles: SocialProfile[] = platforms.map(p => ({
    platform: p.name,
    username: pick([usernameBase, `${usernameBase}${usernameSuffix}`, `${firstName.toLowerCase()}${lastName.toLowerCase()}`], rng),
    url: `https://${p.domain}/${usernameBase}`,
    followers: Math.floor(rng() * 5000) + 50,
    posts: Math.floor(rng() * 800) + 10,
    active: rng() > 0.3,
    lastSeen: formatDate(Math.floor(rng() * 120)),
  }));

  const currentCity = pick(cities, rng);
  const currentLocation: LocationRecord = {
    city: currentCity.city,
    country: currentCity.country,
    zip: currentCity.zip,
    period: `${yearAgo(Math.floor(rng() * 3) + 1)} — Present`,
    confidence: Math.floor(rng() * 20) + 78,
    source: pick(SCAN_SOURCES, rng),
  };

  const locationHistory: LocationRecord[] = [currentLocation];
  const numPast = Math.floor(rng() * 3) + 1;
  for (let i = 0; i < numPast; i++) {
    const pastCities = CITIES_BY_RESIDENCY[pick(["usa", "uk", "germany", "france", "default"], rng)] || cities;
    const pastCity = pick(pastCities, rng);
    const yearsBack = (i + 1) * 2 + Math.floor(rng() * 2);
    locationHistory.push({
      city: pastCity.city,
      country: pastCity.country,
      zip: pastCity.zip,
      period: `${yearAgo(yearsBack + 2)} — ${yearAgo(yearsBack)}`,
      confidence: Math.floor(rng() * 30) + 50,
      source: pick(SCAN_SOURCES, rng),
    });
  }

  const relTypes = ["Known Associate", "Family Member", "Colleague", "Business Partner", "Former Classmate", "Neighbor"];
  const associates: AssociateRecord[] = Array.from({ length: Math.floor(rng() * 4) + 2 }, () => {
    const fn = pick(firstNames, rng);
    const ln = pick(lastNames, rng);
    return {
      name: `${fn} ${ln}`,
      relationship: pick(relTypes, rng),
      confidence: Math.floor(rng() * 40) + 55,
      sharedLocations: Math.floor(rng() * 5) + 1,
    };
  });

  const breachSources = ["LinkedIn 2021", "Adobe 2013", "Equifax 2017", "Twitter 2022", "LastPass 2022", "RockYou2021", "Canva 2019", "MySpace 2013", "Collection #1 2019", "Chegg 2020"];
  const numBreaches = Math.floor(rng() * 3);
  const breaches: BreachRecord[] = Array.from({ length: numBreaches }, () => ({
    source: pick(breachSources, rng),
    date: yearAgo(Math.floor(rng() * 8) + 1),
    dataExposed: pickN(["Email", "Password Hash", "Phone", "Name", "DOB", "Address", "IP Address", "Username"], Math.floor(rng() * 4) + 2, rng),
    severity: pick(["LOW", "MEDIUM", "HIGH", "CRITICAL"], rng) as BreachRecord["severity"],
  }));

  const domainBase = `${firstName.toLowerCase()}${lastName.toLowerCase()}`;
  const domains = rng() > 0.5 ? [
    `${domainBase}.com`,
    `${domainBase}.io`,
  ].filter(() => rng() > 0.4) : [];

  const numSources = Math.floor(rng() * 8) + 10;
  const sourcesScanned = pickN(SCAN_SOURCES, numSources, rng);

  const rawDataPoints = Math.floor(rng() * 800) + 200;
  const confidenceScore = Math.floor(rng() * 30) + 65;
  const riskScore = breaches.length * 15 + (emails.filter(e => e.breach).length * 10) + Math.floor(rng() * 30);
  const cappedRisk = Math.min(riskScore, 95);

  const riskFactors: string[] = [];
  if (breaches.length > 0) riskFactors.push(`${breaches.length} data breach exposure(s) detected`);
  if (emails.some(e => e.breach)) riskFactors.push("Email address found in credential leaks");
  if (domains.length > 0) riskFactors.push("Registered domain(s) associated with subject");
  if (cappedRisk > 60) riskFactors.push("Elevated digital footprint across multiple platforms");
  if (rng() > 0.6) riskFactors.push("VPN/proxy usage detected in IP history");

  return {
    targetId: `TGT-${seed.toString(16).toUpperCase().slice(0, 8)}`,
    generatedAt: new Date().toISOString(),
    confidenceScore,
    fullName,
    aliases,
    age,
    nationality: input.nationality || "Unknown",
    ethnicity: input.ethnicity || "Not Specified",
    currentLocation,
    locationHistory,
    occupation,
    employer,
    education,
    languages: langList,
    emails,
    phones,
    socialProfiles,
    associates,
    breaches,
    ipAddresses,
    domains,
    riskScore: cappedRisk,
    riskFactors,
    sourcesScanned,
    rawDataPoints,
  };
}

export interface ScanStep {
  message: string;
  duration: number;
  source?: string;
}

export function generateScanSteps(input: SubjectInput): ScanStep[] {
  const steps: ScanStep[] = [
    { message: "Initializing OSINT scan engine...", duration: 300 },
    { message: "Parsing subject parameters...", duration: 200 },
    { message: "Establishing anonymous proxy chain...", duration: 600 },
  ];

  if (input.name) steps.push({ message: `Querying public records for "${input.name}"...`, duration: 700, source: "Public Records Archive" });
  if (input.email) steps.push({ message: `Cross-referencing email: ${input.email}...`, duration: 800, source: "Email Breach Database" });
  if (input.phone) steps.push({ message: `Reverse lookup on phone number...`, duration: 600, source: "Phone Number Lookup" });
  if (input.username) steps.push({ message: `Enumerating username "${input.username}" across platforms...`, duration: 900, source: "Social Media Aggregator" });
  if (input.nationality) steps.push({ message: `Filtering records by nationality: ${input.nationality}...`, duration: 400 });
  if (input.residency) steps.push({ message: `Searching address history in ${input.residency}...`, duration: 700, source: "Address History DB" });
  if (input.job) steps.push({ message: `Scanning professional networks for "${input.job}"...`, duration: 800, source: "LinkedIn Profile Index" });
  if (input.education) steps.push({ message: `Querying academic records: ${input.education}...`, duration: 600, source: "Academic Records Repository" });

  steps.push(
    { message: "Scraping social media footprints...", duration: 1100, source: "Social Media Aggregator" },
    { message: "Checking breach databases...", duration: 900, source: "Email Breach Database" },
    { message: "Analyzing IP geolocation history...", duration: 700, source: "Geolocation API" },
    { message: "Cross-referencing domain registrations...", duration: 500, source: "Domain Registry" },
    { message: "Building associates graph...", duration: 800 },
    { message: "Scanning dark web indices...", duration: 1200, source: "Dark Web Monitor" },
    { message: "Aggregating court and public records...", duration: 600, source: "Court Records API" },
    { message: "Calculating confidence scores...", duration: 400 },
    { message: "Generating intelligence report...", duration: 500 },
    { message: "SCAN COMPLETE.", duration: 200 },
  );

  return steps;
}
