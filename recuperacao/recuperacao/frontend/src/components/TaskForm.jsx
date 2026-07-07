import React, { useState, useEffect } from 'react';

function TaskForm({ userId, onTaskCreated, showMessage, editingTask, onCancelEdit }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    // Se houver uma tarefa para edição, preenche o formulário
    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
        } else {
            setTitle('');
            setDescription('');
        }
    }, [editingTask]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // BUG INTENCIONAL PARA O PLAYWRIGHT:
        // O frontend não impede o envio de título vazio (não possui 'required').

        try {
            const url = editingTask
                ? `http://localhost:3000/api/tasks/${editingTask.id}`
                : 'http://localhost:3000/api/tasks';

            const method = editingTask ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, description, user_id: userId })
            });

            if (response.ok) {
                showMessage(`Tarefa ${editingTask ? 'atualizada' : 'criada'} com sucesso!`, 'success');
                setTitle('');
                setDescription('');
                if (editingTask) onCancelEdit();
                onTaskCreated(); 
            } else {
                const errorData = await response.json();
                showMessage(`Erro: ${errorData.error}`, 'error');
            }
        } catch (error) {
            showMessage('Erro de conexão com o servidor.', 'error');
        }
    };

    return (
        <div style={{ marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '10px' }}>
                {editingTask ? 'Editar Tarefa' : 'Nova Tarefa'}
            </h3>
            <form onSubmit={handleSubmit} data-testid="task-form">
                <div className="form-group">
                    <label>Título da Tarefa:</label>
                    <input
                        type="text"
                        data-testid="input-task-title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Descrição:</label>
                    <textarea
                        data-testid="input-task-desc"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button type="submit" data-testid="btn-add-task">
                        {editingTask ? 'Salvar Alterações' : 'Adicionar Tarefa'}
                    </button>

                    {editingTask && (
                        <button type="button" className="btn-secondary" onClick={onCancelEdit} data-testid="btn-cancel-edit">
                            Cancelar
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

export default TaskForm;