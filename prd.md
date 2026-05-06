# PRD — Quiz Claude Code

## 1. Visão Geral

### Problema
Profissionais de negócio e desenvolvedores têm dificuldade em avaliar e consolidar seu conhecimento sobre o Claude Code de forma prática e engajante. A documentação oficial é extensa e pouco interativa.

### Solução
Um quiz web interativo de verdadeiro/falso sobre o Claude Code, com 50 perguntas organizadas em 3 níveis de dificuldade, feedback educativo em cada resposta e leaderboard anônimo para engajamento competitivo.

### Público-alvo
- **Iniciante (negócio):** PMs, executivos, não-técnicos que querem entender o que o Claude Code faz
- **Intermediário:** Desenvolvedores que usam ou avaliam o Claude Code no dia a dia
- **Avançado:** Engenheiros que integram Claude Code via SDK, MCP e API

### Objetivo de negócio
- Educar o mercado sobre capacidades reais do Claude Code
- Gerar engajamento orgânico via leaderboard e compartilhamento de resultado
- Servir como material de apoio para times adotando o Claude Code

---

## 2. Funcionalidades

### 2.1 Fluxo principal

1. Usuário acessa a home e vê apresentação do quiz
2. Escolhe o nível: **Iniciante**, **Intermediário** ou **Avançado**
3. Responde 10 perguntas sorteadas aleatoriamente do banco do nível escolhido
4. Após cada resposta recebe feedback imediato: ✓/✗ + explicação curta (1-2 linhas)
5. Ao final vê o resultado (score + aproveitamento %)
6. Pode digitar um apelido e enviar o score para o leaderboard (opcional)
7. Pode reiniciar ou trocar de nível

### 2.2 Quiz

- **Formato:** Verdadeiro ou Falso
- **Perguntas por sessão:** 10 (sorteadas aleatoriamente do nível escolhido)
- **Banco total:** 50 perguntas distribuídas entre os 3 níveis
- **Idioma:** Português
- **Sem timer** — ritmo livre

### 2.3 Feedback por resposta

- Indicação visual clara: verde (acerto) / vermelho (erro)
- Resposta correta destacada
- Explicação curta (1-2 linhas) sobre o motivo da resposta correta
- Botão "Próxima pergunta"

### 2.4 Resultado final

- Score absoluto (ex: 7/10)
- Percentual de aproveitamento
- Classificação por faixa:
  - 0–4: "Continue estudando!"
  - 5–7: "Bom progresso!"
  - 8–10: "Especialista Claude Code!"
- Opção de enviar score ao leaderboard (campo de apelido, sem login)
- Botão para reiniciar ou escolher outro nível

### 2.5 Leaderboard

- Ranking global anônimo (apelido + score + nível + data)
- Top 10 por nível
- Sem autenticação — apelido livre
- Persistido no Supabase

### 2.6 Níveis e distribuição de perguntas

| Nível | Qtd | Temas cobertos |
|---|---|---|
| Iniciante | 20 | O que é Claude Code, casos de uso, diferenças de outros tools, planos, acesso |
| Intermediário | 20 | CLI, comandos slash, permissões, sessões, contexto, ferramentas built-in |
| Avançado | 10 | MCP, Agent SDK, API, hooks, configurações avançadas, subagentes |

---

## 3. Banco de Perguntas (estrutura do JSON)

Arquivo: `src/data/questions.json`

```json
[
  {
    "id": 1,
    "level": "iniciante",
    "statement": "Claude Code é um ambiente de desenvolvimento integrado (IDE) completo.",
    "answer": false,
    "explanation": "Claude Code é um agente de IA para terminal, não um IDE. Ele opera via CLI e se integra a editores existentes como VS Code."
  },
  {
    "id": 2,
    "level": "iniciante",
    "statement": "Claude Code pode ler e editar arquivos do seu projeto diretamente.",
    "answer": true,
    "explanation": "Claude Code tem acesso ao sistema de arquivos local e pode ler, criar e modificar arquivos com permissão do usuário."
  }
]
```

### Campos obrigatórios por pergunta

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | number | Identificador único |
| `level` | `"iniciante"` \| `"intermediario"` \| `"avancado"` | Nível de dificuldade |
| `statement` | string | Afirmação a ser julgada (verdadeiro/falso) |
| `answer` | boolean | Resposta correta |
| `explanation` | string | Explicação curta (1-2 linhas) exibida após resposta |

---

## 4. Stack Técnica

