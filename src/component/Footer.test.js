import { render, screen } from '@testing-library/react';
import Footer from './Footer';

describe('Footer', () => {
  test('renders the section column headings', () => {
    render(<Footer />);
    expect(screen.getByRole('heading', { name: /options/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /servises/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /comment/i })).toBeInTheDocument();
  });

  test('shows the contact email', () => {
    render(<Footer />);
    expect(screen.getByText('hajjarmohammad8@gmail.com')).toBeInTheDocument();
    expect(screen.getByText(/Contuct Us On Gmail/i)).toBeInTheDocument();
  });

  test('links to the LinkedIn profile', () => {
    render(<Footer />);
    const links = screen.getAllByRole('link');
    const linkedinLink = links.find(
      (a) => a.getAttribute('href') && a.getAttribute('href').includes('linkedin.com')
    );
    expect(linkedinLink).toBeTruthy();
    expect(linkedinLink).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/mohammad-hajjar-04732b206/'
    );
  });

  test('renders an email subscription input', () => {
    const { container } = render(<Footer />);
    expect(container.querySelector('input[type="email"]')).toBeInTheDocument();
  });
});
