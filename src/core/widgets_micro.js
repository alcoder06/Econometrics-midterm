/* Interactive diagrams for the microeconomics pack. Mounted from [data-w] blocks like the other widgets.
   They write plain numbers (no $ signs) so nothing is mistaken for a maths delimiter. */
const mfmt = (v, d = 2) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString("en-US", { maximumFractionDigits: d });
const mpoly = (pts, X, Y, style) => `<polygon points="${pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" ")}" style="${style}"/>`;
const marea = pts => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const mline = (x1, y1, x2, y2, X, Y, style) => `<line x1="${X(x1).toFixed(1)}" y1="${Y(y1).toFixed(1)}" x2="${X(x2).toFixed(1)}" y2="${Y(y2).toFixed(1)}" style="${style}"/>`;
const mtext = (x, y, t, X, Y, extra = "") => `<text x="${X(x).toFixed(1)}" y="${Y(y).toFixed(1)}" style="fill:var(--ink);font-size:12px;font-weight:600" ${extra}>${t}</text>`;
const MF = { cs: "fill:var(--c-s1);fill-opacity:.25", ps: "fill:var(--c-s5);fill-opacity:.28", dwl: "fill:var(--bad);fill-opacity:.28", profit: "fill:var(--c-s5);fill-opacity:.3", loss: "fill:var(--bad);fill-opacity:.25", tax: "fill:var(--sun);fill-opacity:.35" };
const key = (sw, t) => `<span><b style="display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:-1px;background:${sw}"></b> ${t}</span>`;
const clip = (id, X, Y, x0, x1, y0, y1) => `<clipPath id="${id}"><rect x="${X(x0)}" y="${Y(y1)}" width="${X(x1) - X(x0)}" height="${Y(y0) - Y(y1)}"/></clipPath>`;

/* ---- S1: risk attitudes on a utility curve ---- */
WIDGETS.riskutil = (b) => {
  let att = "averse", p = 0.5; const W1 = 10, W2 = 90;
  const U = { averse: w => Math.sqrt(w / 100), neutral: w => w / 100, loving: w => (w / 100) ** 2 };
  const Ui = { averse: u => 100 * u * u, neutral: u => 100 * u, loving: u => 100 * Math.sqrt(u) };
  const draw = () => {
    const W = 500, H = 300, X = sc(0, 100, 46, W - 16), Y = sc(0, 1, H - 36, 30), u = U[att];
    let s = axes(0, 100, 0, 1, X, Y, [0, 20, 40, 60, 80, 100], [0, 0.5, 1], "Wealth (thousands)", "Utility");
    let path = ""; for (let w = 0; w <= 100; w += 2) path += `${w ? "L" : "M"}${X(w).toFixed(1)},${Y(u(w)).toFixed(1)} `;
    s += `<path d="${path}" style="fill:none;stroke:var(--c-s2);stroke-width:3"/>`;
    const ev = p * W2 + (1 - p) * W1, eu = p * u(W2) + (1 - p) * u(W1), ce = Ui[att](eu), rp = ev - ce;
    s += mline(W1, u(W1), W2, u(W2), X, Y, "stroke:var(--muted);stroke-dasharray:5 4;stroke-width:1.5");
    s += mline(ev, 0, ev, Math.max(eu, u(ev)), X, Y, "stroke:var(--accent);stroke-dasharray:3 3;stroke-width:1.5");
    if (Math.abs(rp) > 0.05) s += mline(ce, eu, ev, eu, X, Y, "stroke:var(--sun);stroke-width:3");
    s += mline(ce, 0, ce, eu, X, Y, "stroke:var(--sun);stroke-dasharray:3 3;stroke-width:1.5");
    [[W1, u(W1)], [W2, u(W2)]].forEach(([w, v]) => { s += `<circle cx="${X(w)}" cy="${Y(v)}" r="5" style="fill:var(--c-s2)"/>`; });
    s += `<circle cx="${X(ev)}" cy="${Y(u(ev))}" r="6" style="fill:var(--accent);stroke:var(--surface);stroke-width:2"><title>Utility of getting the expected value for sure</title></circle>`;
    s += `<circle cx="${X(ev)}" cy="${Y(eu)}" r="6" style="fill:var(--sun);stroke:var(--surface);stroke-width:2"><title>Expected utility of the gamble</title></circle>`;
    s += `<text class="axl" x="${X(ev)}" y="${Y(0) - 6}" text-anchor="middle" style="font-weight:700">EV</text>`;
    if (Math.abs(rp) > 2) s += `<text class="axl" x="${X(ce)}" y="${Y(0) - 6}" text-anchor="middle" style="font-weight:700">CE</text>`;
    const verdict = att === "averse" ? `Risk-averse: the gamble is worth only ${mfmt(ce, 1)} for sure, less than its expected value ${mfmt(ev, 1)}. The <b>risk premium</b> is ${mfmt(rp, 1)}: what this person would give up to avoid the risk. That's why they turn down even fair (or slightly better than fair) gambles.`
      : att === "neutral" ? `Risk-neutral: the straight line means each extra unit of wealth is worth the same, so only the expected value matters. The certainty equivalent equals the expected value (${mfmt(ev, 1)}) and the risk premium is 0.`
        : `Risk-loving: the curve gets steeper, so marginal utility rises with wealth. The gamble is worth ${mfmt(ce, 1)} for sure, more than its expected value ${mfmt(ev, 1)}: this person would pay extra to keep the risk (risk premium ${mfmt(rp, 1)}).`;
    b.innerHTML = `${chipsHTML("ra", [["averse", "Risk-averse (concave)"], ["neutral", "Risk-neutral (linear)"], ["loving", "Risk-loving (convex)"]], att)}
      ${svg(W, H, s, "Utility of wealth and a 10 or 90 gamble")}
      <div class="ctrl"><label class="rng">Chance of the good outcome (90) = <output>${Math.round(p * 100)}%</output><input id="w-ru-p" type="range" min="0.1" max="0.9" step="0.05" value="${p}"></label></div>
      <div class="readout">${key("var(--accent)", "utility of the expected value, for sure")}${key("var(--sun)", "expected utility of the gamble")}</div>
      <p class="small">${verdict}</p>`;
    b.querySelectorAll("[data-ra]").forEach(e => e.onclick = () => { att = e.dataset.ra; draw(); });
    b.querySelector("#w-ru-p").oninput = e => { p = +e.target.value; draw(); };
  };
  draw();
};

