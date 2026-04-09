import React, { useState } from 'react';
import './ServiceCard.css';

export default function ServiceCard({ service }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`service-card card ${expanded ? 'expanded' : ''}`}>
      <div className="service-header" onClick={() => setExpanded(!expanded)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
          <div className="icon-box">{service.icon}</div>
          <div>
            <span style={{ fontSize: '11px', color: 'var(--green-600)', fontWeight: 700, display: 'block' }}>
              {service.roman}
            </span>
            <h3 style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--gray-900)', lineHeight: 1.35 }}>
              {service.title}
            </h3>
          </div>
        </div>
        <button className={`toggle-icon ${expanded ? 'rotated' : ''}`} aria-label="عرض">
          ▾
        </button>
      </div>

      {expanded && (
        <ul className="service-tasks">
          {service.tasks.map((task, i) => (
            <li key={i}>
              <span className="task-arrow">›</span>
              <span>{task}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
