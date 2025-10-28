"use client";
import { Button } from "@/components/Button";
import { CardBody } from "@/components/Card";
import { InputGroup } from "@/components/InputGroup";
import { CopyButton } from "@/components/CopyButton";
import { useNamingGenerator } from "@/logics/useNamingGenerator";

const NamingCaseConverter = () => {
  const { result, setInput, input, handleGenerate } = useNamingGenerator();

  return (
    <CardBody className="max-w-lg mx-auto">
      <h1 className="text-xl font-bold">Case Statement Generator</h1>
      <p className="text-justify">
        Membuatkan gaya penulisan teks secara instan — misalnya untuk{" "}
        <em>camelCase</em> ke <em>snake_case</em>, <em>PascalCase</em>,{" "}
        <em>kebab-case</em>, dan lainnya. Sangat membantu untuk developer agar
        penamaan variabel tetap konsisten.
      </p>
      <div className="max-w-lg mt-5">
        <InputGroup
          placeholder="your text"
          label="Base Text"
          onChange={(e) => {
            setInput(e.target.value);
          }}
          value={input}
        />
        <Button className="mt-5" onClick={() => handleGenerate()}>
          Generate
        </Button>
      </div>
      {result.camelCase && (
        <div className="mt-5">
          <h1 className="text-lg font-bold">Hasil</h1>
          <div className="grid grid-cols-1  gap-5">
            <InputGroup
              placeholder="your text"
              label="Camel Case"
              value={result.camelCase}
              disabled
              afterElement={<CopyButton text={result.camelCase} />}
            />
            <InputGroup
              placeholder="your text"
              label="Pascal Case"
              value={result.pascalCase}
              disabled
              afterElement={<CopyButton text={result.pascalCase} />}
            />
            <InputGroup
              placeholder="your text"
              label="Kebab Case"
              value={result.kebabCase}
              disabled
              afterElement={<CopyButton text={result.kebabCase} />}
            />
            <InputGroup
              placeholder="your text"
              label="Snake Case"
              value={result.snakeCase}
              disabled
              afterElement={<CopyButton text={result.snakeCase} />}
            />
            <InputGroup
              placeholder="your text"
              label="Upper Snake Case"
              value={result.upperSnakeCase}
              disabled
              afterElement={<CopyButton text={result.upperSnakeCase} />}
            />
          </div>
        </div>
      )}
    </CardBody>
  );
};

export default NamingCaseConverter;
