import type { Topic } from "../schema";
import type { ReferenceEdition, ReferenceStory } from "../reference-schema";
import {
  V23_SCHEMA_VERSION,
  editorialIntentSchema,
  folioCompositionSchema,
  storyBlocksSchema,
  storyPresentationSchema,
  topicThemeSchema,
  type ContentKind,
  type EditorialIntent,
  type EditorialOverrides,
  type FolioComposition,
  type ImageSignal,
  type LayoutVariant,
  type StoryBlock,
  type StoryPresentationV23,
  type TopicTheme,
} from "./presentation-schema";

const atmosphereTokenKey = {
  "institutional-optimism": "institutionalOptimism",
  "experimental-futures": "experimentalFutures",
  "documentary-serious": "documentarySerious",
  "community-energy": "communityEnergy",
  "reflective-cultural": "reflectiveCultural",
  "practical-direction": "practicalDirection",
  "credible-achievement": "credibleAchievement",
} as const;

export const variantSurfaceToken: Record<LayoutVariant, string> = {
  "image-led-clipping": "storyPresentation.imageLedClipping.surface",
  "text-led-coverline": "storyPresentation.textLedCoverline.surface",
  "documentary-note": "storyPresentation.documentaryNote.surface",
  "blueprint-plate": "storyPresentation.blueprintPlate.surface",
  "deadline-board": "storyPresentation.deadlineBoard.surface",
  "achievement-record": "storyPresentation.achievementRecord.surface",
  "partnership-document": "storyPresentation.partnershipDocument.surface",
  "profile-portrait": "storyPresentation.profilePortrait.surface",
  "timeline-strip": "storyPresentation.timelineStrip.surface",
  "culture-poster": "storyPresentation.culturePoster.surface",
};

const variantMotif = {
  "image-led-clipping": "notebook",
  "text-led-coverline": "document",
  "documentary-note": "archive",
  "blueprint-plate": "diagram",
  "deadline-board": "route-map",
  "achievement-record": "archive",
  "partnership-document": "document",
  "profile-portrait": "notebook",
  "timeline-strip": "grid",
  "culture-poster": "poster",
} as const;

const variantImageWeight = {
  "image-led-clipping": "image-led",
  "text-led-coverline": "text-led",
  "documentary-note": "balanced",
  "blueprint-plate": "balanced",
  "deadline-board": "text-led",
  "achievement-record": "balanced",
  "partnership-document": "text-led",
  "profile-portrait": "image-led",
  "timeline-strip": "text-led",
  "culture-poster": "image-led",
} as const;

function storyText(story: ReferenceStory) {
  return [
    story.headline,
    story.standfirst,
    story.scanSummary,
    ...story.body.map((block) => block.text),
  ]
    .join(" ")
    .toLowerCase();
}

function inferContentKind(story: ReferenceStory): ContentKind {
  const text = storyText(story);
  if (/partnership|alliance|collaboration|memorandum|agreement|pathways?/.test(text))
    return "partnership";
  if (
    /lifelong mission|appointed|professor|lecturer receives|student council|academic leader/.test(
      text,
    )
  )
    return "profile";
  if (/tedx|culture|cultural|heritage|orchestra|dance|festival|campus life|community/.test(text))
    return "culture";
  if (
    /acca|qualification|credential|certificate|career|language skills|professional pathway/.test(
      text,
    )
  )
    return "career-guidance";
  if (/hackathon|competition|challenge|contest|case competition|ctf\b/.test(text))
    return "competition";
  if (/champion|won\b|wins?\b|gold|medal|award|recognition|honour|triumph|podium/.test(text))
    return "achievement";
  if (/research|breakthrough|study|evidence|robotics innovation|academic/.test(text))
    return "research";
  if (story.status === "developing" || story.contentType === "developing-story")
    return "developing-news";
  if (story.event)
    return /workshop|session|briefing|webinar|open to/.test(text) ? "opportunity" : "event";
  return story.contentType === "explainer" || story.contentType === "comparison"
    ? "explainer"
    : "opportunity";
}

