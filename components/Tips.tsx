import { tips } from "@/lib/content";

export default function Tips() {
  return (
    <section className="band" id="tips">
      <div className="wrap">
        <h2>মাছ চাষের টিপস</h2>
        <p className="lead">আমাদের পেজে নিয়মিত যে বিষয়গুলো নিয়ে লিখি, তার কয়েকটি।</p>
        <div className="tips">
          {tips.map((t) => (
            <div className="tip" key={t.title}>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