/* ---- S2: price ceilings and floors with surplus areas ---- */
WIDGETS.pricecontrol = (b) => {
  let mode = "ceiling", dem = "elastic", price = 3.5;
  const DEM = { elastic: { a: 8, b: 0.5 }, inelastic: { a: 14, b: 2 } }, S0 = 2, Qe = 4, Pe = 6;
  const draw = () => {
    const d = DEM[dem], Dp = q => d.a - d.b * q, Sp = q => S0 + q;
    if (mode === "ceiling") price = Math.min(Math.max(price, 2.5), 6); else if (mode === "floor") price = Math.min(Math.max(price, 6), d.a - 0.5);
    const binding = (mode === "ceiling" && price < Pe) || (mode === "floor" && price > Pe);
    let Qt, cs, ps, dwl = null, gap = 0;
    if (!binding || mode === "none") { Qt = Qe; cs = [[0, d.a], [Qe, Pe], [0, Pe]]; ps = [[0, Pe], [Qe, Pe], [0, S0]]; }
    else if (mode === "ceiling") { Qt = price - S0; const Dt = Dp(Qt); cs = [[0, d.a], [Qt, Dt], [Qt, price], [0, price]]; ps = [[0, price], [Qt, price], [0, S0]]; dwl = [[Qt, Dt], [Qe, Pe], [Qt, price]]; gap = (d.a - price) / d.b - Qt; }
    else { Qt = (d.a - price) / d.b; const St = Sp(Qt); cs = [[0, d.a], [Qt, price], [0, price]]; ps = [[0, price], [Qt, price], [Qt, St], [0, S0]]; dwl = [[Qt, price], [Qe, Pe], [Qt, St]]; gap = (price - S0) - Qt; }
    const cs0 = 0.5 * Qe * (d.a - Pe), ps0 = 0.5 * Qe * (Pe - S0), CS = marea(cs), PS = marea(ps), DW = dwl ? marea(dwl) : 0;
    const W = 500, H = 320, X = sc(0, 9, 40, W - 16), Y = sc(0, 14, H - 36, 30);
    let s = clip("w-pc-clip", X, Y, 0, 9, 0, 14) + axes(0, 9, 0, 14, X, Y, [0, 2, 4, 6, 8], [0, 2, 4, 6, 8, 10, 12, 14], "Quantity", "Price");
    s += `<g clip-path="url(#w-pc-clip)">` + mpoly(cs, X, Y, MF.cs) + mpoly(ps, X, Y, MF.ps) + (dwl ? mpoly(dwl, X, Y, MF.dwl) : "");
    s += mline(0, d.a, d.a / d.b, 0, X, Y, "stroke:var(--c-s1);stroke-width:2.5") + mline(0, S0, 12, S0 + 12, X, Y, "stroke:var(--c-s5);stroke-width:2.5");
    if (mode !== "none") s += mline(0, price, 9, price, X, Y, `stroke:var(--ink);stroke-width:2;stroke-dasharray:${binding ? "0" : "6 4"}`);
    s += `</g>` + mtext(8.3, Sp(8.3) - 0.4 > 13.5 ? 13.2 : Sp(7.6), "S", X, Y) + mtext(Math.min(8.5, (d.a - 1) / d.b), Math.max(0.6, Dp(Math.min(8.5, (d.a - 1) / d.b)) + 0.4), "D", X, Y);
    if (mode !== "none") s += mtext(0.15, price + 0.35, mode === "ceiling" ? "ceiling" : "floor", X, Y, 'style="fill:var(--ink);font-size:11px"');
    const dCS = CS - cs0, dPS = PS - ps0;
    b.innerHTML = `<div class="row">${chipsHTML("pm", [["ceiling", "Price ceiling"], ["floor", "Price floor"], ["none", "No control"]], mode)}${chipsHTML("pd", [["elastic", "Elastic demand"], ["inelastic", "Inelastic demand"]], dem)}</div>
      ${svg(W, H, s, "Price control on a supply and demand diagram")}
      ${mode !== "none" ? `<div class="ctrl"><label class="rng">${mode === "ceiling" ? "Ceiling" : "Floor"} price = <output>${mfmt(price, 1)}</output><input id="w-pc-p" type="range" min="${mode === "ceiling" ? 2.5 : 6}" max="${mode === "ceiling" ? 6 : d.a - 0.5}" step="0.1" value="${price}"></label></div>` : ""}
      <div class="readout">${key("var(--c-s1)", "consumer surplus")}${key("var(--c-s5)", "producer surplus")}${key("var(--bad)", "deadweight loss")}</div>
      <div class="readout"><span>Quantity traded <b>${mfmt(Qt)}</b>${gap > 0.01 ? ` (${mode === "ceiling" ? "shortage" : "excess supply"} ${mfmt(gap)})` : ""}</span><span>CS <b>${mfmt(CS)}</b> (${dCS >= 0 ? "+" : ""}${mfmt(dCS)})</span><span>PS <b>${mfmt(PS)}</b> (${dPS >= 0 ? "+" : ""}${mfmt(dPS)})</span><span>DWL <b>${mfmt(DW)}</b></span></div>
      <p class="small">${!binding || mode === "none" ? "At the free-market equilibrium (Q = 4, P = 6) total surplus is as large as it can be: no deadweight loss." : mode === "ceiling" ? `The ceiling cuts the quantity <b>supplied</b> to ${mfmt(Qt)}, so units worth more to buyers than they cost to make are never traded: that's the red deadweight loss. Consumers who still buy gain the price cut, but buyers squeezed out lose. ${dCS < 0 ? "<b>Here consumers lose overall, because demand is inelastic</b>: the lost units were worth a lot to them." : "Here consumers still gain overall, because demand is elastic."}` : "The floor cuts the quantity <b>demanded</b>, so fewer units are traded. Producers who still sell earn more per unit, but the lost trades are deadweight loss."}</p>`;
    b.querySelectorAll("[data-pm]").forEach(e => e.onclick = () => { mode = e.dataset.pm; price = mode === "ceiling" ? 3.5 : 7.2; draw(); });
    b.querySelectorAll("[data-pd]").forEach(e => e.onclick = () => { dem = e.dataset.pd; draw(); });
    const sl = b.querySelector("#w-pc-p"); if (sl) sl.oninput = e => { price = +e.target.value; draw(); };
  };
  draw();
};

/* ---- S2: who pays a tax depends on elasticity ---- */
WIDGETS.taxincidence = (b) => {
  let v = 50, t = 2;
  const draw = () => {
    const bs = 0.1 * Math.pow(60, v / 100), a = 6 + 4 * bs, Qt = 4 - t / (1 + bs), Pb = 6 + bs * t / (1 + bs), Ps = Pb - t, cons = (Pb - 6) / t;
    const W = 500, H = 300, X = sc(0, 9, 40, W - 16), Y = sc(0, 12, H - 36, 30);
    let s = clip("w-ti-clip", X, Y, 0, 9, 0, 12) + axes(0, 9, 0, 12, X, Y, [0, 2, 4, 6, 8], [0, 2, 4, 6, 8, 10, 12], "Quantity", "Price");
    s += `<g clip-path="url(#w-ti-clip)">`;
    s += mpoly([[0, Pb], [Qt, Pb], [Qt, 6], [0, 6]], X, Y, MF.cs) + mpoly([[0, 6], [Qt, 6], [Qt, Ps], [0, Ps]], X, Y, MF.ps) + mpoly([[Qt, Pb], [4, 6], [Qt, Ps]], X, Y, MF.dwl);
    s += mline(0, a, a / bs, 0, X, Y, "stroke:var(--c-s1);stroke-width:2.5") + mline(0, 2, 10, 12, X, Y, "stroke:var(--c-s5);stroke-width:2.5") + mline(0, 2 + t, 10, 12 + t, X, Y, "stroke:var(--c-s5);stroke-width:2;stroke-dasharray:6 4");
    s += mline(0, 6, 9, 6, X, Y, "stroke:var(--muted);stroke-dasharray:3 3") + `</g>`;
    s += mtext(0.15, Pb + 0.3, "buyers pay", X, Y, 'style="fill:var(--ink);font-size:11px"') + mtext(0.15, Ps - 0.55, "sellers keep", X, Y, 'style="fill:var(--ink);font-size:11px"');
    const elas = v < 25 ? "very elastic" : v < 45 ? "fairly elastic" : v < 60 ? "middling" : v < 80 ? "fairly inelastic" : "very inelastic";
    b.innerHTML = `${svg(W, H, s, "Tax incidence")}
      <div class="ctrl"><label class="rng">Demand: <output>${elas}</output><input id="w-ti-e" type="range" min="0" max="100" step="1" value="${v}"></label><label class="rng">Tax per unit = <output>${t}</output><input id="w-ti-t" type="range" min="0.5" max="3" step="0.5" value="${t}"></label></div>
      <div class="readout">${key("var(--c-s1)", `consumers' share ${Math.round(cons * 100)}%`)}${key("var(--c-s5)", `producers' share ${Math.round((1 - cons) * 100)}%`)}${key("var(--bad)", "deadweight loss")}</div>
      <p class="small">Slide demand towards <b>inelastic</b>: buyers can't easily walk away, so the price they pay rises by almost the whole tax and they bear most of it. With <b>elastic</b> demand, buyers switch away, so sellers have to absorb the tax. Perfectly inelastic demand puts the whole tax on consumers; perfectly elastic puts it all on producers.</p>`;
    b.querySelector("#w-ti-e").oninput = e => { v = +e.target.value; draw(); };
    b.querySelector("#w-ti-t").oninput = e => { t = +e.target.value; draw(); };
  };
  draw();
};

