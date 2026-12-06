import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import lockIcon from "../../assets/lock_icon.svg";
import mailIcon from "../../assets/mail_icon.svg";
import personIcon from "../../assets/person_icon.svg";
import phoneIcon from "../../assets/phone_icon.svg";
import DecorativeBackground from "../../components/layout/DecorativeBackground";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import Input from "../../components/ui/Input";
import { useAuth } from "./AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(field) {
    return (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      setFieldErrors((prev) => ({ ...prev, [field]: "" }));
    };
  }

  function validate() {
    const errors = {};
    if (form.password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }
    if (form.password !== form.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      await register(form);
      navigate("/login", {
        state: { registeredMessage: "Account created! You can now log in." },
      });
    } catch (err) {
      setServerError(err.message || "Failed to register.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex flex-1 items-center justify-center px-4 py-12">
      <DecorativeBackground />

      <Container className="relative z-10 w-full max-w-md px-8 py-10 text-white sm:px-12">
        <h1 className="mb-8 text-center text-2xl font-bold leading-snug">
          Pregatit sa devii influencer IT?
        </h1>

        {serverError && (
          <div className="mb-5 rounded-lg bg-red-500/25 px-4 py-2 text-center text-sm text-red-100">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <Input
            icon={personIcon}
            title="fullName"
            placeholder="Full name"
            value={form.fullName}
            onChange={handleChange("fullName")}
            required
          />

          <Input
            icon={phoneIcon}
            title="phone"
            type="tel"
            placeholder="Telephone"
            value={form.phone}
            onChange={handleChange("phone")}
            required
          />

          <Input
            icon={mailIcon}
            title="email"
            type="email"
            placeholder="E-mail"
            value={form.email}
            onChange={handleChange("email")}
            required
          />

          <Input
            icon={lockIcon}
            title="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange("password")}
            error={fieldErrors.password}
            required
          />

          <Input
            icon={lockIcon}
            title="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange("confirmPassword")}
            error={fieldErrors.confirmPassword}
            required
          />

          <div className="mt-2 flex justify-center">
            <Button
              type="submit"
              bgColor="dark"
              size="small"
              label={submitting ? "Signing up..." : "Sign up"}
              disabled={submitting}
              className="px-10 py-2.5 text-lg font-semibold"
            />
          </div>
        </form>

        <p className="mt-6 text-center text-xs text-white/90">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-sky-300 underline hover:text-sky-200">
            Log in
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
