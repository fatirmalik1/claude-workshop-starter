// Synchronously invoke an Express-style middleware or route handler with a
// mock request and response, and report what it did.
//
// The test runner in tests/run-all.js is synchronous and this project has no
// HTTP test library, so this is how route-level behaviour is asserted here.
//
//   const res = invoke(validateEmail, { body: { email: 'a@b.com' } });
//   res.status      -> 200 by default, or whatever the handler set
//   res.body        -> whatever was passed to res.json()
//   res.nextCalled  -> true if the middleware allowed the request through

function invoke(handler, reqOverrides = {}) {
  const req = { body: {}, params: {}, query: {}, headers: {}, ...reqOverrides };

  const result = { status: 200, body: undefined, nextCalled: false };

  const res = {
    status(code) { result.status = code; return res; },
    json(payload) { result.body = payload; return res; },
    send(payload) { result.body = payload; return res; }
  };

  handler(req, res, () => { result.nextCalled = true; });

  return result;
}

module.exports = invoke;
