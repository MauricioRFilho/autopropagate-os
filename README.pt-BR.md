# AutoPropagate OS 🚀

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/BullMQ-FF5722?style=for-the-badge&logo=redis&logoColor=white" alt="BullMQ">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind">
</p>

<p align="center">
  <strong>Ecossistema Autônomo de Growth Hacking</strong><br>
  Monitore Tendências • Gere Conteúdo • Distribua • Otimize
</p>

<p align="center">
  <a href="README.pt-BR.md">
    <img src="https://img.shields.io/badge/Ler_em_Português-🇧🇷-green?style=flat-square" alt="Ler em Português">
  </a>
  &nbsp;&nbsp;
  <a href="README.md">
    <img src="https://img.shields.io/badge/Read_in_English-🇺🇸-blue?style=flat-square" alt="Read in English">
  </a>
</p>

---

## 📖 Visão Geral

**AutoPropagate OS** é um ecossistema de marketing totalmente autônomo, projetado para gerenciar todo o ciclo de vida de conteúdo viral. Ele utiliza uma arquitetura de microsserviços para descobrir tendências de mercado, gerar estratégias com IA, criar vídeos e imagens, agendar postagens com comportamento humano e analisar o desempenho para melhoria contínua.

## 🏗 Arquitetura

O sistema é construído como um **Monorepo** contendo microsserviços especializados:

| Serviço | Tecnologias | Função |
|---------|------------|------|
| **🕵️ The Scout** | NestJS, Playwright, Google Trends | Monitora tendências, extrai dados de e-commerce (Amazon/Shopee) e identifica potencial viral. |
| **🧠 The Brain** | NestJS, LangChain, Claude/Gemini | Gera estratégias de conteúdo, roteiros e legendas baseados na "Memória da Marca" e tendências. |
| **🎨 Creative Studio** | NestJS, Remotion, Flux.1 | Renderiza assets de vídeo reais e gera imagens com IA dinamicamente. |
| **📡 The Dispatcher** | NestJS, BullMQ, Redis | Gerencia filas de agendamento com delay "Human-like" e simula APIs de redes sociais. |
| **📊 The Analyst** | NestJS, Webhooks, RL | Rastreia desempenho de afiliados e usa Aprendizado por Reforço para otimizar posts futuros. |
| **💻 Dashboard** | Next.js 16, Tailwind v4, Recharts | Central de comando para monitoramento e configuração. |

## 🚀 Como Começar

### Pré-requisitos

- Node.js 20+
- Docker & Docker Compose
- Chaves de API (OpenAI, Anthropic, Replicate - *opcional para modo mock*)

### Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/MauricioRFilho/autopropagate-os.git
   cd autopropagate-os
   ```

2. **Inicie a Infraestrutura (Redis & Postgres)**
   ```bash
   docker-compose up -d
   ```

3. **Instale as Dependências**
   ```bash
   npm install
   ```

### Executando o Sistema

Você pode iniciar cada microsserviço separadamente:

```bash
# Iniciar o Dashboard (Painel de Controle)
npm run dev --prefix apps/dashboard

# Iniciar Microsserviços (em terminais separados)
npx nest start scout-service
npx nest start brain-service
npx nest start creative-service
npx nest start dispatcher-service
npx nest start analyst-service
```

Acesse o **Dashboard** em `http://localhost:3000`.

## 🖼 Preview do Dashboard

O dashboard possui uma estética **Cyberpunk/Sci-Fi** com visualização de dados em tempo real.

- **Visão Geral**: Saúde do sistema e métricas globais.
- **The Brain**: Console de engenharia de prompt.
- **Creative**: Galeria de assets e status de renderização.
- **Dispatcher**: Linha do tempo de agendamento e status da fila.

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para enviar um Pull Request ou abrir uma Issue.

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.
