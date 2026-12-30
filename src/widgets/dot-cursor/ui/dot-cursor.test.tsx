import { render } from '@testing-library/react';
import { DotCursor, resolveCursorState } from '.';

function element(html: string, selector: string) {
  document.body.innerHTML = html;
  return document.querySelector(selector);
}

describe('resolveCursorState', () => {
  it('is a plain dot over text', () => {
    expect(resolveCursorState(element('<p><span id="t">Hi</span></p>', '#t'))).toBe('default');
  });

  it('shrinks over links and buttons', () => {
    expect(resolveCursorState(element('<a href="#"><span id="t">Go</span></a>', '#t'))).toBe('link');
    expect(resolveCursorState(element('<button><svg id="t"></svg></button>', '#t'))).toBe('link');
  });

  it('follows data-cursor marks, even inside links', () => {
    expect(resolveCursorState(element('<a href="#" data-cursor="open"><img id="t" /></a>', '#t'))).toBe('open');
    expect(resolveCursorState(element('<span data-cursor="view"><img id="t" /></span>', '#t'))).toBe('view');
    expect(resolveCursorState(element('<a href="#" data-cursor="write"><b id="t">Talk</b></a>', '#t'))).toBe('write');
  });

  it('hides over form fields so the text cursor shows', () => {
    expect(resolveCursorState(element('<label><input id="t" /></label>', '#t'))).toBe('hidden');
    expect(resolveCursorState(element('<textarea id="t"></textarea>', '#t'))).toBe('hidden');
  });
});

describe('DotCursor', () => {
  it('renders nothing on touch screens and keeps the system cursor', () => {
    const { container } = render(<DotCursor />);
    expect(container).toBeEmptyDOMElement();
    expect(document.documentElement).not.toHaveClass('has-dot-cursor');
  });
});
