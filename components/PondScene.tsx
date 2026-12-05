export default function PondScene() {
  return (
    <svg
      className="scene"
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="পুকুরের দৃশ্য: তালগাছ, জল আর সাঁতার কাটা মাছ"
    >
      <defs>
        <linearGradient id="w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a8a96" />
          <stop offset="1" stopColor="#0a3d47" />
        </linearGradient>
        <radialGradient id="sun">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#f5b928" />
        </radialGradient>
        <g id="palm">
          <rect x="-4" y="-120" width="8" height="120" rx="4" fill="#6b4a2b" />
          <g fill="#2f7d3b">
            <path d="M0-120c-30-10-55 0-70 18 25-6 45-8 70-18z" />
            <path d="M0-120c30-10 55 0 70 18-25-6-45-8-70-18z" />
            <path d="M0-120c-15-25-40-35-60-30 22 8 40 18 60 30z" />
            <path d="M0-120c15-25 40-35 60-30-22 8-40 18-60 30z" />
          </g>
        </g>
        <g id="f">
          <path d="M0 0c18-16 48-16 64 0-16 16-46 16-64 0z" fill="#e8c46a" />
          <path d="M60 0l16-11v22z" fill="#c99a3a" />
          <circle cx="12" cy="-2" r="2.4" fill="#123" />
        </g>
      </defs>
      <circle cx="980" cy="70" r="46" fill="url(#sun)" />
      <path d="M0 190q150-40 300-10t320 0 330-15 250 10v60H0z" fill="#3d8f4a" />
      <use href="#palm" transform="translate(140 205)" />
      <use href="#palm" transform="translate(205 210) scale(.8)" />
      <use href="#palm" transform="translate(1040 205) scale(.9)" />
      <use href="#palm" transform="translate(860 210) scale(.7)" />
      <path d="M0 230h1200v190H0z" fill="url(#w)" />
      <path
        d="M0 236q60-8 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0v6H0z"
        fill="#9fd6dc"
        opacity=".55"
      />
      <g opacity=".3" stroke="#d8f1f3" strokeWidth="2" fill="none">
        <path d="M320 270h90M640 300h120M180 330h70M900 280h80" />
      </g>
      <g className="fish">
        <use href="#f" transform="translate(0 300) scale(-1 1)" />
      </g>
      <g className="fish b">
        <use href="#f" transform="translate(0 350) scale(-.8 .8)" />
      </g>
      <g className="fish c">
        <use href="#f" transform="translate(0 390) scale(-1.1 1.1)" />
      </g>
      <path d="M0 400h1200v20H0z" fill="#082f37" />
    </svg>
  );
}
