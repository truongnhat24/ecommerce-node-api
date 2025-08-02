module.exports = {
  login: {
    $$strict: false,
    body: {
      type: "object",
      props: {
        email: { type: "string", empty: false, email: true },
        password: { type: "string", empty: false, min: 6 }
      }
    }
  },
  register: {
    $$strict: false,
    body: {
      type: "object",
      props: {
        username: { type: "string", empty: false, min: 3 },
        name: { type: "string", empty: false, min: 2 },
        email: { type: "string", empty: false, email: true },
        password: { type: "string", empty: false, min: 6 },
        address: { type: "string", empty: true, min: 1 },
        phone: { type: "string", empty: true, min: 9 }
      }
    }
  },
  verifyToken: {
    $$strict: false,
    body: {
      type: "object",
      props: {
        uid: { type: "string", empty: false },
        token: { type: "string", empty: false }
      }
    }
  }
};