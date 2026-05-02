const employee = [
  {
    id: 1,
    firstName: "Amit",
    email: "employee1@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        title: "Fix login bug",
        description: "Resolve issue with login authentication",
        date: "2026-04-18",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        title: "Update dashboard UI",
        description: "Improve responsiveness of dashboard",
        date: "2026-04-19",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        title: "Write API docs",
        description: "Document all backend endpoints",
        date: "2026-04-15",
        category: "Documentation"
      }
    ]
  },
  {
    id: 2,
    firstName: "Priya",
    email: "employee2@example.com",
    password: "123",
    taskCount: {
      active: 3,
      newTask: 1,
      completed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        title: "Design landing page",
        description: "Create UI for landing page",
        date: "2026-04-18",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        title: "Fix CSS issues",
        description: "Resolve styling bugs in navbar",
        date: "2026-04-14",
        category: "Frontend"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        title: "Optimize images",
        description: "Compress images for faster load",
        date: "2026-04-20",
        category: "Performance"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        title: "Add animations",
        description: "Implement smooth transitions",
        date: "2026-04-21",
        category: "UI/UX"
      }
    ]
  },
  {
    id: 3,
    firstName: "Rahul",
    email: "employee3@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        title: "Setup database",
        description: "Initialize MongoDB collections",
        date: "2026-04-18",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        title: "Create API routes",
        description: "Build CRUD APIs",
        date: "2026-04-16",
        category: "Backend"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        title: "Implement auth",
        description: "Add JWT authentication",
        date: "2026-04-22",
        category: "Security"
      }
    ]
  },
  {
    id: 4,
    firstName: "Neha",
    email: "employee4@example.com",
    password: "123",
    taskCount: {
      active: 3,
      newTask: 1,
      completed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        title: "Test payment gateway",
        description: "Verify payment integration",
        date: "2026-04-18",
        category: "Testing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        title: "Write test cases",
        description: "Prepare unit test scenarios",
        date: "2026-04-19",
        category: "QA"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        title: "Bug reporting",
        description: "Report UI bugs",
        date: "2026-04-15",
        category: "QA"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        title: "Regression testing",
        description: "Test after bug fixes",
        date: "2026-04-23",
        category: "Testing"
      }
    ]
  },
  {
    id: 5,
    firstName: "Arjun",
    email: "employee5@example.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        title: "Deploy app",
        description: "Deploy project to production",
        date: "2026-04-18",
        category: "DevOps"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        title: "Setup CI/CD",
        description: "Configure pipelines",
        date: "2026-04-13",
        category: "DevOps"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        title: "Monitor logs",
        description: "Check server logs regularly",
        date: "2026-04-20",
        category: "Maintenance"
      }
    ]
  }
];

const admin=[
  {
    "id": 1,
    "email": "admin1@example.com",
    "password": "123"
  }
]
export const setlocalstorage=()=>{
    // Only initialize localStorage if it's empty
    if(!localStorage.getItem("employees")){
        localStorage.setItem("employees",JSON.stringify(employee))
    }
    if(!localStorage.getItem("admin")){
        localStorage.setItem("admin",JSON.stringify(admin))
    }
}
export const getlocalstorage=()=>{
   const employees=JSON.parse(localStorage.getItem("employees"));
   const admin=JSON.parse(localStorage.getItem("admin"));
   return {employees,admin}
}