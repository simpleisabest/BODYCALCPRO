"use client";

/**
 * BlogInteractiveDock — 블로그 글 상세(/blog/[slug])에 바로 심는 무의존 경량 인터랙티브 도크
 * (2026-12-19, 108차 전환 개편: 퀴즈 · 맞춤 처방 카드 · 비교표 · 진단 탭 · 고정 CTA · 이탈 요약).
 *
 * 구성 (필요한 것만 넘기면 해당 블록만 그려진다):
 *   1) 자가진단 체크리스트 — 결과 바로 아래에 주제 맞춤 추천 카드(Rx)가 붙는다.
 *   2) 3문항 퀴즈 — 답을 고르면 즉시 채점·해설, 결과 아래에 맞춤 추천 카드(Rx).
 *   3) (선택) 즉석 계산기.
 *   4) 다음 도구 추천 바.
 *   5) 제휴 섹션 — 15초 3탭 진단 → 미니 비교표 → Editor's Pick 카드(Who it works for / Who should skip,
 *      버튼 위 망설임 해소 2줄, 버튼 아래 이동 안내 1줄, 환불·보증 1줄).
 *   6) 모바일: 스크롤 40% 후 하단 고정 1줄 CTA 바(닫기 포함). 세션당 1회 이탈 방지 요약 카드.
 *   7) 위로 스크롤 시 40px 슬림 목차 + Top Pick 점프 바(진행률 바 없음).
 *   8) PC(lg 이상, 여백이 있는 화면): 우측 따라오는 추천 카드 1개.
 *
 * 의존성: react, react-dom(createPortal) 만 사용. 스타일은 이 파일 안에 들어 있다.
 * 개인정보: 체크·퀴즈·입력값은 서버로 보내지 않고 이 브라우저(localStorage)에만 남는다.
 * 제휴 고지: 모든 제휴 링크에 Ad 표시와 rel="sponsored nofollow noopener" 를 붙인다.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

/* ------------------------------------------------------------------ types */

export type DockLang = "ko" | "en" | "ja";

export type DockChecklist = {
  title?: string;
  intro?: string;
  items: string[];
  mode?: "ready" | "risk";
};

export type DockFieldOption = { value: string; label: string };

export type DockCalcField = {
  key: string;
  label: string;
  kind: "number" | "range" | "select";
  unit?: string;
  hint?: string;
  defaultValue: number | string;
  min?: number;
  max?: number;
  step?: number;
  options?: DockFieldOption[];
};

export type DockCalcBand = {
  label: string;
  tone?: "good" | "watch" | "high";
  note?: string;
};

export type DockCalcResult = {
  primary: { label: string; value: string };
  secondary?: { label: string; value: string }[];
  band?: DockCalcBand;
  note?: string;
};

export type DockCalcValues = Record<string, string>;

export type DockCalculator = {
  title: string;
  intro?: string;
  fields: DockCalcField[];
  /** One-tap presets that overwrite the prefilled values. */
  presets?: { label: string; values: DockCalcValues }[];
  compute: (values: DockCalcValues) => DockCalcResult;
  cta?: { href: string; label: string; note?: string };
};

export type DockNextTool = {
  href: string;
  label: string;
  note?: string;
  icon?: string;
  badge?: string;
};

/** One question of the 3-question quick quiz (instant grading + explanation). */
export type DockQuizQuestion = {
  q: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
  explain: string;
};

export type DockQuiz = {
  title?: string;
  intro?: string;
  questions: DockQuizQuestion[];
};

/** Partner offer card (ClickBank / Digistore24). */
export type DockPartnerOffer = {
  id: string;
  network: "ClickBank" | "Digistore24";
  name: string;
  line: string;
  cta: string;
  url: string;
  priceNote?: string;
  disclosure: string;
  /** Use-case label such as "Best Overall" / "Best Value" / "Best for Beginners". */
  label?: string;
  /** One offer per site gets the Editor's Pick badge and the lead placement. */
  editorPick?: boolean;
  /** Honest fit — one line: who it works for. */
  bestFor?: string;
  /** Honest fit — one line: who should skip it. */
  skipIf?: string;
  /** Official refund / guarantee line (publisher's terms, no exaggeration). */
  refundNote?: string;
  /** The one hesitation answered in 2 lines right above the button. */
  objection?: string;
  /** Soft confirmation wording such as "See How It Works →". */
  ctaSoft?: string;
};

/** 15-second match: 3 tabs (goal · experience · priority) → offer id. */
export type DockDiagnosticOption = { label: string; pick: string };
export type DockDiagnosticTab = { key: string; label: string; hint?: string; options: DockDiagnosticOption[] };
export type DockDiagnostic = { title?: string; intro?: string; tabs: DockDiagnosticTab[] };

export type BlogInteractiveDockProps = {
  slug: string;
  lang?: DockLang;
  accent?: string;
  checklist?: DockChecklist;
  quiz?: DockQuiz;
  calculator?: DockCalculator;
  nextTools?: DockNextTool[];
  game?: DockNextTool;
  partnerOffers?: DockPartnerOffer[];
  diagnostic?: DockDiagnostic;
  /** Article key points for the mid-body one-page summary card (e.g. the post verdict). */
  summary?: string[];
  order?: "check-first" | "calc-first";
  style?: CSSProperties;
  className?: string;
};

