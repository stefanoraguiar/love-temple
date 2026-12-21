# Love Temple

Página da 2.ª edição do Love Temple, Renascer pelo Prazer, no Porto, a 29 de dezembro de 2026, às 19h. A entrada é por candidatura, sujeita a aprovação. O texto está em português de Portugal. O pagamento faz-se depois da aprovação. O site não usa cookies.

A página é estática e publica-se no GitHub Pages, no teu domínio. O formulário não fica guardado no GitHub: o browser envia um POST JSON para o endpoint de inscrição, que entrega a candidatura por email aos organizadores.

## Correr em local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre [http://127.0.0.1:43123](http://127.0.0.1:43123).

`npm run build` escreve o site em `out/`.

## Construir e publicar no GitHub

O repositório remoto do GitHub chama-se `github` (não `origin`). Em cada alteração:

```bash
# 1. Confirma que o site constrói
npm run build

# 2. Vê o que mudou
git status
git diff

# 3. Adiciona, faz commit e envia para a main no GitHub
git add -A
git commit -m "Descreve a alteração em uma frase."
git push github main
```

O push para `main` dispara o workflow em `.github/workflows/pages.yml`, que volta a construir e publica no GitHub Pages. Não é preciso fazer commit da pasta `out/` — o Actions gera-a no servidor.

Se ainda não tiveres o remoto configurado:

```bash
git remote add github https://github.com/USERNAME/love-temple.git
git push -u github main
```

Substitui `USERNAME` pelo teu utilizador ou organização no GitHub.

## O que configurar antes de abrir candidaturas

Em `.env.local`, e nos segredos do repositório GitHub com os mesmos nomes:

```bash
NEXT_PUBLIC_INSCRICAO_ENDPOINT=https://eventos.catiasofiarituais.com/api/love-temple/inscricao
STRIPE_PAYMENT_LINK=https://buy.stripe.com/o-teu-link
CONTACT_EMAIL=privacidade@o-teu-dominio.pt
FEEDBACK_ENDPOINT=https://script.google.com/macros/s/xxxx/exec
```

- As candidaturas seguem para `NEXT_PUBLIC_INSCRICAO_ENDPOINT`. Se ficar vazio, usa-se `https://eventos.catiasofiarituais.com/api/love-temple/inscricao`. O browser envia um POST JSON; o servidor trata do email.
- `STRIPE_PAYMENT_LINK` já não é mostrado na página. O pagamento segue depois da aprovação, com as instruções que os organizadores enviarem. O segredo pode ficar no repositório.
- `CONTACT_EMAIL` aparece em `/privacidade` para pedidos de acesso, correção ou apagamento. Se ficar vazio, usa-se `catiasofiarituais@gmail.com`.
- `FEEDBACK_ENDPOINT` é o Web App do Google Apps Script que grava o feedback anónimo de `/eco/` na tua Sheet. Passos e script em [`docs/eco-feedback.md`](docs/eco-feedback.md). Sem este valor, a página `/eco/` abre na mesma, mas o envio fica bloqueado.

O nome legal dos organizadores está em `src/lib/evento.ts`, no campo `responsavel`. Substitui pela entidade real.

Quando quiseres fechar as candidaturas, muda `inscricoesAbertas` para `false` em `src/lib/evento.ts` e publica outra vez.

## Publicar no GitHub Pages

O site tem de estar num repositório GitHub teu. O fluxo está em `.github/workflows/pages.yml` e corre em cada push para `main`.

1. No repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Em **Settings → Secrets and variables → Actions**, cria os segredos `STRIPE_PAYMENT_LINK`, `CONTACT_EMAIL` e `FEEDBACK_ENDPOINT`. Se precisares de outro destino para a candidatura, cria a variável `NEXT_PUBLIC_INSCRICAO_ENDPOINT`. Sem ela, o build usa o endpoint predefinido.
3. No mesmo sítio, em **Variables**, cria `CUSTOM_DOMAIN` com o domínio que já tens, sem `https://` e sem barra. Exemplos: `lovetemple.pt` ou `www.lovetemple.pt`. O workflow escreve esse valor no ficheiro `CNAME` de cada publicação. Sem esta variável, o Pages fica no endereço `*.github.io`.
4. Faz push de `main`. O separador **Actions** mostra a publicação. No fim, **Settings → Pages** indica o endereço.

O domínio não fica gravado no código. Cada publicação volta a escrever o `CNAME` a partir da variável, para o Pages não o perder.

## Ligar o domínio

No painel de DNS do domínio, aponta para o GitHub. `USERNAME` é o utilizador ou a organização dona do repositório.

Domínio de raiz (`exemplo.pt`), quatro registos `A` no nome `@`:

| Tipo | Nome | Valor |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

E, se quiseres IPv6, quatro `AAAA` no mesmo nome:

| Tipo | Nome | Valor |
| --- | --- | --- |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

Subdomínio (`www` ou outro), um `CNAME`:

| Tipo | Nome | Valor |
| --- | --- | --- |
| CNAME | `www` | `USERNAME.github.io` |

Se o domínio de raiz e o `www` tiverem estes registos, o GitHub redireciona um para o outro conforme o valor de `CUSTOM_DOMAIN`. Remove outros `A`, `AAAA` ou `CNAME` no mesmo nome: costumam impedir o certificado.

Depois de o DNS propagar, em **Settings → Pages** confirma o domínio e marca **Enforce HTTPS**. O certificado é emitido pelo GitHub e pode demorar até cerca de uma hora. Convém também verificar o domínio na conta GitHub, para mais ninguém o usar num Pages.

## Feedback anónimo (`/eco/`)

Há uma página de feedback não listada no menu: `/eco/`. Partilha o URL só com quem deve responder. As respostas (cinco escalas e um texto livre) vão para a Google Sheet que ligares com o Apps Script descrito em [`docs/eco-feedback.md`](docs/eco-feedback.md).

## Privacidade

Não há cookies, analytics, sessão de login nem armazenamento no browser. O aviso no fundo da página fecha enquanto a visita continua; se a página for atualizada, volta a aparecer. A política está em `/privacidade`.

As páginas trazem `noindex`: o link funciona para quem o receber, e não se destina a motores de busca.
