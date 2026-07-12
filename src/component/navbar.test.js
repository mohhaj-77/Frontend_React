import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbars from './navbar';

const renderNavbar = () =>
  render(
    <MemoryRouter>
      <Navbars />
    </MemoryRouter>
  );

describe('Navbars', () => {
  test('renders the brand linking to home', () => {
    renderNavbar();
    const brand = screen.getByRole('link', { name: /DOKTOR SYSTEM/i });
    expect(brand).toBeInTheDocument();
    expect(brand).toHaveAttribute('href', '/');
  });

  test('renders the primary navigation links', () => {
    renderNavbar();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: '2. Page' })).toHaveAttribute(
      'href',
      '/E2_Tickets'
    );
  });

  test('renders the dropdown menu toggles', () => {
    renderNavbar();
    expect(screen.getByRole('button', { name: 'News' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Role premissions/i })).toBeInTheDocument();
  });

  test('reveals the News dropdown links when opened', () => {
    renderNavbar();
    fireEvent.click(screen.getByRole('button', { name: 'News' }));
    expect(screen.getByRole('link', { name: 'Economic' })).toHaveAttribute(
      'href',
      '/economic'
    );
    expect(screen.getByRole('link', { name: 'Policy' })).toHaveAttribute('href', '/Policy');
  });

  test('renders the search form control and button', () => {
    renderNavbar();
    expect(screen.getByRole('searchbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Search/i })).toBeInTheDocument();
  });
});
