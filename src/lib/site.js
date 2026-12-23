const productionOrigin = "https://quaideazam.vercel.app";
const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const site = URL.canParse(configured) ? new URL(configured) : null;

// Local builds, malformed values and loopback hosts must not become public canonicals.
export const SITE_URL = site?.protocol === "https:" &&
  !/^(?:localhost|.*\.localhost|127\..*|0\.0\.0\.0|\[::1\])$/.test(site.hostname) &&
  !site.username && !site.password
  ? site.origin
  : productionOrigin;

export const DEFAULT_SHARE_IMAGE = {
  url: "/images/jinnah-1945-with-bg.jpg",
  width: 650,
  height: 853,
  alt: "Archival portrait of Muhammad Ali Jinnah, 1945",
};

export function pageMetadata({ title, description, path, titleAbsolute = false }) {
  const canonical = new URL(path, `${SITE_URL}/`).toString();
  const fullTitle = titleAbsolute ? title : `${title} | Jinnah Legacy`;
  return {
    title: titleAbsolute ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: "Jinnah Legacy",
      type: "website",
      images: [DEFAULT_SHARE_IMAGE],
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
      images: [DEFAULT_SHARE_IMAGE.url],
    },
  };
}
