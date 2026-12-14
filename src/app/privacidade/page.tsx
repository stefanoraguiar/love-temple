import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { emailPrivacidade, evento } from "@/lib/evento";

export const metadata: Metadata = {
  title: "Privacidade",
  description:
    "Como o Love Temple trata os dados da candidatura. Sem cookies.",
};

export default function Privacidade() {
  const email = emailPrivacidade();

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="text-xs tracking-[0.24em] text-primary uppercase">RGPD</p>
      <h1 className="mt-4 font-display text-6xl italic">Privacidade</h1>
      <p className="mt-6 text-lg leading-relaxed text-foreground/85">
        Esta página explica, em português claro, o que acontece aos dados que
        deixas no formulário de candidatura do {evento.nome}, e ao feedback
        anónimo da página privada de eco.
      </p>

      <div className="mt-12 space-y-10 text-base leading-relaxed">
        <Secao titulo="Quem é responsável">
          <p>
            O responsável pelo tratamento é a {evento.responsavel}, para este
            encontro de {evento.dataLabel}, às {evento.horario}.
          </p>
          {email ? (
            <p className="mt-3">
              Para exercer os teus direitos, escreve para{" "}
              <a className="underline underline-offset-4" href={`mailto:${email}`}>
                {email}
              </a>
              .
            </p>
          ) : (
            <p className="mt-3">
              O email dedicado a pedidos de privacidade ainda não está
              publicado. Até lá, usa o contacto dos organizadores no canal da
              comunidade onde recebeste este convite.
            </p>
          )}
        </Secao>

        <Secao titulo="O que recolhemos">
          <p>Só o que pedimos no formulário, e só se o enviares:</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>nome</li>
            <li>idade</li>
            <li>email</li>
            <li>telemóvel</li>
            <li>se já participaste num Love Temple ou numa experiência semelhante</li>
            <li>o que te traz a esta edição</li>
            <li>o que gostarias de explorar ou descobrir</li>
            <li>limites ou necessidades, se os indicares</li>
            <li>a confirmação de que tens 18 anos ou mais</li>
            <li>a aceitação dos acordos do templo</li>
            <li>a confirmação de que compreendes que a participação está sujeita a aprovação</li>
            <li>o consentimento para este tratamento</li>
          </ul>
          <p className="mt-3">
            Não pedimos dados de pagamento nesta página. Se a candidatura for
            aprovada, o pagamento faz-se depois, pelas instruções dos
            organizadores. Se esse passo for na Stripe, o cartão é tratado por
            eles, no site deles, segundo a política da Stripe.
          </p>
        </Secao>

        <Secao titulo="Para que servem">
          <p>
            Para avaliar e gerir a tua candidatura a este encontro: decidir a
            aprovação, dizer-te o espaço se fores aceite, enviar as instruções
            de pagamento e contactar-te se alguma coisa mudar. A candidatura
            não reserva lugar. Não há newsletter, não há perfil, não há
            publicidade.
          </p>
        </Secao>

        <Secao titulo="Base legal">
          <p>
            O tratamento assenta no teu consentimento, artigo 6.º, n.º 1, alínea
            a) do RGPD. A caixa não vem preenchida. Se não consentires, a
            candidatura não é enviada.
          </p>
          <p className="mt-3">
            Podes retirar o consentimento a qualquer momento. Quando o fizeres,
            os organizadores apagam a candidatura.
          </p>
        </Secao>

        <Secao titulo="Quanto tempo ficam">
          <p>
            Os organizadores conservam o email da candidatura até 30 dias depois
            do encontro. Depois apagam essa
            mensagem e qualquer cópia destes dados, a menos que peças o
            apagamento antes.
          </p>
        </Secao>

        <Secao titulo="Com quem são partilhados">
          <p>
            A página está no GitHub Pages e não recebe o formulário. O browser
            envia as respostas da candidatura ao{" "}
            <a
              className="underline underline-offset-4"
              href="https://formsubmit.co"
              target="_blank"
              rel="noopener noreferrer"
            >
              FormSubmit
            </a>
            , que os entrega por email à caixa dos organizadores. O endereço
            dessa caixa fica visível no código da página, porque o browser
            precisa de saber para onde enviar.
          </p>
          <p className="mt-3">
            Não vendemos estes dados nem os passamos a ferramentas de
            marketing. A Stripe, se for usada no pagamento depois da aprovação,
            só recebe o que tu próprio introduzires na página de pagamento.
            Esse passo é separado desta candidatura.
          </p>
        </Secao>

        <Secao titulo="Feedback anónimo">
          <p>
            Existe uma página privada de feedback, partilhada só por convite.
            Aí não pedimos nome, email nem telemóvel. Guardamos apenas as
            respostas às perguntas (escalas e, se quiseres, um texto livre) e a
            hora do envio, numa folha Google dos organizadores. Não ligamos
            essas respostas à candidatura.
          </p>
        </Secao>

        <Secao titulo="Cookies e armazenamento">
          <p>
            Não usamos cookies. Não há analytics, pixels, sessões de login nem
            publicidade. Também não gravamos nada no teu browser: o aviso no
            fundo da página fecha só enquanto a página está aberta. Se
            atualizares, volta a aparecer, porque não o escondemos com um
            cookie nem com memória local.
          </p>
        </Secao>

        <Secao titulo="Os teus direitos">
          <p>Podes pedir:</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>acesso aos dados que temos sobre ti</li>
            <li>correção, se alguma coisa estiver errada</li>
            <li>apagamento</li>
            <li>limitação do tratamento</li>
            <li>retirada do consentimento</li>
          </ul>
          <p className="mt-3">
            Também podes apresentar reclamação à Comissão Nacional de Proteção
            de Dados, em{" "}
            <a
              className="underline underline-offset-4"
              href="https://www.cnpd.pt"
              target="_blank"
              rel="noopener noreferrer"
            >
              cnpd.pt
            </a>
            .
          </p>
        </Secao>
      </div>

      <p className="mt-14">
        <Link href="/#candidatura" className="text-sm underline underline-offset-4">
          Voltar à candidatura
        </Link>
      </p>
    </main>
  );
}

function Secao({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-3xl italic">{titulo}</h2>
      <div className="mt-3 text-foreground/88">{children}</div>
    </section>
  );
}