/* ---- S3: single price vs perfect vs block pricing ---- */
WIDGETS.pricediscrim = (b) => {
  let mode = "single";
  const D = q => 12 - q, MC = 2;
  const draw = () => {
    const W = 500, H = 300, X = sc(0, 12, 40, W - 16), Y = sc(0, 12, H - 36, 30);
    let s = axes(0, 12, 0, 12, X, Y, [0, 2, 4, 6, 8, 10, 12], [0, 2, 4, 6, 8, 10, 12], "Quantity", "Price");
    let cs = [], pr = [], dwl = [];
    if (mode === "single") { cs = [[[0, 12], [5, 7], [0, 7]]]; pr = [[[0, 7], [5, 7], [5, 2], [0, 2]]]; dwl = [[[5, 7], [10, 2], [5, 2]]]; }
    else if (mode === "perfect") { pr = [[[0, 12], [10, 2], [0, 2]]]; }
    else { const B = [[0, 3, 9], [3, 6, 6], [6, 8, 4]]; B.forEach(([q0, q1, p]) => { pr.push([[q0, p], [q1, p], [q1, MC], [q0, MC]]); cs.push([[q0, D(q0)], [q1, D(q1)], [q0, p]]); }); dwl = [[[8, 4], [10, 2], [8, 2]]]; }
    pr.forEach(p => { s += mpoly(p, X, Y, MF.profit); }); cs.forEach(p => { s += mpoly(p, X, Y, MF.cs); }); dwl.forEach(p => { s += mpoly(p, X, Y, MF.dwl); });
    s += mline(0, 12, 12, 0, X, Y, "stroke:var(--c-s1);stroke-width:2.5") + mline(0, MC, 12, MC, X, Y, "stroke:var(--c-s4);stroke-width:2.5");
    if (mode !== "perfect") s += mline(0, 12, 6, 0, X, Y, "stroke:var(--c-s2);stroke-width:2;stroke-dasharray:6 4") + mtext(5.2, 1.0, "MR", X, Y);
    s += mtext(10.6, 2.5, "MC", X, Y) + mtext(10.4, 0.8, mode === "perfect" ? "D = MR" : "D", X, Y);
    if (mode === "single") s += mtext(0.2, 7.3, "P* = 7", X, Y, 'style="fill:var(--ink);font-size:11px"');
    const P = pr.reduce((t, p) => t + marea(p), 0), C = cs.reduce((t, p) => t + marea(p), 0), L = dwl.reduce((t, p) => t + marea(p), 0);
    const msg = { single: "One price for everyone: the firm sets MR = MC (Q = 5, P = 7). Buyers who value the good above 7 keep consumer surplus, and buyers willing to pay between 2 and 7 aren't served at all: that's the deadweight loss.", perfect: "First-degree (perfect) price discrimination: each buyer pays exactly their reservation price. Every extra sale adds its full price to revenue, so the <b>demand curve becomes the MR curve</b>, output rises to where D = MC, consumer surplus is <b>zero</b>, and the firm captures all the surplus.", block: "Second-degree price discrimination: different prices for different <b>quantities</b> (blocks). It captures part of the consumer surplus without knowing each buyer's reservation price." }[mode];
    b.innerHTML = `${chipsHTML("dm", [["single", "Single price"], ["perfect", "Perfect (1st-degree)"], ["block", "Block pricing (2nd-degree)"]], mode)}${svg(W, H, s, "Price discrimination")}
      <div class="readout">${key("var(--c-s5)", `profit ${mfmt(P)}`)}${key("var(--c-s1)", `consumer surplus ${mfmt(C)}`)}${key("var(--bad)", `deadweight loss ${mfmt(L)}`)}</div><p class="small">${msg}</p>`;
    b.querySelectorAll("[data-dm]").forEach(e => e.onclick = () => { mode = e.dataset.dm; draw(); });
  };
  draw();
};

/* ---- S3: third-degree pricing rule ---- */
WIDGETS.inverseelastic = (b) => {
  b.innerHTML = `<div class="ctrl"><label class="rng">Group 1 price<input id="w-ie-p1" type="number" step="0.5" value="2"></label><label class="rng">Group 1 elasticity<input id="w-ie-e1" type="number" step="0.1" value="-2"></label><label class="rng">Group 2 price<input id="w-ie-p2" type="number" step="0.5" value="3"></label></div><div class="ieout stepper" style="--c:var(--c-s3)"></div>`;
  const upd = () => {
    const p1 = +b.querySelector("#w-ie-p1").value, e1 = +b.querySelector("#w-ie-e1").value, p2 = +b.querySelector("#w-ie-p2").value, out = b.querySelector(".ieout");
    if (!(e1 < -1)) { out.innerHTML = `<div class="st"><span class="k">!</span><div>A profit-maximising firm only prices where demand is <b>elastic</b> (elasticity below −1). With |E| ≤ 1, marginal revenue would be zero or negative.</div></div>`; return; }
    const mr = p1 * (1 + 1 / e1), e2 = p2 / (mr - p2);
    out.innerHTML = `<div class="st"><span class="k">1</span><div>Profit is highest when the last unit sold to <b>each</b> group earns the same: MR₁ = MR₂ = MC.</div></div>
      <div class="st"><span class="k">2</span><div>MR = P(1 + 1/E), so MR₁ = ${mfmt(p1)} × (1 + 1/${mfmt(e1)}) = <b>${mfmt(mr)}</b>. That's also MC.</div></div>
      <div class="st"><span class="k">3</span><div>Group 2 must have the same MR: ${mfmt(p2)} × (1 + 1/E₂) = ${mfmt(mr)}, so 1/E₂ = ${mfmt(mr / p2 - 1, 3)} and <b>E₂ = ${mfmt(e2)}</b>.</div></div>
      <div class="st"><span class="k">✓</span><div>The group charged the <b>higher</b> price has the <b>less elastic</b> demand (|${mfmt(e2)}| ${Math.abs(e2) < Math.abs(e1) ? "<" : ">"} |${mfmt(e1)}|). Charge more to whoever is less price-sensitive.</div></div>`;
  };
  b.querySelectorAll("input").forEach(i => i.addEventListener("input", upd)); upd();
};

