export type Gender = "female" | "male" | "non-binary";

export interface Identity {
  stageName: string;
  legalName: string;
  age: number;
  gender: Gender;
  height: string;
  measurements: string;
  cupSize?: string;
  bodyType: string;
  shortBio: string;
  aboutMe: string;
  tags: string[];
  links: {
    onlyfans: string;
    fansly: string;
    twitter: string;
    instagram: string;
    linktree: string;
  };
  payments: {
    cashapp: string;
    venmo: string;
    paypal: string;
    crypto: string;
  };
  username: string;
}

const firstNamesF = ["Lexi", "Mia", "Riley", "Chloe", "Zoe", "Aria", "Jade", "Kira", "Luna", "Nova", "Stella", "Ivy", "Scarlett", "Aurora", "Violet", "Hazel", "Ruby"];
const firstNamesM = ["Jax", "Zane", "Ryder", "Chase", "Cole", "Asher", "Knox", "Mace", "Jude", "Ezra", "Silas", "Rowan", "Finn", "Levi", "Micah", "Axel"];
const firstNamesNB = ["Phoenix", "River", "Skyler", "Jordan", "Cameron", "Quinn", "Sage", "Avery", "Reese", "Hayden", "Rory", "Finley", "Eden", "Rylan"];

const lastNames = ["Thorn", "Luxe", "Vale", "St. James", "Sterling", "Monroe", "Winters", "Knight", "Fox", "Rose", "Black", "Cross", "Wild", "Frost", "Pierce", "Steele", "Vance"];

const legalFirstF = ["Jessica", "Ashley", "Amanda", "Sarah", "Brittany", "Megan", "Emily", "Samantha", "Lauren", "Kayla"];
const legalFirstM = ["Michael", "Christopher", "Matthew", "Joshua", "Jacob", "Nicholas", "Andrew", "Daniel", "Tyler", "Joseph"];
const legalFirstNB = ["Alex", "Taylor", "Jamie", "Casey", "Morgan", "Riley", "Dakota", "Jesse", "Drew", "Peyton"];
const legalLast = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor"];

const tagsPool = ["Solo", "Cosplay", "BDSM", "Couples", "Feet", "Domination", "Submissive", "Goth", "E-Girl", "Gamer", "MILF", "DILF", "Twink", "Brat", "Rope Play", "Voyeurism", "Exhibitionism", "Tattoos", "Piercings", "Lingerie", "Latex"];

const bodyTypesF = ["Petite", "Curvy", "Athletic", "Thick", "Slim", "Voluptuous", "Fit"];
const bodyTypesM = ["Athletic", "Muscular", "Lean", "Dad Bod", "Bear", "Twink", "Jock"];
const bodyTypesNB = ["Androgynous", "Lean", "Athletic", "Soft", "Slim"];

const cupSizes = ["A", "B", "C", "D", "DD", "E", "F", "FF", "G"];
const heightInches = [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76];

const cryptoAddresses = [
  "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
  "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
  "bc1qwdq4gzd6sqcqy8zqn28yrf2490p83kkfjhx9zl",
  "0x32Be343B94f860124dC4fEe278FDCBD38C102D88"
];

function sample<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function sampleMultiple<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateIdentity(preferredGender?: Gender | "any"): Identity {
  const genderChoice: Gender = preferredGender === "any" || !preferredGender 
    ? sample(["female", "male", "non-binary"]) 
    : preferredGender;

  let fNames, lNamesFirst, bodyTypesPool;
  let measurementsStr = "";
  let cupSizeStr = undefined;

  if (genderChoice === "female") {
    fNames = firstNamesF;
    lNamesFirst = legalFirstF;
    bodyTypesPool = bodyTypesF;
    const waist = randomInt(22, 34);
    const hips = randomInt(32, 45);
    const bust = waist + randomInt(8, 14);
    measurementsStr = `${bust}-${waist}-${hips}`;
    cupSizeStr = sample(cupSizes);
  } else if (genderChoice === "male") {
    fNames = firstNamesM;
    lNamesFirst = legalFirstM;
    bodyTypesPool = bodyTypesM;
    const chest = randomInt(36, 48);
    const waist = randomInt(28, 40);
    measurementsStr = `Chest: ${chest}", Waist: ${waist}"`;
  } else {
    fNames = firstNamesNB;
    lNamesFirst = legalFirstNB;
    bodyTypesPool = bodyTypesNB;
    const chest = randomInt(30, 42);
    const waist = randomInt(26, 36);
    const hips = randomInt(30, 42);
    measurementsStr = `${chest}-${waist}-${hips}`;
    if (Math.random() > 0.5) cupSizeStr = sample(["A", "B", "C"]);
  }

  const stageName = `${sample(fNames)} ${sample(lastNames)}`;
  const legalName = `${sample(lNamesFirst)} ${sample(legalLast)}`;
  const age = randomInt(18, 35);
  const heightIn = sample(heightInches);
  const heightStr = `${Math.floor(heightIn / 12)}'${heightIn % 12}"`;
  const bodyType = sample(bodyTypesPool);
  
  const tags = sampleMultiple(tagsPool, randomInt(5, 6));

  const username = stageName.toLowerCase().replace(/[^a-z0-9]/g, "") + randomInt(10, 99);

  const shortBio = `Welcome to my dark side. I am ${stageName}, your new favorite obsession. Let us explore boundaries together.`;
  
  const aboutMe = `I am ${stageName}, and I specialize in giving you exactly what you crave. Behind closed doors, I am a mix of sweet and wicked, leaning heavily into my favorite kinks: ${tags.slice(0, 3).join(", ")}. Whether I am playing the ${genderChoice === 'female' ? 'goddess' : genderChoice === 'male' ? 'master' : 'muse'} or exploring new sensations, I put my entire soul into my content. 

My direct messages are always open for custom requests, tailored specifically to your deepest fantasies. I believe in authenticity, raw passion, and pushing the limits of pleasure. Subscribe, lock the door, and let us get lost in each other.`;

  return {
    stageName,
    legalName,
    age,
    gender: genderChoice,
    height: heightStr,
    measurements: measurementsStr,
    cupSize: cupSizeStr,
    bodyType,
    shortBio,
    aboutMe,
    tags,
    username,
    links: {
      onlyfans: `https://onlyfans.com/${username}`,
      fansly: `https://fansly.com/${username}`,
      twitter: `https://x.com/${username}`,
      instagram: `https://instagram.com/${username}`,
      linktree: `https://linktr.ee/${username}`
    },
    payments: {
      cashapp: `https://cash.app/$${username}`,
      venmo: `https://venmo.com/${username}`,
      paypal: `https://paypal.me/${username}`,
      crypto: sample(cryptoAddresses)
    }
  };
}
