# PALA — AI-Powered Multilingual Farming Assistant

**Pala** is an AI-powered agricultural assistant designed to help Indian farmers protect their crops from adverse weather conditions, identify potential agricultural risks, and make better farming decisions. Farmers can access live weather intelligence, crop-specific risk assessments, and AI-powered agricultural recommendations in their preferred language—supporting **all 22 languages listed in the Eighth Schedule of the Indian Constitution**, with English as the default.

*(Note: "Pala" / पाला means **frost** in Hindi—one of the primary weather risks this platform warns Indian farmers against.)*

---

## Core Objectives

1. Provide weather-based agricultural risk assessment.
2. Identify potential frost, excessive rainfall, heat stress, and disease-conducive conditions.
3. Generate actionable, AI-powered farming recommendations.
4. Answer agricultural questions using trusted research documents (RAG).
5. Provide a multilingual experience supporting all 22 scheduled Indian languages.
6. Maintain individual farmer accounts and personalized profiles.

---

## Feature Scope & Priority

| Feature | Description | Priority |
|---|---|---|
| **User Authentication** | Phone number with OTP/password | Essential |
| **Farmer Profile** | Personal details, location, and crop preferences | Essential |
| **Multilingual Interface** | All 22 scheduled Indian languages (with RTL support for Urdu/Sindhi/Kashmiri) | Essential |
| **Language Switcher** | Change and save preferred language (updates UI & AI responses) | Essential |
| **Weather Dashboard** | Current weather and forecast via Open-Meteo | Essential |
| **Crop Risk Assessment** | Frost, heat, rainfall, and disease-conducive conditions | Essential |
| **AI Farming Advisor** | Personalized agricultural recommendations | Essential |
| **Agricultural Chatbot** | Answer questions using agricultural research documents | Important |
| **RAG Integration** | Research-based answer generation with source references | Important |
| **Crop Image Analysis** | AI-assisted crop disease assessment | Future enhancement |

---

## Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | React + Vite | User interface |
| **Styling** | Tailwind CSS | Responsive design |
| **Internationalization** | `i18next` + `react-i18next` | 22-language support |
| **Backend** | Python + FastAPI | API and business logic |
| **Validation** | Pydantic | Request/response schema validation |
| **Authentication** | Amazon Cognito | Secure user authentication |
| **AI Model** | Amazon Bedrock | AI recommendations and Q&A |
| **AI Agent** | Strands Agents (optional) | AI tool orchestration |
| **Weather API** | Open-Meteo | Live weather and forecasts |
| **Database** | Amazon DynamoDB | Farmer profiles and preferences |
| **Knowledge Retrieval** | RAG + vector retrieval | Agricultural document search |
| **Deployment** | AWS Amplify + AWS backend hosting | Application deployment |
| **Version Control** | Git + GitHub | Team collaboration |

---

## System Architecture

```text
Farmer (22 Scheduled Indian Languages)
            │
            ▼
Authentication (Amazon Cognito) — Registration, Login, OTP/Password, Session Tokens
            │
            ▼
Frontend (React + Vite + Tailwind CSS) 
  Dashboard · Farmer Profile · Language Switcher · Chatbot · Risk Visualization
            │
            ▼  REST API + JWT
Backend (Python + FastAPI)
  Auth Validation · Profile Management · Weather Integration · AI Orchestration
      ├── Weather Engine (Open-Meteo)
      └── AI/ML Engine (Risk Engine · Amazon Bedrock · RAG)
            │
            ▼
Data & Knowledge Layer
  Amazon DynamoDB (Farmer Profiles) · Agricultural Research Docs · Vector Retrieval
            │
            ▼
Final Results: Weather Alerts · Crop Risk · Recommendations · Multilingual Answers
```