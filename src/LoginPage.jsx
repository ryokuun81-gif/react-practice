import { useState } from "react";
import { supabase } from "./supabaseClient";

const ERROR_MESSAGES = {
  "Invalid login credentials": "メールアドレスまたはパスワードが違います",
  "Email not confirmed": "メールアドレスの確認が済んでいません。確認メールのリンクを開いてください",
  "User already registered": "このメールアドレスはすでに登録されています",
};

function LoginPage() {
  const [mode, setMode] = useState("login"); // "login" または "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const isLogin = mode === "login";

  function validate() {
    const next = {};
    if (email === "") {
      next.email = "メールアドレスを入力してください";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "メールアドレスの形式が正しくありません";
    }
    if (password === "") {
      next.password = "パスワードを入力してください";
    } else if (password.length < 8) {
      next.password = "パスワードは8文字以上で入力してください";
    }
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    if (isLogin) {
      // ログイン成功すると App 側の onAuthStateChange が画面を切り替える
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) setErrors({ form: ERROR_MESSAGES[error.message] ?? error.message });
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setErrors({ form: ERROR_MESSAGES[error.message] ?? error.message });
      } else if (!data.session) {
        // Supabase の「メール確認」がオンのときはここに来る
        setMessage("確認メールを送りました。メール内のリンクを開いてから、ログインしてください。");
        setMode("login");
      }
    }
    setLoading(false);
  }

  function switchMode() {
    setMode(isLogin ? "signup" : "login");
    setErrors({});
    setMessage("");
  }

  const inputClass = (hasError) =>
    `w-full rounded-lg border px-3 py-2 text-slate-800 outline-none focus:ring-2 ${
      hasError
        ? "border-red-400 focus:ring-red-200"
        : "border-slate-300 focus:border-blue-500 focus:ring-blue-200"
    }`;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-1 text-2xl font-bold text-slate-800">
          {isLogin ? "ログイン" : "新規登録"}
        </h1>
        <p className="mb-6 text-sm text-slate-500">
          {isLogin
            ? "アカウント情報を入力してください"
            : "メールアドレスとパスワードを決めてください"}
        </p>

        {!supabase && (
          <p className="mb-5 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
            Supabase の設定がまだです。.env.example を参考に .env.local を作り、開発サーバーを起動し直してください。
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
              メールアドレス
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClass(errors.email)}
            />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
              パスワード
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete={isLogin ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="8文字以上"
                className={`${inputClass(errors.password)} pr-16`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 px-3 text-sm text-slate-500 hover:text-slate-700"
              >
                {showPassword ? "隠す" : "表示"}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
          </div>

          {errors.form && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{errors.form}</p>
          )}

          <button
            type="submit"
            disabled={loading || !supabase}
            className="w-full rounded-lg bg-blue-600 py-2.5 font-semibold text-white transition hover:bg-blue-700 active:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "送信中..." : isLogin ? "ログイン" : "登録する"}
          </button>
        </form>

        {message && (
          <p className="mt-5 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">{message}</p>
        )}

        <p className="mt-6 text-center text-sm text-slate-500">
          {isLogin ? "アカウントをお持ちでない方は " : "すでにアカウントをお持ちの方は "}
          <button
            type="button"
            onClick={switchMode}
            className="font-medium text-blue-600 hover:underline"
          >
            {isLogin ? "新規登録" : "ログイン"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
