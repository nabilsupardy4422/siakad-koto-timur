import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import LandingPage from '../../pages/public/LandingPage'
import UserMenu from '../../app/UserMenu'
import { USER_GUIDE_URL } from '../../Config/userGuide'

const auth = vi.hoisted(() => ({ user: { name: 'Pengguna Uji' }, role: {}, logout: vi.fn() }))
vi.mock('../../context/useAuth', () => ({ useAuth: () => auth }))
vi.mock('../profile/ProfilePhotoImage', () => ({ default: () => <span>U</span> }))

beforeEach(() => {
  window.matchMedia = vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
})
afterEach(cleanup)

function expectGuideLink(link) {
  expect(link).toHaveAttribute('href', USER_GUIDE_URL)
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  expect(link).toHaveAccessibleName(/tab baru/)
}

it('keeps landing anchors valid, inserts the guide before FAQ, and opens ebook safely', () => {
  const { container } = render(<MemoryRouter><LandingPage /></MemoryRouter>)
  const sections = [...container.querySelectorAll('main > section')].map((section) => section.id)
  expect(sections.indexOf('panduan')).toBe(sections.indexOf('faq') - 1)
  for (const link of container.querySelectorAll('a[href^="#"]')) {
    expect(document.getElementById(link.hash.slice(1))).not.toBeNull()
  }
  for (const nav of container.querySelectorAll('.desktop-navigation, .mobile-navigation-links')) {
    const links = within(nav).getAllByRole('link', { hidden: true })
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['#beranda', '#fitur', '#tentang', '#panduan', '#faq'])
  }
  expectGuideLink(screen.getByRole('link', { name: /Baca Panduan Digital/ }))
  expectGuideLink(within(screen.getByRole('navigation', { name: 'Navigasi footer' })).getByRole('link', { name: /Panduan Pengguna/ }))
  expect(container.querySelector('iframe')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Buka menu navigasi' }))
  const drawer = screen.getByRole('dialog', { name: 'Menu navigasi' })
  fireEvent.click(within(drawer).getByRole('link', { name: /Panduan/ }))
  expect(drawer).toHaveAttribute('aria-hidden', 'true')
})

describe.each(['SISWA', 'GURU', 'TU', 'KEPALA_SEKOLAH'])('shared account menu: %s', (code) => {
  it('provides the guide alongside existing profile/logout actions and restores focus', () => {
    auth.role = { code }
    render(<MemoryRouter><UserMenu /></MemoryRouter>)
    const trigger = screen.getByRole('button', { name: 'Menu pengguna' })
    fireEvent.click(trigger)
    const link = screen.getByRole('menuitem', { name: /Panduan Pengguna/ })
    expectGuideLink(link)
    expect(screen.getByRole('menuitem', { name: 'Profil Saya' })).toBeVisible()
    expect(screen.getByRole('menuitem', { name: 'Keluar' })).toBeVisible()
    fireEvent.click(link)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger).toHaveFocus()
    expect(auth.logout).not.toHaveBeenCalled()
  })
})
