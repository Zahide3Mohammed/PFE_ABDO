import React, { useState } from 'react';
import { SERVICES } from '../data/data';
import ServiceCard from '../components/ServiceCard';
import './PageHero.css';
import './ServicesPage.css';

export default function ServicesPage() {
  const [search, setSearch] = useState('');

  const filtered = SERVICES.filter(s =>
    s.title.includes(search) ||
    s.tasks.some(t => t.includes(search))
  );

  return (
    <div>
      {/* HERO */}
      <div className="page-hero">
        <div className="container">
          <h1 className="display-font page-hero-title">المصالح الإدارية</h1>
          <p className="page-hero-sub">اضغط على أي مصلحة لعرض مهامها وصلاحياتها</p>

          {/* SEARCH */}
          <div className="services-search-wrap">
            <input
              type="text"
              className="services-search"
              placeholder="ابحث عن مصلحة أو مهمة..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch('')}>×</button>
            )}
          </div>
        </div>
      </div>

      {/* GRID */}
      <div className="section container">
        {filtered.length === 0 ? (
          <div className="no-results">
            <span>🔍</span>
            <p>لا توجد نتائج لـ "{search}"</p>
          </div>
        ) : (
          <div className="grid-3">
            {filtered.map(s => <ServiceCard key={s.id} service={s} />)}
          </div>
        )}
      </div>
    </div>
  );
}
