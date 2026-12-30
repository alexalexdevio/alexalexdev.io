/** Спільне для форми й API-маршруту: типи заявок, поля, перевірка. */

export const REQUEST_TYPES = [
  {
    id: 'job',
    label: 'Full-time role',
    messageLabel: 'About the role',
    hint: 'Position, team, location or time zone, and a link to the vacancy',
  },
  {
    id: 'freelance',
    label: 'Freelance project',
    messageLabel: 'About the project',
    hint: 'What you want to build, for which platforms, and the timeline',
  },
  { id: 'other', label: 'Something else', messageLabel: 'Message', hint: 'What would you like to talk about?' },
] as const;

export type RequestType = (typeof REQUEST_TYPES)[number]['id'];

export interface RequestForm {
  type: RequestType;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  /** Поле-пастка для ботів: людина його не бачить і не заповнює. */
  website: string;
}

export type RequestField = keyof Omit<RequestForm, 'type'>;

export const emptyRequest: RequestForm = {
  type: 'job',
  name: '',
  email: '',
  phone: '',
  company: '',
  message: '',
  website: '',
};

export const LIMITS = { name: 120, email: 200, phone: 40, company: 120, message: 3000 } as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type RequestErrors = Partial<Record<'name' | 'email' | 'message', string>>;

export const ERROR_TEXT = {
  name: 'Enter your name',
  email: 'Enter an email like name@company.com',
  message: 'Add a few words about the request',
} as const;

export function validateRequest(form: Pick<RequestForm, 'name' | 'email' | 'message'>): RequestErrors {
  const errors: RequestErrors = {};
  if (!form.name.trim()) errors.name = ERROR_TEXT.name;
  if (!EMAIL.test(form.email.trim())) errors.email = ERROR_TEXT.email;
  if (!form.message.trim()) errors.message = ERROR_TEXT.message;
  return errors;
}

export const isRequestType = (value: unknown): value is RequestType =>
  REQUEST_TYPES.some((type) => type.id === value);
