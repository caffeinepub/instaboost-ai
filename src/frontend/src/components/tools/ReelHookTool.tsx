import { useState } from "react";
import { getReelHooks } from "../../data/content";
import type { ToolProps } from "../../pages/ToolPage";
import { ContentContextField, GenerateButton, SelectField } from "./shared";

const REEL_TYPES = ["Product", "Story", "Tutorial", "Trend"];
const TONES = ["Curiosity", "Emotional", "Luxury", "Funny", "Shock"];

export function ReelHookTool({ onResults, loading, setLoading }: ToolProps) {
  const [reelType, setReelType] = useState(REEL_TYPES[0]);
  const [tone, setTone] = useState(TONES[0]);
  const [contentContext, setContentContext] = useState("");

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      onResults(getReelHooks(reelType, tone, contentContext));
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
        label="Reel Type"
        value={reelType}
        onChange={setReelType}
        options={REEL_TYPES}
      />
      <SelectField
        label="Tone"
        value={tone}
        onChange={setTone}
        options={TONES}
      />
      <GenerateButton onClick={generate} loading={loading} />
    </div>
  );
}
