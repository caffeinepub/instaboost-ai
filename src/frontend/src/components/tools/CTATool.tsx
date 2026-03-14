import { useState } from "react";
import { ALL_NICHES, getCTAs } from "../../data/content";
import type { ToolProps } from "../../pages/ToolPage";
import { ContentContextField, GenerateButton, SelectField } from "./shared";

const CONTENT_TYPES = ["Post", "Reel", "Story"];

export function CTATool({ onResults, loading, setLoading }: ToolProps) {
  const [niche, setNiche] = useState(ALL_NICHES[0]);
  const [contentType, setContentType] = useState(CONTENT_TYPES[0]);
  const [contentContext, setContentContext] = useState("");

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      onResults(getCTAs(niche, contentType, contentContext));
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
        label="Niche"
        value={niche}
        onChange={setNiche}
        options={ALL_NICHES}
      />
      <SelectField
        label="Content Type"
        value={contentType}
        onChange={setContentType}
        options={CONTENT_TYPES}
      />
      <GenerateButton onClick={generate} loading={loading} />
    </div>
  );
}