/* ---- S4: monopolistic competition, short run to long run ---- */
WIDGETS.moncomp = (b) => {
  let k = 0;
  const ATC = q => 3 / q + 0.25 * q, MCf = q => 0.5 * q;
  const draw = () => {
    const A = 5 + (Math.sqrt(15) - 5) * k, Q = A / 2.5, P = A - Q, C = ATC(Q), prof = (P - C) * Q;
    const W = 500, H = 320, X = sc(0, 5, 40, W - 16), Y = sc(0, 5, H - 36, 30);
    let s = clip("w-mc-clip", X, Y, 0, 5, 0, 5) + axes(0, 5, 0, 5, X, Y, [0, 1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5], "Quantity", "Price");
    s += `<g clip-path="url(#w-mc-clip)">`;
    if (Math.abs(P - C) > 0.01) s += mpoly([[0, P], [Q, P], [Q, C], [0, C]], X, Y, prof > 0 ? MF.profit : MF.loss);
    let atc = ""; for (let q = 0.6; q <= 5.01; q += 0.05) atc += `${q === 0.6 ? "M" : "L"}${X(q).toFixed(1)},${Y(ATC(q)).toFixed(1)} `;
    s += `<path d="${atc}" style="fill:none;stroke:var(--c-s3);stroke-width:2.5"/>` + mline(0, 0, 5, MCf(5), X, Y, "stroke:var(--c-s4);stroke-width:2.5");
    s += mline(0, A, A, 0, X, Y, "stroke:var(--c-s1);stroke-width:2.5") + mline(0, A, A / 2, 0, X, Y, "stroke:var(--c-s2);stroke-width:2;stroke-dasharray:6 4");
    s += mline(Q, 0, Q, P, X, Y, "stroke:var(--muted);stroke-dasharray:3 3") + `</g><circle cx="${X(Q)}" cy="${Y(P)}" r="5" style="fill:var(--ink)"/>`;
    s += mtext(4.55, ATC(4.55) + 0.25, "ATC", X, Y) + mtext(4.35, MCf(4.35) - 0.35, "MC", X, Y) + mtext(Math.min(A - 0.6, 4.4), 0.75, "D", X, Y) + mtext(A / 2 - 0.15, 0.35, "MR", X, Y);
    b.innerHTML = `${svg(W, H, s, "Monopolistically competitive firm")}
      <div class="ctrl"><label class="rng">New firms entering the market: <output>${Math.round(k * 100)}%</output><input id="w-mc-k" type="range" min="0" max="1" step="0.05" value="${k}"></label></div>
      <div class="row"><button type="button" class="btn sm" data-a="play">▶ Play: let firms enter</button><button type="button" class="btn sm ghost" data-a="reset">Reset</button></div>
      <div class="readout"><span>Q <b>${mfmt(Q)}</b></span><span>Price <b>${mfmt(P)}</b></span><span>ATC <b>${mfmt(C)}</b></span><span>Profit <b>${mfmt(prof)}</b></span></div>
      <p class="small">${k < 0.05 ? "Short run: MR = MC gives Q = 2 and the price is read off the <b>demand</b> curve: 3. Price is above ATC (2), so the firm makes an economic profit (green). That profit attracts new firms. Slide right." : k < 0.99 ? "Entrants steal customers, so this firm's demand and MR both shift <b>left</b>. Profit shrinks." : "Long run: demand has shifted until it just touches ATC, so <b>P = ATC</b> and profit is zero. Price is still above MC, and output is below the bottom of the ATC curve (Q = 3.46): that gap is <b>excess capacity</b>."}</p>`;
    b.querySelector("#w-mc-k").oninput = e => { stopAnim(b); k = +e.target.value; draw(); };
    b.querySelector('[data-a="play"]').onclick = () => { const from = k >= 0.99 ? 0 : k; tween(b, 3000 * (1 - from) + 200, t => { k = from + (1 - from) * t; draw(); }); };
    b.querySelector('[data-a="reset"]').onclick = () => { stopAnim(b); k = 0; draw(); };
  };
  draw();
};

/* ---- S4/S5: Cournot, Stackelberg, Bertrand and cartel side by side ---- */
WIDGETS.oligopoly = (b) => {
  let a = 100, bb = 2, c = 16;
  const draw = () => {
    if (c >= a - 10) c = a - 10;
    const m = (a - c) / bb, mono = { q: m / 2, p: (a + c) / 2 }, cour = { q1: m / 3, q2: m / 3 }, stack = { q1: m / 2, q2: m / 4 };
    const P = Q => a - bb * Q;
    const rows = [["Cartel / monopoly", mono.q, mono.p, (mono.p - c) * mono.q / 2, (mono.p - c) * mono.q / 2],
      ["Stackelberg (firm 1 leads)", stack.q1 + stack.q2, P(stack.q1 + stack.q2), (P(stack.q1 + stack.q2) - c) * stack.q1, (P(stack.q1 + stack.q2) - c) * stack.q2],
      ["Cournot", cour.q1 + cour.q2, P(cour.q1 + cour.q2), (P(2 * cour.q1) - c) * cour.q1, (P(2 * cour.q1) - c) * cour.q2],
      ["Bertrand (identical goods)", m, c, 0, 0]];
    const W = 360, H = 320, X = sc(0, m, 46, W - 16), Y = sc(0, m, H - 38, 30), t = [0, m / 4, m / 2, 3 * m / 4, m].map(v => Math.round(v * 10) / 10);
    let s = axes(0, m, 0, m, X, Y, t, t, "Firm 1 output", "Firm 2 output");
    s += mline(0, m / 2, m, 0, X, Y, "stroke:var(--c-s1);stroke-width:2.5") + mline(m / 2, 0, 0, m, X, Y, "stroke:var(--c-s4);stroke-width:2.5");
    s += mline(0, m / 2, m / 2, 0, X, Y, "stroke:var(--muted);stroke-dasharray:4 4");
    s += `<circle cx="${X(cour.q1)}" cy="${Y(cour.q2)}" r="6" style="fill:var(--ink)"><title>Cournot</title></circle><circle cx="${X(stack.q1)}" cy="${Y(stack.q2)}" r="6" style="fill:var(--sun);stroke:var(--surface);stroke-width:2"><title>Stackelberg</title></circle><circle cx="${X(m / 4)}" cy="${Y(m / 4)}" r="6" style="fill:var(--c-s5);stroke:var(--surface);stroke-width:2"><title>Cartel split</title></circle>`;
    s += mtext(cour.q1 + m * 0.03, cour.q2 + m * 0.04, "Cournot", X, Y) + mtext(stack.q1 + m * 0.03, stack.q2 + m * 0.05, "Stackelberg", X, Y) + mtext(m * 0.02, m * 0.2, "cartel", X, Y);
    s += mtext(m * 0.55, m * 0.06, "firm 2's reaction", X, Y, 'style="fill:var(--ink);font-size:11px"') + mtext(m * 0.04, m * 0.92, "firm 1's reaction", X, Y, 'style="fill:var(--ink);font-size:11px"');
    b.innerHTML = `<p class="small">Inverse demand P = ${a} − ${bb}Q, marginal cost ${c} for both firms.</p>
      <div class="ctrl"><label class="rng">Demand intercept a = <output>${a}</output><input id="w-ol-a" type="range" min="60" max="160" step="5" value="${a}"></label><label class="rng">Slope b = <output>${bb}</output><input id="w-ol-b" type="range" min="1" max="4" step="0.5" value="${bb}"></label><label class="rng">Marginal cost = <output>${c}</output><input id="w-ol-c" type="range" min="0" max="50" step="1" value="${c}"></label></div>
      <div class="row" style="align-items:flex-start"><div style="flex:1 1 300px;min-width:0">${svg(W, H, s, "Reaction curves")}</div><div class="tbl-wrap" style="flex:1 1 280px;min-width:0"><table class="t"><tr><th>Model</th><th>Total Q</th><th>Price</th><th>Profit 1</th><th>Profit 2</th></tr>${rows.map(r => `<tr><td>${r[0]}</td><td>${mfmt(r[1], 1)}</td><td>${mfmt(r[2], 1)}</td><td>${mfmt(r[3], 0)}</td><td>${mfmt(r[4], 0)}</td></tr>`).join("")}</table></div></div>
      <p class="small">Each <b>reaction curve</b> shows a firm's best output given the other's. Cournot is where they cross: neither wants to change alone. The Stackelberg leader picks its spot on the follower's reaction curve; it produces <b>twice</b> the follower's output (${mfmt(stack.q1, 1)} vs ${mfmt(stack.q2, 1)}). Going down the table, output rises and price falls: Bertrand price competition drives price to marginal cost.</p>`;
    b.querySelector("#w-ol-a").oninput = e => { a = +e.target.value; draw(); };
    b.querySelector("#w-ol-b").oninput = e => { bb = +e.target.value; draw(); };
    b.querySelector("#w-ol-c").oninput = e => { c = +e.target.value; draw(); };
  };
  draw();
};

