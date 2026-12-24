# Stayora – Hotel Booking Website

Stayora is a hotel booking web application developed using React.js and Vite. It allows users to explore travel destinations, browse hotels, view room details, and manage their bookings through a simple and user-friendly interface.

## Tech Stack

- **Frontend:** React.js, JavaScript
- **Build Tool:** Vite
- **Styling:** HTML5, CSS3, Bootstrap 5
- **Routing:** React Router DOM
- **Forms & Validation:** Formik, Yup
- **Icons:** React Icons
- **State Management:** React Context API
- **API Integration:** Axios / Fetch API
- **Mock Backend:** JSON Server

## Prerequisites

Make sure the following are installed on your system before running the project:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (included with Node.js)
- Git

Verify the installation:

```bash
node -v
npm -v
git --version
```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Vaishnavi151420/Stayora-Hotel-Booking-App.git
```

### 2. Navigate to the Project Directory

```bash
cd Stayora-Hotel-Booking-App
```

### 3. Install Project Dependencies

```bash
npm install
```

This command installs all dependencies listed in the `package.json` file.

### 4. Install JSON Server

If JSON Server is not already included in the project dependencies, install it using:

```bash
npm install -D json-server
```

### 5. Install Additional Dependencies (Only If Missing)

If any of these packages are not already listed in `package.json`, install them using:

```bash
npm install react-router-dom bootstrap axios formik yup react-icons
```

For the chatbot:

```bash
npm install @chatscope/chat-ui-kit-react @chatscope/chat-ui-kit-styles
```

## Running the Project

The project requires two development servers to run simultaneously.

### 1. Start JSON Server (Mock Backend)

Open a terminal in the project directory and run:

```bash
npx json-server db.json --port 3000
```

JSON Server will start at:

```text
http://localhost:3000
```

### 2. Start the React Development Server

Open a second terminal in the same project directory and run:

```bash
npm run dev
```

The React application will be available at:

```text
http://localhost:5173/
```

**Note:** Keep both terminals running while using the application.

## Production Build

To create an optimized production build, run:

```bash
npm run build
```

The generated production files will be available in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Repository

GitHub: https://github.com/Vaishnavi151420/Stayora-Hotel-Booking-App

---

**Stayora – Discover. Explore. Stay.**
