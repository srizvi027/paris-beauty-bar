/** Editable copy: reviews, instagram tiles, info pages. Nothing here is real customer data. */
import { siteConfig } from "./site";

export type Review = {
  name: string;
  text: string;
  rating: number | null; // null = hide stars
  product?: string;
  placeholder: boolean;
};

export const reviews: Review[] = [
  {
    name: "Customer name",
    text: "A real customer review will appear here. Add genuine feedback once it has been collected, with the customer's permission.",
    rating: null,
    product: "Product purchased",
    placeholder: true,
  },
  {
    name: "Customer name",
    text: "Placeholder text — replace with a real review. Ratings stay hidden until a real rating is entered.",
    rating: null,
    placeholder: true,
  },
  {
    name: "Customer name",
    text: "Placeholder text — replace with a real review from a lash artist or lash lover.",
    rating: null,
    placeholder: true,
  },
];

export type InstagramTile = { src?: string; alt: string };
/** Swap in approved photos from @_parisbeautybar. Tiles without `src` show an "add photo" slot. */
export const instagramTiles: InstagramTile[] = [
  { src: siteConfig.images.center, alt: "Paris Beauty Bar lash tray" },
  { alt: "Add approved Instagram photo" },
  { src: siteConfig.images.detail, alt: "Paris Beauty Bar tray label detail" },
  { alt: "Add approved Instagram photo" },
  { src: siteConfig.images.left, alt: "Paris Beauty Bar lash trays" },
  { alt: "Add approved Instagram photo" },
];

const TBD = "This page has not been supplied by the owner yet. Replace this placeholder with the real text before launch.";

export const infoPages: Record<string, { title: string; body: string[] }> = {
  "shipping-returns": { title: "Shipping & Returns", body: [TBD, "Shipping regions, delivery times, costs and the returns policy will be added here."] },
  "privacy-policy": { title: "Privacy Policy", body: [TBD, "This policy should describe what customer data is collected and how it is used."] },
  terms: { title: "Terms & Conditions", body: [TBD] },
  contact: { title: "Contact", body: ["Contact details have not been supplied yet.", "Add the business email, phone and enquiry form here. In the meantime customers can reach the brand on Instagram: @" + siteConfig.instagramHandle + "."] },
  faq: { title: "FAQ", body: [TBD] },
};
