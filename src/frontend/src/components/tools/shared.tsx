import { Sparkles } from "lucide-react";

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}

export function SelectField({
  label,
  value,
  onChange,
  options,
}: SelectFieldProps) {
  const id = `select-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium text-white/50 mb-1.5"
      >
        {label}
      </label>
      <select
        id={id}
        data-ocid="tool.input.select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white/90 appearance-none focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.08] transition-colors"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' opacity='0.4'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
        }}
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-[#1a1a1a] text-white">
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

export function InputField({
  label,
  value,
  onChange,
  placeholder,
}: InputFieldProps) {
  const id = `input-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium text-white/50 mb-1.5"
      >
        {label}
      </label>
      <input
        id={id}
        data-ocid="tool.input.select"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white/90 placeholder:text-white/20 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.08] transition-colors"
      />
    </div>
  );
}

interface GenerateButtonProps {
  onClick: () => void;
  loading: boolean;
}

export function GenerateButton({ onClick, loading }: GenerateButtonProps) {
  return (
    <button
      type="button"
      data-ocid="tool.generate_button"
      onClick={onClick}
      disabled={loading}
      className="w-full mt-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm disabled:opacity-60 active:scale-[0.98] transition-all shadow-lg shadow-purple-500/20"
    >
      <Sparkles size={15} />
      {loading ? "Generating..." : "Generate"}
    </button>
  );
}

interface ContentContextFieldProps {
  value: string;
  onChange: (v: string) => void;
}

export function ContentContextField({
  value,
  onChange,
}: ContentContextFieldProps) {
  return (
    <div>
      <label
        htmlFor="context-textarea"
        className="block text-xs font-semibold text-white/70 mb-1.5 tracking-wide uppercase"
      >
        What is your post about?
      </label>
      <textarea
        id="context-textarea"
        data-ocid="tool.context.textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Example: A gold bracelet product photoshoot for my jewelry brand"
        rows={3}
        className="w-full bg-white/[0.06] border border-purple-500/30 rounded-xl px-4 py-3 text-sm text-white/90 placeholder:text-white/20 focus:outline-none focus:border-purple-500/60 focus:bg-white/[0.08] transition-colors resize-none"
      />
    </div>
  );
}
