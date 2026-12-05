/** রঙিন গোল-কোণা বাক্সে সাদা লোগো (ফেসবুক, ইউটিউব, WhatsApp ইত্যাদি) */
export default function BrandIcon({ color, path }: { color: string; path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill={color} />
      <g transform="translate(3.6 3.6) scale(.7)">
        <path d={path} fill="#fff" fillRule="evenodd" />
      </g>
    </svg>
  );
}
