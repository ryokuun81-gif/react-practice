import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import LoginPage from "./LoginPage";
import HomePage from "./HomePage";
// これまでの練習コードは Practice.jsx にあります。
// 表示したいときは import Practice from "./Practice"; を追加して <Practice /> を返してください。

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    if (!supabase) return;

    // 起動時：前回のログイン状態を読み込む
    supabase.auth.getSession().then(({ data }) => setSession(data.session));

    // ログイン・ログアウトのたびに呼ばれる
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return session ? <HomePage session={session} /> : <LoginPage />;
}

export default App;
