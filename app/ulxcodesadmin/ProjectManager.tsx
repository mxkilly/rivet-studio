"use client";

import { useState, useTransition } from "react";
import { Plus, Trash2, Edit3, Check, List } from "lucide-react";

import { saveProjectsAction, deleteProjectAction, toggleProjectFeaturedAction } from "./actions";

type Metric = { value: string; label: string };
type Approach = { title: string; text: string };
type Quote = { text: string; name: string; role: string; initials: string };

type ProjectDraft = {
  slug: string;
  index: string;
  client: string;
  sector: string;
  year: string;
  timeline: string;
  featured: boolean;
  categories: string[];
  categoryLabels: string[];
  title: string;
  metaTitle: string;
  summary: string;
  services: string[];
  stack: string[];
  metrics: Metric[];
  challenge: string;
  approach: Approach[];
  built: string[];
  quote: Quote;
  artifactAlt: string;
};

const EMPTY_QUOTE: Quote = { text: "", name: "", role: "", initials: "" };

const emptyDraft: ProjectDraft = {
  slug: "",
  index: "",
  client: "",
  sector: "",
  year: "",
  timeline: "",
  featured: false,
  categories: [],
  categoryLabels: [],
  title: "",
  metaTitle: "",
  summary: "",
  services: [],
  stack: [],
  metrics: [{ value: "", label: "" }, { value: "", label: "" }, { value: "", label: "" }],
  challenge: "",
  approach: [{ title: "", text: "" }, { title: "", text: "" }, { title: "", text: "" }],
  built: [],
  quote: EMPTY_QUOTE,
  artifactAlt: "",
};

function cloneDraft(p: ProjectDraft): ProjectDraft {
  return JSON.parse(JSON.stringify(p));
}

function linesToArray(value: string | null): string[] {
  if (!value) return [];
  return value.split("\n").map((line) => line.trim()).filter((line) => line.length > 0);
}

function readMetrics(formData: FormData): Metric[] {
  const metrics: Metric[] = [];
  let i = 0;
  while (true) {
    const value = formData.get(`metrics-${i}-value`);
    const label = formData.get(`metrics-${i}-label`);
    if (typeof value !== "string" && typeof label !== "string") break;
    metrics.push({ value: (value as string) ?? "", label: (label as string) ?? "" });
    i++;
    if (i > 50) break;
  }
  return metrics.length > 0 ? metrics : [{ value: "", label: "" }];
}

function readApproach(formData: FormData): Approach[] {
  const approach: Approach[] = [];
  let i = 0;
  while (true) {
    const title = formData.get(`approach-${i}-title`);
    const text = formData.get(`approach-${i}-text`);
    if (typeof title !== "string" && typeof text !== "string") break;
    approach.push({ title: (title as string) ?? "", text: (text as string) ?? "" });
    i++;
    if (i > 50) break;
  }
  return approach.length > 0 ? approach : [{ title: "", text: "" }];
}

