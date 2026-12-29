import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import TextSections from "@/components/TextSections";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Privacy", description: `How ${site.name} treats your information.` };

export default function PrivacyPage() {
  return (
    <>
      <PageBanner title="Privacy" titleHi="गोपनीयता" intro="You can use this website without telling us who you are." />
      <TextSections
        updated="29 December 2026"
        sections={[
          ["What we collect", ["There are no accounts, and we do not ask for your name or phone number to view or download files. We do not use advertising or tracking cookies.", "Like most websites, our hosting provider may keep technical records such as your IP address and browser type for security."]],
          ["Contact form", ["The contact form is not connected yet, so nothing you type in it is sent or saved. We will update this page before it starts working."]],
          ["Other websites", ["Links to UPSC, NTA, SSC and other bodies open their own websites. Their privacy rules apply there."]],
          ["Stay safe", ["We will never ask for your OTP, password, bank details or application login. If someone asks for these in our name, do not reply."]],
        ]}
      />
    </>
  );
}
