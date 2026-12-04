export const VERIFY_EMAIL_PATH = '/verify-email'

export const VERIFY_EMAIL_QUERY_KEY = 'email'

export function buildVerifyEmailPath(email: string) {
  return `${VERIFY_EMAIL_PATH}?${new URLSearchParams({ [VERIFY_EMAIL_QUERY_KEY]: email }).toString()}`
}
