# Água do dia — Dra. Laíza

PWA de controle diário de consumo de água. Sem backend, sem cadastro.

## O que faz

- Saudação por horário (bom dia / boa tarde / boa noite)
- Palavra do dia: versículo e lembrete motivacional em dias alternados
- Registro por garrafa de 800 ml, meia garrafa, copo de 200 ml ou valor livre
- Meta diária de 3 L, editável tocando no valor
- Proveta graduada em garrafas, com cada gole marcado por horário
- Histórico de 30 dias; os últimos 7 aparecem em barras, cada dia clicável
- Funciona offline depois da primeira abertura

Os dados ficam no localStorage do próprio aparelho. Nada vai pra servidor.

## Publicar

Site estático, sem build. Sobe direto no GitHub Pages:
Settings > Pages > Deploy from a branch > main > / (root).

Todos os arquivos ficam na raiz do repositório.

## Atualizar — ler antes de publicar

A cada nova versão, mude os DOIS:

1. `VERSAO_APP` no `index.html`  (aparece no rodapé do app)
2. `VERSAO` no `sw.js`           (força o celular a baixar o novo)

Se mudar só um, o celular continua abrindo a versão antiga do cache.

## Mexer no conteúdo

- Versículos: lista `PALAVRAS` no `index.html` (176 itens)
- Lembretes: lista `ANIMOS` no `index.html` (60 itens)
- Tamanho da garrafa: constante `GARRAFA`
- Cores: variáveis CSS no topo do arquivo (`--agua-base`, `--esperanca`, etc.)

Basta acrescentar linhas nas listas; a rotação se ajusta sozinha ao tamanho.
