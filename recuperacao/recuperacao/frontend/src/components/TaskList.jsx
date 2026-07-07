import React from 'react';

function TaskList({ tasks, onEdit, onComplete, onRevert, onDelete }) {
    if (tasks.length === 0) {
        return <p style={{ textAlign: 'center' }}>Nenhuma tarefa encontrada.</p>;
    }

    return (
        <ul className="task-list" data-testid="task-list">
            {tasks.map(task => {
                const isConcluido = task.status === 'concluido';

                return (
                    <li key={task.id} className="task-item" data-testid={`task-item-${task.id}`}>
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                        <span className={`task-status ${isConcluido ? 'task-status-concluido' : ''}`}>
                            Status: {task.status}
                        </span>

                        <div className="task-actions">

                            {/* RENDERIZAÇÃO CONDICIONAL DO BOTÃO DE STATUS */}
                            {!isConcluido ? (
                                <button
                                    className="btn-small btn-success"
                                    onClick={() => onComplete(task.id)}
                                    data-testid={`btn-complete-${task.id}`}
                                >
                                    Concluir
                                </button>
                            ) : (
                                <button
                                    className="btn-small btn-warning"
                                    onClick={() => onRevert(task.id)}
                                    data-testid={`btn-revert-${task.id}`}
                                >
                                    Reabrir
                                </button>
                            )}

                            <button
                                className="btn-small btn-secondary"
                                onClick={() => onEdit(task)}
                                data-testid={`btn-edit-${task.id}`}
                            >
                                Editar
                            </button>

                            <button
                                className="btn-small btn-danger"
                                onClick={() => onDelete(task.id)}
                                data-testid={`btn-delete-${task.id}`}
                            >
                                Excluir
                            </button>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}

export default TaskList;