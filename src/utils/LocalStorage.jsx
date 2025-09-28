const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "e@e.com",
    password: "12345",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        tasktitle: "Build Login Page",
        taskDescription: "Create login UI with email and password validation",
        taskDate: "2025-09-20",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        tasktitle: "Fix Navbar Bug",
        taskDescription: "Resolve alignment issue in navbar component",
        taskDate: "2025-09-21",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        tasktitle: "Write Unit Tests",
        taskDescription: "Add test cases for auth reducer",
        taskDate: "2025-09-23",
        category: "Testing",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 2,
    firstName: "Vihaan",
    email: "employee2@example.com",
    password: "12345",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        tasktitle: "Design Dashboard",
        taskDescription: "Create Figma design for Admin Dashboard",
        taskDate: "2025-09-19",
        category: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        tasktitle: "Implement Dark Mode",
        taskDescription: "Add dark mode toggle using Tailwind",
        taskDate: "2025-09-22",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 3,
    firstName: "Ishaan",
    email: "employee3@example.com",
    password: "12345",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 0,
      failed: 1,
    },
    tasks: [
      {
        tasktitle: "Setup API",
        taskDescription: "Configure base API routes with Express",
        taskDate: "2025-09-18",
        category: "Backend",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
      {
        tasktitle: "Optimize Images",
        taskDescription: "Compress images for faster loading",
        taskDate: "2025-09-25",
        category: "Performance",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        tasktitle: "Add Search Feature",
        taskDescription: "Implement search for employee records",
        taskDate: "2025-09-26",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 4,
    firstName: "Aditya",
    email: "employee4@example.com",
    password: "12345",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        tasktitle: "Update Docs",
        taskDescription: "Document API endpoints with Swagger",
        taskDate: "2025-09-15",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        tasktitle: "Create Landing Page",
        taskDescription: "Design and implement company landing page",
        taskDate: "2025-09-24",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 5,
    firstName: "Kabir",
    email: "employee5@example.com",
    password: "12345",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        tasktitle: "Setup CI/CD",
        taskDescription: "Configure GitHub Actions for deployment",
        taskDate: "2025-09-17",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        tasktitle: "Create Contact Form",
        taskDescription: "Build and validate contact form in React",
        taskDate: "2025-09-21",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        tasktitle: "Fix Footer Links",
        taskDescription: "Correct broken links in footer",
        taskDate: "2025-09-23",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },
];

const admin = {
  id: 1,
  email: "admin@example.com",
  password: "12345",
  firstName: "Kabir",
};

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};
export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  return { employees, admin };
};
