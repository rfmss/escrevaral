# Escrevaral

Oficina de escrita literária em português brasileiro — gratuita, sem cadastro e 100% offline após o primeiro acesso.

**[Abrir o Escrevaral ↗](https://escrevaral.com/?ref=github)** · **[Guia curto para oficineiros ↗](https://escrevaral.com/oficineiros/)** · **[Guia em Markdown](docs/GUIA-OFICINEIROS.md)** · **[English](#english)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/acabamento-v6/universo-escuro.png">
  <source media="(prefers-color-scheme: light)" srcset="docs/acabamento-v6/universo-capitulos.png">
  <img alt="Interface do Escrevaral — organização de capítulos e universo do caderno" src="docs/acabamento-v6/universo-capitulos.png">
</picture>

## O que entrega hoje

- **Escrita sem distração e sem conta:** abra [escrevaral.com](https://escrevaral.com/?ref=github) no computador, tablet ou celular e escreva. Os textos ficam apenas no seu aparelho.
- **Dicionário, sinônimos e lentes sob demanda:** recursos de português brasileiro rodam offline e só entram quando você escolhe — nunca corrigem, reescrevem nem apagam seu texto.
- **Exportação aberta:** leve seu manuscrito em `.scrvrl`, `.docx`, `.epub` ou `.txt` (há também a cópia portátil em arquivo único `escrevaral.html`).
- **Registro local do processo (Cartório):** guarda versões locais e gera impressão digital `SHA-256` do arquivo exportado. *Limite honesto: o registro é local e não substitui certificação jurídica nem carimbo de tempo externo.*

## Para quem conduz oficinas de escrita

Se você dá aulas de redação, oficinas literárias ou clubes de escrita, leia o **[Guia curto para oficineiros](https://escrevaral.com/oficineiros/)** *(também em [docs/GUIA-OFICINEIROS.md](docs/GUIA-OFICINEIROS.md))* — com passo a passo para turmas sem cadastro, uso em computadores compartilhados e roteiro de encontro de 60–90 minutos.

## Autoria e transparência sobre IA

Dirigido por **[Rafa Mass](https://rafa.pro.br)** (*Creative Technologist | LLM-Native Builder*, escritor e professor de língua portuguesa). Eu uso IA para construir e testar o software; **dentro do Escrevaral, zero IA toca no seu texto** — nenhuma palavra sai do aparelho (`connect-src 'none'`).

---

<details>
<summary><strong>Para quem quer inspecionar o código ou rodar localmente</strong></summary>

Requer Node.js 22+. O aplicativo publicado não carrega bibliotecas de CDN.

```bash
npm ci --ignore-scripts
npm run build
npm start
# Abra http://127.0.0.1:8080
```

- Verificações: `npm run build:check`, `npm test`, `npm run cofre:example`
- Documentação interna e histórico: [Plano Mestre](docs/PLANO-MESTRE.md) · [Jornada Linguística](docs/JORNADA-LINGUISTICA.md) · [Arquitetura](docs/ARQUITETURA.md) · [Conectores](docs/CONECTORES.md) · [Avisos de terceiros](THIRD_PARTY.md)

</details>

---

<a id="english"></a>

## English

**Escrevaral** is a free, offline-first creative writing studio built specifically for **Brazilian Portuguese** writers and writing workshops. It runs in the browser with no account, no cloud storage, and **zero AI inside the editor** (AI is used only to assist building and testing the software). Includes local dictionary and grammar lenses that explain findings without auto-editing, open exports (`.docx`, `.epub`, `.txt`, `.scrvrl`), and a local `SHA-256` process log.

- Live app (PT-BR): [escrevaral.com](https://escrevaral.com/?ref=github)
- Workshop facilitator guide (PT-BR): [escrevaral.com/oficineiros/](https://escrevaral.com/oficineiros/) · [Markdown](docs/GUIA-OFICINEIROS.md)

## Licença e atribuições

Código original sob licença **[MIT](LICENSE)**. Bases linguísticas, fontes e bibliotecas embarcadas preservam suas licenças originais — incluindo **Wikcionário/Kaikki (`CC-BY-SA 4.0` / `GFDL 1.3`)**, **OpenWordNet-PT (`CC-BY 4.0`)**, **PortiLexicon-UD (`MIT`)** e **Courier Prime (`SIL OFL 1.1`)** — detalhadas em [THIRD_PARTY.md](THIRD_PARTY.md) e [NOTICE.md](NOTICE.md).
