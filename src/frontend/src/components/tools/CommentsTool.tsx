import { useState } from "react";
import { ALL_NICHES, getEngagementComments } from "../../data/content";
import type { ToolProps } from "../../pages/ToolPage";
import { ContentContextField, GenerateButton, SelectField } from "./shared";

export function CommentsTool({ onResults, loading, setLoading }: ToolProps) {
  const [niche, setNiche] = useState(ALL_NICHES[0]);
  const [contentContext, setContentContext] = useState("");

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      onResults(getEngagementComments(niche, contentContext));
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
      <GenerateButton onClick={generate} loading={loading} />
    </div>
  );
}
