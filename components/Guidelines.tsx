const english = [
  "Apply only on the official website of the examination body.",
  "Read the full notification before you pay any fee.",
  "Keep your photo, signature and certificates ready in the required size.",
  "Do not leave the form for the last day. Websites slow down.",
  "Never share your OTP or password with anyone, including us.",
];
const hindi = [
  "आवेदन केवल परीक्षा संस्था की आधिकारिक वेबसाइट पर ही करें।",
  "शुल्क जमा करने से पहले पूरी अधिसूचना पढ़ें।",
  "फ़ोटो, हस्ताक्षर और प्रमाण पत्र निर्धारित आकार में तैयार रखें।",
  "फ़ॉर्म आख़िरी दिन के लिए न छोड़ें। वेबसाइट धीमी हो जाती है।",
  "अपना ओटीपी या पासवर्ड किसी को न बताएँ, हमें भी नहीं।",
];

export default function Guidelines() {
  return (
    <section className="bg-navy text-white">
      <div className="wrap py-14">
        <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
          Before you fill any form
          <span lang="hi" className="mt-0.5 block text-lg font-semibold text-[#f3cf74]">कोई भी फ़ॉर्म भरने से पहले</span>
        </h2>
        <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
          {[{ lang: "en", items: english }, { lang: "hi", items: hindi }].map((col) => (
            <ul key={col.lang} lang={col.lang} className="list-disc space-y-2.5 pl-5 text-lg marker:text-gold">
              {col.items.map((t) => <li key={t}>{t}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
