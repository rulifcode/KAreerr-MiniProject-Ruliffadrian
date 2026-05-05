"use client";

import { useState } from "react";
import { categoryLabels, projectFilters, projects } from "@/data/projects";

export default function ProjectSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filteredProjects = projects.filter((project) => activeFilter === "all" || project.category === activeFilter);

  return (
    <section id="project" className="project-section" aria-labelledby="project-title">
      <div className="project-header">
        <p className="micro-label dark">Projects</p>
        <h2 id="project-title">Things I&apos;ve built.</h2>
        <p className="project-sub">
          Kumpulan project personal, bootcamp, internship, dan QA yang dirapikan sebagai portfolio personal.
        </p>
      </div>

      <div className="project-tabs" role="tablist" aria-label="Filter project">
        {projectFilters.map((filter) => (
          <button
            key={filter.id}
            className={`proj-tab${activeFilter === filter.id ? " active" : ""}`}
            type="button"
            role="tab"
            aria-selected={activeFilter === filter.id}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="project-grid" id="projectGrid">
        {filteredProjects.map((project) => (
          <article className="proj-card" key={project.title}>
            <div className="proj-card-top">
              <span className={`proj-badge badge-${project.category}`}>{categoryLabels[project.category]}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="proj-tags" aria-label={`Tech stack ${project.title}`}>
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="proj-links">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
