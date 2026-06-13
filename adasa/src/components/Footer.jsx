import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-about">
          <h2>عدسة</h2>

          <p>
            مدونة متخصصة في فن التصوير الفوتوغرافي،
            نشارك معكم أسرار المحترفين ونصائح عملية
            لتطوير مهاراتكم.
          </p>
        </div>

        <div className="footer-links">
          <h3>استكشف</h3>

          <Link to="/">الرئيسية</Link>
          <Link to="/blogs">المدونة</Link>
          <Link to="/about">من نحن</Link>
        </div>

        <div className="footer-categories">
          <h3>التصنيفات</h3>

          <p>إضاءة</p>
          <p>بورتريه</p>
          <p>مناظر طبيعية</p>
          <p>تقنيات</p>
        </div>

        <div className="footer-subscribe">
          <h3>ابقى على اطلاع</h3>

          <p>
            اشترك للحصول على أحدث المقالات والتحديثات.
          </p>

          <input
            type="email"
            placeholder="أدخل بريدك الإلكتروني"
          />

          <button>اشترك</button>
        </div>

      </div>

      <div className="copyright">
        © 2026 عدسة. جميع الحقوق محفوظة.
      </div>

    </footer>
  );
}