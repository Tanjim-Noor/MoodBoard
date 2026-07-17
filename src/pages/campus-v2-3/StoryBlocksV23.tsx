import { Fragment } from "react";
import { ArrowUpRight } from "lucide-react";
import { CategoryLabel } from "../../components/v2-1/EditorialPrimitives";
import type { StoryBlock } from "../../content/v2-3/presentation-schema";

const listClass: Partial<Record<StoryBlock["type"], string>> = {
  timeline: "timeline",
  people: "people",
  achievement: "achievement",
  "partnership-scope": "partnership",
  "qualification-pathway": "pathway",
  comparison: "comparison",
  evidence: "evidence",
  uncertainty: "uncertainty",
  "next-step": "next-step",
};

export function StoryBlocksV23({
  blocks,
  consolidated = false,
  compactPathway = false,
}: {
  blocks: StoryBlock[];
  consolidated?: boolean;
  compactPathway?: boolean;
}) {
  const eligibility = blocks.find((block) => block.type === "eligibility");
  const registration = blocks.find((block) => block.type === "registration");
  const uncertainty = blocks.find((block) => block.type === "uncertainty");
  const firstNarrativeId = blocks.find((block) => block.type === "narrative")?.id;
  const suppressedForCompact = new Set([
    "key-fact",
    "qualification-pathway",
    "people",
    "next-step",
    "uncertainty",
  ]);
  return (
    <div className="v23-reader-blocks">
      {blocks.map((block) => {
        switch (block.type) {
          case "narrative":
            return (
              <Fragment key={block.id}>
                <div className="v23-block v23-block--narrative">
                  {block.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {compactPathway && block.id === firstNarrativeId && (
                  <aside className="v232-pathway" aria-labelledby="v232-pathway-heading">
                    <CategoryLabel>Programme pathway</CategoryLabel>
                    <h2 id="v232-pathway-heading">From briefing to application</h2>
                    <ol>
                      <li>
                        <span>01</span>
                        <strong>Attend the briefing</strong>
                      </li>
                      <li>
                        <span>02</span>
                        <strong>Confirm eligibility</strong>
                      </li>
                      <li>
                        <span>03</span>
                        <strong>Submit the official form</strong>
                      </li>
                    </ol>
                  </aside>
                )}
              </Fragment>
            );
          case "heading":
            return (
              <h2 className="v23-block-heading" key={block.id}>
                {block.text}
              </h2>
            );
          case "quote":
            return (
              <blockquote className="v23-block v23-block--quote" key={block.id}>
                <p>{block.text}</p>
                <cite>{block.attribution}</cite>
              </blockquote>
            );
          case "key-fact":
            if (compactPathway) return null;
            return (
              <aside className="v23-block v23-block--key-fact" key={block.id}>
                <CategoryLabel>Key fact</CategoryLabel>
                <p>{block.text}</p>
                <a href="#v23-sources">See source record</a>
              </aside>
            );
          case "event-details":
            return (
              <section
                className="v23-block v23-block--event"
                key={block.id}
                aria-labelledby={`${block.id}-heading`}
              >
                <CategoryLabel>Event details</CategoryLabel>
                <h2 id={`${block.id}-heading`}>
                  {compactPathway ? "Briefing details and action" : "Plan the practical details"}
                </h2>
                <dl>
                  {(
                    [
                      ["Date", block.date],
                      ["Time", block.time],
                      ["Venue", block.venue],
                      ["Organiser", block.organiser],
                      ["Speakers", block.speakers.length ? block.speakers.join("; ") : null],
                      ["Price", block.price],
                    ] as const
                  )
                    .filter(([label]) => !compactPathway || !["Speakers", "Price"].includes(label))
                    .map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value ?? "Not provided in the announcement"}</dd>
                      </div>
                    ))}
                </dl>
                {consolidated && eligibility?.type === "eligibility" && (
                  <div className="v231-practical-note">
                    <h3>Eligibility</h3>
                    <p>{eligibility.text}</p>
                  </div>
                )}
                {consolidated && registration?.type === "registration" && (
                  <a
                    className="v231-practical-action"
                    href={registration.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {registration.deadline
                      ? `Register by ${registration.deadline}`
                      : "Open registration"}
                    <ArrowUpRight aria-hidden="true" size={18} />
                  </a>
                )}
                {compactPathway && uncertainty?.type === "uncertainty" && (
                  <p className="v232-practical-caveat">{uncertainty.items[0]}</p>
                )}
              </section>
            );
          case "eligibility":
            if (consolidated && blocks.some((item) => item.type === "event-details")) return null;
            return (
              <section className="v23-block v23-block--compact" key={block.id}>
                <h2>Eligibility</h2>
                <p>{block.text}</p>
              </section>
            );
          case "registration":
            if (consolidated && blocks.some((item) => item.type === "event-details")) return null;
            return (
              <section className="v23-block v23-block--registration" key={block.id}>
                <h2>Registration</h2>
                <p>
                  {block.deadline
                    ? `Deadline: ${block.deadline}`
                    : "No deadline was stated in the announcement."}
                </p>
                <a href={block.url} target="_blank" rel="noopener noreferrer">
                  Open registration <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              </section>
            );
          case "timeline":
          case "people":
          case "achievement":
          case "partnership-scope":
          case "qualification-pathway":
          case "comparison":
          case "evidence":
          case "uncertainty":
          case "next-step":
            if (compactPathway && suppressedForCompact.has(block.type)) return null;
            return (
              <section
                className={`v23-block v23-block--list v23-block--${listClass[block.type]}`}
                key={block.id}
              >
                <h2>{block.heading}</h2>
                <ul>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            );
          case "source-record":
            return null;
        }
      })}
    </div>
  );
}