export function inferEditorialIntent(story: ReferenceStory): EditorialIntent {
  const text = storyText(story);
  const contentKind = inferContentKind(story);
  const isSensitive = Boolean(story.sensitiveContent?.hasWarning);
  const restrained =
    isSensitive || /health|death|violence|crisis|disaster|war\b|medical/.test(text);
  const manuallyReviewed = story.sourceContext?.verificationStatus === "fact-checked";
  const actionKind = ["opportunity", "event", "career-guidance", "competition"].includes(
    contentKind,
  );
  const evidenceMode =
    contentKind === "research"
      ? "research"
      : contentKind === "achievement" || contentKind === "partnership"
        ? "official-record"
        : contentKind === "explainer"
          ? "analysis"
          : "announcement";
  return editorialIntentSchema.parse({
    contentKind,
    evidenceMode,
    tone: {
      seriousness: restrained ? 0.95 : contentKind === "culture" ? 0.46 : 0.68,
      urgency: story.event?.deadline ? 0.78 : story.status === "developing" ? 0.9 : 0.28,
      optimism: ["achievement", "opportunity", "culture", "competition"].includes(contentKind)
        ? 0.82
        : 0.58,
      humanWarmth: ["achievement", "profile", "culture"].includes(contentKind) ? 0.8 : 0.52,
      formality: ["partnership", "research", "career-guidance"].includes(contentKind) ? 0.84 : 0.6,
      complexity: ["research", "explainer", "partnership"].includes(contentKind) ? 0.76 : 0.48,
      uncertainty: story.uncertainties.length > 1 ? 0.68 : 0.45,
      playfulness: contentKind === "culture" ? 0.68 : contentKind === "competition" ? 0.55 : 0.18,
    },
    practicalNeeds: {
      hasDeadline: Boolean(story.event?.deadline) || /deadline|closing date/.test(text),
      hasRegistration: Boolean(story.event?.registrationUrl),
      hasLocation: Boolean(story.event?.venue),
      hasEligibility: Boolean(story.event?.eligibility),
      hasNamedPeople: Boolean(story.event?.speakers.length),
      hasQuantitativeEvidence: /\b\d+[\d,.%]*\b/.test(text),
      hasTimeline: Boolean(story.event?.date) || /timeline|next intake|programme runs/.test(text),
      hasPrizeOrAward: /prize|award|medal|champion|winner|gold|podium/.test(text),
    },
    sensitivity: isSensitive ? "high" : restrained ? "restrained" : "normal",
    readerPurpose: actionKind
      ? "act"
      : contentKind === "achievement" || contentKind === "culture"
        ? "remember"
        : contentKind === "partnership" || contentKind === "developing-news"
          ? "verify"
          : "understand",
    confidence: manuallyReviewed ? 0.92 : story.sourceContext ? 0.78 : 0.65,
    manuallyReviewed,
  });
}

