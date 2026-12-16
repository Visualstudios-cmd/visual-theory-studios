import type { CSSProperties, ReactNode } from "react";
import type { SceneName } from "@/lib/gl/scenes";
import { SceneCanvas } from "./SceneCanvas";

/**
 * Interface designs shown inside the case studies. They are real markup on a
 * 1600 x 1000 artboard that scales with its container: u(160) is a tenth of the width.
 */
const u = (v: number) => `${v / 16}cqw`;
const box = (x: number, y: number, w: number, h: number): CSSProperties => ({ position: "absolute", left: u(x), top: u(y), width: u(w), height: u(h) });
const text = (size: number, weight = 450, extra: CSSProperties = {}): CSSProperties => ({ fontSize: u(size), fontWeight: weight, lineHeight: 1.25, ...extra });
const View = ({ scene, view, style }: { scene: SceneName; view: number; style: CSSProperties }) => (
  <div style={{ ...style, overflow: "hidden" }}><SceneCanvas scene={scene} view={view} alt="" /></div>
);
const Row = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => <div style={{ display: "flex", justifyContent: "space-between", ...style }}>{children}</div>;

const screens = {
  stillwater: () => (
    <div style={{ ...box(0, 0, 1600, 1000), background: "#cdbfae", color: "#2b211b" }}>
      <div style={{ ...box(90, 90, 1180, 910), background: "#efe6da" }}>
        <Row style={{ ...text(17, 520), padding: `${u(30)} ${u(40)}` }}><span>Stillwater</span><Row style={{ gap: u(34) }}><span>The house</span><span>Sessions</span><span>Getting here</span><span>Book</span></Row></Row>
        <View scene="stillwater" view={0} style={box(0, 82, 1180, 540)} />
        <div style={{ ...box(40, 664, 600, 200), ...text(56, 420, { lineHeight: 1, letterSpacing: "-.03em" }) }}>Ninety minutes with nothing to do</div>
        <div style={{ ...box(720, 668, 310, 200), ...text(19, 420, { lineHeight: 1.5 }) }}>Warm pool, cold pool, quiet room. Twelve guests at a time, from first light until late.</div>
      </div>
      <div style={{ ...box(1170, 210, 340, 720), background: "#2b211b", color: "#efe6da", borderRadius: u(34), overflow: "hidden", boxShadow: `0 ${u(40)} ${u(80)} #2b211b55` }}>
        <View scene="stillwater" view={1} style={box(0, 0, 340, 300)} />
        <div style={box(26, 330, 288, 380)}>
          <div style={text(31, 450, { letterSpacing: "-.03em" })}>Choose a session</div>
          {[["Morning", "7:00"], ["Midday", "12:30"], ["Dusk", "17:30"]].map(([a, b], i) => <Row key={a} style={{ ...text(18, i === 2 ? 620 : 430), padding: `${u(16)} 0`, borderBottom: "1px solid #efe6da33", color: i === 2 ? "#ffbf86" : undefined }}><span>{a}</span><span>{b}</span></Row>)}
          <div style={{ ...text(17, 600), marginTop: u(28), padding: u(17), background: "#efe6da", color: "#2b211b", textAlign: "center" }}>Book dusk for two</div>
        </div>
      </div>
    </div>
  ),
  "low-tide": () => {
    const c: CSSProperties = { background: "#12393ce6", borderRadius: u(16) };
    return (
      <div style={{ ...box(0, 0, 1600, 1000), color: "#fff9ea" }}>
        <View scene="low-tide" view={1} style={box(0, 0, 1600, 1000)} />
        <div style={{ ...box(48, 48, 92, 904), ...c, ...text(19, 700), textAlign: "center", paddingTop: u(16) }}>
          Tide
          <div style={{ ...box(33, 60, 26, 780), borderRadius: u(13), background: "#fff9ea2e", overflow: "hidden" }}><div style={{ position: "absolute", inset: "62% 0 0", background: "#3fd0cf" }} /><div style={{ position: "absolute", top: "30%", width: "100%", height: u(4), background: "#f29b4b" }} /></div>
          <span style={{ position: "absolute", bottom: u(16), left: 0, right: 0 }}>Low</span>
        </div>
        <div style={{ ...c, position: "absolute", right: u(48), top: u(48), padding: `${u(20)} ${u(26)}`, ...text(23, 650) }}>Find the bell under the wreck<div style={text(18, 450)}>The sea is still going out</div></div>
        {["#f0684f", "#f6f1e6", "#f2b24b", "", ""].map((f, i) => (
          <div key={i} style={{ ...box(537 + i * 108, 858, 94, 94), ...c, display: "grid", placeItems: "center", outline: i ? undefined : `${u(4)} solid #fff9ea` }}>
            {f && <div style={{ width: u(42), height: u(42), background: f, borderRadius: u([8, 21, 4][i]), transform: `rotate(${[12, 0, 45][i]}deg)` }} />}
          </div>
        ))}
      </div>
    );
  },
  offcut: () => (
    <div style={{ ...box(0, 0, 1600, 1000), background: "#d8c7b1", color: "#33251a" }}>
      <View scene="offcut" view={1} style={box(0, 0, 980, 1000)} />
      <div style={{ ...box(40, 34, 200, 40), ...text(28, 750, { fontStretch: "118%", letterSpacing: "-.03em" }) }}>Offcut</div>
      <Row style={{ ...box(1030, 38, 520, 30), ...text(18, 560) }}><span>Seating</span><span>Tables</span><span>Archive</span><span>Bag 1</span></Row>
      <div style={box(1030, 190, 520, 780)}>
        <div style={text(78, 600, { lineHeight: 0.95, fontStretch: "112%", letterSpacing: "-.045em" })}>Chair<br />no. 14</div>
        <div style={{ ...text(19), marginTop: u(44) }}>
          {[["Width", "690 mm"], ["Depth", "720 mm"], ["Seat height", "410 mm"], ["Wood", "White oak"], ["From", "A stair maker’s bench ends"]].map(([a, b]) => <Row key={a} style={{ borderTop: "1px solid #33251a44", padding: `${u(15)} 0` }}><span>{a}</span><span style={{ fontWeight: 620 }}>{b}</span></Row>)}
        </div>
        <Row style={{ marginTop: u(30), alignItems: "center" }}><span style={text(34, 600)}>$480</span><span style={{ ...text(19, 600), background: "#2148c4", color: "#fff", padding: `${u(20)} ${u(40)}` }}>Add to bag</span></Row>
        <div style={{ ...text(17), marginTop: u(22) }}>One of one. When it sells, it moves to the archive.</div>
      </div>
    </div>
  ),
  switchyard: () => (
    <div style={{ ...box(0, 0, 1600, 1000), background: "#191c33", color: "#f4efe2" }}>
      <View scene="switchyard" view={2} style={box(0, 0, 1600, 830)} />
      <div style={{ ...box(60, 44, 300, 50), ...text(42, 650, { fontStretch: "115%", letterSpacing: "-.03em" }) }}>4:12 am</div>
      <div style={{ position: "absolute", right: u(60), top: u(48), background: "#191c33", padding: `${u(12)} ${u(20)}`, borderRadius: u(8), ...text(21, 600) }}>Yard 7</div>
      <div style={{ ...box(60, 884, 240, 70), ...text(24, 600) }}>Next out<div style={text(18, 430)}>Track 3, westbound</div></div>
      {["#2c57e6", "#ece6d8", "#2f8f7d", "#e0532f", "#f0b23a"].map((f, i) => <div key={f} style={{ ...box(340 + i * 176, 882, 150, 66), borderRadius: u(8), background: f, opacity: i < 2 ? 1 : 0.55, outline: i ? undefined : `${u(3)} solid #f4efe2`, outlineOffset: u(6) }} />)}
      <div style={{ ...box(1420, 882, 120, 66), display: "grid", placeItems: "center", borderRadius: u(8), boxShadow: "inset 0 0 0 2px #f4efe2", ...text(19, 600) }}>Undo</div>
    </div>
  ),
};
export type ScreenName = keyof typeof screens;

export function Screen({ name, alt }: { name: ScreenName; alt: string }) {
  const Body = screens[name];
  return (
    <div role="img" aria-label={alt} className="absolute inset-0 overflow-hidden [container-type:inline-size]">
      <div aria-hidden="true" className="contents select-none"><Body /></div>
    </div>
  );
}
