import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <>
      <Navbar />

      <section className="not-found">

        <h1>404</h1>

        <div className="sad-face">
          😕
        </div>

        <h2>عفوًا! الصفحة غير موجودة</h2>

        <p>
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
          دعنا نعيدك إلى المسار الصحيح.
        </p>

        <div className="not-found-btns">

          <Link className="home-btn" to="/">
            الذهاب للرئيسية
          </Link>

          <Link className="blogs-btn" to="/blogs">
            تصفح المقالات
          </Link>

        </div>

      </section>

      <Footer />
    </>
  );
}