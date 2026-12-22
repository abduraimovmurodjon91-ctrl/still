// form-field.tsx
import { Input } from "./input";

type FormFieldProps = { label: string; id: string; error?: string } & React.ComponentProps<"input">;

export function FormField({ label, id, error, ...inputProps }: FormFieldProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-white">
        {label}
      </label>
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={error ? "border-blunder" : undefined}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-blunder">
          {error}
        </p>
      )}
    </div>
  );
}