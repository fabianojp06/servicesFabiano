"use client";

import { useTransition } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  MessageCircle,
  Linkedin,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { sendContactEmail } from "@/actions/sendEmail";

const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, staggerChildren: 0.15 },
  },
};

type ContactSectionProps = {
  onSubmit: typeof sendContactEmail;
};

export function ContactSection({ onSubmit }: ContactSectionProps) {
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const result = await onSubmit(formData);

      if (result?.success) {
        toast.success("Recebemos seus dados. Em breve entraremos em contato.");
        form.reset();
      } else if (result?.error) {
        toast.error(result.error);
      } else {
        toast.error("Não foi possível enviar o formulário. Tente novamente.");
      }
    });
  };

  return (
    <section className="bg-slate-900 py-24 md:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <motion.div
          className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] lg:gap-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={containerVariants} className="space-y-6">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl md:text-4xl">
              Vamos construir o próximo nível da sua operação?
            </h2>
            <p className="text-sm text-slate-300 sm:text-base md:text-lg">
              Agende um diagnóstico inicial sem compromisso com Fabiano Garcia
              para mapear seus desafios de TI, entender o contexto do negócio e
              desenhar uma estratégia técnica alinhada aos seus resultados.
            </p>

            <div className="mt-4 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
                Canais diretos
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://wa.me/5521960208580?text=Tenho%20interesse%20nos%20seus%20servi%C3%A7os"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-900"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </Link>
                <Link
                  href="https://www.linkedin.com/in/fabiano-garciascr/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-900"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </Link>
                <Button
                  variant="outline"
                  className="gap-2 border-slate-700 bg-slate-950/60 text-slate-100 hover:bg-slate-900"
                >
                  <Mail className="h-4 w-4" />
                  E-mail
                </Button>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="rounded-xl border border-slate-800 bg-slate-950/90 p-6 shadow-lg sm:p-8"
          >
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label
                  htmlFor="fullName"
                  className="text-xs font-medium uppercase tracking-[0.16em] text-slate-300"
                >
                  Nome Completo
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  placeholder="Digite seu nome completo"
                  className="border-slate-800 bg-slate-950 text-sm text-slate-50 placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="company"
                  className="text-xs font-medium uppercase tracking-[0.16em] text-slate-300"
                >
                  Empresa
                </Label>
                <Input
                  id="company"
                  name="company"
                  placeholder="Nome da sua empresa"
                  className="border-slate-800 bg-slate-950 text-sm text-slate-50 placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-xs font-medium uppercase tracking-[0.16em] text-slate-300"
                >
                  E-mail Corporativo
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="voce@suaempresa.com"
                  className="border-slate-800 bg-slate-950 text-sm text-slate-50 placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="challenge"
                  className="text-xs font-medium uppercase tracking-[0.16em] text-slate-300"
                >
                  Qual o seu principal desafio hoje?
                </Label>
                <Textarea
                  id="challenge"
                  name="challenge"
                  placeholder="Descreva brevemente o contexto, sistemas envolvidos e o resultado que você busca."
                  rows={4}
                  className="border-slate-800 bg-slate-950 text-sm text-slate-50 placeholder:text-slate-500"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isPending}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500 text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-70 md:text-base"
              >
                {isPending ? "Enviando..." : "Solicitar Contato"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          </motion.div>
        </motion.div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-center text-xs text-slate-500 sm:text-sm">
          © 2026 JAIF CONSULTORIA EM TECNOLOGIA DA INFORMAÇÃO. Todos os direitos reservados.
        </div>
      </div>
    </section>
  );
}