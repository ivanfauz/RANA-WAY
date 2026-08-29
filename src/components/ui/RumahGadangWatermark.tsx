import React from 'react';

/**
 * RumahGadangWatermark — Silhouette Rumah Gadang Minangkabau sebagai elemen dekoratif.
 * Gunakan di hero background atau footer, SELALU z-index rendah dan pointer-events-none.
 * aria-hidden="true" — tidak membawa informasi, dekorasi murni.
 */
interface RumahGadangWatermarkProps {
  /** Warna fill — default brand color */
  color?: string;
  /** Opacity 0–1, disarankan 0.04–0.12 */
  opacity?: number;
  /** Posisi: 'right' | 'left' | 'center' */
  position?: 'right' | 'left' | 'center';
  /** Kelas tambahan */
  className?: string;
  /** Sembunyikan di mobile */
  hideOnMobile?: boolean;
}

const RumahGadangWatermark: React.FC<RumahGadangWatermarkProps> = ({
  color = '#D4AF37',
  opacity = 0.07,
  position = 'right',
  className = '',
  hideOnMobile = true,
}) => {
  const posClass = position === 'right'
    ? 'right-0 bottom-0'
    : position === 'left'
      ? 'left-0 bottom-0'
      : 'left-1/2 -translate-x-1/2 bottom-0';

  return (
    <div
      aria-hidden="true"
      className={`absolute ${posClass} pointer-events-none select-none z-0
        ${hideOnMobile ? 'hidden md:block' : ''}
        ${className}`}
      style={{ opacity }}
    >
      <svg
        viewBox="0 0 500 420"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto"
        style={{ width: 'clamp(200px, 35vw, 480px)' }}
      >
        {/*
          Silhouette Rumah Gadang Minangkabau tampak depan.
          Terdiri dari:
          1. Badan rumah panggung (rectangle + kolong)
          2. Tangga tengah
          3. Dinding dengan ornamen garis horizontal
          4. 5 atap gonjong bertingkat-beda tinggi
          Single fill, no stroke — silhouette flat 1 warna.
        */}

        {/* ---- Kolong / fondasi panggung ---- */}
        <rect x="80" y="310" width="340" height="22" fill={color} />
        {/* Tiang-tiang kolong */}
        {[100, 140, 200, 260, 320, 360, 400].map(x => (
          <rect key={x} x={x} y="282" width="8" height="30" fill={color} />
        ))}

        {/* ---- Badan rumah utama ---- */}
        <rect x="70" y="200" width="360" height="82" fill={color} />

        {/* ---- Ornamen dinding — garis horizontal dekoratif ---- */}
        {[210, 222, 234, 246, 258, 270].map(y => (
          <rect key={y} x="80" y={y} width="340" height="2" fill="rgba(0,0,0,0.08)" />
        ))}

        {/* ---- Jendela/pintu (dekoratif) ---- */}
        <rect x="100" y="220" width="55" height="55" fill="rgba(0,0,0,0.12)" rx="2" />
        <rect x="222" y="215" width="55" height="67" fill="rgba(0,0,0,0.12)" rx="2" />
        <rect x="345" y="220" width="55" height="55" fill="rgba(0,0,0,0.12)" rx="2" />

        {/* ---- Tangga tengah ---- */}
        <polygon points="215,332 285,332 275,310 225,310" fill={color} />
        {[0,1,2].map(i => (
          <rect key={i} x={220 + i*3} y={312 + i*6} width={60 - i*6} height="4" fill="rgba(0,0,0,0.1)" />
        ))}

        {/* ============================
            ATAP GONJONG — 5 puncak bertingkat berbeda tinggi
            Urutan: gonjong luar kecil, gonjong dalam besar, puncak tengah tertinggi
        ============================ */}

        {/* Gonjong 1 — paling kiri luar (pendek) */}
        <path d={`
          M 70,202
          C 72,195 80,175 88,155
          C 93,142 96,132 99,120
          C 101,112 102,108 105,108
          C 108,108 109,112 111,120
          C 114,132 118,148 125,162
          C 130,172 136,180 142,190
          L 150,200
          L 70,200
          Z
        `} fill={color} />

        {/* Gonjong 5 — paling kanan luar (pendek) */}
        <path d={`
          M 430,202
          C 428,195 420,175 412,155
          C 407,142 404,132 401,120
          C 399,112 398,108 395,108
          C 392,108 391,112 389,120
          C 386,132 382,148 375,162
          C 370,172 364,180 358,190
          L 350,200
          L 430,200
          Z
        `} fill={color} />

        {/* Gonjong 2 — kiri dalam (sedang) */}
        <path d={`
          M 110,202
          C 112,193 122,168 132,142
          C 140,122 145,105 150,88
          C 153,76 155,70 158,70
          C 161,70 163,76 166,88
          C 172,110 180,132 192,155
          C 200,170 208,182 218,195
          L 228,202
          L 110,202
          Z
        `} fill={color} />

        {/* Gonjong 4 — kanan dalam (sedang) */}
        <path d={`
          M 390,202
          C 388,193 378,168 368,142
          C 360,122 355,105 350,88
          C 347,76 345,70 342,70
          C 339,70 337,76 334,88
          C 328,110 320,132 308,155
          C 300,170 292,182 282,195
          L 272,202
          L 390,202
          Z
        `} fill={color} />

        {/* Gonjong 3 — tengah TERTINGGI */}
        <path d={`
          M 155,202
          C 158,190 172,158 188,128
          C 200,104 210,80 220,58
          C 226,42 230,30 235,18
          C 238,8 240,2 243,1
          C 246,0 248,0 250,0
          C 252,0 254,0 257,1
          C 260,2 262,8 265,18
          C 270,30 274,42 280,58
          C 290,80 300,104 312,128
          C 328,158 342,190 345,202
          L 155,202
          Z
        `} fill={color} />

        {/* Ornamen puncak gonjong — garis lancip accent */}
        {/* Puncak tengah */}
        <path d="M 246,5 L 250,0 L 254,5" fill="none" stroke={color} strokeWidth="1" strokeOpacity="0.5"/>
        {/* Puncak kiri-dalam */}
        <path d="M 154,74 L 158,70 L 162,74" fill="none" stroke={color} strokeWidth="1" strokeOpacity="0.5"/>
        {/* Puncak kanan-dalam */}
        <path d="M 338,74 L 342,70 L 346,74" fill="none" stroke={color} strokeWidth="1" strokeOpacity="0.5"/>

        {/* ---- Lisplang / tepi atap horizontal ---- */}
        <rect x="65" y="196" width="370" height="8" fill={color} />

        {/* ---- Bubungan / ridge line gonjong tengah ---- */}
        <rect x="230" y="195" width="40" height="6" fill={color} />

        {/* ---- Ukiran tepi atap (garis dekoratif) ---- */}
        <path d="M 65,204 Q 250,215 435,204" fill="none" stroke={color} strokeWidth="2" strokeOpacity="0.3"/>

      </svg>
    </div>
  );
};

export default RumahGadangWatermark;
