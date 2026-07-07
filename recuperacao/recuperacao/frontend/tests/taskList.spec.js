import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('input-email').fill('aluno@senai.br');
  await page.getByTestId('input-password').fill('senha123');
  await page.getByTestId('btn-login').click();

  await expect(page.getByText('Gestão de Tarefas')).toBeVisible();
});

test('Lista de tarefas é exibida', async ({ page }) => {
  await expect(page.getByTestId('task-list')).toBeVisible();
});

test('Existe pelo menos uma tarefa cadastrada', async ({ page }) => {
  await expect(page.locator('[data-testid^="task-item-"]').first()).toBeVisible();
});

test('Botão Editar é exibido', async ({ page }) => {
  await expect(page.locator('[data-testid^="btn-edit-"]').first()).toBeVisible();
});

test('Botão Excluir é exibido', async ({ page }) => {
  await expect(page.locator('[data-testid^="btn-delete-"]').first()).toBeVisible();
});

test('Botão Concluir ou Reabrir é exibido', async ({ page }) => {
  const concluir = page.locator('[data-testid^="btn-complete-"]').first();
  const reabrir = page.locator('[data-testid^="btn-revert-"]').first();

  if (await concluir.count()) {
    await expect(concluir).toBeVisible();
  } else {
    await expect(reabrir).toBeVisible();
  }
});

test('Status da tarefa é exibido', async ({ page }) => {
  await expect(page.locator('.task-status').first()).toBeVisible();
});