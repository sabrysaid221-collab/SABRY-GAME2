import React, { useState } from "react";
import { Gavel, Coins, Gift, Swords, Trophy, Crown } from "lucide-react";

const CATS = {
  mustbuy:    { label: "لازم تشتريه",       color: "#D4A017" },
  gooddeal:   { label: "صفقة جيدة",         color: "#3F9C8F" },
  risky:      { label: "مخاطرة",            color: "#E07A2C" },
  overpriced: { label: "سعره أعلى من قيمته", color: "#B5473A" },
  hidden:     { label: "جوهرة مخفية",       color: "#8E5FD4" },
};

const STAT_LABELS = ["قوة", "سرعة", "ذكاء", "تحمل", "مهارات"];
const WEIGHTS = [1, 0.9, 1.1, 0.9, 1.0];

// الشخصيات المعروفة اللي بيتم المزايدة عليها فعليًا — واحدة لكل جولة (5 جولات فقط)
const LOTS = [
  { n:"ساسكي أوتشيها", a:"Naruto Shippuden — Rinnegan, War Arc", st:[9,9,9,7,9], ov:8.6, sp:300, fv:320, cat:"mustbuy", str:"تنوع رهيب: تسوكويومي، أميراتيرسو، تيليبورت", weak:"تحمل جسدي أقل نسبيًا", why:"توازن شبه مثالي بين كل الإحصائيات", r:1 },
  { n:"ليفاي أكرمان", a:"Attack on Titan — ذروة معدات ODM", st:[7,10,7,7,10], ov:8.2, sp:200, fv:260, cat:"gooddeal", str:"أسرع وأمهر مقاتل بالسيف في القائمة", weak:"من غير معداته قوته تقل كتير", why:"كفاءة قتالية نادرة بسعر معقول جدًا", r:2 },
  { n:"إيتاتشي أوتشيها", a:"Naruto Shippuden — Susanoo", st:[7,8,10,6,9], ov:8.0, sp:150, fv:240, cat:"hidden", str:"تسوكويومي وأمريتسو وقراءة حركة الخصم مسبقًا", weak:"تحمل جسدي منخفض (مرضه المزمن)", why:"أذكى مقاتل تكتيكيًا في القائمة بسعر بخس", r:3 },
  { n:"ديو براندو", a:"JoJo's Bizarre Adventure — The World", st:[8,9,6,6,7], ov:7.2, sp:170, fv:190, cat:"mustbuy", str:"إيقاف الزمن لثوانٍ حاسمة", weak:"نفس محدودية مدى جوتارو تقريبًا", why:"إيقاف الزمن قدرة نادرة جدًا في القائمة كلها", r:4 },
  { n:"إينز أوول جاون", a:"Overlord", st:[9,6,9,9,8], ov:8.2, sp:260, fv:340, cat:"hidden", str:"ترسانة سحرية شبه لا نهائية وعقلية استراتيجية", weak:"بطيء نسبيًا جسديًا، معتمد على تحضير مسبق", why:"قوة تنافس القمة، لكن هيتجاهله لاعيبة متعرفوش أنميه", r:5 },
];

