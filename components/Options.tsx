import type { CSSProperties } from "react";

type Props = {
  options: readonly string[];
  selected: readonly string[];
  onChange: (selected: string[]) => void;
  multiple?: boolean;
  style?: CSSProperties;
};

export default function Options({ options, selected, onChange, multiple, style }: Props) {
  const pick = (option: string) => {
    if (!multiple) return onChange([option]);
    onChange(selected.includes(option) ? selected.filter((o) => o !== option) : [...selected, option]);
  };

  return (
    <div className="optrow" style={style}>
      {options.map((option) => {
        const on = selected.includes(option);
        return (
          <button key={option} type="button" className={on ? "opt on" : "opt"} aria-pressed={on} onClick={() => pick(option)}>
            {option}
          </button>
        );
      })}
    </div>
  );
}
