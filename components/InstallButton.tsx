"use client";

import { useEffect, useRef, useState } from "react";
import { showToast } from "./Toast";

interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type Guide = "ios" | "ios-inapp" | "android";

// iOS에는 설치 창을 띄우는 API가 없어 '홈 화면에 추가' 방법을 안내합니다.
function detectGuide(): Guide | null {
  const ua = navigator.userAgent;
  // iPadOS는 자신을 Mac으로 표시하므로 터치 지원 여부로 구분합니다.
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (ios) return /KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line\/|DaumApps/i.test(ua) ? "ios-inapp" : "ios";
  return /Android/.test(ua) ? "android" : null;
}

function isInstalled() {
  return window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function ShareIcon() {
  return (
    <svg className="share-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 15V3M8 7l4-4 4 4M8 11H6v10h12V11h-2" />
    </svg>
  );
}

export default function InstallButton() {
  const [guide, setGuide] = useState<Guide | null>(null);
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setInstalled(isInstalled());
    setGuide(detectGuide());
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPromptEvent(e as InstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      dialog.current?.close();
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed || (!guide && !promptEvent)) return null;

  const install = async () => {
    if (!promptEvent) {
      dialog.current?.showModal();
      return;
    }
    setPromptEvent(null); // 설치 창은 이벤트마다 한 번만 띄울 수 있습니다.
    await promptEvent.prompt();
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      dialog.current?.close();
      showToast("주소를 복사했어요. Safari에 붙여넣어 주세요.");
    } catch {
      window.prompt("아래 주소를 복사해 Safari에서 열어주세요.", window.location.origin);
    }
  };

  return (
    <>
      <button type="button" className="btn btn-line install-btn" onClick={install}>앱 설치</button>
      <dialog
        ref={dialog}
        className="install-dialog"
        aria-labelledby="install-title"
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      >
        <div className="install-body">
          <h2 id="install-title">홈 화면에 밀접 추가하기</h2>
          {guide === "ios-inapp" && (
            <>
              <p>지금 보고 계신 앱 안에서는 설치할 수 없어요. 주소를 복사해 Safari에서 연 뒤 ‘앱 설치’를 다시 눌러주세요.</p>
              <button type="button" className="btn btn-green" onClick={copyLink}>주소 복사하기</button>
            </>
          )}
          {guide === "ios" && (
            <ol>
              <li><span>브라우저의 <b>공유</b> 버튼 <ShareIcon />을 눌러주세요. 보이지 않으면 <b>···</b> 메뉴 안에 있어요.</span></li>
              <li><span>목록을 내려 <b>홈 화면에 추가</b>를 선택해주세요. 보이지 않으면 <b>더 보기</b>를 눌러주세요.</span></li>
              <li><span>오른쪽 위 <b>추가</b>를 누르면 완료돼요.</span></li>
            </ol>
          )}
          {guide === "android" && (
            <ol>
              <li><span>브라우저의 <b>메뉴</b> 버튼을 눌러주세요.</span></li>
              <li><span><b>홈 화면에 추가</b> 또는 <b>앱 설치</b>를 선택해주세요.</span></li>
            </ol>
          )}
          <button type="button" className="btn btn-line" onClick={() => dialog.current?.close()}>닫기</button>
        </div>
      </dialog>
    </>
  );
}
