// Single source of truth for every page style. Keep it free of internal BMW system names,
// volumes and security details: only publish what is already on the CV.

export const profile = {
  name: "Sérgio Lopes",
  role: "Backend & Cloud Software Engineer",
  location: "Porto, Portugal",
  email: "saol09@gmail.com",
  linkedin: "https://www.linkedin.com/in/sergiolopes07",
  linkedinLabel: "linkedin.com/in/sergiolopes07",
  resume: "/resume.pdf",
  headline: "I make critical systems boring: reliable, measurable and easy to run.",
  intro:
    "I solve hard problems, keep production healthy and help my team move faster, mostly with Java, Kafka, AWS and Kubernetes.",
};

export const snapshot = [
  { label: "Now", value: "Backend and cloud at Critical TechWorks, for the BMW Group" },
  { label: "Based in", value: "Porto, Portugal" },
  { label: "Off the clock", value: "Padel, football and travelling" },
];

export const flow = {
  sources: ["Workshop diagnostics", "Over-the-air vehicle data"],
  gateway: "Diagnostic data gateway",
  gatewayNote: "The part I build and run",
  consumers: "BMW engineering teams and the vehicle information platform",
  caption:
    "Every diagnostic readout from the field enters BMW through this gateway. If it stops, that data stops reaching BMW.",
};

export type Stat = { value: string; label: string };

export const impact: Stat[] = [
  { value: "81 → 0", label: "Critical and high cloud security findings after I led the clean-up" },
  { value: "2×", label: "Peak traffic the platform was validated for, ahead of a partner load test" },
  { value: "~30%", label: "Fewer repeat storage reads from a read-through cache, in a production-traffic replay" },
  { value: "1st", label: "Engineer on the team that replaced an 18-year-old after-sales platform" },
];

export const story: string[] = [
  "I got into tech thanks to my mum. She works in the field and encouraged me to give it a try. I studied Software Engineering at ISEP in Porto, and my capstone was an internship at Accenture, where I built the MVP of a privacy-first mobile app and started its Google Cloud data pipeline.",
  "Since then I have found my place in backend and infrastructure. I like the problems underneath everything else: data that has to arrive, services that have to stay up, costs that have to make sense. I prefer to settle them with measurements, not opinions.",
  "I also enjoy the team side of the job: helping colleagues get unstuck, reviewing designs, and leading releases and incidents when things get tense. I work in English every day with colleagues in Germany.",
  "My team works AI-natively. We build our own GitHub Copilot agents and skills that pick up a ticket and implement it, review pull requests, write tests, triage dependency updates and prepare releases, connected to our tools through MCP. AI drafts the work; we stay in charge of design, review and every production step.",
];

export type Role = {
  company: string;
  title: string;
  start: string;
  end: string;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "Critical TechWorks (BMW Group)",
    title: "Backend & Cloud Engineer, Vehicle Data Gateway",
    start: "Jul 2026",
    end: "Present",
    summary: "The business-critical gateway that ingests diagnostic data from workshops and vehicles.",
    points: [
      "Designed the migration of hundreds of millions of historical records from a legacy archive, with a throttled off-peak pipeline, a capacity model and an ADR.",
      "Built a reusable bulk file-export service on AWS Lambda and S3, from technical spike to delivery.",
      "Set up a production-like environment with Terraform, Helm and Argo CD at about 30% under budget.",
      "Validated 2× peak-traffic capacity for a partner load test across ingress, autoscaling, the auth proxy and the cache.",
      "Root-caused Kafka dead-letter incidents, patched a critical JVM CVE across runtime images and led releases with rollback plans.",
      "Work with GitHub Copilot agents and 15+ team-built skills, connected to Jira, Confluence and Grafana through MCP, for coding, review, testing and incident triage. I contribute to the shared skills library.",
    ],
    stack: ["Java 21", "Quarkus", "Kafka", "AWS", "Terraform", "Kubernetes", "Argo CD", "GitHub Copilot"],
  },
  {
    company: "Critical TechWorks (BMW Group)",
    title: "Full-Stack Software Engineer, Vehicle Information Platform",
    start: "Mar 2024",
    end: "Jul 2026",
    summary: "First engineer on the team that rebuilt an 18-year-old after-sales platform, live since 2025.",
    points: [
      "Built a Java 21 and Quarkus backend-for-frontend exposing 9 vehicle-data domains through REST APIs with OIDC.",
      "Built permission-based field filtering for nested DTOs and runtime feature flags on AWS AppConfig.",
      "Brought critical and high cloud security findings from 81 to zero.",
      "Fixed pods running at 120–150% of their memory limit with right-sizing, a bounded cache, timeouts and autoscaling.",
      "Delivered Angular features and shaped requirements with the Product Owner.",
    ],
    stack: ["Java 21", "Quarkus", "Angular", "AWS", "OIDC", "Helm"],
  },
  {
    company: "Deloitte",
    title: "Programmer",
    start: "Sep 2023",
    end: "Mar 2024",
    summary: "Java features on the Guidewire insurance platform for an international client.",
    points: [],
    stack: ["Java", "Guidewire"],
  },
  {
    company: "Accenture",
    title: "Software Engineer Intern",
    start: "Feb 2023",
    end: "Jun 2023",
    summary: "MVP of a privacy-first mobile app in Accenture's innovation lab.",
    points: [
      "Built the app in React Native and TypeScript with Firebase and OAuth.",
      "Started a Google Cloud data pipeline with Pub/Sub, Cloud Functions and BigQuery.",
      "Reached 89% Jest test coverage.",
    ],
    stack: ["React Native", "TypeScript", "GCP"],
  },
];

export const education = {
  degree: "BSc in Software Engineering",
  school: "ISEP – Instituto Superior de Engenharia do Porto",
  years: "2019 – 2023",
};

export type SkillGroup = { group: string; items: string[] };

export const skills: SkillGroup[] = [
  { group: "Backend", items: ["Java", "Quarkus", "REST APIs", "Apache Kafka", "Event-driven architecture", "Redis", "MongoDB", "OAuth 2.0 / OIDC"] },
  { group: "Cloud", items: ["AWS Lambda", "S3", "EKS", "IAM", "Secrets Manager", "AppConfig"] },
  { group: "Platform", items: ["Terraform", "Kubernetes", "Helm", "Argo CD", "Docker", "Istio", "GitHub Actions"] },
  { group: "Observability", items: ["Prometheus", "Grafana", "OpenTelemetry"] },
  { group: "AI-native", items: ["GitHub Copilot agents", "Custom agents and skills", "MCP", "Prompt engineering"] },
  { group: "Testing", items: ["JUnit 5", "Mockito", "REST Assured", "WireMock", "Testcontainers", "SonarQube"] },
  { group: "Frontend", items: ["Angular", "TypeScript", "RxJS", "React"] },
];

export const certifications = [
  "AWS Certified Cloud Practitioner",
  "Professional Scrum Developer I",
  "Azure Fundamentals (AZ-900)",
  "Cambridge B2 First",
];

export const languages = ["Portuguese (native)", "English (fluent)", "Spanish (intermediate)"];
