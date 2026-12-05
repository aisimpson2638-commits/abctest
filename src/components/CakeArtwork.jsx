import './CakeArtwork.css';

const THEME_PALETTES = {
  matcha: {
    bgFrom: '#e6eee0',
    bgTo: '#d4e2ca',
    sponge: '#7b9967',
    cream: '#f7f4ec',
    glaze: '#4f6d3f',
    accent: '#c7a46c',
    tag: 'UJI MATCHA',
  },
  pistachio: {
    bgFrom: '#ebe9d8',
    bgTo: '#d9d8ba',
    sponge: '#9aab6f',
    cream: '#f9f6ec',
    glaze: '#6d7f46',
    accent: '#a97442',
    tag: 'SICILIAN PISTACHIO',
  },
  taro: {
    bgFrom: '#eee7f2',
    bgTo: '#dfd3e8',
    sponge: '#b79cc7',
    cream: '#fbf8f3',
    glaze: '#8f6ea3',
    accent: '#8c6244',
    tag: 'TARO MOCHI',
  },
  peach: {
    bgFrom: '#f8ebe4',
    bgTo: '#f0d8cc',
    sponge: '#f2c1aa',
    cream: '#fffaf5',
    glaze: '#df8b76',
    accent: '#7b8e70',
    tag: 'WHITE PEACH',
  },
  chocolate: {
    bgFrom: '#ebe2dc',
    bgTo: '#dac9be',
    sponge: '#5c3b2e',
    cream: '#8d5b44',
    glaze: '#382219',
    accent: '#d6a461',
    tag: 'VALRHONA 70%',
  },
  hojicha: {
    bgFrom: '#eee5db',
    bgTo: '#decbb8',
    sponge: '#9e7553',
    cream: '#f7efe6',
    glaze: '#6f4c34',
    accent: '#c99b63',
    tag: 'KYOTO HOJICHA',
  },
};

/**
 * 蛋糕視覺展示元件：
 * - 若在 productsData.js 填入實拍圖片路徑 (image)，會自動顯示真實照片；
 * - 若未填入圖片，則顯示配合口味色系的手繪風格精品蛋糕插畫，不會出現破圖。
 */
export default function CakeArtwork({ image, name, theme = 'matcha', badge = '' }) {
  const palette = THEME_PALETTES[theme] || THEME_PALETTES.matcha;

  if (image) {
    return (
      <div className="cake-art">
        <img src={image} alt={name} className="cake-art__photo" loading="lazy" />
        {badge && <span className="cake-art__badge">{badge}</span>}
      </div>
    );
  }

  return (
    <div
      className="cake-art cake-art--illustrated"
      style={{
        background: `linear-gradient(145deg, ${palette.bgFrom} 0%, ${palette.bgTo} 100%)`,
      }}
      role="img"
      aria-label={`${name} 手作蛋糕示意插畫`}
    >
      {badge && <span className="cake-art__badge">{badge}</span>}
      <svg className="cake-art__svg" viewBox="0 0 260 190" fill="none">
        {/* 陶瓷蛋糕碟陰影 */}
        <ellipse cx="130" cy="158" rx="92" ry="15" fill="rgba(46,36,31,0.1)" />
        {/* 陶瓷蛋糕碟 */}
        <ellipse cx="130" cy="152" rx="88" ry="14" fill="#fffdf9" stroke="rgba(92,61,46,0.14)" strokeWidth="2" />
        {/* 蛋糕主體 */}
        <rect x="64" y="78" width="132" height="70" rx="14" fill={palette.sponge} />
        {/* 中間忌廉／麻糬夾層 */}
        <rect x="64" y="106" width="132" height="14" fill={palette.cream} opacity="0.92" />
        {/* 頂部忌廉與淋面 */}
        <path
          d="M62 82C62 68 92 60 130 60C168 60 198 68 198 82V94C188 100 176 92 164 96C150 100 142 90 130 96C116 102 104 91 92 96C80 101 70 94 62 94V82Z"
          fill={palette.glaze}
        />
        {/* 頂部忌廉花與點綴 */}
        <circle cx="104" cy="60" r="10" fill={palette.cream} />
        <circle cx="130" cy="54" r="12" fill={palette.cream} />
        <circle cx="156" cy="60" r="10" fill={palette.cream} />
        <circle cx="130" cy="48" r="6" fill={palette.accent} />
        <circle cx="104" cy="56" r="4" fill={palette.accent} opacity="0.85" />
        <circle cx="156" cy="56" r="4" fill={palette.accent} opacity="0.85" />
      </svg>
      <span className="cake-art__caption">{palette.tag}</span>
    </div>
  );
}
