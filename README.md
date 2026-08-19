#SegreSmart AI — Smart Waste Segregation Scanner

WasteAI is a mobile-first, serverless React application designed to assist residents of Hyderabad, India, in real-time waste classification and compliance with Greater Hyderabad Municipal Corporation (GHMC) segregation guidelines. By utilizing a device's rear camera and the Google Gemini 2.5 Flash API, WasteAI instantly scans household waste and categorizes it with actionable disposal advice.

## 🌐 Live Demo

**Website:** https://segrismart-ai.vercel.app/

## 🚀 Core Features

- **Zero-Install Mobile Web App:** Responsive, dark-themed UI configured specifically to match a native mobile app look and feel.
- **Live Video Viewfinder:** Seamlessly utilizes browser-level hardware access (`getUserMedia`) targeting optimal back-camera streams.
- **Real-time AI Segregation:** Captures image coordinates, parses binary image matrices to base64 formatting, and requests visual processing models directly.
- **Localized Guidance:** Dynamically returns strict structural JSON detailing the five GHMC core designations: _Wet, Dry, Hazardous, E-Waste, or Recyclable_.

## 🛠️ Tech Stack

- **Frontend Library:** React (Hooks context architecture)
- **Build System:** Vite (Next-generation bundle toolchain)
- **Styling Infrastructure:** Tailwind CSS v4
- **Vector Icons:** Lucide React
- **AI Processing Model:** Google Gemini 2.5 Flash API (Structured JSON output engine)

## AI Model

We use Google Gemini 2.5 Flash API for real-time image classification and structured JSON output.

## About the Project

This project was developed as part of the First Hackathon conducted under the Swecha Internship program.
SegreSmart AI is a mobile-first AI-powered waste segregation web application built for citizens of Hyderabad.

### Problem

Most households mix wet, dry, and hazardous waste due to lack of awareness, leading to poor recycling efficiency and environmental pollution.

### Solution

This app uses the phone camera and Google Gemini AI to instantly classify waste into GHMC-approved categories.

### Target Users

- Citizens of Hyderabad
- Municipal waste workers
- Environment awareness programs

### Impact

- Improves waste segregation accuracy
- Reduces landfill contamination
- Encourages responsible recycling habits

## Contributors

- @JaswanthMucherla → Project architecture, Gemini API integration
- @Gowtham27 → UI development (React components, camera interface)
- @sahithya10 → Styling (Tailwind CSS), testing and deployment

## Demo Instructions

1. Open the application on a mobile device or browser
2. Allow camera permissions when prompted
3. Point the camera at a waste item
4. The AI will classify it into:
   - Wet Waste
   - Dry Waste
   - Hazardous Waste
   - E-Waste
   - Recyclable Waste

5. View disposal instructions displayed on screen

## 🔧 Installation & Local Setup

### Prerequisites

- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Step-by-Step Installation

1. Clone the project repository:

   ```bash
   git clone [https://code.swecha.org/JaswanthMucherla/segresmart-ai.git](https://code.swecha.org/JaswanthMucherla/segresmart-ai.git)
   cd waste-ai

   Install all core workspace dependencies:

   ```

2. Install all core workspace dependencies:
   npm install

3. Set up your local environment environment configurations. Create a .env file in the root of the project:
   Code snippet
   VITE_GEMINI_API_KEY=AIzaSyYourActualKeyGoesHere

4. Fire up the local Vite engine securely:
   npm run dev -- --host

5. Access the secure application using your network IP address over standard SSL channels (https://192.168.x.x:5173) to unlock device-level camera streaming permissions.

## Spec Kit Documentation

Detailed project specifications are available in the `/specs` directory.

- Problem Statement
- Requirements
- User Stories
- Architecture
- Testing Plan
- Future Roadmap

## 🌐 Production Deployment

This repository is pre-optimized for rapid zero-config edge hosting deployments via Vercel or Netlify. Remember to map the VITE_GEMINI_API_KEY system environment variables inside your hosting provider dashboard before triggering production builds.
