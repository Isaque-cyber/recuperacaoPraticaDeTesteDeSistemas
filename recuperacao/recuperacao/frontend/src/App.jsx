import React, { useState } from 'react';
import Login from './components/Login';
import TaskDashboard from './components/TaskDashboard';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="container">
      {!user ? (
        <Login onLogin={setUser} />
      ) : (
        <TaskDashboard user={user} onLogout={() => setUser(null)} />
      )}
    </div>
  );
}

export default App;