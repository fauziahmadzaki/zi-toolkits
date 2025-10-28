import clsx from "clsx";
import { Input } from "./Input";
import type { InputProps } from "./Input";

type InputGroupProps = {
  id?: string;
  label: string;
  afterElement?: React.ReactNode;
} & InputProps;
export const InputGroup = ({
  disabled,
  id,
  label,
  error,
  onChange,
  placeholder,
  value,
  afterElement,
}: InputGroupProps) => {
  return (
    <div className="space-y-1 w-full">
      <label
        htmlFor={id}
        className={clsx([
          "font-semibold block ",
          error ? "text-red-500" : "text-gray-800",
        ])}
      >
        {label}
      </label>
      <div className="flex gap-2 items-center">
        <Input
          disabled={disabled}
          value={value}
          onChange={onChange}
          id={id}
          error={error}
          placeholder={placeholder}
        />
        {afterElement}
      </div>
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  );
};
