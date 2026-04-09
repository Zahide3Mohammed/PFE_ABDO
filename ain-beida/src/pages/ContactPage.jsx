import React from 'react';
import { CONTACTS, MAP_SRC } from '../data/data';
import './PageHero.css';
import './ContactPage.css';

export default function ContactPage() {
  return (
    <div>
      {/* HERO */}
      <div className="page-hero">
        <div className="container">
          <h1 className="display-font page-hero-title">التواصل معنا</h1>
          <p className="page-hero-sub">نحن في خدمتكم — جماعة عين البيضاء الترابية</p>
        </div>
      </div>

      <div className="section container">
        <div className="contact-layout">

          {/* LEFT — INFO */}
          <div className="contact-info-col">
            <p className="section-title"><span className="dot" />معلومات التواصل</p>

            <div className="contact-cards-list">
              {CONTACTS.map((c, i) => (
                <div key={i} className="contact-item card">
                  <div className="icon-box" style={{ fontSize: '22px' }}>{c.icon}</div>
                  <div>
                    <div className="contact-label">{c.label}</div>
                    <div className="contact-value">
                      {c.value.split('\n').map((line, j) => (
                        <span key={j}>{line}{j < c.value.split('\n').length - 1 && <br />}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* HOURS */}
            <div className="hours-card card" style={{ marginTop: '1.5rem' }}>
              <p className="section-title" style={{ marginBottom: '1rem' }}>
                <span className="dot" />جدول أوقات الاستقبال
              </p>
              <table className="hours-table">
                <tbody>
                  {[
                    ['الاثنين',    '08:30 – 12:00', '13:30 – 16:30'],
                    ['الثلاثاء',   '08:30 – 12:00', '13:30 – 16:30'],
                    ['الأربعاء',   '08:30 – 12:00', '13:30 – 16:30'],
                    ['الخميس',     '08:30 – 12:00', '13:30 – 16:30'],
                    ['الجمعة',     '08:30 – 11:30', '14:00 – 16:30'],
                    ['السبت',      '—',             '—'],
                    ['الأحد',      '—',             '—'],
                  ].map(([day, am, pm]) => (
                    <tr key={day} className={am === '—' ? 'closed-day' : ''}>
                      <td className="day-cell">{day}</td>
                      <td>{am}</td>
                      <td>{pm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* RIGHT — MAP */}
          <div className="contact-map-col">
            <p className="section-title"><span className="dot" />الموقع الجغرافي</p>
            <iframe
              src={MAP_SRC}
              title="موقع جماعة عين البيضاء"
              className="map-frame"
              style={{ height: '420px', marginBottom: '1rem' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* ADDRESS CARD */}
            <div className="card address-card">
              <div className="address-pin">📍</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>
                  جماعة عين البيضاء الترابية
                </div>
                <div style={{ fontSize: '13px', color: 'var(--gray-500)', lineHeight: 1.6 }}>
                  عين البيضاء، إقليم صفرو<br />
                  جهة فاس-مكناس، المملكة المغربية
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
