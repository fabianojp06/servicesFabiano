"use client";

import { motion } from "framer-motion";
import {
  FolderCog,
  Layers3,
  Workflow,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "../ui/badge";
import type { LucideIcon } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
};

const PROJECTS: Project[] = [
  {
    title: "Sistema SEF",
    description:
      "Estruturação arquitetural completa e mapeamento detalhado dos processos corporativos, garantindo que cada fluxo de trabalho estivesse alinhado às regras de negócio e preparado para escalar.",
    tags: ["Arquitetura de Software", "Engenharia de Requisitos", "Microsserviços"],
    icon: Layers3,
  },
  {
    title: "Plataforma PRODOC",
    description:
      "Desenvolvimento de fluxos complexos de gestão documental e aprovações, com modelagem de dados consistente e foco em rastreabilidade, segurança e usabilidade para múltiplos perfis de usuários.",
    tags: ["Next.js", "TypeScript", "Modelagem de Dados"],
    icon: FolderCog,
  },
  {
    title: "Sistema SSC",
    description:
      "Levantamento de requisitos críticos junto aos stakeholders e desenho de um backlog contínuo, permitindo entregas incrementais com alto alinhamento ao negócio e integração com APIs já existentes.",
    tags: ["Análise de Negócios", "Metodologias Ágeis", "Integração de APIs"],
    icon: Workflow,
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function ProjectsSection() {
  return (
    <section className="bg-slate-950 py-24 md:py-28 lg:py-32">
      <motion.div
        className="mx-auto max-w-6xl px-6 md:px-8"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl md:text-4xl">
            Cases e Projetos em Destaque
          </h2>
          <p className="mt-4 text-balance text-sm text-slate-300 sm:text-base md:text-lg">
            Projetos reais onde unimos engenharia de requisitos, arquitetura moderna
            e execução de alta performance para resolver problemas complexos de
            negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PROJECTS.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="flex h-full flex-col border-slate-800 bg-slate-950/80 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-slate-700 hover:shadow-xl">
                  <CardHeader className="space-y-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-slate-900 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold text-slate-50 md:text-lg">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="mt-2 text-xs text-slate-400 sm:text-sm">
                        {project.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="mt-auto pt-0">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="border-slate-700 bg-slate-900/60 text-xs font-medium text-slate-200"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}