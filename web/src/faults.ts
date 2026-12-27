import { CaptchaError } from "./turnstile";
import { ForbiddenError } from "./permissions";
import { PluggieConfigError, PluggieError } from "./pluggie";

/** Pluggie did not answer, or answered something the app cannot read. */
export class UpstreamError extends Error {
  override name = "UpstreamError";
}

/** The browser sent something the app cannot accept; `fields` names what to correct. */
export class InputError extends Error {
  override name = "InputError";
  constructor(readonly fields: readonly string[]) {
    super(`invalid input: ${fields.join(", ")}`);
  }
}

/** The request is valid but the data no longer allows it. The message is shown to the user. */
export class ConflictError extends Error {
  override name = "ConflictError";
}

export interface Fault {
  readonly status: number;
  readonly code: string;
  readonly error: string;
}

const UNREACHABLE = "Hearth cannot reach its data right now. Please try again in a moment.";

const FIELD_NAMES: Readonly<Record<string, string>> = {
  dueAt: "due date",
  title: "title",
  value: "value",
  name: "name",
  email: "email",
  date: "day",
  start: "time",
  text: "note",
  dataBase64: "file",
};

function pluggieFault(e: PluggieError): Fault {
  const code = e.code;
  if (code === "E_NOT_FOUND" || e.status === 404)
    return { status: 404, code: "E_NOT_FOUND", error: "That record no longer exists." };
  if (code === "E_CONFLICT" || e.status === 409)
    return {
      status: 409,
      code: "E_CONFLICT",
      error: "This was changed by someone else. Reload and try again.",
    };
  if (e.status === 429)
    return { status: 429, code, error: "That was a lot at once. Wait a minute and try again." };
  if (/VALIDATION|INVALID/i.test(code) || e.status === 422)
    return {
      status: 400,
      code: "E_VALIDATION",
      error: "Something in the form is not right. Check the details and try again.",
    };
  // A refused Worker token is our fault, so it must not look like the visitor's session ended.
  return { status: 502, code, error: UNREACHABLE };
}

/** What a visitor is told about an error: a plain sentence, never the platform's own message. */
export function fault(e: unknown): Fault {
  if (e instanceof PluggieError) return pluggieFault(e);
  if (e instanceof UpstreamError) return { status: 502, code: "E_UPSTREAM", error: UNREACHABLE };
  if (e instanceof ForbiddenError)
    return { status: 403, code: "E_FORBIDDEN", error: "Your role does not allow that." };
  if (e instanceof CaptchaError)
    return {
      status: 400,
      code: "E_CAPTCHA",
      error: "The human check did not pass. Please try it again.",
    };
  if (e instanceof ConflictError) return { status: 409, code: "E_CONFLICT", error: e.message };
  if (e instanceof InputError) {
    const names = e.fields.map((f) => FIELD_NAMES[f]).filter((n) => n !== undefined);
    return {
      status: 400,
      code: "E_VALIDATION",
      error: names.length > 0 ? `Please check the ${names.join(" and ")}.` : "Please check the form.",
    };
  }
  if (e instanceof PluggieConfigError)
    return { status: 503, code: "E_UNCONFIGURED", error: "Hearth is not set up yet." };
  return { status: 500, code: "E_INTERNAL", error: "Something went wrong. Please try again." };
}

type Fetch = (request: Request) => Promise<Response>;

/** Gives every call to Pluggie a time limit and one error type for "no answer". */
export function reliable(inner: Fetch, timeoutMs = 15_000): Fetch {
  return async (request) => {
    try {
      return await inner(new Request(request, { signal: AbortSignal.timeout(timeoutMs) }));
    } catch (cause) {
      throw new UpstreamError(`no answer from ${new URL(request.url).pathname}`, { cause });
    }
  };
}
