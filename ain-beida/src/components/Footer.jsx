import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-circle">ج</div>
              <div>
                <strong>جماعة عين البيضاء الترابية</strong>
                <span>Commune Rurale Ain Beida</span>
              </div>
            </div>
            <p className="footer-desc">
              في خدمة المواطن — إقليم صفرو — جهة فاس-مكناس — المملكة المغربية
            </p>
          </div>

          {/* Links */}
          <div className="footer-links-group">
            <h4>روابط سريعة</h4>
            <ul>
              <li><Link to="/">الرئيسية</Link></li>
              <li><Link to="/projects">المشاريع</Link></li>
              <li><Link to="/services">المصالح</Link></li>
              <li><Link to="/contact">التواصل</Link></li>
            </ul>
          </div>

          {/* Contact quick */}
          <div className="footer-links-group">
            <h4>تواصل معنا</h4>
            <ul>
              <li>📞 +212 5XX-XXXXXX</li>
              <li>📠 +212 5XX-XXXXXX</li>
              <li>✉️ commune.ainbeida@gmail.com</li>
              <li>🕐 08:30 – 16:30 (الاثنين-الجمعة)</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} جماعة عين البيضاء الترابية — جميع الحقوق محفوظة</p>
          <p>المملكة المغربية — وزارة الداخلية</p>
        </div>
      </div>
    </footer>
  );
}
