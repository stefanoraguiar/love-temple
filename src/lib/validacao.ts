export type Experiencia = "" | "sim" | "nao";

export type ErrosInscricao = Partial<
  Record<
    | "nome"
    | "idade"
    | "email"
    | "telemovel"
    | "experiencia"
    | "motiva"
    | "explorar"
    | "limites"
    | "maioridade"
    | "acordos"
    | "aprovacao"
    | "consentimento",
    string
  >
>;

export type DadosInscricao = {
  nome: string;
  idade: string;
  email: string;
  telemovel: string;
  experiencia: Experiencia;
  motiva: string;
  explorar: string;
  limites: string;
  maioridade: boolean;
  acordos: boolean;
  aprovacao: boolean;
  consentimento: boolean;
  empresa: string;
};

const LIMITE_RESPOSTA = 1200;

export function texto(valor: unknown, limite: number): string {
  if (typeof valor !== "string") return "";
  return valor.slice(0, limite);
}

function compactar(valor: string): string {
  return valor.replace(/\s+/g, " ").trim();
}

function validarResposta(
  valor: string,
  vazio: string,
): string | undefined {
  const limpo = compactar(valor);
  if (limpo.length < 3 || !/\p{L}/u.test(limpo)) return vazio;
  if (limpo.length > LIMITE_RESPOSTA) return "Encurta este texto. Chega um parágrafo.";
  return undefined;
}

export function validarInscricao(dados: DadosInscricao): ErrosInscricao {
  const erros: ErrosInscricao = {};
  const nome = compactar(dados.nome);

  if (nome.length < 2 || !/\p{L}/u.test(nome)) {
    erros.nome = "Escreve o teu nome.";
  } else if (nome.length > 120 || !/^[\p{L}\s'.’-]+$/u.test(nome)) {
    erros.nome = "Usa o nome com letras, sem números.";
  }

  const idadeTexto = dados.idade.trim();
  if (!/^\d{1,3}$/.test(idadeTexto)) {
    erros.idade = "Indica a tua idade em anos.";
  } else {
    const idade = Number(idadeTexto);
    if (idade < 18) {
      erros.idade = "Este templo é para pessoas com 18 anos ou mais.";
    } else if (idade > 120) {
      erros.idade = "Confirma a idade.";
    }
  }

  const email = dados.email.trim().toLowerCase();
  if (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    erros.email = "Esse email não parece válido.";
  }

  const telemovel = dados.telemovel.trim();
  const digitos = telemovel.replace(/\D/g, "");
  if (
    telemovel.length > 24 ||
    /[^\d\s()+.-]/.test(telemovel) ||
    digitos.length < 9 ||
    digitos.length > 15
  ) {
    erros.telemovel = "Indica um telemóvel válido, com indicativo se for preciso.";
  }

  if (dados.experiencia !== "sim" && dados.experiencia !== "nao") {
    erros.experiencia =
      "Indica se já participaste num Love Temple ou numa experiência semelhante.";
  }

  const motiva = validarResposta(
    dados.motiva,
    "Diz-nos o que te traz a esta edição.",
  );
  if (motiva) erros.motiva = motiva;

  const explorar = validarResposta(
    dados.explorar,
    "Diz-nos o que gostarias de explorar ou descobrir.",
  );
  if (explorar) erros.explorar = explorar;

  const limites = compactar(dados.limites);
  if (limites.length > LIMITE_RESPOSTA) {
    erros.limites = "Encurta este texto. Chega um parágrafo.";
  }

  if (!dados.maioridade) {
    erros.maioridade = "É preciso confirmar que tens 18 anos ou mais.";
  }
  if (!dados.acordos) {
    erros.acordos = "É preciso ler e aceitar os acordos do templo.";
  }
  if (!dados.aprovacao) {
    erros.aprovacao =
      "É preciso compreender que a participação está sujeita a aprovação.";
  }
  if (!dados.consentimento) {
    erros.consentimento =
      "Precisamos do teu consentimento para enviar estes dados aos organizadores.";
  }

  return erros;
}

export function normalizar(dados: DadosInscricao) {
  return {
    nome: compactar(dados.nome),
    idade: dados.idade.trim(),
    email: dados.email.trim().toLowerCase(),
    telemovel: dados.telemovel.trim(),
    experiencia: dados.experiencia === "sim" ? "Sim" : "Não",
    motiva: compactar(dados.motiva),
    explorar: compactar(dados.explorar),
    limites: compactar(dados.limites),
  };
}
