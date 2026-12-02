import { test, expect } from '@playwright/test'

test('deve carregar a página inicial', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('h1')).toBeVisible()
})

test('deve cadastrar uma conta e registrar uma doação', async ({ page }) => {
  await page.goto('/cadastro')

  await page.locator('#nome').fill('Doador Teste')
  await page.locator('#email').fill(`teste-${Date.now()}@example.com`)
  await page.locator('#whatsapp').fill('92999999999')
  await page.locator('#bairro').fill('Centro')
  await page.locator('#senha').fill('Teste123456')
  await page.locator('#confirmarSenha').fill('Teste123456')

  await page.getByRole('button', {
    name: 'Criar conta',
    exact: true,
  }).click()

  await expect(page).toHaveURL(/\/doar$/)

  await page.locator('#equipamento').fill('Monitor de teste')

  await page.locator('#categoria').selectOption('Monitores e telas')

  await page.locator('#condicao').selectOption('Funcionando')

  await page.locator('#descricao').fill('Equipamento para teste automatizado.')

  await page.getByRole('button', {
    name: 'Enviar cadastro',
  }).click()

  await expect(page).toHaveURL(/\/confirmacao$/)

  await expect(page.getByRole('heading', {
    name: 'Sua doação foi cadastrada!',
  })).toBeVisible()

  await expect(page.locator('.ep-code')).toHaveText(/^[0-9A-F]{32}$/)
})