import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Blogs from "./Blogs";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">

        <h1>
  اكتشف <span className="orange">فن</span>
  <br />
  التصوير الفوتوغرافي
</h1>

        <p>
انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير        </p>
      </section>

<section className="latest-posts">
  <div className="latest-header">
    <h2>أحدث المقالات</h2>

    <Link className="all-btn" to="/blogs">
      عرض الكل ←
    </Link>
  </div>

  <Blogs limit={3} />
</section>

      <Footer />
    </>
  );
}
