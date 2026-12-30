"use client";

import Icon from "@/components/Icon";
import { primary } from "./ui";

export const OPEN_SEARCH = "dashboard:search";

/** Opens the search window that lives in Shell.tsx. */
export default function SearchButton() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH))} className={`${primary} min-h-12 px-5 text-lg`}><Icon name="search" /> Find anything</button>;
}
