"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/blogToc";

export default function BlogScrollSpy({ toc }: { toc: TocItem[] }) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = "";
      for (const item of toc) {
        const heading = document.getElementById(item.id);
        if (heading && heading.getBoundingClientRect().top <= 110) {
          current = item.id;
        }
      }
      setActiveId(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [toc]);

  return (
    <div className="hidden lg:block">
      <p className="mb-4 text-xs font-bold uppercase tracking-wide text-ink-soft">
        On this page
      </p>
      <nav aria-label="Table of contents">
        <ul className="space-y-2 border-l border-line pl-4 text-sm font-semibold text-ink-soft">
          {toc.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={activeId === item.id ? "location" : undefined}
                className={`block py-0.5 transition-colors hover:text-violet ${item.level === 3 ? "pl-3 text-xs" : ""} ${activeId === item.id ? "text-violet font-bold" : ""}`}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
