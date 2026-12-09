
import { Menu } from "lucide-react";

type DashboardHeaderProps = {
  title: string;
  description: string;
  userName: string;
  onMenuClick: () => void;
};

export function DashboardHeader({
  title,
  description,
  userName,
  onMenuClick,
}: DashboardHeaderProps) {
  return (
    <header className="flex min-w-0 items-center justify-between gap-3 border-b border-zinc-800 bg-black px-4 py-5 sm:px-6 lg:px-8">

      <div className="flex min-w-0 items-center gap-3">

        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="!flex !h-10 !w-10 !min-h-10 !min-w-10 !shrink-0 !items-center !justify-center !rounded-lg !border !border-zinc-800 !bg-zinc-900 !p-0 lg:hidden"
        >
          <Menu
            size={24}
            strokeWidth={2}
            className="shrink-0 text-white"
          />
        </button>

        <div className="min-w-0">
          <h2 className="truncate text-xl font-bold text-white sm:text-2xl">
            {title}
          </h2>

          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            {description}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 font-semibold text-white sm:h-10 sm:w-10">
          {userName.charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0 max-w-24 sm:max-w-none">
          <p className="break-words text-xs font-semibold text-white sm:text-sm">
            {userName}
          </p>

          <p className="text-xs text-zinc-500">
            Landlord
          </p>
        </div>

      </div>
    </header>
  );
}
