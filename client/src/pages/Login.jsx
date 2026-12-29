import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/authContext";
import Button from "../components/Button";
import Input from "../components/Input";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ?? "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid w-full max-w-xl grid-cols-1 overflow-hidden bg-[#0d1326] rounded-2xl
    shadow-[0_0_24px_rgba(56,130,246,0.14)]">
      <div className="flex flex-col justify-center p-8 md:p-12">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            Login
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Sign in to your kafra account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            id="email"
            label="Email"
            type="email"
            required
            placeholder="email@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            id="password"
            label="Password"
            type="password"
            required
            placeholder="••••••••"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="accent"
            disabled={loading}
            className="mt-2 h-10 w-full font-semibold"
          >
            {loading ? "Logging in..." : "Log in"}
          </Button>
          </form>
      </div>
    </div>
  );
};

export default Login;
