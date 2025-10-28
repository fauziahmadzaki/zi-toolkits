"use client";
import { CardBody } from "@/components/Card";
import { Input } from "@/components/Input";
import { Select } from "@/components/Select";
import { CopyButton } from "@/components/CopyButton";
import { useHash } from "@/logics/useHashGenerator";
import { Button } from "@/components/Button";
import { InputGroup } from "@/components/InputGroup";

const HashGenerator = () => {
  const { input, handleHash, setType, hash, setInput, type, hashType } =
    useHash();

  return (
    <CardBody className="max-w-lg space-y-2 shadow-md mx-auto">
      <div>
        <h1 className="text-xl font-bold">Hash Generator</h1>
        <p className="text-justify">
          {" "}
          Hasilkan nilai hash dari teks atau kata sandi menggunakan algoritma
          populer seperti MD5, SHA1, dan SHA256 — langsung dari browser kamu.
        </p>
      </div>
      <InputGroup
        label="Masukkan Text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Some text..."
      />
      <label htmlFor="" className="font-semibold">
        Pilih Algoritma
      </label>
      <Select
        values={hashType}
        defaultVal={type}
        onChange={(e) => {
          setType(e);
        }}
      />
      <Button
        onClick={() => {
          handleHash(input);
        }}
      >
        Generate
      </Button>

      {hash && (
        <>
          <p>Hasil</p>
          <div className="flex gap-2">
            <Input value={hash} disabled />
            <CopyButton text={hash} />
          </div>
        </>
      )}
    </CardBody>
  );
};

export default HashGenerator;
