import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Blogs from "./Blogs";

export default function BlogsPage() {
  return (
    <>
      <Navbar />

      <div className="blogs-page">
        <h1>جميع المقالات</h1>

        <Blogs />
      </div>

      <Footer />
    </>
  );
}