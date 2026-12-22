import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
};

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
      />
      <Container className="text-center">
        <p className="text-gradient font-heading text-8xl font-extrabold sm:text-9xl">404</p>
        <h1 className="mt-4 font-heading text-2xl font-bold sm:text-3xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Halaman yang kamu cari mungkin sudah dipindahkan atau tidak pernah ada.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke beranda
          </Button>
        </div>
      </Container>
    </main>
  );
}