
import { useState } from "react";
import type { FormEvent } from "react";
import {
  House,
  UserRound,
  Mail,
  Phone,
  ArrowRight,
} from "lucide-react";
import type { UserProfile } from "../types/UserProfile";

type UserProfileFormData = Pick<
  UserProfile,
  "email" | "name" | "phoneNumber"
>;

type UserProfileFormProps = {
  onRegisterUserProfile: (data: UserProfileFormData) => void;
  initialName?: string;
  initialEmail?: string;
  initialPhoneNumber?: string;
};

export function UserProfileForm({
  onRegisterUserProfile,
  initialEmail,
  initialName,
  initialPhoneNumber,
}: UserProfileFormProps) {
  const [email, setEmail] = useState(initialEmail ?? "");
  const [name, setName] = useState(initialName ?? "");
  const [phoneNumber, setPhoneNumber] = useState(
    initialPhoneNumber ?? ""
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    onRegisterUserProfile({
      email: email.trim(),
      name: name.trim(),
      phoneNumber: phoneNumber.trim(),
    });
  };

  const inputWrapper =
    "flex items-center gap-3 rounded-xl border border-zinc-700 bg-zinc-900 px-4 transition focus-within:border-white focus-within:ring-1 focus-within:ring-white";

  const inputClass =
    "min-w-0 w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500";

  const labelClass = "font-medium text-sm text-zinc-200";
  const iconClass = "shrink-0 text-zinc-400";

  return (
    <div className="grid min-h-screen bg-black text-white md:grid-cols-2">

      {/* Form section */}
      <div className="flex min-h-screen items-center justify-center px-6 py-8 sm:px-12 lg:px-20">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <div className="mb-7 flex items-center gap-3">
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

            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Complete your profile
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Add a few details to get your property management
              dashboard ready.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="profile-name" className={labelClass}>
                Full name
              </label>

              <div className={inputWrapper}>
                <UserRound size={19} className={iconClass} />
                <input
                  id="profile-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="profile-email" className={labelClass}>
                Email address
              </label>

              <div className={inputWrapper}>
                <Mail size={19} className={iconClass} />
                <input
                  id="profile-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={inputClass}
                  required
                />
              </div>

              <p className="text-xs text-zinc-500">
                Use the email associated with your account.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="profile-phone" className={labelClass}>
                Phone number
              </label>

              <div className={inputWrapper}>
                <Phone size={19} className={iconClass} />
                <input
                  id="profile-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="e.g. +254 7XX XXX XXX"
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 font-semibold text-black transition hover:bg-zinc-200 active:scale-[0.99]"
            >
              Save profile
              <ArrowRight size={18} />
            </button>

            <p className="text-center text-xs leading-5 text-zinc-500">
              Your information helps personalize your PMS dashboard.
            </p>
          </form>
        </div>
      </div>

      
      <div className="relative order-first flex h-56 flex-col justify-between overflow-hidden p-6 text-white sm:h-64 sm:p-8 md:order-none md:min-h-screen md:h-auto md:p-8 lg:p-12">

        <img
          src="/images/apartment-building.png"
          alt="Modern apartment building"
          className="absolute inset-0 h-full w-full object-cover brightness-110"
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-black/20 backdrop-blur-sm">
            <House size={25} strokeWidth={1.8} />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">
              PMS
            </p>
            <p className="mt-1 text-sm text-white/90">
              Property Management System
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-md py-5">
          <h2 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            Better property management starts here.
          </h2>

          <p className="mt-3 text-sm leading-6 text-white/90 sm:text-base sm:leading-7">
            Keep property records organized, track your tenants,
            and manage your rentals from one place.
          </p>
        </div>

        <p className="relative z-10 text-xs text-white/80 sm:text-sm">
          Simplifying the way you manage properties.
        </p>
      </div>
    </div>
  );
}
