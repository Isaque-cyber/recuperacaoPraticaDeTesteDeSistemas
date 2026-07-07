import { jest } from '@jest/globals';

const mockQuery = jest.fn();

jest.unstable_mockModule('../src/config/db.js', () => ({
  query: mockQuery,
}));

const { default: TaskService } = await import('../src/services/task.service.js');

describe('TaskService', () => {
  beforeEach(() => {
    mockQuery.mockReset();
  });

  test('deve buscar todas as tarefas', async () => {
    mockQuery.mockResolvedValue({
      rows: [{ id: 1, title: 'Teste' }],
    });

    const result = await TaskService.getAllTasks();

    expect(result).toHaveLength(1);
    expect(mockQuery).toHaveBeenCalled();
  });

  test('deve buscar tarefa por ID', async () => {
    mockQuery.mockResolvedValue({
      rows: [{ id: 1, title: 'Teste' }],
    });

    const result = await TaskService.getTaskById(1);

    expect(result.id).toBe(1);
  });

  test('deve criar uma tarefa', async () => {
    mockQuery.mockResolvedValue({
      rows: [{ id: 1, title: 'Nova tarefa' }],
    });

    const result = await TaskService.createTask({
      title: 'Nova tarefa',
      description: 'Descrição',
      user_id: 1,
    });

    expect(result.title).toBe('Nova tarefa');
  });

  test('deve concluir uma tarefa', async () => {
    mockQuery.mockResolvedValue({
      rows: [{ id: 1, status: 'concluido' }],
    });

    const result = await TaskService.completeTask(1);

    expect(result.status).toBe('concluido');
  });

  test('deve reabrir uma tarefa', async () => {
    mockQuery.mockResolvedValue({
      rows: [{ id: 1, status: 'pendente' }],
    });

    const result = await TaskService.revertTask(1);

    expect(result.status).toBe('pendente');
  });

  test('deve excluir uma tarefa', async () => {
    mockQuery.mockResolvedValue({
      rows: [{ id: 1 }],
    });

    const result = await TaskService.deleteTask(1);

    expect(result.id).toBe(1);
  });
});