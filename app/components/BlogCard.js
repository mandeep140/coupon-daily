import Link from "next/link";

export default function BlogCard({ post }) {
  return (
    <Link href={post.href} className="blog-card" id={`blog-card-${post.slug}`}>
      <span className="blog-card-tag">{post.tag}</span>
      <h3 className="blog-card-title">{post.title}</h3>
      <p className="blog-card-excerpt">{post.excerpt}</p>
      <div className="blog-card-meta">
        <span>{post.date}</span>
        <span>{post.readTime}</span>
      </div>
      <span className="blog-card-read">Read More →</span>
    </Link>
  );
}
