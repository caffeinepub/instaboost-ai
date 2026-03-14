import { useState } from "react";
import { ALL_NICHES, getBios } from "../../data/content";
import type { ToolProps } from "../../pages/ToolPage";
import {
  ContentContextField,
  GenerateButton,
  InputField,
  SelectField,
} from "./shared";

const TONES = ["Professional", "Aesthetic", "Minimal", "Fun"];

export function BioTool({ onResults, loading, setLoading }: ToolProps) {
  const [brandName, setBrandName] = useState("");
  const [niche, setNiche] = useState(ALL_NICHES[0]);
  const [tone, setTone] = useState(TONES[0]);
  const [contentContext, setContentContext] = useState("");

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      onResults(
        getBios(brandName || "Your Brand", niche, tone, contentContext),
      );
      setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-3">
      <ContentContextField
        value={contentContext}
        onChange={setContentContext}
      />
      <InputField
        label="Brand Name"
        value={brandName}
        onChange={setBrandName}
        placeholder="e.g. Luna Jewelry"
      />
      <SelectField
        label="Niche"
        value={niche}
        onChange={setNiche}
        options={ALL_NICHES}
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
