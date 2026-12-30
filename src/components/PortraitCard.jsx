import React from 'react';

export default function PortraitCard() {
  return (
    <div className="portrait-stage">
      <div className="portrait-card">
        <div className="portrait-inner">
          <img src="/sachin-photo.jpg" alt="Sachin Yadav" className="portrait-img" />
        </div>

        <div className="portrait-badge top-left font-mono-tech">BINARY STITCH • 2023–NOW</div>
        <div className="portrait-badge bottom-right font-mono-tech">MCA &amp; BCA (8.7 CGPA)</div>
      </div>
    </div>
  );
}
