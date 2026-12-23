import { InscriptionForm } from "@/components/inscription-form";
import { Button } from "@/components/ui/button";
import { endpointInscricao, evento } from "@/lib/evento";

const jornada = [
  {
    titulo: "A morte",
    texto:
      "O fogo, as máscaras e as cinzas. Um ritual de entrega e libertação daquilo que já não queremos carregar.",
  },
  {
    titulo: "O vazio",
    texto:
      "Silenciar a mente, abandonar as expectativas e permitir-nos simplesmente estar.",
  },
  {
    titulo: "O renascimento",
    texto:
      "Através da respiração e da presença, regressar ao corpo e despertar a energia vital.",
  },
  {
    titulo: "O prazer",
    texto:
      "Um encontro íntimo contigo, com a tua sensualidade e com a tua capacidade de sentir prazer.",
  },
  {
    titulo: "A celebração",
    texto:
      "O templo abre-se à exploração livre e consciente, através de diferentes estações e possibilidades de encontro.",
  },
];

const acordos = [
  {
    titulo: "Intenção",
    texto:
      "Entra no templo com presença, abertura e respeito. Não precisas de saber antecipadamente o que desejas viver.",
  },
  {
    titulo: "Consentimento",
    texto:
      "Todas as interações requerem consentimento explícito, livre e consciente. Um sim pode transformar-se num não a qualquer momento.",
  },
  {
    titulo: "Liberdade",
    texto:
      "Não tens de participar em nenhuma prática. Podes mudar de ideias, observar, afastar-te ou escolher estar contigo.",
  },
  {
    titulo: "Respeito",
    texto:
      "Honramos o corpo, o desejo, os limites e o ritmo de cada pessoa. Ninguém tem direito ao corpo de outra pessoa.",
  },
  {
    titulo: "Confidencialidade",
    texto:
      "As experiências e a intimidade das pessoas que habitam o templo são respeitadas e preservadas.",
  },
];

