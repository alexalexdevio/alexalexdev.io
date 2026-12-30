import { render, screen } from '@testing-library/react';
import { Stack } from '.';
import { extraStack, mainStack } from '../config';

describe('Stack', () => {
  it('shows the main stack and dims the extra tools', () => {
    render(<Stack />);
    expect(screen.getByText(new RegExp(mainStack[0]))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(extraStack[0]))).toHaveClass('text-faint');
  });
});
