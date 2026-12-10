import { ArrowUpRight } from 'lucide-react';
import { WEDDING_OCCASIONS } from '../../data/makeupData';
import './BrandsBar.css';

export default function BrandsBar({ onOpenBooking }) {
  const occasionToService = {
    bridal: 'bridal',
    haldi: 'haldi',
    sangeet: 'haldi-sangeet',
    crew: 'wedding-crew',
    family: 'party-family',
  };
  return (
    <section className="brands-bar" aria-label="Wedding Occasions We Serve">
      {/* Artistic Botanical Floral Line-Art Across Section */}
      <svg
        className="brands-bar__floral"
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="floralGold" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B89B72" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#B89B72" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#B89B72" stopOpacity="0.48" />
          </linearGradient>
        </defs>

        {/* Flowing Vine Stem */}
        <path
          d="M-40 175 C 240 60, 520 205, 840 105 C 1100 25, 1300 155, 1480 85"
          stroke="url(#floralGold)"
          strokeWidth="1.2"
        />

        {/* Left Blooming Lotus / Floral Structure */}
        <g className="brands-bar__bloom brands-bar__bloom--left" stroke="#B89B72" strokeWidth="1.15">
          <path d="M96 135 C96 95, 120 75, 120 75 C120 75, 144 95, 144 135 C132 145, 108 145, 96 135 Z" strokeOpacity="0.48" />
          <path d="M120 138 C86 122, 66 96, 76 76 C96 82, 114 106, 120 138 Z" strokeOpacity="0.38" />
          <path d="M120 138 C154 122, 174 96, 164 76 C144 82, 126 106, 120 138 Z" strokeOpacity="0.38" />
          <path d="M120 142 C72 142, 48 122, 54 104 C74 104, 102 120, 120 142 Z" strokeOpacity="0.26" />
          <path d="M120 142 C168 142, 192 122, 186 104 C166 104, 138 120, 120 142 Z" strokeOpacity="0.26" />
          <circle cx="120" cy="112" r="4" fill="#B89B72" fillOpacity="0.35" stroke="none" />
        </g>

        {/* Right Blooming Lotus / Floral Structure */}
        <g className="brands-bar__bloom brands-bar__bloom--right" stroke="#B89B72" strokeWidth="1.15">
          <path d="M1296 125 C1296 85, 1320 65, 1320 65 C1320 65, 1344 85, 1344 125 C1332 135, 1308 135, 1296 125 Z" strokeOpacity="0.48" />
          <path d="M1320 128 C1286 112, 1266 86, 1276 66 C1296 72, 1314 96, 1320 128 Z" strokeOpacity="0.38" />
          <path d="M1320 128 C1354 112, 1374 86, 1364 66 C1344 72, 1326 96, 1320 128 Z" strokeOpacity="0.38" />
          <path d="M1320 132 C1272 132, 1248 112, 1254 94 C1274 94, 1302 110, 1320 132 Z" strokeOpacity="0.26" />
          <path d="M1320 132 C1368 132, 1392 112, 1386 94 C1366 94, 1338 110, 1320 132 Z" strokeOpacity="0.26" />
          <circle cx="1320" cy="102" r="4" fill="#B89B72" fillOpacity="0.35" stroke="none" />
        </g>

        {/* Delicate Bud Accent Near Center */}
        <path
          d="M720 136 C726 118, 734 112, 734 112 C734 112, 742 118, 748 136 C739 142, 729 142, 720 136 Z"
          stroke="#B89B72"
          strokeWidth="1"
          strokeOpacity="0.28"
        />
      </svg>

      <div className="container brands-bar__inner">
        <p className="brands-bar__label">Every Wedding Moment in Patna, Covered</p>
        <div className="brands-bar__grid">
          {WEDDING_OCCASIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="brands-bar__card"
              onClick={() =>
                onOpenBooking && onOpenBooking(occasionToService[item.id] || 'bridal')
              }
            >
              <div>
                <span className="brands-bar__title">{item.title}</span>
                <span className="brands-bar__note">{item.note}</span>
              </div>
              <ArrowUpRight size={15} strokeWidth={1.6} className="brands-bar__arrow" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
