import { aboutCopy, postsNewestFirst, ui } from "@/data/site";
import { Heading } from "@/components/heading";
import { LandingBlogs } from "@/components/landing-blogs";

export function BlogsPage() {
  return (
    <>
      <Heading title={ui.postsPage.title} subtitle={aboutCopy.blogSubtitle} />
      <div className="py-8">
        <LandingBlogs items={postsNewestFirst} />
      </div>
    </>
  );
}
