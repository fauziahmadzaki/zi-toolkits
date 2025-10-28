import clsx from "clsx";
import { CardBody } from "./Card";
import { CopyButton } from "./CopyButton";
import { Input } from "./Input";

type Props = {
  type: "biner" | "octal" | "desimal" | "hexa";
  error?: string;
  value: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export const NumberCard = ({
  value,
  onChange,
  type,
  error,
  placeholder,
}: Props) => {
  return (
    <CardBody className="shadow-md border border-black">
      <label htmlFor="" className="text-lg font-semibold capitalize">
        {type}
      </label>
      <p>Masukkan nilai {type}</p>
      <div className="flex gap-2">
        <Input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          error={error}
        />
        <CopyButton text={value} />
      </div>
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </CardBody>
  );
};
