TaskFlow is a React + Tailwind CSS based web application designed to streamline task assignment and tracking within an organization. It provides separate portals for Admin and Employees, enabling efficient task management and workflow visibility.

📌 Features

👨‍💼 Admin Portal
 .Assign tasks to any employee
 .View all assigned tasks
 .Monitor task status (Accepted / Rejected / Completed)
 
👩‍💻 Employee Portal
 .View assigned tasks
 .Accept or reject tasks
 .Mark tasks as completed
 .Track all personal tasks in one place

 
💾 Data Management

 .Uses LocalStorage to store:
 .Employee data
 .Task assignments
 .Task status updates

 
🛠️ Tech Stack

Frontend: React.js
Styling: Tailwind CSS
State Management: React Hooks (useState, useEffect, useContext)
Storage: Browser LocalStorage


⚙️ How It Works
  .Admin logs into the system
  .Admin assigns tasks to employees
  .Tasks are stored in LocalStorage
  .Employees log in and:
  .View assigned tasks
  .Accept / Reject tasks
  .Mark tasks as completed
  .All updates are reflected instantly across dashboards
