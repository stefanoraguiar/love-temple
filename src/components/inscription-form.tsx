"use client";

import { useEffect, useRef, useState, type FormEvent, type HTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  normalizar,
  validarInscricao,
  type DadosInscricao,
  type ErrosInscricao,
  type Experiencia,
} from "@/lib/validacao";

type Estado = DadosInscricao;

const inicial: Estado = {
  nome: "",
  idade: "",
  email: "",
  telemovel: "",
  experiencia: "",
  motiva: "",
  explorar: "",
  limites: "",
  maioridade: false,
  acordos: false,
  aprovacao: false,
  consentimento: false,
  empresa: "",
};

const campoTexto =
  "w-full resize-y border border-input bg-white/50 px-3 py-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive";

const ESPERA_ENVIO_MS = 20000;

type ResultadoEnvio = { ok: boolean; demora: boolean };

async function enviarCandidatura(
  destino: string,
  corpo: Record<string, string>,
): Promise<ResultadoEnvio> {
  try {
    const resposta = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(destino)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(corpo),
        signal: AbortSignal.timeout(ESPERA_ENVIO_MS),
      },
    );
    const json = (await resposta.json().catch(() => null)) as {
      success?: string | boolean;
    } | null;
    return {
      ok: resposta.ok && (json?.success === true || json?.success === "true"),
      demora: false,
    };
  } catch (erro) {
    const nome = erro instanceof Error ? erro.name : "";
    return { ok: false, demora: nome === "TimeoutError" || nome === "AbortError" };
  }
}

/** Mostra o ecrã de confirmação assim que uma caixa aceita. Não espera pela outra. */
function primeiroEnvio(pedidos: Promise<ResultadoEnvio>[]): Promise<"ok" | "demora" | "falha"> {
  return new Promise((resolve) => {
    let faltam = pedidos.length;
    let demorou = false;
    if (faltam === 0) {
      resolve("falha");
      return;
    }
    for (const pedido of pedidos) {
      pedido.then((resultado) => {
        if (resultado.ok) {
          resolve("ok");
          return;
        }
        if (resultado.demora) demorou = true;
        faltam -= 1;
        if (faltam === 0) resolve(demorou ? "demora" : "falha");
      });
    }
  });
}

