import { useState } from "react";
import { getDMReplies } from "../../data/content";
import type { ToolProps } from "../../pages/ToolPage";
import { ContentContextField, GenerateButton, SelectField } from "./shared";

const DM_TYPES = ["Inquiry", "Price", "Collaboration"];

export function DMReplyTool({ onResults, loading, setLoading }: ToolProps) {
  const [dmType, setDmType] = useState(DM_TYPES[0]);
  const [contentContext, setContentContext] = useState("");

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      onResults(getDMReplies(dmType, contentContext));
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
        label="DM Type"
        value={dmType}
        onChange={setDmType}
        options={DM_TYPES}
      />
      <GenerateButton onClick={generate} loading={loading} />
    </div>
  );
}
