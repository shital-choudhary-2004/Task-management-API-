# Task Managenment RESt API

## Project Description
A simple RESTFUL API built using Node.js and Express.js to manage tasks.

## Technologies Used 
-Node.js
-Express.js
-Postman

## Installation
1. Clone or download the project.
2. Open the project Folder.
3. Run.

```bash 
npm install ```

4. Strat the server:
``` bash node server.js
```
Server runs on: http://localhost:3000

#API Endpoints
|Method |EndPoint |Description|
|----|----|-----|
|GET |/tasks | Get all tasks|
|GET | /tasks/:id| Get task by id|
|
|POST|/tasks |Create task|
|PUT | /tasks/:id |Update task |
|DELETE | /tasks/:id |Delete task |

## testing
All APIs are tested using Postman.

## Data Storage 
Tasks are stored in an in-memory array.
