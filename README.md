# Task Manager

A simple full-stack task manager built using Node.js, Express, and vanilla JavaScript.

## Setup and Run

1. Install dependencies
   npm install

2. Start the server
   node server.js

3. Open in browser
   http://localhost:3000

## Features

* Add, view, edit, and delete tasks
* Mark tasks as completed using checkbox
* Filter tasks (completed / pending)
* Displays creation and completion time

## Assumptions and Trade-offs

* Data is stored in memory, so tasks are lost when the server restarts
* No database is used to keep the implementation simple
* Basic UI is used instead of advanced design to focus on functionality
* No authentication is implemented as it was not required
