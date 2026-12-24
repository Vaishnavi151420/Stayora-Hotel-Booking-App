# Stayora – Hotel Booking Website

Stayora is a hotel booking web application built using React and Vite. It provides a user-friendly interface to explore destinations, browse hotels, view room details, and manage bookings.

## Tech Stack
- **Frontend:** React.js, JavaScript
- **Build Tool:** Vite
- **Styling:** HTML, CSS, Bootstrap 5
- **Routing:** React Router DOM
- **Forms & Validation:** Formik, Yup
- **Icons:** React Icons
- **State Management:** React Context API
- **API Integration:** Axios / Fetch API
- **Mock Backend:** JSON Server

## Prerequisites

Before running the project, make sure you have installed:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (comes with Node.js)
- Git

Verify the installation:

```bash
node -v
npm -v
```

## Installation & Setup
## Installation & Setup

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project folder**

```bash
cd Stayora
```

**3. Install all project dependencies**

```bash
npm install
```

This installs all dependencies listed in `package.json`.

**4. Install required packages (only if they are not already included in package.json)**

```bash
npm install react-router-dom bootstrap axios formik yup
```

**5. Install React Icons**

```bash
npm install react-icons
```

**6. Install Chatbot dependencies (if used in the project)**

```bash
npm install @chatscope/chat-ui-kit-react @chatscope/chat-ui-kit-styles
```

**7. Install JSON Server**

```bash
npm install -D json-server
```

**8. Start the JSON Server**

```bash
npx json-server db.json --port 3000
```

**9. Start the React development server**

Open another terminal in the project folder:

```bash
npm run dev
```

The application will run at:

```text
http://localhost:5173/
```

JSON Server will run at:

```text
http://localhost:3000/
```

Keep both terminals running while using the application.
