import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import lockIcon from "../../assets/lock_icon.svg";
import mailIcon from "../../assets/mail_icon.svg";
import DecorativeBackground from "../../components/layout/DecorativeBackground";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import Input from "../../components/ui/Input";
import { useAuth } from "./AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const registeredMessage = location.state?.registeredMessage || "";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login({ email, password });
      navigate("/profile");
    } catch (err) {
      setError(err.message || "Failed to log in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex flex-1 items-center justify-center px-4 py-12">
      <DecorativeBackground />

      <Container className="relative z-10 w-full max-w-md px-8 py-10 text-white sm:px-12">
        <h1 className="mb-8 text-center text-2xl font-bold leading-snug">
          Bine ai revenit
          <br />
          influencer IT!
        </h1>

        {registeredMessage && (
          <div className="mb-5 rounded-lg bg-emerald-500/20 px-4 py-2 text-center text-sm text-emerald-100">
            {registeredMessage}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-lg bg-red-500/25 px-4 py-2 text-center text-sm text-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <Input
            icon={mailIcon}
            title="email"
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            icon={lockIcon}
            title="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="mt-2 flex justify-center">
            <Button
              type="submit"
              bgColor="dark"
              size="small"
              label={submitting ? "Logging in..." : "Log in"}
              disabled={submitting}
              className="px-10 py-2.5 text-lg font-semibold"
            />
          </div>
        </form>

        <div className="mt-6 flex flex-col items-center gap-2 text-center text-xs">
          {/* Phase 3: Link to Forgot Password page */}
          <span className="font-semibold text-white/90">Forgot password</span>
          <p className="text-white/90">
            No account? Press here to{" "}
            <Link to="/register" className="font-semibold text-sky-300 underline hover:text-sky-200">
              sign up
            </Link>
            .
          </p>
        </div>
      </Container>
    </div>
  );
}
