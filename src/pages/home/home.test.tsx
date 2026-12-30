import { render, screen } from "@testing-library/react";
import { Home } from ".";

jest.mock('next-themes', () => ({
  useTheme: () => ({ resolvedTheme: 'dark', setTheme: jest.fn() })
}));

describe('Home', () => {
  it('renders header and main', () => {
    render(<Home />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('has every section the menu links to', () => {
    const { container } = render(<Home />);
    for (const id of ['work', 'experience', 'stack', 'faq', 'contact']) {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    }
  });
});
