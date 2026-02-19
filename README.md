📱 Travel Journal Mobile App
Overview

As a software engineer, I am continuously expanding my ability to build real-world applications across multiple platforms. In this module, I developed a cross-platform mobile application using React Native and Expo to strengthen my understanding of mobile architecture, user interaction, navigation, and device integration.

The Travel Journal app allows users to create and store travel entries that include a photo, location, and personal notes. The application demonstrates navigation between screens, integration with phone hardware (camera and GPS), persistent local storage, and responsive UI components.

This project helped me understand how mobile applications differ from web and backend systems, particularly in handling device permissions, state management, and asynchronous operations.



🎥 Software Demo Video

Software Demo Video URL :  https://youtu.be/QyZKMSDudss

The video demonstrates:

App installation via APK

Navigation between screens

Adding journal entries

Capturing a photo using the camera

Retrieving device location

Persisting data between sessions

Code walkthrough and architecture explanation


📱 Mobile App Description
Platform Used

React Native with Expo (Cross-platform: Android & iOS compatible)

How to Run the App (Development Mode)

Install dependencies:

npm install

Start Expo:

npx expo start

Run on:

Android Emulator

Physical Android device (via Expo Go)

Or build APK using:

eas build --platform android
APK Installation

An Android APK was generated using Expo EAS Build and installed successfully on a physical Android device for testing.


🚀 Features

Multi-screen navigation (Home & Add Entry)

Camera integration

Location services (GPS)

Local data persistence using AsyncStorage

Interactive user inputs

List rendering of saved entries

Error handling for permissions

Clean component structure


📦 Architecture

The project is structured as follows:

mobile-app/
│
├── AppEntry.js
├── screens/
│   ├── HomeScreen.js
│   ├── AddEntryScreen.js
│
├── components/
│   ├── EntryItem.js
│
├── services/
│   ├── storage.js
│
└── assets/
Key Concepts Used

Functional Components

React Hooks (useState, useEffect)

Navigation (React Navigation)

Async/Await

Expo Camera API

Expo Location API

AsyncStorage for persistence


📲 Device Integration

The application integrates with:

📷 Camera (capture images)

📍 Location services (retrieve coordinates)

💾 Local Storage (data persists after closing app)

Permissions are requested dynamically when needed.

🛠 Development Environment

Visual Studio Code

Node.js

Expo CLI

EAS Build

Android Emulator

Physical Android Device (APK testing)

Programming Language:

JavaScript (React Native)

Libraries Used:

React Native

Expo

React Navigation

AsyncStorage

Expo Camera

Expo Location



🌍 Useful Resources

https://reactnative.dev/

https://docs.expo.dev/

https://reactnavigation.org/

https://docs.expo.dev/build/introduction/

https://developer.android.com/

🔮 Future Improvements

Add editing and deleting journal entries

Implement map preview instead of raw coordinates

Add user authentication

Improve UI styling and animations

Sync data to a backend database

Add search and filtering functionality

🧠 Reflection

This project strengthened my understanding of:

Cross-platform development

Handling device permissions

State management in mobile applications

Asynchronous programming in JavaScript

Building production-ready APKs

Developing this app helped me gain confidence in building complete mobile solutions from development to deployment.