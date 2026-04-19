# CarDekhoAI: The Car Vibe-Check

**CarDekhoAI** is a premium, AI-native discovery platform built to eliminate "choice paralysis" for car buyers. Instead of overwhelming users with technical jargon like "BHP" or "Torque," it uses natural language reasoning to match cars to your lifestyle.

### Quick Links
* **Live Demo:** [https://cardhundo.vercel.app/](https://cardhundo.vercel.app/) 
* **Process Recording:** [https://youtu.be/VAb6V7sR5XQ](https://youtu.be/VAb6V7sR5XQ) (Mandatory Deliverable) 
* **Repository:** [https://github.com/dazzlerkumar/cardhundo](https://github.com/dazzlerkumar/cardhundo) 

---

## What we built & Why
Traditional car platforms focus on filters: Budget, Fuel Type, Transmission. **CarDekhoAI** focuses on **Intent**.

Users describe their life—*"I have two kids, bad roads in my city, and I value safety over speed"*—and our **Reasoning Engine** does the heavy lifting. It filters the database for feasibility and then uses an LLM to rank and explain why specific cars are perfect for *you*.

### Key Features
* **Typeform-Style Discovery:** A focused, one-question-at-a-time flow that feels like a conversation.
* **AI Reasoning Layer:** Every recommendation comes with a personalized "Why this car?" explanation powered by Gemini.
* **Haptic UI:** Smooth Framer Motion transitions, and a premium dark-mode aesthetic.
* **Persistence:** User preferences and AI search logs are stored in a Neon Postgres database for future recall.

### Deliberate Cuts (Scoping Decisions)
To ship a high-value MVP within the **2-3 hour window**:
* **Real-time Dealership APIs:** Cut in favor of a robust, typed local dataset to ensure sub-100ms response times.
* **User Authentication:** Replaced with local session persistence to keep the user flow frictionless.
* **Test Driven Development:** Not implemented due to time constraints.

---

## Tech Stack & Rationale
* **Next.js 16 + React 19:** Chosen for the fastest shipping speed and native support for Server Actions.
* **Google Gemini 1.5 Flash:** Provides high-speed reasoning with a large context window for car data.
* **Drizzle ORM + Neon:** A lightweight, type-safe stack that allowed for schema changes in seconds.
* **Tailwind CSS 4 + Framer Motion:** Used to achieve a "pixel-perfect" feel without the time-cost of custom CSS.

---

## AI Collaboration (Agentic Workflow)
This project was built using an **Agentic-First** approach:
* **What I Delegated:** Almost everything except manually running the commands to install dependencies, pushing to git, and occasionally simplifying the code.
* **Where AI Helped Most:** Generating super fast UI, using skills to get the best out of the AI.
* **Where AI Got in the Way:** In code semantics, sometimes it was hard to understand the code and make changes.

---

## Getting Started

### 1. Installation & Run
```bash
git clone https://github.com/dazzlerkumar/cardhundo.git
cd cardhundo
npm install
npm run db:push    # Sync schema to Neon
npm run dev        # Launch in under 2 minutes 
```

---

## Roadmap (The Next 4 Hours)
If given additional time, I would focus on:
- **Multi-Modal Discovery:** Upload a car photo to find similar ones.
- **Live Inventory:** Real-time pricing from local dealers via API.
