import React, { useState } from 'react';
import { PROJECTS } from '../data/data';
import ProjectCard from '../components/ProjectCard';
import './PageHero.css';
import './ProjectsPage.css';

const FILTERS = [
  { id: 'all',     label: 'الجميع' },
  { id: 'done',    label: 'المنجزة' },
  { id: 'ongoing', label: 'الجارية' },
  { id: 'planned', label: 'المقبلة' },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.status === filter);

  const doneCnt    = PROJECTS.filter(p => p.status === 'done').length;
  const ongoingCnt = PROJECTS.filter(p => p.status === 'ongoing').length;
  const plannedCnt = PROJECTS.filter(p => p.status === 'planned').length;

  return (
    <div>
      {/* HERO */}
      <div className="page-hero">
        <div className="container">
          <h1 className="display-font page-hero-title">المشاريع</h1>
          <p className="page-hero-sub">المشاريع المنجزة والجارية والمقبلة لجماعة عين البيضاء</p>

          <div className="projects-summary-row">
            <div className="summary-item">
              <span className="summary-num" style={{ color: 'var(--green-200)' }}>{doneCnt}</span>
              <span className="summary-label">منجز</span>
            </div>
            <div className="summary-sep" />
            <div className="summary-item">
              <span className="summary-num" style={{ color: 'var(--gold-300)' }}>{ongoingCnt}</span>
              <span className="summary-label">جارٍ</span>
            </div>
            <div className="summary-sep" />
            <div className="summary-item">
              <span className="summary-num" style={{ color: '#93c5fd' }}>{plannedCnt}</span>
              <span className="summary-label">مقبل</span>
            </div>
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="filter-bar-wrap">
        <div className="container filter-bar">
          {FILTERS.map(f => (
            <button
              key={f.id}
              className={`filter-btn ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
          <span className="filter-count">{filtered.length} مشروع</span>
        </div>
      </div>

      {/* GRID */}
      <div className="section container">
        {filter === 'all' ? (
          <>
            <SectionBlock title="المشاريع المنجزة" projects={PROJECTS.filter(p=>p.status==='done')} />
            <SectionBlock title="المشاريع الجارية"  projects={PROJECTS.filter(p=>p.status==='ongoing')} />
            <SectionBlock title="المشاريع المقبلة"  projects={PROJECTS.filter(p=>p.status==='planned')} />
          </>
        ) : (
          <div className="grid-3">
            {filtered.map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function SectionBlock({ title, projects }) {
  if (!projects.length) return null;
  return (
    <div style={{ marginBottom: '2.5rem' }}>
      <p className="section-title"><span className="dot" />{title}</p>
      <div className="grid-3">
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </div>
  );
}
