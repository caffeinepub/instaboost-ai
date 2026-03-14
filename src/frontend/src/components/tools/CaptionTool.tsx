import { useState } from "react";
import { getCaptions } from "../../data/content";
import { ALL_NICHES } from "../../data/content";
import type { ToolProps } from "../../pages/ToolPage";
import { ContentContextField, GenerateButton, SelectField } from "./shared";

const POST_TYPES = ["Product", "Lifestyle", "Reel", "Quote", "Story"];
const MOODS = [
  "Luxury",
  "Emotional",
  "Funny",
  "Aesthetic",
  "Minimal",
  "Professional",
];

export function CaptionTool({ onResults, loading, setLoading }: ToolProps) {
  const [postType, setPostType] = useState(POST_TYPES[0]);
  const [mood, setMood] = useState(MOODS[0]);
  const [niche, setNiche] = useState(ALL_NICHES[0]);
  const [contentContext, setContentContext] = useState("");

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      onResults(getCaptions(postType, mood, niche, contentContext));
      setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-3">
      <ContentContextField
        value={contentContext}
        onChange={setContentContext}
      />
      <SelectField
        label="Post Type"
        value={postType}
        onChange={setPostType}
        options={POST_TYPES}
      />
      <SelectField
        label="Mood"
        value={mood}
        onChange={setMood}
        options={MOODS}
      />
      <SelectField
        label="Niche"
        value={niche}
        onChange={setNiche}
        options={ALL_NICHES}
      />
      <GenerateButton onClick={generate} loading={loading} />
    </div>
  );
}