// مخزون الشخصيات المجهولة — بيتوزع عشوائيًا ومجانًا على اللاعب اللي مايفوزش بالمزايدة كل جولة
const MYSTERY_POOL_BASE = [
  { n:"ناروتو أوزوماكي", a:"Naruto Shippuden — Six Paths Sage Mode", st:[9,8,6,10,8], ov:8.2, cat:"overpriced", str:"تحمل خارق وتضاعف عن طريق الشادو كلونز", weak:"ذكاء تكتيكي أقل من منافسيه" },
  { n:"غوكو", a:"Dragon Ball Super — Super Saiyan Blue", st:[9.5,9,4,9,6], ov:7.5, cat:"overpriced", str:"قوة وطاقة هائلة، تطور سريع أثناء القتال", weak:"ذكاء تكتيكي ضعيف جدًا" },
  { n:"غوجو ساتورو", a:"JJK — Hidden Inventory (قبل اكتمال قوته)", st:[8,8,9,7,9], ov:8.2, cat:"mustbuy", str:"تقنية اللانهاية ودفاع شبه مثالي", weak:"اتهزم فعليًا قدام توجي فوشيغورو" },
  { n:"إيرزا سكارلت", a:"Fairy Tail — Nakagami Armor", st:[8,7,6,8,9], ov:7.6, cat:"gooddeal", str:"مرونة هائلة: إعادة تسليح لأي درع أو سلاح", weak:"محتاجة وقت لتبديل عتادها وسط المعركة" },
  { n:"رورونوا زورو", a:"One Piece — ما بعد واونو، إنما", st:[8.5,7,5,9,8], ov:7.5, cat:"gooddeal", str:"قوة هجومية ضخمة وتحمل ألم خارق", weak:"حس اتجاه كارثي، ذكاء تكتيكي متوسط" },
  { n:"كين كانيكي", a:"Tokyo Ghoul — ما بعد Re", st:[8,8,7,8,7], ov:7.6, cat:"gooddeal", str:"تجدد خلايا سريع وكاجوني متعدد الأشكال", weak:"استنزاف نفسي وقت القوة الكاملة" },
  { n:"كيلوا زولديك", a:"Hunter x Hunter — Godspeed", st:[6,10,8,7,8], ov:7.8, cat:"gooddeal", str:"من أسرع الشخصيات في القائمة مع هجمات كهربائية", weak:"قوة بدنية خام أقل من المقاتلين التقليديين" },
  { n:"سانجي", a:"One Piece — Ifrit Jambe", st:[7.5,8,6,7,8], ov:7.3, cat:"gooddeal", str:"هجمات نارية بالرجلين مع سرعة حركة عالية", weak:"بيرفض يضرب بإيده" },
  { n:"تودوروكي شوتو", a:"My Hero Academia — ما بعد War Arc", st:[8,6,6,7,7], ov:6.8, cat:"gooddeal", str:"تحكم مزدوج في النار والجليد", weak:"التحول بين العنصرين بياخد وقت واستنزاف" },
  { n:"باكوغو كاتسوكي", a:"My Hero Academia — ما بعد War Arc", st:[7,7,6,6,7], ov:6.6, cat:"gooddeal", str:"انفجارات قوية مع عدوانية قتالية عالية", weak:"مزاجه المتهور" },
  { n:"روكيا كوتشيكي", a:"Bleach — Bankai، هاكّا نو توغامي", st:[6,7,6,5,7], ov:6.2, cat:"hidden", str:"بانكاي تجميد فوري يشل الخصم تمامًا", weak:"قوة هجومية مباشرة أقل من الآخرين" },
  { n:"رينجي أبراي", a:"Bleach — ما بعد حرب الألف سنة", st:[7,6,5,7,7], ov:6.4, cat:"gooddeal", str:"بانكاي تنين حديدي بمدى وقوة عالية", weak:"أبطأ نسبيًا من مستخدمي البانكاي الآخرين" },
  { n:"إدوارد إلريك", a:"Fullmetal Alchemist — ما بعد السلسلة", st:[6,6,8,6,8], ov:6.8, cat:"gooddeal", str:"تحويل بدون دائرة تنشيط وإبداع تكتيكي", weak:"مفيهوش قوة تدميرية ضخمة" },
  { n:"فيجيتا", a:"Dragon Ball Super — SSB Evolution", st:[9.3,9,7,8,7], ov:8.1, cat:"hidden", str:"قوة قريبة من غوكو بذكاء تكتيكي أعلى", weak:"كبرياؤه ممكن يخليه متهور" },
  { n:"تانجيرو كامادو", a:"Demon Slayer — Hinokami + علامة الشيطان", st:[7,8,6,7,8], ov:7.2, cat:"gooddeal", str:"تنفس الشمس مع حاسة شم قتالية", weak:"علامة الشيطان بتستنزف جسمه وعمره" },
  { n:"نيزوكو كامادو", a:"Demon Slayer — مقاومة الشمس", st:[7,8,5,9,6], ov:7.0, cat:"hidden", str:"تجدد خلايا فوري ومناعة ضد الشمس", weak:"مفيش أسلحة تقليدية" },
  { n:"توجي فوشيغورو", a:"JJK — Hidden Inventory, Heavenly Restriction", st:[8,9,7,6,8], ov:7.6, cat:"hidden", str:"جسم بشري خالص غير مرئي لتقنيات كشف اللعنات", weak:"مفيش دفاع ضد اللعنات إطلاقًا" },
  { n:"ميغومي فوشيغورو", a:"JJK — ما بعد شيبويا", st:[6,6,7,6,7], ov:6.4, cat:"gooddeal", str:"استدعاء ظلال حيوانية متنوعة", weak:"التحكم في ماهوراغا غير مضمون وخطير" },
  { n:"نوبارا كوجيساكي", a:"Jujutsu Kaisen", st:[5,6,6,5,7], ov:5.8, cat:"gooddeal", str:"هجمات مسامير عن بعد بتأثير مؤجل", weak:"تحمل محدود قدام خصوم أقوى بدنيًا" },
  { n:"سوزاكو كوروروجي", a:"Code Geass — Lancelot", st:[6,7,6,6,8], ov:6.6, cat:"gooddeal", str:"مهارة قتالية استثنائية جوه وبرا الـKnightmare", weak:"بدون آلته الحربية قوته تقل بشدة" },
  { n:"ليلوش لامبيروج", a:"Code Geass — Geass", st:[3,4,10,4,6], ov:5.4, cat:"hidden", str:"الأمر المطلق: يتحكم بأي حد لمرة واحدة", weak:"صفر تقريبًا في القتال الجسدي المباشر" },
  { n:"جوتارو كوجو", a:"JoJo's Bizarre Adventure — Star Platinum", st:[8,9,6,7,8], ov:7.6, cat:"gooddeal", str:"ستاند بقوة ودقة وسرعة عالية في نطاق قريب", weak:"مدى الستاند محدود قريب من جسده" },
  { n:"ريزا هوكآي", a:"Fullmetal Alchemist — قناصة", st:[3,5,7,5,9], ov:5.8, cat:"hidden", str:"دقة تصويب شبه مثالية من مسافات بعيدة", weak:"مفيش قوة خارقة، إنسانة عادية تمامًا" },
  { n:"ريجن أراتاكا", a:"Mob Psycho 100 — نصاب بلا قوى", st:[1,3,8,3,6], ov:4.2, cat:"hidden", str:"إقناع وخداع نفسي يتحكم بمواقف مستحيلة", weak:"صفر تقريبًا في أي قتال حقيقي" },
  { n:"كاكاشي هاتاكي", a:"Naruto Shippuden — War Arc", st:[6,7,9,6,8], ov:7.2, cat:"hidden", str:"نسخ آلاف التقنيات وتحليل الخصم بسرعة", weak:"استخدام الشارينجان يستنزف تشاكراه بسرعة" },
  { n:"جينوس", a:"One Punch Man — سايبورغ", st:[6,6,6,7,6], ov:6.2, cat:"gooddeal", str:"أسلحة سايبورغ متعددة: صواريخ وليزر وتجدد", weak:"قابل للتعطل الميكانيكي في القتال الطويل" },
  { n:"لويد فورجر (تويلايت)", a:"Spy x Family", st:[5,6,8,5,8], ov:6.4, cat:"hidden", str:"تخفي واغتيال وتمثيل يفوز من غير ما حد ياخد باله", weak:"قوة هجومية مباشرة محدودة قدام قوى خارقة" },
  { n:"ثورفين", a:"Vinland Saga — ما بعد التوبة", st:[6,7,6,8,8], ov:7.0, cat:"gooddeal", str:"قتال يدوي واقعي جدًا مع تحمل استثنائي", weak:"التزامه بعدم القتل بيحد من خياراته" },
  { n:"يامي سوكيهيرو", a:"Black Clover — Dark Magic", st:[8,7,5,7,7], ov:6.8, cat:"gooddeal", str:"سيف السحر المظلم يقطع أي حاجز سحري", weak:"ذكاء تكتيكي متوسط، يعتمد على القوة الخام" },
  { n:"أستا", a:"Black Clover — Demon-Dweller Sword", st:[6,6,4,8,6], ov:6.0, cat:"gooddeal", str:"سيوف مضادة للسحر خطيرة على أي ساحر", weak:"مفيهوش سحر خالص، معتمد كليًا على السيوف" },
  { n:"باور", a:"Chainsaw Man — Blood Fiend", st:[7,6,4,6,6], ov:5.8, cat:"gooddeal", str:"تحكم بالدم كسلاح هجومي ودفاعي مرن", weak:"أنانيتها وتهورها يخليها تاخد قرارات غبية" },
  { n:"ماكيما", a:"Chainsaw Man — بدون جيش بشري كامل", st:[7,5,9,6,7], ov:6.8, cat:"risky", str:"تتحكم في أي حد يعرف اسمها الحقيقي", weak:"قوتها الحقيقية مرتبطة بعدد كبير من البشر" },
  { n:"سونغ جين-وو", a:"Solo Leveling — منتصف النمو", st:[8,8,6,8,7], ov:7.4, cat:"gooddeal", str:"نمو مستمر أثناء القتال + جيش من الظلال", weak:"لسه معتمد على مستوى ثابت، مش بقوته الكاملة" },
  { n:"موب (شيغيو كاغياما)", a:"Mob Psycho 100 — انفجار 100%", st:[9,5,5,6,6], ov:6.2, cat:"risky", str:"طاقة نفسية تدميرية هائلة عند الانفجار العاطفي", weak:"مش قادر يتحكم في قوته وقت الانفجار" },
  { n:"دينجي", a:"Chainsaw Man — الشكل الأساسي", st:[7,6,4,8,6], ov:6.2, cat:"gooddeal", str:"تجدد فوري وتحول لمنشار بقوة تدميرية عالية", weak:"ذكاء تكتيكي ضعيف وقرارات مندفعة" },
  { n:"توكا كيريشيما", a:"Tokyo Ghoul", st:[6,7,5,6,6], ov:6.0, cat:"gooddeal", str:"كاجوني سريع الحركة مع شفاء جيد", weak:"أقل قوة من كين كانيكي في نفس القائمة" },
  { n:"أليكس لويس أرمسترونج", a:"Fullmetal Alchemist — Strong-arm Alchemy", st:[8,5,5,8,6], ov:6.4, cat:"gooddeal", str:"قوة بدنية وتحمل هائلين مع تحويل صخري فوري", weak:"سرعة أقل من معظم مقاتلي القائمة" },
  { n:"غارا", a:"Naruto Shippuden — الكازيكاجي", st:[7,6,7,7,7], ov:6.8, cat:"gooddeal", str:"درع رملي دفاعي شبه مثالي وتحكم بمسافات واسعة", weak:"بطيء نسبيًا في الهجوم المباشر قريب المدى" },
  { n:"روك لي", a:"Naruto — فتح البوابات الثمانية (محدود)", st:[7,9,4,5,7], ov:6.4, cat:"hidden", str:"فتح البوابات يديله قوة وسرعة مؤقتة تتخطى الأقوى", weak:"استخدام البوابات بيأذي جسمه بشكل خطير ومؤقت" },
];

