import React from 'react'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { appInit } from '../actions'
import { createAppStore } from '../store'
import App from './app'

const PNG_BYTES = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0])
const stored = id => ({ id, title: `Photo ${id}`, location: 'Dhaka', date: '2020-01-01', photo: 'data:image/png;base64,iVBORw0KGgoAAAAA' })
const savedPhotos = () => JSON.parse(localStorage.getItem('mpc-images') || '[]')

const renderApp = route => {
  const store = createAppStore()
  store.dispatch(appInit())
  return render(<Provider store={store}><MemoryRouter initialEntries={[route]}><App /></MemoryRouter></Provider>)
}

const fillForm = async user => {
  await user.upload(screen.getByLabelText('Photo'), new File([PNG_BYTES], 'a.png', { type: 'image/png' }))
  await waitFor(() => expect(document.querySelector('.btn-file img')).not.toBeNull())
  await user.type(screen.getByLabelText('Title'), 'Trip')
  await user.type(screen.getByLabelText('Location'), 'Dhaka')
  await user.click(await screen.findByRole('option', { name: 'Dhaka' }))
}

beforeEach(() => localStorage.clear())
afterEach(() => { cleanup(); vi.restoreAllMocks() })

it('navigates between pages and redirects unknown routes home', async () => {
  const user = userEvent.setup()
  renderApp('/missing')
  expect(screen.getByText(/A moment lasts/)).toBeTruthy()
  await user.click(screen.getByRole('link', { name: 'Upload' }))
  expect(screen.getByText('New Photo')).toBeTruthy()
  await user.click(screen.getByRole('link', { name: 'Catalog' }))
  expect(screen.getByText(/Photo Catalog is empty/)).toBeTruthy()
})

it('saves a photo and shows it in the catalog', async () => {
  const user = userEvent.setup()
  renderApp('/upload')
  await fillForm(user)
  await user.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByText(/Click on photo/)).toBeTruthy()
  expect(savedPhotos()).toMatchObject([{ title: 'Trip', location: 'Dhaka' }])
})

it('requires all fields', async () => {
  renderApp('/upload')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  expect(screen.getByText('All fields are required')).toBeTruthy()
  expect(savedPhotos()).toEqual([])
})

it('stays on the form when storage is full', async () => {
  const user = userEvent.setup()
  renderApp('/upload')
  await fillForm(user)
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('QuotaExceededError') })
  await user.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByText(/could not be saved/)).toBeTruthy()
  expect(screen.getByLabelText('Title').value).toBe('Trip')
})

it('deletes only the selected photo', async () => {
  localStorage.setItem('mpc-images', JSON.stringify([stored('1'), stored('2')]))
  renderApp('/catalog')
  await userEvent.click(screen.getByRole('checkbox', { name: 'Select Photo 1' }))
  await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
  expect(savedPhotos().map(photo => photo.id)).toEqual(['2'])
  expect(screen.queryByRole('button', { name: 'Delete' })).toBeNull()
})
