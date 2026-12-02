
import { useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  House,
  Mail,
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";

type LoginData = {
  email: string;
  password: string;
};

type RegisterData = {
  email: string;
  password: string;
};

type AuthCardProps = {
  onRegister: (data: RegisterData) => void;
  onSignUser: (data: LoginData) => void;
  onGoogleSignIn: () => void;
};

export function AuthCard({
  onRegister,
  onSignUser,
  onGoogleSignIn,
}: AuthCardProps) {
  const [isLoging, setIsLoging] = useState(true);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordError, setPasswordError] = useState("");

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    onSignUser({
      email: loginEmail,
      password: loginPassword,
    });
  };

  const handleRegister = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPasswordError("");

    if (registerPassword !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    onRegister({
      email: registerEmail,
      password: registerPassword,
    });

    setRegisterEmail("");
    setRegisterPassword("");
    setConfirmPassword("");
  };

  const inputWrapper =
    "flex items-center gap-3 rounded-xl border border-zinc-700 bg-zinc-950 px-4 transition focus-within:border-white focus-within:ring-2 focus-within:ring-white/20";

  const inputClass =
    "min-w-0 w-full bg-transparent py-3 text-base text-white outline-none placeholder:text-zinc-500";

  const labelClass = "text-sm font-medium text-zinc-200";

  const primaryButton =
    "w-full rounded-xl bg-white py-3 text-base font-semibold text-black transition hover:bg-zinc-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black";

  const toggleButton =
    "shrink-0 rounded-md p-1 text-zinc-400 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

  return (
    <main className="flex min-h-[100dvh] w-full items-center justify-center bg-black px-4 py-4 sm:px-6 sm:py-6">

      {/* Authentication card */}
      <section className="w-full max-w-md overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">

        {/* Header image */}
        <div className="relative h-32 w-full overflow-hidden sm:h-44">
          <img
            src="/images/apartment-building.png"
            alt="Modern apartment building"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/30 bg-black/30 backdrop-blur-sm">
                <House size={21} />
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em]">
                  PMS
                </p>
                <p className="text-xs text-white/80">
                  Property Management System
                </p>
              </div>
            </div>

            <h2 className="max-w-xs text-xl font-bold leading-tight text-white sm:text-2xl">
              Better property management starts here.
            </h2>
          </div>
        </div>

        {/* Form content */}
        <div className="px-5 py-5 sm:px-8 sm:py-7">

          <AnimatePresence mode="wait">
            {isLoging ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Welcome back
                </h1>

                <p className="mb-5 mt-1.5 text-sm text-zinc-400">
                  Please enter your details to sign in.
                </p>

                <form
                  onSubmit={handleLogin}
                  className="flex flex-col gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <label htmlFor="login-email" className={labelClass}>
                      Email address
                    </label>

                    <div className={inputWrapper}>
                      <Mail
                        size={19}
                        className="shrink-0 text-zinc-400"
                      />

                      <input
                        id="login-email"
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="Enter your email"
                        className={inputClass}
                        autoComplete="email"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="login-password" className={labelClass}>
                      Password
                    </label>

                    <div className={inputWrapper}>
                      <LockKeyhole
                        size={19}
                        className="shrink-0 text-zinc-400"
                      />

                      <input
                        id="login-password"
                        type={showLoginPassword ? "text" : "password"}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter your password"
                        className={inputClass}
                        autoComplete="current-password"
                        required
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowLoginPassword(!showLoginPassword)
                        }
                        className={toggleButton}
                        aria-label={
                          showLoginPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showLoginPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>

                  <button type="submit" className={primaryButton}>
                    Sign in
                  </button>

                  <p className="text-center text-sm text-zinc-400">
                    Don't have an account?{" "}
                    <button
                      type="button"
                      onClick={() => setIsLoging(false)}
                      className="font-semibold text-white hover:underline"
                    >
                      Register
                    </button>
                  </p>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="register"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Create your account
                </h1>

                <p className="mb-5 mt-1.5 text-sm text-zinc-400">
                  Set up your account and start managing your properties.
                </p>

                <form
                  onSubmit={handleRegister}
                  className="flex flex-col gap-3.5"
                >
                  <div className="flex flex-col gap-2">
                    <label htmlFor="register-email" className={labelClass}>
                      Email address
                    </label>

                    <div className={inputWrapper}>
                      <Mail
                        size={19}
                        className="shrink-0 text-zinc-400"
                      />

                      <input
                        id="register-email"
                        type="email"
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        placeholder="Enter your email"
                        className={inputClass}
                        autoComplete="email"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="register-password" className={labelClass}>
                      Password
                    </label>

                    <div className={inputWrapper}>
                      <LockKeyhole
                        size={19}
                        className="shrink-0 text-zinc-400"
                      />

                      <input
                        id="register-password"
                        type={showRegisterPassword ? "text" : "password"}
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        placeholder="Create a password"
                        className={inputClass}
                        autoComplete="new-password"
                        required
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowRegisterPassword(!showRegisterPassword)
                        }
                        className={toggleButton}
                        aria-label={
                          showRegisterPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showRegisterPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="confirm-password" className={labelClass}>
                      Confirm password
                    </label>

                    <div className={inputWrapper}>
                      <LockKeyhole
                        size={19}
                        className="shrink-0 text-zinc-400"
                      />

                      <input
                        id="confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm your password"
                        className={inputClass}
                        autoComplete="new-password"
                        required
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className={toggleButton}
                        aria-label={
                          showConfirmPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>

                  {passwordError && (
                    <p className="text-sm text-red-400" role="alert">
                      {passwordError}
                    </p>
                  )}

                  <button type="submit" className={primaryButton}>
                    Create account
                  </button>

                  <p className="text-center text-sm text-zinc-400">
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setPasswordError("");
                        setIsLoging(true);
                      }}
                      className="font-semibold text-white hover:underline"
                    >
                      Sign in
                    </button>
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Google sign-in */}
          <div className="mt-5">
            <div className="relative mb-4 flex items-center">
              <div className="flex-grow border-t border-zinc-800" />
              <span className="px-3 text-xs text-zinc-500 sm:text-sm">
                Or continue with
              </span>
              <div className="flex-grow border-t border-zinc-800" />
            </div>

            <button
              type="button"
              onClick={onGoogleSignIn}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-zinc-700 bg-zinc-900 py-3 text-base font-semibold text-white transition hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                className="h-5 w-5 shrink-0"
                aria-hidden="true"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.96 46.98 31.9 46.98 24.55z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48z"
                />
              </svg>

              Continue with Google
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
