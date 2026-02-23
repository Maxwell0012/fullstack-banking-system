# JLM Bank 🏦

A modern, full-stack banking web application designed with a focus on user experience, secure transactions, and accessibility. This project features a robust Java Spring Boot backend integrated with a dynamic React.js frontend.

## ✨ Key Features

* **Secure Authentication:** Fully functional registration and login system utilizing base64 encoded token-based authentication and persistent local storage.
* **Interactive Dashboard:** Real-time account balance tracking and transaction history.
* **Voice-Controlled Banking:** Built-in Web Speech API integration allowing users to execute commands completely hands-free.
* **Core Banking Operations:** Seamlessly deposit, withdraw, and transfer funds between accounts.
* **Shadow Mode:** A controlled banking environment designed for teens with parental oversight capabilities (Yet to be developed).
* **Responsive UI:** Custom-built, fully responsive interface with modern CSS gradients and fluid animations.

## 🛠️ Tech Stack

**Frontend:**
* React.js (v19)
* React Router DOM (v7) for client-side routing
* Context API for global state management
* Web Speech API for voice recognition
* Vanilla CSS3

**Backend:**
* Java 
* Spring Boot
* Spring Security (CORS and Authentication)
* RESTful API Architecture

## 🚀 How to Run Locally

To get a local copy up and running on your machine, follow these steps.

### 1. Backend Setup
1. Open the `backend` folder in IntelliJ IDEA (or your preferred Java IDE).
2. Allow Maven/Gradle to resolve dependencies.
3. Run the Spring Boot application (defaults to `http://localhost:8080`).

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install NPM packages:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
The application will open automatically in your browser at `http://localhost:3000`.

## 👥 Meet the Team

This project was developed collaboratively by a team of three:

* **Maxwell B** - [GitHub Profile](https://github.com/Maxwell0012)
* **Joyel Agastin A** - [GitHub Profile](https://github.com/joyelaagastin-sudo)
* **Lokapradip S** - [GitHub Profile](https://github.com/lokapradip)

---
*Disclaimer: JLM Bank is a mock financial application developed strictly for portfolio demonstration. It is not a real bank, does not process real transactions, and should not be used with real Aadhar or financial data.*