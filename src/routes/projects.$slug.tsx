import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { CTALink } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { PROJECTS } from "@/lib/site";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found | LWP Live" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    const title = `${project.name} — ${project.client} | LWP Live`;
    return {
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
      ],
    };
  },
  component: ProjectGalleryPage,
});

function ProjectGalleryPage() {
  const { project } = Route.useLoaderData();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : project.gallery.length - 1));
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev !== null && prev < project.gallery.length - 1 ? prev + 1 : 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, project.gallery.length]);

  return (
    <>
      <PageHero
        eyebrow={`${project.client} · ${project.category}`}
        title={project.name}
        intro={project.summary}
        image={project.image}
        alt={`${project.name} for ${project.client}`}
      >
        <CTALink to="/contact">Discuss a Similar Event</CTALink>
        <CTALink to="/portfolio" variant="outline">
          Back to Portfolio
        </CTALink>
      </PageHero>

      {/* FULL GALLERY GRID */}
      <section className="section-pad">
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <p className="eyebrow">Production Gallery</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">Full Event Gallery</h2>
            </Reveal>
            {"galleryUrl" in project && project.galleryUrl && (
              <Reveal delay={100}>
                <a
                  href={project.galleryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-6 py-3 text-sm font-semibold text-gold transition-all duration-300 hover:border-gold hover:bg-gold hover:text-primary-foreground"
                >
                  View High-Res Pixeva Gallery
                  <ArrowRight className="size-4" />
                </a>
              </Reveal>
            )}
          </div>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((imgUrl, i) => (
              <Reveal
                as="li"
                key={`${project.slug}-img-${i}`}
                delay={(i % 3) * 80}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(i)}
                  className="block size-full text-left focus:outline-hidden"
                >
                  <div className="relative aspect-4/3 w-full overflow-hidden">
                    <img
                      src={imgUrl}
                      alt={`${project.name} photo ${i + 1}`}
                      width={1200}
                      height={900}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                      <div className="flex items-center gap-2 rounded-full bg-gold/90 px-4 py-2 text-xs font-semibold text-primary-foreground shadow-lg backdrop-blur-xs">
                        <Maximize2 className="size-3.5" />
                        View Image
                      </div>
                    </div>
                  </div>
                  <div className="p-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    {project.name} · Photo 0{i + 1}
                  </div>
                </button>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 flex justify-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Back to Portfolio Overview
            </Link>
          </div>
        </div>
      </section>

      {/* INTERACTIVE LIGHTBOX MODAL */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md">
          {/* Close button */}
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 grid size-12 place-items-center rounded-full border border-white/20 bg-black/50 text-white transition-all hover:border-gold hover:bg-gold hover:text-black"
            aria-label="Close image viewer"
          >
            <X className="size-6" />
          </button>

          {/* Previous Arrow */}
          {project.gallery.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : project.gallery.length - 1))
              }
              className="absolute left-6 z-10 grid size-12 place-items-center rounded-full border border-white/20 bg-black/50 text-white transition-all hover:border-gold hover:bg-gold hover:text-black"
              aria-label="Previous image"
            >
              <ChevronLeft className="size-6" />
            </button>
          )}

          {/* Image Display */}
          <div className="max-h-[85vh] max-w-[90vw] overflow-hidden rounded-xl border border-white/10 shadow-2xl">
            <img
              src={project.gallery[selectedIndex]}
              alt={`${project.name} photo ${selectedIndex + 1}`}
              className="max-h-[80vh] w-auto max-w-[90vw] object-contain"
            />
            <div className="bg-black/80 p-3 text-center text-xs font-semibold tracking-widest text-gold uppercase">
              {project.name} — Photo {selectedIndex + 1} of {project.gallery.length}
            </div>
          </div>

          {/* Next Arrow */}
          {project.gallery.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setSelectedIndex((prev) => (prev !== null && prev < project.gallery.length - 1 ? prev + 1 : 0))
              }
              className="absolute right-6 z-10 grid size-12 place-items-center rounded-full border border-white/20 bg-black/50 text-white transition-all hover:border-gold hover:bg-gold hover:text-black"
              aria-label="Next image"
            >
              <ChevronRight className="size-6" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
