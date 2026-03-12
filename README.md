README – Landing Page JAIF Consultoria
Visão Geral
Landing page institucional para JAIF CONSULTORIA EM TECNOLOGIA DA INFORMAÇÃO, focada em conversão de leads B2B.
Stack moderna (Next.js + Tailwind + framer-motion + shadcn-like UI) com ênfase em:

Primeira dobra forte (Hero) com CTA para WhatsApp.
Seções de serviços, projetos e contato alinhadas à documentação de negócio.
Formulário integrado ao Resend via Server Actions.
Stack Técnica
Framework: Next.js (App Router) – TypeScript
Estilo: Tailwind CSS
UI: Componentes próprios inspirados em shadcn (button, card, badge, input, textarea, label)
Animações: framer-motion
Toasts: sonner
Envio de e-mail: Resend (Server Actions)
Estrutura principal:

src/app/layout.tsx – layout raiz, fontes, Toaster.
src/app/page.tsx – composição da landing.
src/components/layout/Header.tsx – navbar fixa com marca.
src/components/sections/HeroSection.tsx
src/components/sections/Services.tsx
src/components/sections/Projects.tsx
src/components/sections/Contact.tsx
src/actions/sendEmail.ts – Server Action para envio de e-mail.
src/components/ui/* – componentes de UI reutilizáveis.
Como Rodar o Projeto
Pré-requisitos
Node.js 18+
npm ou yarn
Passos
# 1. Instalar dependências
npm install
# ou
yarn
# 2. Configurar variáveis de ambiente
cp .env.local.example .env.local   # se existir o exemplo, ou crie o arquivo
# 3. Rodar em desenvolvimento
npm run dev
# ou
yarn dev
# 4. Acessar no browser
http://localhost:3000
Configuração do Resend (Envio de E-mail)
No arquivo .env.local:

RESEND_API_KEY=re_seu_token_aqui
No backend:

A Server Action está em src/actions/sendEmail.ts.

Os campos esperados no FormData são:

fullName
company
email
challenge
O e-mail é enviado para:

to: ["fabianojp06@gmail.com"]
Altere se necessário.

Navegação e Ancoragens
Header

Logo: JAIF Consultoria
Links:
Serviços → ancora #services
Projetos → (pode ser ligado a id projetos se desejado)
Botão “Falar com Especialista” → scroll suave para seção de contato (#contato, se você adicionar o id na ContactSection).
HeroSection

CTA primário: abre WhatsApp em nova aba
https://wa.me/5521960208580?text=Tenho%20interesse%20nos%20seus%20servi%C3%A7os
CTA secundário: ancora #services.
Seções
Hero (HeroSection)

Headline e Sub-headline extraídas de DOCUMENTACAO_PROJETO.md.
Animação de entrada com framer-motion (fade-up, whileInView).
Serviços (ServicesSection)

Lista de 7 serviços mapeados na documentação.
Cards responsivos em grid (1 / 2 / 3 colunas).
Projetos (ProjectsSection)

3 cases (SEF, PRODOC, SSC) com tags de stack/metodologias.
Contato (ContactSection)

CTA forte + canais diretos (WhatsApp, LinkedIn, E-mail).
Formulário com campos:
Nome Completo (fullName)
Empresa (company)
E-mail Corporativo (email)
Qual o seu principal desafio hoje? (challenge)
Integração com sendContactEmail e feedback via sonner.
Boas Práticas / Convenções
Componentes client: marcar com "use client" apenas quando houver hooks ou framer-motion.
Alias de paths: usar @/components/... e @/actions/... conforme tsconfig.json.
Estilos: mobile-first com md: e lg:.
Animações: padronizadas com:
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, margin: "-100px" }}
transition={{ duration: 0.6, ... }}
Próximos Passos Sugeridos
Conectar os CTAs de LinkedIn e E-mail para URLs definitivas (mailto:, página da empresa, etc.).
Implementar validação adicional do formulário (Zod / react-hook-form) se quiser subir o nível.
Adicionar testes básicos de snapshot/integração para os componentes principais.