export function InscriptionForm({ destinos }: { destinos: string[] }) {
  const [estado, setEstado] = useState<Estado>(inicial);
  const [erros, setErros] = useState<ErrosInscricao>({});
  const [erroGeral, setErroGeral] = useState("");
  const [aEnviar, setAEnviar] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const confirmacao = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enviado) return;
    confirmacao.current?.focus();
    confirmacao.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [enviado]);

  function atualizar<K extends keyof Estado>(campo: K, valor: Estado[K]) {
    setEstado((atual) => ({ ...atual, [campo]: valor }));
  }

  async function submeter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErroGeral("");

    if (estado.empresa.trim()) {
      setEnviado(true);
      return;
    }

    const encontrados = validarInscricao(estado);
    setErros(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    if (destinos.length === 0) {
      setErroGeral(
        "A caixa de correio dos organizadores ainda não está ligada. Até lá, a candidatura não sai desta página.",
      );
      return;
    }

    const dados = normalizar(estado);
    const corpo = {
      nome: dados.nome,
      idade: dados.idade,
      email: dados.email,
      telemovel: dados.telemovel,
      ja_participaste: dados.experiencia,
      o_que_te_traz: dados.motiva,
      o_que_gostarias_de_explorar: dados.explorar,
      limites_ou_necessidades: dados.limites || "Não indicado",
      confirma_18: "sim",
      aceita_acordos: "sim",
      sujeita_a_aprovacao: "sim",
      _subject: `Candidatura Love Temple — ${dados.nome}`,
      _template: "table",
      _captcha: "false",
      _replyto: dados.email,
    };
    setAEnviar(true);
    try {
      const resultado = await primeiroEnvio(
        destinos.map((destino) => enviarCandidatura(destino, corpo)),
      );
      if (resultado === "ok") {
        setEnviado(true);
        return;
      }
      setErroGeral(
        resultado === "demora"
          ? "O envio demorou demais e foi interrompido. Espera um minuto e tenta outra vez."
          : "O envio não chegou aos organizadores. Espera um minuto e tenta outra vez.",
      );
    } catch {
      setErroGeral("Sem ligação. Verifica a rede e tenta outra vez.");
    } finally {
      setAEnviar(false);
    }
  }

  if (enviado) {
    return (
      <div
        ref={confirmacao}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="invitation scroll-mt-28 px-6 py-12 outline-none sm:px-10 sm:py-16"
      >
        <p className="text-xs tracking-[0.28em] text-primary uppercase">
          Candidatura pedida
        </p>
        <h3 className="mt-3 font-display text-4xl leading-tight italic sm:text-5xl">
          O teu pedido foi enviado.
        </h3>
        <p className="mt-5 text-lg leading-relaxed">
          A tua candidatura foi pedida. A organização vai contactar-te em breve
          por email.
        </p>
      </div>
    );
  }

  return (
    <form className="invitation px-6 py-8 sm:px-10 sm:py-10" onSubmit={submeter} noValidate>
      <div>
        <p className="text-xs tracking-[0.22em] text-primary uppercase">
          Formulário de candidatura
        </p>
        <h3 className="mt-2 font-display text-4xl italic">Quero candidatar-me</h3>
      </div>
      <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted-foreground">
        As respostas servem para a organização conhecer quem pede para entrar
        neste encontro, e para mais nada. A candidatura segue por email para os
        organizadores. O pagamento só acontece depois da aprovação.
      </p>
      {destinos.length > 0 ? null : (
        <p className="mt-4 border border-primary/30 px-4 py-3 text-sm leading-relaxed">
          A caixa de correio dos organizadores ainda não está ligada. Podes
          preencher o formulário, mas o envio fica nesta página até isso
          acontecer.
        </p>
      )}

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="empresa">Empresa</label>
        <input
          id="empresa"
          name="empresa"
          tabIndex={-1}
          autoComplete="off"
          value={estado.empresa}
          onChange={(event) => atualizar("empresa", event.target.value)}
        />
      </div>

      <div className="mt-8 grid gap-5">
        <Campo
          id="nome"
          label="Nome"
          erro={erros.nome}
          autoComplete="name"
          value={estado.nome}
          onChange={(valor) => atualizar("nome", valor)}
        />
        <Campo
          id="idade"
          label="Idade"
          erro={erros.idade}
          inputMode="numeric"
          autoComplete="off"
          value={estado.idade}
          onChange={(valor) => atualizar("idade", valor.replace(/[^\d]/g, "").slice(0, 3))}
        />
        <Campo
          id="email"
          label="Email"
          type="email"
          erro={erros.email}
          autoComplete="email"
          inputMode="email"
          value={estado.email}
          onChange={(valor) => atualizar("email", valor)}
        />
        <Campo
          id="telemovel"
          label="Telemóvel"
          type="tel"
          erro={erros.telemovel}
          autoComplete="tel"
          inputMode="tel"
          placeholder="912 345 678"
          value={estado.telemovel}
          onChange={(valor) => atualizar("telemovel", valor)}
        />
        <Escolha
          nome="experiencia"
          pergunta="Já participaste num Love Temple ou numa experiência semelhante?"
          valor={estado.experiencia}
          erro={erros.experiencia}
          onChange={(valor) => atualizar("experiencia", valor)}
        />
        <Texto
          id="motiva"
          label="O que te traz a esta edição do Love Temple?"
          erro={erros.motiva}
          value={estado.motiva}
          onChange={(valor) => atualizar("motiva", valor)}
        />
        <Texto
          id="explorar"
          label="O que gostarias de explorar ou descobrir nesta experiência?"
          erro={erros.explorar}
          value={estado.explorar}
          onChange={(valor) => atualizar("explorar", valor)}
        />
        <Texto
          id="limites"
          label="Existe algum limite ou necessidade que gostarias de partilhar connosco?"
          nota="Opcional."
          erro={erros.limites}
          value={estado.limites}
          onChange={(valor) => atualizar("limites", valor)}
        />
      </div>

      <div className="mt-8 grid gap-4">
        <p className="text-xs tracking-[0.18em] text-primary uppercase">
          Confirmações obrigatórias
        </p>
        <Aceite
          id="maioridade"
          checked={estado.maioridade}
          erro={erros.maioridade}
          onChange={(valor) => atualizar("maioridade", valor)}
        >
          Confirmo que tenho 18 anos ou mais.
        </Aceite>
        <Aceite
          id="aceito-acordos"
          checked={estado.acordos}
          erro={erros.acordos}
          onChange={(valor) => atualizar("acordos", valor)}
        >
          Li e aceito os acordos do templo.
        </Aceite>
        <Aceite
          id="aprovacao"
          checked={estado.aprovacao}
          erro={erros.aprovacao}
          onChange={(valor) => atualizar("aprovacao", valor)}
        >
          Compreendo que a minha participação está sujeita a aprovação.
        </Aceite>
        <Aceite
          id="consentimento"
          checked={estado.consentimento}
          erro={erros.consentimento}
          onChange={(valor) => atualizar("consentimento", valor)}
        >
          Autorizo o tratamento dos meus dados para efeitos de gestão da
          candidatura, nos termos da{" "}
          <Link href="/privacidade" className="underline underline-offset-4">
            política de privacidade
          </Link>
          .
        </Aceite>
      </div>

      <p className="mt-6 max-w-prose text-sm leading-relaxed text-muted-foreground">
        Após a aprovação da candidatura, receberás as informações necessárias
        para confirmares a tua participação e efetuares o pagamento.
      </p>

      {erroGeral ? (
        <p role="alert" className="mt-6 border border-destructive/40 px-4 py-3 text-sm text-destructive">
          {erroGeral}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={aEnviar}
        className="mt-6 h-12 w-full rounded-full text-base sm:w-auto sm:px-8"
      >
        {aEnviar ? "A enviar…" : "Quero candidatar-me"}
      </Button>
      <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted-foreground">
        Não há cookies. Podes retirar o consentimento quando quiseres: escreve
        aos organizadores e a candidatura é apagada.
      </p>
      <noscript>
        <p className="mt-4 text-sm">
          Para enviar a candidatura, o JavaScript tem de estar ativo. Mesmo assim,
          não usamos cookies.
        </p>
      </noscript>
    </form>
  );
}

function Campo({
  id,
  label,
  erro,
  value,
  onChange,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
}: {
  id: string;
  label: string;
  erro?: string;
  value: string;
  onChange: (valor: string) => void;
  type?: string;
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
}) {
  const erroId = `${id}-erro`;
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? erroId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 bg-white/50 px-3 text-base md:text-base"
      />
      {erro ? (
        <p id={erroId} className="text-sm text-destructive">
          {erro}
        </p>
      ) : null}
    </div>
  );
}

