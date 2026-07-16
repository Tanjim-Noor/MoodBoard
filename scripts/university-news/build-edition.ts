import { cp, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import {
  referenceEditionSchema,
  referenceImageSchema,
  referenceStorySchema,
} from "../../src/content/reference-schema";
import {
  editionSchema,
  newsSourceSchema,
  storySchema,
  topicSchema,
} from "../../src/content/schema";
import { universityNewsIndexItemSchema } from "../../src/content/university-news-schema";
import { ROOT, TRACKED_ROOT, writeJson } from "./common";

const SNAPSHOT_ID = "2026-07-16-university-v2-2";
const SNAPSHOT_ROOT = path.join(ROOT, "content", "snapshots", SNAPSHOT_ID);
const FOLIO_ROOT = path.join(SNAPSHOT_ROOT, "folio");
const BASE_ROOT = path.join(ROOT, "content", "snapshots", "2026-07-16-v2-1");
const ACCESSED_AT = "2026-07-16T16:00:00Z";
const selectedIds = [11759, 11750, 11729, 11712, 11755, 11741] as const;

const readJson = async (filename: string) =>
  JSON.parse(await readFile(filename, "utf8")) as unknown;
const index = universityNewsIndexItemSchema
  .array()
  .parse(await readJson(path.join(TRACKED_ROOT, "index.json")));
const selected = new Map(
  index
    .filter((item) => selectedIds.includes(item.sourceId as (typeof selectedIds)[number]))
    .map((item) => [item.sourceId, item]),
);
if (selected.size !== selectedIds.length)
  throw new Error("Edition gate failed: one or more selected source IDs are missing.");

const sourceFor = (sourceId: number) => {
  const item = selected.get(sourceId);
  if (!item) throw new Error(`Missing source ${sourceId}`);
  return newsSourceSchema.parse({
    id: `apu-source-${sourceId}`,
    publisher: "Asia Pacific University (APU)",
    title: item.originalTitle,
    url: item.canonicalSourceUrl,
    sourceRole: "official",
    publishedAt: item.publishedAt,
    updatedAt: item.modifiedAt,
    accessedAt: ACCESSED_AT,
  });
};

const sources = selectedIds.map(sourceFor);
const contextFor = (sourceId: number) => {
  const item = selected.get(sourceId)!;
  return {
    sourceId,
    originalTitle: item.originalTitle,
    contentHash: item.contentHash,
    verificationStatus: "fact-checked" as const,
  };
};

const stories = referenceStorySchema.array().parse([
  {
    id: "apu-story-prompt-to-pipeline",
    slug: "prompt-to-pipeline-agentic-data-science-google-cloud",
    status: "published",
    contentType: "brief",
    category: "Technology",
    topicIds: ["apu-topic-opportunities-innovation"],
    headline: "Build an agentic data workflow with Google Cloud",
    standfirst:
      "A hands-on evening workshop introduces agentic data-science workflows, with Christine Tee guiding participants through practical Google Cloud tools.",
    scanSummary:
      "The 23 July workshop combines an introduction to agentic AI with practical workflow-building exercises.",
    body: [
      {
        id: "apu-11759-p1",
        type: "paragraph",
        text: "APU's Asia Pacific Analytics Club is hosting a hands-on session on agentic data science: systems that plan and coordinate steps toward a larger task. The workshop is designed around Google Cloud tools rather than a lecture-only format.",
      },
      {
        id: "apu-11759-p2",
        type: "paragraph",
        text: "The programme promises practical exposure to AI-powered workflows and examples of how agents can support data-science work. Christine Tee is listed as the speaker.",
      },
      { id: "apu-11759-h1", type: "subheading", text: "Why it matters" },
      {
        id: "apu-11759-p3",
        type: "paragraph",
        text: "For students exploring applied AI, the useful test is whether they can connect the concept of an agent to a working, reviewable process. The workshop offers a short route from terminology to direct experimentation.",
      },
    ],
    keyFact: {
      text: "The workshop runs from 6:30 PM to 9:15 PM on Thursday, 23 July 2026, in Auditorium 2 on Level 6 at APU.",
      sourceIds: ["apu-source-11759"],
    },
    whatsNext: [
      "Register through the official event link and confirm that places remain available.",
      "Bring any prerequisites or account access communicated by the organiser after registration.",
    ],
    uncertainties: [
      "The announcement does not state a registration deadline, capacity, prerequisite knowledge, or required Google Cloud account setup.",
    ],
    publishedAt: selected.get(11759)!.publishedAt,
    updatedAt: selected.get(11759)!.modifiedAt,
    readingMinutes: 3,
    recommendationReasons: ["You follow practical AI learning opportunities at APU."],
    sourceIds: ["apu-source-11759"],
    imageId: "apu-image-prompt",
    readerReady: true,
    event: {
      date: "Thursday, 23 July 2026",
      time: "6:30 PM–9:15 PM",
      venue: "Auditorium 2, Level 6, APU",
      organiser: "Asia Pacific Analytics Club (APAC)",
      speakers: ["Christine Tee"],
      price: null,
      eligibility: "Open to everyone",
      deadline: null,
      registrationUrl: "https://youthos.org/event/YZR7IFwwmbOrQgQqZxb2",
    },
    originalLinks: [
      {
        label: "Register for the workshop",
        type: "registration",
        url: "https://youthos.org/event/YZR7IFwwmbOrQgQqZxb2",
      },
      {
        label: "Original APU announcement",
        type: "official",
        url: selected.get(11759)!.canonicalSourceUrl,
      },
    ],
    sourceContext: contextFor(11759),
    presentation: {
      mosaicVariant: "technology",
      storyCardAssetId: "apu-image-prompt",
      readerAssetId: "apu-image-prompt",
      accent: "#1656c9",
      statusLabel: "Workshop",
      imageTreatment: {
        cropRatio: "4:3",
        focalPoint: { x: 50, y: 50 },
        mode: "paper-plate",
        paperColor: "#dbe8f8",
        caption: "Original MoodBoard illustration used while APU poster rights are under review.",
        attributionId: "apu-image-prompt",
        decorativeLayers: ["torn-edge"],
      },
    },
  },
  {
    id: "apu-story-acca-accelerate",
    slug: "acca-accelerate-programme-2026-briefing",
    status: "published",
    contentType: "quick-update",
    category: "Careers",
    topicIds: ["apu-topic-opportunities-innovation"],
    headline: "ACCA briefing maps a faster route toward qualification",
    standfirst:
      "An on-campus briefing for accounting, finance, and postgraduate students explains APU's ACCA Accelerate pathway and preparatory course.",
    scanSummary:
      "ACCA representative Ng Pui Nyinn will outline the Accelerate Programme in a lunchtime session on 22 July.",
    body: [
      {
        id: "apu-11750-p1",
        type: "paragraph",
        text: "APU is holding a briefing on the ACCA Accelerate Programme, a pathway intended to help eligible students plan their progress toward the professional accounting qualification.",
      },
      {
        id: "apu-11750-p2",
        type: "paragraph",
        text: "Ng Pui Nyinn, Business Relationship Manager for ACCA Maritime Southeast Asia, is scheduled to explain the programme and APU's preparatory course.",
      },
      { id: "apu-11750-h1", type: "subheading", text: "Who the session is for" },
      {
        id: "apu-11750-p3",
        type: "paragraph",
        text: "The announcement specifically names bachelor's students in Accounting and Finance and postgraduate students. Anyone outside those groups should confirm eligibility before registering.",
      },
    ],
    keyFact: {
      text: "The briefing is scheduled for 12:30 PM to 1:45 PM on Wednesday, 22 July 2026, in Auditorium 7 on Level 3.",
      sourceIds: ["apu-source-11750"],
    },
    whatsNext: [
      "Submit the official registration form.",
      "Prepare questions about exemptions, course timing, fees, and eligibility.",
    ],
    uncertainties: ["The announcement does not state a registration deadline, fee, or seat limit."],
    publishedAt: selected.get(11750)!.publishedAt,
    updatedAt: selected.get(11750)!.modifiedAt,
    readingMinutes: 3,
    recommendationReasons: ["You follow professional-development routes linked to APU programmes."],
    sourceIds: ["apu-source-11750"],
    imageId: "apu-image-acca",
    readerReady: true,
    event: {
      date: "Wednesday, 22 July 2026",
      time: "12:30 PM–1:45 PM",
      venue: "Auditorium 7, Level 3",
      organiser: "APU and ACCA",
      speakers: ["Ms Ng Pui Nyinn, Business Relationship Manager, ACCA Maritime Southeast Asia"],
      price: null,
      eligibility: "Bachelor's in Accounting & Finance and postgraduate students",
      deadline: null,
      registrationUrl:
        "https://docs.google.com/forms/d/e/1FAIpQLSdSoLdVmAJxJrKpJKQ3LBeav9Ya2xAZLTxtjtlHd9LXRlWzhg/viewform",
    },
    originalLinks: [
      {
        label: "Register for the briefing",
        type: "registration",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSdSoLdVmAJxJrKpJKQ3LBeav9Ya2xAZLTxtjtlHd9LXRlWzhg/viewform",
      },
      {
        label: "Original APU announcement",
        type: "official",
        url: selected.get(11750)!.canonicalSourceUrl,
      },
    ],
    sourceContext: contextFor(11750),
    presentation: {
      mosaicVariant: "work",
      storyCardAssetId: "apu-image-acca",
      readerAssetId: "apu-image-acca",
      accent: "#7258a6",
      statusLabel: "Career briefing",
      imageTreatment: {
        cropRatio: "4:3",
        focalPoint: { x: 50, y: 50 },
        mode: "paper-plate",
        paperColor: "#ded3ef",
        caption:
          "Original MoodBoard career-path illustration used while APU poster rights are under review.",
        attributionId: "apu-image-acca",
        decorativeLayers: ["circle-mark"],
      },
    },
  },
  {
    id: "apu-story-national-ai-champions",
    slug: "apu-students-national-ai-competition-champions-2026",
    status: "published",
    contentType: "brief",
    category: "Achievement",
    topicIds: ["apu-topic-opportunities-innovation"],
    headline: "SentinAI team wins national engineering AI title",
    standfirst:
      "Four APU students took the Engineering Track Category B championship with a privacy-preserving fall-detection system that uses ordinary Wi-Fi signals.",
    scanSummary:
      "SentinAI turns changes in Wi-Fi signals into an affordable approach to fall detection for elderly care.",
    body: [
      {
        id: "apu-11729-p1",
        type: "paragraph",
        text: "Lavinesh Ravindran, Wong Jia Hern, Ivan Ho Jing Ming, and Chan Hao Wen were named champions in Engineering Track Category B at the National AI Competition 2026.",
      },
      {
        id: "apu-11729-p2",
        type: "paragraph",
        text: "Their project, SentinAI, is designed to detect falls through changes in everyday Wi-Fi signals. The team positions it as a privacy-preserving and lower-cost support for independent elderly living.",
      },
      { id: "apu-11729-h1", type: "subheading", text: "Why it matters" },
      {
        id: "apu-11729-p3",
        type: "paragraph",
        text: "The award recognises a project that connects AI engineering with a specific care problem. Further technical and field evidence would be needed to judge accuracy and reliability outside the competition setting.",
      },
    ],
    keyFact: {
      text: "The four-student SentinAI team won the Engineering Track, Category B, at the National AI Competition 2026.",
      sourceIds: ["apu-source-11729"],
    },
    whatsNext: [
      "Watch for technical details, validation results, or pilot deployments of SentinAI.",
    ],
    uncertainties: [
      "The announcement does not provide evaluation metrics, deployment status, competition date, or the judging criteria.",
    ],
    publishedAt: selected.get(11729)!.publishedAt,
    updatedAt: selected.get(11729)!.modifiedAt,
    readingMinutes: 3,
    recommendationReasons: ["You follow student innovation and applied AI at APU."],
    sourceIds: ["apu-source-11729"],
    imageId: "apu-image-champions",
    readerReady: true,
    originalLinks: [
      {
        label: "Read the full APU news story",
        type: "official",
        url: "https://www.apu.edu.my/news/apu-students-crowned-champions-national-ai-competition-2026",
      },
      {
        label: "Original APSpace announcement",
        type: "official",
        url: selected.get(11729)!.canonicalSourceUrl,
      },
    ],
    sourceContext: contextFor(11729),
    presentation: {
      mosaicVariant: "education",
      storyCardAssetId: "apu-image-champions",
      readerAssetId: "apu-image-champions",
      accent: "#e9b73b",
      statusLabel: "Achievement",
      imageTreatment: {
        cropRatio: "4:3",
        focalPoint: { x: 50, y: 50 },
        mode: "paper-plate",
        paperColor: "#efe2af",
        caption:
          "Original MoodBoard science illustration used while APU photography rights are under review.",
        attributionId: "apu-image-champions",
        decorativeLayers: ["underline-mark"],
      },
    },
  },
  {
    id: "apu-story-jet-partnership",
    slug: "apu-jet-engineering-smart-partnership-seed-grant",
    status: "published",
    contentType: "explainer",
    category: "Partnership",
    topicIds: ["apu-topic-opportunities-innovation"],
    headline: "APU–JET partnership backs an AI-driven SCADA project",
    standfirst:
      "A new memorandum links student industry projects and applied research with a RM7,000 seed grant for an AI-driven automation initiative.",
    scanSummary:
      "The JET Engineering Solutions agreement combines workplace exposure, applied research, and a named SCADA automation grant.",
    body: [
      {
        id: "apu-11712-p1",
        type: "paragraph",
        text: "APU and JET Engineering Solutions have signed a memorandum of understanding focused on engineering education and applied industry work.",
      },
      {
        id: "apu-11712-p2",
        type: "paragraph",
        text: "The agreement is intended to give students opportunities to contribute to industry projects, develop practical experience, and participate in applied research.",
      },
      { id: "apu-11712-h1", type: "subheading", text: "A grant tied to automation" },
      {
        id: "apu-11712-p3",
        type: "paragraph",
        text: "JET is providing a RM7,000 industry grant for an AI-driven SCADA automation project. The announcement frames the work as a route for students to develop responses to real engineering challenges.",
      },
    ],
    keyFact: {
      text: "The partnership includes a RM7,000 industry grant supporting an AI-driven SCADA automation project.",
      sourceIds: ["apu-source-11712"],
    },
    whatsNext: [
      "Look for the project scope, participating student teams, milestones, and applied-research outputs.",
    ],
    uncertainties: [
      "The announcement does not identify the project timetable, selection process, technical scope, or grant conditions.",
    ],
    publishedAt: selected.get(11712)!.publishedAt,
    updatedAt: selected.get(11712)!.modifiedAt,
    readingMinutes: 3,
    recommendationReasons: [
      "You follow university-industry projects and engineering opportunities.",
    ],
    sourceIds: ["apu-source-11712"],
    imageId: "apu-image-partnership",
    readerReady: true,
    originalLinks: [
      {
        label: "Read the full APU news story",
        type: "official",
        url: "https://www.apu.edu.my/news/apu-and-jet-engineering-solutions-forge-smart-engineering-partnership-seed-industry-grant",
      },
      {
        label: "Original APSpace announcement",
        type: "official",
        url: selected.get(11712)!.canonicalSourceUrl,
      },
    ],
    sourceContext: contextFor(11712),
    presentation: {
      mosaicVariant: "explainer",
      storyCardAssetId: "apu-image-partnership",
      readerAssetId: "apu-image-partnership",
      accent: "#eb604f",
      statusLabel: "Partnership",
      imageTreatment: {
        cropRatio: "4:3",
        focalPoint: { x: 50, y: 50 },
        mode: "paper-plate",
        paperColor: "#f1d6c8",
        caption:
          "Original MoodBoard enterprise illustration used while APU photography rights are under review.",
        attributionId: "apu-image-partnership",
        decorativeLayers: ["arrow-mark"],
      },
    },
  },
  {
    id: "apu-story-muba-hackathon",
    slug: "muba-blockchain-hackathon-2026",
    status: "published",
    contentType: "quick-update",
    category: "Competition",
    topicIds: ["apu-topic-opportunities-innovation"],
    headline: "MUBA opens an online blockchain challenge with a USD 7,000 prize pool",
    standfirst:
      "The free inter-university hackathon runs online from 26 August to 6 September, with finalists invited to pitch at APU.",
    scanSummary:
      "MUBA combines a fully online build period, a finalist pitch at APU, and prizes advertised at up to USD 7,000.",
    body: [
      {
        id: "apu-11755-p1",
        type: "paragraph",
        text: "MUBA Blockchain Hackathon 2026 is inviting student creators and problem-solvers to develop blockchain-based ideas in an inter-university competition.",
      },
      {
        id: "apu-11755-p2",
        type: "paragraph",
        text: "The build period is fully online. Finalists are expected to pitch at APU, giving selected teams a separate presentation stage after the remote hackathon.",
      },
      {
        id: "apu-11755-h1",
        type: "subheading",
        text: "Check the rules before building",
      },
      {
        id: "apu-11755-p3",
        type: "paragraph",
        text: "Registration is advertised as free, and the stated prize pool is up to USD 7,000. Participants should consult the official site for rules, eligibility, judging, and submission requirements.",
      },
    ],
    keyFact: {
      text: "The online hackathon runs from 26 August to 6 September 2026 and advertises prizes of up to USD 7,000.",
      sourceIds: ["apu-source-11755"],
    },
    whatsNext: [
      "Review the official rules and register through the MUBA site.",
      "Confirm team-size, eligibility, submission, and finalist-pitch requirements before starting.",
    ],
    uncertainties: [
      "The APSpace announcement does not state a registration deadline, team rules, eligibility details, or judging criteria.",
    ],
    publishedAt: selected.get(11755)!.publishedAt,
    updatedAt: selected.get(11755)!.modifiedAt,
    readingMinutes: 3,
    recommendationReasons: ["You follow student competitions and practical technology challenges."],
    sourceIds: ["apu-source-11755"],
    imageId: "apu-image-muba",
    readerReady: true,
    event: {
      date: "26 August–6 September 2026",
      time: null,
      venue: "Fully online; finalist pitch at APU",
      organiser: "MUBA",
      speakers: [],
      price: "Free registration",
      eligibility: null,
      deadline: null,
      registrationUrl: "https://mubahack.xyz/",
    },
    originalLinks: [
      { label: "MUBA hackathon details", type: "registration", url: "https://mubahack.xyz/" },
      {
        label: "Original APU announcement",
        type: "official",
        url: selected.get(11755)!.canonicalSourceUrl,
      },
    ],
    sourceContext: contextFor(11755),
    presentation: {
      mosaicVariant: "opportunity-support",
      storyCardAssetId: "apu-image-muba",
      readerAssetId: "apu-image-muba",
      accent: "#128f73",
      statusLabel: "Open opportunity",
      imageTreatment: {
        cropRatio: "4:3",
        focalPoint: { x: 50, y: 50 },
        mode: "paper-plate",
        paperColor: "#d5ead7",
        caption:
          "Original MoodBoard learning-systems illustration used while APU poster rights are under review.",
        attributionId: "apu-image-muba",
        decorativeLayers: ["spark-mark"],
      },
    },
  },
  {
    id: "apu-story-tedx-room-to-breathe",
    slug: "tedx-asia-pacific-u-room-to-breathe-2026",
    status: "published",
    contentType: "brief",
    category: "Culture",
    topicIds: ["apu-topic-opportunities-innovation"],
    headline: "TEDxAsia Pacific U creates a full day of room for new ideas",
    standfirst:
      "Twelve speakers, performances, and interactive sessions form a one-day independently organised TEDx programme at APU on 1 August.",
    scanSummary:
      "The licensed TEDx event runs from 9:00 AM to 5:00 PM, with tickets advertised from RM50.",
    body: [
      {
        id: "apu-11741-p1",
        type: "paragraph",
        text: "TEDxAsia Pacific U 2026 will bring together 12 international speakers, innovators, entrepreneurs, and changemakers under the theme Room to Breathe.",
      },
      {
        id: "apu-11741-p2",
        type: "paragraph",
        text: "The programme is advertised as a mix of talks, performances, interactive sessions, networking, and a certificate of attendance. It is a licensed, independently organised TEDx event rather than a conference produced directly by TED.",
      },
      { id: "apu-11741-h1", type: "subheading", text: "Plan for a full day" },
      {
        id: "apu-11741-p3",
        type: "paragraph",
        text: "The event is scheduled for eight hours in Auditorium 6. Tickets begin at RM50, and the announcement says seats are limited.",
      },
    ],
    keyFact: {
      text: "TEDxAsia Pacific U is scheduled for 9:00 AM to 5:00 PM on Saturday, 1 August 2026, at Auditorium 6 on Level 3.",
      sourceIds: ["apu-source-11741"],
    },
    whatsNext: [
      "Check the registration form for current ticket tiers and availability.",
      "Review the final speaker schedule when the organiser publishes it.",
    ],
    uncertainties: [
      "The announcement does not provide the full running order, complete ticket tiers, or a registration deadline.",
    ],
    publishedAt: selected.get(11741)!.publishedAt,
    updatedAt: selected.get(11741)!.modifiedAt,
    readingMinutes: 3,
    recommendationReasons: [
      "You follow campus culture, public ideas, and interdisciplinary events.",
    ],
    sourceIds: ["apu-source-11741"],
    imageId: "apu-image-tedx",
    readerReady: true,
    event: {
      date: "Saturday, 1 August 2026",
      time: "9:00 AM–5:00 PM",
      venue: "Auditorium 6, Level 3, Asia Pacific University",
      organiser: "TEDxAsia Pacific U",
      speakers: ["12 speakers; full line-up listed by the organiser"],
      price: "Tickets from RM50",
      eligibility: null,
      deadline: null,
      registrationUrl: "https://forms.gle/owrkyeodo3btsXmW7",
    },
    originalLinks: [
      {
        label: "Register for TEDxAsia Pacific U",
        type: "registration",
        url: "https://forms.gle/owrkyeodo3btsXmW7",
      },
      {
        label: "Original APU announcement",
        type: "official",
        url: selected.get(11741)!.canonicalSourceUrl,
      },
    ],
    sourceContext: contextFor(11741),
    presentation: {
      mosaicVariant: "culture-support",
      storyCardAssetId: "apu-image-tedx",
      readerAssetId: "apu-image-tedx",
      accent: "#eb604f",
      statusLabel: "Campus culture",
      imageTreatment: {
        cropRatio: "4:3",
        focalPoint: { x: 50, y: 50 },
        mode: "paper-plate",
        paperColor: "#f7d2c9",
        caption:
          "Original MoodBoard culture illustration used while APU poster rights are under review.",
        attributionId: "apu-image-tedx",
        decorativeLayers: ["tape-mark"],
      },
    },
  },
]);

const topic = topicSchema.parse({
  id: "apu-topic-opportunities-innovation",
  slug: "apu-opportunities-innovation",
  title: "APU Opportunities & Innovation",
  framingHeadline: "From workshops and competitions to recognition and industry partnerships",
  description:
    "Six verified APU announcements connect practical learning, professional pathways, student achievement, industry collaboration, competition, and campus culture.",
  category: "Campus",
  storyIds: stories.map((story) => story.id),
  featuredStoryIds: stories.slice(0, 4).map((story) => story.id),
  keyContext: {
    label: "How to read this edition",
    points: [
      "Events and registrations can change after an announcement is published, so confirm availability at the official link.",
      "Achievement and partnership posts describe announced outcomes; technical performance and project delivery need separate evidence.",
    ],
    sourceIds: sources.map((source) => source.id),
  },
  recommendationReason: "Curated from verified APU announcements",
  heroImageId: "apu-image-topic-cover",
});

const edition = referenceEditionSchema.parse({
  id: "apu-edition-022",
  editionNumber: 22,
  section: "Campus",
  date: "2026-07-16",
  updatedAt: "2026-07-16T16:00:00Z",
  featuredTopicId: topic.id,
  title: topic.title,
  framingHeadline: topic.framingHeadline,
  primaryStoryIds: stories.slice(0, 4).map((story) => story.id),
  supportingStoryIds: stories.slice(4).map((story) => story.id),
  interlude: {
    type: "key-context",
    label: "Key context",
    points: [
      {
        statement: "Registration details are time-sensitive.",
        context:
          "Check the organiser's link before making travel, payment, or scheduling decisions.",
        sourceId: "apu-source-11759",
      },
      {
        statement: "Announcements are starting points, not independent evaluations.",
        context:
          "Awards, grants, and project claims are presented as reported by APU; performance evidence may follow later.",
        sourceId: "apu-source-11729",
      },
    ],
  },
  colophon: {
    heading: "End of campus edition 022",
    storyCount: 6,
    updateLabel: "Verified 16 July 2026",
    refreshNote: "This finite edition changes only after source and rights review.",
  },
});

const imageBlueprints = [
  {
    id: "apu-image-topic-cover",
    topicId: "apu-topic-opportunities-innovation",
    sourceId: 11712,
    sourceFile: "assets/source/university-v2-2/apu-jet-partnership.png",
    creator: "Asia Pacific University (APU)",
    alt: "Four representatives in business attire at an APU and JET Engineering Solutions memorandum signing, with the two central representatives shaking hands and holding document folders",
    caption: "The APU and JET Engineering Solutions memorandum signing.",
    width: 905,
    height: 547,
    derivativeFit: "cover",
  },
  {
    id: "apu-image-prompt",
    storyId: "apu-story-prompt-to-pipeline",
    sourceId: 11759,
    sourceFile: "assets/source/university-v2-2/prompt-to-pipeline.jpg",
    creator: "Asia Pacific Analytics Club (APAC) and Asia Pacific University (APU)",
    alt: "Blue-and-white Prompt to Pipeline workshop poster with the date, time, Auditorium 2 location, registration QR code, and speaker Christine Tee holding a microphone",
    caption: "The official Prompt to Pipeline workshop poster.",
    width: 905,
    height: 547,
  },
  {
    id: "apu-image-acca",
    storyId: "apu-story-acca-accelerate",
    sourceId: 11750,
    sourceFile: "assets/source/university-v2-2/acca-accelerate.jpg",
    creator: "Asia Pacific University (APU) and ACCA",
    alt: "Blue ACCA Accelerate Programme poster with the 22 July date, lunchtime schedule, Auditorium 7 location, registration QR code, and a portrait of speaker Ng Pui Nyinn",
    caption: "The official ACCA Accelerate Programme 2026 briefing poster.",
    width: 905,
    height: 547,
  },
  {
    id: "apu-image-champions",
    storyId: "apu-story-national-ai-champions",
    sourceId: 11729,
    sourceFile: "assets/source/university-v2-2/national-ai-champions.jpg",
    creator: "Asia Pacific University (APU)",
    alt: "Blue congratulatory graphic showing four APU student champions holding medals and awards beside National AI Competition 2026 Engineering Category B signage",
    caption: "APU's four National AI Competition 2026 Engineering Category B champions.",
    width: 905,
    height: 548,
  },
  {
    id: "apu-image-partnership",
    storyId: "apu-story-jet-partnership",
    sourceId: 11712,
    sourceFile: "assets/source/university-v2-2/apu-jet-partnership.png",
    creator: "Asia Pacific University (APU)",
    alt: "Four representatives in business attire at an APU and JET Engineering Solutions memorandum signing, with the two central representatives shaking hands and holding document folders",
    caption: "Representatives mark the APU and JET Engineering Solutions memorandum signing.",
    width: 905,
    height: 547,
  },
  {
    id: "apu-image-muba",
    storyId: "apu-story-muba-hackathon",
    sourceId: 11755,
    sourceFile: "assets/source/university-v2-2/muba-hackathon.png",
    creator: "MUBA and Asia Pacific University (APU)",
    alt: "Green MUBA Blockchain Hackathon poster listing an online event from 26 August to 6 September, a finalist pitch at APU, a prize pool up to USD 7,000, and a registration QR code",
    caption: "The official MUBA Blockchain Hackathon 2026 poster.",
    width: 905,
    height: 547,
  },
  {
    id: "apu-image-tedx",
    storyId: "apu-story-tedx-room-to-breathe",
    sourceId: 11741,
    sourceFile: "assets/source/university-v2-2/tedx-room-to-breathe.png",
    creator: "TEDxAsia Pacific U",
    alt: "Black-and-red TEDxAsia Pacific U Room to Breathe poster with portraits of 12 speakers, event details for 1 August 2026, and a registration QR code",
    caption: "The official TEDxAsia Pacific U Room to Breathe event poster.",
    width: 905,
    height: 547,
  },
] as const;

const images = referenceImageSchema.array().parse(
  imageBlueprints.map((image) => {
    const source = selected.get(image.sourceId)!;
    const derivativeFit = "derivativeFit" in image ? image.derivativeFit : "contain";
    return {
      id: image.id,
      roles: "storyId" in image ? ["story-card", "reader-hero"] : ["topic-cover"],
      ...("storyId" in image ? { storyId: image.storyId } : { topicId: image.topicId }),
      sourceFile: image.sourceFile,
      sourcePageUrl: source.canonicalSourceUrl,
      creator: image.creator,
      sourceType: "publisher-provided-media",
      derivativeFit,
      ownership:
        "Public APSpace announcement media approved by the repository owner for this university Campus edition",
      license: "Publisher media used with repository-owner authorization",
      licenseUrl: source.canonicalSourceUrl,
      attribution: `Source: ${image.creator} via APSpace`,
      retrievedAt: "2026-07-16",
      modifications: [
        "stored locally",
        derivativeFit === "cover"
          ? "attention-cropped for the tall topic cover"
          : "resized without content cropping",
        "converted to AVIF and WebP",
      ],
      crop:
        derivativeFit === "cover"
          ? "attention crop from the full signing photograph"
          : "full source image retained inside responsive 4:3 derivatives",
      focalPoint: { x: 50, y: 50 },
      alt: image.alt,
      caption: image.caption,
      width: image.width,
      height: image.height,
      derivatives: {
        webp640: `/assets/editorial/${image.id}-640.webp`,
        webp1280: `/assets/editorial/${image.id}-1280.webp`,
        avif640: `/assets/editorial/${image.id}-640.avif`,
        avif1280: `/assets/editorial/${image.id}-1280.avif`,
      },
    };
  }),
);

await mkdir(FOLIO_ROOT, { recursive: true });
await Promise.all([
  writeJson(path.join(FOLIO_ROOT, "edition.json"), edition),
  writeJson(path.join(FOLIO_ROOT, "stories.json"), stories),
  writeJson(path.join(FOLIO_ROOT, "topics.json"), [topic]),
  writeJson(path.join(FOLIO_ROOT, "sources.json"), sources),
  writeJson(path.join(FOLIO_ROOT, "images.json"), images),
]);

const [baseStories, baseTopics, baseSources, baseEditions] = await Promise.all([
  readJson(path.join(BASE_ROOT, "stories.json")) as Promise<unknown[]>,
  readJson(path.join(BASE_ROOT, "topics.json")) as Promise<unknown[]>,
  readJson(path.join(BASE_ROOT, "sources.json")) as Promise<unknown[]>,
  readJson(path.join(BASE_ROOT, "editions.json")) as Promise<unknown[]>,
]);
const snapshotEdition = editionSchema.parse({
  id: "edition-2026-07-16-university-v2-2-022",
  editionNumber: 22,
  section: "Campus",
  date: "2026-07-16",
  featuredTopicId: topic.id,
  supportingStoryIds: stories.map((story) => story.id),
  storyCount: 6,
  updatedAt: edition.updatedAt,
  colophon: edition.colophon.refreshNote,
});
await Promise.all([
  writeJson(
    path.join(SNAPSHOT_ROOT, "stories.json"),
    storySchema.array().parse([...baseStories, ...stories]),
  ),
  writeJson(
    path.join(SNAPSHOT_ROOT, "topics.json"),
    topicSchema.array().parse([...baseTopics, topic]),
  ),
  writeJson(
    path.join(SNAPSHOT_ROOT, "sources.json"),
    newsSourceSchema.array().parse([...baseSources, ...sources]),
  ),
  writeJson(
    path.join(SNAPSHOT_ROOT, "editions.json"),
    editionSchema.array().parse([...baseEditions, snapshotEdition]),
  ),
  cp(path.join(BASE_ROOT, "corrections.json"), path.join(SNAPSHOT_ROOT, "corrections.json")),
  cp(path.join(BASE_ROOT, "research-log.md"), path.join(SNAPSHOT_ROOT, "research-log.md")),
  writeJson(path.join(SNAPSHOT_ROOT, "snapshot-manifest.json"), {
    snapshotId: SNAPSHOT_ID,
    baseSnapshotId: "2026-07-16-v2-1",
    productionEditionId: snapshotEdition.id,
    folioPackage: `content/snapshots/${SNAPSHOT_ID}/folio`,
    createdAt: ACCESSED_AT,
    immutable: true,
    campusRoute: "/campus",
    imageApproval:
      "Six selected APSpace originals approved by the repository owner for Campus use.",
  }),
]);

console.log(
  `Built Edition 022 in ${path.relative(ROOT, SNAPSHOT_ROOT)} with ${stories.length} curated stories.`,
);