export function ProjectManager({ initialProjects }: { initialProjects: ProjectDraft[] }) {
  const [projects, setProjects] = useState<ProjectDraft[]>(initialProjects);
  const [draft, setDraft] = useState<ProjectDraft>(emptyDraft);
  const [editing, setEditing] = useState<number | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const isNew = editing === null;

  const openAdd = () => {
    setEditing(null);
    setDraft(emptyDraft);
    setEditorOpen(true);
  };

  const openEdit = (project: ProjectDraft, index: number) => {
    setDraft(cloneDraft(project));
    setEditing(index);
    setEditorOpen(true);
  };

  const closeEditor = () => {
    setEditing(null);
    setDraft(emptyDraft);
    setEditorOpen(false);
  };

  const handleSave = async (formData: FormData) => {
    const payload: ProjectDraft = {
      slug: (formData.get("slug") as string) ?? "",
      index: (formData.get("index") as string) ?? "",
      client: (formData.get("client") as string) ?? "",
      sector: (formData.get("sector") as string) ?? "",
      year: (formData.get("year") as string) ?? "",
      timeline: (formData.get("timeline") as string) ?? "",
      featured: formData.get("featured") === "on",
      categories: linesToArray(formData.get("categories") as string),
      categoryLabels: linesToArray(formData.get("categoryLabels") as string),
      title: (formData.get("title") as string) ?? "",
      metaTitle: (formData.get("metaTitle") as string) ?? "",
      summary: (formData.get("summary") as string) ?? "",
      services: linesToArray(formData.get("services") as string),
      stack: linesToArray(formData.get("stack") as string),
      metrics: readMetrics(formData),
      challenge: (formData.get("challenge") as string) ?? "",
      approach: readApproach(formData),
      built: linesToArray(formData.get("built") as string),
      quote: {
        text: (formData.get("quote-text") as string) ?? "",
        name: (formData.get("quote-name") as string) ?? "",
        role: (formData.get("quote-role") as string) ?? "",
        initials: (formData.get("quote-initials") as string) ?? "",
      },
      artifactAlt: (formData.get("artifactAlt") as string) ?? "",
    };

    const next = isNew ? [...projects, payload] : projects.map((p, i) => (i === editing ? payload : p));

    const fd = new FormData();
    fd.append("projects", JSON.stringify(next));
    startTransition(() => {
      void saveProjectsAction(fd);
    });
    setProjects(next);
    closeEditor();
  };

  const handleDelete = async (slug: string) => {
    if (!confirm("Remove this work?")) return;
    const fd = new FormData();
    fd.append("slug", slug);
    startTransition(() => {
      void deleteProjectAction(fd);
    });
    setProjects(projects.filter((p) => p.slug !== slug));
  };

  return (
    <section className="desk__section" aria-labelledby="tab-works">
      <h2 className="desk__section-title">Works</h2>
      <p className="desk__section-meta">
        Publish case studies. Each work appears on /work and /work/[slug]. Add, edit, or remove
        works here; featured works show on the homepage.
      </p>

      <div className="desk__works-toolbar">
        <button type="button" className="btn btn-primary" onClick={openAdd}>
          <Plus size={15} aria-hidden="true" strokeWidth={2} /> Add work
        </button>
      </div>

      {/* Project list */}
      <div className="desk__works-list">
        <table className="desk__table">
          <thead>
            <tr>
              <th>#</th>
              <th>Client</th>
              <th>Sector</th>
              <th>Year</th>
              <th className="desk__table--center">Featured</th>
              <th className="desk__table--right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project, index) => (
              <tr key={project.slug || String(index)}>
                <td>{String(index + 1).padStart(2, "0")}</td>
                <td>{project.client}</td>
                <td>{project.sector}</td>
                <td>{project.year}</td>
                <td className="desk__table--center">
                  <form action={toggleProjectFeaturedAction} style={{ display: "inline" }}>
                    <input type="hidden" name="slug" value={project.slug} />
                    <button
                      type="submit"
                      className={`btn btn-ghost btn-sm ${project.featured ? "is-active" : ""}`}
                      title={project.featured ? "Unfeature" : "Feature on homepage"}
                      aria-label={`${project.featured ? "Unfeature" : "Feature"} ${project.client}`}
                      aria-pressed={project.featured}
                    >
                      {project.featured ? (
                        <Check size={14} aria-hidden="true" strokeWidth={2} />
                      ) : (
                        <List size={14} aria-hidden="true" strokeWidth={2} />
                      )}
                    </button>
                  </form>
                </td>
                <td className="desk__table--right">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    aria-label={`Edit ${project.client}`}
                    onClick={() => openEdit(project, index)}
                  >
                    <Edit3 size={14} aria-hidden="true" strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm desk__btn--danger"
                    aria-label={`Delete ${project.client}`}
                    onClick={() => handleDelete(project.slug)}
                  >
                    <Trash2 size={14} aria-hidden="true" strokeWidth={2} />
                  </button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td colSpan={6} className="desk__table--empty">
                  No works yet. Add your first case study below.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Editor */}
      {editorOpen && (
        <form className="desk__form desk__form--editor" action={handleSave}>
          <h3 className="desk__editor-title">
            {isNew ? "New work" : `Editing ${draft.client}`}
          </h3>
          <p className="desk__section-meta">
            Fill in the case-study fields. Slug is the URL key (e.g. acme-corp).
          </p>

          <div className="desk__grid">
            <label className="desk__field">
              <span>Slug</span>
              <input type="text" name="slug" defaultValue={draft.slug} />
            </label>
            <label className="desk__field">
              <span>Index</span>
              <input type="text" name="index" defaultValue={draft.index} />
            </label>
            <label className="desk__field">
              <span>Client</span>
              <input type="text" name="client" defaultValue={draft.client} />
            </label>
            <label className="desk__field">
              <span>Sector</span>
              <input type="text" name="sector" defaultValue={draft.sector} />
            </label>
            <label className="desk__field">
              <span>Year</span>
              <input type="text" name="year" defaultValue={draft.year} />
            </label>
            <label className="desk__field">
              <span>Timeline</span>
              <input type="text" name="timeline" defaultValue={draft.timeline} />
            </label>
            <label className="desk__field desk__field--checkbox">
              <input type="checkbox" name="featured" defaultChecked={draft.featured} />
              <span>Featured on homepage</span>
            </label>
          </div>

          <label className="desk__field desk__field--wide">
            <span>Title</span>
            <input type="text" name="title" defaultValue={draft.title} />
          </label>
          <label className="desk__field desk__field--wide">
            <span>Meta title</span>
            <input type="text" name="metaTitle" defaultValue={draft.metaTitle} />
          </label>
          <label className="desk__field desk__field--wide">
            <span>Summary</span>
            <textarea name="summary" rows={3} defaultValue={draft.summary} />
          </label>

          <div className="desk__grid">
            <label className="desk__field desk__field--wide">
              <span>Categories (one per line, e.g. web-apps)</span>
              <textarea name="categories" rows={3} defaultValue={draft.categories.join("\n")} />
            </label>
            <label className="desk__field desk__field--wide">
              <span>Category labels (one per line, e.g. Web app)</span>
              <textarea name="categoryLabels" rows={3} defaultValue={draft.categoryLabels.join("\n")} />
            </label>
          </div>

          <label className="desk__field desk__field--wide">
            <span>Services (one per line)</span>
            <textarea name="services" rows={3} defaultValue={draft.services.join("\n")} />
          </label>
          <label className="desk__field desk__field--wide">
            <span>Stack (one per line)</span>
            <textarea name="stack" rows={3} defaultValue={draft.stack.join("\n")} />
          </label>

          <div className="desk__grid">
            {draft.metrics.map((m, i) => (
              <div key={i} className="desk__pair">
                <label className="desk__field desk__field--narrow">
                  <span>Metric {i + 1} value</span>
                  <input type="text" name={`metrics-${i}-value`} defaultValue={m.value} />
                </label>
                <label className="desk__field desk__field--narrow">
                  <span>Metric {i + 1} label</span>
                  <input type="text" name={`metrics-${i}-label`} defaultValue={m.label} />
                </label>
              </div>
            ))}
          </div>

          <label className="desk__field desk__field--wide">
            <span>Challenge</span>
            <textarea name="challenge" rows={4} defaultValue={draft.challenge} />
          </label>

          {draft.approach.map((a, i) => (
            <div key={i} className="desk__pair">
              <label className="desk__field desk__field--narrow">
                <span>Approach {i + 1} title</span>
                <input type="text" name={`approach-${i}-title`} defaultValue={a.title} />
              </label>
              <label className="desk__field desk__field--wide">
                <span>Approach {i + 1} text</span>
                <textarea name={`approach-${i}-text`} rows={2} defaultValue={a.text} />
              </label>
            </div>
          ))}

          <label className="desk__field desk__field--wide">
            <span>Built (one per line)</span>
            <textarea name="built" rows={4} defaultValue={draft.built.join("\n")} />
          </label>

          <label className="desk__field desk__field--wide">
            <span>Quote text</span>
            <textarea name="quote-text" rows={3} defaultValue={draft.quote.text} />
          </label>
          <div className="desk__grid">
            <div className="desk__pair">
              <div className="desk__grid">
                <label className="desk__field desk__field--narrow">
                  <span>Quote name</span>
                  <input type="text" name="quote-name" defaultValue={draft.quote.name} />
                </label>
                <label className="desk__field desk__field--narrow">
                  <span>Quote role</span>
                  <input type="text" name="quote-role" defaultValue={draft.quote.role} />
                </label>
                <label className="desk__field desk__field--narrow">
                  <span>Quote initials</span>
                  <input type="text" name="quote-initials" defaultValue={draft.quote.initials} />
                </label>
              </div>
            </div>
          </div>

          <label className="desk__field desk__field--wide">
            <span>Artifact alt text</span>
            <input type="text" name="artifactAlt" defaultValue={draft.artifactAlt} />
          </label>

          <div className="desk__actions">
            <button type="submit" className="btn btn-primary" disabled={isPending}>
              {isNew ? "Publish work" : "Save changes"}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              disabled={isPending}
              onClick={closeEditor}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
