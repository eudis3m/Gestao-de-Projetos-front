# Uso de IA

## Ferramenta utilizada

Foi utilizado o Codex como apoio para analisar o projeto, organizar os requisitos e evoluir a integração entre frontend React/TypeScript e backend Nest.js.

## Partes apoiadas por IA

- Mapeamento dos requisitos do frontend existente.
- Identificação da antiga camada mockada em `src/services/projectGateway.ts`.
- Definição do contrato REST consumido pelo frontend.
- Criação do backend Nest.js em repositório separado.
- Organização de Prisma, DTOs, validações, regras de status, regras de risco e CORS.
- Atualização do frontend para consumir API real via `VITE_API_BASE_URL`.

## Prompts principais utilizados

- "Analise o meu projeto de software para gerenciamento de projetos..."
- "Pode seguir criando o backend Nest.js em uma pasta/repositório separado..."

## O que foi aceito, ajustado ou descartado

- Aceito: manter o frontend e o backend em pastas/repositórios separados.
- Aceito: remover a persistência mockada em `localStorage`.
- Aceito: migrar regras oficiais de risco, transição de status e bloqueio de exclusão para o backend.
- Ajustado: a análise de IA agora fica no backend, ainda com resposta determinística inicial para preservar o fluxo.
- Descartado nesta etapa: autenticação, permissões, relatórios e filtros avançados.

## Decisões técnicas

- O frontend manteve regras auxiliares apenas para experiência de interface, como habilitar ou desabilitar botões.
- O backend passou a ser a fonte oficial das regras de negócio.
- O gateway HTTP do frontend manteve a mesma interface usada pelos componentes para evitar reescrita da UI.
- O backend retorna datas de projeto como `YYYY-MM-DD`, compatível com os formatadores já existentes no frontend.

## Limitações da entrega

- A análise inteligente ainda não chama um modelo real.
- O backend precisa de banco PostgreSQL configurado via `DATABASE_URL`.
- As dependências do backend precisam ser instaladas antes da validação completa de build.
