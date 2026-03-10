// Sample content data - in production, this would come from MDX files or a CMS

export interface ContentItem {
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  category?: string;
  status?: "active" | "completed" | "upcoming";
}

export const SAMPLE_PROJECTS: ContentItem[] = [
  {
    slug: "coastal-resilience-program",
    title: "Coastal Resilience Program",
    description:
      "Strengthening the capacity of coastal communities to adapt to climate change and protect marine ecosystems through collaborative action and evidence-based strategies.",
    date: "2024-06-15",
    image: "/images/hero/slide-1.avif",
    status: "active",
  },
  {
    slug: "maritime-safety-assessment",
    title: "Maritime Safety Assessment Initiative",
    description:
      "Conducting comprehensive safety assessments of Tanzania's maritime infrastructure to identify vulnerabilities and recommend improvements.",
    date: "2024-03-10",
    image: "/images/hero/slide-2.avif",
    status: "active",
  },
  {
    slug: "ocean-governance-framework",
    title: "Ocean Governance Framework Development",
    description:
      "Working with government bodies to develop robust governance frameworks that balance economic development with ocean conservation.",
    date: "2023-11-20",
    image: "/images/hero/slide-3.avif",
    status: "completed",
  },
];

export const SAMPLE_TRAININGS: ContentItem[] = [
  {
    slug: "maritime-security-workshop",
    title: "Maritime Security Workshop 2024",
    description:
      "An intensive training program for maritime security professionals covering threat assessment, response protocols, and international best practices.",
    date: "2024-09-01",
    image: "/images/hero/slide-4.avif",
    category: "Workshop",
  },
  {
    slug: "ocean-conservation-certification",
    title: "Ocean Conservation Certification Program",
    description:
      "A comprehensive certification program for professionals working in marine conservation and environmental stewardship.",
    date: "2024-07-15",
    image: "/images/hero/slide-1.avif",
    category: "Certification",
  },
];

export const SAMPLE_EVENTS: ContentItem[] = [
  {
    slug: "annual-maritime-conference-2024",
    title: "Annual Maritime Conference 2024",
    description:
      "Join us for the premier maritime safety and security conference in East Africa, featuring international speakers and collaborative workshops.",
    date: "2024-12-15",
    image: "/images/hero/slide-2.avif",
    category: "Conference",
  },
  {
    slug: "world-ocean-day-celebration",
    title: "World Ocean Day Celebration",
    description:
      "Celebrating World Ocean Day with community events, beach cleanups, and educational programs along the Dar es Salaam coastline.",
    date: "2024-06-08",
    image: "/images/hero/slide-3.avif",
    category: "Community Event",
  },
];

export const SAMPLE_NEWSLETTERS: ContentItem[] = [
  {
    slug: "quarterly-update-q3-2024",
    title: "CMSS Quarterly Update - Q3 2024",
    description:
      "Highlights from our third quarter including new partnerships, project milestones, and upcoming events.",
    date: "2024-10-01",
    image: "/images/hero/slide-4.avif",
    category: "Quarterly Update",
  },
  {
    slug: "special-edition-ocean-governance",
    title: "Special Edition: Ocean Governance in East Africa",
    description:
      "A deep dive into the evolving landscape of ocean governance across East Africa and CMSS's role in shaping policy.",
    date: "2024-08-15",
    image: "/images/hero/slide-1.avif",
    category: "Special Edition",
  },
];
