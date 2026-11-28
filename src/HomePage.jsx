import { supabase } from "./supabaseClient";

function HomePage({ session }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-lg">
        <h1 className="mb-2 text-2xl font-bold text-slate-800">ようこそ！</h1>
        <p className="mb-6 break-all text-sm text-slate-500">
          {session.user.email} でログイン中です
        </p>
        <button
          onClick={() => supabase.auth.signOut()}
          className="w-full rounded-lg border border-slate-300 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          ログアウト
        </button>
      </div>
    </div>
  );
}

export default HomePage;
