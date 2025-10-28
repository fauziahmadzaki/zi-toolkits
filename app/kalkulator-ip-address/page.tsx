"use client";
import { useState } from "react";
import { CardBody } from "@/components/Card";
import { InputGroup } from "@/components/InputGroup";
import { IPv4 } from "ipaddr.js";
import { Select } from "@/components/Select";
import { Button } from "@/components/Button";
import { useIpCalculator } from "@/logics/useIpCalc";
import { List } from "@/components/List";

const KalkulatorIpPage = () => {
  const { ip, setIp, error, prefix, setPrefix, handleCalculate, result } =
    useIpCalculator();

  return (
    <CardBody className="max-w-lg shadow-md mx-auto">
      <h1 className="text-xl font-bold">Kalkulator IP Address </h1>
      <p className="text-justify">
        Kalkulator IP Address digunakan untuk menghitung subnet mask, network
        address, dan rentang IP secara otomatis. Sangat berguna untuk admin
        jaringan atau yang sedang belajar jaringan.
      </p>
      <div className="max-w-lg space-y-4 mt-5">
        <InputGroup
          label="Address"
          id="test"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          error={error}
          placeholder="192.168.1.10"
        />
        <label htmlFor="">Prefix</label>
        <Select
          values={Array.from({ length: 32 }, (_, i) => (i + 1).toString())}
          defaultVal={prefix.toString()}
          onChange={(e) => setPrefix(parseInt(e))}
        ></Select>

        <Button onClick={() => handleCalculate()}>Calculate</Button>
      </div>

      {result && (
        <div className="max-w-lg">
          <h4 className="text-lg font-semibold">Hasil</h4>
          <List label="Address" content={result.address} />
          <List label="Network" content={result.network} />
          <List label="Broadcast" content={result.broadcast} />
          <List label="Prefix" content={`${result.netmask}/${result.prefix}`} />
          <List label="Total Host" content={result.totalHosts} />
          <List label="Usable Host" content={result.usableHosts} />
          <List label="Range" content={result.range} />
        </div>
      )}
    </CardBody>
  );
};

export default KalkulatorIpPage;
