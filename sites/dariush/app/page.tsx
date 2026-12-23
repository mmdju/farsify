import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LabsSection } from "@/components/labs-section";
import { HomeIntro } from "@/components/home-intro";

export default function HomePage() {
  return (
    <>
      <main
        id="top"
        className="px-3 bg-[#FAFAFA] dark:bg-background pt-6 pb-16 sm:px-6 geist-portfolio-type"
      >
        <SiteHeader />

        <div className="mx-auto max-w-lg mt-6">
          <section aria-labelledby="introduction-heading" className="relative space-y-6">
            <HomeIntro />
          </section>
        </div>

        <div className="mt-20">
          <LabsSection />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