### Frontend
- **Framework:** Next.js 14+ (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS
- **Gerenciamento de estado:** React useState/useReducer (sem biblioteca externa na v1)
- **Persistência local:** localStorage (histórico de sessões anteriores)

### Backend / Dados
- **Perguntas:** JSON local (`src/data/questions.json`) — sem chamada de API
- **Leaderboard:** Supabase (PostgreSQL) via Supabase JS Client
- **Autenticação:** Nenhuma (leaderboard anônimo por apelido)

### Deploy
- **Hosting:** Vercel (deploy automático via GitHub)
- **Banco:** Supabase (plano gratuito suficiente para v1)
- **CI/CD:** Vercel GitHub integration

---

## 5. Arquitetura de Pastas

```
quiz-claude-code/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Home — seleção de nível
│   │   ├── quiz/
│   │   │   └── [level]/
│   │   │       └── page.tsx      # Tela do quiz
│   │   ├── resultado/
│   │   │   └── page.tsx          # Tela de resultado
│   │   └── leaderboard/
│   │       └── page.tsx          # Ranking
│   ├── components/
│   │   ├── QuestionCard.tsx      # Card de pergunta + botões V/F
│   │   ├── FeedbackCard.tsx      # Feedback pós-resposta
│   │   ├── ProgressBar.tsx       # Barra de progresso (1/10)
│   │   ├── ScoreCard.tsx         # Resultado final
│   │   ├── LeaderboardTable.tsx  # Tabela do ranking
│   │   └── LevelSelector.tsx     # Seletor de nível na home
│   ├── data/
│   │   └── questions.json        # Banco de 50 perguntas
│   ├── lib/
│   │   ├── supabase.ts           # Client Supabase
│   │   ├── quiz.ts               # Lógica de sorteio e score
│   │   └── storage.ts            # Funções de localStorage
│   └── types/
│       └── quiz.ts               # Tipos TypeScript
├── public/
│   └── og-image.png              # Imagem para Open Graph
├── .env.local                    # SUPABASE_URL + SUPABASE_ANON_KEY
├── next.config.ts
├── tailwind.config.ts
└── prd.md
```

---

## 6. Schema Supabase

### Tabela: `leaderboard`

```sql
create table leaderboard (
  id uuid default gen_random_uuid() primary key,
  nickname text not null,
  score integer not null check (score >= 0 and score <= 10),
  level text not null check (level in ('iniciante', 'intermediario', 'avancado')),
  created_at timestamptz default now()
);

-- Índice para ranking por nível
create index idx_leaderboard_level_score on leaderboard(level, score desc, created_at asc);
```

### Row Level Security (RLS)

```sql
-- Leitura pública
create policy "leitura publica" on leaderboard for select using (true);

-- Inserção pública (sem login)
create policy "insercao publica" on leaderboard for insert with check (true);
```

---

## 7. Tipos TypeScript

```typescript
// src/types/quiz.ts

export type Level = 'iniciante' | 'intermediario' | 'avancado';

export interface Question {
  id: number;
  level: Level;
  statement: string;
  answer: boolean;
  explanation: string;
}

export interface QuizSession {
  level: Level;
  questions: Question[];
  currentIndex: number;
  answers: (boolean | null)[];
  score: number;
  finished: boolean;
}

export interface LeaderboardEntry {
  id: string;
  nickname: string;
  score: number;
  level: Level;
  created_at: string;
}
```

---

## 8. Design e UX

### Identidade visual
- **Paleta:** Dark mode inspirado na identidade Claude/Anthropic (fundo escuro, acentos em laranja/amber)
- **Tipografia:** Inter (padrão Next.js)
- **Responsivo:** Mobile-first

### Estados visuais das respostas
- **Neutro:** Botão "Verdadeiro" e "Falso" em cinza
- **Acerto:** Fundo verde + ícone ✓ + explicação
- **Erro:** Fundo vermelho + ícone ✗ + resposta correta em verde + explicação

### Páginas

| Rota | Descrição |
|---|---|
| `/` | Home com apresentação e seletor de nível |
| `/quiz/[level]` | Tela de quiz ativo |
| `/resultado` | Score final + CTA leaderboard |
| `/leaderboard` | Top 10 por nível |

---

## 9. Variáveis de Ambiente

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
```

---

## 10. Critérios de Aceite (MVP)

- [ ] Home exibe os 3 níveis com descrição
- [ ] Quiz sorteia 10 perguntas aleatórias do nível selecionado
- [ ] Feedback visual + explicação imediata após cada resposta
- [ ] Barra de progresso (ex: 3/10) visível durante o quiz
- [ ] Tela de resultado exibe score, % e classificação por faixa
- [ ] Usuário pode enviar score com apelido ao leaderboard (campo opcional)
- [ ] Leaderboard exibe top 10 por nível, buscado do Supabase
- [ ] Layout responsivo funcional em mobile e desktop
- [ ] Deploy funcional na Vercel com variáveis de ambiente configuradas
- [ ] 50 perguntas no JSON cobrindo os 3 níveis

---

## 11. Fora do Escopo (v1)

- Login / autenticação de usuários
- Histórico de sessões por usuário
- Timer por pergunta
- Modo multiplayer
- Internacionalização (EN)
- Perguntas de múltipla escolha
- Painel administrativo para gerenciar perguntas

---

## 12. Próximos Passos (v2+)

- Autenticação via GitHub/Google para histórico pessoal
- Modo estudo: revisar respostas erradas
- Perguntas de múltipla escolha além de V/F
- Badges e certificado de conclusão
- Compartilhamento de resultado via Open Graph (Twitter/LinkedIn)
- Internacionalização para inglês