/* ---- S5: the cartel as a prisoners' dilemma ---- */
WIDGETS.pdgame = (b) => {
  const PAY = { CC: [40, 40], CD: [25, 50], DC: [50, 25], DD: [30, 30] }, NAME = { C: "Stick to the cartel", D: "Cheat (produce more)" };
  let cell = "CC";
  const note = {
    CC: "Both stick to the deal: 40 each. But look across the row and down the column: either firm could earn 50 by cheating while the other keeps its promise. So this outcome isn't stable on its own.",
    DC: "Firm 1 cheats and grabs 50; firm 2 is the sucker with 25. Firm 2's best reply is to cheat too (30 > 25).",
    CD: "Firm 2 cheats and grabs 50; firm 1 is left with 25. Firm 1's best reply is to cheat too (30 > 25).",
    DD: "The Nash equilibrium: whatever the other does, cheating pays more (50 > 40 and 30 > 25), so both cheat and earn 30, worse than the 40 they'd get by cooperating. That's the prisoners' dilemma, and it's why cartels break down. The way out is to make collusion stick: an enforceable agreement, or repeated play where cheating gets punished.",
  };
  const draw = () => {
    const td = k => `<td class="c" style="cursor:pointer;${k === cell ? "background:var(--sun-soft);outline:2px solid var(--sun)" : ""}${k === "DD" ? ";font-weight:700" : ""}" data-pg="${k}">Firm 1: <b>${PAY[k][0]}</b><br>Firm 2: <b>${PAY[k][1]}</b>${k === "DD" ? "<br><span class=\"small\">Nash equilibrium</span>" : ""}</td>`;
    b.innerHTML = `<p class="small">Two firms in a cartel each choose to stick to the agreed (low) output or to cheat. Profits are shown in each cell. Tap a cell.</p>
      <div class="tbl-wrap"><table class="t"><tr><th></th><th class="c">Firm 2: ${NAME.C}</th><th class="c">Firm 2: ${NAME.D}</th></tr><tr><th>Firm 1: ${NAME.C}</th>${td("CC")}${td("CD")}</tr><tr><th>Firm 1: ${NAME.D}</th>${td("DC")}${td("DD")}</tr></table></div>
      <div class="callout key"><div>${note[cell]}</div></div>`;
    b.querySelectorAll("[data-pg]").forEach(e => e.onclick = () => { cell = e.dataset.pg; draw(); });
  };
  draw();
};

