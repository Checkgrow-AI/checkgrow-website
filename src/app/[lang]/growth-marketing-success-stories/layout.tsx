import { Nav } from "@/components/Nav";
import { SkipLink } from "@/components/SkipLink";
import { Footer } from "@/components/sections/Footer";

export default function SuccessStoriesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink target="stories-content" />
      <Nav homePage={false} />
      <main id="stories-content">{children}</main>
      <Footer homePage={false} />
    </>
  );
}
