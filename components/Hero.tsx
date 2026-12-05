import { site } from "@/lib/content";
import PondScene from "./PondScene";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="txt">
        <h1>{site.name}</h1>
        <p>{site.description}</p>
        <div className="cta">
          <a className="btn main" href="#contact">
            যোগাযোগ করুন
          </a>
          <a className="btn ghost" href="#tips">
            মাছ চাষের টিপস
          </a>
        </div>
      </div>
      <PondScene />
    </header>
  );
}
