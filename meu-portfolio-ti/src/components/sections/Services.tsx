"use client";

import { motion } from "framer-motion";
import {
  Code2,
  BriefcaseBusiness,
  Boxes,
  ListChecks,
  Server,
  Cloud,
  GraduationCap,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/card";

type ServiceItem = {
  title: string;
  description: string;
  icon: React.ElementType;
};

const SERVICES: ServiceItem[] = [
  {
    title: "Desenvolvimento de Sistemas sob Medida",
    description:
      "Criação de aplicações web e mobile utilizando arquiteturas modernas e escaláveis, desenhadas especificamente para o fluxo de trabalho da sua empresa.",
    icon: Code2,
  },
  {
    title: "Consultoria Estratégica em TI",
    description:
      "Diagnóstico, planejamento e reestruturação tecnológica para alinhar a TI aos objetivos de negócio da companhia.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Implantação de ERP (End-to-End)",
    description:
      "Condução completa de projetos de ERP. Do levantamento de requisitos e parametrização até a virada de chave, garantindo aderência aos processos corporativos.",
    icon: Boxes,
  },
  {
    title: "Engenharia de Requisitos e Processos",
    description:
      "Mapeamento profundo de regras de negócio, modelagem de fluxos e tradução das necessidades dos stakeholders em especificações técnicas precisas.",
    icon: ListChecks,
  },
  {
    title: "Infraestrutura e Redes",
    description:
      "Projeto, configuração e manutenção de servidores, redes corporativas e ambientes seguros, garantindo alta disponibilidade da operação.",
    icon: Server,
  },
  {
    title: "Cloud Computing e Integração de Sistemas",
    description:
      "Migração para a nuvem e desenvolvimento de APIs/Microsserviços para fazer sistemas distintos se comunicarem sem atrito.",
    icon: Cloud,
  },
  {
    title: "Treinamentos Corporativos",
    description:
      "Capacitação de equipes para a adoção de novas tecnologias, metodologias ágeis e melhores práticas no uso de sistemas de gestão.",
    icon: GraduationCap,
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

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-slate-900 py-24 md:py-28 lg:py-32"
    >
      <motion.div
        className="mx-auto max-w-6xl px-6 md:px-8"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl md:text-4xl">
            Nossos Serviços
          </h2>
          <p className="mt-4 text-balance text-sm text-slate-300 sm:text-base md:text-lg">
            Uma atuação completa em tecnologia para alinhar sua operação, processos
            e sistemas ao que o seu negócio realmente precisa para crescer.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="flex h-full flex-col border-slate-800 bg-slate-950/80 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-slate-700 hover:shadow-xl">
                  <CardHeader className="flex flex-row items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-800 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold text-slate-50 md:text-lg">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="mt-1 text-xs text-slate-400 sm:text-sm">
                        {service.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 pb-5" />
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}