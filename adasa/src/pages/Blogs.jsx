import { useState } from "react";
import { data } from "../data";
import { Link } from "react-router-dom";


export default function Blogs({ limit }) {
  const posts = limit
  ? data.posts.slice(0, limit)
  : data.posts;
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [search, setSearch] = useState("");
  const filteredPosts = posts.filter((post) => {

  const categoryMatch =
    selectedCategory === "الكل" ||
    post.category === selectedCategory;

  const searchMatch =
    post.title.includes(search) ||
    post.excerpt.includes(search);

  return categoryMatch && searchMatch;
});
  selectedCategory === "الكل"
    ? posts
    : posts.filter(
        (post) => post.category === selectedCategory
      );
  return (
<>
<div className="search-box">
  <input
    type="text"
    placeholder="ابحث عن مقال..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>
  <div className="filters">

    <button
  className={selectedCategory === "الكل" ? "active-filter" : ""}
  onClick={() => setSelectedCategory("الكل")}
>
  جميع المقالات
</button>

    <button
  className={selectedCategory === "إضاءة" ? "active-filter" : ""}
  onClick={() => setSelectedCategory("إضاءة")}
>
  إضاءة
</button>

<button
  className={selectedCategory === "بورتريه" ? "active-filter" : ""}
  onClick={() => setSelectedCategory("بورتريه")}
>
  بورتريه
</button>

    <button
  className={selectedCategory === "مناظر طبيعية" ? "active-filter" : ""}
  onClick={() => setSelectedCategory("مناظر طبيعية")}
>
  مناظر طبيعية
</button>

<button
  className={selectedCategory === "تقنيات" ? "active-filter" : ""}
  onClick={() => setSelectedCategory("تقنيات")}
>
  تقنيات
</button>
<button
  className={selectedCategory === "معدات" ? "active-filter" : ""}
  onClick={() => setSelectedCategory("معدات")}
>
  تقنيات
</button>

  </div>

  <div className="blogs-container">

  {filteredPosts.map((post) => (

    <div className="card" key={post.id}>

      <div className="image-container">
        <img src={post.image} alt={post.title} />

        {post.featured && (
          <span className="featured">⭐ مميز</span>
        )}
      </div>

      <div className="card-content">

            <div className="top-info">
              <span className="category">{post.category}</span>
              <span>{post.readTime}</span>
            </div>

            <h2>{post.title}</h2>

            <p className="excerpt">
              {post.excerpt}
            </p>

            <div className="bottom">

              <div className="author">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                />

                <div>
                  <h4>{post.author.name}</h4>
                  <p>{post.date}</p>
                </div>
              </div>

              <Link className="read-btn" to={`/blogs/${post.slug}`}>
  اقرأ المقال ←
</Link>

            </div>

          </div>

        </div>
      ))}

  </div>
</>
);
}