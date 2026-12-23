# EdgeX Interview Notes — Unit 1 (Frontend shell + Overview)

Teach mode: har unit ke decisions + call flow + interview Q&A yahan.
Goal: Rishabh har line defend kar sake.

## Call flow (page load pe kya hota hai)

1. Browser `index.html` load karta hai → `main.tsx` React app mount karta hai.
2. React Router URL dekhta hai: `/` = Overview, Layout (sidebar+topbar) ke andar.
3. Overview `useEffect` me teen service calls parallel bhejta hai:
   `getOverview()`, `getNodes()`, `getTraffic()` (Promise.all).
4. Service layer (`src/services/api.ts`) abhi mock data return karta hai
   250ms delay ke saath — taaki loading state real ho, fake na lage.
5. Data state me aate hi KPI cards, map pins, chart, node list render.
6. Backend aane par sirf service functions ke andar `fetch("/api/v1/...")`
   lagega. UI code ek line nahi badlega. Yahi service layer ka fayda hai.

## Decisions (kyu, alternative kya tha)

- **Design A+B:** Graphite Ops base (dense, shaant, data pehle) + map
  signature sirf Overview pe. CDN ka core concept geography hai, isliye
  pehli screen map se kahani shuru karti hai; baaki screens kaam ki hain,
  decoration ki nahi.
- **Accent = status language:** emerald sirf healthy/HIT, amber degraded,
  red down, orange sirf map traffic pins. Rang sajawat nahi, information hai.
- **Mono tabular numbers:** live metrics update hote hain; proportional font
  me digits hilte hain (layout shift), mono me nahi.
- **SVG map, Leaflet nahi (abhi):** 3 fixed regions ke liye tile server +
  pan/zoom library extra weight hai. SVG offline chalta hai, zero dependency.
  Jab nodes dynamic aur zyada honge, Leaflet tab earn karega.
- **Recharts, ECharts nahi:** EvilCharts ka ECharts provider upstream gated
  hai (`available: false`); Recharts safe, SVG-based, React-native hai.
- **Mock data alag file, UI se door:** UI sirf service se data leta hai.
  Mock import UI me hota to backend integration pe har page chhedna padta.
- **Placeholder pages honest:** jo screen bani nahi, wo ek line me plan
  batati hai. Fake data se bhari screen interview me jhooth pakda jata hai.
- **Tailwind v4 tokens:** saare colors CSS variables (`--bg`, `--panel`…)
  ek jagah. Theme badalna = token badalna, har component nahi.

## Interview Q&A (Unit 1 se)

**Q: Dashboard aur CDN engine alag kyu?**
A: Dashboard management plane hai — nodes, traffic, cache config dekhta hai.
Content delivery data plane hai — edge server file deta hai. Dashboard down
ho jaye to bhi cached content serve hota rahe, isliye alag.

**Q: Mock data ke saath frontend pehle kyu banaya?**
A: API contracts pehle fix karne se backend aur frontend parallel ban sakte
hain. Service layer contract ko code me lock kar deta hai.

**Q: Cache HIT ratio 94.2% — real hai?**
A: Nahi, abhi mock hai, screen pe labelled hai. Real number edge engine
banne ke baad benchmark se aayega, same hardware/payload/trace pe measured.

**Q: State management library (Zustand) kyu nahi lagayi abhi?**
A: Unit 1 me state sirf ek page ka hai, useState kaafi hai. Library tab
jab state pages ke beech share ho. Pehle din se sab lagana extra code hai.

**Q: TanStack Query planned tha, useEffect kyu?**
A: Sahi pakda — data fetching ke liye TanStack Query better hai (cache,
retry, refetch). Unit 1 me ek hi load hai isliye simple rakha; jaise hi
polling/live metrics aayenge, service layer ke upar TanStack Query lagega,
service functions wahi rahenge.

## Sources / skills used (Unit 1)

- Skills: ponytail (minimum code), hallmark (tokens, floor rules),
  charles-unslop (no glow/gradient tells), design-taste-frontend,
  modern-web-guidance, transitions-dev (pop-in/pin pulse patterns),
  evilcharts (Recharts provider choice), boardui (dashboard shell pattern),
  kokonutui (metric card pattern reference).
- Components: shadcn/ui conventions (sidebar/card tokens), BoardUI shell
  pattern, EvilCharts Recharts area-chart pattern, Lucide icons.
  Liquid Glass: selective use planned for search overlay — Unit 1 me nahi
  lagaya, kyunki infra console me glass data readability kharab karta hai;
  search overlay unit me aayega.
