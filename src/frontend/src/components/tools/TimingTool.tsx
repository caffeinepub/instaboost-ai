import { useState } from "react";
import { getPostTimings } from "../../data/content";
import type { ToolProps } from "../../pages/ToolPage";
import { GenerateButton, SelectField } from "./shared";

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "India",
  "Australia",
  "Canada",
  "Germany",
  "Brazil",
  "UAE",
  "South Africa",
  "Philippines",
];

export function TimingTool({ onResults, loading, setLoading }: ToolProps) {
  const [country, setCountry] = useState(COUNTRIES[0]);

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      onResults(getPostTimings(country));
      setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-3">
      <SelectField
        label="Target Audience Country"
        value={country}
        onChange={setCountry}
        options={COUNTRIES}
      />
      <GenerateButton onClick={generate} loading={loading} />
    </div>
  );
}
