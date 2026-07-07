import { test, expect } from '@playwright/test';

test('Login com dados válidos', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('input-email').fill('aluno@senai.br');
  await page.getByTestId('input-password').fill('senha123');

  await page.getByTestId('btn-login').click();

  await expect(page.getByText('Bem-vindo de volta')).not.toBeVisible();
});

test('Login com senha inválida', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('input-email').fill('aluno@senai.br');
  await page.getByTestId('input-password').fill('123456');

  await page.getByTestId('btn-login').click();

  await expect(page.getByTestId('login-error')).toContainText(
    'Credenciais inválidas. Tente novamente.'
  );
});

test('Login com e-mail inválido', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('input-email').fill('teste@teste.com');
  await page.getByTestId('input-password').fill('senha123');

  await page.getByTestId('btn-login').click();

  await expect(page.getByTestId('login-error')).toContainText(
    'Credenciais inválidas. Tente novamente.'
  );
});

test('Campos obrigatórios', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('btn-login').click();

  await expect(page.getByTestId('input-email')).toBeVisible();
});