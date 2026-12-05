import { fishes } from "@/lib/content";
import FishIcon from "./FishIcon";

export default function FishGrid() {
  return (
    <section className="band" id="fish">
      <div className="wrap">
        <h2>যে মাছগুলো চাষ করি</h2>
        <p className="lead">দেশি মাছ, কার্প, টেংরা, পাবদা, তেলাপিয়া, চিংড়িসহ সকল ধরনের মাছ চাষ করি।</p>
        <div className="fishgrid">
          {fishes.map((f) => (
            <div className="fc" key={f.name}>
              <FishIcon color={f.color} scale={f.scale} shape={f.shape} />
              <h3>{f.name}</h3>
              <small>{f.layer}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
