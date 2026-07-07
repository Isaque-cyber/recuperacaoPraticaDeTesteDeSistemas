import React, { useState, useEffect } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

function TaskDashboard({ user, onLogout }) {
    const [tasks, setTasks] = useState([]);
    const [message, setMessage] = useState(null);
    const [editingTask, setEditingTask] = useState(null);

    const fetchTasks = async () => {
        try {
            const response = await fetch(`http://localhost:3000/api/users/${user.id}/tasks`);
            const data = await response.json();
            setTasks(data);
        } catch (error) {
            showMessage('Erro ao carregar tarefas.', 'error');
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [user]);

    const showMessage = (text, type) => {
        setMessage({ text, type });
        setTimeout(() => setMessage(null), 4000);
    };

    const handleEdit = (task) => {
        setEditingTask(task);
    };

    const handleCancelEdit = () => {
        setEditingTask(null);
    };

    const handleComplete = async (taskId) => {
        try {
            const response = await fetch(`http://localhost:3000/api/tasks/${taskId}/complete`, { method: 'PATCH' });
            if (response.ok) {
                showMessage('Tarefa concluída!', 'success');
                fetchTasks();
            }
        } catch (error) {
            showMessage('Erro ao concluir tarefa.', 'error');
        }
    };

    const handleRevert = async (taskId) => {
        try {
            const response = await fetch(`http://localhost:3000/api/tasks/${taskId}/revert`, { method: 'PATCH' });
            if (response.ok) {
                showMessage('Tarefa reaberta (pendente)!', 'success');
                fetchTasks();
            }
        } catch (error) {
            showMessage('Erro ao reverter tarefa.', 'error');
        }
    };

    const handleDelete = async (taskId) => {
        if (!window.confirm('Tem certeza que deseja excluir esta tarefa?')) return;
        try {
            const response = await fetch(`http://localhost:3000/api/tasks/${taskId}`, { method: 'DELETE' });
            if (response.ok) {
                showMessage('Tarefa excluída!', 'success');
                fetchTasks();
            }
        } catch (error) {
            showMessage('Erro ao excluir tarefa.', 'error');
        }
    };

    return (
        <div className="dashboard-wrapper">
            <button className="btn-logout" onClick={onLogout} data-testid="btn-logout">
                Sair ({user.name})
            </button>

            <h2>Gestão de Tarefas</h2>

            {message && (
                <div className={`alert alert-${message.type}`} data-testid="dashboard-message">
                    {message.text}
                </div>
            )}

            <TaskForm
                userId={user.id}
                onTaskCreated={fetchTasks}
                showMessage={showMessage}
                editingTask={editingTask}
                onCancelEdit={handleCancelEdit}
            />

            <TaskList
                tasks={tasks}
                onEdit={handleEdit}
                onComplete={handleComplete}
                onRevert={handleRevert} 
                onDelete={handleDelete}
            />
        </div>
    );
}

export default TaskDashboard;