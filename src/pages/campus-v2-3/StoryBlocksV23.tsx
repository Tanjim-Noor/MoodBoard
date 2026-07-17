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
}: {
  blocks: StoryBlock[];
  consolidated?: boolean;
}) {
  const eligibility = blocks.find((block) => block.type === "eligibility");
  const registration = blocks.find((block) => block.type === "registration");
  return (
    <div className="v23-reader-blocks">
      {blocks.map((block) => {
        switch (block.type) {
          case "narrative":
            return (
              <div className="v23-block v23-block--narrative" key={block.id}>
                {block.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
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
                <h2 id={`${block.id}-heading`}>Plan the practical details</h2>
                <dl>
                  {[
                    ["Date", block.date],
                    ["Time", block.time],
                    ["Venue", block.venue],
                    ["Organiser", block.organiser],
                    ["Speakers", block.speakers.length ? block.speakers.join("; ") : null],
                    ["Price", block.price],
                  ].map(([label, value]) => (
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
