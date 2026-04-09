import React from 'react';

const STATUS_MAP = {
  done:    { label: 'منجز',   cls: 'badge-done',    fillCls: 'green' },
  ongoing: { label: 'جار',    cls: 'badge-ongoing', fillCls: 'gold'  },
  planned: { label: 'مقبل',   cls: 'badge-planned', fillCls: 'blue'  },
};

export default function ProjectCard({ project }) {
  const s = STATUS_MAP[project.status];

  return (
    <div className="card fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: 1 }}>
          <span style={{ fontSize: '24px', lineHeight: 1, flexShrink: 0, marginTop: '2px' }}>{project.icon}</span>
          <h3 style={{ fontSize: '14px', fontWeight: 700, lineHeight: 1.4, color: 'var(--gray-900)' }}>
            {project.title}
          </h3>
        </div>
        <span className={`badge ${s.cls}`}>{s.label}</span>
      </div>

      {/* Description */}
      <p style={{ fontSize: '12.5px', color: 'var(--gray-500)', lineHeight: 1.65 }}>
        {project.desc}
      </p>

      {/* Progress */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontSize: '11px', color: 'var(--gray-500)' }}>الإنجاز</span>
          <span style={{ fontSize: '11px', fontWeight: 700, color: project.status === 'done' ? 'var(--green-700)' : 'var(--gray-700)' }}>
            {project.progress}%
          </span>
        </div>
        <div className="progress-bar">
          <div
            className={`progress-fill ${s.fillCls}`}
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      {/* Meta */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
        <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--green-800)' }}>
          {project.budget}
        </span>
        <span style={{ fontSize: '12px', color: 'var(--gray-500)' }}>
          {project.year}
        </span>
      </div>

      {/* Tags */}
      <div className="tag-row">
        {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
    </div>
  );
}
