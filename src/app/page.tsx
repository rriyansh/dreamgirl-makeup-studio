import { statSync } from "node:fs";
import { join } from "node:path";
import StudioHome from "./studio-home";

function hasMedia(name: string) {
  return Boolean(
    statSync(join(process.cwd(), "public", "media", name), {
      throwIfNoEntry: false,
    })?.size,
  );
}

export default function HomePage() {
  return (
    <StudioHome
      hasLogo={hasMedia("dream-girl-logo.png")}
      hasVideo={hasMedia("real-video.mp4")}
      hasImage={hasMedia("real-image.jpg")}
    />
  );
}
