/**
 * Dados do encontro. As candidaturas seguem para os endereços
 * em destinosInscricao. O email de privacidade vem de CONTACT_EMAIL.
 */

function linkStripeSeguro(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    const host = parsed.hostname;
    const permitido =
      host === "buy.stripe.com" ||
      host === "checkout.stripe.com" ||
      host.endsWith(".stripe.com");
    return permitido ? parsed.toString() : null;
  } catch {
    return null;
  }
}

let avisouLink = false;

/**
 * Link Stripe validado. A 2.ª edição não o mostra:
 * o pagamento segue depois da aprovação, pelas instruções dos organizadores.
 */
export function linkPagamento(): string | null {
  const bruto = process.env.STRIPE_PAYMENT_LINK?.trim() ?? "";
  if (!bruto) return null;
  const link = linkStripeSeguro(bruto);
  if (!link && !avisouLink) {
    avisouLink = true;
    console.warn(
      "STRIPE_PAYMENT_LINK tem de ser um URL https num domínio stripe.com.",
    );
  }
  return link;
}

function emailValido(valor: string | undefined): string | null {
  const email = valor?.trim() ?? "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return email;
}

/** Caixas que recebem a candidatura. Ficam no JavaScript da página, porque o browser envia o email. */
export function destinosInscricao(): string[] {
  return ["catiasofiarituais@gmail.com", "stefano@stefanoaguiar.com"];
}

export function emailPrivacidade(): string | null {
  return emailValido(process.env.CONTACT_EMAIL) ?? destinosInscricao()[0] ?? null;
}

export const evento = {
  nome: "Love Temple",
  edicao: "2.ª edição",
  tema: "Renascer pelo Prazer",
  responsavel: "Organização do Love Temple",
  dataLabel: "29 de dezembro de 2026",
  dia: "29",
  mes: "dezembro",
  ano: "2026",
  horario: "19h",
  fuso: "",
  local: "Porto (centro)",
  localNota:
    "A localização será comunicada aos participantes confirmados.",
  valorComunidade: "25€",
  valorFora: "45€",
  // Fecha as candidaturas à mão, quando a organização quiser.
  inscricoesAbertas: true,
} as const;
