# Gonok (গণক)

Gonok is a versatile utility application designed to simplify your daily calculations and date-related queries. Built with **React Native** and **Expo**, it offers a suite of powerful tools wrapped in a clean, modern, and user-friendly interface.

"Gonok" (Bengali: গণক) translates to "Calculator" or "Fortune Teller", reflecting the app's capability to crunch numbers and navigate time.

## 🚀 Features

### 🧮 Advanced Calculator

A robust calculator for your everyday mathematical needs.

### 📅 Date Tools

Comprehensive tools for date manipulation and analysis:

- **Age Calculator**: Calculate precise age from a date of birth.
- **Date Difference**: Find the duration between two dates.
- **On This Day**: Discover historical events that happened on today's date.
- **Calendar**: A feature-rich calendar view.

### 📏 Unit Converter

A powerful unit converter supporting various categories, making conversions effortless.

### ⚙️ Customizable Settings

Personalize your experience with theme settings and other configurations.

## 🛠 Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/) (SDK 54)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Date Handling**: [Day.js](https://day.js.org/)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **Package Manager**: [Bun](https://bun.sh/)

## 📱 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/)
- [Bun](https://bun.sh/) (Recommended) or npm/yarn
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/your-username/Gonok.git
    cd Gonok
    ```

2.  **Install dependencies**
    ```bash
    bun install
    # or
    npm install
    ```

### Running the App

Start the development server:

```bash
bun start
# or
npx expo start
```

- **Android**: Press `a` in the terminal or scan the QR code with the Expo Go app.
- **iOS**: Press `i` in the terminal (Mac only) or scan the QR code with the Expo Go app.
- **Web**: Press `w` in the terminal.

## 📦 Building

To create a production build (APK/AAB):

```bash
eas build --platform android --profile preview
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
