import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { Marquee } from "../components/Bits";
import { LogoBuild } from "../components/Demos";
import { signInWithApple, signInWithEmail, signInWithGoogle, useAuth } from "../lib/auth";

export function Login() {
  const { user, ready } = useAuth();
  const location = useLocation();
  // 같은 사이트 안의 경로만 허용(외부 주소로 튕기는 오픈 리다이렉트 방지)
  const rawNext = new URLSearchParams(location.search).get("next") || "/study";
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/study";
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (ready && user) return <Navigate to={next} replace />;

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (e) {
      const code = (e as { code?: string }).code ?? "";
      if (code !== "auth/popup-closed-by-user" && code !== "auth/cancelled-popup-request") {
        const messages: Record<string, string> = {
          "auth/operation-not-allowed": "이 로그인 방식은 아직 준비 중이에요.",
          "auth/unauthorized-domain": "이 주소에서는 아직 로그인을 열지 않았어요.",
          "auth/popup-blocked": "팝업이 차단됐어요. 브라우저에서 팝업을 허용해 주세요.",
          "auth/network-request-failed": "네트워크 연결을 확인해 주세요.",
          "auth/invalid-credential": "이메일 또는 비밀번호가 맞지 않아요.",
          "auth/invalid-email": "이메일 형식을 확인해 주세요.",
          "auth/too-many-requests": "시도가 너무 많아요. 잠시 후 다시 시도해 주세요.",
        };
        // 원인 코드를 함께 보여 줘야 문의가 왔을 때 바로 찾는다.
        setError(`${messages[code] ?? "로그인하지 못했어요. 다시 시도해 주세요."} (${code || "unknown"})`);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login">
      <Marquee label="" speed={70} className="login-backdrop">
        {["SPEAK", "EVERY", "DAY", "DailyOPIc"].map((w) => (
          <span key={w}>{w}</span>
        ))}
      </Marquee>
      <LogoBuild className="login-logo" />
      <Link to="/" className="login-home" aria-label="데일리오픽 홈">
        <img src="/images/logo-mark.png" alt="" width={32} height={32} />
        데일리오픽
      </Link>

      <div className="login-inner">
        {next.includes("vs=") && <p className="login-challenge">친구가 보낸 도전장이 기다리고 있어요! 로그인하고 바로 대결해요</p>}
        <p className="login-kicker">매일 말하는 연습이 등급을 만드는</p>
        <h1 className="login-title">
          AI 스피킹 루틴 <span>데일리오픽</span>
        </h1>
        <p className="login-offer">
          로그인만 하면 <mark>오늘의 문제와 AI 분석</mark>을 바로 시작해요
        </p>
        <ul className="login-checks">
          <li>한 단계씩 이어지는 실전 문제</li>
          <li>예상 등급 · 5개 영역 분석</li>
          <li>잘한 점 · 개선할 점 피드백</li>
        </ul>

        <button className="login-primary" disabled={busy} onClick={() => run(signInWithGoogle)}>
          <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
            </svg>
          Google로 계속하기
        </button>

        <button className="login-primary apple" disabled={busy} onClick={() => run(signInWithApple)}>
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor">
              <path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.47.83-.72 0-1.82-.81-2.99-.79-1.54.02-2.96.9-3.75 2.27-1.6 2.78-.41 6.89 1.15 9.14.76 1.1 1.67 2.34 2.86 2.29 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.39-.92-2.4-3.65zM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.01.61-2.66 1.37-.58.67-1.09 1.75-.96 2.79 1.02.08 2.05-.52 2.68-1.27z" />
            </svg>
          Apple로 계속하기
        </button>

        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}

        {emailOpen ? (
          <form
            className="login-email"
            onSubmit={(e) => {
              e.preventDefault();
              void run(() => signInWithEmail(email, password));
            }}
          >
            <input
              id="login-email"
              type="email"
              autoComplete="username"
              placeholder="이메일"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button className="login-primary email" disabled={busy || !email || !password}>
              이메일로 로그인
            </button>
          </form>
        ) : (
          <button className="login-email-toggle" type="button" onClick={() => setEmailOpen(true)}>
            이메일로 로그인
          </button>
        )}

        <div className="login-links">
          <Link to="/help">로그인에 어려움이 있나요?</Link>
          <Link to="/terms">이용약관</Link>
          <Link to="/privacy">개인정보처리방침</Link>
        </div>
        <p className="login-note">iPhone 앱의 기존 기록은 아직 웹과 연결되지 않아요.</p>
      </div>
    </div>
  );
}
