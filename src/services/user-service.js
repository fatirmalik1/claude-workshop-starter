// In-memory user store. Not production code — no persistence, no validation.
const users = [];

function registerUser({ email, name }) {
  const user = { id: users.length + 1, email, name, createdAt: new Date().toISOString() };
  users.push(user);
  return user;
}

function listUsers() { return users; }

function reset() { users.length = 0; }

module.exports = { registerUser, listUsers, reset };
