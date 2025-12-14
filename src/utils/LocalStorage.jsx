const employees = [
  {
    id: 1,
    firstname: "Aarav",
    email: "employee1@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        title: "Prepare Monthly Sales Report",
        description: "Compile and analyze sales data for October.",
        date: "2025-11-10",
        category: "Reporting",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Update CRM Records",
        description: "Ensure all client information is up-to-date in the CRM system.",
        date: "2025-11-07",
        category: "Data Management",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Attend Product Training",
        description: "Participate in the online training for new product features.",
        date: "2025-11-15",
        category: "Training",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
    ],
  },

  {
    id: 2,
    firstname: "Vivaan",
    email: "employee2@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        title: "Design Landing Page",
        description: "Create a responsive design for the upcoming campaign page.",
        date: "2025-11-08",
        category: "Design",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Fix UI Bugs",
        description: "Resolve navigation and layout issues on the homepage.",
        date: "2025-11-06",
        category: "Development",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Code Review",
        description: "Review the new feature pull requests from teammates.",
        date: "2025-11-09",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Optimize Images",
        description: "Compress and optimize images for faster load times.",
        date: "2025-11-11",
        category: "Performance",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },

  {
    id: 3,
    firstname: "Ishaan",
    email: "employee3@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        title: "Customer Feedback Analysis",
        description: "Analyze survey results and summarize insights.",
        date: "2025-11-05",
        category: "Research",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Update Marketing Deck",
        description: "Revise slides to include Q3 results and upcoming goals.",
        date: "2025-11-09",
        category: "Marketing",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Social Media Plan",
        description: "Draft a 2-week content schedule for LinkedIn and Instagram.",
        date: "2025-11-12",
        category: "Marketing",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
    ],
  },

  {
    id: 4,
    firstname: "Advik",
    email: "employee4@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        title: "Database Backup",
        description: "Perform scheduled backup for user data.",
        date: "2025-11-06",
        category: "IT",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Server Maintenance",
        description: "Check and update server packages for security compliance.",
        date: "2025-11-08",
        category: "IT",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "API Documentation",
        description: "Update the internal documentation for new endpoints.",
        date: "2025-11-10",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Debug Authentication Issue",
        description: "Investigate login timeout problem reported by QA.",
        date: "2025-11-09",
        category: "Development",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },

  {
    id: 5,
    firstname: "Reyansh",
    email: "employee5@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 2,
      failed: 1,
    },
    tasks: [
      {
        title: "Organize Team Meeting",
        description: "Schedule and plan the upcoming project sync meeting.",
        date: "2025-11-07",
        category: "Management",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        title: "Budget Review",
        description: "Analyze department expenses and update financial sheet.",
        date: "2025-11-11",
        category: "Finance",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Vendor Follow-up",
        description: "Call suppliers to confirm shipment timelines.",
        date: "2025-11-06",
        category: "Operations",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Project Plan Update",
        description: "Revise milestones for Q4 deliverables.",
        date: "2025-11-12",
        category: "Project Management",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
      {
        title: "Team Performance Review",
        description: "Prepare report summarizing individual performance metrics.",
        date: "2025-11-13",
        category: "HR",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
    ],
  },
];


const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123",
  }
];


export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () => {
        const employees = JSON.parse(localStorage.getItem('employees'))
        const admin = JSON.parse(localStorage.getItem('admin'))

       return{employees,admin}
}