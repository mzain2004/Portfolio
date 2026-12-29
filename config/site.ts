type SiteConfig = {
  url: string;
  phishSlayerUrl: string;
  email: string;
  resumeUrl?: string;
  socials: Array<{
    name: string;
    href: string;
  }>;
};

export const siteConfig: SiteConfig = {
  url: "https://mzain.me",
  phishSlayerUrl: "https://phishslayer.tech",
  email: "m.zain04@hotmail.com",
  // Add public/resume.pdf and resumeUrl: "/resume.pdf" to show a link to it
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/mzain2004/",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/mzain-founder/",
    },
    {
      name: "X (Twitter)",
      href: "https://x.com/mzain2004",
    },
  ],
};
