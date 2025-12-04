# A-RFP — AI Powered RFP Automation System

A-RFP is a full-stack AI-powered platform that automates the entire Request for Proposal (RFP) lifecycle:

- Create structured RFPs from natural language
- Manage vendors
- Send RFPs by email
- Receive vendor responses via IMAP
- Automatically parse messy emails/PDFs using AI
- Compare proposals with AI scoring & recommendations

This project follows the assignment requirements for an **AI-Powered RFP Management System**.

---

## 🚀 Tech Stack

### Frontend
- React (Vite + TypeScript)
- TailwindCSS v4
- Shadcn UI components
- Zustand (state)
- Axios (API client)

### Backend
- Node.js + Express
- TypeScript
- Prisma ORM + PostgreSQL
- Nodemailer (SMTP sending)
- IMAP (email receiving)
- OpenAI API (AI interpretation)

### Monorepo
- PNPM workspaces
- Shared utility + type packages

---

## 📁 Monorepo Structure