/* ---- the four market structures on one switchable graph ---- */
WIDGETS.markets = (b) => {
  let m = "pc";
  const OPTS = [["pc", "Perfect competition"], ["mc", "Monopolistic competition"], ["ol", "Oligopoly"], ["mo", "Monopoly"]];
  const dot = (x, y, X, Y, col = "var(--ink)") => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="5" style="fill:${col};stroke:var(--surface);stroke-width:2"/>`;
  const dash = "stroke:var(--muted);stroke-dasharray:3 3";
  const path = (f, a, z, X, Y, style) => { let d = ""; for (let q = a; q <= z + 1e-9; q += (z - a) / 80) d += `${d ? "L" : "M"}${X(q).toFixed(1)},${Y(f(q)).toFixed(1)} `; return `<path d="${d}" style="fill:none;${style}"/>`; };
  const draw = () => {
    const W = 500, H = 320; let s = "", steps = "", note = "";
    if (m === "pc") {
      const X = sc(0, 10, 44, W - 16), Y = sc(0, 20, H - 36, 24), ATC = q => q + 16 / q;
      s = axes(0, 10, 0, 20, X, Y, [0, 2, 4, 6, 8, 10], [0, 5, 10, 15, 20], "Output of ONE firm (q)", "$");
      s += mpoly([[0, 10], [5, 10], [5, ATC(5)], [0, ATC(5)]], X, Y, MF.profit);
      s += path(ATC, 1, 10, X, Y, "stroke:var(--c-s3);stroke-width:2.5") + mline(0, 0, 10, 20, X, Y, "stroke:var(--c-s4);stroke-width:2.5") + mline(0, 10, 10, 10, X, Y, "stroke:var(--c-s1);stroke-width:2.5");
      s += mline(5, 0, 5, 10, X, Y, dash) + dot(5, 10, X, Y) + mtext(8.2, 18, "MC = 2q", X, Y) + mtext(8.6, 11.6, "ATC", X, Y) + mtext(0.3, 10.6, "P = MR = D = 10", X, Y) + mtext(1.1, 9.1, "profit", X, Y);
      steps = `<li>The firm is tiny, so it <b>takes</b> the market price: P = 10. Its demand is a flat line, and every extra unit brings in 10, so <b>MR = P</b>.</li><li>Rule: produce where <b>P = MC</b>: 10 = 2q, so <b>q = 5</b>.</li><li>ATC at q = 5 is 5 + 16/5 = 8.2. Profit = (10 − 8.2) × 5 = <b>9</b> (green box).</li><li>Long run: profit attracts entry, and the price falls to the bottom of ATC (q = 4, P = 8). Profit becomes zero, and P = MC = min ATC, which is fully efficient.</li>`;
      note = "Many firms, identical product, free entry. Example: wheat, currency trading.";
    } else if (m === "mo") {
      const X = sc(0, 20, 44, W - 16), Y = sc(0, 20, H - 36, 24);
      s = axes(0, 20, 0, 20, X, Y, [0, 4, 8, 12, 16, 20], [0, 4, 8, 12, 16, 20], "Market output (Q)", "Price");
      s += mpoly([[0, 20], [8, 12], [0, 12]], X, Y, MF.cs) + mpoly([[0, 12], [8, 12], [8, 4], [0, 4]], X, Y, MF.profit) + mpoly([[8, 12], [16, 4], [8, 4]], X, Y, MF.dwl);
      s += mline(0, 20, 20, 0, X, Y, "stroke:var(--c-s1);stroke-width:2.5") + mline(0, 20, 10, 0, X, Y, "stroke:var(--c-s2);stroke-width:2;stroke-dasharray:6 4") + mline(0, 4, 20, 4, X, Y, "stroke:var(--c-s4);stroke-width:2.5");
      s += mline(8, 0, 8, 12, X, Y, dash) + dot(8, 12, X, Y) + dot(8, 4, X, Y, "var(--c-s4)") + mtext(17.3, 4.8, "MC = 4", X, Y) + mtext(17.5, 1.8, "D", X, Y) + mtext(9.4, 1.3, "MR", X, Y) + mtext(2.3, 7.6, "profit 64", X, Y) + mtext(9.2, 6.2, "DWL 32", X, Y) + mtext(1, 14, "CS", X, Y);
      steps = `<li>One firm faces the whole demand curve P = 20 − Q. To sell one more unit it must cut the price on <b>all</b> units, so MR is twice as steep: <b>MR = 20 − 2Q</b>.</li><li>Rule: <b>MR = MC</b>: 20 − 2Q = 4, so <b>Q = 8</b>.</li><li>Price comes from the <b>demand</b> curve, not MC: P = 20 − 8 = <b>12</b>.</li><li>Profit = (12 − 4) × 8 = <b>64</b>. Competition would give P = MC = 4 and Q = 16, so the deadweight loss is ½ × 8 × 8 = <b>32</b> (red).</li>`;
      note = "One seller, no close substitutes, entry blocked. Example: local water supply, a patented drug.";
    } else if (m === "mc") {
      const a = Math.sqrt(15), Q = a / 2.5, P = a - Q, X = sc(0, 5, 44, W - 16), Y = sc(0, 5, H - 36, 24), ATC = q => 3 / q + 0.25 * q;
      s = axes(0, 5, 0, 5, X, Y, [0, 1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5], "Output of one firm", "Price");
      s += path(ATC, 0.65, 5, X, Y, "stroke:var(--c-s3);stroke-width:2.5") + mline(0, 0, 5, 2.5, X, Y, "stroke:var(--c-s4);stroke-width:2.5");
      s += mline(0, a, a, 0, X, Y, "stroke:var(--c-s1);stroke-width:2.5") + mline(0, a, a / 2, 0, X, Y, "stroke:var(--c-s2);stroke-width:2;stroke-dasharray:6 4");
      s += mline(Q, 0, Q, P, X, Y, dash) + mline(Math.sqrt(12), 0, Math.sqrt(12), ATC(Math.sqrt(12)), X, Y, dash) + dot(Q, P, X, Y);
      s += mtext(4.55, 1.45, "ATC", X, Y) + mtext(4.55, 2.6, "MC", X, Y) + mtext(3.3, 0.85, "D", X, Y) + mtext(1.0, 1.2, "MR", X, Y) + mtext(Q + 0.1, P + 0.3, "P = ATC", X, Y) + mtext(2.0, 0.12, "excess capacity →", X, Y, 'style="fill:var(--muted);font-size:11px"');
      steps = `<li>Many firms, but each sells its <b>own brand</b>, so its demand slopes down (it's like a mini-monopoly).</li><li>Short run: MR = MC, price from demand. If P > ATC, the firm makes a profit.</li><li>Profit attracts <b>new brands</b>. Each firm's demand and MR shift <b>left</b> until demand just touches ATC.</li><li>Long run (this graph): <b>P = ATC</b>, so profit is zero. But P > MC, and the firm makes ${mfmt(Q)} instead of the cheapest ${mfmt(Math.sqrt(12))}. That gap is <b>excess capacity</b>.</li>`;
      note = "Many firms, differentiated products, free entry. Example: cafés, restaurants, clothing brands.";
    } else {
      const X = sc(0, 12, 44, W - 16), Y = sc(0, 12, H - 36, 24), pts = [["Cartel", 6, 6, "var(--c-s5)"], ["Cournot", 8, 4, "var(--ink)"], ["Stackelberg", 9, 3, "var(--sun)"], ["Bertrand", 12, 0, "var(--c-s4)"]];
      s = axes(0, 12, 0, 12, X, Y, [0, 3, 6, 9, 12], [0, 3, 6, 9, 12], "Total market output (Q)", "Price");
      s += mline(0, 12, 12, 0, X, Y, "stroke:var(--c-s1);stroke-width:2.5") + mtext(1.6, 11.2, "D: P = 12 − Q", X, Y);
      pts.forEach(([n, q, p, c]) => { s += mline(q, 0, q, p, X, Y, dash) + dot(q, p, X, Y, c) + (q < 12 ? mtext(q + 0.3, p + 0.4, n, X, Y) : mtext(q - 0.3, p + 0.6, n, X, Y, 'text-anchor="end"')); });
      steps = `<li>Only a few firms, so each firm's best move <b>depends on its rivals</b>. There's no single rule: you need a model.</li><li>Same market (P = 12 − Q, MC = 0), four models, four outcomes: <b>Cartel</b> acts like a monopoly (Q 6, P 6). <b>Cournot</b> firms pick quantities at the same time (Q 8, P 4). <b>Stackelberg</b> has a leader that picks first (Q 9, P 3). <b>Bertrand</b> firms undercut on price down to MC (Q 12, P 0).</li><li>More rivalry means more output and a lower price. The next topic shows how to choose the model and solve each one.</li>`;
      note = "A few firms, identical or differentiated products, high entry barriers. Example: airlines, mobile networks, car makers.";
    }
    b.innerHTML = `${chipsHTML("mk", OPTS, m)}<p class="small"><b>${OPTS.find(o => o[0] === m)[1]}:</b> ${note}</p>${svg(W, H, s, OPTS.find(o => o[0] === m)[1])}<ol class="small">${steps}</ol>`;
    b.querySelectorAll("[data-mk]").forEach(el => el.onclick = () => { m = el.dataset.mk; draw(); });
  };
  draw();
};

/* ---- animation helpers: one running animation per widget, stops when the widget leaves the page ---- */
const REDUCED = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function tween(b, ms, onT, done) {
  b._anim = (b._anim || 0) + 1; const id = b._anim, t0 = performance.now();
  if (REDUCED()) { onT(1); if (done) done(); return; }
  const tick = now => { if (b._anim !== id || !b.isConnected) return; const t = Math.min(1, (now - t0) / ms); onT(t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2); if (t < 1) requestAnimationFrame(tick); else if (done) done(); };
  requestAnimationFrame(tick);
}
function stepper(b, n, ms, onStep, done) {
  b._anim = (b._anim || 0) + 1; const id = b._anim; let i = 0;
  if (REDUCED()) { for (; i < n; i++) onStep(i); if (done) done(); return; }
  const go = () => { if (b._anim !== id || !b.isConnected) return; onStep(i++); if (i < n) setTimeout(go, ms); else if (done) done(); };
  go();
}
const stopAnim = b => { b._anim = (b._anim || 0) + 1; };
const playRow = (extra = "") => `<div class="row"><button type="button" class="btn sm" data-a="play">▶ Play</button><button type="button" class="btn sm ghost" data-a="step">Step</button><button type="button" class="btn sm ghost" data-a="reset">Reset</button>${extra}</div>`;

/* ---- tax: watch the wedge open ---- */
WIDGETS.taxanim = (b) => {
  let t = 0;
  const draw = () => {
    const Q = (10 - t) / 2, Pb = 10 - Q, Ps = Q, W = 500, H = 300, X = sc(0, 10, 44, W - 16), Y = sc(0, 10, H - 34, 18);
    let s = axes(0, 10, 0, 10, X, Y, [0, 2, 4, 6, 8, 10], [0, 2, 4, 6, 8, 10], "Quantity", "Price");
    if (t > 0.01) s += mpoly([[0, Pb], [Q, Pb], [Q, 5], [0, 5]], X, Y, MF.cs) + mpoly([[0, 5], [Q, 5], [Q, Ps], [0, Ps]], X, Y, MF.ps) + mpoly([[Q, Pb], [5, 5], [Q, Ps]], X, Y, MF.dwl);
    s += mline(0, 10, 10, 0, X, Y, "stroke:var(--c-s1);stroke-width:2.5") + mline(0, 0, 10, 10, X, Y, "stroke:var(--c-s4);stroke-width:2.5");
    if (t > 0.01) s += mline(0, t, 10 - t, 10, X, Y, "stroke:var(--c-s4);stroke-width:2;stroke-dasharray:6 4") + mline(Q, 0, Q, Pb, X, Y, "stroke:var(--muted);stroke-dasharray:3 3") + `<line x1="${X(Q) + 10}" x2="${X(Q) + 10}" y1="${Y(Pb)}" y2="${Y(Ps)}" style="stroke:var(--ink);stroke-width:2"/>` + mtext(Q + 0.35, (Pb + Ps) / 2 - 0.1, "tax " + mfmt(t, 1), X, Y);
    s += mtext(9.1, 1.4, "D", X, Y) + mtext(9.1, 9.4, "S", X, Y) + `<circle cx="${X(5)}" cy="${Y(5)}" r="4" style="fill:var(--muted)"/>`;
    b.innerHTML = `${svg(W, H, s, "A tax opening a wedge between buyer and seller prices")}
      <div class="ctrl"><label class="rng">Tax per unit = <output>${mfmt(t, 1)}</output><input id="w-ta-t" type="range" min="0" max="4" step="0.1" value="${t}"></label></div>
      ${playRow()}
      <div class="readout"><span>Q <b>${mfmt(Q, 1)}</b></span><span>Buyers pay <b>${mfmt(Pb, 2)}</b></span><span>Sellers keep <b>${mfmt(Ps, 2)}</b></span><span>Revenue <b>${mfmt(t * Q, 1)}</b></span><span>DWL <b>${mfmt(t * (5 - Q) / 2, 2)}</b></span></div>
      <p class="small">Press play and watch supply lift by the tax. The gap between what buyers pay and what sellers keep <b>is</b> the tax. The blue strip (buyers' share) plus the green strip (sellers' share) is government revenue; the red triangle is trade that no longer happens: the <b>deadweight loss</b>. It grows with the <b>square</b> of the tax.</p>`;
    b.querySelector("#w-ta-t").oninput = e => { stopAnim(b); t = +e.target.value; draw(); };
    b.querySelector('[data-a="play"]').onclick = () => { const from = t >= 3.9 ? 0 : t; tween(b, 2400 * (4 - from) / 4 + 300, k => { t = from + (4 - from) * k; draw(); }); };
    b.querySelector('[data-a="step"]').onclick = () => { stopAnim(b); t = Math.min(4, Math.round((t + 1) * 10) / 10); draw(); };
    b.querySelector('[data-a="reset"]').onclick = () => { stopAnim(b); t = 0; draw(); };
  };
  draw();
};

/* ---- Cournot: best responses zig-zag to the equilibrium ---- */
WIDGETS.cournotanim = (b) => {
  const path = [[6, 0]]; for (let i = 0; i < 9; i++) { const [q1, q2] = path[path.length - 1]; path.push(i % 2 === 0 ? [q1, 6 - q1 / 2] : [6 - q2 / 2, q2]); }
  let n = 0;
  const say = k => { if (k === 0) return "Start: firm 1 is alone and produces the monopoly output, 6."; const [q1, q2] = path[k], [p1, p2] = path[k - 1]; return k % 2 ? `Firm 2 sees q₁ = ${mfmt(p1, 2)} and replies on its reaction curve: q₂ = 6 − ${mfmt(p1, 2)}/2 = <b>${mfmt(q2, 2)}</b>.` : `Firm 1 sees q₂ = ${mfmt(p2, 2)} and replies: q₁ = 6 − ${mfmt(p2, 2)}/2 = <b>${mfmt(q1, 2)}</b>.`; };
  const draw = () => {
    const W = 440, H = 320, X = sc(0, 12, 44, W - 16), Y = sc(0, 12, H - 36, 20);
    let s = axes(0, 12, 0, 12, X, Y, [0, 2, 4, 6, 8, 10, 12], [0, 2, 4, 6, 8, 10, 12], "Firm 1 output q₁", "q₂");
    s += mline(6, 0, 0, 12, X, Y, "stroke:var(--c-s1);stroke-width:2.5") + mline(0, 6, 12, 0, X, Y, "stroke:var(--c-s4);stroke-width:2.5");
    s += mtext(0.3, 11.2, "firm 1's reaction", X, Y, 'style="fill:var(--c-s1);font-size:12px;font-weight:600"') + mtext(8.4, 2.4, "firm 2's reaction", X, Y, 'style="fill:var(--c-s4);font-size:12px;font-weight:600"');
    for (let k = 1; k <= n; k++) s += mline(path[k - 1][0], path[k - 1][1], path[k][0], path[k][1], X, Y, "stroke:var(--sun);stroke-width:3");
    s += `<circle cx="${X(4)}" cy="${Y(4)}" r="6" style="fill:none;stroke:var(--ink);stroke-width:2;stroke-dasharray:3 2"/>` + mtext(4.6, 5.3, "Cournot (4, 4)", X, Y);
    s += `<circle cx="${X(path[n][0])}" cy="${Y(path[n][1])}" r="6" style="fill:var(--sun);stroke:var(--surface);stroke-width:2"/>`;
    b.innerHTML = `<p class="small">Demand P = 12 − Q, MC = 0. Each firm keeps answering the other's last output. Where does it end?</p>${svg(W, H, s, "Best-response path converging to the Cournot equilibrium")}${playRow(`<span class="small muted">step ${n} of ${path.length - 1}</span>`)}<p class="small">${say(n)}${n === path.length - 1 ? " Each reply gets closer to <b>(4, 4)</b>. There, each firm's output is already the best reply to the other's, so nobody moves again: the <b>Cournot–Nash equilibrium</b>." : ""}</p>`;
    b.querySelector('[data-a="play"]').onclick = () => { const from = n >= path.length - 1 ? 0 : n; n = from; stepper(b, path.length - 1 - from, 900, () => { n++; draw(); }); draw(); };
    b.querySelector('[data-a="step"]').onclick = () => { stopAnim(b); if (n < path.length - 1) n++; draw(); };
    b.querySelector('[data-a="reset"]').onclick = () => { stopAnim(b); n = 0; draw(); };
  };
  draw();
};

