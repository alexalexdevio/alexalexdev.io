import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fork } from 'effector';
import { Provider } from 'effector-react';
import { RequestDialog, RequestLink } from '..';
import { $isRequestOpen } from '../model';

const fetchMock = jest.fn();
let scope: ReturnType<typeof fork>;

// Кожен тест — у власному scope Effector, щоб стан форми не перетікав між тестами.
function setUp() {
  scope = fork();
  render(
    <Provider value={scope}>
      <RequestLink href="https://t.me/alexalexdev">Message me</RequestLink>
      <RequestDialog />
    </Provider>,
  );
  return { user: userEvent.setup() };
}

describe('RequestDialog', () => {
  beforeAll(() => {
    global.fetch = fetchMock as unknown as typeof fetch;
  });
  afterEach(() => {
    fetchMock.mockReset();
    document.documentElement.style.overflow = '';
  });

  it('opens from the Message me link instead of navigating', async () => {
    const { user } = setUp();
    await user.click(screen.getByRole('link', { name: 'Message me' }));
    expect(scope.getState($isRequestOpen)).toBe(true);
    expect(screen.getByLabelText('Name')).toHaveFocus();
  });

  it('validates required fields before sending', async () => {
    const { user } = setUp();
    await user.click(screen.getByRole('link', { name: 'Message me' }));
    await user.click(screen.getByText('Send request'));
    expect(screen.getByText('Enter your name')).toBeInTheDocument();
    expect(screen.getByText('Enter an email like name@company.com')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('adapts the message label to the request type', async () => {
    const { user } = setUp();
    await user.click(screen.getByRole('link', { name: 'Message me' }));
    expect(screen.getByLabelText('About the role')).toBeInTheDocument();
    await user.click(screen.getByLabelText('Freelance project'));
    expect(screen.getByLabelText('About the project')).toBeInTheDocument();
  });

  it('sends the request and shows the thank-you screen', async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 200 });
    const { user } = setUp();
    await user.click(screen.getByRole('link', { name: 'Message me' }));
    await user.type(screen.getByLabelText('Name'), 'Anna Schmidt');
    await user.type(screen.getByLabelText('Email'), 'anna@company.com');
    await user.type(screen.getByLabelText('About the role'), 'Senior RN role');
    await user.click(screen.getByText('Send request'));
    expect(fetchMock).toHaveBeenCalledWith('/api/contact', expect.objectContaining({ method: 'POST' }));
    expect(await screen.findByText('Request sent')).toBeInTheDocument();
    expect(screen.getByText('Thanks, Anna. I’ll reply to anna@company.com.')).toBeInTheDocument();
  });

  it('offers Telegram when sending fails', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 503 });
    const { user } = setUp();
    await user.click(screen.getByRole('link', { name: 'Message me' }));
    await user.type(screen.getByLabelText('Name'), 'Anna');
    await user.type(screen.getByLabelText('Email'), 'anna@company.com');
    await user.type(screen.getByLabelText('About the role'), 'Hi');
    await user.click(screen.getByText('Send request'));
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Couldn’t send the request right now');
  });

  it('closes on Escape', async () => {
    const { user } = setUp();
    await user.click(screen.getByRole('link', { name: 'Message me' }));
    await user.keyboard('{Escape}');
    expect(scope.getState($isRequestOpen)).toBe(false);
  });
});
