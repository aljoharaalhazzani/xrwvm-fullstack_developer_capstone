import React, { useState } from "react";

export default function Register() {
  const [message, setMessage] = useState("");

  async function handleRegister(event) {
    event.preventDefault();
    setMessage("");

    const fields = new FormData(event.currentTarget);
    const account = Object.fromEntries(fields);

    try {
      const response = await fetch("/djangoapp/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(account),
      });

      const result = await response.json();
      if (!response.ok) {
        setMessage(result.message || result.error || "Registration failed.");
        return;
      }

      setMessage(result.message || result.status || "Account registered.");
    } catch {
      setMessage("Could not complete registration. Please try again.");
    }
  }

  return (
    <main className="container py-4">
      <h1>Sign-up</h1>

      <form onSubmit={handleRegister}>
        <div className="mb-3">
          <label htmlFor="register-username">Username</label>
          <input id="register-username" name="userName" type="text"
                 className="form-control" autoComplete="username" required />
        </div>

        <div className="mb-3">
          <label htmlFor="register-first-name">First Name</label>
          <input id="register-first-name" name="firstName" type="text"
                 className="form-control" autoComplete="given-name" required />
        </div>

        <div className="mb-3">
          <label htmlFor="register-last-name">Last Name</label>
          <input id="register-last-name" name="lastName" type="text"
                 className="form-control" autoComplete="family-name" required />
        </div>

        <div className="mb-3">
          <label htmlFor="register-email">Email</label>
          <input id="register-email" name="email" type="email"
                 className="form-control" autoComplete="email" required />
        </div>

        <div className="mb-3">
          <label htmlFor="register-password">Password</label>
          <input id="register-password" name="password" type="password"
                 className="form-control" autoComplete="new-password" required />
        </div>

        <button type="submit" className="btn btn-primary">Register</button>
      </form>

      <p role="status">{message}</p>
    </main>
  );
}
