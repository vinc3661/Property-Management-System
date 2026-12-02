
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
  const [isLoging, setIsLoging] = useState<boolean>(true);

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
    "flex items-center gap-3 rounded-xl border border-zinc-700 bg-zinc-900 px-3 sm:px-4 transition focus-within:border-white focus-within:ring-1 focus-within:ring-white";

  const inputClass =
    "min-w-0 w-full bg-transparent py-2.5 sm:py-3 text-sm text-white outline-none placeholder:text-zinc-500";

  const labelClass = "font-medium text-sm text-zinc-200";

  const primaryButton =
    "w-full rounded-xl bg-white py-2.5 sm:py-3 font-semibold text-black transition hover:bg-zinc-200 active:scale-[0.99]";

  const toggleButton =
    "shrink-0 text-zinc-400 transition hover:text-white";

  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr] bg-black text-white md:grid-cols-2 md:grid-rows-1">

      
      <div className="order-2 flex min-h-0 items-start justify-center px-5 pt-4 pb-6 sm:px-10 sm:py-8 md:order-1 md:min-h-screen md:items-center md:px-12 md:py-10 lg:px-20">
        <div className="w-full max-w-md">

          
          <div className="mb-3 hidden items-center gap-3 md:mb-8 md:flex">
            <House size={25} strokeWidth={1.8} />

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">
                PMS
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Property Management System
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isLoging ? (
              <motion.div
                key="login"
                className="w-full"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Welcome back
                </h2>

                <p className="mb-3 mt-1 text-sm text-zinc-400 sm:mb-8">
                  Please enter your details to sign in.
                </p>

                <form
                  onSubmit={handleLogin}
                  className="flex flex-col gap-3 sm:gap-5"
                >
                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Email address</label>

                    <div className={inputWrapper}>
                      <Mail size={19} className="shrink-0 text-zinc-400" />
                      <input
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

                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Password</label>

                    <div className={inputWrapper}>
                      <LockKeyhole
                        size={19}
                        className="shrink-0 text-zinc-400"
                      />
                      <input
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

                  <button
                    type="button"
                    onClick={() => setIsLoging(false)}
                    className="text-sm text-zinc-400 transition hover:text-white"
                  >
                    Don't have an account?{" "}
                    <span className="font-semibold text-white">Register</span>
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="register"
                className="w-full"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Create your account
                </h2>

                <p className="mb-3 mt-1 text-sm text-zinc-400 sm:mb-8">
                  Set up your account and take the first step towards
                  effortless property management.
                </p>

                <form
                  onSubmit={handleRegister}
                  className="flex flex-col gap-3 sm:gap-5"
                >
                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Email address</label>

                    <div className={inputWrapper}>
                      <Mail size={19} className="shrink-0 text-zinc-400" />
                      <input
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

                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Password</label>

                    <div className={inputWrapper}>
                      <LockKeyhole
                        size={19}
                        className="shrink-0 text-zinc-400"
                      />
                      <input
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

                  <div className="flex flex-col gap-1.5">
                    <label className={labelClass}>Confirm password</label>

                    <div className={inputWrapper}>
                      <LockKeyhole
                        size={19}
                        className="shrink-0 text-zinc-400"
                      />
                      <input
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
                    <p className="text-sm text-red-400">{passwordError}</p>
                  )}

                  <button type="submit" className={primaryButton}>
                    Create account
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPasswordError("");
                      setIsLoging(true);
                    }}
                    className="text-sm text-zinc-400 transition hover:text-white"
                  >
                    Already have an account?{" "}
                    <span className="font-semibold text-white">Sign in</span>
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          
          <div className="mt-3 sm:mt-7">
            <div className="relative mb-3 flex items-center sm:mb-5">
              <div className="flex-grow border-t border-zinc-800" />
              <span className="px-3 text-xs text-zinc-500 sm:text-sm">
                Or continue with
              </span>
              <div className="flex-grow border-t border-zinc-800" />
            </div>

            <button
              type="button"
              onClick={onGoogleSignIn}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-zinc-700 bg-zinc-900 py-2.5 font-semibold text-white transition hover:border-zinc-500 hover:bg-zinc-800 sm:py-3"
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
      </div>

      
      <div className="relative order-1 flex h-28 flex-col justify-between overflow-hidden p-3 text-white sm:h-36 sm:p-6 md:order-2 md:h-auto md:min-h-screen md:p-8 lg:p-12">
        <img
          src="/images/apartment-building.png"
          alt="Modern apartment building"
          className="absolute inset-0 h-full w-full object-cover brightness-110"
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/30 bg-black/20 backdrop-blur-sm md:h-11 md:w-11">
            <House size={22} strokeWidth={1.8} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] sm:text-sm">
              PMS
            </p>
            <p className="mt-1 text-xs text-white/90">
              Property Management System
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-md py-1 md:py-5">
          <h2 className="text-lg font-bold leading-tight sm:text-2xl lg:text-4xl">
            Better property management starts here.
          </h2>

          <p className="mt-2 hidden text-sm leading-6 text-white/90 sm:block sm:text-base sm:leading-7">
            Keep property records organized, track your tenants, and manage
            your rentals from one place.
          </p>
        </div>

        <p className="relative z-10 hidden text-sm text-white/80 md:block">
          Simplifying the way you manage properties.
        </p>
      </div>
    </div>
  );
}