export function adaptStoryBlocks(
  story: ReferenceStory,
  intent = inferEditorialIntent(story),
): StoryBlock[] {
  const blocks: StoryBlock[] = [];
  let paragraphs: string[] = [];
  let sequence = 0;
  const flushNarrative = () => {
    if (!paragraphs.length) return;
    blocks.push({ type: "narrative", id: `${story.id}-narrative-${sequence++}`, paragraphs });
    paragraphs = [];
  };
  for (const block of story.body) {
    if (block.type === "paragraph") paragraphs.push(block.text);
    else {
      flushNarrative();
      blocks.push({ type: "heading", id: block.id, text: block.text });
    }
  }
  flushNarrative();
  if (story.pullQuote) {
    blocks.splice(Math.min(1, blocks.length), 0, {
      type: "quote",
      id: `${story.id}-quote`,
      text: story.pullQuote.text,
      attribution: story.pullQuote.attribution,
      sourceId: story.pullQuote.sourceId,
    });
  }
  if (story.keyFact) {
    blocks.push({
      type: "key-fact",
      id: `${story.id}-key-fact`,
      text: story.keyFact.text,
      sourceIds: story.keyFact.sourceIds,
    });
  }
  if (story.event) {
    blocks.push({
      type: "event-details",
      id: `${story.id}-event`,
      date: story.event.date,
      time: story.event.time,
      venue: story.event.venue,
      organiser: story.event.organiser,
      speakers: story.event.speakers,
      price: story.event.price,
    });
    if (story.event.eligibility)
      blocks.push({
        type: "eligibility",
        id: `${story.id}-eligibility`,
        text: story.event.eligibility,
      });
    if (story.event.registrationUrl)
      blocks.push({
        type: "registration",
        id: `${story.id}-registration`,
        url: story.event.registrationUrl,
        deadline: story.event.deadline,
      });
  }
  if (intent.contentKind === "achievement") {
    blocks.push({
      type: "achievement",
      id: `${story.id}-achievement`,
      heading: "Achievement record",
      items: [story.keyFact?.text ?? story.scanSummary],
    });
  }
  if (intent.contentKind === "partnership") {
    blocks.push({
      type: "partnership-scope",
      id: `${story.id}-partnership`,
      heading: "Partnership scope",
      items: [story.scanSummary, ...story.whatsNext.slice(0, 1)],
    });
  }
  if (intent.contentKind === "career-guidance") {
    blocks.push({
      type: "qualification-pathway",
      id: `${story.id}-pathway`,
      heading: "Qualification pathway",
      items: [story.scanSummary, ...story.whatsNext],
    });
  }
  if (story.event?.speakers.length) {
    blocks.push({
      type: "people",
      id: `${story.id}-people`,
      heading: "People",
      items: story.event.speakers,
    });
  }
  blocks.push({
    type: "next-step",
    id: `${story.id}-next`,
    heading: "What to watch next",
    items: story.whatsNext,
  });
  blocks.push({
    type: "uncertainty",
    id: `${story.id}-uncertainty`,
    heading: "Key uncertainties",
    items: story.uncertainties,
  });
  blocks.push({ type: "source-record", id: `${story.id}-sources`, sourceIds: story.sourceIds });
  return storyBlocksSchema.parse(blocks);
}

function inferAtmosphere(topic: Topic): TopicTheme["atmosphere"] {
  const text = `${topic.slug} ${topic.title}`.toLowerCase();
  if (/career|credential|business|accounting/.test(text)) return "practical-direction";
  if (/culture|sport|community/.test(text)) return "reflective-cultural";
  if (/competition|challenge|sustainability/.test(text)) return "community-energy";
  if (/recognition/.test(text)) return "credible-achievement";
  if (/ai|digital|engineering/.test(text)) return "experimental-futures";
  if (/research|cybersecurity/.test(text)) return "documentary-serious";
  return "institutional-optimism";
}

export function resolveTopicTheme(
  topic: Topic,
  override?: EditorialOverrides["topicThemes"][string],
): TopicTheme {
  const atmosphere = override?.atmosphere ?? inferAtmosphere(topic);
  const tokenKey = atmosphereTokenKey[atmosphere];
  return topicThemeSchema.parse({
    schemaVersion: V23_SCHEMA_VERSION,
    themeId: `v23-${topic.slug}`,
    topicId: topic.id,
    atmosphere,
    canvasToken: `topicTheme.${tokenKey}.canvas`,
    primaryAccentToken: `topicTheme.${tokenKey}.primary`,
    secondaryAccentToken: `topicTheme.${tokenKey}.secondary`,
    motifFamily:
      atmosphere === "practical-direction"
        ? "route-map"
        : atmosphere === "reflective-cultural"
          ? "poster"
          : "grid",
    decorativeDensity:
      atmosphere === "reflective-cultural" || atmosphere === "community-energy"
        ? "expressive"
        : "controlled",
    rhythm:
      atmosphere === "documentary-serious"
        ? "calm"
        : atmosphere === "community-energy"
          ? "energetic"
          : "balanced",
    sensitivity: atmosphere === "documentary-serious" ? "restrained" : "normal",
    confidence: 0.82,
    manuallyReviewed: false,
    ...override,
  });
}

function presentationForKind(kind: ContentKind): {
  variant: LayoutVariant;
  contextualBlock: StoryPresentationV23["contextualBlock"];
} {
  switch (kind) {
    case "competition":
      return { variant: "deadline-board", contextualBlock: "deadline-radar" };
    case "achievement":
      return { variant: "achievement-record", contextualBlock: "achievement-record" };
    case "partnership":
      return { variant: "partnership-document", contextualBlock: "partnership-scope" };
    case "career-guidance":
      return { variant: "blueprint-plate", contextualBlock: "qualification-pathway" };
    case "culture":
      return { variant: "culture-poster", contextualBlock: "event-details" };
    case "profile":
      return { variant: "profile-portrait", contextualBlock: "people-record" };
    case "research":
      return { variant: "blueprint-plate", contextualBlock: "evidence-summary" };
    case "explainer":
      return { variant: "timeline-strip", contextualBlock: "comparison" };
    case "developing-news":
      return { variant: "documentary-note", contextualBlock: "uncertainties" };
    case "event":
      return { variant: "image-led-clipping", contextualBlock: "event-details" };
    case "opportunity":
      return { variant: "text-led-coverline", contextualBlock: "event-details" };
  }
}

