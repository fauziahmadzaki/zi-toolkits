import { CardBody } from "@/components/Card";
import { LinkCard } from "@/components/LinkCard";

export default function Home() {
  return (
    <CardBody className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold w-fit">Selamat Datang 👋👋</h1>
        <p className="block md:w-1/2 text-base font-normal text-justify">
          Website ini berisi kumpulan berbagai{" "}
          <strong>alat bantu (tools)</strong> yang sering saya gunakan untuk
          mempermudah pekerjaan sehari-hari — mulai dari konversi sistem
          bilangan, generator hash, hingga kalkulator jaringan. Daripada harus
          mencari satu per satu di Google, semua saya satukan di sini agar lebih
          cepat dan praktis digunakan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 place-items-center">
        <LinkCard title="Kalkulator Sistem Bilangan" href="/sistem-bilangan">
          Ubah angka antar sistem bilangan seperti biner, desimal, oktal, dan
          heksadesimal dengan mudah. Cocok untuk pelajar atau programmer yang
          sering bekerja dengan logika digital.
        </LinkCard>

        <LinkCard title="Hash Generator" href="/hash-generator">
          Hasilkan nilai hash dari teks atau kata sandi menggunakan algoritma
          populer seperti MD5, SHA1, dan SHA256 — langsung dari browser kamu.
        </LinkCard>

        <LinkCard title="Kalkulator IP Address" href="/kalkulator-ip-address">
          Hitung subnet mask, network address, dan rentang IP secara otomatis.
          Sangat berguna untuk admin jaringan atau yang sedang belajar jaringan
          komputer.
        </LinkCard>

        <LinkCard title="QR Code Generator" href="/qr-code-generator">
          Buat QR Code dari teks atau tautan apa pun secara instan dan unduh
          hasilnya dalam format gambar. Praktis untuk kebutuhan promosi atau
          berbagi link cepat.
        </LinkCard>

        <LinkCard title="Naming Case Generator" href="/naming-case-converter">
          Membuatkan gaya penulisan teks secara instan — misalnya untuk{" "}
          <em>camelCase</em> ke <em>snake_case</em>, <em>PascalCase</em>,{" "}
          <em>kebab-case</em>, dan lainnya. Sangat membantu untuk developer agar
          penamaan variabel tetap konsisten.
        </LinkCard>
      </div>
    </CardBody>
  );
}
