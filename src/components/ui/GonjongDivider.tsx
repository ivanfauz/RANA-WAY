import React from 'react';

/**
 * GonjongDivider — Section divider berbentuk atap gonjong Rumah Gadang Minangkabau.
 * Gunakan sebagai transisi antar dua section dengan warna background berbeda.
 * aria-hidden="true" karena elemen dekoratif murni.
 */
interface GonjongDividerProps {
  /** Warna fill gonjong — default currentColor */
  color?: string;
  /** Warna background section di bawah divider */
  bgColor?: string;
  /** Flip vertikal — untuk transisi dari bawah ke atas */
  flip?: boolean;
  className?: string;
}

const GonjongDivider: React.FC<GonjongDividerProps> = ({
  color = 'currentColor',
  bgColor = 'transparent',
  flip = false,
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none ${className}`}
      style={{ transform: flip ? 'scaleY(-1)' : 'none', background: bgColor }}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full"
        style={{ height: 'clamp(40px, 6vw, 90px)' }}
      >
        {/*
          5 puncak gonjong — lengkungan asimetris natural seperti tanduk kerbau.
          Bezier curves smooth, sudut lancip 15-20 derajat di tiap puncak.
          Lebar total 1440, dibagi menjadi 5 gonjong dengan spacing natural.
        */}
        <path
          d={`
            M 0,90
            L 0,72
            C 30,70 55,65 72,50
            C 88,36 95,22 102,10
            C 107,2 109,0 112,2
            C 115,4 117,8 120,16
            C 128,32 138,46 158,58
            C 175,68 200,72 225,74
            C 255,76 280,74 305,70
            C 330,66 355,58 372,44
            C 388,30 395,16 400,6
            C 403,0 405,-1 408,1
            C 411,3 413,8 416,16
            C 424,32 436,48 458,60
            C 476,70 502,74 530,75
            C 558,76 585,74 610,70
            C 636,65 660,56 678,42
            C 694,29 700,15 705,5
            C 708,-1 710,-2 713,0
            C 716,2 718,7 722,16
            C 730,33 742,49 765,61
            C 784,70 810,75 838,76
            C 865,77 892,75 918,70
            C 942,65 965,56 982,42
            C 998,29 1004,15 1010,5
            C 1013,-1 1015,-2 1018,1
            C 1021,3 1023,8 1027,17
            C 1036,35 1048,50 1072,62
            C 1092,72 1118,76 1146,77
            C 1175,78 1202,75 1228,70
            C 1254,65 1278,55 1296,40
            C 1312,27 1318,13 1324,4
            C 1327,-2 1329,-2 1332,1
            C 1335,4 1337,9 1342,18
            C 1352,36 1366,52 1390,64
            C 1408,72 1428,76 1440,77
            L 1440,90
            Z
          `}
          fill={color}
        />
        {/* Garis accent tipis di tepi atas gonjong untuk kedalaman */}
        <path
          d={`
            M 0,72
            C 30,70 55,65 72,50
            C 88,36 95,22 102,10
            C 107,2 109,0 112,2
            C 115,4 117,8 120,16
            C 128,32 138,46 158,58
            C 175,68 200,72 225,74
            C 255,76 280,74 305,70
            C 330,66 355,58 372,44
            C 388,30 395,16 400,6
            C 403,0 405,-1 408,1
            C 411,3 413,8 416,16
            C 424,32 436,48 458,60
            C 476,70 502,74 530,75
            C 558,76 585,74 610,70
            C 636,65 660,56 678,42
            C 694,29 700,15 705,5
            C 708,-1 710,-2 713,0
            C 716,2 718,7 722,16
            C 730,33 742,49 765,61
            C 784,70 810,75 838,76
            C 865,77 892,75 918,70
            C 942,65 965,56 982,42
            C 998,29 1004,15 1010,5
            C 1013,-1 1015,-2 1018,1
            C 1021,3 1023,8 1027,17
            C 1036,35 1048,50 1072,62
            C 1092,72 1118,76 1146,77
            C 1175,78 1202,75 1228,70
            C 1254,65 1278,55 1296,40
            C 1312,27 1318,13 1324,4
            C 1327,-2 1329,-2 1332,1
            C 1335,4 1337,9 1342,18
            C 1352,36 1366,52 1390,64
            C 1408,72 1428,76 1440,77
          `}
          fill="none"
          stroke={color}
          strokeWidth="0.8"
          strokeOpacity="0.4"
        />
      </svg>
    </div>
  );
};

export default GonjongDivider;
