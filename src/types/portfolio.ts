export type Project = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  role: string;
  year: string;
  stack: string[];
  image: string;
  proofImages: string[];
  featured: boolean;
};

export type Certification = {
  title: string;
  issuer: string;
  issued: string;
  credentialId: string;
  image: string;
  skills: string[];
};
