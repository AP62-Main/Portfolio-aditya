/**
 * Central configuration — update these values for your live deployment.
 * Leave a field as an empty string to hide that link in the UI.
 */
export const siteConfig = {
  name: 'Aditya Prasad',
  title: 'Full-Stack Developer · CSE Student · Founder',
  githubUsername: '',
  email: '',
  linkedin: '',
  resumeUrl: '/resume.pdf',
  portfolioUrl: '',
  build: '2026.08',
  location: 'India',
  status: 'AVAILABLE FOR WORK',
};

export const socialLinks = [
  { id: 'github', label: 'GITHUB', getUrl: () => siteConfig.githubUsername && `https://github.com/${siteConfig.githubUsername}` },
  { id: 'linkedin', label: 'LINKEDIN', getUrl: () => siteConfig.linkedin },
  { id: 'email', label: 'EMAIL', getUrl: () => siteConfig.email && `mailto:${siteConfig.email}` },
  { id: 'portfolio', label: 'PORTFOLIO', getUrl: () => siteConfig.portfolioUrl },
].filter((link) => {
  // Keep all definitions; visibility handled at render time
  return true;
});

export function getConfiguredSocialLinks() {
  return socialLinks.filter((link) => Boolean(link.getUrl()));
}
