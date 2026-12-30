import { render, screen, within } from '@testing-library/react';
import { Projects } from '.';
import { otherProjects, services, vinblick } from '../config';

describe('Projects', () => {
  beforeEach(() => render(<Projects />));

  it('is the #work section titled Selected work', () => {
    expect(screen.getByRole('heading', { level: 2, name: 'Selected work' }).closest('section')).toHaveAttribute('id', 'work');
  });

  it('links Vinblick to the site and the API', () => {
    expect(screen.getByRole('link', { name: 'Visit vinblick.de' })).toHaveAttribute('href', vinblick.site);
    expect(screen.getByRole('link', { name: 'API status' })).toHaveAttribute('href', vinblick.api);
  });

  it('lists the other projects with their links', () => {
    for (const project of otherProjects) {
      const article = screen.getByRole('heading', { level: 3, name: project.title }).closest('article')!;
      for (const link of project.links) {
        expect(within(article).getByRole('link', { name: link.label })).toHaveAttribute('href', link.href);
      }
    }
  });

  it('describes every service', () => {
    services.forEach((service) => expect(screen.getByText(service.title)).toBeInTheDocument());
  });
});
