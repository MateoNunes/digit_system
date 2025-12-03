# Digital Chief System (数字总师系统)

This repository contains the complete source code for the Digital Chief System, comprising three main components: the frontend, the backend, and the conversation webapp.

## Project Structure

-   **digital-chief-system-front**: The main frontend application built with React and Vite.
-   **digital-chief-system-back**: The backend server built with Node.js, Express, and Sequelize (MySQL).
-   **webapp-conversation**: The AI conversation interface built with Next.js.

## Prerequisites

-   Node.js (v18 or higher recommended)
-   npm or pnpm
-   MySQL Database (for the backend)

## Getting Started

To run the entire system, you need to start each service independently.

### 1. Backend Service (`digital-chief-system-back`)

This service handles authentication, user management, and data persistence.

```bash
cd digital-chief-system-back

# Install dependencies
npm install

# Start the server
npm start
# OR for development with auto-restart
npm run dev
```

The backend typically runs on port `3000` or `8080` (check your configuration).

### 2. Frontend Application (`digital-chief-system-front`)

This is the main user interface for the Digital Chief System.

```bash
cd digital-chief-system-front

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will typically be accessible at `http://localhost:5173`.

### 3. Conversation Webapp (`webapp-conversation`)

This is the AI chat interface embedded within the main frontend.

```bash
cd webapp-conversation

# Install dependencies
npm install

# Start the development server
npm run dev
```

The conversation app will typically be accessible at `http://localhost:3000`.

## Integration Notes

-   The `digital-chief-system-front` embeds the `webapp-conversation` using an iframe.
-   Ensure both frontend services are running for the full experience.
-   The `webapp-conversation` requires the backend or an external API for AI model interaction (configured via environment variables).

## Troubleshooting

-   **Port Conflicts**: If multiple services try to use port 3000, you may need to adjust the ports in their respective `package.json` scripts or `.env` files.
-   **Database Connection**: Ensure the backend can connect to your MySQL instance. Check credentials in `digital-chief-system-back/src/config` or `.env`.
