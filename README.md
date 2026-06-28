# E3I Command Center

MVP web para acompanhamento executivo de projetos, demandas, validações, documentos e relacionamentos do ecossistema E3I.

## Visão geral

O Command Center centraliza informações de governança para que PMO, áreas de negócio e tecnologia acompanhem prioridades, riscos, evidências e dependências em uma interface única, responsiva e em português.

### Módulos incluídos

- **Dashboard:** indicadores, riscos e agenda executiva.
- **Projetos:** carteira priorizada com progresso, patrocinador e riscos.
- **Demandas:** triagem, prioridade, solicitante e prazo.
- **Validações:** status de aceite e evidências formais.
- **Documentos:** catálogo de artefatos essenciais.
- **Relacionamentos:** dependências entre demandas, validações, documentos e projetos.

## Requisitos

- Node.js 20 ou superior.
- npm 10 ou superior.
- Projeto Supabase, quando a persistência real for habilitada.

## Setup local

```bash
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:4173` por padrão, após a geração do build local.

## Scripts

```bash
npm run dev      # gera o build e inicia o servidor local
npm run build    # executa checagem TypeScript e gera build de produção
npm run preview  # serve o build gerado localmente
npm run lint     # executa checagem TypeScript sem emitir arquivos
```

## Configuração Supabase

O MVP atual usa dados locais em `src/data/mockData.ts` para permitir demonstração e validação sem dependências externas. Para conectar ao Supabase:

1. Crie um projeto no Supabase.
2. Crie tabelas equivalentes a `projects`, `demands`, `validations`, `documents` e `relationships`.
3. Configure Row Level Security conforme os perfis de acesso da organização.
4. Adicione variáveis em `.env.local`:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima
```

5. Substitua gradualmente os dados de `src/data/mockData.ts` por chamadas a um cliente Supabase em uma camada de serviços, mantendo estados de carregamento, vazio e erro.

## Fluxo de desenvolvimento

1. Atualize tipos de domínio em `src/types/domain.ts` antes de alterar telas.
2. Centralize dados temporários em `src/data/mockData.ts`.
3. Reutilize helpers de renderização em `src/app.ts` para manter consistência visual.
4. Valide responsividade em desktop, tablet e mobile.
5. Execute `npm run build` antes de abrir pull request.

## Checklist de desenvolvimento

- [ ] Fluxo principal navega entre todos os módulos.
- [ ] Estados de carregamento, vazio e erro estão tratados.
- [ ] Textos de negócio estão claros, objetivos e em português.
- [ ] Componentes duplicados foram consolidados.
- [ ] Layout foi revisado em telas pequenas e grandes.
- [ ] TypeScript está sem erros.
- [ ] Build de produção foi executado com sucesso.
- [ ] README foi atualizado quando houver mudança de setup, dados ou fluxo.

## Estrutura

```text
src/
  data/         Dados locais do MVP
  types/        Tipos de domínio compartilhados
  app.ts        Composição das telas, navegação e estados
  styles.css    Design system e responsividade
```
