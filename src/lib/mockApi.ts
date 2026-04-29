// Mock data layer + localStorage simulated APIs for Hirelytic

export type Plan = "free" | "premium" | "enterprise";

export interface Company {
  id: string;
  company_name: string;
  position: string;
  company_size: "small" | "medium" | "large";
  industry_type: string;
  location: string;
  package: Plan;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "company" | "hr";
  companyId: string;
}

export interface Job {
  id: string;
  companyId: string;
  title: string;
  description: string;
  requirements: string;
  salary_min: number;
  salary_max: number;
  experience_level: "junior" | "mid" | "senior" | "lead";
  createdAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  companyId: string;
  applicant_name: string;
  applicant_email: string;
  applicant_phone: string;
  cv_name: string;
  resume_url: string;
  cv_text: string;
  ai_score: number;
  ai_summary: string;
  status: "pending" | "shortlisted" | "rejected";
  createdAt: string;
}

const KEYS = {
  users: "hr_users",
  companies: "hr_companies",
  session: "hr_session",
  jobs: "hr_jobs",
  apps: "hr_apps",
} as const;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}
const uid = () => Math.random().toString(36).slice(2, 10);

// ---------- Users / Auth ----------
export const api = {
  // auth
  signup(payload: { name: string; email: string; password: string; role: User["role"] }) {
    const users = read<User[]>(KEYS.users, []);
    if (users.find((u) => u.email === payload.email)) throw new Error("Email already registered");
    const user: User = { id: uid(), companyId: "", ...payload };
    users.push(user);
    write(KEYS.users, users);
    write(KEYS.session, user.id);
    return user;
  },
  login(email: string, password: string) {
    const users = read<User[]>(KEYS.users, []);
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) throw new Error("Invalid email or password");
    write(KEYS.session, user.id);
    return user;
  },
  logout() {
    localStorage.removeItem(KEYS.session);
  },
  current(): User | null {
    const id = localStorage.getItem(KEYS.session)?.replace(/"/g, "");
    if (!id) return null;
    const users = read<User[]>(KEYS.users, []);
    return users.find((u) => u.id === id) ?? null;
  },

  // company
  createCompany(userId: string, payload: Omit<Company, "id" | "package"> & { package?: Plan }) {
    const companies = read<Company[]>(KEYS.companies, []);
    const company: Company = { id: uid(), package: payload.package ?? "free", ...payload };
    companies.push(company);
    write(KEYS.companies, companies);
    const users = read<User[]>(KEYS.users, []);
    const idx = users.findIndex((u) => u.id === userId);
    if (idx >= 0) {
      users[idx].companyId = company.id;
      write(KEYS.users, users);
    }
    return company;
  },
  updateCompanyPlan(companyId: string, plan: Plan) {
    const companies = read<Company[]>(KEYS.companies, []);
    const idx = companies.findIndex((c) => c.id === companyId);
    if (idx >= 0) {
      companies[idx].package = plan;
      write(KEYS.companies, companies);
      return companies[idx];
    }
    return null;
  },
  getCompany(companyId: string): Company | null {
    return read<Company[]>(KEYS.companies, []).find((c) => c.id === companyId) ?? null;
  },

  // jobs
  createJob(payload: Omit<Job, "id" | "createdAt">): Job {
    const jobs = read<Job[]>(KEYS.jobs, []);
    const job: Job = { id: uid(), createdAt: new Date().toISOString(), ...payload };
    jobs.unshift(job);
    write(KEYS.jobs, jobs);
    return job;
  },
  listJobs(companyId: string): Job[] {
    return read<Job[]>(KEYS.jobs, []).filter((j) => j.companyId === companyId);
  },
  deleteJob(id: string) {
    write(
      KEYS.jobs,
      read<Job[]>(KEYS.jobs, []).filter((j) => j.id !== id),
    );
  },

  // applications
  submitApplication(payload: Omit<Application, "id" | "createdAt" | "ai_score" | "ai_summary" | "status" | "cv_text">): Application {
    const score = Math.floor(40 + Math.random() * 60);
    const status: Application["status"] = score >= 80 ? "shortlisted" : score >= 60 ? "pending" : "rejected";
    const summaries = [
      "Strong technical background with proven leadership experience.",
      "Solid foundation in the requested skill set; some gaps in seniority.",
      "Excellent culture fit, exceptional communication and impact metrics.",
      "Promising candidate with high learning velocity and curiosity.",
      "Mismatch in core requirements — better suited for adjacent role.",
    ];
    const app: Application = {
      id: uid(),
      createdAt: new Date().toISOString(),
      ai_score: score,
      ai_summary: summaries[Math.floor(Math.random() * summaries.length)],
      status,
      cv_text: `Mock parsed CV text for ${payload.applicant_name}.`,
      ...payload,
    };
    const apps = read<Application[]>(KEYS.apps, []);
    apps.unshift(app);
    write(KEYS.apps, apps);
    return app;
  },
  listApplications(companyId: string, jobId?: string): Application[] {
    return read<Application[]>(KEYS.apps, [])
      .filter((a) => a.companyId === companyId)
      .filter((a) => (jobId ? a.jobId === jobId : true));
  },
  updateAppStatus(id: string, status: Application["status"]) {
    const apps = read<Application[]>(KEYS.apps, []);
    const idx = apps.findIndex((a) => a.id === id);
    if (idx >= 0) {
      apps[idx].status = status;
      write(KEYS.apps, apps);
    }
  },
};

// Seed a demo account once for nicer first-run experience
export function seedDemoIfEmpty() {
  const users = read<User[]>(KEYS.users, []);
  if (users.length > 0) return;
  const user = api.signup({ name: "Sarah Chen", email: "demo@hirelytic.io", password: "demo1234", role: "company" });
  const company = api.createCompany(user.id, {
    company_name: "Acme AI Labs",
    position: "Head of Talent",
    company_size: "medium",
    industry_type: "Technology",
    location: "San Francisco, CA",
    package: "enterprise",
  });
  const j1 = api.createJob({
    companyId: company.id,
    title: "Senior Frontend Engineer",
    description: "Build delightful product experiences with React, TypeScript, and design systems.",
    requirements: "5+ yrs React, TypeScript, Tailwind, design system experience.",
    salary_min: 140000,
    salary_max: 180000,
    experience_level: "senior",
  });
  const j2 = api.createJob({
    companyId: company.id,
    title: "ML Engineer",
    description: "Train and deploy candidate scoring models in production.",
    requirements: "Python, PyTorch, MLOps, NLP.",
    salary_min: 160000,
    salary_max: 220000,
    experience_level: "senior",
  });
  const sample = [
    { name: "Alex Morgan", email: "alex@mail.com" },
    { name: "Priya Patel", email: "priya@mail.com" },
    { name: "Diego Souza", email: "diego@mail.com" },
    { name: "Mei Tanaka", email: "mei@mail.com" },
    { name: "Jordan Lee", email: "jordan@mail.com" },
    { name: "Fatima Noor", email: "fatima@mail.com" },
    { name: "Ethan Brooks", email: "ethan@mail.com" },
    { name: "Lina Hassan", email: "lina@mail.com" },
  ];
  sample.forEach((s, i) => {
    api.submitApplication({
      jobId: i % 2 === 0 ? j1.id : j2.id,
      companyId: company.id,
      applicant_name: s.name,
      applicant_email: s.email,
      applicant_phone: "+1 555 0100",
      cv_name: `${s.name.replace(" ", "_")}_CV.pdf`,
      resume_url: "#",
    });
  });
  // Log out the seeded user so visitors land on the public site
  api.logout();
}