function StatBars({ st }) {
  return (
    <div className="statbars">
      {st.map((v, i) => (
        <div className="statrow" key={i}>
          <span className="statlabel">{STAT_LABELS[i]}</span>
          <div className="stattrack"><div className="statfill" style={{ width: `${(v / 10) * 100}%` }} /></div>
          <span className="statval">{v}</span>
        </div>
      ))}
    </div>
  );
}

function weightedScore(c) { return c.st.reduce((s, v, i) => s + v * WEIGHTS[i], 0); }

function simulateBattle(teamA, teamB, nameA, nameB) {
  const rankedA = [...teamA].sort((a, b) => b.ov - a.ov);
  const rankedB = [...teamB].sort((a, b) => b.ov - a.ov);
  const duels = rankedA.map((ca, i) => {
    const cb = rankedB[i];
    const scoreA = weightedScore(ca), scoreB = weightedScore(cb);
    const winnerIsA = scoreA >= scoreB;
    let bestIdx = 0, bestGap = -Infinity;
    for (let k = 0; k < 5; k++) {
      const gap = (winnerIsA ? 1 : -1) * (ca.st[k] - cb.st[k]) * WEIGHTS[k];
      if (gap > bestGap) { bestGap = gap; bestIdx = k; }
    }
    return { ca, cb, winnerIsA, statLabel: STAT_LABELS[bestIdx] };
  });
  const winsA = duels.filter((d) => d.winnerIsA).length;
  const winsB = duels.length - winsA;
  const teamAWins = winsA > winsB;
  const mvp = teamAWins ? rankedA[0] : rankedB[0];
  const weakLink = teamAWins ? [...rankedB].sort((a, b) => a.ov - b.ov)[0] : [...rankedA].sort((a, b) => a.ov - b.ov)[0];
  return { duels, winsA, winsB, teamAWins, mvp, weakLink };
}

