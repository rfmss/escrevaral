# Escrevaral em oficinas de escrita — Guia curto para oficineiros

> Versão web com tema claro/escuro: **[escrevaral.com/oficineiros/](https://escrevaral.com/oficineiros/)**

Este guia é para professores, mediadores literários e coordenadores de clubes de escrita que querem usar o **[Escrevaral](https://escrevaral.com)** com turmas — sem cadastro, sem instalar programas e sem entregar os textos dos alunos a serviços externos.

---

## 1. Por que funciona bem em sala e oficina

- **Zero cadastro:** ninguém cria conta, senha ou fornece e-mail (seguro inclusive para turmas adolescentes).
- **Offline depois do primeiro acesso:** basta abrir [escrevaral.com](https://escrevaral.com) uma vez com internet; depois a turma continua escrevendo e consultando dicionário e lentes mesmo se o Wi-Fi cair.
- **Escrita 100% humana:** nenhuma IA completa frases, reescreve parágrafos ou dá notas. As lentes apenas destacam padrões e explicam limites — a decisão é sempre de quem escreve.
- **Gratuito e leve:** roda no navegador de notebooks, Chromebooks, tablets e celulares.

---

## 2. Regra de ouro para computadores compartilhados (laboratórios e bibliotecas)

Como o Escrevaral guarda tudo **apenas no navegador daquele aparelho**:

- Em **aparelhos pessoais**, os textos ficam salvos automaticamente no navegador.
- Em **computadores compartilhados** (onde o laboratório limpa o navegador ao desligar ou outra turma usa a mesma máquina), encerre todo encontro com 2 minutos de guarda:
  1. Peça a cada participante para exportar o texto em **`.scrvrl`** (preserva o projeto e o histórico local) **ou** em **`.docx` / `.txt`** (para leitura e envio ao oficineiro).
  2. Guarde os arquivos em pendrive, pasta da rede escolar ou canal combinado com a turma.
  3. No encontro seguinte, basta abrir `escrevaral.com` e importar o `.scrvrl` de volta para continuar de onde parou.

---

## 3. Roteiro pronto para um encontro de 60 a 90 minutos

1. **Abertura (5 min):** todos abrem `escrevaral.com` e criam um texto novo com título e data do encontro. Se quiserem foco total na escrita, ativam o modo **Superfoco**.
2. **Escrita livre sem interrupção (25–40 min):** ninguém abre lentes durante o primeiro jato. Se surgir dúvida de vocabulário ou sinônimo, o participante consulta o dicionário local sem sair da tela nem abrir buscadores.
3. **Leitura crítica dirigida (15–20 min):** o oficineiro escolhe **uma única lente** para a turma observar naquele dia (ex.: convenções, estilo/ritmo ou relações da oração). Cada pessoa decide o que manter e o que reescrever — o editor nunca altera o texto sozinho.
4. **Roda de leitura e guarda (15–20 min):** ative o **Modo de Leitura** para ler em voz alta com calma visual. Ao final, exporte o arquivo (`.scrvrl` para continuar depois ou `.docx`/`.txt` para entregar).

---

## 4. O que explicar sobre o Cartório (registro local)

O Escrevaral registra versões locais do manuscrito e gera uma impressão digital criptográfica (`SHA-256`) da mesa exportada (`.scrvrl`).

- **O que isso ajuda a fazer em oficina:** acompanhar a evolução real de rascunho em rascunho e verificar se o arquivo entregue está íntegro.
- **O que isso NÃO faz:** não é certificação jurídica automática nem prova independente de data externa — o próprio aplicativo exibe esse aviso. Quando houver exigência legal de anterioridade externa, utilize o código `SHA-256` da obra junto a uma autoridade registradora.

---

## 5. Perguntas frequentes de coordenações e escolas

- **Os textos dos alunos vão para algum servidor ou treinam IA?** Não. O aplicativo publicado opera localmente no navegador sob política `connect-src 'none'`; nenhuma palavra do manuscrito sai do aparelho.
- **Precisa de internet na hora da aula?** Só no primeiro carregamento para salvar no aparelho (ou leve a cópia portátil em arquivo único `escrevaral.html` num pendrive).
- **Quem dirige a ferramenta?** O projeto é idealizado e dirigido por **[Rafa Mass (Rafael Massena)](https://rafa.pro.br)**, escritor e professor de língua portuguesa. Dúvidas ou relatos de uso em oficinas: `rafamass@proton.me`.
