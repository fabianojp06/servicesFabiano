"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 to-slate-900 pt-28 md:pt-32">
      <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-6 py-16 text-center md:min-h-[80vh] md:px-8 lg:py-24">
        <motion.div
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h1
            variants={itemVariants}
            className="text-balance text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Tecnologia que entende o seu negócio e escala os seus resultados.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto max-w-2xl text-balance text-sm text-slate-300 sm:text-base md:text-lg"
          >
            Da infraestrutura ao desenvolvimento de software sob medida. Conectamos
            engenharia de requisitos de alto nível com desenvolvimento ágil para
            resolver problemas complexos da sua operação.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <Link
              href="https://wa.me/5521960208580?text=Tenho%20interesse%20nos%20seus%20servi%C3%A7os"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 md:px-7 md:text-base"
            >
              Falar com um Especialista
              <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
            </Link>

            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-slate-600 bg-slate-900/40 px-6 py-5 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-800/70 hover:text-slate-50 md:px-7 md:text-base"
            >
              Conheça Nossos Serviços
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}