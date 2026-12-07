import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import lockIcon from "../../assets/lock_icon.svg";
import mailIcon from "../../assets/mail_icon.svg";
import DecorativeBackground from "../../components/layout/DecorativeBackground";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import Input from "../../components/ui/Input";
import { apiRequest } from "../../services/api";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState("request"); // "request" | "reset"
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleRequestReset(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    setSubmitting(true);

    try {
      const data = await apiRequest("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      setToken(data.resetToken || "");
      setInfo("Reset token generated. Enter your new password below.");
      setStep("reset");
    } catch (err) {
      setError(err.message || "Failed to request password reset.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResetPassword(e) {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      await apiRequest("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password, confirmPassword }),
      });
      navigate("/login", {
        state: { registeredMessage: "Password updated! You can now log in." },
      });
    } catch (err) {
      setError(err.message || "Failed to reset password.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex flex-1 items-center justify-center px-4 py-12">
      <DecorativeBackground />

      <Container className="relative z-10 w-full max-w-md px-8 py-10 text-white sm:px-12">
        <h1 className="mb-8 text-center text-2xl font-bold leading-snug">
          Forgot password
        </h1>

        {info && (
          <div className="mb-5 rounded-lg bg-emerald-500/20 px-4 py-2 text-center text-xs text-emerald-100">
            {info}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-lg bg-red-500/25 px-4 py-2 text-center text-sm text-red-100">
            {error}
          </div>
        )}

        {step === "request" ? (
          <form onSubmit={handleRequestReset} className="flex flex-col gap-6">
            <Input
              icon={mailIcon}
              title="email"
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="mt-2 flex justify-center">
              <Button
                type="submit"
                bgColor="dark"
                size="small"
                label={submitting ? "Sending..." : "Send"}
                disabled={submitting}
                className="px-10 py-2.5 text-lg font-semibold"
              />
            </div>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="flex flex-col gap-5">
            <Input
              icon={lockIcon}
              title="token"
              placeholder="Reset token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
            />

            <Input
              icon={lockIcon}
              title="password"
              type="password"
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Input
              icon={lockIcon}
              title="confirmPassword"
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <div className="mt-2 flex justify-center">
              <Button
                type="submit"
                bgColor="dark"
                size="small"
                label={submitting ? "Updating..." : "Reset password"}
                disabled={submitting}
                className="px-8 py-2.5 text-base font-semibold"
              />
            </div>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-white/90">
          Remembered your password?{" "}
          <Link to="/login" className="font-semibold text-sky-300 underline hover:text-sky-200">
            Log in
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