/* ---- Bertrand: undercutting down to marginal cost ---- */
WIDGETS.bertrandanim = (b) => {
  const MC = 2, steps = [[10, 10]]; let who = 0;
  while (steps[steps.length - 1][0] > MC || steps[steps.length - 1][1] > MC) { const [a, c] = steps[steps.length - 1]; steps.push(who === 0 ? [Math.max(MC, c - 1), c] : [a, Math.max(MC, a - 1)]); who = 1 - who; }
  let n = 0;
  const draw = () => {
    const [p1, p2] = steps[n], Q = 12 - Math.min(p1, p2), W = 440, H = 260, Y = sc(0, 11, H - 30, 16);
    const share = p1 < p2 ? [Q, 0] : p2 < p1 ? [0, Q] : [Q / 2, Q / 2];
    const bar = (x, p, col, lab) => `<rect x="${x}" y="${Y(p)}" width="90" height="${Y(0) - Y(p)}" rx="6" style="fill:${col};transition:all .35s"/><text x="${x + 45}" y="${Y(p) - 8}" text-anchor="middle" style="fill:var(--ink);font-weight:600;font-size:13px">${lab}: ${p}</text>`;
    let s = bar(90, p1, "var(--c-s1)", "Firm 1") + bar(250, p2, "var(--c-s4)", "Firm 2");
    s += `<line x1="40" x2="${W - 16}" y1="${Y(MC)}" y2="${Y(MC)}" style="stroke:var(--bad);stroke-width:2;stroke-dasharray:6 4"/><text x="${W - 18}" y="${Y(MC) - 6}" text-anchor="end" style="fill:var(--bad);font-size:12px;font-weight:600">MC = 2</text><line x1="40" x2="${W - 16}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--muted)"/>`;
    const msg = n === 0 ? "Both charge 10 and split the market." : n === steps.length - 1 ? "Both are at <b>P = MC = 2</b>. Cutting further would mean selling at a loss, and raising price loses every customer. Profit is <b>zero</b> with just two firms: the Bertrand paradox." : `Firm ${n % 2 ? 1 : 2} cuts to ${n % 2 ? p1 : p2}, one below its rival, and takes <b>every</b> customer (${mfmt(Q)} units).`;
    b.innerHTML = `<p class="small">Identical goods, demand Q = 12 − P, both firms MC = 2. Buyers always go to the cheaper firm.</p>${svg(W, H, s, "Two firms undercutting each other's price")}${playRow(`<span class="small muted">round ${n} of ${steps.length - 1}</span>`)}<div class="readout"><span>Firm 1 sells <b>${mfmt(share[0])}</b>, profit <b>${mfmt((p1 - MC) * share[0])}</b></span><span>Firm 2 sells <b>${mfmt(share[1])}</b>, profit <b>${mfmt((p2 - MC) * share[1])}</b></span></div><p class="small">${msg}</p>`;
    b.querySelector('[data-a="play"]').onclick = () => { const from = n >= steps.length - 1 ? 0 : n; n = from; draw(); stepper(b, steps.length - 1 - from, 800, () => { n++; draw(); }); };
    b.querySelector('[data-a="step"]').onclick = () => { stopAnim(b); if (n < steps.length - 1) n++; draw(); };
    b.querySelector('[data-a="reset"]').onclick = () => { stopAnim(b); n = 0; draw(); };
  };
  draw();
};

