# Task Management API

A RESTful API for managing tasks, built with Node.js and Express. Supports full CRUD operations on a collection of tasks.

## Tech Stack
- Node.js
- Express.js

## Features

- Get all tasks
- Get a single task by ID
- Create a new task
- Update an existing task
- Delete a task

### Installation
1. Clone the repo:
git clone https://github.com/Shaquillew93/Task-Management-API.git

2. Navigate into the project folder:
cd Task-Management-API

3. Install dependencies:
npm install

4. Start the servers:
node server.js

5. Server runs at http://localhost:3000

## API Endpoints

| Method | Endpoint   | Description           |
| GET    | /tasks     | Get all tasks         |
| GET    | /tasks/:id | Get a task by ID      |
| PUT    | /tasks/:id | Update a tasks        |
| POST   | /tasks     | Create a new task     | 
| Delete | /tasks/:id | Delete a tasks        |

## Example Request Body (POST / PUT)
{
    "title": "Going to the gym",
    "status": "pending"
}

## Notes

- Data is stored in memory and resets when the server restarts
- Status defaults to "pending" if not provided on creation