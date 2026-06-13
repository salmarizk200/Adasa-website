import { useParams } from "react-router-dom";
import { data } from "../data";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function BlogDetails() {

  const { slug } = useParams();

  const post = data.posts.find(
    (post) => post.slug === slug
  );
const headings = post.content
  .split("\n\n")
  .filter((item) => item.startsWith("##"));
  if (!post) {
    return <h1>المقال غير موجود</h1>;
  }

  return (
  <>
    <Navbar />

    <section className="blog-details">

      <div className="table-content">

        <h2>محتويات المقال</h2>

        <ul>
  {headings.map((heading, index) => (
    <li key={index}>
      {heading.replace("##", "")}
    </li>
  ))}
</ul>

      </div>

      <div className="blog-content">

        <img
          src={post.image}
          alt={post.title}
          className="blog-image"
        />

        <h1>{post.title}</h1>

        <div className="blog-info">
          <span>{post.author.name}</span>
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </div>

       <div className="article-body">
  {post.content.split("\n\n").map((item, index) => {
    if (item.startsWith("##")) {
      return (
        <h2 key={index}>
          {item.replace("##", "")}
        </h2>
      );
    }

    return (
      <p key={index}>{item}</p>
    );
  })}
</div>

      </div>

    </section>

    <Footer />
  </>
);
}