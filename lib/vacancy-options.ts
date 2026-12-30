/** Choices in the vacancy form. The server accepts nothing else. */
export const genders = ["Male", "Female", "Other"];
export const qualifications = ["10th pass", "12th pass", "ITI or Diploma", "Graduate", "Postgraduate", "B.Ed or teaching degree", "Doctorate (PhD)", "Other"];
export const states = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];
export const MIN_AGE = 18;

/** The same day, `years` earlier. Works on YYYY-MM-DD. */
export const yearsBefore = (date: string, years: number) => `${Number(date.slice(0, 4)) - years}${date.slice(4)}`;

/** Opens a WhatsApp chat with an Indian number. */
export function whatsappLink(number: string, text = "") {
  const digits = number.replace(/\D/g, "").replace(/^0+/, "");
  return `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
