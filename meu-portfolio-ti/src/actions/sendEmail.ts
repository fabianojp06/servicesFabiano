"use server";

import { Resend } from "resend";

type SendContactEmailResult = {
  success?: true;
  error?: string;
};

export async function sendContactEmail(
  formData: FormData
): Promise<SendContactEmailResult> {
  const fullName = formData.get("fullName");
  const company = formData.get("company");
  const email = formData.get("email");
  const challenge = formData.get("challenge");

  console.log("Dados recebidos:", { fullName, company, email, challenge });

  if (
    typeof fullName !== "string" ||
    typeof company !== "string" ||
    typeof email !== "string" ||
    typeof challenge !== "string" ||
    !fullName.trim() ||
    !company.trim() ||
    !email.trim() ||
    !challenge.trim()
  ) {
    return { error: "Todos os campos são obrigatórios" };
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return { error: "Configuração de e-mail ausente no servidor" };
  }

  try {
    const resend = new Resend(apiKey);

    const response = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["fabianojp06@gmail.com"],
      subject: `Novo Lead - Landing Page TI: ${company}`,
      text: [
        "Novo lead capturado pela Landing Page de Serviços em TI:",
        "",
        `Nome: ${fullName}`,
        `Empresa: ${company}`,
        `E-mail: ${email}`,
        "",
        "Desafio principal informado:",
        challenge,
        "",
        "—",
        "Este e-mail foi enviado automaticamente pela landing page.",
      ].join("\n"),
    });

    console.log("Resposta Resend:", response);

    return { success: true };
  } catch (error) {
    console.error("Erro Resend:", error);
    return {
      error:
        "Ocorreu um erro ao enviar o e-mail. Tente novamente em instantes.",
    };
  }
}