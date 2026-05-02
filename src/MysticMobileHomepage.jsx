import React, { useEffect, useMemo, useRef, useState } from "react";
import { Moon, Heart, Briefcase, Flower2, TriangleAlert, ChevronLeft, Stars } from "lucide-react";

const categoryMeta = {
  love: {
    title: "戀愛運勢",
    icon: Heart,
    intro: "讓月光照進你的心意，看見今天的感情流向。",
    ritualHint: "心裡想著那個人，把想問的問題默念三次，再把它交給水晶。",
  },
  unlucky: { title: "每日凶吉", icon: TriangleAlert, intro: "看看今天適合靠近什麼，又該避開什麼。" },
  work: { title: "工作運勢", icon: Briefcase, intro: "掌握今天節奏，讓行動更穩更準。" },
  soul: { title: "心靈指引", icon: Flower2, intro: "先安放你的心，再靠近答案。" },
};

const loveQuestionOptions = [
  { key: "daily-love", title: "今日戀愛占卜" },
  { key: "love-brain", title: "你的戀愛腦指數" },
  { key: "secret-thoughts", title: "他有偷偷想我嗎?" },
];

const resultPools = {
  love: {
    "daily-love": ["曖昧升溫，主動一句話會有甜甜回音。","慢熱開花，今天適合自然互動。","夜晚有感，重要訊息晚點再傳。","桃花微亮，自在做自己最吸引人。","心門半開，慢慢靠近比衝刺更好。","命運試探中，小巧合可能藏機會。","甜度回升，今天真誠就是加分。","舊緣未散，先分清懷念與適合。","靜水流深，表面安靜其實有進展。","回光再現，重新看見你真正想要的關係。"],
    "love-brain": ["高敏心動型：一句話就讓你心跳加速。","理智微失守：表面冷靜、內心很在意。","半糖清醒型：能心動也能穩住步調。","已讀放大型：別用回覆速度定義你價值。","表面冷靜派：承認在意，你會更穩。","深夜加戲型：半夜別做重大決定。","嘴硬心軟型：小小示弱會更可愛。","想太多預備軍：感覺是真的，猜測不一定。","穩穩喜歡型：平靜的喜歡也很深。","一秒心軟型：享受甜，但記得保護自己。"],
    "secret-thoughts": ["有，他想過你，而且是突然想起。","想念很輕，但確實存在。","此刻更需要等等，他還在整理節奏。","他剛好想起你們某個片刻。","他心裡有波紋，只是還沒說出口。","想你，但暫時沒有表現出來。","心念忽近忽遠，先穩住你的心。","他想起的是你們共通回憶。","此刻他更需要時間，不是否定你。","有種安靜牽掛，慢慢會靠近。"],
  },
  unlucky: ["先穩後快：確認過再前進。", "宜靜不宜躁：少一點雜音更順。", "晚些會轉亮：下午後更順。"],
  work: ["穩定推進：先做最重要的一件事。", "合作有光：開口會有人接住你。", "重整步調：先排優先級再衝。"],
  soul: ["心會先知道：答案其實在你心裡。", "溫柔修復：今天請好好休息。", "靈感靠近中：把突然想法記下來。"],
};

const COVER_IMAGE = "/cover-magic-cat.png";
const randomFromPool = (pool) => pool[Math.floor(Math.random() * pool.length)];

