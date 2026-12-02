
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
    "flex items-center gap-3 rounded-xl border border-zinc-700 bg-zinc-900 px-4 transition focus-within:border-white focus-within:ring-1 focus-within:ring-white";

  const inputClass =
    "w-full bg-transparent py-3 text-white outline-none placeholder:text-zinc-500";

  const labelClass = "font-medium text-sm text-zinc-200";

  const primaryButton =
    "w-full rounded-xl bg-white py-3 font-semibold text-black transition hover:bg-zinc-200 active:scale-[0.99]";

  const toggleButton =
    "text-zinc-400 transition hover:text-white";

  
  
  
  
  
  
  
  
  
  
  
  
  
  
  return (
    <div className="grid min-h-screen bg-black text-white md:grid-cols-2">
      
      <div className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-12 lg:px-20">
        <div className="w-full max-w-md">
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

                <p className="mb-8 mt-2 text-sm text-zinc-400">
                  Please enter your details to sign in.
                </p>

                <form onSubmit={handleLogin} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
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

                  <div className="flex flex-col gap-2">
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
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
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

                <p className="mb-8 mt-2 text-sm text-zinc-400">
                  Set up your account and take the first step towards effortless
                  property management.
                </p>

                <form
                  onSubmit={handleRegister}
                  className="flex flex-col gap-5"
                >
                  <div className="flex flex-col gap-2">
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

                  <div className="flex flex-col gap-2">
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

                  <div className="flex flex-col gap-2">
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

        
          <div className="mt-7">
            <div className="relative mb-5 flex items-center">
              <div className="flex-grow border-t border-zinc-800" />
              <span className="px-3 text-sm text-zinc-500">
                Or continue with
              </span>
              <div className="flex-grow border-t border-zinc-800" />
            </div>

            <button
              type="button"
              onClick={onGoogleSignIn}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-zinc-700 bg-zinc-900 py-3 font-semibold text-white transition hover:bg-zinc-800"
            >
              
              Continue with Google
            </button>
          </div>
        </div>
      </div>

      
      <div className="relative hidden min-h-screen flex-col justify-between overflow-hidden p-8 text-white md:flex lg:p-12">
        <img
          src="/images/apartment-building.png"
          alt="Modern apartment building"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/10">
              <House size={25} strokeWidth={1.8} />
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">
                PMS
              </p>
              <p className="mt-1 text-sm text-white/70">
                Property Management System
              </p>
            </div>
          </div>

          <div className="relative z-10 max-w-md py-5">
            <h2 className="text-3xl font-bold leading-tight lg:text-4xl">
              Better property management starts here.
            </h2>

            <p className="mt-3 text-base leading-7 text-white/80">
              Keep property records organized, track your tenants, and manage
              your rentals from one place.
            </p>
          </div>

          <p className="relative z-10 text-sm text-white/60">
            Simplifying the way you manage properties.
          </p>
        </div>
      </div>
    </div>
  );
}