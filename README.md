# TaskFlow - Employee Management System

TaskFlow is a React + Tailwind CSS based web application designed to streamline task assignment and tracking within an organization. It provides separate portals for Admin and Employees, enabling efficient task management and workflow visibility.

## 📌 Features

### 👨‍💼 Admin Portal
- Assign tasks to any employee
- View all assigned tasks
- Monitor task status (Accepted / Rejected / Completed)

### 👩‍💻 Employee Portal
- View assigned tasks
- Accept or reject tasks
- Mark tasks as completed
- Track all personal tasks in one place

## 💾 Data Management
- Uses LocalStorage to store:
  - Employee data
  - Task assignments
  - Task status updates

## 🛠️ Tech Stack
- **Frontend**: React.js
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useEffect, useContext)
- **Storage**: Browser LocalStorage

## ⚙️ How It Works
1. Admin logs into the system
2. Admin assigns tasks to employees
3. Tasks are stored in LocalStorage
4. Employees log in and:
   - View assigned tasks
   - Accept / Reject tasks
   - Mark tasks as completed
   - All updates are reflected instantly across dashboards

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Lint
```bash
npm run lint
```

## 📝 Default Credentials

### Admin
- Email: `admin@me.com`
- Password: `123`

### Employees
- Email: `employee1@example.com` - `employee5@example.com`
- Password: `123`

## 📂 Project Structure
```
src/
├── components/
│   ├── Auth/
│   │   └── login.jsx
│   ├── Dashboard/
│   │   ├── AdminDashboard.jsx
│   │   └── EmployeeDashboard.jsx
│   ├── Others/
│   │   ├── Header.jsx
│   │   ├── TaskNumbers.jsx
│   │   └── Alltask.jsx
│   └── TaskList/
│       ├── AcceptTask.jsx
│       ├── CompleteTask.jsx
│       ├── NewTask.jsx
│       └── TaskList.jsx
├── context/
│   ├── AuthContext.jsx
│   └── AuthProvider.jsx
├── utils/
│   └── localStorage.jsx
├── App.jsx
└── main.jsx
```

## 🎯 Future Enhancements
- Backend integration with database
- User authentication with JWT
- Email notifications for task assignments
- Task priority levels
- Task filtering and search
- Responsive mobile design improvements
