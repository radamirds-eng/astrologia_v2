"use client";

import { useEffect, useState } from "react";
import { builderSections } from "@/config/builderSections";

export function BuilderSectionNav() {
  const [activeId, setActiveId] = useState(builderSections[0]?.id ?? "brand");

  useEffect(() => {
    const sectionElements = builderSections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    if (sectionElements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio);

        const topEntry = visible[0];
        if (topEntry?.target.id) {
          setActiveId(topEntry.target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sectionElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  function handleNavigate(href: string, id: string) {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  }

  return (
    <nav className="sticky top-0 z-20 -mx-1 border-b border-line bg-panel/95 px-1 py-2 backdrop-blur">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {builderSections.map((section) => {
          const active = activeId === section.id;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => handleNavigate(section.href, section.id)}
              className={`shrink-0 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition ${
                active ? "bg-ink text-white" : "bg-white text-slate-600 hover:text-ink"
              }`}
            >
              {section.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
