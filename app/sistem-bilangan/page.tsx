"use client";
import { Button } from "@/components/Button";
import { CardBody } from "@/components/Card";
import { NumberCard } from "@/components/NumberCard";
import { useNumberSystem } from "@/logics/useNumberSystem";

const SistemBilangan = () => {
  const { value, error, handleChange, resetAll } = useNumberSystem();
  return (
    <CardBody className="space-y-5">
      <div>
        <h1 className="text-xl font-bold">Konversi Sistem Bilangan</h1>
        <p className="block md:w-1/2 text-justify">
          {" "}
          Ubah angka antar sistem bilangan seperti biner, desimal, oktal, dan
          heksadesimal dengan mudah. Cocok untuk pelajar atau programmer yang
          sering bekerja dengan logika digital.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <NumberCard
          type="desimal"
          error={error["desimal"]}
          onChange={(e) => handleChange("desimal", e.target.value)}
          value={value["desimal"]}
          placeholder="Contoh: 120"
        />
        <NumberCard
          type="octal"
          onChange={(e) => handleChange("octal", e.target.value)}
          value={value["octal"]}
          error={error["octal"]}
          placeholder="Contoh: 7"
        />
        <NumberCard
          type="biner"
          onChange={(e) =>
            handleChange("biner", e.target.value.split(" ").join(""))
          }
          value={value["biner"]}
          error={error["biner"]}
          placeholder="Contoh: 1110 0011"
        />
        <NumberCard
          type="hexa"
          onChange={(e) => handleChange("hexa", e.target.value)}
          value={value["hexa"]}
          error={error["hexa"]}
          placeholder="Contoh: AF12"
        />
        <Button onClick={resetAll} className="w-fit block">
          Reset
        </Button>
      </div>
    </CardBody>
  );
};

export default SistemBilangan;
