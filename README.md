# AutoPropagate OS 🚀

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/BullMQ-FF5722?style=for-the-badge&logo=redis&logoColor=white" alt="BullMQ">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind">
</p>

<p align="center">
  <strong>Autonomous Growth Hacking Ecosystem</strong><br>
  Scout Trends • Generate Content • Distribute • Optimize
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

## 📖 Overview

**AutoPropagate OS** is a fully autonomous marketing ecosystem designed to manage the entire lifecycle of viral content. It leverages a microservices architecture to scout for trends, generate strategy using AI, create video/image assets, schedule posts with human-like behavior, and analyze performance for continuous improvement.

## 🏗 Architecture

The system is built as a **Monorepo** containing specialized microservices:

| Service | Tech Stack | Role |
|---------|------------|------|
| **🕵️ The Scout** | NestJS, Playwright, Google Trends | Monitors market trends, scrapes e-commerce data (Amazon/Shopee), and identifies viral potential. |
| **🧠 The Brain** | NestJS, LangChain, Claude/Gemini | Generates content strategies, scripts, and captions based on "Brand Memory" and trends. |
| **🎨 Creative Studio** | NestJS, Remotion, Flux.1 | Renders actual video assets and generates AI images dynamically. |
| **📡 The Dispatcher** | NestJS, BullMQ, Redis | Manages scheduling queues with "Human-like Memory" delay and mocks social media APIs. |
| **📊 The Analyst** | NestJS, Webhooks, RL | Tracks affiliate performance and uses Reinforcement Learning to optimize future posts. |
| **💻 Dashboard** | Next.js 16, Tailwind v4, Recharts | Central command center for monitoring and configuration. |

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- Docker & Docker Compose
- API Keys (OpenAI, Anthropic, Replicate - *optional for mock mode*)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/MauricioRFilho/autopropagate-os.git
   cd autopropagate-os
   ```

2. **Start Infrastructure (Redis & Postgres)**
   ```bash
   docker-compose up -d
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

### Running the System

You can run each microservice conveniently:

```bash
# Start the Dashboard (Control Panel)
npm run dev --prefix apps/dashboard

# Start Microservices (in separate terminals)
npx nest start scout-service
npx nest start brain-service
npx nest start creative-service
npx nest start dispatcher-service
npx nest start analyst-service
```

Access the **Dashboard** at `http://localhost:3000`.

## 🖼 Dashboard Preview

The dashboard features a **Cyberpunk/Sci-Fi** aesthetic with real-time data visualization.

- **Overview**: System health and global metrics.
- **The Brain**: Prompt engineering console.
- **Creative**: Asset gallery and render status.
- **Dispatcher**: Scheduling timeline and queue status.

## 🤝 Contributing

Contributions are welcome! Please submit a Pull Request or open an Issue.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
