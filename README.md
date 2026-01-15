# 🎓 Academic Excellence College Website

A modern, responsive college website built with **React** and **SCSS**, designed to showcase academic offerings, manage student applications, registrations, and provide essential information for prospective and current students.

---

## 📌 Project Overview

The **Academic Excellence College Website** is a frontend-focused academic platform that simulates a real South African college system. It provides a seamless user experience across desktop and mobile devices and follows modern UI/UX practices used by higher education institutions.

This project currently focuses on **frontend functionality only**, with mock data and simulated workflows. It is structured to allow easy backend integration in the future.

---

## 🚀 Features

### 🏫 General

* Fully responsive design (desktop, tablet, mobile)
* Purple-themed professional academic UI
* Mobile-friendly navigation with hamburger menu
* Smooth animations and user feedback

### 🧭 Navigation

* Responsive navbar with:

  * Click-outside & scroll-to-close behavior (mobile)
  * React Router navigation
* Important blinking **DEADLINES** call-to-action

### 📚 Faculties & Courses

* Faculty listing in tabular format
* Course listings per faculty
* Course detail view with:

  * NQF levels (4–6)
  * Intended audience
  * Admission requirements
  * Duration
  * Curriculum tables (credits, semester/year)

### 🏫 Campuses

* Four South African campuses
* Campus cards with hover effects
* Modal-based campus details
* Faculty display per campus

### 📝 Applications

* Multi-step online application form:

  * Personal Information
  * Educational Details
  * Course Selection
* Progress bar indicator
* Validation per step
* Mock submission with animation and success feedback

### 🧾 Registration

* Student registration form:

  * Student number & full names
  * Course selection
  * Module selection
* Automatic fee calculation
* Mock banking details
* Submission animation and success confirmation

### 📊 Status Checking

* Application status checker
* Mock statuses:

  * Pending
  * Approved
  * Rejected
* Loading animation and professional status display

### 💰 Study Fees

* Faculty-based fee breakdown
* Registration fees
* Monthly & yearly estimates
* Responsive table layout
* Apply navigation call-to-action

### ⏳ Deadlines

* Application deadlines
* Registration deadlines
* Registration fee end dates
* Countdown timers for each deadline

### 📞 Contact

* Campus-specific contact details
* Dedicated application & registration contact information
* Responsive card layout

---

## 🛠️ Tech Stack

* **React**
* **React Router DOM**
* **SCSS (Sass)**
* **React Icons**
* **JavaScript (ES6+)**

---

## 📁 Project Structure (Simplified)

```bash
src/
│── components/
│   ├── Navbar.jsx
│   ├── Countdown.jsx
│   └── ...
│
│── data/
│   ├── faculties.js
│   ├── coursesData.js
│   └── campuses.js
│
│
│
│── App.jsx
│── main.jsx
```

---

## ▶️ Getting Started

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Run the Project

```bash
npm run dev
```

### 3️⃣ Build for Production

```bash
npm run build
```

---

## 📌 Notes

* This project is **frontend-only**.
* All submissions, statuses, and calculations are **mocked**.
* Designed for easy backend integration (Node, Firebase, Java, etc.).

---

## 🔮 Future Enhancements

* Backend integration (applications, registration, payments)
* Admin dashboard
* File uploads (ID, results, proof of payment)
* Email & SMS notifications
* PDF generation for invoices & confirmations
* Role-based authentication (Admin / Student)

---

## 👨‍💻 Author

**Thapelo Lebea**
**thapelolebea@gmail.com**
**0734180319**
Aspiring Full-Stack Developer
South Africa 🇿🇦

---

## 📄 License

This project is for educational and portfolio purposes.

---

