import { SITE_URL } from "@/config/site";

/** Absolute production URL. The home page is the bare origin. */
export const absoluteUrl = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);
