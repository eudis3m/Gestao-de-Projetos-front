# Gestao de Projetos - Frontend

Aplicacao React + TypeScript para gerenciamento simplificado de projetos.

## Escopo implementado

- Listagem de projetos com nome, status, risco, orcamento, inicio, termino e acoes.
- Formulario para criar e editar nome, datas, orcamento e descricao.
- Status inicial automatico como `Em analise`.
- Regras visuais de transicao de status:
  - `Em analise` para `Aprovado`
  - `Aprovado` para `Em andamento`
  - `Em andamento` para `Encerrado`
  - cancelamento permitido quando o projeto nao esta encerrado
- Bloqueio visual de remocao para projetos `Em andamento` ou `Encerrado`.
- Painel de detalhe com acoes de avancar status, cancelar, editar, remover e gerar analise.
- Estados de loading, vazio, erro simples e feedback por toast.

## Arquitetura do front-end

```text
src/
  components/        Componentes de tela e interacao
  domain/            Tipos e regras auxiliares de interface
  services/          Gateway HTTP para a API
  styles/            CSS global
  utils/             Formatadores
```

O arquivo `src/services/projectGateway.ts` consome a API Nest.js configurada por `VITE_API_BASE_URL`.

## Como rodar

Crie um arquivo `.env`:

```env
VITE_API_BASE_URL=http://localhost:3000
```

Instale e rode:

```bash
pnpm install
pnpm dev
```

Build de producao:

```bash
pnpm build
```

## API esperada

```text
GET    /projects
GET    /projects/:id
POST   /projects
PATCH  /projects/:id
DELETE /projects/:id
PATCH  /projects/:id/status/advance
PATCH  /projects/:id/status/cancel
GET    /projects/:id/ai-analysis
```
