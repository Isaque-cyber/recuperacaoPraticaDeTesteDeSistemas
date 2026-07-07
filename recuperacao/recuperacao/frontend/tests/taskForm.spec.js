import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('input-email').fill('aluno@senai.br');
  await page.getByTestId('input-password').fill('senha123');
  await page.getByTestId('btn-login').click();

  await expect(page.getByText('Gestão de Tarefas')).toBeVisible();
});

test('Formulário de tarefa é exibido', async ({ page }) => {
  await expect(page.getByTestId('task-form')).toBeVisible();
});

test('Campo título é exibido', async ({ page }) => {
  await expect(page.getByTestId('input-task-title')).toBeVisible();
});

test('Campo descrição é exibido', async ({ page }) => {
  await expect(page.getByTestId('input-task-desc')).toBeVisible();
});

test('Botão Adicionar Tarefa é exibido', async ({ page }) => {
  await expect(page.getByTestId('btn-add-task')).toBeVisible();
});

test('Preenchimento dos campos do formulário', async ({ page }) => {
  await page.getByTestId('input-task-title').fill('Tarefa de teste');
  await page.getByTestId('input-task-desc').fill('Descrição da tarefa');

  await expect(page.getByTestId('input-task-title')).toHaveValue('Tarefa de teste');
  await expect(page.getByTestId('input-task-desc')).toHaveValue('Descrição da tarefa');
});