export default function Page() {
  const endpoint = endpointInscricao();

  return (
    <main>
      <section className="border-b border-primary/15">
        <div className="hero-glow">
          <div className="mx-auto w-full max-w-6xl px-5 pt-8 sm:px-8 sm:pt-12">
            <img
              src="/fotos/hero.webp"
              alt="Tecido vermelho à luz de velas, com as palavras Love Temple, sensualidade e erotismo."
              width={1024}
              height={602}
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full border border-primary/20"
            />
          </div>
          <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)] lg:items-end lg:pt-20 lg:pb-28">
            <div>
              <p className="text-xs tracking-[0.28em] text-primary uppercase">
                Love Temple Porto · {evento.edicao}
              </p>
              <h1 className="mt-5 max-w-4xl font-display text-[clamp(3.1rem,9vw,6.4rem)] leading-[0.92] font-medium tracking-tight italic">
                {evento.tema}
              </h1>
              <p className="mt-6 max-w-xl font-display text-2xl leading-snug italic text-foreground/90 sm:text-3xl">
                Há partes de nós que precisam morrer para que outras possam nascer.
              </p>
              <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-foreground/85">
                <p>
                  Nesta segunda edição do Love Temple, convidamos-te a atravessar
                  uma jornada de morte e renascimento, através do corpo, da
                  sensualidade e da energia erótica.
                </p>
                <p>
                  Um convite para deixar cair as máscaras, libertar o que já não
                  nos serve e descobrir o prazer como força criadora e
                  transformadora.
                </p>
              </div>
              <p className="mt-8 font-display text-2xl italic sm:text-3xl">
                Morrer. Esvaziar. Renascer. Celebrar.
              </p>
              <Button asChild className="mt-8 h-12 rounded-full px-8 text-base">
                <a href="#candidatura">Quero entrar no templo</a>
              </Button>
            </div>

            <aside className="border border-primary/30 bg-card/50 p-7 sm:p-8">
              <p className="font-display text-6xl leading-[0.85] text-primary italic sm:text-7xl">
                {evento.dia}
              </p>
              <p className="mt-3 font-display text-4xl italic">{evento.mes}</p>
              <p className="mt-3 text-xs tracking-[0.24em] uppercase">{evento.ano}</p>
              <dl className="mt-8 grid gap-5 text-sm">
                <div>
                  <dt className="text-xs tracking-[0.18em] text-primary uppercase">
                    Horário
                  </dt>
                  <dd className="mt-1 font-display text-2xl italic">
                    {evento.horario}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.18em] text-primary uppercase">
                    Onde
                  </dt>
                  <dd className="mt-1 font-display text-2xl italic">Porto</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.18em] text-primary uppercase">
                    Valor
                  </dt>
                  <dd className="mt-1 font-display text-2xl leading-snug italic">
                    {evento.valorComunidade}{" "}
                    <span className="text-base font-sans not-italic text-foreground/70">
                      comunidade
                    </span>
                    <br />
                    {evento.valorFora}{" "}
                    <span className="text-base font-sans not-italic text-foreground/70">
                      fora da comunidade
                    </span>
                  </dd>
                </div>
              </dl>
              <p className="mt-6 text-sm leading-relaxed text-foreground/75">
                Participação sujeita à aprovação da organização.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section id="templo" className="scroll-mt-24">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Ornamento />
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8">
            <h2 className="font-display text-5xl leading-none italic sm:text-6xl lg:col-start-1 lg:row-start-1">
              O templo
            </h2>
            <img
              src="/fotos/templo.webp"
              alt="Pessoa de chapéu alto e vestido preto com bolas brancas, à luz vermelha."
              width={680}
              height={1024}
              loading="lazy"
              decoding="async"
              className="h-auto w-full border border-primary/20 lg:col-start-2 lg:row-span-2 lg:row-start-1"
            />
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/88 lg:col-start-1 lg:row-start-2">
              <p>
                Um Love Temple é um espaço de honra e devoção à energia erótica,
                onde o feminino e o masculino se encontram, independentemente do
                género de cada pessoa.
              </p>
              <p>
                É um lugar de presença, exploração, sensualidade, intimidade e
                brincadeira. Um espaço onde podemos conhecer outras formas de
                habitar o corpo, sentir e estar em relação.
              </p>
              <p>
                Quando um templo abre as suas portas, nunca sabemos exatamente o
                que irá acontecer. Existe um mistério que nasce do encontro
                entre os corpos, as intenções e a energia de quem o habita.
              </p>
              <p>Cada templo é único.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="renascer" className="scroll-mt-24 border-y border-primary/15 bg-card/30">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <h2 className="max-w-3xl font-display text-5xl italic sm:text-6xl">
            Renascer pelo prazer
          </h2>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/85">
            <p>
              Quantas máscaras carregamos? Quantas versões nós continuamos a
              alimentar, mesmo quando já não nos pertencem?
            </p>
            <p>Nesta edição, o fogo será o nosso primeiro portal.</p>
            <p>
              Através de um ritual de morte simbólica, entregaremos ao fogo
              aquilo que estamos disponíveis para deixar ir. Das cinzas nasce o
              espaço vazio, o lugar onde tudo pode voltar a começar.
            </p>
            <p>
              Da mente regressaremos ao corpo. Da respiração ao sentir. Do
              sentir ao prazer.
            </p>
            <p>
              Convidamos-te a explorar o prazer não apenas como experiência
              erótica, mas como energia vital, expressão de liberdade e
              celebração da existência.
            </p>
          </div>
          <img
            src="/fotos/praticas.webp"
            alt="Duas pessoas de chapéu, frente a frente, quase às escuras."
            width={1024}
            height={679}
            loading="lazy"
            decoding="async"
            className="mt-14 h-auto w-full border border-primary/20"
          />
        </div>
      </section>

      <section id="jornada" className="scroll-mt-24">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <h2 className="font-display text-5xl italic sm:text-6xl">A jornada</h2>
          <ol className="mt-12 border-t border-primary/25">
            {jornada.map((passo, indice) => (
              <li
                key={passo.titulo}
                className="grid gap-3 border-b border-primary/25 py-8 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-8"
              >
                <p className="text-xs tracking-[0.22em] text-primary uppercase">
                  0{indice + 1}
                </p>
                <div>
                  <h3 className="font-display text-4xl italic">{passo.titulo}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/85">
                    {passo.texto}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="acordos" className="scroll-mt-24 border-t border-primary/15">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <h2 className="max-w-xl font-display text-5xl italic sm:text-6xl">
            Os acordos do templo
          </h2>
          <ol className="mt-12 border-t border-primary/25">
            {acordos.map((acordo, indice) => (
              <li
                key={acordo.titulo}
                className="grid gap-3 border-b border-primary/25 py-8 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-8"
              >
                <p className="text-xs tracking-[0.22em] text-primary uppercase">
                  0{indice + 1}
                </p>
                <div>
                  <h3 className="font-display text-4xl italic">{acordo.titulo}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/85">
                    {acordo.texto}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-16 grid items-center gap-10 md:grid-cols-[minmax(200px,0.7fr)_minmax(0,1.3fr)] md:gap-14">
            <img
              src="/fotos/presenca.webp"
              alt="Homem sem camisa, à luz de uma vela, com a mão sobre a coxa."
              width={679}
              height={1024}
              loading="lazy"
              decoding="async"
              className="h-auto w-full border border-primary/20"
            />
            <p className="font-display text-3xl leading-snug italic text-foreground/90 sm:text-4xl">
              “Não precisas de saber quem vais ser depois de atravessares o fogo.
              Precisas apenas de estar disponível para nascer de novo.”
            </p>
          </div>
        </div>
      </section>

      <section id="facilitadores" className="scroll-mt-24 border-t border-primary/15">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <h2 className="font-display text-5xl italic sm:text-6xl">Facilitadores</h2>
          <article className="mt-12 grid items-center gap-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
            <img
              src="/fotos/catia-sofia.webp"
              alt="Cátia Sofia, com um lenço colorido e brincos azuis."
              width={720}
              height={960}
              loading="lazy"
              decoding="async"
              className="size-52 rounded-full border border-primary/30 object-cover object-[center_18%] sm:size-64"
            />
            <div>
              <h3 className="font-display text-4xl italic">Cátia Sofia</h3>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
                Cátia Sofia, sacerdotisa, celebrante de rituais e facilitadora de
                processos de transformação pessoal. O meu caminho espiritual tem
                passado pelo estudo e pela vivência da astrologia, da
                ritualística ancestral, do feminino e masculino sagrados e da
                sexualidade consciente. Através de retiros, cerimónias e
                experiências individuais e coletivas, convido à redescoberta do
                corpo como templo, do prazer como força vital e da sexualidade
                como caminho de expansão da consciência.
              </p>
            </div>
          </article>
          <article className="mt-16 grid items-center gap-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
            <img
              src="/fotos/carina-cardoso.png"
              alt="Carina Cardoso sentada no chão de um palco, de microfone na mão, com as pernas cruzadas."
              width={386}
              height={386}
              loading="lazy"
              decoding="async"
              className="size-52 rounded-full border border-primary/30 object-cover sm:size-64"
            />
            <div>
              <h3 className="font-display text-4xl italic">Carina Cardoso</h3>
              <div className="mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
                <p>
                  Terapeuta somática com especialização em trauma. Trabalhando
                  com integração emocional, sexualidade consciente e estados
                  ampliados de consciência.
                </p>
                <p>
                  Desde 2018 que facilita círculos e vivências de
                  autoconhecimento, e em 2023 começou a focar mais na parte de
                  sexualidade consciente com base no consentimento, tantra e
                  experiência somática. Faz parte de algumas comunidades
                  sex-positiv e pos-positiv facilitando workshops, conduzindo e
                  criando retiros e festivais.
                </p>
                <p>
                  Co-fundadora da OUSARE, movimento e comunidade Não-Mono.
                </p>
                <p>
                  Ser queer e não mono são duas características que impactam
                  diretamente o seu trabalho, criando espaços que são
                  acolhedores para as diferentes formas de amar e se relacionar.
                </p>
              </div>
            </div>
          </article>
          <article className="mt-16 grid items-center gap-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
            <img
              src="/fotos/luis-louro.webp"
              alt="Luís Louro, de gorro branco, de perfil, com os olhos fechados à luz do sol."
              width={720}
              height={1274}
              loading="lazy"
              decoding="async"
              className="size-52 rounded-full border border-primary/30 object-cover object-[center_32%] sm:size-64"
            />
            <div>
              <h3 className="font-display text-4xl italic">Luís Louro</h3>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
                Entre o yoga integral, o tantra e os círculos de homens, Luís
                Louro Oliveira acompanha percursos de regresso ao corpo e à
                verdade relacional. Uma prática enraizada no corpo,
                não-hierárquica e atenta ao consentimento, construída ao longo
                de mais de duas décadas de ensino e facilitação.
              </p>
            </div>
          </article>
          <article className="mt-16 grid items-center gap-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
            <img
              src="/fotos/annys.webp"
              alt="Annys, a sorrir, com o cabelo rapado e um piercing no nariz."
              width={720}
              height={720}
              loading="lazy"
              decoding="async"
              className="size-52 rounded-full border border-primary/30 object-cover object-[center_22%] sm:size-64"
            />
            <div>
              <h3 className="font-display text-4xl italic">Annys</h3>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
                Annys é artista e exploradora das expressões do corpo, do
                erotismo e da liberdade. Sua arte investiga o desejo, a
                identidade e a sensualidade como formas de expressão,
                questionamento e desconstrução de padrões.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section id="encontro" className="scroll-mt-24 border-t border-primary/15">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2">
          <h2 className="font-display text-5xl italic sm:text-6xl">O encontro</h2>
          <dl className="grid gap-6">
            <Linha termo="Data" valor={evento.dataLabel} />
            <Linha
              termo="Horário"
              valor={evento.fuso ? `${evento.horario}, ${evento.fuso}` : evento.horario}
            />
            <Linha termo="Local" valor={`${evento.local}. ${evento.localNota}`} />
            <Linha
              termo="Quem"
              valor="Pessoas maiores de 18 anos, independentemente do género, orientação sexual ou configuração relacional."
            />
            <Linha
              termo="Experiência"
              valor="Não é necessário ter experiência anterior."
            />
            <Linha
              termo="Valor"
              valor={`Da Comunidade Não Monogâmica, ${evento.valorComunidade}. Fora da comunidade, ${evento.valorFora}. A participação fora da comunidade está sujeita a aprovação prévia da organização.`}
            />
          </dl>
        </div>
      </section>

      <section id="candidatura" className="scroll-mt-24 border-t border-primary/15">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.1fr] lg:items-start">
          <div>
            <h2 className="font-display text-5xl italic sm:text-6xl">
              Atravessa as portas do templo
            </h2>
            <div className="mt-6 max-w-md space-y-4 text-lg leading-relaxed text-foreground/85">
              <p>
                Não procuramos pessoas que saibam exatamente o que querem viver.
                Procuramos pessoas disponíveis para sentir, respeitar, explorar
                e estar presentes.
              </p>
              <p>Podes vir individualmente ou acompanhado/a.</p>
              <p className="font-display text-3xl italic text-foreground">
                Vem como és.
              </p>
            </div>
          </div>
          {evento.inscricoesAbertas ? (
            <InscriptionForm endpoint={endpoint} />
          ) : (
            <div className="invitation px-6 py-10 sm:px-10">
              <p className="text-xs tracking-[0.22em] text-primary uppercase">
                Candidaturas
              </p>
              <h3 className="mt-3 font-display text-4xl italic">
                As candidaturas estão fechadas.
              </h3>
              <p className="mt-4 leading-relaxed">
                Esta edição já não aceita novos pedidos. Se já te candidataste,
                guarda o email que usaste — é por aí que os organizadores te
                contactam.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function Ornamento() {
  return (
    <div className="flex items-center gap-4" aria-hidden="true">
      <span className="h-px w-16 bg-primary/70" />
      <span className="size-1.5 rotate-45 bg-primary" />
    </div>
  );
}

function Linha({ termo, valor }: { termo: string; valor: string }) {
  return (
    <div className="grid gap-1 border-b border-primary/15 pb-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
      <dt className="text-xs tracking-[0.18em] text-primary uppercase">{termo}</dt>
      <dd className="text-base leading-relaxed">{valor}</dd>
    </div>
  );
}
