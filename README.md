# Employee Task Management System

A React application for managing employee tasks with separate dashboards for administrators and employees. Built with **React.js**, **Tailwind CSS**, and LocalStorage for data persistence.


## What This Project Does

This is a task management system where admins can create and assign tasks to employees, and employees can view and manage their assigned tasks. All data is stored locally in the browser, so no backend server is needed.

## Main Features

**For Administrators:**
- Create new tasks with details like title, description, deadline, and category
- Assign tasks to specific employees by name
- View a summary table of all employees and their task statistics

**For Employees:**
- Dashboard showing your current task counts (new, active, completed, failed)
- Visual task cards organized by status
- Color-coded system: Blue (new), Yellow (active), Green (completed), Red (failed)

## Technology Used
- React.js with functional components and hooks
- Tailwind CSS for styling
- Context API for state management
- LocalStorage API for data persistence
- Vite as build tool

## Screenshots

### Admin View
<img width="1919" height="868" alt="image" src="https://github.com/user-attachments/assets/5d9b51b9-5f7c-4f26-9f00-3556522115a5" />


### Employee View
<img width="1917" height="874" alt="image" src="https://github.com/user-attachments/assets/0f36edb0-aea1-4351-be1e-3eba3acb6b73" />


### Task Cards
<img width="272" height="269" alt="image" src="https://github.com/user-attachments/assets/2358ee9c-d2a5-4e83-ba71-ce462781aa39" /> 
<img width="267" height="268" alt="image" src="https://github.com/user-attachments/assets/2bd31c41-dea7-4a5f-a6bf-9f660ba95593" /> 
<img width="268" height="263" alt="image" src="https://github.com/user-attachments/assets/4faa13a7-7f39-4e19-9cca-be1b74760eec" /> 

### Login 
<img width="362" height="358" alt="image" src="https://github.com/user-attachments/assets/882da19b-6dce-40cb-a569-c845b2b5640e" />



## How to Run Locally

**Requirements:**
- Node.js version 14 or higher
- npm or yarn

**Steps:**
```bash
# Clone this repository
git clone https://github.com/yourusername/employee-task-management.git

# Go into the project folder
cd employee-task-management

# Install dependencies
npm install

# Start the development server
npm run dev

```
Open your browser and go to http://localhost:5173

## Login Information -

Admin Account:
```bash
Email: admin@me.com
Password: 123
 ```
Employee Account:
```bash
Email: employee2@example.com, employee3@example.com, employee4@example.com
Password: 12345
 ```
You can add more employees by modifying the LocalStorage data.

## Project Structure

```bash
src/
├── components/
│   ├── Auth/
│   │   └── Login.jsx                    // Login form
│   ├── Dashboard/
│   │   ├── AdminDashboard.jsx          // Admin interface
│   │   └── EmployeeDashboard.jsx       // Employee interface
│   ├── TaskList/
│   │   ├── TaskList.jsx                // Task container
│   │   ├── NewTask.jsx                 // Blue task card
│   │   ├── AcceptTask.jsx              // Yellow task card
│   │   ├── CompleteTask.jsx            // Green task card
│   │   └── FailedTask.jsx              // Red task card
│   └── others/
│       ├── Header.jsx                   // Top navigation
│       ├── CreateTask.jsx               // Task creation form
│       ├── AllTask.jsx                  // Employee table
│       └── TaskListNumbers.jsx          // Statistics cards
├── context/
│   └── AuthProvider.jsx                 // Global state management
├── utils/
│   └── LocalStorage.js                  // Data storage functions
├── App.jsx                              // Main component
└── main.jsx                             // Entry point
 ```
## How It Works

**Admin Side:** 
When you log in as admin, you can create tasks using a form. Enter the task title, description, due date, category, and the employee's first name. When you submit, the task gets added to that employee's task list in LocalStorage. The employee table updates immediately to show the new task count.

**Employee Side:** 
When you log in as an employee, you see your personal dashboard with four colored cards showing your task statistics. Below that, all your tasks appear as cards that you can scroll through horizontally. Each card shows the task details and action buttons based on its status.

**Task Flow:** 
New tasks start with a blue card. When you accept a task, it becomes yellow (active). From there, you can mark it as green (completed) or red (failed). The statistics update automatically as you change task statuses.

## Data Storage
Everything is stored in your browser's LocalStorage. The data structure includes:

- Employee information (name, email, password)
- Task counts for each status
- Individual task details (title, description, date, category, status flags)

Since it uses LocalStorage, your data persists between sessions but is limited to about 5-10MB depending on your browser.

## Things I Learned

- How to implement Context API for managing global state
- Working with LocalStorage for client-side data persistence
- Building reusable React components with props
- Conditional rendering based on different states
- Form handling and validation in React
- Creating responsive layouts with Tailwind CSS

## Known Limitations

- Data is stored locally, so it's device-specific
- Browser cache clearing will delete all data
- No real-time sync between multiple tabs
- Limited storage capacity (~5-10MB)
- No backend means no real user authentication

## Future Plans
Some features I'm considering adding:

- Connect to a backend API (Node.js/Express)
- Add a proper database (MongoDB or PostgreSQL)
- Implement task search and filtering
- Add task priority levels
- Include file attachments for tasks
- Send email notifications for new tasks
- Export task reports as CSV or PDF
- Add task deadline reminders
- Support for task comments

## Contributing
If you want to contribute or suggest improvements, feel free to fork this repository and submit a pull request. All contributions are welcome.

## Contact  

**GitHub:** https://github.com/pseudocode21

**LinkedIn:** https://www.linkedin.com/in/gaurav-singh-135386286/

**Email:** singhgaurav.y@gmail.com

If you have questions or find bugs, open an issue on GitHub.
