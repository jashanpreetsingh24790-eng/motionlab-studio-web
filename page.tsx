"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [negative, setNegative] = useState("blurry, distorted, low quality, watermark");
  const [duration, setDuration] = useState("30");
  const [ratio, setRatio] = useState("16:9");
  const [style, setStyle] = useState("Cinematic");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("Your generated video will appear here.");
  const [video, setVideo] = useState("");

  async function generate() {
    if (!prompt.trim()) return;
    setBusy(true); setVideo("");
    setMessage("Checking the configured video-generation provider…");
    try {
      const res = await fetch("/api/generate", {
        method: "POST", headers: {"Content-Type": "application/json"},
        body: JSON.stringify({prompt, negativePrompt: negative, durationSeconds: Number(duration), ratio, style})
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation is not configured yet.");
      setVideo(data.videoUrl);
      setMessage("Video generated.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Generation failed.");
    } finally { setBusy(false); }
  }

  return <main className="shell">
    <header className="topbar">
      <a className="logo" href="#"><span className="logo-icon">M</span> MOTIONLAB</a>
      <span className="beta">PROMPT TO VIDEO <i /></span>
    </header>

    <section className="hero">
      <div className="eyebrow"><span /> AI VIDEO STUDIO · BETA</div>
      <h1>Ideas into <em>motion.</em></h1>
      <p>Describe a scene. Create a video from your imagination.</p>
    </section>

    <section className="workspace">
      <section className="panel editor">
        <div className="panel-title"><div><small>01</small><h2>Describe your video</h2></div><span>PROMPT</span></div>
        <label htmlFor="prompt">What should happen in your video?</label>
        <textarea id="prompt" value={prompt} maxLength={1200} onChange={e=>setPrompt(e.target.value)}
          placeholder="A tiny astronaut walks through glowing flowers on an alien planet. The camera slowly pushes in, gentle wind moves the flowers, dreamy twilight lighting…" />
        <div className="hint"><span>Include movement, camera angle and lighting.</span><span>{prompt.length}/1200</span></div>

        <div className="two">
          <div className="field"><label htmlFor="style">VISUAL STYLE</label>
            <select id="style" value={style} onChange={e=>setStyle(e.target.value)}>
              <option>Cinematic</option><option>Anime</option><option>Realistic</option><option>3D Animation</option><option>Fantasy</option><option>Documentary</option>
            </select>
          </div>
          <div className="field"><label htmlFor="duration">DURATION</label>
            <select id="duration" value={duration} onChange={e=>setDuration(e.target.value)}>
              <option value="30">30 Seconds</option>
              <option value="60">60 Seconds (1 Minute)</option>
              <option value="90">90 Seconds (1 Minute 30 Seconds)</option>
              <option value="120">120 Seconds (2 Minutes)</option>
            </select>
          </div>
        </div>

        <div className="field ratio"><label>ASPECT RATIO</label><div className="ratio-row">
          {["16:9","9:16","1:1"].map(r=><button type="button" key={r} onClick={()=>setRatio(r)} className={ratio===r?"ratio-choice selected":"ratio-choice"}>
            <span className={r==="16:9"?"shape wide":r==="9:16"?"shape tall":"shape square"} />{r==="16:9"?"Landscape":r==="9:16"?"Portrait":"Square"}<small>{r}</small>
          </button>)}
        </div></div>

        <details className="advanced"><summary>Advanced settings <span>＋</span></summary>
          <label htmlFor="negative">Negative prompt</label>
          <input id="negative" value={negative} onChange={e=>setNegative(e.target.value)} />
        </details>

        <button className="generate" disabled={busy || !prompt.trim()} onClick={generate}>
          {busy ? "GENERATING…" : "✦  GENERATE VIDEO  →"}
        </button>
        <p className="fine">No subscription tiers in this prototype. Actual generation depends on a connected provider’s free capacity and limits.</p>
      </section>

      <section className="panel preview">
        <div className="panel-title"><div><small>02</small><h2>Preview</h2></div><span>OUTPUT</span></div>
        <div className="screen">
          {video ? <video src={video} controls playsInline /> : <div className="empty"><div className="play">▶</div><strong>Video preview</strong><p>{message}</p></div>}
        </div>
        <div className="preview-bottom"><span>{message}</span>{video && <a href={video} download="motionlab-video.mp4">Download video ↓</a>}</div>
        <div className="tip"><span>✧</span><p><b>Prompt tip</b><br/>Describe one clear action, then add camera movement and atmosphere for a more focused result.</p></div>
      </section>
    </section>
    <footer> MOTIONLAB <span>Independent AI video studio prototype</span></footer>
  </main>;
}