import { Link, useNavigate } from "react-router-dom";
import { Icon } from "../assets/Icon";
import { tokenPacksEnabled } from "../lib/payments";
import { APP_STORE_URL } from "../site";

/**
 * 웹(앱 밖)에서 토큰이 더 필요할 때. 웹에는 광고가 없어서:
 * - 토큰 팩 판매가 열려 있으면(토스 심사 통과 후) 바로 토큰 구매 화면으로
 * - 그 전에는 iPhone 앱에서 광고로 받기 · 구독으로 매일 더 받기를 안내한다
 */
export function useTokenHelp(open: () => void) {
  const navigate = useNavigate();
  return () => (tokenPacksEnabled ? navigate("/membership#tokens") : open());
}

export function TokenHelpDialog({ onClose }: { onClose: () => void }) {
  return (
    <div className="dialog-backdrop" role="presentation" onClick={onClose}>
      <div className="dialog token-help" role="dialog" aria-modal="true" aria-labelledby="token-help-title" onClick={(e) => e.stopPropagation()}>
        <Icon name="coin" size={56} />
        <h2 id="token-help-title">AI 분석 횟수 더 받기</h2>
        <p>AI 분석 횟수는 매일 자정에 다시 채워져요. 지금 더 필요하면 이렇게 받을 수 있어요.</p>
        <ul className="token-ways">
          <li>
            <Icon name="phone" size={26} />
            <span>
              <b>iPhone 앱에서 광고 보기</b>
              같은 계정으로 로그인하면 광고 한 편에 1회, 하루 최대 5회
            </span>
          </li>
          <li>
            <Icon name="gem" size={26} />
            <span>
              <b>요금제로 매일 더 받기</b>
              하루 AI 분석 3~20회, 학습 단계 제한 없음, 광고 없음
            </span>
          </li>
          <li>
            <Icon name="chest" size={26} />
            <span>
              <b>보물상자 · 오픽게임 · 하루 목표</b>
              학습하면서 분석 횟수를 덤으로 받아요
            </span>
          </li>
        </ul>
        <div className="row-actions">
          <a className="btn btn-ghost" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
            앱 받기
          </a>
          <Link to="/membership" className="btn btn-primary" onClick={onClose}>
            요금제 보기
          </Link>
        </div>
      </div>
    </div>
  );
}
