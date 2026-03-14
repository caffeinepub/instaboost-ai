import { ArrowLeft, Bookmark, Check, Copy, Share2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { ToolId } from "../App";
import { BioTool } from "../components/tools/BioTool";
import { CTATool } from "../components/tools/CTATool";
import { CaptionTool } from "../components/tools/CaptionTool";
import { CommentsTool } from "../components/tools/CommentsTool";
import { ContentIdeaTool } from "../components/tools/ContentIdeaTool";
import { DMReplyTool } from "../components/tools/DMReplyTool";
import { HashtagTool } from "../components/tools/HashtagTool";
import { ReelHookTool } from "../components/tools/ReelHookTool";
import { StoryTool } from "../components/tools/StoryTool";
import { TimingTool } from "../components/tools/TimingTool";
import { UsernameTool } from "../components/tools/UsernameTool";
import { ViralReelTool } from "../components/tools/ViralReelTool";
import { useActor } from "../hooks/useActor";

const toolMeta: Record<ToolId, { name: string; description: string }> = {
  caption: {
    name: "Caption Generator",
    description: "Generate 3 AI-powered captions for your post",
  },
  hashtag: {
    name: "Hashtag Generator",
    description: "Get 25–30 targeted hashtags in 3 categories",
  },
  "reel-hook": {
    name: "Reel Hook Generator",
    description: "Create scroll-stopping opening lines",
  },
  "content-idea": {
    name: "Content Idea Generator",
    description: "Get fresh content ideas for your niche",
  },
  bio: {
    name: "Bio Generator",
    description: "Write Instagram bios that attract followers",
  },
  "viral-reel": {
    name: "Viral Reel Ideas",
    description: "Discover 10 high-potential reel concepts",
  },
  username: {
    name: "Username Generator",
    description: "Generate 10 unique username suggestions",
  },
  timing: {
    name: "Post Timing",
    description: "Discover the best times to post by country",
  },
  comments: {
    name: "Engagement Comments",
    description: "Generate comments that spark real conversations",
  },
  story: {
    name: "Story Ideas",
    description: "Get creative Instagram story concepts",
  },
  "dm-reply": {
    name: "DM Reply Generator",
    description: "Write professional replies for customer DMs",
  },
  cta: {
    name: "CTA Generator",
    description: "Generate strong calls-to-action for your content",
  },
};

export interface ToolProps {
  onResults: (results: string[] | object) => void;
  loading: boolean;
  setLoading: (v: boolean) => void;
}

interface Props {
  toolId: ToolId;
  onBack: () => void;
}

type HashtagResult = {
  trending: string[];
  lowCompetition: string[];
  viral: string[];
};

export function ToolPage({ toolId, onBack }: Props) {
  const { actor } = useActor();
  const [results, setResults] = useState<string[] | null>(null);
  const [hashtagResults, setHashtagResults] = useState<HashtagResult | null>(
    null,
  );
  const [timingResults, setTimingResults] = useState<Array<
    [string, string]
  > | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const meta = toolMeta[toolId];

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
    toast.success("Copied to clipboard!");
  };

  const handleSave = async (text: string) => {
    if (!actor) {
      toast.error("Please wait...");
      return;
    }
    try {
      await actor.saveResult(meta.name, text);
      toast.success("Saved!");
    } catch {
      toast.error("Failed to save");
    }
  };

  const handleShare = async (text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ text });
      } catch {
        navigator.clipboard.writeText(text);
        toast.success("Copied to clipboard!");
      }
    } else {
      navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard!");
    }
  };

  const handleResults = (res: string[] | object) => {
    if (toolId === "hashtag") {
      setHashtagResults(res as HashtagResult);
      setResults(null);
      setTimingResults(null);
    } else if (toolId === "timing") {
      setTimingResults(res as Array<[string, string]>);
      setResults(null);
      setHashtagResults(null);
    } else {
      setResults(res as string[]);
      setHashtagResults(null);
      setTimingResults(null);
    }
  };

  const toolProps: ToolProps = {
    onResults: handleResults,
    loading,
    setLoading,
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex items-center gap-3 px-5 pt-12 pb-5">
        <button
          type="button"
          data-ocid="tool.back_button"
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0"
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <h2 className="font-bold text-base leading-tight">{meta.name}</h2>
          <p className="text-xs text-white/40">{meta.description}</p>
        </div>
      </div>

      <div className="flex-1 px-4 pb-10">
        {toolId === "caption" && <CaptionTool {...toolProps} />}
        {toolId === "hashtag" && <HashtagTool {...toolProps} />}
        {toolId === "reel-hook" && <ReelHookTool {...toolProps} />}
        {toolId === "content-idea" && <ContentIdeaTool {...toolProps} />}
        {toolId === "bio" && <BioTool {...toolProps} />}
        {toolId === "viral-reel" && <ViralReelTool {...toolProps} />}
        {toolId === "username" && <UsernameTool {...toolProps} />}
        {toolId === "timing" && <TimingTool {...toolProps} />}
        {toolId === "comments" && <CommentsTool {...toolProps} />}
        {toolId === "story" && <StoryTool {...toolProps} />}
        {toolId === "dm-reply" && <DMReplyTool {...toolProps} />}
        {toolId === "cta" && <CTATool {...toolProps} />}

        {loading && (
          <div
            data-ocid="tool.loading_state"
            className="mt-6 flex flex-col items-center gap-3 py-8"
          >
            <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
            <p className="text-sm text-white/40">Generating...</p>
          </div>
        )}

        {!loading && results && results.length > 0 && (
          <div className="mt-6 space-y-3">
            <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wide">
              Generated Results
            </h3>
            {results.map((item, i) => (
              <div
                key={`result-${item.slice(0, 20)}-${i}`}
                data-ocid={`tool.result.item.${i + 1}`}
                className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4"
              >
                <p className="text-sm text-white/85 leading-relaxed">{item}</p>
                <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/[0.06]">
                  <button
                    type="button"
                    data-ocid="tool.copy_button"
                    onClick={() => handleCopy(item, i)}
                    className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors"
                  >
                    {copiedIdx === i ? (
                      <Check size={12} className="text-green-400" />
                    ) : (
                      <Copy size={12} />
                    )}
                    {copiedIdx === i ? "Copied" : "Copy"}
                  </button>
                  <button
                    type="button"
                    data-ocid="tool.save_button"
                    onClick={() => handleSave(item)}
                    className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors"
                  >
                    <Bookmark size={12} /> Save
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare(item)}
                    className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors ml-auto"
                  >
                    <Share2 size={12} /> Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && hashtagResults && (
          <div className="mt-6 space-y-4">
            {(["trending", "viral", "lowCompetition"] as const).map((cat) => (
              <div key={cat}>
                <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-2">
                  {cat === "lowCompetition"
                    ? "Low Competition"
                    : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </h3>
                <div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4">
                  <p className="text-sm text-white/85 leading-relaxed">
                    {hashtagResults[cat].join(" ")}
                  </p>
                  <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/[0.06]">
                    <button
                      type="button"
                      data-ocid="tool.copy_button"
                      onClick={() =>
                        handleCopy(
                          hashtagResults[cat].join(" "),
                          cat === "trending" ? 0 : cat === "viral" ? 1 : 2,
                        )
                      }
                      className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors"
                    >
                      <Copy size={12} /> Copy
                    </button>
                    <button
                      type="button"
                      data-ocid="tool.save_button"
                      onClick={() => handleSave(hashtagResults[cat].join(" "))}
                      className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors"
                    >
                      <Bookmark size={12} /> Save
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && timingResults && (
          <div className="mt-6">
            <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-3">
              Best Posting Times
            </h3>
            <div className="bg-white/[0.05] border border-white/[0.08] rounded-2xl overflow-hidden">
              {timingResults.map(([day, time], i) => (
                <div
                  key={day}
                  className={`flex justify-between items-center px-4 py-3 ${
                    i !== timingResults.length - 1
                      ? "border-b border-white/[0.06]"
                      : ""
                  } ${
                    day === "Best Overall" || day === "Peak Engagement"
                      ? "bg-gradient-to-r from-purple-500/10 to-pink-500/10"
                      : ""
                  }`}
                >
                  <span className="text-sm font-medium text-white/80">
                    {day}
                  </span>
                  <span className="text-xs text-white/50">{time}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              data-ocid="tool.copy_button"
              onClick={() =>
                handleCopy(
                  timingResults.map(([d, t]) => `${d}: ${t}`).join("\n"),
                  99,
                )
              }
              className="mt-3 flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              <Copy size={12} /> Copy all times
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
