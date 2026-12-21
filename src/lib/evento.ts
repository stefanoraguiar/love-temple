/**
 * Dados do encontro. As candidaturas seguem para o endpoint
 * de inscrição. O email de privacidade vem de CONTACT_EMAIL.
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

const ENDPOINT_INSCRICAO_PADRAO =
  "https://eventos.catiasofiarituais.com/api/love-temple/inscricao";

/** Destino do POST da candidatura. O browser envia o JSON; o servidor trata do email. */
export function endpointInscricao(): string {
  const bruto = process.env.NEXT_PUBLIC_INSCRICAO_ENDPOINT?.trim() ?? "";
  return bruto || ENDPOINT_INSCRICAO_PADRAO;
}

const EMAIL_PRIVACIDADE_PADRAO = "catiasofiarituais@gmail.com";

export function emailPrivacidade(): string | null {
  return emailValido(process.env.CONTACT_EMAIL) ?? EMAIL_PRIVACIDADE_PADRAO;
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
