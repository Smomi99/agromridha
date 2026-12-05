import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© ২০২৬ {site.name}</span>
        <span>দেশি মাছ · কার্প মিশ্র চাষ · মাছ চাষের টিপস</span>
      </div>
    </footer>
  );
}