function Texto({
  id,
  label,
  nota,
  erro,
  value,
  onChange,
}: {
  id: string;
  label: string;
  nota?: string;
  erro?: string;
  value: string;
  onChange: (valor: string) => void;
}) {
  const erroId = `${id}-erro`;
  return (
    <div className="grid gap-2">
      <Label htmlFor={id} className="leading-snug">
        {label}
      </Label>
      {nota ? <p className="text-sm text-muted-foreground">{nota}</p> : null}
      <textarea
        id={id}
        name={id}
        rows={4}
        maxLength={1200}
        value={value}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? erroId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={campoTexto}
      />
      {erro ? (
        <p id={erroId} className="text-sm text-destructive">
          {erro}
        </p>
      ) : null}
    </div>
  );
}

function Escolha({
  nome,
  pergunta,
  valor,
  erro,
  onChange,
}: {
  nome: string;
  pergunta: string;
  valor: Experiencia;
  erro?: string;
  onChange: (valor: Experiencia) => void;
}) {
  const erroId = `${nome}-erro`;
  return (
    <fieldset aria-describedby={erro ? erroId : undefined}>
      <legend className="text-sm leading-snug font-medium">{pergunta}</legend>
      <div className="mt-3 flex gap-6">
        {(
          [
            ["sim", "Sim"],
            ["nao", "Não"],
          ] as const
        ).map(([opcao, etiqueta]) => (
          <label key={opcao} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name={nome}
              value={opcao}
              checked={valor === opcao}
              onChange={() => onChange(opcao)}
              className="size-4 accent-primary"
            />
            {etiqueta}
          </label>
        ))}
      </div>
      {erro ? (
        <p id={erroId} className="mt-2 text-sm text-destructive">
          {erro}
        </p>
      ) : null}
    </fieldset>
  );
}

function Aceite({
  id,
  checked,
  onChange,
  erro,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (valor: boolean) => void;
  erro?: string;
  children: ReactNode;
}) {
  const erroId = `${id}-erro`;
  return (
    <div className="grid gap-1.5">
      <div className="flex items-start gap-3">
        <Checkbox
          id={id}
          checked={checked}
          onCheckedChange={(valor) => onChange(valor === true)}
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ? erroId : undefined}
          className="mt-0.5 size-5"
        />
        <Label htmlFor={id} className="inline leading-snug font-normal">
          {children}
        </Label>
      </div>
      {erro ? (
        <p id={erroId} className="pl-8 text-sm text-destructive">
          {erro}
        </p>
      ) : null}
    </div>
  );
}
