import { fireEvent, render, screen } from '@testing-library/react';
import Home from './Home';

describe('Home', () => {
  test('renders the hero headings and call to action', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { name: /Free Syrians/i })).toBeInTheDocument();
    expect(screen.getByText(/foraword to build best syria/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Free questions/i })).toBeInTheDocument();
  });

  test('renders the symbol image', () => {
    render(<Home />);
    expect(screen.getByAltText('Symbol')).toBeInTheDocument();
  });

  test('shows the current date/time after clicking the live button', () => {
    render(<Home />);

    const button = screen.getByRole('button', { name: /Date and Time live/i });
    const paragraph = button.parentElement.querySelector('p');

    expect(paragraph).toHaveTextContent('');

    fireEvent.click(button);

    expect(paragraph.textContent.length).toBeGreaterThan(0);
  });
});
