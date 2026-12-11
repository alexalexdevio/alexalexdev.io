import { render, screen } from "@testing-library/react";
import { useTheme } from "next-themes";
import { ToggleTheme } from ".";
import userEvent from "@testing-library/user-event";

jest.mock('next-themes', () => ({ useTheme: jest.fn() }));
const mockedUseTheme = jest.mocked(useTheme);

function setUp(resolvedTheme?: string) {
  const setTheme = jest.fn();
  mockedUseTheme.mockReturnValue({ resolvedTheme, setTheme } as unknown as ReturnType<typeof useTheme>);
  const utilities = render(<ToggleTheme />);
  return { ...utilities, setTheme, button: screen.getByRole('button', { name: 'Switch theme' }) }
}

describe('ToggleTheme', () => {
  it('switch dark -> light', async () => {
    const { button, setTheme } = setUp('light');
    await userEvent.click(button);
    expect(setTheme).toHaveBeenCalledWith('dark');
  });

  it('fallback to dark when theme is not resollved yet', async () => {
    const { button, setTheme } = setUp(undefined);
    await userEvent.click(button);
    expect(setTheme).toHaveBeenCalledWith('dark');
  });

  it('render sun for dark and moon for light by classes', () => {
    const { container } = setUp('dark');
    const [sun, moon] = container.querySelectorAll('svg');
    expect(sun).toHaveClass('hidden', 'dark:block');
    expect(moon).toHaveClass('dark:hidden');
  });
});
