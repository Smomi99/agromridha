"use client";

import { useRef } from "react";
import { episodes } from "@/lib/content";

export default function VideoSeries() {
  const listRef = useRef<HTMLDivElement>(null);

  const step = (dir: 1 | -1) => {
    const el = listRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <section className="band alt" id="videos">
      <div className="wrap">
        <div className="vhead">
          <div>
            <h2>অ্যানিমেশন ভিডিও সিরিজ</h2>
            <p className="lead">গল্পে গল্পে মাছ চাষ শেখা — প্রতি পর্বে একটি করে কাজের কথা।</p>
          </div>
          <div className="arrows">
            <button type="button" aria-label="আগের পর্ব" onClick={() => step(-1)}>
              ‹
            </button>
            <button type="button" aria-label="পরের পর্ব" onClick={() => step(1)}>
              ›
            </button>
          </div>
        </div>
        <div
          className="eps"
          ref={listRef}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          {episodes.map((ep) => {
            const body = (
              <div>
                <span className="no">🐟 পর্ব {ep.no}</span>
                <h3>{ep.title}</h3>
                <p>{ep.description}</p>
              </div>
            );
            return ep.url ? (
              <a className="ep" key={ep.no} href={ep.url} target="_blank" rel="noopener">
                {body}
              </a>
            ) : (
              <article className="ep" key={ep.no}>
                {body}
              </article>
            );
          })}
        </div>
        <p className="note">পর্বের নামগুলো নমুনা — আপনার আসল ভিডিওর নাম ও লিংক দিয়ে বদলে নিন।</p>
      </div>
    </section>
  );
}
