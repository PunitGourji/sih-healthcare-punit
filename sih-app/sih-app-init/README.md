# Multilingual Telemedicine App

This project is a starter template for a multilingual telemedicine application built with React and TypeScript. It features a minimal design, offline capabilities, and integrates WebRTC for video consultations. The application supports English and Hindi languages through internationalization.

## Features

- **Multilingual Support**: Switch between English and Hindi using the LanguageSwitcher component.
- **Video Consultation**: A stub implementation of video calls using WebRTC.
- **Health Records Management**: Store and retrieve health records using IndexedDB.
- **Pharmacy Availability**: Check the availability of medicines in local pharmacies.
- **Symptom Checker**: A basic AI-driven symptom checker for user input.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd multilingual-telemedicine-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Initialize Tailwind CSS (if not created already):
   ```
   npx tailwindcss init -p
   ```

### Running the Application

To start the development server, run:
```
npm start
```

The application will be available at `http://localhost:3000`.

### Notes

- This starter uses mocks for pharmacy availability and the WebRTC implementation is a client stub. For a production-ready application, consider implementing a signaling server and backend APIs.
- The application is designed to be lightweight and can be extended with additional features as needed.

## Folder Structure

- `public/index.html`: Main HTML document.
- `src/App.tsx`: Main application component with routing.
- `src/main.tsx`: Entry point for the React application.
- `src/index.css`: Global CSS styles.
- `src/app/store.ts`: Redux store configuration.
- `src/i18n/index.ts`: Internationalization setup.
- `src/pages`: Contains page components for different routes.
- `src/components`: Contains reusable components.
- `src/features`: Redux slices for managing application state.
- `src/services`: Functions for interacting with APIs and databases.
- `src/types`: Type declarations.

## License

This project is licensed under the MIT License.