export default function MysticMobileHomepage() {
  const [screen, setScreen] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("love");
  const [selectedLoveQuestion, setSelectedLoveQuestion] = useState(null);
  const [result, setResult] = useState("");
  const [progress, setProgress] = useState(0);
  const holdRef = useRef(null);

  const activeMeta = useMemo(() => categoryMeta[selectedCategory], [selectedCategory]);
  const ActiveIcon = activeMeta.icon;

  useEffect(() => () => holdRef.current && clearInterval(holdRef.current), []);

  const goHome = () => {
    setScreen("home");
    setSelectedLoveQuestion(null);
    setResult("");
    setProgress(0);
  };

  const openCategory = (key) => {
    setSelectedCategory(key);
    setResult("");
    if (key === "love") {
      setScreen("loveQuestion");
      return;
    }
    setScreen("result");
    setResult(randomFromPool(resultPools[key]));
  };

  const chooseLoveQuestion = (key) => {
    setSelectedLoveQuestion(key);
    setProgress(0);
    setScreen("loveCrystal");
  };

  const startHold = () => {
    holdRef.current && clearInterval(holdRef.current);
    holdRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + 5, 100);
        if (next >= 100) {
          clearInterval(holdRef.current);
          setTimeout(() => {
            setResult(randomFromPool(resultPools.love[selectedLoveQuestion]));
            setScreen("result");
          }, 120);
        }
        return next;
      });
    }, 100);
  };

  const stopHold = () => {
    holdRef.current && clearInterval(holdRef.current);
    setProgress((prev) => (prev >= 100 ? 100 : Math.max(prev - 10, 0)));
  };

  return (
    <div className="min-h-screen bg-[#060612] text-[#f7e7be] p-2">
      <div className="mx-auto w-full max-w-sm min-h-screen bg-[#09091a] shadow-2xl shadow-black/40">
        <div className="relative aspect-[9/16] min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(100,69,190,0.28),_rgba(9,9,26,0.96)_48%,_rgba(4,4,12,1)_100%)] px-4 py-4">
          <header className="text-center">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#b58a3a]/60 bg-[#120f24]/80">
              <Moon className="h-5 w-5 text-[#f4d27a]" />
            </div>
            <h1 className="mt-2 text-lg font-semibold tracking-[0.2em] text-[#f3d58e]">小喵子月蝕占卜室</h1>
          </header>

          {screen === "home" && (
            <section className="mt-6 rounded-[28px] border border-[#b58a3a]/25 bg-[#0d0c1f]/80 p-5">
              <h2 className="text-center text-2xl tracking-[0.1em] text-[#f8e6b3]">聽見命運回音</h2>
              <p className="mt-3 text-center text-sm text-[#e4cc92]/88">手機版 9:16 神秘魔法占卜</p>
              <div className="relative mx-auto mt-5 w-full max-w-[290px] overflow-hidden rounded-[28px] border border-[#8b6a36]/40 shadow-[0_0_45px_rgba(116,74,214,0.2)]">
                <img src={COVER_IMAGE} alt="魔法小貓占卜封面" className="block w-full h-auto object-cover" />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button onClick={() => openCategory("love")} className="rounded-2xl border border-[#d9b165] bg-[linear-gradient(180deg,#7b35c5,#4b1c7d)] py-4">戀愛運勢</button>
                <button onClick={() => openCategory("unlucky")} className="rounded-2xl border border-[#b58a3a] bg-[#0f1021]/90 py-4">每日凶吉</button>
                <button onClick={() => openCategory("work")} className="rounded-2xl border border-[#b58a3a] bg-[#0f1021]/90 py-4">工作運勢</button>
                <button onClick={() => openCategory("soul")} className="rounded-2xl border border-[#7f6435]/60 bg-[#15122a]/88 py-4">心靈指引</button>
              </div>
            </section>
          )}

          {screen === "loveQuestion" && (
            <section className="mt-6 rounded-[28px] border border-[#b58a3a]/28 bg-[#100d21]/85 p-4">
              <button onClick={goHome} className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#7f6435]/55"><ChevronLeft /></button>
              <h2 className="text-xl text-[#f8e6b3]">先選一個今晚想問的問題</h2>
              <div className="mt-4 space-y-3">
                {loveQuestionOptions.map((q) => (
                  <button key={q.key} onClick={() => chooseLoveQuestion(q.key)} className="w-full rounded-2xl border border-[#7d6338]/45 bg-[#1a1431]/90 p-4 text-left">{q.title}</button>
                ))}
              </div>
            </section>
          )}

          {screen === "loveCrystal" && (
            <section className="mt-6 rounded-[28px] border border-[#b58a3a]/28 bg-[#100d21]/85 p-4 text-center">
              <button onClick={() => setScreen("loveQuestion")} className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#7f6435]/55"><ChevronLeft /></button>
              <h2 className="text-xl text-[#f8e6b3]">長按水晶 2 秒</h2>
              <p className="mt-2 text-sm text-[#ead7aa]">{activeMeta.ritualHint}</p>
              <button
                onMouseDown={startHold}
                onMouseUp={stopHold}
                onMouseLeave={stopHold}
                onTouchStart={startHold}
                onTouchEnd={stopHold}
                className="relative mx-auto mt-6 flex h-40 w-40 items-center justify-center rounded-full border border-[#cfa450]/55 bg-[radial-gradient(circle,_rgba(132,82,230,0.35),_rgba(18,15,37,0.92)_68%)]"
              >
                <div className="absolute inset-0 rounded-full" style={{ background: `conic-gradient(rgba(217,177,101,0.95) ${progress}%, rgba(255,255,255,0.03) ${progress}% 100%)`, maskImage: "radial-gradient(circle, transparent 58%, black 60%)" }} />
                <Stars className="h-12 w-12 text-[#f4d27a]" />
              </button>
              <p className="mt-4 text-sm">月光匯聚中 {progress}%</p>
            </section>
          )}

          {screen === "result" && (
            <section className="mt-6 rounded-[28px] border border-[#b58a3a]/28 bg-[#100d21]/85 p-4">
              <button onClick={goHome} className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#7f6435]/55"><ChevronLeft /></button>
              <div className="mb-2 inline-flex items-center gap-2 text-xs text-[#d6bc78]"><ActiveIcon className="h-4 w-4" /> {activeMeta.title}</div>
              <h2 className="text-2xl text-[#f8e6b3]">今夜結果</h2>
              <p className="mt-4 rounded-2xl bg-[#1b1533] p-4 leading-7">🔮 {result}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
