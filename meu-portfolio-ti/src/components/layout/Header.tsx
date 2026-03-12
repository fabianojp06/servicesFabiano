"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

function scrollToSection(id: string) {
  if (typeof document === "undefined") return;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Header() {
  const handleScroll =
    (id: string) => (event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
      event.preventDefault();
      scrollToSection(id);
    };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link href="#" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-white md:text-2xl">
            <span className="text-sky-400">JAIF</span>{" "}
            <span className="text-slate-100">Consultoria</span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-6 md:flex">
            <a
              href="#servicos"
              onClick={handleScroll("servicos")}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Serviços
            </a>
            <a
              href="#projetos"
              onClick={handleScroll("projetos")}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Projetos
            </a>
          </nav>

          <Button
            type="button"
            onClick={handleScroll("contato")}
            className="rounded-full px-4 py-2 text-xs font-semibold md:px-5 md:py-2.5 md:text-sm"
          >
            Falar com Especialista
          </Button>
        </div>
      </div>
    </header>
  );
}