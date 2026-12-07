import { client } from "../../lib/sanity";
import BlogsClient from "../blogs/BlogsClient";

export const metadata = {
  title: "Insights | SM NextGen Growth Lab",
  description:
    "Practical insights on business growth strategy, demand generation, conversion funnels, SEO, AI automation, and connected systems.",
  alternates: {
    canonical: "https://www.smnextgen.com/insights",
  },
};

export const revalidate = 60;

export default async function InsightsPage() {
  const query = `*[_type == "blog"] | order(_createdAt desc) {
    _id, title, "slug": slug.current, category,
    "imageUrl": image.asset->url, authorName,
    "authorImageUrl": authorImage.asset->url, _createdAt, content
  }`;
  let blogs = [];
  try {
    blogs = await client.fetch(query);
  } catch (err) {
    console.warn("Sanity fetch skipped during static generation:", err.message);
  }
  return <BlogsClient initialBlogs={blogs || []} />;
}
