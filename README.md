# MERN Stack Tutorial

A code-along with The Net Ninja as part of week 13 of my web development bootcamp.

My goal is to bring together what I have learned about backend and frontend development and better understand how they work together.

- [Original course repository](https://github.com/iamshaunjp/MERN-Stack-Tutorial)
- [Net Ninja course](https://www.netninja.dev/p/mern-stack-tutorial)

---

## Getting Started

### Prerequisites

- Node.js 22.22.0 or newer, with npm
- Git
- A MongoDB Atlas cluster with a database user and IP access configured

### Installation

Clone the repository:

```bash
git clone https://github.com/stinie/mern-stack-tutorial.git
cd mern-stack-tutorial
```

Install the backend and frontend dependencies:

```bash
cd backend
npm ci
cd ../frontend
npm ci
cd ..
```

### Backend Configuration

From the repository root, copy the environment template:

```bash
cp backend/.env.example backend/.env
```

Configure `backend/.env` with your MongoDB Atlas connection details:

```dotenv
PORT=4000
MONGO_URI=mongodb+srv://<db_username>:<db_password>@<cluster_address>/<database_name>?retryWrites=true&w=majority
```

Replace the placeholders with your own database credentials and connection details.

Keep port `4000` to match the Vite development proxy.

For more information, see the [MongoDB Atlas connection documentation](https://www.mongodb.com/docs/atlas/connect-to-database-deployment/).

### Running the Backend

From the repository root:

```bash
cd backend
npm run dev
```

The backend starts at http://localhost:4000 after successfully connecting to MongoDB.

The workout API is available at http://localhost:4000/api/workouts.

### Running the Frontend

Open a second terminal and, from the repository root, run:

```bash
cd frontend
npm run dev
```

Open http://localhost:3000 in your browser.

Keep both terminals running. Vite forwards requests beginning with `/api` to the backend on port `4000`, preserving the full request path.


## Introduction & Backend API

### 01 — What is the MERN Stack?

June 15, 2022 · 7:04

https://www.youtube.com/watch?v=98BzS5Oz5E4

An introduction to MongoDB, Express, React and Node.js, and how they work together to build a full-stack application.

### 02 — Express App Setup

June 15, 2022 · 15:30

https://www.youtube.com/watch?v=8DploTqLstE

Setting up the Express backend, configuring environment variables, creating a first API route, introducing middleware and testing requests with Postman.

### 03 — Express Router & API Routes

June 16, 2022 · 13:37

https://www.youtube.com/watch?v=Ll6knx7sFis

Organising API routes with Express Router, setting up CRUD endpoints, introducing JSON middleware and testing requests with Postman.

**Learning note:** As I had already worked with the Postman app, I took this opportunity to explore API testing from the command line using both Postman CLI and `curl`.

### 04 — MongoDB Atlas & Mongoose

June 17, 2022 · 8:48

https://www.youtube.com/watch?v=s0anSjEeua8

Setting up a MongoDB Atlas database, introducing Mongoose, configuring the database connection through environment variables and starting the Express server only after a successful database connection.

### 05 — Models & Schemas

June 20, 2022 · 12:42

https://www.youtube.com/watch?v=O8IipcpTmYU

Defining Mongoose schemas and models, configuring required fields and automatic timestamps, creating workout documents and testing schema validation.

### 06 — Controllers (Part 1)

June 21, 2022 · 14:31

https://www.youtube.com/watch?v=oEHHjs1UVXQ

Separating controller logic from API routes, implementing functions to create and retrieve workouts, sorting documents by creation date and validating MongoDB ObjectIds.

**Learning note:** Although Part 1 covers only creating and retrieving workouts, I wanted to explore all five controller functions myself, including deleting and updating workouts, before continuing with Part 2.

### 07 — Controllers (Part 2)

June 22, 2022 · 9:04

https://www.youtube.com/watch?v=MwiyQsWSlc0

Implementing controllers for deleting and updating workouts, validating MongoDB ObjectIds, handling partial updates and testing the remaining CRUD endpoints with Postman.

**Learning note:** I prefer receiving the updated document rather than the original document after an update. I therefore chose to use `returnDocument: "after"`, so I can immediately see the result of my changes in the API response.

## Frontend React Application

### 08 — Making a React App

June 23, 2022 · 9:46

https://www.youtube.com/watch?v=bx4nk7kBS10

Setting up the React frontend, configuring React Router, creating the Home page and a reusable Navbar component, and applying base styles.

**Learning notes:**

- Using Vite instead of Create React App.
- Configuring the API proxy in `vite.config.js` and setting the frontend port to 3000 to match the tutorial.
- Using `react-router` instead of `react-router-dom`.
- Configuring Prettier to retain semicolons while becoming familiar with single quotes.
- Revisiting why Vite expects `.jsx` rather than `.js` for files containing JSX.
- Revisiting client-side navigation with `Link` and why components using it must be inside `BrowserRouter`.

### 09 — Fetching Data from the API

June 24, 2022 · 14:07

https://www.youtube.com/watch?v=MEab_a19ZGk

Fetching workout data from the backend API using `useEffect` and `useState`, understanding cross-origin requests, and displaying workouts through a reusable WorkoutDetails component.

**Learning notes:**

- Reinforcing my understanding of `useEffect` and the empty dependency array.
- Revisiting short-circuit evaluation (`&&`) to prevent iterating over data before it is available.
- Understanding CORS (Cross-Origin Resource Sharing) and how the Vite development proxy avoids cross-origin requests during development.
- Understanding how the proxy forwards requests matching the `/api` prefix while preserving the full request path.

### 10 — New Workout Form

June 27, 2022 · 15:53

https://www.youtube.com/watch?v=tRmeik-IpUQ

Creating a controlled React form, submitting workout data to the API using POST requests, handling error responses and resetting the form after successful submission.

### 11 — Adding React Context

June 28, 2022 · 26:30

https://www.youtube.com/watch?v=NKsVV7wJcDM

Managing shared workout state with React Context and `useReducer`, creating a custom context hook and dispatching actions to keep the UI in sync with the database without refetching data.

**Learning notes:**

- Reinforcing my understanding of named and default exports.
- Choosing to group exports at the end of each file for a clearer overview, rather than exporting declarations individually.
- Revisiting React Context and understanding how it helps avoid prop drilling.
- Exploring the relationship between Context, `useReducer`, `dispatch` and custom hooks.
- Recognising that keeping frontend state in sync with the database and sharing state between components are two separate concerns.
- Discovering that React Context is an architectural choice rather than a requirement for keeping the UI up to date.

**💡 Still waiting for the aha moment**

This lesson introduces several concepts at once: keeping frontend state in sync with the database, React Context, `useReducer` and custom hooks.

Although the implementation works, I don't yet fully understand how these concepts relate to each other or why this particular architecture was chosen over a simpler alternative.

I would have appreciated a clearer distinction between the problems being solved and the reasons for choosing each solution.

### 12 — Deleting Data

June 29, 2022 · 6:30

https://www.youtube.com/watch?v=TcWmmJUG5K4

Implementing workout deletion through the API and updating the shared workout state using the `DELETE_WORKOUT` action and the `filter()` method.

**Learning notes:**

- Revisiting `useReducer` and understanding that React calls the reducer function when an action is dispatched.
- Using more descriptive names (`workoutState` and `workoutDispatch`) to make the connections between the reducer, Context Provider and consuming components easier to follow.
- Renaming the reducer parameters to `currentWorkoutState` and `workoutAction` to make the origin and flow of data more explicit.
- Reinforcing my understanding of action types, payloads and immutable state updates using `filter()`.
- Debugging a mismatch between the backend response and the data expected by the frontend reducer.

**💡 A discovery — The action payload**

While implementing workout deletion, I discovered that the workout was successfully deleted from the database but remained visible in the frontend until I refreshed the page.

I traced the problem back to Lesson 07. Unlike the tutorial, my backend returns a success message rather than the deleted workout document.

The reducer expects an `_id` in the action payload, which my API response does not contain. Instead of changing the backend, I chose to pass the workout ID directly from the existing `workout` prop.

This helped me understand that the action payload does not have to be the API response. I can decide what data to pass based on what the reducer actually needs.

### 13 — Handling Error Responses

July 1, 2022 · 8:24

https://www.youtube.com/watch?v=AWFwioQdjrg

Implementing backend validation for required fields, returning user-friendly error responses and using local React state to conditionally highlight incomplete form fields.

**Learning note:** While revisiting the backend controller, I took the opportunity to document my discovery from Lesson 12, connecting the DELETE API response to the frontend action payload. I also added a note about the potential limitation of falsy checks when validating numeric fields.

### 14 — Finishing Touches

July 1, 2022 · 7:52

https://www.youtube.com/watch?v=Hwsj5iS-rA0

Adding Material Icons, formatting workout timestamps using `date-fns` and resolving the `useEffect` dependency warning.

**Learning notes:**

- Discovering Google Material Symbols and how to integrate them through an external stylesheet.
- Exploring the `date-fns` library for human-readable date and time formatting.
- Reinforcing my understanding of the `useEffect` dependency array and the stable identity of the dispatch function returned by `useReducer`.
- Discovering how a project-level `.prettierrc` configuration helps maintain a consistent coding style across the project.
- Intentionally separating global styles (`index.css`) from application-specific styles (`App.css`), unlike the tutorial, for a clearer separation of responsibilities.

**💡 A discovery — The database name**

While preparing the installation instructions, I discovered that the MongoDB cluster name and the database name are two separate things.

The cluster name is part of the cluster address, whereas the database name is specified after the forward slash in the connection URI.

I had not explicitly specified a database name in my original connection string. I took this opportunity to make the database name explicit and align the structure of my `.env` and `.env.example` files with the installation instructions in this README.

After making the change, I verified that the application still works.