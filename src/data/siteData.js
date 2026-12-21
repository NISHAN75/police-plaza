import gallery from "./gallery.json";


export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Projects", to: "/projects/l1" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

// Floor-er chobi bodlate hole shudhu "image" path ta edit koro
export const floorLinks = [
  { id: "lgf", label: "LGF – Lower Ground Floor", to: "/projects/lgf", name: "Lower Ground Floor", image: "/images/gallery/lower-ground-floor.jpeg" },
  { id: "gf", label: "GF – Ground Floor", to: "/projects/gf", name: "Ground Floor", image: "/images/gallery/ground-floor.jpeg" },
  { id: "l1", label: "L1 – Floor Plan", to: "/projects/l1", name: "Floor Plan", image: "/images/gallery/level-1.jpeg" },
  { id: "l2", label: "L2 – Commercial Floor", to: "/projects/l2", name: "Commercial Floor", image: "/images/gallery/level-2-p-1.jpeg" },
  { id: "l3", label: "L3 – Shopping Floor", to: "/projects/l3", name: "Shopping Floor", image: "/images/gallery/level-3.jpeg" },
  { id: "l4", label: "L4 – Business Floor", to: "/projects/l4", name: "Business Floor", image: "/images/gallery/level-4.jpeg" },
  { id: "l5", label: "L5 – Lifestyle Floor", to: "/projects/l5", name: "Lifestyle Floor", image: "/images/gallery/level-5.jpeg" },
  { id: "l6", label: "L6 – Floor Plan", to: "/projects/l6", name: "Floor Plan", image: "/images/gallery/level-6.jpeg" },
];

// Phone Numbers
export const phoneNumbers = [
  "01352-392679",
  "0195-628515",
  "01352-392681",
];

// Email Addresses
export const emailAddresses = [
  "info@ppsm-bd.com",
  "pp.sreenagar@gmail.com",
];

// Office Addresses
export const siteOfficeAddress =
  "Sreenagar Bazar, Munshigonj, Bangladesh";

export const corporateOfficeAddress =
  "Minar Plaza (2nd Floor), 8 Wiseghat, Kotwali, Dhaka-1100, Bangladesh";

// Backward-compatible primary contact values
export const phone = phoneNumbers[0] || "";
export const email = emailAddresses[0] || "";
export const address = siteOfficeAddress;

// Office Hours
export const officeHours = "7:00 AM – 8:00 PM";

export const officeSchedule = [
  { days: "Every Day", hours: "7:00 AM – 8:00 PM" },
];

// Google Maps
export const mapEmbedUrl =
  "https://maps.google.com/maps?q=Sreenagar%20Bazar%2C%20Munshigonj%2C%20Bangladesh&z=14&output=embed";

export const directionsUrl =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteOfficeAddress)}`;

// Website Information
export const copyrightYear = 2026;

export const tagline = "Building a Better Tomorrow Together.";

// Social Media
export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
];

// Gallery (data ache gallery.json file-e)
export const galleryItems = gallery.map((item) =>
  item.type === "video"
    ? {
        ...item,
        src: `https://drive.google.com/thumbnail?id=${item.id}&sz=w1600`,
        video: `https://drive.google.com/file/d/${item.id}/preview`,
      }
    : item,
);

// Home page-e dekhabe: "home": true wala 1 ta video ar prothom 4 ta chobi
export const homeVideo = galleryItems.find((item) => item.type === "video" && item.home);
export const homePhotos = galleryItems
  .filter((item) => item.type === "image" && item.home)
  .slice(0, 4);