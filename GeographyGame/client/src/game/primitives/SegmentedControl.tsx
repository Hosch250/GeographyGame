import type { ReactNode } from "react";

export type SegmentOption<T extends string> = { value: T; label: string; icon?: ReactNode };

type Props<T extends string> = {
  options: SegmentOption<T>[];
  value: T;
  onChange(value: T): void;
  title?: string;
};

export function SegmentedControl<T extends string>({ options, value, onChange, title }: Props<T>) {
  return (
    <div className="seg" role="group" title={title} aria-label={title}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={option.value === value ? "on" : ""}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.icon}
          {option.label}
        </button>
      ))}
    </div>
  );
}
