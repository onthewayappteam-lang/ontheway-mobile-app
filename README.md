# 🚗 OnTheWay Rider App

A modern ride-sharing mobile application built with **React Native**, **Expo**, and **Expo Router**.

OnTheWay is a community-driven ride marketplace where users can quickly find rides, negotiate with drivers, participate in shared rides, schedule trips, and browse a live ride lobby.

> 🚧 Project Status: Phase 1 – Rider UI Foundation

---

# 📱 Features Completed

## ✅ Project Setup

- Expo React Native project
- Expo Router navigation
- TypeScript configuration
- Organized project architecture
- GitHub repository connected

---

## 🎨 Design System

Created a reusable design system including:

- Color palette
- Typography
- Spacing
- Border radius
- Centralized theme

Location:

```
constants/
theme/
```

---

## 🧩 Reusable UI Components

Built reusable UI components for consistency across the application.

Components:

- AppText
- AppContainer
- AppCard
- PrimaryButton
- SearchInput
- SectionHeader
- QuickActionCard

Location:

```
components/ui/
```

---

# 🏠 Home Screen

Implemented a modern Rider Home screen.

Current features:

- Greeting section
- Find Available Rides button
- Quick Actions
- Live Ride Lobby card
- Privacy information card
- Navigation to booking flow

Quick Actions:

- Solo Ride
- Shared Ride
- Schedule Ride
- Ride Lobby

---

# 📍 Location Search

Implemented the destination search screen.

Features:

- Pickup location
- Destination search
- Current location option
- Home shortcut
- Work shortcut
- Recent places
- Search filtering
- Continue button

---

# 🚗 Ride Type

Implemented ride type selection.

Ride options:

- Solo Ride
- Shared Ride

The Ride Type screen is skipped automatically when the rider selects Solo Ride or Shared Ride directly from the Home screen Quick Actions.

---

# 🧭 Navigation Flow

Current booking flow:

```
Home
   │
   ├── Find Available Rides
   │         │
   │         ▼
   │   Location Search
   │         │
   │         ▼
   │    Ride Type
   │         │
   │         ▼
   │    Ride Timing
   │
   ├── Solo Ride
   │         │
   │         ▼
   │   Location Search
   │         │
   │         ▼
   │    Ride Timing
   │
   ├── Shared Ride
   │         │
   │         ▼
   │   Location Search
   │         │
   │         ▼
   │    Ride Timing
   │
   └── Ride Lobby
```

---

# 📂 Project Structure

```
app/
components/
constants/
hooks/
services/
store/
theme/
types/
utils/
assets/
```

---

# 🛠 Tech Stack

- React Native
- Expo
- Expo Router
- TypeScript
- React Navigation
- Expo Vector Icons

---

# 🚀 Running the Project

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npx expo start
```

Run on Android:

```bash
npx expo run:android
```

Run on iOS:

```bash
npx expo run:ios
```

---

# 📌 Current Status

## Completed

- Project setup
- Theme system
- UI components
- Home screen
- Location Search
- Ride Type
- Navigation flow
- GitHub integration

---

# 🚧 Upcoming Features

- Ride Timing
- Driver Results
- Ride Lobby
- Driver Profile
- Ride Negotiation
- Anonymous Chat
- Booking Confirmation
- Live Tracking
- Trip History
- Payments
- Notifications
- User Profile

---

# 👥 Team

Project: OnTheWay

Team Members

- Manish
- Sindhu
- Pushpa

---

# 📄 License

This project is currently under active development and intended for educational and product development purposes.
