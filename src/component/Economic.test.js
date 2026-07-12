import { render, screen } from '@testing-library/react';
import Economic from './Economic';

describe('Economic', () => {
  test('renders the event ticket heading', () => {
    render(<Economic />);
    expect(screen.getByRole('heading', { name: /Event Ticket/i })).toBeInTheDocument();
  });

  test('renders the ticket writer and event details', () => {
    render(<Economic />);
    expect(screen.getByText(/Mohammad HAJJAR/)).toBeInTheDocument();
    expect(screen.getByText(/Syria freedom 2025/)).toBeInTheDocument();
    expect(screen.getByText(/City Arena, Downtown/)).toBeInTheDocument();
  });

  test('renders the QR code placeholder image', () => {
    render(<Economic />);
    expect(screen.getByAltText('QR Code')).toBeInTheDocument();
  });
});
