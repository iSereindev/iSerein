import { shareImage } from "@/lib/share-image";

export const alt = "iSEREIN — A thought worth reading. A moment worth keeping.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return shareImage({
    title: "A thought worth reading. A moment worth keeping.",
    description: "One thoughtful page about the self, life, and change.",
  });
}
