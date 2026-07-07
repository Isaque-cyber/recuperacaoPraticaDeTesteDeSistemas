import express from 'express';
import TaskService from '../services/task.service.js';

const router = express.Router();

// 1. Consultar TODAS as tarefas
router.get('/tasks', async (req, res) => {
    try {
        const tasks = await TaskService.getAllTasks();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar todas as tarefas.' });
    }
});

// 2. Consultar tarefa por ID
router.get('/tasks/:id', async (req, res) => {
    try {
        const task = await TaskService.getTaskById(req.params.id);
        if (!task) {
            return res.status(404).json({ error: 'Tarefa não encontrada.' });
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar a tarefa.' });
    }
});

// 3. Listar tarefas de um usuário específico
router.get('/users/:userId/tasks', async (req, res) => {
    try {
        const tasks = await TaskService.getTasksByUser(req.params.userId);
        res.status(200).json(tasks);
    } catch (error) {
    console.error(error);
    res.status(500).json({
        error: error.message,
        stack: error.stack
    });

    }
});

// 4. Criar nova tarefa
router.post('/tasks', async (req, res) => {
    try {
        const newTask = await TaskService.createTask(req.body);
        res.status(201).json(newTask);
    } catch (error) {
        res.status(400).json({ error: error.message || 'Erro ao criar a tarefa.' });
    }
});

// 5. Editar tarefa (Título e Descrição)
router.put('/tasks/:id', async (req, res) => {
    try {
        const updatedTask = await TaskService.updateTask(req.params.id, req.body);
        if (!updatedTask) {
            return res.status(404).json({ error: 'Tarefa não encontrada para edição.' });
        }
        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(400).json({ error: 'Erro ao atualizar a tarefa.' });
    }
});

// 6. Concluir tarefa (Alterar status via PATCH)
router.patch('/tasks/:id/complete', async (req, res) => {
    try {
        const completedTask = await TaskService.completeTask(req.params.id);
        if (!completedTask) {
            return res.status(404).json({ error: 'Tarefa não encontrada para conclusão.' });
        }
        res.status(200).json(completedTask);
    } catch (error) {
        res.status(400).json({ error: 'Erro ao concluir a tarefa.' });
    }
});

// 7. Excluir tarefa
router.delete('/tasks/:id', async (req, res) => {
    try {
        const deletedTask = await TaskService.deleteTask(req.params.id);
        if (!deletedTask) {
            return res.status(404).json({ error: 'Tarefa não encontrada para exclusão.' });
        }
        res.status(200).json({ message: 'Tarefa excluída com sucesso.', task: deletedTask });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao excluir a tarefa.' });
    }
});

// 8. Reverter tarefa (Alterar status para pendente via PATCH)
router.patch('/tasks/:id/revert', async (req, res) => {
    try {
        const revertedTask = await TaskService.revertTask(req.params.id);
        if (!revertedTask) {
            return res.status(404).json({ error: 'Tarefa não encontrada para reversão.' });
        }
        res.status(200).json(revertedTask);
    } catch (error) {
        res.status(400).json({ error: 'Erro ao reverter a tarefa.' });
    }
});

export default router;