function treatmentForVariant(
  variant: LayoutVariant,
  sensitivity: EditorialIntent["sensitivity"],
): StoryPresentationV23["imageTreatment"] {
  if (sensitivity !== "normal") return "monochrome";
  if (variant === "blueprint-plate") return "diagrammatic";
  if (variant === "text-led-coverline" || variant === "timeline-strip") return "text-first";
  if (variant === "culture-poster" || variant === "image-led-clipping") return "full-bleed";
  if (
    variant === "partnership-document" ||
    variant === "achievement-record" ||
    variant === "documentary-note"
  )
    return "documentary";
  return "paper-plate";
}

export function resolveStoryPresentation(
  story: ReferenceStory,
  theme: TopicTheme,
  signal?: ImageSignal,
  override?: EditorialOverrides["stories"][string],
): StoryPresentationV23 {
  const inferredIntent = inferEditorialIntent(story);
  const editorialIntent = editorialIntentSchema.parse({
    ...inferredIntent,
    contentKind: override?.contentKind ?? inferredIntent.contentKind,
    evidenceMode: override?.evidenceMode ?? inferredIntent.evidenceMode,
    sensitivity: override?.sensitivity ?? inferredIntent.sensitivity,
    confidence: override?.confidence ?? inferredIntent.confidence,
    manuallyReviewed: override?.manuallyReviewed ?? inferredIntent.manuallyReviewed,
  });
  const defaults = presentationForKind(editorialIntent.contentKind);
  const variant = override?.layoutVariant ?? defaults.variant;
  const themeTokenKey = atmosphereTokenKey[theme.atmosphere];
  const useSecondary =
    signal?.temperature === "warm" &&
    ["achievement", "culture", "competition"].includes(editorialIntent.contentKind);
  const reviewReasons = [
    ...(editorialIntent.sensitivity === "high"
      ? ["Sensitive content requires explicit editorial approval."]
      : []),
    ...(editorialIntent.confidence < 0.7 ? ["Low-confidence classification requires review."] : []),
    ...(signal?.lowResolution ? ["Image is below the preferred production resolution."] : []),
    ...(editorialIntent.contentKind === "achievement" && !editorialIntent.manuallyReviewed
      ? ["Celebratory claim has not been manually reviewed."]
      : []),
  ];
  const reviewRequired = reviewReasons.length > 0;
  const base = {
    schemaVersion: V23_SCHEMA_VERSION,
    storyId: story.id,
    editorialIntent,
    layoutVariant: variant,
    imageTreatment: treatmentForVariant(variant, editorialIntent.sensitivity),
    contextualBlock: defaults.contextualBlock,
    accentToken: `topicTheme.${themeTokenKey}.${useSecondary ? "secondary" : "primary"}`,
    surfaceToken: variantSurfaceToken[variant],
    focalPoint: story.presentation.imageTreatment.focalPoint,
    storyCardAssetId: story.presentation.storyCardAssetId,
    readerHeroAssetId: story.presentation.readerAssetId ?? story.presentation.storyCardAssetId,
    imageSignalId: signal?.imageId,
    confidence: editorialIntent.confidence,
    manuallyReviewed: editorialIntent.manuallyReviewed,
    reviewRequired,
    reviewReasons,
  } satisfies StoryPresentationV23;
  return storyPresentationSchema.parse({
    ...base,
    ...override,
    editorialIntent,
    layoutVariant: override?.layoutVariant ?? base.layoutVariant,
    contextualBlock: override?.contextualBlock ?? base.contextualBlock,
    surfaceToken:
      override?.surfaceToken ?? variantSurfaceToken[override?.layoutVariant ?? base.layoutVariant],
    reviewRequired: override?.reviewRequired ?? reviewRequired,
    reviewReasons: override?.reviewReasons ?? reviewReasons,
  });
}

