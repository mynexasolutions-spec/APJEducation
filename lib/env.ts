import "server-only";

function need(name: string, value: string | undefined) {
  if (!value) throw new Error(`${name} is missing in the environment`);
  return value;
}

/** Read when used, so a missing value names itself instead of failing somewhere else. */
export const env = {
  get supabaseUrl() { return need("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL); },
  get supabaseKey() { return need("NEXT_Publishable_key", process.env.NEXT_Publishable_key); },
  get supabaseSecret() { return need("SUPABASE_Secret_key", process.env.SUPABASE_Secret_key); },
  get imagekitEndpoint() { return need("IMAGEKIT_URL_ENDPOINT", process.env.IMAGEKIT_URL_ENDPOINT).replace(/\/+$/, ""); },
  get imagekitPublicKey() { return need("NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY", process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY); },
  get imagekitPrivateKey() { return need("IMAGEKIT_PRIVATE_KEY", process.env.IMAGEKIT_PRIVATE_KEY); },
};

/** The public address of the website, used in the sitemap and in shared links. Vercel names its own address when none is set. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")).replace(/\/+$/, "");
