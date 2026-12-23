import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout";
import { Home } from "@/pages/Home";
import { AboutPage } from "@/pages/About";
import { ProjectsPage } from "@/pages/Projects";
import { ProjectPage } from "@/pages/Project";
import { BlogsPage } from "@/pages/Blogs";
import { SingleBlogPage } from "@/pages/SingleBlog";
import { ContactPage } from "@/pages/Contact";
import { NotFoundPage } from "@/pages/NotFound";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="/blog" element={<BlogsPage />} />
        <Route path="/blog/:slug" element={<SingleBlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
