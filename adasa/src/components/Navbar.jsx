import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">
        <h1>عدسة</h1>
        <span>عالم التصوير الفوتوغرافي</span>
      </div>

      <nav>
        <Link to="/">الرئيسية</Link>
        <Link to="/blogs">المدونة</Link>
        <Link to="/about">من نحن</Link>
  
      </nav>
<Link to="/blogs" className="read-btn">
  ابدأ القراءة
</Link>
    </header>
  );
}