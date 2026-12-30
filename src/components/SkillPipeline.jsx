import React, { useState } from 'react';
import { SKILL_CLUSTERS } from '../data/portfolioData';

/* The toolkit as a running pipeline: each layer is a line with a signal travelling along it. */
export default function SkillPipeline() {
  const [picked, setPicked] = useState(null);
  return (
    <div className="pipe">
      {SKILL_CLUSTERS.map((c, i) => (
        <div key={c.title} className={`pipe-row ${picked === i ? 'on' : ''}`} onMouseEnter={() => setPicked(i)} onMouseLeave={() => setPicked(null)}>
          <h3 className="pipe-title">{c.title}</h3>
          <div className="pipe-wire" style={{ '--delay': `${i * -0.7}s` }}>
            {c.items.map((s) => (
              <span key={s} className="pipe-node">{s}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
