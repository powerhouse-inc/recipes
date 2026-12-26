/** The dev server the tests share, read by the config and the helpers. */
export const PORT = 4199;
export const BASE_URL = `http://localhost:${PORT}`;

/** Where the config leaves the server's sign-in secret for the workers. */
export const SECRET_ENV = "CONNECT_ROUTES_SIGN_IN_SECRET";
