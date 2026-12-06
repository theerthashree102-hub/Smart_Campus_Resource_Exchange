# Smart Campus Resource Exchange (Full-Stack MERN Project)

A unique campus-sharing platform where students can list reusable items (calculators, lab coats, books, tools, sports equipment) for lending, borrowing, or donation.

## Technology
- Frontend: React
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- API testing: Postman

## Features
- Create an item listing
- View all listings and view one listing
- Update a listing using PUT (full update)
- Partially update a listing using PATCH
- Delete a listing
- Search/filter by category and availability
- MongoDB persistence
- React frontend connected to Express API
- Ready-to-import Postman collection

## 1. Install the required software (Windows)

### Node.js
1. Open https://nodejs.org/
2. Download the **LTS** version.
3. Run the installer and keep the default options.
4. Open Command Prompt and verify:
   ```bash
   node -v
   npm -v
   ```

### MongoDB Community Server
1. Open https://www.mongodb.com/try/download/community
2. Select Windows, the current version, and MSI.
3. Run the installer.
4. Choose **Complete** installation.
5. If offered, select **Install MongoDB as a Service**.
6. MongoDB Compass is useful for viewing the database; select it in the installer if available, or install it from https://www.mongodb.com/products/tools/compass
7. Open MongoDB Compass and connect using:
   `mongodb://127.0.0.1:27017`
8. The project uses database `campus_resource_exchange`. It will be created automatically after the first successful insert.

### Postman
1. Open https://www.postman.com/downloads/
2. Download Postman for Windows and install it.
3. Sign in or create a free account if prompted (you can also use the available lightweight/local option).
4. Open Postman.
5. Choose **Import** and select `postman/Smart_Campus_Resource_Exchange.postman_collection.json`.
6. The collection contains ready-made GET, POST, PUT, PATCH and DELETE requests.

## 2. Open the project in VS Code
1. Extract the ZIP file.
2. Open VS Code.
3. Select **File > Open Folder** and choose `Smart_Campus_Resource_Exchange`.
4. Open **Terminal > New Terminal**.

## 3. Start the backend
In the VS Code terminal:
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` (in VS Code, right-click the file > Copy/Paste, then rename the copy to `.env`).
The default `.env` is:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/campus_resource_exchange
```
Start the backend:
```bash
npm run dev
```
Expected messages:
- `MongoDB connected`
- `API server running at http://localhost:5000`

Test in a browser: `http://localhost:5000/api/health`

Keep this terminal running.

## 4. Start the frontend
Open a **second** VS Code terminal:
```bash
cd frontend
npm install
npm start
```
React opens at `http://localhost:3000`.

## 5. Test every API in Postman
Make sure MongoDB and the backend are running. Import the collection file. The collection uses:
`http://localhost:5000/api/items`

### API endpoints
| Operation | Method | URL | Purpose |
|---|---|---|---|
| Get all items | GET | `/api/items` | List all resources |
| Get one item | GET | `/api/items/:id` | Fetch one resource |
| Create item | POST | `/api/items` | Add a resource |
| Full update | PUT | `/api/items/:id` | Replace editable fields |
| Partial update | PATCH | `/api/items/:id` | Change selected fields |
| Delete | DELETE | `/api/items/:id` | Remove a resource |

### Suggested Postman testing order
1. **Create item** (POST). The response includes an `_id`.
2. Copy the `_id` value.
3. In the collection's **Variables** tab, set `itemId` to that value.
4. Run **Get all items** and **Get one item**.
5. Run **Full update (PUT)**.
6. Run **Partial update (PATCH)**.
7. Run **Delete** last.

The collection also includes example request bodies. For POST/PUT/PATCH, use **Body > raw > JSON** if you edit a request manually.

## 6. MongoDB Compass
1. Open Compass.
2. Connect to `mongodb://127.0.0.1:27017`.
3. Refresh the databases list.
4. Open `campus_resource_exchange` > `items` to see saved documents.

## Troubleshooting
- **`ECONNREFUSED 127.0.0.1:27017`**: MongoDB service is not running. Start the MongoDB Server service from Windows Services, then restart the backend.
- **`Cannot find module`**: Run `npm install` inside the exact `backend` or `frontend` folder.
- **Port 5000 already in use**: Change `PORT` in `backend/.env`.
- **Frontend cannot connect**: Confirm backend is running at port 5000.
- **MongoDB Compass is empty**: Create an item from the React app or Postman first, then refresh Compass.

## Project structure
```text
Smart_Campus_Resource_Exchange/
├── backend/
│   ├── config/db.js
│   ├── controllers/itemController.js
│   ├── models/Item.js
│   ├── routes/itemRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/index.html
│   ├── src/App.js
│   ├── src/App.css
│   ├── src/index.js
│   └── package.json
├── postman/Smart_Campus_Resource_Exchange.postman_collection.json
└── README.md
```
