import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('input-email').fill('aluno@senai.br');
  await page.getByTestId('input-password').fill('senha123');
  await page.getByTestId('btn-login').click();
});

test('Dashboard é exibido após o login', async ({ page }) => {
  await expect(page.getByText('Gestão de Tarefas')).toBeVisible();
});

test('Botão Sair é exibido', async ({ page }) => {
  await expect(page.getByTestId('btn-logout')).toBeVisible();
});

test('Nome do usuário é exibido', async ({ page }) => {
  await expect(page.getByTestId('btn-logout')).toContainText('Aluno Testador');
});