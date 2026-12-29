import type { IconName } from "./Icon";

export const navItems: { label: string; href: string; icon: IconName }[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Exams", href: "/exams", icon: "cap" },
  { label: "Question Papers", href: "/question-papers", icon: "paper" },
  { label: "Booklets", href: "/booklets", icon: "book" },
  { label: "Application Forms", href: "/application-forms", icon: "form" },
  { label: "Events", href: "/events", icon: "calendar" },
  { label: "Notices", href: "/notices", icon: "bell" },
  { label: "About Us", href: "/about", icon: "info" },
  { label: "Contact Us", href: "/contact", icon: "mail" },
];
