import { navLinks, site } from "@/lib/content";
import Logo from "./Logo";

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <a className="brand" href="#top">
          <Logo />
          {site.name}
        </a>
        <div className="links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
