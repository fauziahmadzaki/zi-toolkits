"use client";
import React, { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { CardBody } from "@/components/Card";
import Link from "next/link";
import { InputGroup } from "@/components/InputGroup";
import clsx from "clsx";

const QrCodeGenerator = () => {
  const [link, setLink] = useState("");
  const svgRef = useRef<SVGSVGElement | null>(null);

  const handleDownload = () => {
    if (!svgRef.current) return;

    const svg = svgRef.current;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    const svgSize = 256;
    canvas.width = svgSize;
    canvas.height = svgSize;

    img.onload = () => {
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = "qrcode.png";
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgData);
  };

  return (
    <CardBody className="max-w-lg space-y-5 mx-auto">
      <div>
        <h1 className="text-xl font-bold">QR Code Generator</h1>
        <p className=" text-justify">
          Buat QR Code dari teks atau tautan apa pun secara instan dan unduh
          hasilnya dalam format gambar. Praktis untuk kebutuhan promosi atau
          berbagi link cepat.
        </p>
      </div>

      <InputGroup
        label="Masukkan Link Anda"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        placeholder={"your link or text here..."}
      />
      {link && (
        <div className="p-5 space-y-3">
          <QRCodeSVG
            ref={svgRef}
            size={256}
            className="mx-auto p-5 bg-white rounded-lg shadow-sm"
            value={link}
          ></QRCodeSVG>
          <Button className="mx-auto block" onClick={handleDownload}>
            Download
          </Button>
        </div>
      )}
    </CardBody>
  );
};

export default QrCodeGenerator;
