import { render, screen } from '@testing-library/react';

jest.mock(
  'swiper/react',
  () => ({
    Swiper: ({ children }) => <div data-testid="swiper">{children}</div>,
    SwiperSlide: ({ children }) => <div data-testid="swiper-slide">{children}</div>,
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

// Imported after the mocks are declared (jest hoists jest.mock calls).
import E2_Tickets from './E2_Tickets';

describe('E2_Tickets', () => {
  test('renders one slide per photo', () => {
    render(<E2_Tickets />);
    expect(screen.getByTestId('swiper')).toBeInTheDocument();
    expect(screen.getAllByTestId('swiper-slide')).toHaveLength(4);
  });

  test('renders slide titles and descriptions', () => {
    render(<E2_Tickets />);
    expect(screen.getByText('Syria')).toBeInTheDocument();
    expect(screen.getByText('syria_Turkiye')).toBeInTheDocument();
    expect(screen.getByText('Description for Syria slide')).toBeInTheDocument();
  });

  test('renders the subscription / about section', () => {
    render(<E2_Tickets />);
    expect(
      screen.getByRole('heading', { name: /Subscription part/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /About me/i })).toBeInTheDocument();
  });
});
