import type { IconName } from "@/components/Icon";
import { exams } from "./exams";
import { site } from "./site";

export interface FaqItem { q: string; hi: string; a: string; aHi: string; link?: { label: string; href: string } }
interface FaqTopic { id: string; icon: IconName; title: string; titleHi: string; items: FaqItem[] }

export const faqTopics: FaqTopic[] = [
  {
    id: "website", icon: "cap", title: "Using this website", titleHi: "वेबसाइट के बारे में",
    items: [
      { q: "Is everything really free?", hi: "क्या सब कुछ निःशुल्क है?", a: "Yes. You can view and download every paper and booklet without paying.", aHi: "हाँ। हर प्रश्न पत्र और पुस्तिका बिना किसी शुल्क के देख और डाउनलोड कर सकते हैं।" },
      { q: "Do I need to create an account?", hi: "क्या खाता बनाना ज़रूरी है?", a: "No. There is no login on this website. Open the page you need and download the file.", aHi: "नहीं। इस वेबसाइट पर कोई लॉगिन नहीं है। पेज खोलें और फ़ाइल डाउनलोड करें।" },
      { q: "Which exams are covered?", hi: "कौन सी परीक्षाएँ शामिल हैं?", a: `Right now there are ${exams.length}: ${exams.map((e) => e.short).join(", ")}.`, aHi: `अभी यहाँ ${exams.length} परीक्षाओं की सामग्री है।`, link: { label: "See all exams", href: "/exams" } },
      { q: "Is this a government website?", hi: "क्या यह सरकारी वेबसाइट है?", a: `No. ${site.name} is independent and is not linked to any examination body or ministry.`, aHi: `नहीं। ${site.nameHi} स्वतंत्र है और किसी परीक्षा संस्था या मंत्रालय से जुड़ा नहीं है।` },
    ],
  },
  {
    id: "papers", icon: "paper", title: "Papers and booklets", titleHi: "प्रश्न पत्र और पुस्तिकाएँ",
    items: [
      { q: "Are these the official question papers?", hi: "क्या ये आधिकारिक प्रश्न पत्र हैं?", a: "Files marked “Sample” were written by us and are not official papers. Official papers are on the website of each examination body, and every exam page links to it.", aHi: "“Sample” लिखी फ़ाइलें हमने बनाई हैं, वे आधिकारिक नहीं हैं। आधिकारिक पेपर परीक्षा संस्था की वेबसाइट पर मिलते हैं, जिसका लिंक हर परीक्षा के पेज पर है।" },
      { q: "The PDF does not open on my phone. What should I do?", hi: "फ़ोन पर पीडीएफ़ नहीं खुल रही, क्या करें?", a: "Use the Download button instead of View, then open the file with any PDF app such as Google Drive or Adobe Reader.", aHi: "View की जगह Download बटन दबाएँ, फिर फ़ाइल को Google Drive या Adobe Reader जैसे किसी पीडीएफ़ ऐप में खोलें।" },
      { q: "Can I print the files?", hi: "क्या फ़ाइलें प्रिंट कर सकते हैं?", a: "Yes. All files are made for A4 paper, so they print without any change in settings.", aHi: "हाँ। सभी फ़ाइलें A4 काग़ज़ के लिए बनी हैं।" },
      { q: "I could not find a paper. Can you add it?", hi: "पेपर नहीं मिला, क्या आप जोड़ सकते हैं?", a: "Tell us the exam and the year through the contact page.", aHi: "संपर्क पेज से हमें परीक्षा का नाम और वर्ष बताएँ।", link: { label: "Ask for a paper", href: "/contact" } },
    ],
  },
  {
    id: "forms", icon: "form", title: "Forms and dates", titleHi: "आवेदन और तिथियाँ",
    items: [
      { q: "Can I fill my application form here?", hi: "क्या यहाँ आवेदन पत्र भर सकते हैं?", a: "No. We only give the link and the last date. You fill the form and pay the fee on the official website.", aHi: "नहीं। हम केवल लिंक और अंतिम तिथि देते हैं। फ़ॉर्म और शुल्क आधिकारिक वेबसाइट पर ही भरें।", link: { label: "See form links", href: "/application-forms" } },
      { q: "How do I know the last date is correct?", hi: "अंतिम तिथि सही है, यह कैसे जानें?", a: "We show the day on which we last checked the dates. Examination bodies can change them at any time, so confirm on the official website before you apply.", aHi: "हम बताते हैं कि तिथियाँ आख़िरी बार कब जाँची गईं। संस्था इन्हें कभी भी बदल सकती है, इसलिए आवेदन से पहले आधिकारिक वेबसाइट पर देख लें।" },
      { q: "Can I get my admit card or result here?", hi: "क्या प्रवेश पत्र या परिणाम यहाँ मिलेगा?", a: "No. Only the examination body can give you these. We post a notice when there is news about them.", aHi: "नहीं। ये केवल परीक्षा संस्था की वेबसाइट पर मिलते हैं। इनकी सूचना हम नोटिस पेज पर देते हैं।", link: { label: "Read notices", href: "/notices" } },
    ],
  },
];

const homeQuestions = ["Is everything really free?", "Are these the official question papers?", "Can I fill my application form here?", "How do I know the last date is correct?"];

/** The few questions shown on the home page. */
export const faqForHome = faqTopics.flatMap((t) => t.items).filter((item) => homeQuestions.includes(item.q));
