import { render, screen, waitFor } from '@testing-library/react';
import Policy from './Policy';

describe('Policy', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders the static content sections', () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({
      json: async () => [],
    });
    render(<Policy />);
    expect(screen.getByRole('heading', { name: /Last news/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Thinking/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Important/i })).toBeInTheDocument();
  });

  test('fetches images on mount and renders them', async () => {
    const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue({
      json: async () => ['a.png', 'b.png'],
    });

    render(<Policy />);

    expect(fetchMock).toHaveBeenCalledWith('http://localhost:3000/api/images');

    await waitFor(() => {
      expect(screen.getByAltText('thinking-0')).toBeInTheDocument();
    });
    expect(screen.getByAltText('thinking-1')).toBeInTheDocument();
    expect(screen.getByAltText('thinking-0')).toHaveAttribute('src', 'a.png');
  });

  test('renders no thinking images before fetch resolves', () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({
      json: async () => ['a.png'],
    });
    render(<Policy />);
    expect(screen.queryByAltText('thinking-0')).not.toBeInTheDocument();
  });
});
