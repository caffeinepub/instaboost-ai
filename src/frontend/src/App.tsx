import { useCallback, useState } from "react";
import { Toaster } from "./components/ui/sonner";
import { Home } from "./pages/Home";
import { SavedPage } from "./pages/SavedPage";
import { ToolPage } from "./pages/ToolPage";

export type ToolId =
  | "caption"
  | "hashtag"
  | "reel-hook"
  | "content-idea"
  | "bio"
  | "viral-reel"
  | "username"
  | "timing"
  | "comments"
  | "story"
  | "dm-reply"
  | "cta";

export type Screen =
  | { type: "home" }
  | { type: "tool"; id: ToolId }
  | { type: "saved" };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ type: "home" });

  const navigate = useCallback((s: Screen) => setScreen(s), []);

  return (
    <div className="min-h-screen bg-[#080808] text-white flex justify-center">
      <div className="w-full max-w-[430px] min-h-screen flex flex-col relative">
        {screen.type === "home" && <Home onNavigate={navigate} />}
        {screen.type === "tool" && (
          <ToolPage
            toolId={screen.id}
            onBack={() => navigate({ type: "home" })}
          />
        )}
        {screen.type === "saved" && (
          <SavedPage onBack={() => navigate({ type: "home" })} />
        )}
        <Toaster position="bottom-center" />
      </div>
    </div>
  );
}
