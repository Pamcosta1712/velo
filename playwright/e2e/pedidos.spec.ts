import { test, expect } from '@playwright/test'

test('deve consultar um pedido aprovado', async ({ page }) => {
  await page.goto('http://localhost:5173/')

  //Checkpoint 1: A página deve conter o texto 'Velô Sprint'
  await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint')

//Checkpoint 2: A página deve conter o link 'Consultar Pedido'
  await page.getByRole('link', { name: 'Consultar Pedido' }).click()

  //Checkpoint 3: A página deve conter o texto 'Consultar Pedido'
  await expect(page.getByRole('heading')).toContainText('Consultar Pedido')

  await page.getByTestId('search-order-id').fill('VLO-39NCVI')
  await page.getByTestId('search-order-button').click()
  
  await expect(page.getByTestId('order-result-id')).toContainText('VLO-39NCVI')
  await expect(page.getByTestId('order-result-status')).toBeVisible()
  await expect(page.getByTestId('order-result-status')).toContainText('APROVADO')
}) 