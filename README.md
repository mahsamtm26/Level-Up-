# 🚀 Strategic OS – Goal & KPI Management System

A powerful productivity system built with Zustand for managing Goals, KPIs, Tasks, and Focus Sessions with weighted progress calculation and persistent storage.

---

## 📌 Overview

Strategic OS is a state-driven productivity management system that allows users to:

- Create and manage strategic goals
- Attach weighted KPIs to goals
- Track tasks linked to goals
- Calculate real-time progress using weighted formulas
- Log activity automatically
- Track focus sessions
- Persist data using localStorage

The entire system is powered by Zustand with middleware persistence.

---

## 🧠 Core Concepts

### 🎯 Goals
- Each goal has:
  - Progress tracking
  - Linked KPIs
  - Subtasks
  - Deadline
  - Pin feature
  - Status tracking

### 📊 KPIs (Weighted & Multi-Connected)
- KPIs can:
  - Have custom weights
  - Be linked to multiple goals
  - Automatically update goal progress
  - Increment / Decrement values
  - Calculate weighted average progress

### ✅ Tasks
- Linked optionally to goals
- Automatic progress recalculation
- Activity logging when completed

### ⏱ Focus Sessions
- Track deep work sessions
- Stored with timestamp
- Can be used for productivity analytics

---

## 🛠 Tech Stack

- React
- Zustand
- Zustand Persist Middleware
- JavaScript (ES6+)
- LocalStorage API

---

## ⚙️ Key Features

- 🔥 Weighted KPI Progress Calculation
- 📈 Automatic Goal Progress Recalculation
- 🧩 Multi-layer State Management
- 💾 Persistent State (localStorage)
- 📝 Activity Logging System
- 🎯 Goal Pinning System
- 🌓 Theme Support (data-theme switching)
- 📊 Efficiency Score Algorithm

---

## 🧮 Efficiency Formula

The system calculates overall productivity score based on:

- 50% Goals Progress
- 30% KPI Completion
- 20% Task Completion

Final Score:
Efficiency = (GoalScore × 0.5) + (KpiScore × 0.3) + (TaskScore × 0.2)

