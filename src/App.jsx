import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Zod schema (keeps validation centralized)
const schema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .refine((val) => /[A-Za-z]/.test(val), "Password must include a letter")
    .refine((val) => /[0-9]/.test(val), "Password must include a number"),
});

export default function App() {
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onSubmit",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data) {
    setServerMessage("");

    // Simulate a real submission (API call)
    await new Promise((r) => setTimeout(r, 600));

    console.log("✅ Valid submit:", data);
    setServerMessage(
      "Registration data is valid. Ready to send to the server!"
    );
    reset();
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Register</h1>
        <p className="sub">
          React Hook Form manages state, Zod validates via the resolver.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && <p className="error">{errors.email.message}</p>}
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="At least 8 chars"
              {...register("password")}
            />
            {errors.password && (
              <p className="error">{errors.password.message}</p>
            )}
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Create account"}
          </button>

          {serverMessage && <p className="success">{serverMessage}</p>}
        </form>
      </section>
    </main>
  );
}
