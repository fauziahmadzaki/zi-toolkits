import { useState } from "react";

type IPAddr = {
  address: string;
  network: string;
  broadcast: string;
  netmask: string;
  prefix: number;
  range: string;
  totalHosts: number;
  usableHosts: number;
  mask: number;
  binary: string;
  biner: string;
};

export const useIpCalculator = () => {
  const [ip, setIp] = useState("");
  const [prefix, setPrefix] = useState(24);
  const [result, setResult] = useState<IPAddr | null>(null);
  const [error, setError] = useState("");
  const handleCalculate = () => {
    try {
      if (!validateIP(ip) || !(prefix > 0) || !(prefix < 32)) {
        throw new Error("Format IP tidak valid");
      }
      setError("");
      const ipPart = ip.split(".").map((v) => parseInt(v));
      const binary = ipPart
        .map((v) => v.toString(2).padStart(8, "0"))
        .join(".");
      const ipNum =
        (ipPart[0] << 24) | (ipPart[1] << 16) | (ipPart[2] << 8) | ipPart[3];
      const mask = (0xffffffff << (32 - prefix)) >>> 0;
      const netmask = numToIp(mask);
      const biner = netmask
        .split(".")
        .map((v) => parseInt(v).toString(2).padStart(8, "0"))
        .join(".");
      const network = ipNum & mask;
      const broadcast = network | (~mask >>> 0);
      const usableHosts = prefix >= 31 ? 0 : Math.pow(2, 32 - prefix) - 2;
      const totalHosts = usableHosts + 2;
      setResult({
        address: ip,
        network: numToIp(network),
        broadcast: numToIp(broadcast),
        netmask,
        prefix,
        range: numToIp(network + 1) + " - " + numToIp(broadcast - 1),
        usableHosts,
        totalHosts,
        mask: ipNum,
        binary,
        biner,
      });
    } catch (error) {
      setError((error as Error).message);
    }
  };

  const numToIp = (num: number) =>
    [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join(
      "."
    );

  const validateIP = (value: string) =>
    /^(\d{1,3}\.){3}\d{1,3}$/.test(value) &&
    value.split(".").every((v) => parseInt(v) >= 0 && parseInt(v) <= 255);

  return { error, result, handleCalculate, setIp, setPrefix, prefix, ip };
};