/** 외부 링크(다른 사이트)는 새 창으로 열고 referrer를 넘기지 않는다. 내부 링크는 그대로 이동. */
function linkAttrs(href: string): { target?: string; rel?: string } {
  if (/^https?:\/\//i.test(href)) return { target: "_blank", rel: "noopener noreferrer" };
  return {};
}

/** Right arrow icon used inside CTA buttons. */
function ArrowIcon() {
  return (
    <svg
      className="bid-arrow"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

/** "Name — subtitle" → "Name" (short label for one-line CTAs). */
export function shortOfferName(name: string): string {
  return name.split(/\s[—–-]\s/)[0]!.trim();
}

export function pickEditorOffer(offers: readonly DockPartnerOffer[]): DockPartnerOffer | undefined {
  return offers.find((o) => o.editorPick) ?? offers[0];
}

/* ----------------------------------------------------------------- copy */

const COPY = {
  ko: {
    checkKicker: "직접 체크해 보세요 · 글 안 즉석 자가진단",
    checkTitleDefault: "이 글 핵심 자가진단 체크리스트",
    checkIntroDefault: "해당되는 항목을 눌러 체크해 보세요. 체크할 때마다 점수와 결과가 바로 바뀝니다.",
    checkProgress: "확인",
    checkScoreUnit: "점",
    checkStart: "아직 체크한 항목이 없어요. 글을 읽으며 해당되는 항목을 눌러 보세요.",
    checkPartial: "{remain}개만 더 확인하면 완료돼요. 지금 {score}점이에요.",
    checkDone: "모두 확인했어요. 아래 도구로 바로 이어가 보세요.",
    checkDoneReady: "{count}개 모두 확인했어요. 아래 다음 도구로 이어가 보세요.",
    riskStart: "아직 체크한 항목이 없어요. 내 상황에 있는 항목을 눌러 체크해 보세요.",
    riskPartial: "위험 신호 {count}개 발견 — 아래 도구로 바로 확인해 보세요.",
    riskDone: "위험 신호 {total}개 모두 발견 — 사용 전에 반드시 확인·수정하세요.",
    reset: "체크 모두 지우기",
    calcKicker: "숫자를 움직여 보세요 · 글 안 즉석 계산기",
    calcLive: "실시간 계산",
    calcError: "입력값을 확인해 주세요. 숫자를 넣으면 다시 계산됩니다.",
    copyResult: "결과 복사",
    copied: "복사됨 ✓",
    calcCtaDefault: "전체 계산기 열기",
    nextKicker: "이어서 해볼 것",
    nextTitle: "다음 도구로 바로 이어가기",
    gameKicker: "1분 쉬어가기",
    open: "열기",
    storageNote: "체크·퀴즈·입력값은 이 브라우저에만 저장됩니다. 서버로 보내지 않습니다.",
    partnerKicker: "Recommended Tool / Partner Offer",
    partnerTitle: "이 주제에 맞는 추천 도구",
    partnerAd: "Ad · Partner",
    quizKicker: "3문항 빠른 퀴즈 · 즉시 채점",
    quizTitleDefault: "방금 읽은 내용, 3문항으로 확인해 보세요",
    quizIntroDefault: "답을 고르면 바로 정답·해설이 나옵니다. 답은 이 브라우저에만 남습니다.",
    quizProgress: "{answered}/{total} 문항 응답",
    quizScore: "점수 {score} / {total}",
    quizCorrect: "정답",
    quizWrong: "아쉬워요",
    quizAnswerIs: "정답: {answer}",
    quizPerfect: "만점 — 이 주제를 정확히 이해했어요.",
    quizGood: "좋아요 — 틀린 문항의 해설만 한 번 더 보세요.",
    quizLow: "아래 해설을 보며 한 번 더 확인해 보세요.",
    quizReset: "다시 풀기",
    rxKicker: "결과에 맞춘 다음 단계",
    rxTitle: "이 결과에 맞는 추천 도구",
    rxBest: "이런 분께",
    rxSkip: "이런 분은 건너뛰세요",
    compareKicker: "한눈 비교",
    compareTitle: "추천 도구 2종 비교",
    compareOffer: "도구",
    compareBest: "추천 대상",
    compareSkip: "건너뛸 때",
    compareNetwork: "판매처",
    compareNote: "가격·환불 조건은 판매처가 정합니다. 결제 전에 오퍼 페이지에서 최신 조건을 확인하세요.",
    methodLabel: "선정 기준",
    methodLine: "이 글 주제와 얼마나 맞는지, 링크가 실제로 열리는지(라이브 확인)만으로 골랐습니다. 더 비싼 제휴나 광고비 순위는 반영하지 않습니다.",
    diagKicker: "15초 맞춤 진단",
    diagTitle: "3가지만 고르면 맞는 도구를 알려 드려요",
    diagIntro: "목적 · 경험 · 우선순위 탭에서 하나씩 고르세요. 세 개를 고르면 추천이 나옵니다.",
    diagTabs: ["목적", "경험", "우선순위"],
    diagResult: "당신에게 맞는 도구",
    diagReset: "다시 진단",
    pickBadge: "Editor's Pick",
    objectionKicker: "클릭 전에 하나만",
    ctaCaption: "새 창에서 판매처 공식 페이지가 열립니다 — 가격·조건은 그곳에서 확인하세요.",
    refundLabel: "환불·보증",
    stickyAd: "AD",
    stickyCta: "추천 도구 보기",
    stickyClose: "하단 추천 닫기",
    exitKicker: "나가기 전 10초 요약",
    exitTitle: "지금까지의 10초 요약",
    exitStats: "퀴즈 {qscore}/{qtotal} · 체크리스트 {cscore}/{ctotal}",
    exitBody: "이 주제에서 다음에 볼 도구는 하나로 좁혀집니다.",
    exitCta: "추천 도구 확인하기",
    exitNo: "괜찮아요",
    exitClose: "닫기",
    tocLabel: "목차",
    tocTopPick: "Top Pick",
    sideTitle: "Editor's Pick",
    sumKicker: "한 장 핵심 요약",
    sumTitle: "이 글 한 장 요약",
    printBtn: "1페이지 요약 저장·인쇄 (PDF)",
    printRec: "추천 도구",
    gapNow: "현재",
    gapGoal: "목표",
    presetLabel: "한 번에 채우기",
    stepOf: "Step {step} of {total}",
    checkRemainSteps: "{remain}단계 남음 — 모두 체크하면 맞춤 추천이 열립니다.",
    matchReady: "맞춤 추천 준비 완료 — 아래에서 확인하세요.",
    hop: "열기",
  },
  en: {
    checkKicker: "Try it here · Instant self-check",
    checkTitleDefault: "Quick self-check for this article",
    checkIntroDefault: "Tick each item that applies. Your score and result update as you go.",
    checkProgress: "checked",
    checkScoreUnit: "pts",
    checkStart: "Nothing ticked yet. Tick the items that apply to you as you read.",
    checkPartial: "{remain} to go — you are at {score}.",
    checkDone: "All checked. Continue to the next tool below.",
    checkDoneReady: "All {count} checked. Continue to the next tool below.",
    riskStart: "Nothing ticked yet. Tick the items that appear in your situation.",
    riskPartial: "{count} risk signals found — check the tool below.",
    riskDone: "All {total} risk signals found — review before you use it.",
    reset: "Clear all ticks",
    calcKicker: "Move the numbers · Instant calculator",
    calcLive: "Live",
    calcError: "Check your inputs. Enter valid numbers to recalculate.",
    copyResult: "Copy result",
    copied: "Copied ✓",
    calcCtaDefault: "Open the full calculator",
    nextKicker: "Keep going",
    nextTitle: "Next tools",
    gameKicker: "One-minute break",
    open: "Open",
    storageNote: "Ticks, quiz answers and inputs stay in this browser only. Nothing is sent to the server.",
    partnerKicker: "Recommended Tool / Partner Offer",
    partnerTitle: "Recommended tools for this topic",
    partnerAd: "Ad · Partner",
    quizKicker: "3-question quick quiz · instant grading",
    quizTitleDefault: "Check what you just read — 3 questions",
    quizIntroDefault: "Pick an answer to see right away whether it is right and why. Answers stay in this browser.",
    quizProgress: "{answered}/{total} answered",
    quizScore: "Score {score} / {total}",
    quizCorrect: "Correct",
    quizWrong: "Not quite",
    quizAnswerIs: "Correct answer: {answer}",
    quizPerfect: "Perfect — you know this topic well.",
    quizGood: "Solid — read the explanations for the ones you missed.",
    quizLow: "Worth a second look — the explanations below cover it.",
    quizReset: "Try again",
    rxKicker: "Your result → next step",
    rxTitle: "Recommended for your result",
    rxBest: "Who it works for",
    rxSkip: "Who should skip",
    compareKicker: "Side-by-side",
    compareTitle: "How the 2 recommended tools compare",
    compareOffer: "Tool",
    compareBest: "Best for",
    compareSkip: "Skip if",
    compareNetwork: "Sold via",
    compareNote: "Prices and refund terms are set by each publisher — check the offer page for the current terms before you buy.",
    methodLabel: "How we picked",
    methodLine: "We compare only offers whose links were verified live, and rank them by how well they fit this article's topic — not by commission or ad spend. Terms stay with each publisher.",
    diagKicker: "15-second match",
    diagTitle: "Pick 3 answers — get your match",
    diagIntro: "Choose one answer in each tab (goal · experience · priority). Your match appears once all three are picked.",
    diagTabs: ["Your goal", "Your experience", "Your priority"],
    diagResult: "Your match",
    diagReset: "Start over",
    pickBadge: "Editor's Pick",
    objectionKicker: "One thing before you click",
    ctaCaption: "Opens the publisher's official page in a new tab — check the price and terms there.",
    refundLabel: "Refunds & guarantee",
    stickyAd: "AD",
    stickyCta: "See Top Pick",
    stickyClose: "Close bottom recommendation",
    exitKicker: "Before you go · 10-second summary",
    exitTitle: "Your 10-second summary",
    exitStats: "Quiz {qscore}/{qtotal} · Checklist {cscore}/{ctotal}",
    exitBody: "For this topic there is one tool we would look at next.",
    exitCta: "Open the recommended tool",
    exitNo: "No, thanks",
    exitClose: "Close",
    tocLabel: "On this page",
    tocTopPick: "Top Pick",
    sideTitle: "Editor's Pick",
    sumKicker: "One-page key summary",
    sumTitle: "This article in one page",
    printBtn: "Save / print 1-page summary (PDF)",
    printRec: "Recommended next step",
    gapNow: "Now",
    gapGoal: "Goal",
    presetLabel: "One-tap fill",
    stepOf: "Step {step} of {total}",
    checkRemainSteps: "{remain} step(s) left — finish to unlock your match.",
    matchReady: "Your match is ready — see it below.",
    hop: "Open",
  },
  ja: {
    checkKicker: "その場でチェック · 記事内セルフ診断",
    checkTitleDefault: "この記事の要点セルフチェック",
    checkIntroDefault: "当てはまる項目をタップしてチェックしてください。チェックするたびにスコアと結果がすぐに変わります。",
    checkProgress: "確認",
    checkScoreUnit: "点",
    checkStart: "まだチェックした項目がありません。記事を読みながら当てはまる項目をタップしてみてください。",
    checkPartial: "あと{remain}個で完了です。現在 {score}点。",
    checkDone: "すべて確認できました。下のツールから続けてみましょう。",
    checkDoneReady: "{count}個すべて確認できました。下の次のツールへ進みましょう。",
    riskStart: "まだチェックした項目がありません。あなたの状況に当てはまる項目をチェックしてください。",
    riskPartial: "注意サイン {count}個見つかりました — 下のツールで確認してください。",
    riskDone: "注意サイン {total}個すべて見つかりました — 使う前に必ず確認してください。",
    reset: "チェックをすべて消す",
    calcKicker: "数字を動かして確認 · 記事内ですぐ計算",
    calcLive: "リアルタイム計算",
    calcError: "入力値を確認してください。数字を入れると再計算されます。",
    copyResult: "結果をコピー",
    copied: "コピーしました ✓",
    calcCtaDefault: "計算機を開く",
    nextKicker: "次にやってみること",
    nextTitle: "次のツールへ進む",
    gameKicker: "1分休憩",
    open: "開く",
    storageNote: "チェック・クイズ・入力値はこのブラウザにのみ保存されます。サーバーには送信されません。",
    partnerKicker: "Recommended Tool / Partner Offer",
    partnerTitle: "このテーマのおすすめツール",
    partnerAd: "Ad · Partner",
    quizKicker: "3問クイッククイズ · 即採点",
    quizTitleDefault: "読んだ内容を3問で確認",
    quizIntroDefault: "答えを選ぶと、正誤と解説がすぐに表示されます。答えはこのブラウザにのみ保存されます。",
    quizProgress: "{answered}/{total} 問回答",
    quizScore: "スコア {score} / {total}",
    quizCorrect: "正解",
    quizWrong: "惜しい",
    quizAnswerIs: "正解: {answer}",
    quizPerfect: "満点 — このテーマをよく理解しています。",
    quizGood: "良好 — 間違えた問題の解説をもう一度読んでみましょう。",
    quizLow: "下の解説を見てもう一度確認してみましょう。",
    quizReset: "もう一度",
    rxKicker: "結果に合わせた次のステップ",
    rxTitle: "この結果におすすめのツール",
    rxBest: "こんな人に",
    rxSkip: "こんな人はスキップ",
    compareKicker: "ひと目で比較",
    compareTitle: "おすすめツール2種の比較",
    compareOffer: "ツール",
    compareBest: "おすすめ対象",
    compareSkip: "スキップする場合",
    compareNetwork: "販売元",
    compareNote: "価格・返金条件は販売元が定めます。購入前にオファーページで最新の条件を確認してください。",
    methodLabel: "選定基準",
    methodLine: "この記事のテーマとの相性と、リンクが実際に開くか（ライブ確認）だけで選んでいます。報酬額や広告費の順位は反映しません。",
    diagKicker: "15秒マッチ診断",
    diagTitle: "3つ選ぶだけでぴったりのツールを",
    diagIntro: "目的・経験・優先度のタブで1つずつ選んでください。3つ選ぶとおすすめが出ます。",
    diagTabs: ["目的", "経験", "優先度"],
    diagResult: "あなたに合うツール",
    diagReset: "もう一度診断",
    pickBadge: "Editor's Pick",
    objectionKicker: "クリック前にひとつだけ",
    ctaCaption: "新しいタブで販売元の公式ページが開きます — 価格・条件はそこで確認してください。",
    refundLabel: "返金・保証",
    stickyAd: "AD",
    stickyCta: "おすすめを見る",
    stickyClose: "下部のおすすめを閉じる",
    exitKicker: "離れる前に10秒まとめ",
    exitTitle: "10秒まとめ",
    exitStats: "クイズ {qscore}/{qtotal} · チェック {cscore}/{ctotal}",
    exitBody: "このテーマで次に見るべきツールは1つに絞られます。",
    exitCta: "おすすめツールを見る",
    exitNo: "大丈夫です",
    exitClose: "閉じる",
    tocLabel: "目次",
    tocTopPick: "Top Pick",
    sideTitle: "Editor's Pick",
    sumKicker: "1ページ要点まとめ",
    sumTitle: "この記事の1ページまとめ",
    printBtn: "1ページまとめを保存・印刷 (PDF)",
    printRec: "おすすめの次のステップ",
    gapNow: "現在",
    gapGoal: "目標",
    presetLabel: "まとめて入力",
    stepOf: "Step {step} of {total}",
    checkRemainSteps: "あと{remain}項目 — すべてチェックするとおすすめが開きます。",
    matchReady: "おすすめの準備ができました — 下で確認してください。",
    hop: "開く",
  },
};

function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ""));
}

function defaultValues(fields: DockCalcField[]): DockCalcValues {
  const out: DockCalcValues = {};
  for (const f of fields) out[f.key] = String(f.defaultValue ?? "");
  return out;
}

type CtaPos =
  | "rx-checklist"
  | "rx-quiz"
  | "diag-result"
  | "partner-card"
  | "sticky-bar"
  | "exit-card";

/* ------------------------------------------------------------ exported bits */

