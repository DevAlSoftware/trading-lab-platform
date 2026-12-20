import { useId } from "react";
import { Button } from "./Button";
import { LockIcon } from "./LockIcon";

export function ChoiceGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string; locked?: boolean }[];
  value: T;
  onChange: (value: T) => void;
}) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} className="flex flex-col gap-2">
      <span id={id} className="text-sm text-bruma">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Button
              key={option.value}
              variant={selected ? "primary" : "secondary"}
              aria-pressed={selected}
              disabled={option.locked}
              className={`gap-2 px-4 py-2 text-sm ${selected ? "" : "bg-noche"}`}
              onClick={() => onChange(option.value)}
            >
              {option.locked && <LockIcon />}
              {option.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
