import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, SERVICES, MAP_SRC } from '../data/data';
import ProjectCard from '../components/ProjectCard';
import ServiceCard from '../components/ServiceCard';
import './HomePage.css';

const STATS = [
  { num: '12', label: 'مصلحة إدارية' },
  { num: '8',  label: 'مشروع منجز' },
  { num: '4',  label: 'مشروع جارٍ' },
  { num: '3',  label: 'مشروع مقبل' },
];

const TABS = [
  { id: 'projects', label: 'آخر المشاريع' },
  { id: 'services', label: 'المصالح' },
  { id: 'map',      label: 'الموقع' },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('projects');

  const recentProjects = [
    ...PROJECTS.filter(p => p.status === 'done').slice(0, 3),
    ...PROJECTS.filter(p => p.status === 'ongoing').slice(0, 1),
  ];

  const previewServices = SERVICES.slice(0, 6);

  return (
    <div className="home-page">
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-bg-pattern" />
        <div className="container hero-inner">
          <div className="hero-content">
            <div className="hero-badge">🇲🇦 إقليم صفرو — جهة فاس-مكناس</div>
            <h1 className="display-font hero-title">
              جماعة عين البيضاء الترابية
            </h1>
            <p className="hero-subtitle">في خدمة المواطن — Au service du citoyen</p>

            <div className="hero-actions">
              <Link to="/projects" className="btn-primary">
                استكشف المشاريع
              </Link>
              <Link to="/contact" className="btn-outline-white">
                تواصل معنا
              </Link>
            </div>
          </div>

          {/* STAT CARDS */}
          <div className="hero-stats">
            {STATS.map((s, i) => (
              <div key={i} className="hero-stat-card">
                <div className="hero-stat-num">{s.num}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TABS ===== */}
      <div className="home-tabs">
        <div className="container">
          <div className="tab-bar-inner">
            {TABS.map(t => (
              <button
                key={t.id}
                className={`home-tab ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ===== TAB CONTENT ===== */}
      <div className="section container">

        {/* Recent Projects */}
        {activeTab === 'projects' && (
          <div>
            <p className="section-title"><span className="dot" />آخر المشاريع</p>
            <div className="grid-3">
              {recentProjects.map(p => <ProjectCard key={p.id} project={p} />)}
            </div>
            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <Link to="/projects" className="btn-primary">
                عرض جميع المشاريع ←
              </Link>
            </div>
          </div>
        )}

        {/* Services Preview */}
        {activeTab === 'services' && (
          <div>
            <p className="section-title"><span className="dot" />المصالح الإدارية</p>
            <div className="grid-3">
              {previewServices.map(s => <ServiceCard key={s.id} service={s} />)}
            </div>
            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <Link to="/services" className="btn-primary">
                عرض جميع المصالح ←
              </Link>
            </div>
          </div>
        )}

        {/* Map */}
        {activeTab === 'map' && (
          <div>
            <p className="section-title"><span className="dot" />الموقع الجغرافي</p>
            <iframe
              src={MAP_SRC}
              title="موقع جماعة عين البيضاء"
              className="map-frame"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <div className="card" style={{ display:'flex', alignItems:'center', gap:'12px', flex:1, minWidth:'220px' }}>
                <div className="icon-box">📍</div>
                <div>
                  <div style={{ fontSize:'12px', color:'var(--gray-500)', marginBottom:'3px' }}>العنوان</div>
                  <div style={{ fontSize:'14px', fontWeight:600 }}>عين البيضاء، إقليم صفرو، جهة فاس-مكناس</div>
                </div>
              </div>
              <div className="card" style={{ display:'flex', alignItems:'center', gap:'12px', flex:1, minWidth:'220px' }}>
                <div className="icon-box">🕐</div>
                <div>
                  <div style={{ fontSize:'12px', color:'var(--gray-500)', marginBottom:'3px' }}>ساعات العمل</div>
                  <div style={{ fontSize:'14px', fontWeight:600 }}>الاثنين – الجمعة | 08:30 – 16:30</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
