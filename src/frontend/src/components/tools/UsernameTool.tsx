import { useState } from "react";
import { generateUsernames } from "../../data/content";
import type { ToolProps } from "../../pages/ToolPage";
import { GenerateButton, InputField, SelectField } from "./shared";

const NICHES = [
  "Fashion",
  "Jewelry",
  "Travel",
  "Food",
  "Beauty",
  "Fitness",
  "Business",
];

export function UsernameTool({ onResults, loading, setLoading }: ToolProps) {
  const [brandName, setBrandName] = useState("");
  const [niche, setNiche] = useState(NICHES[0]);

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      onResults(generateUsernames(brandName || "mybrand", niche));
      setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-3">
      <InputField
        label="Brand Name"
        value={brandName}
        onChange={setBrandName}
        placeholder="e.g. Luna"
      />
      <SelectField
        label="Niche"
        value={niche}
        onChange={setNiche}
        options={NICHES}
      />
      <GenerateButton onClick={generate} loading={loading} />
    </div>
  );
}
