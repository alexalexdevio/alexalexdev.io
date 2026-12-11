import { render, screen } from "@testing-library/react";
import { Container } from ".";

describe('Container', () => {
  it('render children with page classes', () => {
    render(<Container data-testid="c">content</Container>);
    const element = screen.getByTestId('c');
    expect(element).toHaveTextContent('content');
    expect(element).toHaveClass('mx-auto', 'w-full', 'max-w-page', 'px-page');
  });

  it('merge classes', () => {
    render(<Container data-testid="c" className="py-5" />);
    const element = screen.getByTestId('c');
    expect(element).toHaveClass('py-5', 'max-w-page');
  });
});
