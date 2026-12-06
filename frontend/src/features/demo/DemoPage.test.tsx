import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { DemoPage } from './DemoPage'

describe('DemoPage login', () => {
  it('prefills the engineer account and signs in', async () => {
    render(<MemoryRouter><DemoPage /></MemoryRouter>)

    expect(screen.getByLabelText('Email')).toHaveValue('engineer@tss.local')
    expect(screen.getByLabelText('Password')).toHaveValue('Engineer123!')
    expect(screen.getByRole('link', { name: 'ClaireTech.uk' })).toHaveAttribute('href', 'https://clairetech.uk')
    await userEvent.click(screen.getByRole('button', { name: 'Sign in to demo' }))

    expect(screen.getByText('Signed in as demo Engineer')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'ClaireTech.uk' })).toHaveAttribute('href', 'https://clairetech.uk')
  })

  it('allows signing in as the client instead', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><DemoPage /></MemoryRouter>)

    await user.clear(screen.getByLabelText('Email'))
    await user.type(screen.getByLabelText('Email'), 'client@acme.local')
    await user.clear(screen.getByLabelText('Password'))
    await user.type(screen.getByLabelText('Password'), 'Client123!')
    await user.click(screen.getByRole('button', { name: 'Sign in to demo' }))

    expect(screen.getByText('Signed in as demo Client')).toBeInTheDocument()
  })
})
