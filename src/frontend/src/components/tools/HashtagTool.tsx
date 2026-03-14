import { useState } from "react";
import { ALL_NICHES, getHashtags } from "../../data/content";
import type { ToolProps } from "../../pages/ToolPage";
import {
  ContentContextField,
  GenerateButton,
  InputField,
  SelectField,
} from "./shared";

const POST_TYPES = ["Product", "Lifestyle", "Reel", "Quote", "Story"];

export function HashtagTool({ onResults, loading, setLoading }: ToolProps) {
  const [niche, setNiche] = useState(ALL_NICHES[0]);
  const [postType, setPostType] = useState(POST_TYPES[0]);
  const [location, setLocation] = useState("United States");
  const [contentContext, setContentContext] = useState("");

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      onResults(getHashtags(niche, postType, location, contentContext));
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
        label="Post Type"
        value={postType}
        onChange={setPostType}
        options={POST_TYPES}
      />
      <InputField
        label="Target Audience Location"
        value={location}
        onChange={setLocation}
        placeholder="e.g. United States"
      />
      <GenerateButton onClick={generate} loading={loading} />
    </div>
  );
}
