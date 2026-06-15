import { useParams } from "react-router-dom";
import { getPosts } from "./cmsStore";

function BlogPost() {
  const { slug } = useParams();
  const post = getPosts().find((p) => p.slug === slug);

  if (!post) return <h2>404 – Post Not Found</h2>;

  return (
    <section className="container">
      <h1>{post.title}</h1>
      <small>{post.date}</small>
      <p>{post.content}</p>
    </section>
  );
}

export default BlogPost;