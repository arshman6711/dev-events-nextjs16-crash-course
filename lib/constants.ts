export interface EventItem {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "React Summit 2026",
    image: "/images/event1.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "October 13-14, 2026",
    time: "9:00 AM",
  },
  {
    title: "GitHub Universe",
    image: "/images/event2.png",
    slug: "github-universe",
    location: "San Francisco, USA",
    date: "October 28-30, 2026",
    time: "8:30 AM",
  },
  {
    title: "Hack the North",
    image: "/images/event3.png",
    slug: "hack-the-north",
    location: "Toronto, Canada",
    date: "September 12-14, 2026",
    time: "8:00 AM",
  },
  {
    title: "KubeCon + CloudNativeCon",
    image: "/images/event4.png",
    slug: "kubecon-cloudnativecon",
    location: "London, UK",
    date: "November 10-13, 2026",
    time: "9:30 AM",
  },
  {
    title: "AI Engineer World Fair",
    image: "/images/event5.png",
    slug: "ai-engineer-world-fair",
    location: "Austin, USA",
    date: "December 2-4, 2026",
    time: "10:00 AM",
  },
  {
    title: "Tech Meetup: Product + Design",
    image: "/images/event6.png",
    slug: "tech-meetup-product-design",
    location: "Berlin, Germany",
    date: "August 22, 2026",
    time: "6:30 PM",
  },
];
