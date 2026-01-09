# Zettelwerk

[tsɛtl̩vɛʁk] - Just another shopping list application.
But this one is specially. It was created to show of my skills in
- TypeScript
- React
- node.js
- Express
- MongoDB

## Features

- Create, Read, Update, Delete (CRUD) operations for shopping list items

## Technologies Used

- Frontend: React, TypeScript, Vite
- Backend: Node.js, Express, TypeScript
- Database: MongoDB

## Prerequisites

- Node.js (24.12)
- MongoDB
    - e.g with Docker: `docker run --name zettel_mongodb -d -p 27017:27017 -v zettel_mongodb:/data/db mongodb/mongodb-community-server:latest`
    - add a db called "zettel"
    - add a collection called "items"


## Installation

### backend
1. Navigate to the `backend` directory: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file in the `backend` directory with the following content:
    ```
    MONGO_DB_URL=mongodb://127.0.0.1/zettel';
    PORT=3000
    ```
4. Start the server: `npm run dev`

### frontend
1. Navigate to the `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open your browser and go to `http://localhost:5173` to access the application.