export default function AuctionHouse() {
  const [phase, setPhase] = useState("setup");
  const [nameA, setNameA] = useState("اللاعب الأول");
  const [nameB, setNameB] = useState("اللاعب الثاني");
  const [players, setPlayers] = useState([]);
  const [lotIdx, setLotIdx] = useState(0);
  const [bid, setBid] = useState(LOTS[0].sp);
  const [bidder, setBidder] = useState(null);
  const [mysteryPool, setMysteryPool] = useState(MYSTERY_POOL_BASE);
  const [log, setLog] = useState([]);

  const lot = LOTS[lotIdx];
  const step = lot && lot.sp >= 150 ? 20 : 10;

  function startAuction() {
    setPlayers([
      { id: 1, name: nameA.trim() || "اللاعب الأول", budget: 500, roster: [] },
      { id: 2, name: nameB.trim() || "اللاعب الثاني", budget: 500, roster: [] },
    ]);
    setPhase("auction");
    setBid(LOTS[0].sp);
    setBidder(null);
  }

  function raise(playerId) {
    const p = players.find((x) => x.id === playerId);
    const nextBid = bidder === null ? lot.sp : bid + step;
    if (p.budget < nextBid) return;
    setBid(nextBid);
    setBidder(playerId);
  }

  function finalizeLot() {
    if (!bidder) return;
    const winner = players.find((p) => p.id === bidder);
    const loser = players.find((p) => p.id !== bidder);
    const idx = Math.floor(Math.random() * mysteryPool.length);
    const gift = mysteryPool[idx];
    setMysteryPool(mysteryPool.filter((_, i) => i !== idx));
    setPlayers(
      players.map((p) => {
        if (p.id === winner.id) return { ...p, budget: p.budget - bid, roster: [...p.roster, { ...lot, paid: bid, gift: false }] };
        if (p.id === loser.id) return { ...p, roster: [...p.roster, { ...gift, paid: 0, gift: true }] };
        return p;
      })
    );
    setLog([{ lotName: lot.n, price: bid, winner: winner.name, giftName: gift.n, giftTo: loser.name }, ...log]);
    const next = lotIdx + 1;
    if (next >= LOTS.length) setPhase("results");
    else { setLotIdx(next); setBid(LOTS[next].sp); setBidder(null); }
  }

  let battle = null;
  if (phase === "results" && players.length === 2) {
    battle = simulateBattle(players[0].roster, players[1].roster, players[0].name, players[1].name);
  }

  return (
    <div className="house" dir="rtl">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .house { --ink:#12172B; --paper:#F1E9D2; --gold:#D4A017; --gold2:#E3B23C; --red:#B5473A; --teal:#3F9C8F; --purple:#8E5FD4; --orange:#E07A2C;
          font-family:'Cairo',sans-serif; background:var(--ink); color:var(--paper); min-height:100%; padding:20px; box-sizing:border-box; }
        .house * { box-sizing:border-box; }
        .mono { font-family:'IBM Plex Mono',monospace; }
        .headerbar { display:flex; align-items:center; justify-content:space-between; margin-bottom:18px; border-bottom:2px dashed rgba(241,233,210,0.25); padding-bottom:14px; }
        .brand { display:flex; align-items:center; gap:10px; }
        .brand h1 { font-size:22px; font-weight:900; margin:0; }
        .brand-sub { font-size:12px; opacity:0.6; margin-top:2px; }
        .roundtag { background:var(--gold); color:var(--ink); font-weight:700; padding:6px 14px; border-radius:2px; font-size:13px; }
        .setupwrap { max-width:460px; margin:40px auto; text-align:center; }
        .setupwrap h2 { font-size:26px; font-weight:900; margin-bottom:4px; }
        .setupwrap p { opacity:0.65; font-size:14px; margin-bottom:24px; }
        .vsrow { display:flex; align-items:center; gap:10px; margin-bottom:22px; }
        .vsrow input { flex:1; padding:12px 14px; border-radius:4px; border:1px solid rgba(241,233,210,0.3); background:rgba(241,233,210,0.06); color:var(--paper); font-family:'Cairo'; font-size:15px; text-align:center; }
        .vsrow input:focus { outline:2px solid var(--gold); }
        .vsx { font-weight:900; color:var(--gold); }
        .rules { text-align:right; font-size:13px; line-height:1.9; background:rgba(241,233,210,0.06); border-radius:6px; padding:14px 16px; margin-bottom:22px; }
        .startbtn { background:var(--red); color:var(--paper); border:none; padding:14px 28px; border-radius:4px; font-weight:900; font-size:16px; cursor:pointer; width:100%; display:flex; align-items:center; justify-content:center; gap:8px; }
        .layout { display:grid; grid-template-columns:1fr 260px; gap:18px; }
        @media (max-width:760px) { .layout { grid-template-columns:1fr; } }
        .ticket { background:var(--paper); color:var(--ink); border-radius:6px; position:relative; padding:22px 24px; }
        .ticket::before, .ticket::after { content:''; position:absolute; top:50%; width:20px; height:20px; background:var(--ink); border-radius:50%; transform:translateY(-50%); }
        .ticket::before { right:-10px; } .ticket::after { left:-10px; }
        .lotnum { font-family:'IBM Plex Mono'; font-size:13px; opacity:0.5; font-weight:600; }
        .lotname { font-size:28px; font-weight:900; margin:2px 0 2px; }
        .lotanime { font-size:14px; opacity:0.7; margin-bottom:12px; }
        .badge { display:inline-block; font-size:12px; font-weight:700; padding:5px 12px; border-radius:20px; color:#fff; margin-bottom:14px; }
        .statbars { display:flex; flex-direction:column; gap:6px; margin-bottom:16px; }
        .statrow { display:flex; align-items:center; gap:8px; }
        .statlabel { width:52px; font-size:12px; font-weight:700; flex-shrink:0; }
        .stattrack { flex:1; height:8px; background:rgba(18,23,43,0.12); border-radius:4px; overflow:hidden; }
        .statfill { height:100%; background:var(--ink); border-radius:4px; }
        .statval { font-family:'IBM Plex Mono'; font-size:12px; width:24px; text-align:left; }
        .priceline { display:flex; gap:18px; font-family:'IBM Plex Mono'; font-size:13px; margin-bottom:14px; border-top:1px dashed rgba(18,23,43,0.2); border-bottom:1px dashed rgba(18,23,43,0.2); padding:10px 0; }
        .infoblock { font-size:13.5px; line-height:1.6; margin-bottom:6px; }
        .infoblock b { font-weight:700; }
        .hint { font-size:12px; opacity:0.6; margin-top:10px; border-top:1px dashed rgba(18,23,43,0.2); padding-top:10px; }
        .biddingcard { background:rgba(241,233,210,0.06); border-radius:6px; padding:18px; margin-top:14px; }
        .currentbid { display:flex; align-items:center; justify-content:space-between; margin-bottom:14px; }
        .currentbid .amt { font-family:'IBM Plex Mono'; font-size:30px; font-weight:700; color:var(--gold2); }
        .currentbid .who { font-size:13px; opacity:0.7; }
        .bidgrid { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; }
        .bidbtn { background:var(--teal); color:var(--ink); border:none; padding:9px 14px; border-radius:4px; font-weight:700; cursor:pointer; font-size:13px; }
        .bidbtn:disabled { opacity:0.3; cursor:not-allowed; }
        .sellbtn { width:100%; background:var(--gold); color:var(--ink); border:none; padding:13px; border-radius:4px; font-weight:900; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; }
        .sellbtn:disabled { opacity:0.3; cursor:not-allowed; }
        .sidebar { display:flex; flex-direction:column; gap:12px; }
        .side-card { background:rgba(241,233,210,0.06); border-radius:6px; padding:14px; }
        .side-title { font-size:12px; opacity:0.6; font-weight:700; margin-bottom:10px; display:flex; align-items:center; gap:6px; }
        .pcard { padding:10px; border-radius:4px; background:rgba(241,233,210,0.05); margin-bottom:8px; }
        .pcard.leading { outline:2px solid var(--gold); }
        .pcard-top { display:flex; justify-content:space-between; font-weight:700; font-size:14px; }
        .pcard-budget { font-family:'IBM Plex Mono'; font-size:13px; color:var(--gold2); }
        .pcard-roster { font-size:11px; opacity:0.55; margin-top:4px; }
        .ticker-item { font-size:12px; padding:6px 0; border-bottom:1px solid rgba(241,233,210,0.08); }
        .ticker-item .p { font-family:'IBM Plex Mono'; color:var(--gold2); }
        .ticker-item .g { color:var(--purple); }
        .results { max-width:900px; margin:0 auto; }
        .results h2 { font-size:28px; font-weight:900; text-align:center; margin-bottom:8px; }
        .winline { text-align:center; font-size:15px; opacity:0.75; margin-bottom:22px; }
        .resgrid { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:24px; }
        @media (max-width:700px) { .resgrid { grid-template-columns:1fr; } }
        .rescard { background:var(--paper); color:var(--ink); border-radius:6px; padding:16px; }
        .rescard.winnercard { outline:3px solid var(--gold); }
        .rescard h3 { margin:0 0 6px; font-size:18px; font-weight:900; display:flex; align-items:center; gap:6px; }
        .respent { font-family:'IBM Plex Mono'; font-size:12px; opacity:0.7; margin-bottom:10px; }
        .resitem { display:flex; justify-content:space-between; font-size:13px; padding:5px 0; border-top:1px dashed rgba(18,23,43,0.15); }
        .resitem .tag { font-size:10px; padding:2px 6px; border-radius:10px; margin-inline-start:6px; }
        .tag.paid { background:var(--gold); color:var(--ink); }
        .tag.gift { background:var(--purple); color:#fff; }
        .battlebox { background:rgba(241,233,210,0.06); border-radius:6px; padding:18px; }
        .battlebox h3 { font-size:18px; font-weight:900; margin-bottom:14px; display:flex; align-items:center; gap:8px; }
        .duel { display:flex; align-items:center; justify-content:space-between; font-size:13.5px; padding:9px 0; border-bottom:1px dashed rgba(241,233,210,0.15); }
        .duel .vs { opacity:0.5; margin:0 6px; }
        .duel b { color:var(--gold2); }
        .narrative { margin-top:16px; font-size:14.5px; line-height:2; background:rgba(241,233,210,0.05); padding:14px 16px; border-radius:6px; }
      `}</style>

      {phase !== "setup" && (
        <div className="headerbar">
          <div className="brand">
            <Gavel size={26} color="#D4A017" />
            <div>
              <h1>بيت مزاد شخصيات الأنمي</h1>
              {phase === "auction" && <div className="brand-sub">الجولة {lot.r} من 5</div>}
              {phase === "results" && <div className="brand-sub">المزاد انتهى — وقت المعركة</div>}
            </div>
          </div>
          {phase === "auction" && <div className="roundtag">اللوت {lotIdx + 1} / {LOTS.length}</div>}
        </div>
      )}

      {phase === "setup" && (
        <div className="setupwrap">
          <Swords size={40} color="#D4A017" style={{ marginBottom: 10 }} />
          <h2>مزاد شخصيتين × 5 جولات</h2>
          <p>كل لاعب يبني فريق من 5 شخصيات، وفي الآخر معركة تحسم الفائز</p>
          <div className="vsrow">
            <input value={nameA} onChange={(e) => setNameA(e.target.value)} />
            <span className="vsx">VS</span>
            <input value={nameB} onChange={(e) => setNameB(e.target.value)} />
          </div>
          <div className="rules">
            <div>🎯 5 جولات بس، كل جولة فيها شخصية واحدة معروفة تتباع بالمزاد.</div>
            <div>💰 كل لاعب يبدأ بـ500 نقطة.</div>
            <div>🏆 اللي يفوز بالمزايدة ياخد الشخصية المعروفة بكل بياناتها.</div>
            <div>🎁 اللي مايفوزش بالمزايدة ياخد شخصية مجهولة عشوائية من راعي المزاد، مجانًا تمامًا.</div>
            <div>⚔️ بعد اكتمال الفريقين (5 شخصيات لكل واحد) هعمل محاكاة قتال كاملة وأحدد الفريق الفائز وليه.</div>
          </div>
          <button className="startbtn" onClick={startAuction}><Gavel size={18} /> ابدأ المزاد</button>
        </div>
      )}

      {phase === "auction" && lot && (
        <div className="layout">
          <div>
            <div className="ticket">
              <div className="lotnum mono">LOT #{lotIdx + 1}</div>
              <div className="lotname">{lot.n}</div>
              <div className="lotanime">{lot.a}</div>
              <span className="badge" style={{ background: CATS[lot.cat].color }}>{CATS[lot.cat].label}</span>
              <StatBars st={lot.st} />
              <div className="priceline">
                <span>التقييم العام: {lot.ov}</span>
                <span>سعر ابتدائي: {lot.sp}</span>
                <span>قيمة عادلة: {lot.fv}</span>
              </div>
              <div className="infoblock"><b>💪 الميزة:</b> {lot.str}</div>
              <div className="infoblock"><b>⚠️ الضعف:</b> {lot.weak}</div>
              <div className="infoblock"><b>🎯 ليه تزايد؟</b> {lot.why}</div>
              <div className="hint">من مايفوزش بالمزايدة دي، هياخد شخصية مجهولة مجانًا من راعي المزاد بدل ما يخسر الجولة فاضية.</div>
            </div>

            <div className="biddingcard">
              <div className="currentbid">
                <div>
                  <div className="amt mono">{bid} نقطة</div>
                  <div className="who">{bidder ? `أعلى مزايدة: ${players.find((p) => p.id === bidder)?.name}` : "لسه محدش زايد — السعر الابتدائي"}</div>
                </div>
              </div>
              <div className="bidgrid">
                {players.map((p) => {
                  const nextBid = bidder === null ? lot.sp : bid + step;
                  const disabled = p.budget < nextBid || bidder === p.id;
                  return (
                    <button key={p.id} className="bidbtn" disabled={disabled} onClick={() => raise(p.id)}>
                      {p.name} يزايد بـ {nextBid}
                    </button>
                  );
                })}
              </div>
              <button className="sellbtn" disabled={!bidder} onClick={finalizeLot}>
                <Gavel size={16} /> بيع! والانتقال للّوت التالي
              </button>
            </div>
          </div>

          <div className="sidebar">
            <div className="side-card">
              <div className="side-title">👥 اللاعبون</div>
              {players.map((p) => (
                <div className={`pcard ${bidder === p.id ? "leading" : ""}`} key={p.id}>
                  <div className="pcard-top"><span>{p.name}</span><span className="pcard-budget">{p.budget}</span></div>
                  <div className="pcard-roster">{p.roster.length} / 5 شخصيات</div>
                </div>
              ))}
            </div>
            {log.length > 0 && (
              <div className="side-card">
                <div className="side-title"><Coins size={14} /> آخر الجولات</div>
                {log.map((l, i) => (
                  <div className="ticker-item" key={i}>
                    <div><span className="p">{l.price}</span> — {l.lotName} ← {l.winner}</div>
                    <div><span className="g">🎁 {l.giftName}</span> ← {l.giftTo} (مجانًا)</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {phase === "results" && battle && (
        <div className="results">
          <h2><Trophy size={26} color="#D4A017" style={{ verticalAlign: "middle", marginLeft: 8 }} />اكتمل الفريقان!</h2>
          <div className="winline">النتيجة: {battle.winsA} - {battle.winsB} مبارزات — الفريق الفائز: <b>{battle.teamAWins ? players[0].name : players[1].name}</b></div>

          <div className="resgrid">
            {players.map((p, idx) => {
              const isWinner = (idx === 0 && battle.teamAWins) || (idx === 1 && !battle.teamAWins);
              return (
                <div className={`rescard ${isWinner ? "winnercard" : ""}`} key={p.id}>
                  <h3>{isWinner && <Crown size={18} />} {p.name}</h3>
                  <div className="respent">صرف {500 - p.budget} نقطة · فاضل {p.budget}</div>
                  {p.roster.map((r, i) => (
                    <div className="resitem" key={i}>
                      <span>{r.n} {r.gift ? <span className="tag gift">مجاني</span> : <span className="tag paid">{r.paid}</span>}</span>
                      <span className="mono">{r.ov}</span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          <div className="battlebox">
            <h3><Swords size={18} color="#D4A017" /> محاكاة المعركة النهائية</h3>
            {battle.duels.map((d, i) => (
              <div className="duel" key={i}>
                <span>{d.ca.n}</span>
                <span className="vs">VS</span>
                <span>{d.cb.n}</span>
                <span>الفائز: <b>{d.winnerIsA ? d.ca.n : d.cb.n}</b> (تفوق في {d.statLabel})</span>
              </div>
            ))}
            <div className="narrative">
              انفجرت المعركة على أرض محايدة بين فريق {players[0].name} وفريق {players[1].name}، وكل شخصية دخلت المواجهة ومعاها كل مميزاتها وعيوبها اللي اتحددت وقت المزاد.
              {" "}من أول مبارزة، ظهر الفارق واضح: {battle.duels.filter(d=>d.winnerIsA===battle.teamAWins).length} من أصل 5 مبارزات حسمها فريق {battle.teamAWins ? players[0].name : players[1].name}
              {" "}بفضل نجم الفريق <b>{battle.mvp.n}</b>، اللي استغل {battle.mvp.str.toLowerCase()} عشان يقلب موازين القوى.
              {" "}في المقابل، فريق {battle.teamAWins ? players[1].name : players[0].name} كانت نقطة ضعفه الحقيقية في <b>{battle.weakLink.n}</b>، اللي عانت من أن {battle.weakLink.weak.toLowerCase()}، وده اللي فتح الباب لخسارة أكتر من مبارزة حاسمة.
              {" "}في النهاية، حسمت التفاصيل الصغيرة — سرعة رد الفعل، وعمق الخطة، ومدى تحمل الضربات — المعركة لصالح فريق <b>{battle.teamAWins ? players[0].name : players[1].name}</b>.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
