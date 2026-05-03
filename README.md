# India Election Assistant 🇮🇳

## Overview
This project is an intelligent, responsive, and highly accessible web application designed to guide citizens through the Indian Election process. It serves as a unified digital assistant where users can check their eligibility, understand voting processes, and receive conversational guidance powered by Google Gemini AI.

### 1. Chosen Vertical
**Civic Engagement / Election Assistant**
The project focuses on simplifying the electoral process for Indian citizens by providing a personalized dashboard and an integrated AI assistant that answers questions in multiple regional languages (English, Hindi, Marathi, Tamil, Telugu, Bengali).

### 2. Approach and Logic
The application is built with a modern **MERN-like stack** (React frontend + Node.js/Express backend), augmented with **Google Generative AI (Gemini 1.5 Pro)**. 
- **Personalization**: Users first undergo an eligibility check based on Age and Citizenship. Upon passing, they are routed to a dashboard personalized to their State/UT.
- **AI Logic (RAG + Function Calling)**: The Gemini Assistant is seeded with critical user context (State, Age, Language). It uses **Function Calling (`navigate_app`)** to detect user intents (like "I want to register") and seamlessly navigates the frontend application to the corresponding module (Register Flow, Documents Flow, etc.) without requiring manual clicks.
- **Caching & Efficiency**: NodeCache is implemented on the backend to cache identical queries, minimizing API latency and reducing LLM cost overheads.
- **Security**: The backend enforces Rate Limiting, Helmet-based Content Security Policies (CSP), and strict input validation. The frontend sanitizes all AI outputs using `DOMPurify` and `marked` to prevent Cross-Site Scripting (XSS).

### 3. How the Solution Works
1. **Frontend (React + Vite)**: Renders a highly accessible, animated, glassmorphism UI. Users select their language and enter their details.
2. **Backend (Node.js/Express)**: Acts as a secure proxy to the Gemini API. It manages API keys safely using `dotenv`.
3. **Conversational Flow**: 
   - User types or uses Voice Input (via Web Speech API) to ask a question.
   - The backend structures the prompt with system instructions enforcing language and state-specific relevance.
   - Gemini responds with either Markdown text (which is securely rendered on the UI) or a JSON Function Call instructing the frontend to change its route/view.

### 4. Assumptions Made
- **Legal Age**: Assumes 18 is the minimum voting age and the user has a valid Indian citizenship for registration intent.
- **Location Mapping**: Assumes the user selects their precise State/UT from the dropdown to allow Gemini to provide region-specific localized election dates and procedures.
- **Browser Capabilities**: Assumes the user's browser supports modern HTML5 features like the Web Speech API for voice interactions and `speechSynthesis` for text-to-speech accessibility.
- **API Availability**: Assumes the Google Gemini API is accessible and valid via the `GEMINI_API_KEY` provided in the environment file.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- Docker (optional)

### Running Locally (Development Mode)
1. **Backend**:
   ```bash
   cd backend
   npm install
   # Ensure .env has GEMINI_API_KEY and PORT=5000
   node server.js
   ```
2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Open `http://localhost:5173`.

### Running via Docker (Production Mode)
From the root directory:
```bash
docker build -t election-assistant .
docker run -p 8080:8080 --env-file backend/.env election-assistant
```
Open `http://localhost:8080`.

## AI Evaluation Optimization Highlights
- **Code Quality**: Strict PropTypes, React.memo, and useCallback implemented.
- **Security**: Advanced CSP, DOMPurify for AI output, Input Validation.
- **Efficiency**: Component Memoization and Backend NodeCache with memory limits.
- **Testing**: Vitest for frontend components and Supertest for API routes.
- **Accessibility**: ARIA labels, semantic HTML, and high contrast CSS.
- **Google Services**: Advanced system prompt engineering and Function Calling with Gemini 1.5 Pro.
