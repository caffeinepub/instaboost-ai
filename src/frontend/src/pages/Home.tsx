import {
  AtSign,
  BookOpen,
  Bookmark,
  Clapperboard,
  Clock,
  Hash,
  Lightbulb,
  Mail,
  Megaphone,
  MessageCircle,
  TrendingUp,
  Type,
  UserCircle,
} from "lucide-react";
import type { Screen, ToolId } from "../App";

interface Tool {
  id: ToolId;
  name: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
}

const tools: Tool[] = [
  {
    id: "caption",
    name: "Caption Generator",
    description: "AI captions that convert",
    icon: Type,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: "hashtag",
    name: "Hashtag Generator",
    description: "25–30 targeted hashtags",
    icon: Hash,
    gradient: "from-pink-500 to-orange-400",
  },
  {
    id: "reel-hook",
    name: "Reel Hook Generator",
    description: "Stop-scroll first lines",
    icon: Clapperboard,
    gradient: "from-orange-400 to-yellow-400",
  },
  {
    id: "content-idea",
    name: "Content Idea Generator",
    description: "Fresh ideas for your niche",
    icon: Lightbulb,
    gradient: "from-yellow-400 to-green-400",
  },
  {
    id: "bio",
    name: "Bio Generator",
    description: "Instagram bios that attract",
    icon: UserCircle,
    gradient: "from-green-400 to-teal-400",
  },
  {
    id: "viral-reel",
    name: "Viral Reel Ideas",
    description: "10 high-potential reel ideas",
    icon: TrendingUp,
    gradient: "from-teal-400 to-cyan-400",
  },
  {
    id: "username",
    name: "Username Generator",
    description: "Unique username suggestions",
    icon: AtSign,
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    id: "timing",
    name: "Post Timing",
    description: "Best times to post by country",
    icon: Clock,
    gradient: "from-blue-500 to-violet-500",
  },
  {
    id: "comments",
    name: "Engagement Comments",
    description: "Comments that spark replies",
    icon: MessageCircle,
    gradient: "from-violet-500 to-purple-500",
  },
  {
    id: "story",
    name: "Story Ideas",
    description: "Creative story concepts",
    icon: BookOpen,
    gradient: "from-purple-500 to-pink-400",
  },
  {
    id: "dm-reply",
    name: "DM Reply Generator",
    description: "Professional DM responses",
    icon: Mail,
    gradient: "from-pink-400 to-rose-500",
  },
  {
    id: "cta",
    name: "CTA Generator",
    description: "Calls-to-action that work",
    icon: Megaphone,
    gradient: "from-rose-500 to-orange-500",
  },
];

interface Props {
  onNavigate: (s: Screen) => void;
}

export function Home({ onNavigate }: Props) {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="px-5 pt-12 pb-6">
        <div className="flex items-center justify-between mb-1">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                InstaBoost AI
              </span>
            </h1>
            <p className="text-sm text-white/50 mt-0.5">
              AI Tools for Instagram Growth
            </p>
          </div>
          <button
            type="button"
            data-ocid="home.saved_button"
            onClick={() => onNavigate({ type: "saved" })}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 transition-colors px-3 py-2 rounded-full text-xs font-medium"
          >
            <Bookmark size={13} />
            Saved
          </button>
        </div>
      </div>

      <div className="px-4 pb-8 flex-1">
        <div className="grid grid-cols-2 gap-3">
          {tools.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                type="button"
                data-ocid={`home.tool_card.${i + 1}`}
                onClick={() => onNavigate({ type: "tool", id: tool.id })}
                className="bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.08] rounded-2xl p-4 text-left transition-all active:scale-[0.97]"
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center mb-3 shadow-lg`}
                >
                  <Icon size={18} className="text-white" />
                </div>
                <p className="text-sm font-semibold leading-tight text-white/90">
                  {tool.name}
                </p>
                <p className="text-xs text-white/40 mt-1 leading-snug">
                  {tool.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
