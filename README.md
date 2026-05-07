# VeritasSwarm 🌐⚖️

> **AI That Questions Itself Before You Trust It.**

VeritasSwarm is a multi-agent AI dashboard designed to drastically reduce Large Language Model (LLM) hallucinations. Instead of relying on a single model's output, VeritasSwarm utilizes a specialized 3-agent debate architecture to research, challenge, and verify answers in real-time before presenting a final verdict to the user.

![VeritasSwarm Tech Stack](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)
![shadcn](https://img.shields.io/badge/shadcn-Radix-black)

---

## 🧠 The 3-Agent Architecture

VeritasSwarm simulates a real-time debate using three distinct agent personas:

1. **The Researcher (Blue):** Gathers initial data, pulls from retrieved documents, and formulates a preliminary, highly-detailed answer.
2. **The Skeptic (Amber):** Actively hunts for logical fallacies, contradictions, unverified claims, and weak sourcing in the Researcher's output.
3. **The Judge (Emerald):** Weighs the debate, verifies the facts against ground-truth data, resolves contradictions, and outputs a highly-confident, hallucination-free final response.

## ✨ Features

- **Live Swarm Debate:** Watch the AI agents interact and refine their answers in real-time.
- **Explainability Panel:** Complete transparency with a live evidence trail, contradiction logs, and verified source tracking.
- **Confidence Scoring:** Dynamic confidence metrics based on the Judge's final evaluation.
- **Modern UI/UX:** Built with a beautiful, Perplexity-inspired dark theme featuring subtle glassmorphism and modern typography.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Components:** [shadcn](https://ui.shadcn.com/) (using Radix UI primitives)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)

---

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js (v18.17.0 or higher) installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/yourusername/veritas-swarm.git](https://github.com/yourusername/veritas-swarm.git)
   cd veritas-swarm

2. **Install dependencies:**
   ```bash
   npm install

3. **Run the development server:**
   ```bash
   npm run dev

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)