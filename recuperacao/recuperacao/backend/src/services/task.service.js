import { query } from '../config/db.js';

const TaskService = {
    // Consultar todas as tarefas
    async getAllTasks() {
        const result = await query('SELECT * FROM tasks ORDER BY id DESC');
        return result.rows;
    },

    // Consultar tarefa por ID
    async getTaskById(id) {
        const result = await query('SELECT * FROM tasks WHERE id = $1', [id]);
        return result.rows[0];
    },

    // Consultar tarefas de um usuário
    async getTasksByUser(userId) {
        const result = await query(
            'SELECT * FROM tasks WHERE user_id = $1 ORDER BY id DESC',
            [userId]
        );
        return result.rows;
    },

    // Criar nova tarefa
    async createTask(data) {
        const { title, description, user_id } = data;

        // BUG 1 (Regra de Negócio): 
        // O sistema permite criar uma tarefa com título vazio ou nulo.
        // O Jest deve ser capaz de pegar essa falha caso o aluno escreva o teste corretamente.

        // BUG 2 (Integridade):
        // Não há verificação prévia se o user_id realmente existe na tabela users antes de inserir.

        const result = await query(
            'INSERT INTO tasks (title, description, user_id) VALUES ($1, $2, $3) RETURNING *',
            [title, description, user_id]
        );
        return result.rows[0];
    },

    // Editar tarefa (Título e Descrição)
    async updateTask(id, data) {
        const { title, description } = data;
        const result = await query(
            'UPDATE tasks SET title = $1, description = $2 WHERE id = $3 RETURNING *',
            [title, description, id]
        );
        return result.rows[0]; // Retornará undefined se o ID não existir
    },

    // Concluir tarefa (muda o status para 'concluido')
    async completeTask(id) {
        const result = await query(
            "UPDATE tasks SET status = 'concluido' WHERE id = $1 RETURNING *",
            [id]
        );
        return result.rows[0];
    },

    // Reverter tarefa (muda o status para 'pendente')
    async revertTask(id) {
        const result = await query(
            "UPDATE tasks SET status = 'pendente' WHERE id = $1 RETURNING *",
            [id]
        );
        return result.rows[0];
    },

    // Excluir tarefa
    async deleteTask(id) {
        const result = await query(
            'DELETE FROM tasks WHERE id = $1 RETURNING *',
            [id]
        );
        return result.rows[0];
    }
};

export default TaskService;