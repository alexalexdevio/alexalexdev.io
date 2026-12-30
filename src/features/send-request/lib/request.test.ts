import { isRequestType, validateRequest } from './request';

describe('validateRequest', () => {
  it('accepts a complete request', () => {
    expect(validateRequest({ name: 'Anna', email: 'anna@company.com', message: 'Hi' })).toEqual({});
  });

  it('flags empty name and message and a malformed email', () => {
    expect(validateRequest({ name: '  ', email: 'anna@', message: '' })).toEqual({
      name: 'Enter your name',
      email: 'Enter an email like name@company.com',
      message: 'Add a few words about the request',
    });
  });
});

describe('isRequestType', () => {
  it('knows only the three request types', () => {
    expect(isRequestType('job')).toBe(true);
    expect(isRequestType('freelance')).toBe(true);
    expect(isRequestType('other')).toBe(true);
    expect(isRequestType('spam')).toBe(false);
  });
});
