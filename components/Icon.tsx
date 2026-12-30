const paths = {
  paper: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  book: "M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14",
  form: "M8 4h8v3H8zM8 5.5H5V21h14V5.5h-3M9 14l2 2 4-4",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  cap: "M12 4 2 9l10 5 10-5zM6 11.5V16c2 2 10 2 12 0v-4.500M22 9v6",
  download: "M12 4v11M7.500 11 12 15.500 16.500 11M5 20h14",
  eye: "M2 12c3-5 6.500-7 10-7s7 2 10 7c-3 5-6.500 7-10 7s-7-2-10-7zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5",
  menu: "M4 7h16M4 12h16M4 17h16",
  up: "M6 14.500 12 8.500l6 6",
  retry: "M20 12a8 8 0 1 1-2.500-5.800M20 4v4.500h-4.500",
  close: "M6 6l12 12M18 6 6 18",
  phone: "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  pin: "M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21zM12 7.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2",
  home: "M3 11.500 12 4l9 7.500M5.500 9.500V20h13V9.500M10 20v-5.500h4V20",
  info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5.500M12 7.500v.1",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200",
  image: "M4 5h16v14H4zM4 16l5-5 4 4 2.500-2.500L20 17M15 8.500v.1",
  plus: "M12 5v14M5 12h14",
  edit: "M4 20l1-4L16 5l3 3L8 19zM13.500 7.500l3 3",
  trash: "M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5",
  check: "M5 12.500 10 17.500 19 7",
  lock: "M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3",
  logout: "M14 4H5v16h9M10 12h11M17.500 8.500 21 12l-3.500 3.500",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  grip: "M9 6v.1M15 6v.1M9 12v.1M15 12v.1M9 18v.1M15 18v.1",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  save: "M5 4h11l4 4v12H5zM8 4v5h7V4M8 20v-6h8v6",
  alert: "M12 4l9.500 16h-19zM12 10v4.500M12 17v.1",
  "eye-off": "M9.500 5.300A9 9 0 0 1 12 5c3.500 0 7 2 10 7a18 18 0 0 1-3 3.700M6.200 7A16 16 0 0 0 2 12c3 5 6.500 7 10 7a9 9 0 0 0 4.500-1.200M10 10a3 3 0 0 0 4 4M4 4l16 16",
  spinner: "M12 3a9 9 0 1 0 9 9",
  megaphone: "M4 10v4h3l9 4.500v-13L7 10zM7 14l1.500 5h2.500l-1.300-4M19 9.500a3.500 3.500 0 0 1 0 5",
  pause: "M9 6v12M15 6v12",
  play: "M8 5.500v13l10.500-6.500z",
  people: "M9 11.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 19.500c.5-3.600 3-5.500 6.500-5.500s6 1.900 6.500 5.500M16 5a3.300 3.300 0 0 1 0 6.200M18 14.500c2 .7 3.200 2.400 3.500 5",
  briefcase: "M4 8h16v11H4zM9 8V5h6v3M4 13h16M12 12v2.500",
  chat: "M12 4a8 8 0 0 0-6.900 12L4 20l4-1.100A8 8 0 1 0 12 4zM8.500 11h7M8.500 14h4.500",
  chart: "M4 20h16M7 16v-5M12 16V6M17 16v-8",
  help: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.500 9.500a2.500 2.500 0 1 1 3.600 2.200c-.8.4-1.100.9-1.100 1.800M12 16.500v.1",
} as const;

export type IconName = keyof typeof paths;
export const iconNames = Object.keys(paths) as IconName[];

export default function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={paths[name]} />
    </svg>
  );
}
