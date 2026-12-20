# Componentes e bases de terceiros

O código-fonte original do Escrevaral é distribuído sob licença **MIT** ([LICENSE](LICENSE)). As bases linguísticas, fontes e componentes incorporados abaixo preservam suas respectivas licenças originais — em especial as obrigações de atribuição e compartilhamento igual (**CC-BY-SA 4.0**) sobre os verbetes derivados do Wikcionário em `resources/pt-BR/lexico-ptbr/`.

## Bases linguísticas embarcadas

- **Wikcionário em português / Kaikki (`wiktextract`):** definições lexicais em `resources/pt-BR/lexico-ptbr/` sob **CC-BY-SA 4.0** e **GFDL 1.3** (autores: colaboradores do Wikcionário em português; extração: Tatu Ylönen e colaboradores via `kaikki.org`). Atribuições, links de verbete e condições completas em `resources/pt-BR/lexico-ptbr/FONTES.md`.
- **OpenWordNet-PT (OWN-PT):** sinônimos e relações lexicais em `resources/pt-BR/own-pt/` e `resources/pt-BR/lexico-ptbr/` sob **CC-BY 4.0** (Alexandre Rademaker, Valeria de Paiva, Fredson Aguiar e colaboradores; baseado em Princeton WordNet 3.0). Licença integral em `resources/pt-BR/own-pt/LICENSE`.
- **PortiLexicon-UD:** formas flexionadas e lemas em `resources/pt-BR/portilexicon/` e pacote P01 sob **MIT License** (Copyright © 2023 Lucelene Lopes). Licença integral em `resources/pt-BR/portilexicon/LICENSE`.

## Tipografia, ícones e bibliotecas

- **Courier Prime:** fonte incorporada sob **SIL Open Font License 1.1**, com aviso original preservado em `src/ui/styles/tipografia.css` e levado para as distribuições geradas.
- **Phosphor Icons:** vetores SVG sob **MIT License** (Copyright © 2023 Phosphor Icons), incorporados no template HTML.
- **StPageFlip 2.0.7 (`academia/vendor/page-flip.browser.js`):** **MIT License** (ver `academia/vendor/LICENSE`), adaptado para compatibilidade ES6/ES7 na seção Academia.
- **Portparser.v2:** Copyright © 2024 Lucelene Lopes, **MIT License** para o código preservado em `packages/connectors/portparser/vendor/LICENSE.md`. Commit, escopo e hashes em `upstream.lock.json`. Sem pesos neurais ou léxicos externos; não incluído no site publicado.

## Ferramentas de desenvolvimento (fora do aplicativo publicado)

- **Acorn 8.15.0**, **fake-indexeddb 6.2.5** e **Playwright 1.55.0:** somente desenvolvimento e testes; versões e integridades em `package-lock.json`, licenças nos respectivos pacotes. Nenhuma dessas ferramentas é carregada pelo editor publicado.

## Notas adicionais

- Estudos e referências bibliográficas em `ptbr/` e `docs/jornada/` mantêm suas atribuições; livros contemporâneos de referência são catalogados apenas por metadados/hashes em `docs/jornada/fontes.json` (os textos integrais não são distribuídos neste repositório).
- Ver também [NOTICE.md](NOTICE.md).
