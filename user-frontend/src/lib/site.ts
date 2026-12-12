export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vanna-cambodia.vercel.app";

export const SITE_NAME = "NANN";

export const SITE_TITLE = "NANN.com | Clothing, Shoes, Accessories | NANN KH";

export const SITE_DESCRIPTION =
  "From the track to the street. Shop the latest NANN sportswear: shoes, clothing, and accessories.";

export const SHARE_IMAGE = {
  url: `${SITE_URL}/og.png`,
  width: 1200,
  height: 630,
  alt: SITE_NAME,
  type: "image/png",
} as const;
