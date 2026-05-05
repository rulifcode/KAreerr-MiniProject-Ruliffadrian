"use client";
import { useState } from "react";
import TechIcon from "@/components/TechIcon";
import { techStack } from "@/data/techStack";

export default function TechProcessSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i - 1 + techStack.length) % techStack.length);
  const next = () => setCurrent((i) => (i + 1) % techStack.length);
  const tech = techStack[current];

  return (
    <section id="process" aria-labelledby="process-title" className="tech-process-section">
      <div className="tech-process-inner">

        <div className="tech-kicker">
          <p className="micro-label dark">Tech Process</p>
          <h2 id="process-title">Built with the stack I use.</h2>
          <p>
            Section ini mengganti dokumentasi tugas menjadi konsep personal project: teknologi yang dipakai, perannya,
            dan cara tiap tool membantu portfolio ini lebih terstruktur.
          </p>
        </div>

        <div className="tech-slider-outer">
          <div className="tech-slider-row">
            <button className="tech-slider-btn" onClick={prev} aria-label="Sebelumnya">&#8592;</button>

            <article className="tech-slider-card">
              <div className="tech-card-icon" aria-hidden="true">
                <TechIcon name={tech.icon} />
              </div>
              <div>
                <p className="tech-card-name">{tech.name}</p>
                <p className="tech-card-desc">{tech.description}</p>
              </div>
            </article>

            <button className="tech-slider-btn" onClick={next} aria-label="Berikutnya">&#8594;</button>
          </div>

          <div className="tech-slider-dots" aria-hidden="true">
            {techStack.map((_, i) => (
              <button
                key={i}
                className={`tech-dot${i === current ? " active" : ""}`}
                onClick={() => setCurrent(i)}
                aria-label={`Pergi ke ${techStack[i].name}`}
              />
            ))}
          </div>

          <p className="tech-slider-counter">
            {String(current + 1).padStart(2, "0")} / {String(techStack.length).padStart(2, "0")}
          </p>
        </div>

      </div>
    </section>
  );
}