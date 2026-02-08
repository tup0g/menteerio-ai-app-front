# Menteerio AI Mobile App 📱

![Expo](https://img.shields.io/badge/Expo-Go-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)

**Menteerio AI** is a mobile client for an intelligent assistant. The application provides a seamless, ChatGPT-style interface for real-time communication with AI, featuring a fully adaptive UI and multi-language support.

## ✨ Features

- 🔐 **Authentication:** Secure login/register flow with validation (Zustand store).
- 💬 **Chat Interface:** Real-time messaging UI with auto-scrolling and typing emulation.
- 🌍 **Localization (i18n):** Full support for **English** and **Ukrainian** languages (auto-detect + manual switch).
- 📱 **Adaptive UI:**
    - Custom Keyboard handling (`KeyboardAvoidingView`) for all iOS/Android devices.
    - Safe Area handling for notches and dynamic islands.
    - Side Drawer Menu with animations.

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Core** | React Native, Expo SDK 52 |
| **Language** | TypeScript |
| **Routing** | Expo Router (File-based routing) |
| **State Management** | Zustand |
| **Localization** | i18next, react-i18next, expo-localization |
| **Storage** | Async Storage (Persisting auth & language) |

## 🚀 Getting Started

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- **Expo Go** app installed on your physical device (iOS/Android) or an Emulator/Simulator.

### 2. Installation

```bash
# Navigate to the project directory
cd menteerio-ai-app

# Install dependencies
npm install

#Running the app
npx expo start
