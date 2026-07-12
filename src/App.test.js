import { render, screen } from '@testing-library/react';

jest.mock(
  'swiper/react',
  () => ({
    Swiper: ({ children }) => <div>{children}</div>,
    SwiperSlide: ({ children }) => <div>{children}</div>,
  }),
  { virtual: true }
);

jest.mock(
  'swiper/modules',
  () => ({
    Navigation: 'Navigation',
    Pagination: 'Pagination',
    Autoplay: 'Autoplay',
  }),
  { virtual: true }
);

// Imported after mocks so the swiper-dependent route module can be loaded.
import App from './App';

describe('App', () => {
  beforeEach(() => {
    jest.spyOn(global, 'fetch').mockResolvedValue({ json: async () => [] });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders the navbar brand', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /DOKTOR SYSTEM/i })).toBeInTheDocument();
  });

  test('renders the home page at the default route', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Free Syrians/i })).toBeInTheDocument();
  });

  test('renders the footer', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /servises/i })).toBeInTheDocument();
  });
});
