# RPG Aventura Mágica ✨

**[Ver demo ao vivo →](https://fredpiuma.github.io/rpg-com-ia/)**

Um protótipo de RPG interativo onde a **Inteligência Artificial narra a história em tempo real**, tornando cada aventura única e praticamente infinita. Criado com foco em crianças de 6 a 9 anos, mas com uma arquitetura preparada para qualquer público.

---

## Como funciona

A criança (ou qualquer jogador) digita o tema que quiser — dragões, piratas, unicórnios, espaço — e a IA gera uma narrativa exclusiva para aquele tema. A cada escolha feita pelo jogador, uma nova cena é criada dinamicamente pelo backend de IA, garantindo que nenhuma partida seja igual à outra.

O jogo nunca acaba da mesma forma duas vezes.

---

## Funcionalidades

- **Criação de personagem** com nome e idade
- **Tema livre** — o jogador define o universo da aventura digitando qualquer coisa
- **Narrativa dinâmica** gerada por IA a cada decisão
- **Sistema de escolhas** com opções dinâmicas vindas do backend
- **Dado D20** com animação para momentos de sorte
- **Sistema de vida** (corações) e **moedas** como recompensa
- **Aventuras salvas** localmente — é possível continuar de onde parou
- **Áudio ambiente** com efeitos sonoros

---

## Stack Técnica

| Camada | Tecnologia |
| :--- | :--- |
| Frontend | React 18 + TypeScript |
| Build | Vite |
| UI Components | shadcn/ui + Radix UI |
| Estilização | Tailwind CSS |
| Roteamento | React Router DOM v6 |
| Estado/Cache | TanStack Query |
| Testes | Vitest + Testing Library |
| Persistência local | localStorage |
| Backend/IA | Integração via API REST (externa) |

---

## Telas

```
Boas-vindas → Criação de Personagem → Escolha do Tema → Gameplay
```

- **Welcome** — lista aventuras salvas ou inicia uma nova
- **CharacterCreation** — nome e idade do jogador
- **ThemeSelection** — o jogador digita o universo da história
- **Gameplay** — loop principal: narrativa → escolhas → IA → nova narrativa

---

## Rodando localmente

```sh
# Clonar o repositório
git clone <URL_DO_REPO>
cd <NOME_DO_PROJETO>

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

> O frontend funciona standalone. Para narrativas reais geradas por IA, é necessário conectar ao backend correspondente.

---

## Status do Projeto

Protótipo funcional com UI completa. O backend de IA (responsável por gerar as narrativas) é uma peça separada e não está incluído neste repositório.

---

<sub>Desenvolvido por [Frederico Castro](https://www.fredericodecastro.com.br) · [LinkedIn](https://www.linkedin.com/in/fredericodecastro/) · [contato@fredericodecastro.com.br](mailto:contato@fredericodecastro.com.br)</sub>
