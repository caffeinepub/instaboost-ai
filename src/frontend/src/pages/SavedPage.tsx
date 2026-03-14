import { ArrowLeft, Bookmark, Copy, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { SavedResult } from "../backend.d";
import { useActor } from "../hooks/useActor";

interface Props {
  onBack: () => void;
}

export function SavedPage({ onBack }: Props) {
  const { actor } = useActor();
  const [saved, setSaved] = useState<SavedResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!actor) return;
    actor
      .getSavedResults()
      .then((results) => {
        setSaved(
          [...results].sort(
            (a, b) => Number(b.timestamp) - Number(a.timestamp),
          ),
        );
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [actor]);

  const handleDelete = async (id: bigint) => {
    if (!actor) return;
    await actor.deleteSavedResult(id);
    setSaved((prev) => prev.filter((r) => r.id !== id));
    toast.success("Removed from saved");
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex items-center gap-3 px-5 pt-12 pb-5">
        <button
          type="button"
          data-ocid="saved.back_button"
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <h2 className="font-bold text-lg">Saved Results</h2>
          <p className="text-xs text-white/40">{saved.length} items saved</p>
        </div>
      </div>

      <div className="flex-1 px-4 pb-8" data-ocid="saved.list">
        {loading && (
          <div
            data-ocid="saved.loading_state"
            className="text-center py-16 text-white/30"
          >
            Loading saved items...
          </div>
        )}
        {!loading && saved.length === 0 && (
          <div className="text-center py-16 text-white/30 flex flex-col items-center gap-3">
            <Bookmark size={40} className="opacity-30" />
            <p className="text-sm">Nothing saved yet.</p>
            <p className="text-xs">
              Tap Save on any generated result to keep it here.
            </p>
          </div>
        )}
        {!loading &&
          saved.map((item, i) => (
            <div
              key={String(item.id)}
              data-ocid={`saved.item.${i + 1}`}
              className="bg-white/[0.05] border border-white/[0.08] rounded-2xl p-4 mb-3"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-purple-400 uppercase tracking-wide">
                  {item.toolName}
                </span>
                <button
                  type="button"
                  data-ocid={`saved.delete_button.${i + 1}`}
                  onClick={() => handleDelete(item.id)}
                  className="text-white/30 hover:text-red-400 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                {item.content}
              </p>
              <button
                type="button"
                onClick={() => handleCopy(item.content)}
                className="mt-3 flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors"
              >
                <Copy size={12} /> Copy
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
