export default function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="#f5b928" />
      <path d="M8 21c5-7 14-8 20-2l5-4v12l-5-4c-6 6-15 5-20-2z" fill="#0a3d47" />
      <circle cx="14" cy="19" r="1.6" fill="#f5b928" />
    </svg>
  );
}
