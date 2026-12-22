# Gmail Personal AI Assistant

An AI-powered Gmail assistant built with React, Node.js, LangChain.js, and Groq. It helps users manage emails, classify messages, generate AI-powered email drafts, and manage email approvals before sending.

## 🚀 Features

### 1. Authentication & Security
- User registration and login.
- JWT-based authentication.
- Secure HttpOnly cookie authentication.
- Multi-user data isolation.
- Protected API routes.

### 2. Gmail Integration
- Google OAuth 2.0 integration.
- Connect personal Gmail accounts.
- Fetch latest emails.
- Track unread email count.
- Send emails through Gmail API.

### 3. AI Email Classification
- Automatically classify incoming emails.
- Identify email priority.
- Detect action-required emails.
- Generate short email summaries.
- Avoid reclassifying already processed emails.

### 4. AI Email Draft Generation
- Generate professional email replies using AI.
- Edit generated drafts.
- Save drafts in PostgreSQL.
- Manage draft status.

### 5. Human Approval Workflow
- Approve or reject AI-generated drafts.
- Add rejection reasons.
- Send only approved drafts.
- Maintain approval history.
- Prevent duplicate sending through draft status management.

### 6. Email Send History
- Track sent emails.
- Maintain Gmail message IDs.
- Store success and failure logs.
- View email sending history.

### 7. Dashboard & Analytics
- Total emails and drafts.
- Pending approvals.
- Approved and rejected drafts.
- Emails sent.
- Email category breakdown.
- Priority breakdown.
- Email activity charts.
- Recent activity.

### 8. AI Insights & Email Summary
- Generate AI-powered email insights.
- Summarize long email conversations.
- Extract important information from emails.

### 9. AI Agent & Conversation
- LangChain.js-powered AI agent.
- Tool calling.
- Persistent chat history.
- Session-based conversations.
- Token trimming for context management.
- Streaming responses.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- Recharts

**Backend**
- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- bcrypt
- Google APIs

**AI & LLM**
- LangChain.js
- Groq API
- GPT-OSS-120B
- Zod Structured Output
- AI Agents and Tool Calling

**Other Technologies**
- Google OAuth 2.0
- Gmail API
- Server-Sent Events (SSE)
- Winston Logger

## 📁 Project Structure

```text
gmail-personal-ai-assistant/
│
├── backend/
│   └── src/
│       ├── agents/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── routes/
│       ├── schemas/
│       ├── services/
│       └── utils/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └──