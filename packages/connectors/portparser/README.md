# Portparser.v2 — decisão M00 e conector opcional (plug futuro)

**Estado (02/12/2026 — M00 DONE):** decisão formal concluída pelo autor: **fora do núcleo v1** do Escrevaral (web/PWA/portátil ES5). Documentação, snapshot seletivo com hashes verificados e adaptador CoNLL-U permanecem prontos e testados como **plug opcional para o futuro**; inferência do modelo **não executada**; integração com o editor **não feita**.

## Decisão formal M00 (02/12/2026) — fora do núcleo v1, plug preservado

1. **Inviabilidade contra o piso e o bunker offline da v1:** o pipeline upstream depende de Python 3.11, LatinPipe, arquivo de pesos externo (~1,53 GB), tokenizador/sentenciador separados (`portTokenizer`/`portSentencer`) e léxicos `Portilexicon-UD` (incluindo `VERB.tsv`, ~71 MB), além de verificação independente de licenças de pesos e dados. Esse conjunto viola os limites de memória/armazenamento da referência tecnológica (KitKat/iPad 2012), o núcleo ES5 no navegador, o arquivo único portátil `escrevaral.html` e a política `connect-src 'none'` (nenhum envio de manuscrito a serviço remoto).
2. **Direção adotada para a v1:** o núcleo linguístico da v1 segue 100% local e offline em ES5 puro (Cofre + P01 + regras explícitas com abstenção segura).
3. **Plug preservado para o futuro:** nenhuma peça da fronteira é descartada. `import-conllu.cjs`, `scripts/evaluate-portparser.cjs`, `upstream.lock.json` e `tests/portparser-connector.cjs` seguem mantidos e verificados no CI para eventual uso futuro (ex.: edição desktop local opt-in ou avaliação comparativa em ambiente isolado), sem mexer neles agora.

Upstream: https://github.com/LuceleneL/Portparser.v2

Commit fixado: `9a76e8d3dd8564182ff5cb4b3884b68d1b5fa79d`. `upstream.lock.json` registra arquivos e SHA-256. `vendor/` preserva sem alterações README, licença MIT, opções e três arquivos Python de pós-processamento. Os arquivos não entram no build do site. Não é uma cópia completa do repositório nem uma instalação executável do modelo.

## Por que avaliar este candidato

O README do autor declara treinamento com Porttinari-base v2 e BERTimbau. A escolha é de um modelo voltado ao português brasileiro sobre um runtime reutilizável (LatinPipe). Isso não torna todas as bibliotecas de execução exclusivas do Brasil nem prova que o modelo rejeita outras variedades. Os números de qualidade do upstream não são resultados medidos pelo Escrevaral.

## O que falta para executar

Conforme o README preservado, a inferência depende de Python 3.11, LatinPipe e do arquivo de pesos externo de aproximadamente 1,53 GB. LatinPipe recebe texto já tokenizado em CoNLL-U; não fornece o tokenizador. O upstream aponta portTokenizer e portSentencer. O pós-processamento ainda requer os léxicos Portilexicon-UD, inclusive VERB.tsv (71 MB), ausentes deste snapshot.

Não baixamos pesos nem léxicos e não instalamos esse ambiente. Antes disso: fixar versões das dependências de inferência/tokenização, verificar licenças dos pesos/dados separadamente, registrar hashes e medir requisitos reais. A licença MIT deste código não autoriza presumir a licença de todos os componentes externos.

## Adaptador disponível

Com uma saída CoNLL-U produzida localmente:

```sh
node scripts/evaluate-portparser.cjs texto.txt saida.conllu
```

O comando só lê os dois arquivos e imprime JSON. Código de saída 1 indica abstenção de alinhamento; 2 indica uso incorreto. Strings são comparadas literalmente, com posições UTF-16. Não transmite dados e não executa código Python. Contrações/multiword tokens e nós vazios ainda são recusados.

`tests/portparser-connector.cjs` usa anotação **manual própria**, não saída do modelo, para verificar Unicode, repetição, vínculos e rejeição de arquivos incompatíveis. Não confundir teste do adaptador com validação do analisador linguístico.

## Critério da próxima decisão

1. Preparar ambiente local isolado e inventário completo de dependências/licenças.
2. Definir corpus reservado brasileiro com domínio literário, diálogos, contrações, elipses e variação; evitar usar apenas exemplos que orientaram nossas regras.
3. Medir separadamente tokenização, morfologia, dependências, alinhamento no original, falhas/abstenções e custo de CPU/memória.
4. Comparar os resultados com as lentes locais, registrar discordâncias e revisar o mapeamento UD/tradicional.
5. Só então deliberar sobre distribuição local, Worker/WASM viável ou serviço opcional. Hospedar serviço ou enviar manuscritos exige decisão de produto própria.

Não há, nesta entrega, evidência suficiente para prometer motores prontos exclusivamente brasileiros para pragmática, coerência ou interpretação literária.