/* ---- lemons: the used-car market unravels ---- */
WIDGETS.lemonsanim = (b) => {
  const cars = Array.from({ length: 20 }, (_, i) => 2.5 + 5 * i), rounds = [];
  let left = cars.slice();
  for (let r = 0; r < 12; r++) { const avg = left.reduce((a, c) => a + c, 0) / left.length, price = 1.5 * avg, stay = left.filter(c => c <= price + 1e-9); rounds.push({ left, avg, price, stay }); if (stay.length === left.length) break; left = stay; }
  let n = 0;
  const draw = () => {
    const R = rounds[n], W = 500, H = 270, X = i => 46 + i * 22, Y = sc(0, 100, H - 34, 18);
    let s = `<line x1="40" x2="${W - 10}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--muted)"/>`;
    cars.forEach((c, i) => { const inMkt = R.left.includes(c), leaves = inMkt && !R.stay.includes(c); s += `<rect x="${X(i)}" y="${Y(c)}" width="16" height="${Y(0) - Y(c)}" rx="3" style="fill:${!inMkt ? "var(--line)" : leaves ? "var(--bad)" : "var(--c-s5)"};opacity:${inMkt ? 1 : 0.5};transition:all .4s"/>`; });
    s += `<line x1="40" x2="${W - 10}" y1="${Y(R.price)}" y2="${Y(R.price)}" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:6 4"/><text x="${W - 12}" y="${Y(R.price) - 6}" text-anchor="end" style="fill:var(--ink);font-size:12px;font-weight:600">buyers offer ${mfmt(R.price, 1)}</text>`;
    s += `<text x="44" y="${H - 12}" style="fill:var(--muted);font-size:11px">car quality (seller's value) →  worst … best</text>`;
    const last = n === rounds.length - 1;
    b.innerHTML = `<p class="small">20 used cars, quality 2.5 to 97.5 (what each is worth to its owner). Buyers value a car at 1.5 × its quality, but <b>can't see quality</b>, so they offer 1.5 × the <b>average</b> quality still on sale.</p>${svg(W, H, s, "Used cars leaving the market round by round")}${playRow(`<span class="small muted">round ${n + 1} of ${rounds.length}</span>`)}<div class="readout"><span>Cars on sale <b>${R.left.length}</b></span><span>Average quality <b>${mfmt(R.avg, 1)}</b></span><span>Buyers' offer <b>${mfmt(R.price, 1)}</b></span><span>Owners who pull out <b>${R.left.length - R.stay.length}</b></span></div><p class="small">${last ? `Only the ${R.stay.length} worst cars are left. Every good car has been driven out, although buyers would have paid more than they're worth to their owners. Hidden information destroyed the market for good cars: <b>adverse selection</b>.` : "Owners of cars worth more than the offer (red) refuse to sell. That lowers the average quality, so the next offer is lower and the next-best cars leave too."}</p>`;
    b.querySelector('[data-a="play"]').onclick = () => { const from = last ? 0 : n; n = from; draw(); stepper(b, rounds.length - 1 - from, 1100, () => { n++; draw(); }); };
    b.querySelector('[data-a="step"]').onclick = () => { stopAnim(b); if (n < rounds.length - 1) n++; draw(); };
    b.querySelector('[data-a="reset"]').onclick = () => { stopAnim(b); n = 0; draw(); };
  };
  draw();
};

/* ---- monopoly MR: why cutting the price costs you on every unit ---- */
WIDGETS.mranim = (b) => {
  let q = 4, phase = 0;
  const draw = () => {
    const p0 = 12 - q, p1 = 11 - q, W = 440, H = 300, X = sc(0, 12, 44, W - 16), Y = sc(0, 12, H - 34, 18);
    let s = axes(0, 12, 0, 12, X, Y, [0, 2, 4, 6, 8, 10, 12], [0, 2, 4, 6, 8, 10, 12], "Quantity", "Price");
    s += mpoly([[0, p1], [q, p1], [q, 0], [0, 0]], X, Y, "fill:var(--c-s1);fill-opacity:.18");
    if (phase >= 1) s += mpoly([[0, p0], [q, p0], [q, p1], [0, p1]], X, Y, MF.loss);
    if (phase >= 2) s += mpoly([[q, p1], [q + 1, p1], [q + 1, 0], [q, 0]], X, Y, MF.profit);
    s += mline(0, 12, 12, 0, X, Y, "stroke:var(--c-s1);stroke-width:2.5") + mline(0, 12, 6, 0, X, Y, "stroke:var(--c-s2);stroke-width:2;stroke-dasharray:6 4") + mtext(11, 1.6, "D", X, Y) + mtext(5.5, 1.5, "MR", X, Y);
    s += `<circle cx="${X(q)}" cy="${Y(p0)}" r="4" style="fill:var(--muted)"/><circle cx="${X(q + 1)}" cy="${Y(p1)}" r="5" style="fill:var(--ink)"/>`;
    const lost = q, gain = p1, mr = gain - lost;
    const txt = [`To sell unit ${q + 1}, the price must fall from ${p0} to ${p1}.`, `Loss: the ${q} units you already sold now fetch 1 less each: <b>−${lost}</b> (red).`, `Gain: the new unit sells for <b>+${gain}</b> (green). So MR = ${gain} − ${lost} = <b>${mr}</b>, less than the price ${p1}. That's why MR lies below demand.`][phase];
    b.innerHTML = `<p class="small">Demand P = 12 − Q. One seller, one price for everyone.</p>${svg(W, H, s, "Marginal revenue: loss on old units vs gain on the new unit")}<div class="ctrl"><label class="rng">Units sold now = <output>${q}</output><input id="w-mr-q" type="range" min="1" max="9" step="1" value="${q}"></label></div>${playRow()}<p class="small">${txt}</p>`;
    b.querySelector("#w-mr-q").oninput = e => { stopAnim(b); q = +e.target.value; phase = 0; draw(); };
    b.querySelector('[data-a="play"]').onclick = () => { phase = 0; draw(); stepper(b, 2, 1300, () => { phase++; draw(); }); };
    b.querySelector('[data-a="step"]').onclick = () => { stopAnim(b); phase = (phase + 1) % 3; draw(); };
    b.querySelector('[data-a="reset"]').onclick = () => { stopAnim(b); phase = 0; draw(); };
  };
  draw();
};
