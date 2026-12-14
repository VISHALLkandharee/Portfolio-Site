import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Vishal Kumar: I build web apps end to end, from the schema to the deploy.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    top: "vishallkumar.com",
    title: "I build web apps end to end, from the schema to the deploy.",
    bottom: "Vishal Kumar, full stack developer",
  });
}
