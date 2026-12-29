/** Site-wide details. Replace the sample contact details once the client confirms them. */
export const site = {
  name: "APJ Education",
  nameHi: "एपीजे एजुकेशन",
  tagline: "Free resources for government and competitive exams",
  taglineHi: "सरकारी और प्रतियोगी परीक्षाओं के लिए निःशुल्क सामग्री",
  description:
    "Free year-wise question papers, revision booklets, application form links, exam dates and notices for UPSC, NEET, JEE, SSC, banking, railway, NDA and CTET.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** While true, search engines are asked not to index the site and sample labels are shown. */
  preview: true,
  /** The day exam dates and links were last checked. */
  datesCheckedOn: "2026-12-29",
  contact: {
    phone: "+91 00000 00000",
    email: "info@example.com",
    address: "Office address, City, State, PIN code",
    hours: "Monday to Saturday, 10 am to 6 pm",
  },
} as const;
