import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getProductImages(images: string[] | undefined, productName: string): string[] {
  const validImages = (images || []).filter((img) => {
    if (!img) return false;
    const s = String(img).trim();
    // Filter out invalid/non-direct images like Google Drive/Share links or simple placeholder strings
    if (s.includes("share.google") || s.includes("drive.google") || !s.startsWith("http")) {
      return false;
    }
    return true;
  });

  if (validImages.length > 0) {
    return validImages;
  }

  // Fallback to high-quality category images based on product names
  const lowerName = productName.toLowerCase();
  if (lowerName.includes("bamboo")) {
    return [
      "https://images.unsplash.com/photo-1604881991720-f91add269bed?w=600&auto=format&fit=crop&q=80",
    ];
  }
  if (
    lowerName.includes("earring") ||
    lowerName.includes("jhumka") ||
    lowerName.includes("choker") ||
    lowerName.includes("necklace") ||
    lowerName.includes("anklet") ||
    lowerName.includes("bangle") ||
    lowerName.includes("jewelry")
  ) {
    return [
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&auto=format&fit=crop&q=80",
    ];
  }
  if (
    lowerName.includes("painting") ||
    lowerName.includes("scroll") ||
    lowerName.includes("art") ||
    lowerName.includes("pattachitra") ||
    lowerName.includes("canvas") ||
    lowerName.includes("paint") ||
    lowerName.includes("warli")
  ) {
    return [
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&auto=format&fit=crop&q=80",
    ];
  }
  if (
    lowerName.includes("sculpture") ||
    lowerName.includes("figurine") ||
    lowerName.includes("brass") ||
    lowerName.includes("iron") ||
    lowerName.includes("sculpt")
  ) {
    return [
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?w=600&auto=format&fit=crop&q=80",
    ];
  }
  if (
    lowerName.includes("cushion") ||
    lowerName.includes("rug") ||
    lowerName.includes("macrame") ||
    lowerName.includes("hanging") ||
    lowerName.includes("lamp") ||
    lowerName.includes("planter") ||
    lowerName.includes("decor") ||
    lowerName.includes("holder")
  ) {
    return [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80",
    ];
  }
  if (
    lowerName.includes("pottery") ||
    lowerName.includes("ceramic") ||
    lowerName.includes("clay") ||
    lowerName.includes("planter")
  ) {
    return [
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&auto=format&fit=crop&q=80",
    ];
  }
  if (
    lowerName.includes("saree") ||
    lowerName.includes("handloom") ||
    lowerName.includes("cloth") ||
    lowerName.includes("woven") ||
    lowerName.includes("paper") ||
    lowerName.includes("cut")
  ) {
    return [
      "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&auto=format&fit=crop&q=80",
    ];
  }

  // Default general high-quality handmade craft placeholder
  return [
    "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&auto=format&fit=crop&q=80",
  ];
}