const alternateVariant: Partial<Record<LayoutVariant, LayoutVariant[]>> = {
  "achievement-record": ["documentary-note", "timeline-strip", "profile-portrait"],
  "deadline-board": ["image-led-clipping", "text-led-coverline"],
  "partnership-document": ["documentary-note", "timeline-strip"],
  "culture-poster": ["image-led-clipping", "text-led-coverline"],
  "blueprint-plate": ["timeline-strip", "image-led-clipping"],
  "text-led-coverline": ["image-led-clipping", "documentary-note"],
};

export function rebalanceEditionPresentations(
  edition: ReferenceEdition,
  presentationByStoryId: Map<string, StoryPresentationV23>,
  overriddenStoryIds: ReadonlySet<string>,
) {
  const ids = [...edition.primaryStoryIds, ...edition.supportingStoryIds];
  for (let pass = 0; pass < 3; pass += 1) {
    for (let index = 1; index < ids.length; index += 1) {
      const previousId = ids[index - 1];
      const currentId = ids[index];
      if (!previousId || !currentId) continue;
      const previous = presentationByStoryId.get(previousId);
      const current = presentationByStoryId.get(currentId);
      if (!previous || !current || previous.layoutVariant !== current.layoutVariant) continue;
      const target =
        overriddenStoryIds.has(current.storyId) && !overriddenStoryIds.has(previous.storyId)
          ? previous
          : current;
      if (overriddenStoryIds.has(target.storyId)) continue;
      const choices = alternateVariant[target.layoutVariant] ?? ["text-led-coverline"];
      const neighborVariants = new Set(
        [ids[index - 2], ids[index + 1]]
          .filter((id): id is string => Boolean(id))
          .map((id) => presentationByStoryId.get(id)?.layoutVariant),
      );
      const variant =
        choices.find((candidate) => !neighborVariants.has(candidate)) ??
        choices[0] ??
        "text-led-coverline";
      presentationByStoryId.set(
        target.storyId,
        storyPresentationSchema.parse({
          ...target,
          layoutVariant: variant,
          surfaceToken: variantSurfaceToken[variant],
          imageTreatment: treatmentForVariant(variant, target.editorialIntent.sensitivity),
        }),
      );
    }
  }
}

export function composeFolio(
  edition: ReferenceEdition,
  presentationByStoryId: ReadonlyMap<string, StoryPresentationV23>,
): FolioComposition {
  const ids = [...edition.primaryStoryIds, ...edition.supportingStoryIds];
  let dominantUsed = false;
  const slots = ids.map((storyId, index) => {
    const presentation = presentationByStoryId.get(storyId);
    if (!presentation) throw new Error(`Missing V2.3 presentation for ${storyId}`);
    const saturationCandidate =
      presentation.layoutVariant === "culture-poster" ||
      presentation.layoutVariant === "deadline-board";
    const dominantSaturation = saturationCandidate && !dominantUsed;
    if (dominantSaturation) dominantUsed = true;
    return {
      storyId,
      variant: presentation.layoutVariant,
      weight:
        index < edition.primaryStoryIds.length ? ("primary" as const) : ("supporting" as const),
      imageWeight: variantImageWeight[presentation.layoutVariant],
      motifFamily: variantMotif[presentation.layoutVariant],
      dominantSaturation,
    };
  });
  const diagnostics: string[] = [];
  for (let index = 1; index < slots.length; index += 1) {
    const previous = slots[index - 1];
    const current = slots[index];
    if (previous && current && previous.variant === current.variant)
      diagnostics.push(`Adjacent duplicate variant at positions ${index} and ${index + 1}.`);
  }
  if (slots.filter((slot) => slot.dominantSaturation).length > 1)
    diagnostics.push("More than one dominant high-saturation field was selected.");
  return folioCompositionSchema.parse({
    schemaVersion: V23_SCHEMA_VERSION,
    editionId: edition.id,
    topicId: edition.featuredTopicId,
    slots,
    diagnostics,
    reviewRequired: slots.some((slot) => presentationByStoryId.get(slot.storyId)?.reviewRequired),
  });
}