/** Mini comparison table of 2–3 live offers — one row per offer, a "Check →" link at each row's right end. */
export function DockCompare({
  offers,
  lang = "en",
  heading = true,
}: {
  offers: readonly DockPartnerOffer[];
  lang?: DockLang;
  heading?: boolean;
}) {
  const copy = lang === "en" ? COPY.en : lang === "ja" ? COPY.ja : COPY.ko;
  if (!offers || offers.length === 0) return null;
  const pick = pickEditorOffer(offers);
  return (
    <section className="bid-compare-block" data-testid="bid-compare-block" aria-label={copy.compareTitle}>
      <style>{STYLES}</style>
      <div className="bid-compare-head">
        <p className="bid-compare-kicker">{copy.compareKicker}</p>
        {heading ? <h3 className="bid-compare-h">{copy.compareTitle}</h3> : null}
      </div>
      <div className="bid-compare-wrap">
        <table className="bid-compare" data-testid="bid-compare-table">
          <caption className="bid-sr">{copy.compareTitle}</caption>
          <thead>
            <tr>
              <th scope="col" className="bid-compare-corner">
                {copy.compareOffer}
              </th>
              <th scope="col">{copy.compareBest} / {copy.compareSkip}</th>
              <th scope="col" className="bid-compare-go-col">
                &nbsp;
              </th>
            </tr>
          </thead>
          <tbody>
            {offers.map((o) => (
              <tr key={o.id} data-pick={o.id === pick?.id ? "1" : "0"} data-offer={o.id}>
                <th scope="row">
                  <span className="bid-compare-name">{shortOfferName(o.name)}</span>
                  {o.label ? <span className="bid-compare-label">{o.label}</span> : null}
                  <span className="bid-compare-net">{copy.compareNetwork}: {o.network}</span>
                </th>
                <td>
                  <p className="bid-compare-yes">
                    <strong>{copy.compareBest}:</strong> {o.bestFor ?? o.line}
                  </p>
                  <p className="bid-compare-no">
                    <strong>{copy.compareSkip}:</strong> {o.skipIf ?? "—"}
                  </p>
                </td>
                <td className="bid-compare-go">
                  <a
                    href={o.url}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    className="bid-compare-link"
                    data-cta={`pos:compare-check|id:${o.id}`}
                    data-cta-pos="compare-check"
                  >
                    Check →
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="bid-compare-note">{copy.compareNote}</p>
      <p className="bid-method" data-testid="bid-method">
        <strong>{copy.methodLabel}:</strong> {copy.methodLine}
      </p>
    </section>
  );
}

/** Small "Checked & updated" badge shown right under the article title (uses the real updated date). */
export function UpdatedBadge({ date, lang = "en" }: { date: string; lang?: DockLang }) {
  if (!date) return null;
  let shown = date;
  try {
    const d = new Date(`${date.slice(0, 10)}T00:00:00Z`);
    const locale = lang === "ko" ? "ko-KR" : lang === "ja" ? "ja-JP" : "en-US";
    shown = new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(d);
  } catch {
    shown = date;
  }
  const label = lang === "ko" ? `최신 확인 ${shown}` : lang === "ja" ? `最新確認 ${shown}` : `Checked & updated ${shown}`;
  return (
    <span className="bid-updated" data-testid="updated-badge">
      <style>{STYLES}</style>
      <span aria-hidden="true">✓</span> {label}
    </span>
  );
}

/** One natural solution link at the end of the FAQ answer (after the FAQ block). */
export function FaqSolutionLink({ offers, lang = "en" }: { offers: readonly DockPartnerOffer[]; lang?: DockLang }) {
  const pick = pickEditorOffer(offers);
  if (!pick) return null;
  const lead =
    lang === "ko"
      ? "여기까지 읽고도 고민된다면: "
      : lang === "ja"
        ? "ここまで読んでも迷うなら: "
        : "Still deciding after the FAQ? ";
  const tail = lang === "ko" ? " 공식 페이지 보기." : lang === "ja" ? " の公式ページを見る。" : " — check the official page.";
  return (
    <p className="bid-faq-link" data-testid="faq-solution-link">
      <style>{STYLES}</style>
      {lead}
      <a
        href={pick.url}
        target="_blank"
        rel="sponsored nofollow noopener"
        data-cta={`pos:faq-link|id:${pick.id}`}
        data-cta-pos="faq-link"
      >
        {pick.ctaSoft ?? pick.cta}
      </a>
      {tail}
      <span className="bid-inline-ad"> ({lang === "ko" ? "광고" : lang === "ja" ? "広告" : "ad"})</span>
    </p>
  );
}

/** One-line direct link inside the top Quick Verdict box. */
export function QuickVerdictLink({ offers, lang = "en" }: { offers: readonly DockPartnerOffer[]; lang?: DockLang }) {
  const copy = lang === "en" ? COPY.en : lang === "ja" ? COPY.ja : COPY.ko;
  const pick = pickEditorOffer(offers);
  if (!pick) return null;
  return (
    <p className="bid-qv" data-testid="quick-verdict-link">
      <style>{STYLES}</style>
      <span className="bid-qv-badge">★ {pick.label ?? copy.pickBadge}</span>
      <a
        href={pick.url}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="bid-qv-link"
        data-cta={`pos:quick-verdict|id:${pick.id}`}
        data-cta-pos="quick-verdict"
      >
        {pick.ctaSoft ?? pick.cta} →
      </a>
      <span className="bid-qv-ad">{copy.partnerAd}</span>
    </p>
  );
}

/** Natural inline text link placed within the first ~300 words of the article. */
export function InlinePick({
  offers,
  lang = "en",
  variant = "full",
}: {
  offers: readonly DockPartnerOffer[];
  lang?: DockLang;
  variant?: "full" | "short";
}) {
  const pick = pickEditorOffer(offers);
  if (!pick) return null;
  const name = shortOfferName(pick.name);
  const text =
    lang === "ja"
      ? "このテーマで次に確認するなら "
      : lang === "ko"
        ? "이 주제에서 함께 보면 좋은 도구: "
        : "If you want to look at one tool for this topic, start with ";
  const tail =
    lang === "ja"
      ? " の公式ページを確認する。"
      : lang === "ko"
        ? " 공식 페이지 보기."
        : " — see how it works.";
  return (
    <p className="bid-inline-pick" data-testid="bid-inline-link">
      <style>{STYLES}</style>
      {text}
      <a
        href={pick.url}
        target="_blank"
        rel="sponsored nofollow noopener"
        data-cta={`pos:inline-300|id:${pick.id}`}
        data-cta-pos="inline-300"
      >
        {name}
      </a>
      {tail}
      <span className="bid-inline-ad"> ({lang === "ko" ? "광고" : lang === "ja" ? "広告" : "ad"})</span>
      {variant === "short" ? null : null}
    </p>
  );
}

/* ------------------------------------------------------------- component */

export function BlogInteractiveDock({
  slug,
  lang = "ko",
  accent,
  checklist,
  quiz,
  calculator,
  nextTools,
  game,
  partnerOffers,
  diagnostic,
  summary,
  order = "check-first",
  style,
  className,
}: BlogInteractiveDockProps) {
  const copy = lang === "en" ? COPY.en : lang === "ja" ? COPY.ja : COPY.ko;
  const storageKey = `bid:v1:${slug}`;
  const offers = partnerOffers ?? [];
  const offerSig = offers.map((o) => o.id).join(",");
  const pick = pickEditorOffer(offers);

  /* ---- state: checklist ---- */
  const checkItems = checklist?.items ?? [];
  const checkTotal = checkItems.length;
  const [checked, setChecked] = useState<boolean[]>(() => checkItems.map(() => false));
  const [checkHydrated, setCheckHydrated] = useState(false);

  /* ---- state: quiz ---- */
  const quizQuestions = quiz?.questions ?? [];
  const quizTotal = quizQuestions.length;
  const [quizPicked, setQuizPicked] = useState<(number | null)[]>(() => quizQuestions.map(() => null));

  /* ---- state: calculator ---- */
  const fields = calculator?.fields ?? [];
  const [values, setValues] = useState<DockCalcValues>(() => defaultValues(fields));
  const [calcHydrated, setCalcHydrated] = useState(false);

  /* ---- state: diagnostic ---- */
  const diagTabs = diagnostic?.tabs ?? [];
  const [diagTab, setDiagTab] = useState(0);
  const [diagPicks, setDiagPicks] = useState<(string | null)[]>(() => diagTabs.map(() => null));

  /* ---- state: scroll devices ---- */
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stickyClosed, setStickyClosed] = useState(false);
  const [exitOpen, setExitOpen] = useState(false);
  const [dolpini, setDolpini] = useState(false);
  const [showToc, setShowToc] = useState(false);
  const [sideW, setSideW] = useState(0);
  const [toc, setToc] = useState<{ id: string; text: string }[]>([]);
  const dockRef = useRef<HTMLDivElement | null>(null);
  const lastY = useRef(0);
  const upAccum = useRef(0);
  const progressRef = useRef(0);

  /* ---- hydrate saved state (client only) ---- */
  useEffect(() => {
    let savedCheck: boolean[] | null = null;
    let savedCalc: DockCalcValues | null = null;
    let savedQuiz: (number | null)[] | null = null;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as { checked?: unknown; values?: unknown; quiz?: unknown };
        if (Array.isArray(parsed.checked) && parsed.checked.length === checkTotal) {
          savedCheck = parsed.checked.map(Boolean);
        }
        if (parsed.values && typeof parsed.values === "object") {
          const next: DockCalcValues = defaultValues(fields);
          for (const f of fields) {
            const v = (parsed.values as Record<string, unknown>)[f.key];
            if (typeof v === "string" || typeof v === "number") next[f.key] = String(v);
          }
          savedCalc = next;
        }
        if (Array.isArray(parsed.quiz) && parsed.quiz.length === quizTotal) {
          savedQuiz = parsed.quiz.map((v) => (typeof v === "number" && v >= 0 && v < 6 ? v : null));
        }
      }
    } catch {
      /* 저장소를 막은 브라우저에서도 그대로 동작한다 */
    }
    if (savedCheck) setChecked(savedCheck);
    if (savedCalc) setValues(savedCalc);
    if (savedQuiz) setQuizPicked(savedQuiz);
    setCheckHydrated(true);
    setCalcHydrated(true);
    // 최초 1회만 읽는다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, checkTotal, quizTotal, fields.length]);

  /* ---- persist ---- */
  const persist = useCallback(
    (nextChecked: boolean[], nextValues: DockCalcValues, nextQuiz: (number | null)[]) => {
      try {
        window.localStorage.setItem(
          storageKey,
          JSON.stringify({ checked: nextChecked, values: nextValues, quiz: nextQuiz }),
        );
      } catch {
        /* ignore */
      }
    },
    [storageKey],
  );

  function toggleCheck(index: number) {
    const next = checked.map((on, i) => (i === index ? !on : on));
    setChecked(next);
    persist(next, values, quizPicked);
  }

  function resetChecks() {
    const next = checkItems.map(() => false);
    setChecked(next);
    persist(next, values, quizPicked);
  }

  function setField(key: string, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    persist(checked, next, quizPicked);
  }

  function pickAnswer(qi: number, oi: number) {
    if (quizPicked[qi] !== null && quizPicked[qi] !== undefined) return;
    const next = quizPicked.map((v, i) => (i === qi ? oi : v));
    setQuizPicked(next);
    persist(checked, values, next);
  }

  function resetQuiz() {
    const next = quizQuestions.map(() => null);
    setQuizPicked(next);
    persist(checked, values, next);
  }

  function pickDiag(tabIndex: number, offerId: string) {
    const next = diagPicks.map((v, i) => (i === tabIndex ? offerId : v));
    setDiagPicks(next);
    const firstEmpty = next.findIndex((v) => v === null);
    if (firstEmpty >= 0) setDiagTab(firstEmpty);
  }

  function resetDiag() {
    setDiagPicks(diagTabs.map(() => null));
    setDiagTab(0);
  }

  /* ---- scroll: sticky CTA, exit summary, TOC-on-scroll-up, desktop side card ---- */
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || offers.length === 0) return;

    try {
      if (sessionStorage.getItem("bid-sticky-closed") === "1") setStickyClosed(true);
    } catch {
      /* ignore */
    }

    const maybeExit = () => {
      try {
        if (sessionStorage.getItem("bid-exit-shown") === "1") return;
        sessionStorage.setItem("bid-exit-shown", "1");
      } catch {
        /* ignore */
      }
      setExitOpen(true);
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressRef.current = p;
      setProgress(p);

      const dy = window.scrollY - lastY.current;
      // up-scroll intent: slim TOC bar appears only while scrolling back up
      if (dy < -4 && window.scrollY > 480) setShowToc(true);
      else if (dy > 4) setShowToc(false);
      // exit intent: past halfway and scrolls back up a good distance
      if (p > 0.5) {
        if (dy < 0) upAccum.current += -dy;
        else upAccum.current = 0;
        if (upAccum.current > 200) {
          upAccum.current = 0;
          maybeExit();
        }
      }
      lastY.current = window.scrollY;
    };

    const fallbackTimer = window.setTimeout(() => {
      if (progressRef.current > 0.5) maybeExit();
    }, 45000);

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Dolpini floating pill (bottom-right) — lift the sticky bar above it when present
    let tries = 0;
    const iv = window.setInterval(() => {
      tries++;
      if (document.querySelector("[data-dolphiny]")) {
        setDolpini(true);
        window.clearInterval(iv);
      } else if (tries > 20) {
        window.clearInterval(iv);
      }
    }, 400);

    // headings for the slim TOC
    const heads = Array.from(document.querySelectorAll("article h2"))
      .slice(0, 5)
      .map((el, i) => {
        if (!el.id) el.id = `bid-h-${i}`;
        return { id: el.id, text: (el.textContent ?? "").trim() };
      })
      .filter((h) => h.text.length > 2);
    setToc(heads);

    // desktop side card only when there is real empty space to its right
    const measure = () => {
      const el = dockRef.current;
      if (!el) return;
      const space = window.innerWidth - el.getBoundingClientRect().right - 14;
      setSideW(window.innerWidth >= 1024 && space >= 150 ? Math.min(208, Math.floor(space)) : 0);
    };
    measure();
    window.addEventListener("resize", measure);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.clearTimeout(fallbackTimer);
      window.clearInterval(iv);
    };
  }, [mounted, offerSig, offers.length]);

  const prevAllChecked = useRef(false);
  useEffect(() => {
    if (!checkHydrated) return;
    const allChecked = checkTotal > 0 && checked.filter(Boolean).length === checkTotal;
    if (allChecked && !prevAllChecked.current) {
      const el = document.querySelector('[data-testid="bid-rx-checklist"]');
      if (el && typeof (el as HTMLElement).scrollIntoView === "function") {
        (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
    prevAllChecked.current = allChecked;
  }, [checked, checkTotal, checkHydrated]);

  function closeSticky() {
    setStickyClosed(true);
    try {
      sessionStorage.setItem("bid-sticky-closed", "1");
    } catch {
      /* ignore */
    }
  }

  function closeExit() {
    setExitOpen(false);
  }

  /* ---- checklist derived ---- */
  const count = checked.filter(Boolean).length;
  const remain = Math.max(0, checkTotal - count);
  const score = checkTotal > 0 ? Math.round((count / checkTotal) * 100) : 0;
  const mode = checklist?.mode ?? "ready";

  let checkResult: string;
  if (mode === "risk") {
    if (count === 0) checkResult = copy.riskStart;
    else if (count < checkTotal) checkResult = fill(copy.riskPartial, { count });
    else checkResult = fill(copy.riskDone, { total: checkTotal });
  } else if (count === 0) {
    checkResult = copy.checkStart;
  } else if (remain > 0) {
    checkResult = `${fill(copy.checkPartial, { remain, score })} ${fill(copy.checkRemainSteps, { remain })}`;
  } else {
    checkResult = `${fill(copy.checkDoneReady, { count })} ${copy.matchReady}`;
  }

  /* ---- quiz derived ---- */
  const quizAnswered = quizPicked.filter((v) => v !== null && v !== undefined).length;
  const quizScore = quizPicked.filter((v, i) => v !== null && v === quizQuestions[i]?.answer).length;
  const quizDone = quizTotal > 0 && quizAnswered === quizTotal;
  const quizVerdict = quizScore === quizTotal ? copy.quizPerfect : quizScore >= Math.ceil(quizTotal / 2) ? copy.quizGood : copy.quizLow;

  /* ---- calculator derived ---- */
  const calc = useMemo(() => {
    if (!calculator || fields.length === 0) return null;
    try {
      const result = calculator.compute(values);
      if (!result || !result.primary) return null;
      return result;
    } catch {
      return null;
    }
  }, [calculator, fields.length, values]);

  const calcValid = calc !== null;

  const [copied, setCopied] = useState(false);
  async function copyResult() {
    if (!calculator || !calc) return;
    const lines = [
      calculator.title,
      `${calc.primary.label}: ${calc.primary.value}`,
      ...(calc.secondary ?? []).map((s) => `${s.label}: ${s.value}`),
      ...(calc.band ? [`${calc.band.label}${calc.band.note ? ` — ${calc.band.note}` : ""}`] : []),
      ...(calc.note ? [calc.note] : []),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* 클립보드를 막은 브라우저에서는 조용히 넘어간다 */
    }
  }

  /* ---- diagnostic derived ---- */
  const diagDone = diagTabs.length > 0 && diagPicks.every((v) => v !== null);
  const diagWinner = useMemo(() => {
    if (!diagDone) return null;
    const counts: Record<string, number> = {};
    for (const p of diagPicks) if (p) counts[p] = (counts[p] ?? 0) + 1;
    // tie-break: editor's pick first, then listed order
    const ordered = [...offers].sort((a, b) => Number(Boolean(b.editorPick)) - Number(Boolean(a.editorPick)));
    let best = ordered[0];
    let bc = -1;
    for (const o of ordered) {
      const c = counts[o.id] ?? 0;
      if (c > bc) {
        bc = c;
        best = o;
      }
    }
    return best ?? null;
  }, [diagDone, diagPicks, offers]);

  const hasChecklist = Boolean(checklist && checkTotal > 0);
  const hasQuiz = quizTotal > 0;
  const hasCalc = Boolean(calculator && fields.length > 0);
  const hasNext = Boolean((nextTools && nextTools.length > 0) || game);
  const hasPartner = offers.length > 0;
  if (!hasChecklist && !hasQuiz && !hasCalc && !hasNext && !hasPartner) return null;

  const accentColor = accent ?? "var(--bid-accent, #2563eb)";

  /* ---- 맞춤 처방 카드 (right under a result) ---- */
  const rxCard = (pos: CtaPos, offer: DockPartnerOffer | undefined, testId: string, dyn?: string) => {
    if (!offer) return null;
    return (
      <a
        className="bid-rx bid-rx-link"
        href={offer.url}
        target="_blank"
        rel="sponsored nofollow noopener"
        data-testid={testId}
        data-offer={offer.id}
        data-rx-pos={pos}
        data-cta={`pos:${pos}|id:${offer.id}`}
        data-cta-pos={pos}
      >
        <span className="bid-rx-head">
          <span className="bid-rx-badge">★ {offer.label ?? copy.pickBadge}</span>
          <span className="bid-partner-ad">{copy.partnerAd}</span>
        </span>
        <span className="bid-rx-kicker">{copy.rxKicker}</span>
        <span className="bid-rx-name">{offer.name}</span>
        <span className="bid-rx-line">
          <strong>{copy.rxBest}:</strong> {offer.bestFor ?? offer.line}
        </span>
        <span className="bid-rx-line bid-rx-skip">
          <strong>{copy.rxSkip}:</strong> {offer.skipIf ?? "—"}
        </span>
        {offer.objection ? (
          <span className="bid-objection">
            <span className="bid-objection-k">{copy.objectionKicker}</span>
            {offer.objection}
          </span>
        ) : null}
        <span className="bid-btn" data-testid={`${testId}-cta`}>
          <span>{dyn ?? offer.ctaSoft ?? offer.cta}</span>
          <ArrowIcon />
        </span>
        <span className="bid-cta-caption">{copy.ctaCaption}</span>
        {offer.refundNote ? (
          <span className="bid-refund">
            <strong>{copy.refundLabel}:</strong> {offer.refundNote}
          </span>
        ) : null}
        <span className="bid-partner-disclosure">{offer.disclosure}</span>
      </a>
    );
  };

  const summaryCard =
    summary && summary.length > 0 ? (
      <section className="bid-card bid-summary-card" data-testid="bid-key-summary" aria-label={copy.sumTitle}>
        <p className="bid-kicker" style={{ color: accentColor }}>
          {copy.sumKicker}
        </p>
        <h2 className="bid-h2">{copy.sumTitle}</h2>
        <ul className="bid-summary-list">
          {summary.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </section>
    ) : null;

  const printSummary = hasChecklist || hasQuiz ? (
    <>
      <div className="bid-sum-actions">
        <button
          type="button"
          className="bid-print-btn"
          onClick={() => {
            try {
              window.print();
            } catch {
              /* ignore */
            }
          }}
          data-testid="bid-print-btn"
        >
          <span aria-hidden="true">🖨</span> {copy.printBtn}
        </button>
      </div>
      <div className="bid-print" aria-hidden="true">
        <h2>{copy.sumTitle}</h2>
        {hasChecklist ? (
          <p>
            {copy.checkKicker}: {count}/{checkTotal} · {score}
            {copy.checkScoreUnit}
          </p>
        ) : null}
        {hasQuiz ? (
          <p>
            {copy.quizKicker}: {quizScore}/{quizTotal}
          </p>
        ) : null}
        {pick ? (
          <p>
            {copy.printRec}: {shortOfferName(pick.name)} — {pick.url}
          </p>
        ) : null}
      </div>
    </>
  ) : null;

  const checkBlock = hasChecklist ? (
    <section className="bid-card" aria-label={copy.checkKicker}>
      <p className="bid-kicker" style={{ color: accentColor }}>
        {copy.checkKicker}
      </p>
      <h2 className="bid-h2">{checklist?.title ?? copy.checkTitleDefault}</h2>
      <p className="bid-intro">{checklist?.intro ?? copy.checkIntroDefault}</p>

      <fieldset className="bid-fieldset">
        <legend className="bid-sr">{checklist?.title ?? copy.checkTitleDefault}</legend>
        <ul className="bid-list">
          {checkItems.map((item, index) => {
            const on = checked[index];
            return (
              <li key={`${index}-${item.slice(0, 12)}`}>
                <label className="bid-check-label" data-on={on ? "1" : "0"} data-mode={mode}>
                  <input
                    type="checkbox"
                    className="bid-checkbox"
                    checked={on}
                    onChange={() => toggleCheck(index)}
                  />
                  <span className="bid-check-text">{item}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>

      <div className="bid-progress-wrap">
        <div className="bid-progress-head">
          <span>
            {count} / {checkTotal} {copy.checkProgress}
          </span>
          <span className="bid-score" data-mode={mode} data-ready={checkHydrated ? "1" : "0"}>
            {score}
            {copy.checkScoreUnit}
          </span>
        </div>
        <div
          className="bid-progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={score}
          aria-label={copy.checkProgress}
        >
          <div
            className="bid-progress-bar"
            data-mode={mode}
            style={{ width: `${score}%`, background: mode === "risk" ? "var(--bid-high, #dc3a3f)" : accentColor }}
          />
        </div>
        <p className="bid-result" aria-live="polite" data-testid="bid-checklist-result">
          {checkHydrated ? checkResult : "\u00a0"}
        </p>
        {count > 0 ? (
          <button type="button" className="bid-reset" onClick={resetChecks}>
            {copy.reset}
          </button>
        ) : null}
        <div data-open={count === checkTotal && checkTotal > 0 ? "1" : "0"} data-testid="bid-rx-unlock">
          {rxCard(
            "rx-checklist",
            pick,
            "bid-rx-checklist",
            count > 0 ? `${count}/${checkTotal} checked · ${pick?.ctaSoft ?? pick?.cta ?? ""}` : undefined,
          )}
        </div>
      </div>
    </section>
  ) : null;

  const quizBlock = hasQuiz ? (
    <section className="bid-card bid-quiz-card" aria-label={copy.quizKicker} data-testid="bid-quiz">
      <p className="bid-kicker" style={{ color: accentColor }}>
        {copy.quizKicker}
      </p>
      <h2 className="bid-h2">{quiz?.title ?? copy.quizTitleDefault}</h2>
      <p className="bid-intro">{quiz?.intro ?? copy.quizIntroDefault}</p>
      <p className="bid-step" data-testid="bid-quiz-step" aria-live="polite">
        {fill(copy.stepOf, { step: Math.min(quizAnswered + 1, quizTotal), total: quizTotal })}
      </p>
      <ol className="bid-q-list">
        {quizQuestions.map((q, qi) => {
          const picked = quizPicked[qi];
          const answered = picked !== null && picked !== undefined;
          return (
            <li key={`${qi}-${q.q.slice(0, 16)}`} className="bid-q" data-testid={`bid-quiz-q${qi}`}>
              <p className="bid-q-text">
                <span className="bid-q-num" aria-hidden="true">
                  Q{qi + 1}
                </span>
                <span>{q.q}</span>
              </p>
              <div className="bid-q-opts" role="group" aria-label={`Question ${qi + 1}`}>
                {q.options.map((opt, oi) => {
                  const isCorrect = oi === q.answer;
                  const isPicked = picked === oi;
                  const state = !answered ? "idle" : isCorrect ? "correct" : isPicked ? "wrong" : "dim";
                  return (
                    <button
                      type="button"
                      key={`${oi}-${opt.slice(0, 10)}`}
                      className="bid-q-opt"
                      data-state={state}
                      data-testid={`bid-quiz-q${qi}-opt${oi}`}
                      aria-disabled={answered}
                      onClick={() => pickAnswer(qi, oi)}
                    >
                      <span className="bid-q-letter" aria-hidden="true">
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span className="bid-q-opttext">{opt}</span>
                      {answered && isCorrect ? (
                        <span className="bid-q-mark" aria-hidden="true">
                          ✓
                        </span>
                      ) : null}
                      {answered && isPicked && !isCorrect ? (
                        <span className="bid-q-mark" aria-hidden="true">
                          ✕
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
              {answered ? (
                <div
                  className="bid-q-explain"
                  data-tone={quizPicked[qi] === q.answer ? "good" : "bad"}
                  data-testid={`bid-quiz-explain-${qi}`}
                  aria-live="polite"
                >
                  <strong>{quizPicked[qi] === q.answer ? copy.quizCorrect : copy.quizWrong}</strong>
                  {quizPicked[qi] === q.answer ? null : (
                    <span> · {fill(copy.quizAnswerIs, { answer: q.options[q.answer] ?? "" })}</span>
                  )}
                  <span> — {q.explain}</span>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
      <div className="bid-quiz-foot">
        <p className="bid-quiz-score" aria-live="polite" data-testid="bid-quiz-score">
          {quizAnswered === 0
            ? fill(copy.quizProgress, { answered: 0, total: quizTotal })
            : `${fill(copy.quizScore, { score: quizScore, total: quizTotal })} · ${quizDone ? quizVerdict : fill(copy.quizProgress, { answered: quizAnswered, total: quizTotal })}`}
        </p>
        {quizAnswered > 0 ? (
          <button type="button" className="bid-reset" onClick={resetQuiz} data-testid="bid-quiz-reset">
            {copy.quizReset}
          </button>
        ) : null}
      </div>
      {quizAnswered > 0 ? (
        <div className="bid-gap" data-testid="bid-gap">
          <span>
            {copy.gapNow} {quizScore}/{quizTotal}
          </span>
          <div className="bid-gap-bar" role="progressbar" aria-valuemin={0} aria-valuemax={quizTotal} aria-valuenow={quizScore} aria-label={copy.gapNow}>
            <div className="bid-gap-fill" style={{ width: `${quizTotal ? Math.round((quizScore / quizTotal) * 100) : 0}%` }} />
          </div>
          <span>
            {copy.gapGoal} {quizTotal}/{quizTotal}
          </span>
        </div>
      ) : null}
      {quizDone
        ? rxCard("rx-quiz", pick, "bid-rx-quiz", `Quiz ${quizScore}/${quizTotal} · ${pick?.ctaSoft ?? pick?.cta ?? ""}`)
        : null}
    </section>
  ) : null;

  const calcBlock = hasCalc ? (
    <section className="bid-card" aria-label={copy.calcKicker}>
      <p className="bid-kicker" style={{ color: accentColor }}>
        {copy.calcKicker}
      </p>
      <h2 className="bid-h2">{calculator?.title}</h2>
      {calculator?.intro ? <p className="bid-intro">{calculator.intro}</p> : null}

      {calculator?.presets && calculator.presets.length > 0 ? (
        <div className="bid-presets" data-testid="bid-presets">
          <span className="bid-presets-label">{copy.presetLabel}</span>
          {calculator.presets.map((pr) => (
            <button
              key={pr.label}
              type="button"
              className="bid-preset"
              onClick={() => {
                const next = { ...values, ...pr.values };
                setValues(next);
                persist(checked, next, quizPicked);
              }}
            >
              {pr.label}
            </button>
          ))}
        </div>
      ) : null}

      <div className="bid-calc-grid">
        <div className="bid-fields">
          {fields.map((field) => {
            const id = `bid-${slug}-${field.key}`;
            const raw = values[field.key] ?? String(field.defaultValue ?? "");
            const numeric = Number(raw);
            const shownNum = Number.isFinite(numeric) ? numeric : field.min ?? 0;
            if (field.kind === "select") {
              const opts = field.options ?? [];
              return (
                <div className="bid-field" key={field.key}>
                  <label className="bid-label" htmlFor={id}>
                    {field.label}
                  </label>
                  <select
                    id={id}
                    className="bid-input"
                    value={raw}
                    onChange={(e) => setField(field.key, e.target.value)}
                  >
                    {opts.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  {field.hint ? <p className="bid-hint">{field.hint}</p> : null}
                </div>
              );
            }
            if (field.kind === "range") {
              const min = field.min ?? 0;
              const max = field.max ?? 100;
              const step = field.step ?? 1;
              return (
                <div className="bid-field" key={field.key}>
                  <div className="bid-label-row">
                    <label className="bid-label" htmlFor={id}>
                      {field.label}
                    </label>
                    <output className="bid-range-value" htmlFor={id}>
                      {raw}
                      {field.unit ? ` ${field.unit}` : ""}
                    </output>
                  </div>
                  <input
                    id={id}
                    className="bid-range"
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={String(Math.min(max, Math.max(min, shownNum)))}
                    onChange={(e) => setField(field.key, e.target.value)}
                    style={{ accentColor }}
                  />
                  {field.hint ? <p className="bid-hint">{field.hint}</p> : null}
                </div>
              );
            }
            return (
              <div className="bid-field" key={field.key}>
                <label className="bid-label" htmlFor={id}>
                  {field.label}
                </label>
                <div className="bid-input-wrap">
                  <input
                    id={id}
                    className="bid-input bid-input-num"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={raw}
                    onChange={(e) => setField(field.key, e.target.value.replace(/,/g, "").replace(/[^\d.\-]/g, ""))}
                  />
                  {field.unit ? <span className="bid-unit">{field.unit}</span> : null}
                </div>
                {field.hint ? <p className="bid-hint">{field.hint}</p> : null}
              </div>
            );
          })}
        </div>

        <div className="bid-result-panel" aria-live="polite">
          <div className="bid-live-row">
            <span className="bid-live-tag" style={{ color: accentColor }}>
              {copy.calcLive}
            </span>
            {calc ? (
              <button type="button" className="bid-copy" onClick={copyResult}>
                {copied ? copy.copied : copy.copyResult}
              </button>
            ) : null}
          </div>
          {calc ? (
            <>
              <p className="bid-primary-label">{calc.primary.label}</p>
              <p className="bid-primary-value" data-testid="bid-calc-primary">
                {calc.primary.value}
              </p>
              {calc.secondary && calc.secondary.length > 0 ? (
                <dl className="bid-secondary">
                  {calc.secondary.map((row) => (
                    <div className="bid-secondary-row" key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {calc.band ? (
                <p
                  className="bid-band"
                  data-tone={calc.band.tone ?? "good"}
                  style={
                    calc.band.tone === "high"
                      ? { background: "var(--bid-high-bg, #fdecec)", color: "var(--bid-high, #b42318)", borderColor: "var(--bid-high-line, #f5b5b5)" }
                      : calc.band.tone === "watch"
                        ? { background: "var(--bid-watch-bg, #fff6e0)", color: "var(--bid-watch, #8a5a00)", borderColor: "var(--bid-watch-line, #f2d595)" }
                        : { background: "var(--bid-good-bg, #e9f7ef)", color: "var(--bid-good, #1b6b3a)", borderColor: "var(--bid-good-line, #b9e3c9)" }
                  }
                >
                  <strong>{calc.band.label}</strong>
                  {calc.band.note ? <span> — {calc.band.note}</span> : null}
                </p>
              ) : null}
              {calc.note ? <p className="bid-note">{calc.note}</p> : null}
            </>
          ) : (
            <p className="bid-error" role="status">
              {copy.calcError}
            </p>
          )}
          {calculator?.cta ? (
            <a href={calculator.cta.href} className="bid-cta" style={{ background: accentColor }} {...linkAttrs(calculator.cta.href)}>
              <span>{calculator.cta.label || copy.calcCtaDefault}</span>
              {calculator.cta.note ? <small>{calculator.cta.note}</small> : null}
            </a>
          ) : null}
        </div>
      </div>
      {calcHydrated ? null : <p className="bid-sr">{copy.calcLive}</p>}
    </section>
  ) : null;

  const nextBlock = hasNext ? (
    <section className="bid-card bid-next-card" aria-label={copy.nextTitle}>
      <p className="bid-kicker" style={{ color: accentColor }}>
        {copy.nextKicker}
      </p>
      <h2 className="bid-h2">{copy.nextTitle}</h2>

      {game ? (
        <a
          href={game.href}
          className="bid-game"
          style={{ borderColor: accentColor }}
          data-bid-game="1"
          {...linkAttrs(game.href)}
        >
          <span className="bid-game-kicker">{copy.gameKicker}</span>
          <span className="bid-game-label">
            {game.icon ? <span aria-hidden="true">{game.icon} </span> : null}
            {game.label}
          </span>
          {game.note ? <span className="bid-game-note">{game.note}</span> : null}
          <span className="bid-open" style={{ color: accentColor }}>
            {game.badge ?? copy.open} →
          </span>
        </a>
      ) : null}

      {nextTools && nextTools.length > 0 ? (
        <div className="bid-next-grid">
          {nextTools.map((tool) => (
            <a key={tool.href + tool.label} href={tool.href} className="bid-next-link" {...linkAttrs(tool.href)}>
              <span className="bid-next-top">
                {tool.icon ? <span aria-hidden="true">{tool.icon} </span> : null}
                <span className="bid-next-label">{tool.label}</span>
                {tool.badge ? <span className="bid-next-badge">{tool.badge}</span> : null}
              </span>
              {tool.note ? <span className="bid-next-note">{tool.note}</span> : null}
              <span className="bid-open" style={{ color: accentColor }}>
                {copy.open} →
              </span>
            </a>
          ))}
        </div>
      ) : null}
    </section>
  ) : null;

  const diagBlock = hasPartner && diagTabs.length > 0 ? (
    <div className="bid-diag" data-testid="bid-diag">
      <p className="bid-kicker" style={{ color: accentColor }}>
        {copy.diagKicker}
      </p>
      <h3 className="bid-h3">{diagnostic?.title ?? copy.diagTitle}</h3>
      <p className="bid-intro">{diagnostic?.intro ?? copy.diagIntro}</p>
      <div className="bid-diag-tabs" role="tablist" aria-label={copy.diagTitle}>
        {diagTabs.map((t, i) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`bid-diag-tab-${i}`}
            aria-selected={diagTab === i}
            aria-controls={`bid-diag-panel-${i}`}
            className="bid-diag-tab"
            data-done={diagPicks[i] !== null ? "1" : "0"}
            data-on={diagTab === i ? "1" : "0"}
            data-testid={`bid-diag-tab-${i}`}
            onClick={() => setDiagTab(i)}
          >
            <span className="bid-diag-num" aria-hidden="true">
              {i + 1}
            </span>
            <span>
              Step {i + 1} of {diagTabs.length} · {t.label ?? copy.diagTabs[i] ?? ""}
            </span>
          </button>
        ))}
      </div>
      {diagTabs.map((t, i) =>
        diagTab === i ? (
          <div
            key={t.key}
            role="tabpanel"
            id={`bid-diag-panel-${i}`}
            aria-labelledby={`bid-diag-tab-${i}`}
            className="bid-diag-panel"
          >
            <p className="bid-step" data-testid={`bid-diag-step-${i}`}>
              {fill(copy.stepOf, { step: i + 1, total: diagTabs.length })}
            </p>
            {t.hint ? <p className="bid-hint">{t.hint}</p> : null}
            <div className="bid-diag-opts">
              {t.options.map((op, oi) => (
                <button
                  key={op.label}
                  type="button"
                  className="bid-diag-opt"
                  data-on={diagPicks[i] === op.pick ? "1" : "0"}
                  data-testid={`bid-diag-tab-${i}-opt-${oi}`}
                  onClick={() => pickDiag(i, op.pick)}
                >
                  {op.label}
                </button>
              ))}
            </div>
          </div>
        ) : null,
      )}
      {diagDone && diagWinner ? (
        <div className="bid-diag-result" data-testid="bid-diag-result" data-offer={diagWinner.id}>
          <p className="bid-rx-kicker">{copy.diagResult}</p>
          <h4 className="bid-rx-name">{diagWinner.name}</h4>
          <p className="bid-rx-line">
            <strong>{copy.rxBest}:</strong> {diagWinner.bestFor ?? diagWinner.line}
          </p>
          <p className="bid-rx-line bid-rx-skip">
            <strong>{copy.rxSkip}:</strong> {diagWinner.skipIf ?? "—"}
          </p>
          {diagWinner.objection ? (
            <p className="bid-objection">
              <span className="bid-objection-k">{copy.objectionKicker}</span>
              {diagWinner.objection}
            </p>
          ) : null}
          <a
            href={diagWinner.url}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="bid-btn"
            data-cta={`pos:diag-result|id:${diagWinner.id}`}
            data-cta-pos="diag-result"
            data-testid="bid-diag-cta"
          >
            <span>{diagWinner.ctaSoft ?? diagWinner.cta}</span>
            <ArrowIcon />
          </a>
          <p className="bid-cta-caption">{copy.ctaCaption}</p>
          {diagWinner.refundNote ? (
            <p className="bid-refund">
              <strong>{copy.refundLabel}:</strong> {diagWinner.refundNote}
            </p>
          ) : null}
          <button type="button" className="bid-reset" onClick={resetDiag}>
            {copy.diagReset}
          </button>
        </div>
      ) : null}
    </div>
  ) : null;

  const partnerBlock = hasPartner ? (
    <section className="bid-card bid-partner-card" id="bid-top-pick" aria-label={copy.partnerKicker} data-bid-partner="1">
      <p className="bid-kicker" style={{ color: accentColor }}>
        {copy.partnerKicker}
      </p>
      <h2 className="bid-h2">{copy.partnerTitle}</h2>

      {diagBlock}

      <DockCompare offers={offers} lang={lang} heading={false} />

      <div className="bid-partner-list">
        {offers.map((offer) => (
          <a
            key={offer.id}
            className="bid-partner bid-partner-link"
            href={offer.url}
            target="_blank"
            rel="sponsored nofollow noopener"
            data-partner-offer={offer.id}
            data-editor-pick={offer.editorPick ? "1" : "0"}
            data-cta={`pos:partner-card|id:${offer.id}`}
            data-cta-pos="partner-card"
          >
            <span className="bid-partner-head">
              <span className="bid-partner-badges">
                {offer.editorPick ? <span className="bid-rx-badge">★ {copy.pickBadge}</span> : null}
                {offer.label ? <span className="bid-label-chip">{offer.label}</span> : null}
              </span>
              <span className="bid-partner-ad">{copy.partnerAd}</span>
            </span>
            <span className="bid-partner-name">{offer.name}</span>
            <span className="bid-partner-line">{offer.line}</span>
            {offer.bestFor || offer.skipIf ? (
              <span className="bid-fitbox" data-testid={`bid-fitbox-${offer.id}`}>
                <span className="bid-fit bid-fit-yes">
                  <strong>{copy.rxBest}:</strong> {offer.bestFor}
                </span>
                <span className="bid-fit bid-fit-no">
                  <strong>{copy.rxSkip}:</strong> {offer.skipIf}
                </span>
              </span>
            ) : null}
            {offer.priceNote ? <span className="bid-partner-price">{offer.priceNote}</span> : null}
            {offer.objection ? (
              <span className="bid-objection">
                <span className="bid-objection-k">{copy.objectionKicker}</span>
                {offer.objection}
              </span>
            ) : null}
            <span className="bid-btn">
              <span>{offer.ctaSoft ?? offer.cta}</span>
              <ArrowIcon />
            </span>
            <span className="bid-cta-caption">{copy.ctaCaption}</span>
            {offer.refundNote ? (
              <span className="bid-refund">
                <strong>{copy.refundLabel}:</strong> {offer.refundNote}
              </span>
            ) : null}
            <span className="bid-partner-disclosure">{offer.disclosure}</span>
          </a>
        ))}
      </div>
    </section>
  ) : null;

  /* ---- mobile sticky 1-line CTA bar / slim TOC bar / desktop side card / exit summary ---- */
  const showSticky = mounted && hasPartner && progress > 0.4 && !stickyClosed && !exitOpen;

  const portal =
    mounted && hasPartner && pick
      ? createPortal(
          <>
            {showSticky ? (
              <div
                className="bid-sticky"
                data-testid="bid-sticky-cta"
                data-dolpini={dolpini ? "1" : "0"}
                role="complementary"
                aria-label={copy.stickyCta}
              >
                <a
                  href={pick.url}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="bid-sticky-link"
                  data-cta={`pos:sticky-bar|id:${pick.id}`}
                  data-cta-pos="sticky-bar"
                >
                  <span className="bid-sticky-ad">{copy.stickyAd}</span>
                  <span className="bid-sticky-text">{shortOfferName(pick.name)}</span>
                  <span className="bid-sticky-go">{copy.stickyCta} →</span>
                </a>
                <button
                  type="button"
                  className="bid-sticky-x"
                  onClick={closeSticky}
                  aria-label={copy.stickyClose}
                  data-testid="bid-sticky-close"
                >
                  ×
                </button>
              </div>
            ) : null}

            {showToc && toc.length > 0 ? (
              <div className="bid-toc" data-testid="bid-toc" role="navigation" aria-label={copy.tocLabel}>
                <span className="bid-toc-label">{copy.tocLabel}</span>
                <div className="bid-toc-links">
                  {toc.map((h, i) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className="bid-toc-link"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                        setShowToc(false);
                      }}
                    >
                      {i + 1}. {h.text.length > 22 ? `${h.text.slice(0, 22)}…` : h.text}
                    </a>
                  ))}
                </div>
                <a
                  href="#bid-top-pick"
                  className="bid-toc-pick"
                  data-testid="bid-toc-pick"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("bid-top-pick")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    setShowToc(false);
                  }}
                >
                  ★ {copy.tocTopPick} ↓
                </a>
              </div>
            ) : null}

            {sideW > 0 ? (
              <aside className="bid-side" style={{ width: sideW }} data-testid="bid-side-card" aria-label={copy.sideTitle}>
                <div className="bid-side-head">
                  <span className="bid-rx-badge">★ {copy.pickBadge}</span>
                  <span className="bid-side-ad">{copy.partnerAd}</span>
                </div>
                <p className="bid-side-name">{shortOfferName(pick.name)}</p>
                <p className="bid-side-line">{pick.bestFor}</p>
                <a
                  href={pick.url}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="bid-btn bid-btn-sm"
                  data-cta={`pos:side-card|id:${pick.id}`}
                  data-cta-pos="side-card"
                >
                  <span>{pick.ctaSoft ?? pick.cta}</span>
                  <ArrowIcon />
                </a>
                <p className="bid-side-note">{copy.ctaCaption}</p>
              </aside>
            ) : null}

            {exitOpen ? (
              <div className="bid-exit-backdrop" data-testid="bid-exit" onClick={closeExit}>
                <div
                  className="bid-exit-card"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="bid-exit-title"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="bid-exit-x"
                    onClick={closeExit}
                    aria-label={copy.exitClose}
                    data-testid="bid-exit-close"
                  >
                    ×
                  </button>
                  <p className="bid-kicker" style={{ color: accentColor }}>
                    {copy.exitKicker}
                  </p>
                  <h3 className="bid-h3" id="bid-exit-title">
                    {copy.exitTitle}
                  </h3>
                  <p className="bid-exit-stats" data-testid="bid-exit-stats">
                    {fill(copy.exitStats, { qscore: quizScore, qtotal: quizTotal, cscore: count, ctotal: checkTotal })}
                  </p>
                  <p className="bid-exit-body">{copy.exitBody}</p>
                  <div className="bid-exit-pick">
                    <span className="bid-rx-badge">★ {pick.label ?? copy.pickBadge}</span>
                    <p className="bid-exit-name">{shortOfferName(pick.name)}</p>
                    <p className="bid-side-line">{pick.bestFor}</p>
                  </div>
                  <a
                    href={pick.url}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    className="bid-btn"
                    data-cta={`pos:exit-card|id:${pick.id}`}
                    data-cta-pos="exit-card"
                    data-testid="bid-exit-cta"
                  >
                    <span>{copy.exitCta}</span>
                    <ArrowIcon />
                  </a>
                  <p className="bid-cta-caption">{copy.ctaCaption}</p>
                  <button type="button" className="bid-exit-no" onClick={closeExit}>
                    {copy.exitNo}
                  </button>
                </div>
              </div>
            ) : null}
          </>,
          document.body,
        )
      : null;

  return (
    <div ref={dockRef} className={`bid-dock${className ? ` ${className}` : ""}`} style={style} data-bid-slug={slug}>
      <style>{STYLES}</style>
      {summaryCard}
      {order === "calc-first" ? (
        <>
          {calcBlock}
          {checkBlock}
          {quizBlock}
          {nextBlock}
        </>
      ) : (
        <>
          {checkBlock}
          {calcBlock}
          {quizBlock}
          {nextBlock}
        </>
      )}
      {printSummary}
      {partnerBlock}
      {portal}
      <p className="bid-storage-note">{copy.storageNote}</p>
    </div>
  );
}

export default BlogInteractiveDock;

/* ----------------------------------------------------------------- styles */

const STYLES = `
.bid-dock{--bid-accent:#2563eb;--bid-bg:#ffffff;--bid-surface:#f6f8fc;--bid-ink:#1b2432;--bid-muted:#5f6b7d;--bid-line:#dbe3ef;--bid-good:#1b6b3a;--bid-watch:#8a5a00;--bid-high:#b42318;--bid-cta:#14284b;--bid-cta-shadow:#08152e;display:grid;gap:14px;margin:28px 0;color:var(--bid-ink);font-style:normal;line-height:1.6;letter-spacing:-.01em;min-width:0;max-width:100%}
.bid-dock *{box-sizing:border-box}
.bid-card{background:var(--bid-bg);border:1.5px solid var(--bid-line);border-radius:18px;padding:18px 16px;min-width:0}
@media(min-width:640px){.bid-card{padding:22px 22px}}
.bid-kicker{margin:0;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.bid-h2{margin:4px 0 0;font-size:19px;font-weight:800;line-height:1.35;letter-spacing:-.03em;color:var(--bid-ink);overflow-wrap:anywhere}
.bid-h3{margin:4px 0 0;font-size:17px;font-weight:800;line-height:1.35;letter-spacing:-.02em;color:var(--bid-ink)}
@media(min-width:640px){.bid-h2{font-size:21px}}
.bid-intro{margin:6px 0 0;font-size:15px;line-height:1.7;color:var(--bid-muted)}
.bid-fieldset{border:0;margin:14px 0 0;padding:0;min-width:0}
.bid-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0;padding:0;margin:-1px}
.bid-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.bid-check-label{display:flex;align-items:flex-start;gap:10px;min-height:48px;padding:10px 12px;border:1.5px solid var(--bid-line);border-radius:12px;cursor:pointer;font-size:15.5px;font-weight:600;line-height:1.5;transition:background-color .15s,border-color .15s}
.bid-check-label:hover{background:var(--bid-surface)}
.bid-check-label[data-on="1"]{background:var(--bid-surface);border-color:var(--bid-accent)}
.bid-check-label[data-mode="risk"][data-on="1"]{background:var(--bid-high-bg,#fdecec);border-color:var(--bid-high,#b42318)}
.bid-checkbox{width:22px;height:22px;flex:none;margin:1px 0 0;cursor:pointer;accent-color:var(--bid-accent)}
.bid-check-label[data-mode="risk"] .bid-checkbox{accent-color:var(--bid-high,#b42318)}
.bid-check-text{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}
.bid-progress-wrap{margin-top:14px}
.bid-progress-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font-size:13.5px;font-weight:800}
.bid-score{font-variant-numeric:tabular-nums;color:var(--bid-accent)}
.bid-score[data-mode="risk"]{color:var(--bid-high,#b42318)}
.bid-progress{height:10px;margin-top:6px;background:var(--bid-line);border-radius:999px;overflow:hidden}
.bid-progress-bar{height:100%;border-radius:999px;transition:width .18s ease}
.bid-result{margin:10px 0 0;font-size:15px;font-weight:700;line-height:1.55}
.bid-reset{margin-top:6px;padding:4px 2px;border:0;background:none;font:inherit;font-size:13px;font-weight:600;color:var(--bid-muted);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.bid-calc-grid{display:grid;gap:16px;margin-top:14px}
@media(min-width:720px){.bid-calc-grid{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);align-items:start}}
.bid-fields{display:grid;gap:12px}
.bid-field{display:grid;gap:5px}
.bid-label-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.bid-label{font-size:14px;font-weight:800;color:var(--bid-ink)}
.bid-range-value{font-size:14px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--bid-accent)}
.bid-input{width:100%;min-height:46px;padding:8px 12px;border:1.5px solid var(--bid-line);border-radius:10px;background:var(--bid-bg);color:var(--bid-ink);font:inherit;font-size:16px;font-weight:700}
.bid-input:focus-visible,.bid-range:focus-visible,.bid-checkbox:focus-visible,.bid-reset:focus-visible,.bid-copy:focus-visible,.bid-cta:focus-visible,.bid-next-link:focus-visible,.bid-game:focus-visible,.bid-q-opt:focus-visible,.bid-diag-tab:focus-visible,.bid-diag-opt:focus-visible,.bid-btn:focus-visible,.bid-sticky-x:focus-visible,.bid-sticky-link:focus-visible,.bid-exit-x:focus-visible,.bid-exit-no:focus-visible,.bid-toc-link:focus-visible,.bid-toc-pick:focus-visible,.bid-qv-link:focus-visible{outline:3px solid var(--bid-accent);outline-offset:2px}
.bid-input-wrap{position:relative}
.bid-input-num{padding-right:52px;font-variant-numeric:tabular-nums}
.bid-unit{position:absolute;top:0;right:12px;bottom:0;display:flex;align-items:center;font-size:13px;font-weight:700;color:var(--bid-muted);pointer-events:none}
.bid-range{width:100%;height:32px;margin:0;cursor:pointer;accent-color:var(--bid-accent)}
.bid-hint{margin:0;font-size:12.5px;color:var(--bid-muted)}
.bid-result-panel{background:var(--bid-surface);border:1.5px solid var(--bid-line);border-radius:14px;padding:14px}
.bid-live-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.bid-live-tag{font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.bid-copy{border:1px solid var(--bid-line);background:var(--bid-bg);border-radius:8px;padding:4px 9px;font:inherit;font-size:12px;font-weight:700;color:var(--bid-muted);cursor:pointer}
.bid-primary-label{margin:8px 0 0;font-size:13px;font-weight:700;color:var(--bid-muted)}
.bid-primary-value{margin:2px 0 0;font-size:28px;font-weight:800;line-height:1.25;font-variant-numeric:tabular-nums;letter-spacing:-.03em}
@media(min-width:640px){.bid-primary-value{font-size:32px}}
.bid-secondary{margin:10px 0 0;padding:8px 0 0;border-top:1px dashed var(--bid-line);display:grid;gap:4px}
.bid-secondary-row{display:flex;justify-content:space-between;gap:10px;font-size:13.5px}
.bid-secondary-row dt{color:var(--bid-muted)}
.bid-secondary-row dd{margin:0;font-weight:800;font-variant-numeric:tabular-nums}
.bid-band{margin:10px 0 0;padding:8px 10px;border:1px solid transparent;border-radius:10px;font-size:13.5px;line-height:1.5}
.bid-note{margin:8px 0 0;font-size:12.5px;line-height:1.6;color:var(--bid-muted)}
.bid-error{margin:10px 0 0;font-size:14px;font-weight:700;color:var(--bid-high,#b42318)}
.bid-cta{display:flex;flex-direction:column;gap:2px;margin-top:12px;min-height:50px;padding:11px 14px;border-radius:12px;color:#fff;font-size:15.5px;font-weight:800;text-decoration:none;text-align:center}
.bid-cta small{font-size:12px;font-weight:600;opacity:.85}
.bid-next-grid{display:grid;gap:10px;margin-top:12px}
@media(min-width:640px){.bid-next-grid{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}}
.bid-next-link{display:flex;flex-direction:column;gap:2px;min-height:56px;padding:12px 14px;border:1.5px solid var(--bid-line);border-radius:14px;background:var(--bid-bg);text-decoration:none;color:var(--bid-ink);transition:border-color .15s,transform .15s}
.bid-next-link:hover{border-color:var(--bid-accent);transform:translateY(-1px)}
.bid-next-top{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.bid-next-label{font-size:15.5px;font-weight:800}
.bid-next-badge{font-size:11px;font-weight:800;padding:1px 7px;border-radius:999px;background:var(--bid-surface);color:var(--bid-muted)}
.bid-next-note{font-size:13px;color:var(--bid-muted);line-height:1.5}
.bid-open{margin-top:4px;font-size:13px;font-weight:800}
.bid-game{display:flex;flex-direction:column;gap:2px;margin-top:12px;min-height:64px;padding:14px;border:2px solid var(--bid-accent);border-radius:16px;background:var(--bid-surface);text-decoration:none;color:var(--bid-ink)}
.bid-game-kicker{font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--bid-muted)}
.bid-game-label{font-size:17px;font-weight:800}
.bid-game-note{font-size:13px;color:var(--bid-muted)}
/* quiz */
.bid-q-list{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:14px;counter-reset:none}
.bid-q{padding-top:12px;border-top:1px dashed var(--bid-line)}
.bid-q:first-child{padding-top:0;border-top:0}
.bid-q-text{display:flex;gap:8px;margin:0;font-size:15.5px;font-weight:700;line-height:1.55;overflow-wrap:anywhere}
.bid-q-num{flex:none;display:inline-flex;align-items:center;justify-content:center;height:24px;min-width:30px;padding:0 6px;border-radius:8px;background:var(--bid-surface);border:1px solid var(--bid-line);font-size:12px;font-weight:800;color:var(--bid-muted)}
.bid-q-opts{display:grid;gap:8px;margin-top:10px}
.bid-q-opt{display:flex;align-items:flex-start;gap:10px;width:100%;min-height:46px;padding:10px 12px;border:1.5px solid var(--bid-line);border-radius:12px;background:var(--bid-bg);color:var(--bid-ink);font:inherit;font-size:15px;font-weight:600;line-height:1.45;text-align:left;cursor:pointer;transition:border-color .15s,background-color .15s}
.bid-q-opt:hover[data-state="idle"]{border-color:var(--bid-accent);background:var(--bid-surface)}
.bid-q-opt[data-state="correct"]{border-color:#1b6b3a;background:#e9f7ef;color:#14522c;cursor:default}
.bid-q-opt[data-state="wrong"]{border-color:#b42318;background:#fdecec;color:#8c1a12;cursor:default}
.bid-q-opt[data-state="dim"]{opacity:.62;cursor:default}
.bid-q-letter{flex:none;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:8px;background:var(--bid-surface);border:1px solid var(--bid-line);font-size:12px;font-weight:800;color:var(--bid-muted)}
.bid-q-opt[data-state="correct"] .bid-q-letter{background:#1b6b3a;border-color:#1b6b3a;color:#fff}
.bid-q-opt[data-state="wrong"] .bid-q-letter{background:#b42318;border-color:#b42318;color:#fff}
.bid-q-opttext{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}
.bid-q-mark{flex:none;font-weight:800}
.bid-q-explain{margin-top:8px;padding:10px 12px;border-radius:12px;font-size:13.5px;line-height:1.6;border:1px solid transparent;overflow-wrap:anywhere}
.bid-q-explain[data-tone="good"]{background:#e9f7ef;border-color:#b9e3c9;color:#14522c}
.bid-q-explain[data-tone="bad"]{background:#fff6e0;border-color:#f2d595;color:#6b4700}
.bid-quiz-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:12px}
.bid-quiz-score{margin:0;font-size:14px;font-weight:800}
/* partner / prescription */
.bid-partner-list{display:grid;gap:12px;margin-top:12px}
@media(min-width:640px){.bid-partner-list{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}}
.bid-partner{display:flex;flex-direction:column;gap:4px;min-width:0;padding:14px;border:1.5px solid var(--bid-line);border-radius:14px;background:var(--bid-surface);color:var(--bid-ink)!important;text-decoration:none!important;cursor:pointer;transition:box-shadow .15s ease,transform .15s ease}
.bid-partner-link:hover{box-shadow:0 6px 18px rgba(20,40,75,.12);transform:translateY(-1px)}
.bid-partner-link:focus-visible{outline:3px solid var(--bid-accent);outline-offset:2px}
.bid-partner-head,.bid-partner-badges,.bid-fitbox{display:flex;flex-wrap:wrap;gap:4px}
.bid-fitbox{display:grid;gap:4px}
.bid-partner[data-editor-pick="1"]{border-color:#c7d4ea;background:linear-gradient(180deg,#f3f7ff 0%,var(--bid-surface) 100%)}
.bid-partner-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.bid-partner-badges{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}
.bid-partner-ad{display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;background:var(--bid-bg);border:1px solid var(--bid-line);font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--bid-muted)}
.bid-label-chip{display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;background:var(--bid-ink);color:#fff;font-size:11px;font-weight:800;letter-spacing:.02em}
.bid-rx-badge{display:inline-flex;align-items:center;gap:3px;padding:2px 9px;border-radius:999px;background:#14284b;color:#fff;font-size:11px;font-weight:800;letter-spacing:.03em;white-space:nowrap}
.bid-partner-name{margin:4px 0 0;font-size:16px;font-weight:800;line-height:1.4;letter-spacing:-.02em;color:var(--bid-ink);overflow-wrap:anywhere}
.bid-partner-line{margin:0;font-size:14px;line-height:1.6;color:var(--bid-muted);overflow-wrap:anywhere}
.bid-partner-price{margin:0;font-size:12px;line-height:1.5;color:var(--bid-muted)}
.bid-partner-disclosure{margin:2px 0 0;font-size:11.5px;line-height:1.5;color:var(--bid-muted);overflow-wrap:anywhere}
.bid-fitbox{margin-top:6px;display:grid;gap:4px;padding:8px 10px;border-radius:10px;background:var(--bid-bg);border:1px solid var(--bid-line)}
.bid-fit{margin:0;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.bid-fit-yes strong{color:#1b6b3a}
.bid-fit-no strong{color:#b42318}
.bid-objection{margin:6px 0 0;padding:8px 10px;border-radius:10px;background:#fff8e6;border:1px solid #f2d595;font-size:13px;line-height:1.5;color:#5b3d00;overflow-wrap:anywhere}
.bid-objection-k{display:block;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#8a5a00;margin-bottom:2px}
.bid-btn{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;min-height:52px;width:100%;padding:12px 16px;border-radius:12px;background:var(--bid-cta);color:#fff!important;font-size:15.5px;font-weight:800;line-height:1.3;text-decoration:none!important;box-shadow:0 4px 0 var(--bid-cta-shadow);transition:transform .08s ease,box-shadow .08s ease,filter .12s ease;cursor:pointer}
@media(min-width:640px){.bid-btn{width:auto}}
.bid-arrow{flex:none;width:18px;height:18px;transition:transform .15s ease}
.bid-btn:hover .bid-arrow,.bid-rx-link:hover .bid-arrow,.bid-partner-link:hover .bid-arrow{transform:translateX(3px)}
.bid-btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--bid-cta-shadow)}
.bid-btn span:first-child{min-width:0;overflow-wrap:anywhere}
.bid-btn-sm{min-height:46px;padding:10px 12px;font-size:14px}
.bid-cta-caption{margin:6px 0 0;font-size:11.5px;line-height:1.5;color:var(--bid-muted);overflow-wrap:anywhere}
.bid-refund{margin:4px 0 0;font-size:11.5px;line-height:1.5;color:var(--bid-muted);overflow-wrap:anywhere}
.bid-rx{margin-top:12px;padding:14px;border:1.5px solid #c7d4ea;border-radius:14px;background:linear-gradient(180deg,#f3f7ff 0%,#ffffff 100%);display:flex;flex-direction:column;gap:4px;min-width:0;color:var(--bid-ink)!important;text-decoration:none!important}
.bid-rx-link{cursor:pointer;transition:box-shadow .15s ease,transform .15s ease}
.bid-rx-link:hover{box-shadow:0 6px 18px rgba(20,40,75,.14);transform:translateY(-1px)}
.bid-rx-link:focus-visible{outline:3px solid var(--bid-accent);outline-offset:2px}
.bid-rx .bid-rx-head,.bid-rx .bid-rx-kicker,.bid-rx .bid-rx-name,.bid-rx .bid-rx-line,.bid-rx .bid-objection,.bid-rx .bid-cta-caption,.bid-rx .bid-refund,.bid-rx .bid-partner-disclosure{display:flex;flex-wrap:wrap;gap:4px}
.bid-rx .bid-rx-kicker,.bid-rx .bid-rx-name,.bid-rx .bid-rx-line,.bid-rx .bid-cta-caption,.bid-rx .bid-refund,.bid-rx .bid-partner-disclosure{display:block}
.bid-rx-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.bid-rx-kicker{margin:4px 0 0;font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--bid-muted)}
.bid-rx-name{margin:0;font-size:16.5px;font-weight:800;line-height:1.35;letter-spacing:-.02em;color:var(--bid-ink);overflow-wrap:anywhere}
.bid-rx-line{margin:0;font-size:13px;line-height:1.5;color:var(--bid-ink);overflow-wrap:anywhere}
.bid-rx-line strong{font-weight:800}
.bid-rx-line.bid-rx-skip strong{color:#b42318}
.bid-rx-line:not(.bid-rx-skip) strong{color:#1b6b3a}
/* comparison */
.bid-compare-block,.bid-qv,.bid-inline-pick,.bid-updated,.bid-faq-link,.bid-side,.bid-exit-card,.bid-exit-backdrop,.bid-sticky,.bid-toc{--bid-bg:#ffffff;--bid-surface:#f6f8fc;--bid-ink:#1b2432;--bid-muted:#5f6b7d;--bid-line:#dbe3ef;--bid-cta:#14284b;--bid-cta-shadow:#08152e;--bid-accent:#2563eb}
.bid-compare-block{margin:14px 0 0;padding:12px;border:1.5px solid var(--bid-line);border-radius:14px;background:var(--bid-surface);min-width:0;color:var(--bid-ink);line-height:1.45}
.bid-compare-head{display:flex;flex-direction:column;gap:2px}
.bid-compare-kicker{margin:0;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--bid-muted)}
.bid-compare-h{margin:0;font-size:12.5px;font-weight:800;color:var(--bid-muted)}
.bid-compare-wrap{width:100%;overflow-x:auto;margin-top:8px}
.bid-compare{width:100%;border-collapse:collapse;table-layout:fixed;font-size:12px;line-height:1.45;color:var(--bid-ink);background:var(--bid-bg);border-radius:10px;overflow:hidden}
.bid-compare thead th:first-child,.bid-compare tbody th{width:88px}
.bid-compare thead th:last-child,.bid-compare-go{width:66px}
.bid-compare th,.bid-compare td{padding:7px 5px;border-bottom:1px solid var(--bid-line);vertical-align:top;text-align:left;overflow-wrap:break-word;word-break:normal;hyphens:auto}
.bid-compare-yes,.bid-compare-no{margin:0;font-size:12px;line-height:1.45}
.bid-compare-yes strong{color:#1b6b3a}
.bid-compare-no{margin-top:3px;color:var(--bid-muted)}
.bid-compare-no strong{color:#b42318}
.bid-compare-net{display:block;margin-top:3px;font-size:10.5px;font-weight:700;color:var(--bid-muted)}
.bid-compare-go-col{width:66px}
.bid-compare-go{width:66px;text-align:right;white-space:nowrap;padding-left:2px;padding-right:2px}
.bid-compare-link{display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:4px 5px;border-radius:8px;background:var(--bid-cta);color:#fff!important;font-size:10.5px;font-weight:800;letter-spacing:-.01em;text-decoration:none!important;white-space:nowrap}
.bid-compare tr[data-pick="1"] .bid-compare-link{background:var(--bid-cta)}
.bid-method{margin:8px 0 0;padding:8px 10px;border-radius:10px;background:var(--bid-bg);border:1px dashed var(--bid-line);font-size:11px;line-height:1.5;color:var(--bid-muted)}
.bid-updated{display:inline-flex;align-items:center;gap:4px;margin-top:6px;padding:2px 9px;border-radius:999px;background:#e9f7ef;border:1px solid #b9e3c9;font-size:11.5px;font-weight:800;color:#14522c;white-space:nowrap}
.bid-faq-link{margin:12px 0 0;padding:10px 12px;border-radius:10px;background:#f5f8fe;border:1px solid #c7d4ea;font-size:14px;line-height:1.6;color:var(--bid-ink)}
.bid-faq-link a{color:#14284b;font-weight:800;text-decoration:underline;text-underline-offset:3px}
.bid-gap{display:flex;align-items:center;gap:8px;margin:8px 0 0;font-size:11.5px;font-weight:800;color:var(--bid-muted)}
.bid-gap-bar{flex:1 1 auto;height:8px;border-radius:999px;background:var(--bid-line);overflow:hidden}
.bid-gap-fill{height:100%;border-radius:999px;background:var(--bid-cta)}
.bid-compare tr:last-child th,.bid-compare tr:last-child td{border-bottom:0}
.bid-compare thead th{background:var(--bid-surface);font-size:11.5px;font-weight:800}
.bid-compare thead th[data-pick="1"]{background:#14284b;color:#fff}
.bid-compare-corner{color:var(--bid-muted)}
.bid-compare tbody th{font-size:11px;font-weight:800;color:var(--bid-muted);background:var(--bid-surface)}
.bid-compare-name{display:block;font-size:11.5px;font-weight:800;line-height:1.3;overflow-wrap:break-word;word-break:normal}
.bid-compare-label{display:inline-block;margin-top:2px;padding:1px 5px;border-radius:999px;background:var(--bid-line);font-size:9.5px;font-weight:800;white-space:normal}
.bid-compare thead th[data-pick="0"] .bid-compare-label{background:var(--bid-line);color:var(--bid-muted)}
.bid-compare-note{margin:8px 0 0;font-size:11px;line-height:1.5;color:var(--bid-muted)}
/* diagnostic tabs */
.bid-diag{margin-top:14px;padding:14px;border:1.5px solid var(--bid-line);border-radius:14px;background:var(--bid-surface);min-width:0}
.bid-diag-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:12px}
.bid-diag-tab{display:flex;align-items:center;justify-content:center;gap:5px;min-height:44px;padding:6px 4px;border:1.5px solid var(--bid-line);border-radius:10px;background:var(--bid-bg);color:var(--bid-ink);font:inherit;font-size:12.5px;font-weight:800;line-height:1.25;cursor:pointer}
.bid-diag-tab[data-on="1"]{border-color:var(--bid-cta);background:#eaf0fb}
.bid-diag-tab[data-done="1"] .bid-diag-num{background:#1b6b3a;border-color:#1b6b3a;color:#fff}
.bid-diag-num{flex:none;display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:999px;border:1px solid var(--bid-line);background:var(--bid-bg);font-size:10.5px;font-weight:800;color:var(--bid-muted)}
.bid-diag-panel{margin-top:10px}
.bid-diag-opts{display:grid;gap:8px;margin-top:8px}
.bid-diag-opt{width:100%;min-height:46px;padding:10px 12px;border:1.5px solid var(--bid-line);border-radius:12px;background:var(--bid-bg);color:var(--bid-ink);font:inherit;font-size:14.5px;font-weight:700;line-height:1.4;text-align:left;cursor:pointer;overflow-wrap:anywhere}
.bid-diag-opt[data-on="1"]{border-color:var(--bid-cta);background:#eaf0fb;box-shadow:inset 3px 0 0 var(--bid-cta)}
.bid-diag-result{margin-top:12px;padding:14px;border:1.5px solid #c7d4ea;border-radius:14px;background:#fff;display:flex;flex-direction:column;gap:4px}
/* quick verdict one-line link */
.bid-qv{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:10px 0 0;font-size:13.5px;font-weight:700;line-height:1.5;min-width:0}
.bid-qv-badge{display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;background:#14284b;color:#fff;font-size:11px;font-weight:800;white-space:nowrap}
.bid-qv-link{color:#14284b;font-weight:800;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
.bid-qv-ad{font-size:11px;font-weight:700;color:var(--bid-muted)}
/* inline pick within first 300 words */
.bid-inline-pick{margin:14px 0;padding:10px 12px;border-left:3px solid #14284b;background:#f5f8fe;border-radius:0 10px 10px 0;font-size:14.5px;line-height:1.6;color:var(--bid-ink)}
.bid-inline-pick a{color:#14284b;font-weight:800;text-decoration:underline;text-underline-offset:3px}
.bid-inline-ad{font-size:11px;color:var(--bid-muted)}
.bid-storage-note{margin:0;font-size:12px;line-height:1.5;color:var(--bid-muted);text-align:center}
/* mobile sticky 1-line CTA bar (portal) */
.bid-sticky{position:fixed;left:0;right:0;bottom:0;z-index:40;display:flex;align-items:stretch;gap:0;height:56px;padding:0 0 env(safe-area-inset-bottom,0px);background:#14284b;color:#fff;box-shadow:0 -6px 18px rgba(8,21,46,.28);width:100%;max-width:100vw}
.bid-sticky[data-dolpini="1"]{bottom:84px;padding-bottom:0}
.bid-sticky-link{flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:8px;padding:0 6px 0 12px;color:#fff;text-decoration:none;font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden}
.bid-sticky-ad{flex:none;padding:1px 5px;border-radius:4px;background:rgba(255,255,255,.18);font-size:10px;font-weight:800;letter-spacing:.04em}
.bid-sticky-text{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bid-sticky-go{flex:none;margin-left:auto;color:#ffd166;font-weight:800}
.bid-sticky-x{flex:none;width:48px;min-height:56px;border:0;background:rgba(255,255,255,.10);color:#fff;font-size:22px;line-height:1;cursor:pointer}
@media(min-width:768px){.bid-sticky{display:none!important}}
/* slim TOC + Top Pick jump bar shown while scrolling up (no progress bar) */
.bid-toc{position:fixed;left:0;right:0;top:0;z-index:60;display:flex;align-items:center;gap:8px;height:40px;padding:0 10px;background:#14284b;color:#fff;box-shadow:0 4px 14px rgba(8,21,46,.25);width:100%;max-width:100vw;overflow:hidden}
.bid-toc-label{flex:none;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#c7d4ea}
.bid-toc-links{flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;white-space:nowrap}
.bid-toc-links::-webkit-scrollbar{display:none}
.bid-toc-link{flex:none;font-size:12px;font-weight:700;color:#e6edfa;text-decoration:none;padding:4px 8px;border-radius:8px;background:rgba(255,255,255,.10)}
.bid-toc-pick{flex:none;font-size:12px;font-weight:800;color:#14284b!important;text-decoration:none!important;background:#ffd166;padding:5px 10px;border-radius:8px;white-space:nowrap}
/* desktop side card */
.bid-side{display:none}
@media(min-width:1024px){.bid-side{display:flex;flex-direction:column;gap:6px;position:fixed;right:14px;top:96px;z-index:35;width:208px;padding:14px;border:1.5px solid #c7d4ea;border-radius:16px;background:#fff;box-shadow:0 12px 30px rgba(15,23,42,.16);color:#1b2432;line-height:1.5}}
.bid-side-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
.bid-side-ad{font-size:10px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#5f6b7d}
.bid-side-name{margin:2px 0 0;font-size:15px;font-weight:800;line-height:1.35;overflow-wrap:anywhere}
.bid-side-line{margin:0;font-size:12.5px;line-height:1.5;color:#5f6b7d;overflow-wrap:anywhere}
.bid-side-note{margin:0;font-size:10.5px;line-height:1.45;color:#5f6b7d}
/* exit summary dialog */
.bid-exit-backdrop{position:fixed;inset:0;z-index:80;display:flex;align-items:flex-end;justify-content:center;background:rgba(8,21,46,.48);padding:12px;padding-bottom:calc(12px + env(safe-area-inset-bottom,0px))}
@media(min-width:640px){.bid-exit-backdrop{align-items:center}}
.bid-exit-card{position:relative;width:100%;max-width:400px;max-height:88vh;overflow-y:auto;padding:18px 16px 16px;border-radius:18px;background:#fff;color:#1b2432;box-shadow:0 18px 40px rgba(8,21,46,.3);line-height:1.55}
.bid-exit-x{position:absolute;top:8px;right:8px;width:40px;height:40px;border:0;border-radius:999px;background:#f1f5fb;color:#1b2432;font-size:22px;line-height:1;cursor:pointer}
.bid-exit-stats{margin:8px 0 0;font-size:14px;font-weight:800;font-variant-numeric:tabular-nums}
.bid-exit-body{margin:4px 0 0;font-size:13.5px;color:#5f6b7d}
.bid-exit-pick{margin-top:10px;padding:10px 12px;border-radius:12px;background:#f3f7ff;border:1px solid #c7d4ea;display:flex;flex-direction:column;gap:3px}
.bid-exit-name{margin:0;font-size:15.5px;font-weight:800;line-height:1.35;overflow-wrap:anywhere}
.bid-exit-no{display:block;width:100%;margin-top:8px;min-height:44px;border:0;background:none;font:inherit;font-size:13.5px;font-weight:700;color:#5f6b7d;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.bid-step{display:inline-flex;align-items:center;margin:8px 0 0;padding:2px 9px;border-radius:999px;background:var(--bid-surface);border:1px solid var(--bid-line);font-size:11.5px;font-weight:800;color:var(--bid-muted);letter-spacing:.02em}
.bid-btn:hover{transform:translateY(-1px);box-shadow:0 5px 0 var(--bid-cta-shadow);filter:brightness(1.08)}
.bid-compare-link:hover,.bid-preset:hover,.bid-diag-opt:hover,.bid-q-opt:hover[data-state="idle"]{filter:brightness(1.04)}
.bid-compare-link:active,.bid-sticky-link:active,.bid-toc-link:active{opacity:.82}
[data-testid="bid-rx-unlock"][data-open="1"] .bid-rx{box-shadow:0 0 0 3px rgba(20,40,75,.18);animation:bidPop .28s ease}
@keyframes bidPop{0%{transform:scale(.985)}100%{transform:scale(1)}}
.bid-summary-list{margin:8px 0 0;padding-left:18px;display:grid;gap:6px;font-size:14.5px;line-height:1.6}
.bid-summary-list li::marker{color:var(--bid-cta)}
.bid-presets{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:12px}
.bid-presets-label{font-size:11.5px;font-weight:800;color:var(--bid-muted);text-transform:uppercase;letter-spacing:.05em}
.bid-preset{min-height:38px;padding:6px 12px;border:1.5px solid var(--bid-line);border-radius:999px;background:var(--bid-bg);font:inherit;font-size:13px;font-weight:700;color:var(--bid-ink);cursor:pointer}
.bid-preset:hover{border-color:var(--bid-cta)}
.bid-sum-actions{display:flex;justify-content:center;margin:0}
.bid-print-btn{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:8px 14px;border:1.5px solid var(--bid-line);border-radius:999px;background:var(--bid-bg);font:inherit;font-size:13.5px;font-weight:800;color:var(--bid-ink);cursor:pointer}
.bid-print{display:none}
@media print{.bid-print{display:block;margin:12px 0;padding:12px;border:1px solid #999;font-size:12px;line-height:1.6}.bid-print h2{margin:0 0 6px;font-size:15px}.bid-print p{margin:3px 0}.bid-toc,.bid-sticky,.bid-side,.bid-exit-backdrop{display:none!important}}
.bid-rx-link>span,.bid-partner-link>span{display:block}
.bid-rx-link>.bid-rx-head,.bid-partner-link>.bid-partner-head{display:flex}
.bid-rx-link>.bid-btn,.bid-partner-link>.bid-btn{display:flex}
.bid-rx-link>.bid-fitbox,.bid-partner-link>.bid-fitbox{display:grid}
@media(prefers-reduced-motion:reduce){.bid-dock *{transition:none!important}}
`;
