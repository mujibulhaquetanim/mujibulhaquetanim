const githubAvatar = "https://avatars.githubusercontent.com/u/70325279?v=4";

export const site = {
  name: "Mujibul Haque Tanim",
  shortName: "Tanim",
  role: "Backend-focused AI Engineer",
  url: "https://mujibulhaquetanim.dev",
  email: "info@mujibulhaquetanim.dev",
  location: "Chattogram, Bangladesh",
  timeZone: "Asia/Dhaka",
  resume: "/Mujibulhaquetanim-resume.pdf",
  githubUser: "mujibulhaquetanim",
  description:
    "Backend-focused AI Engineer at MeshEver building multi-tenant SaaS, real-time systems and AI agents with TypeScript, NestJS, PostgreSQL and Next.js.",
  employer: { name: "MeshEver", url: "https://meshever.com" },
  avatar: githubAvatar,
  // LinkedIn photo, falls back to GitHub. Host is allowed in next.config.ts.
  photo: `https://unavatar.io/linkedin/mujibulhaquetanim?fallback=${encodeURIComponent(githubAvatar)}`,
};

export const socials = [
  { label: "GitHub", url: "https://github.com/mujibulhaquetanim" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/mujibulhaquetanim/" },
  { label: "X", url: "https://twitter.com/mmhtanim" },
  { label: "Kaggle", url: "https://www.kaggle.com/mujibulhaque" },
] as const;
