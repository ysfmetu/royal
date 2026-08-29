"use client";

import { useActionState, useState } from "react";
import { loginAction } from "../../actions";
import { Eye, EyeOff } from "lucide-react";

/**
 * Admin Login Form Component.
 * Implements accessible labels, show/hide password, loading states,
 * and double-submit prevention.
 */
export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="mt-8 space-y-6">
      {state?.error && (
        <div
          role="alert"
          className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-600 font-medium"
        >
          {state.error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-stone-700">
            E-posta Adresi
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={isPending}
            className="mt-1 block w-full rounded border border-stone-300 px-3 py-2 text-stone-900 placeholder-stone-400 focus:border-forest focus:ring-forest focus:ring-1 sm:text-sm outline-none transition-colors disabled:bg-stone-50"
            placeholder="admin@royalpeyzaj.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-stone-700">
            Parola
          </label>
          <div className="relative mt-1">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              disabled={isPending}
              className="block w-full rounded border border-stone-300 pl-3 pr-10 py-2 text-stone-900 placeholder-stone-400 focus:border-forest focus:ring-forest focus:ring-1 sm:text-sm outline-none transition-colors disabled:bg-stone-50"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isPending}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-stone-400 hover:text-stone-600 focus:outline-none disabled:opacity-50"
              aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      <div>
        <button
          type="submit"
          disabled={isPending}
          className="flex w-full min-h-[44px] items-center justify-center rounded bg-forest px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-forest/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isPending ? "Giriş yapılıyor..." : "Giriş Yap"}
        </button>
      </div>
    </form>
  );
}
