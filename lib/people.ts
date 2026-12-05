import type { StaticImageData } from "next/image";
import jatinPhoto from "@/public/assets/people/jatin-gupta.jpg";
import achievementsPhoto from "@/public/assets/people/jatin-gupta-achievements.jpg";

/*
  Founder and achievements, as supplied by the business (portrait sent by Jatin Gupta;
  achievement photos from smart10x.in, cropped to the photos only).
*/

export type Person = {
  name: string;
  initials: string;
  role: string;
  motto: string;
  bio: string;
  linkedin: string;
  photo?: StaticImageData;
  /** Stable public URL of the photo (image sitemap, structured data). */
  photoUrl?: string;
  alt?: string;
  /** CSS object-position keeping the face in frame for any crop. */
  focal?: string;
};

export const FOUNDER: Person = {
  name: "Jatin Gupta",
  initials: "JG",
  role: "Founder",
  motto: "Founder, SmartWebCare",
  bio: "Jatin founded SmartWebCare to give growing businesses one partner for their website, AI tools and marketing. His experience spans startup consulting and mentoring, equity and debt funding, MVP development, legal compliance, influencer marketing, brand collaborations and celebrity endorsements, event planning, product photoshoots, marketing and branding, PR and digital services, growth hacking and IT consulting — and his work has been recognised at industry award ceremonies.",
  linkedin: "https://www.linkedin.com/in/jatinonline/",
  photo: jatinPhoto,
  photoUrl: "/assets/people/jatin-gupta.jpg",
  alt: "Jatin Gupta, founder of SmartWebCare, at his desk with a laptop",
  focal: "42% 28%",
};

export const PEOPLE: Person[] = [FOUNDER];

export const ACHIEVEMENTS = {
  title: "Achievements & recognition",
  lead: "Moments from award ceremonies and recognition events.",
  photo: achievementsPhoto as StaticImageData,
  photoUrl: "/assets/people/jatin-gupta-achievements.jpg",
  alt: "Jatin Gupta receiving awards and recognition at industry events",
};
