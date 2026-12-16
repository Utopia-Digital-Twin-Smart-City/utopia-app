// @vitest-environment jsdom
import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import App from './App'

afterEach(cleanup)

test('the dashboard shows the sample readings in both the cards and overview', () => {
  render(<App />)
  for (const reading of ['62%', '27°C', 'Good', '18 µg/m³']) {
    expect(screen.getAllByText(reading)).toHaveLength(2)
  }
})

test('the LED power button switches off and back on', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: 'Turn Off' }))
  await user.click(screen.getByRole('button', { name: 'Turn On' }))
  expect(screen.getByRole('button', { name: 'Turn Off' })).toBeVisible()
})

test('changing LED color moves selection without toggling power', async () => {
  const user = userEvent.setup()
  render(<App />)
  const red = screen.getByRole('button', { name: 'Select red LED' })
  const blue = screen.getByRole('button', { name: 'Select blue LED' })
  expect(red).toHaveClass('selected')
  await user.click(blue)
  expect(blue).toHaveClass('selected')
  expect(red).not.toHaveClass('selected')
  expect(screen.getByRole('button', { name: 'Turn Off' })).toBeVisible()
})

test('sidebar navigation opens Sensors and Home restores the dashboard', async () => {
  const user = userEvent.setup()
  render(<App />)
  const nav = within(screen.getByRole('navigation'))
  await user.click(nav.getByRole('button', { name: 'Sensors' }))
  expect(screen.getByRole('heading', { name: 'Sensors' })).toBeVisible()
  expect(screen.queryByRole('heading', { name: 'City Overview' })).toBeNull()
  await user.click(nav.getByRole('button', { name: 'Home' }))
  expect(screen.getByRole('heading', { name: 'City Overview' })).toBeVisible()
})

test.each([
  ['Check Sensors', 'Sensors'],
  ['View Camera', 'Camera'],
  ['LED Control', 'LED Control'],
  ['Settings', 'Settings'],
])('the %s shortcut opens %s and allows returning to the dashboard', async (shortcut, page) => {
  const user = userEvent.setup()
  render(<App />)
  const dashboard = within(screen.getByRole('main'))
  await user.click(dashboard.getByRole('button', { name: shortcut }))
  expect(screen.getByRole('heading', { level: 1, name: page })).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Back to Dashboard' }))
  expect(screen.getByRole('heading', { name: 'Quick Actions' })).toBeVisible()
})
