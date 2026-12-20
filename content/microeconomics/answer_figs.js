// Graphs drawn into the written model answers (TW3–TW11). Each entry: written-question id → [figure, alt text, caption].
// Every curve uses the numbers from that question, so the picture matches the worked answer.
module.exports = function answerFigs({ figure, P, L, Tx }) {
  const G = "#76829a", DM = "#2a6fb3", SU = "#d85a82", MRc = "#8a5fd0", AT = "#d98a1c", K = "#18233a";
  const dash = (a, b, c, d, X, Y) => L(a, b, c, d, X, Y, G, 1, "4 3");
  const dot = (x, y, X, Y, c = K) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4.5" fill="${c}"/>`;
  const ax = (xl, yl, xmax, ymax, X, Y) => Tx(xmax, -ymax * 0.07, xl, X, Y, { anchor: "end", size: 11, weight: 500 }) + Tx(0, ymax * 1.0, yl, X, Y, { anchor: "start", size: 11, weight: 500 });
  const pad = { l: 50, r: 22, t: 30, b: 36 };
  const T = (x, y, t, X, Y, o = {}) => Tx(x, y, t, X, Y, Object.assign({ size: 12 }, o));
  const ticksY = (vs, X, Y, x0 = 0) => vs.map(v => T(x0, v, String(v), X, Y, { anchor: "end", weight: 500, size: 11 })).join("");
  const ticksX = (vs, X, Y, y = 0, lab) => vs.map((v, i) => T(v, y, lab ? lab[i] : String(v), X, Y, { weight: 500, size: 11 })).join("");
  const F = {};
  const curve = (fn, a, b, X, Y, c) => `<path d="${Array.from({ length: 41 }, (_, i) => { const x = a + (b - a) * i / 40; return (i ? "L" : "M") + X(x).toFixed(1) + "," + Y(fn(x)).toFixed(1); }).join(" ")}" fill="none" stroke="${c}" stroke-width="2.5"/>`;

  // TW2 Q11: three utility shapes
  F["s1-disc11"] = [figure(440, 300, [0, 10.5], [0, 11], pad, (X, Y) => {
    let s = curve(x => Math.sqrt(10 * x), 0, 10, X, Y, DM) + curve(x => x, 0, 10, X, Y, G) + curve(x => x * x / 10, 0, 10, X, Y, SU);
    s += T(2.2, 6.6, "risk averse: concave", X, Y, { anchor: "end", size: 11 }) + T(5.4, 4.6, "risk neutral: straight", X, Y, { anchor: "start", size: 11 }) + T(6.6, 2.6, "risk lover: convex", X, Y, { anchor: "start", size: 11 });
    return s + ax("Income", "Utility", 10.5, 11, X, Y);
  }, "Risk attitude = shape of the utility curve"), "Concave, straight and convex utility curves", "Concave: each extra dollar adds less utility, so losses hurt more than equal gains help. That is risk aversion."];

  // TW3 Q11: vertical supply, ceiling below equilibrium → transfer only
  F["s2-disc11"] = [figure(440, 300, [0, 10], [0, 10.5], pad, (X, Y) => {
    let s = P([[0, 5], [5, 5], [5, 3], [0, 3]], X, Y, "#d7e6fb");
    s += L(0, 10, 10, 0, X, Y, DM, 2.5) + L(5, 0, 5, 10, X, Y, SU, 2.5) + L(0, 3, 9, 3, X, Y, K, 1.6, "7 4");
    s += dot(5, 5, X, Y) + T(2.5, 3.8, "transfer to buyers", X, Y, { size: 11 }) + T(5.3, 9.4, "S (vertical)", X, Y, { anchor: "start" }) + T(9.3, 1.3, "D", X, Y) + T(9.2, 3.35, "ceiling", X, Y, { anchor: "end", size: 11 });
    s += T(-0.15, 4.85, "P₀", X, Y, { anchor: "end" }) + T(-0.15, 2.85, "P꜀", X, Y, { anchor: "end" }) + T(5, -0.75, "Q (unchanged)", X, Y, { size: 11 });
    return s + ax("Quantity", "Price", 10, 10.5, X, Y);
  }, "Inelastic supply: the ceiling moves surplus, no DWL"), "Vertical supply with a price ceiling", "Quantity stays at Q, so no trade is lost: the blue box simply moves from sellers to buyers."];

  // TW3 Q12: ceiling with normal supply → consumer gain A vs consumer loss B
  F["s2-disc12"] = [figure(440, 300, [0, 10], [0, 10.5], pad, (X, Y) => {
    let s = P([[0, 5], [3, 5], [3, 3], [0, 3]], X, Y, "#cdeedb") + P([[3, 7], [5, 5], [3, 5]], X, Y, "#f6d0dc") + P([[3, 5], [5, 5], [3, 3]], X, Y, "#e3e3e3");
    s += L(0, 10, 10, 0, X, Y, DM, 2.5) + L(0, 0, 10, 10, X, Y, SU, 2.5) + L(0, 3, 9, 3, X, Y, K, 1.6, "7 4") + dash(3, 0, 3, 7, X, Y) + dash(5, 0, 5, 5, X, Y) + dash(0, 5, 5, 5, X, Y);
    s += T(1.5, 3.8, "A", X, Y, { size: 14 }) + T(3.6, 5.6, "B", X, Y, { size: 13 }) + T(3.6, 4.2, "C", X, Y, { size: 13 }) + T(9.4, 1.2, "D", X, Y) + T(9.4, 8.6, "S", X, Y) + T(9.2, 3.35, "ceiling", X, Y, { anchor: "end", size: 11 });
    s += T(-0.15, 4.85, "P₀", X, Y, { anchor: "end" }) + T(-0.15, 2.85, "P꜀", X, Y, { anchor: "end" }) + T(3, -0.75, "Qₛ", X, Y) + T(5, -0.75, "Q₀", X, Y);
    return s + ax("Quantity", "Price", 10, 10.5, X, Y);
  }, "Price ceiling: consumers gain A, lose B"), "Price ceiling with areas A, B, C", "Consumers gain A (cheaper units) and lose B (units no longer supplied). If demand is very inelastic, B gets tall and can be bigger than A. B + C is the deadweight loss."];

  // TW3 Q13: minimum wage and wage subsidy
  F["s2-ex13"] = [figure(460, 310, [0, 85], [0, 9.5], pad, (X, Y) => {
    let s = L(0, 0, 85, 8.5, X, Y, SU, 2.5) + L(0, 8, 80, 0, X, Y, DM, 2.5) + L(0, 9, 85, 0.5, X, Y, DM, 2, "6 4") + L(0, 5, 82, 5, X, Y, K, 1.6, "7 4");
    s += dash(30, 0, 30, 5, X, Y) + dash(50, 0, 50, 5, X, Y) + dash(40, 0, 40, 4, X, Y) + dash(45, 0, 45, 4.5, X, Y);
    s += `<line x1="${X(30)}" y1="${Y(5.35)}" x2="${X(50)}" y2="${Y(5.35)}" stroke="#c0392b" stroke-width="3"/>`;
    s += dot(40, 4, X, Y) + dot(45, 4.5, X, Y, DM) + T(40, 5.8, "unemployed 20 m", X, Y, { size: 11, fill: "#c0392b" }) + T(83, 5.2, "w = 5", X, Y, { anchor: "end", size: 11 });
    s += T(80, 8.6, "Lₛ = 10w", X, Y, { anchor: "end" }) + T(74, 0.3, "demand", X, Y) + T(70, 2.6, "demand with $1 subsidy", X, Y, { size: 11, fill: DM });
    s += ticksX([30, 40, 45, 50], X, Y, -0.75) + ticksY([4, 4.5], X, Y, -1);
    return s + ax("Labour (millions)", "Wage", 85, 9.5, X, Y);
  }, "Minimum wage vs wage subsidy"), "Labour market with a minimum wage line and a subsidy-shifted demand curve", "At w = 5 firms hire only 30 m (the short side). The \\$1 subsidy shifts demand up by 1, so employment rises from 40 to 45 m at w = 4.5."];

  // TW3 Q14: tariff with flat world supply
  F["s2-ex14"] = [figure(460, 300, [0, 260], [0, 26], pad, (X, Y) => {
    let s = P([[0, 12], [130, 12], [130, 10], [0, 10]], X, Y, "#cfe9f7") + P([[130, 12], [150, 10], [130, 10]], X, Y, "#f6d0dc");
    s += L(0, 25, 250, 0, X, Y, DM, 2.5) + L(0, 10, 250, 10, X, Y, SU, 2.5) + L(0, 12, 250, 12, X, Y, SU, 2, "6 4") + dash(130, 0, 130, 12, X, Y) + dash(150, 0, 150, 10, X, Y);
    s += T(65, 10.6, "revenue 260", X, Y, { size: 11 }) + T(150, 14.4, "DWL 20", X, Y, { size: 11, fill: "#c0392b" }) + T(245, 10.6, "world price 10", X, Y, { anchor: "end", size: 11 }) + T(245, 12.6, "with tariff 12", X, Y, { anchor: "end", size: 11 }) + T(230, 3.4, "D", X, Y);
    s += ticksX([130, 150], X, Y, -1.9) + ticksY([10, 12], X, Y, -3);
    return s + ax("Coffee (m lb)", "Price", 260, 26, X, Y);
  }, "A $2 tariff on coffee"), "Coffee demand with world price 10 and tariff price 12", "Consumers lose the whole strip between 10 and 12 out to the old quantity (280). The government gets the blue rectangle (260). The red triangle (20) is lost to everyone."];

  // TW3 Q15: tax wedge
  F["s2-ex15"] = [figure(460, 310, [0, 10], [0, 10.5], pad, (X, Y) => {
    let s = P([[0, 3.5], [6.5, 3.5], [6.5, 3], [0, 3]], X, Y, "#d7e6fb") + P([[0, 3], [6.5, 3], [6.5, 2.5], [0, 2.5]], X, Y, "#ffe6a8") + P([[6.5, 3.5], [7, 3], [6.5, 2.5]], X, Y, "#f6d0dc");
    s += L(0, 10, 10, 0, X, Y, DM, 2.5) + L(4, 0, 10, 6, X, Y, SU, 2.5) + L(3, 0, 10, 7, X, Y, SU, 2, "6 4") + dash(6.5, 0, 6.5, 3.5, X, Y) + dash(7, 0, 7, 3, X, Y);
    s += T(3, 3.08, "buyers pay 0.5", X, Y, { size: 10 }) + T(3, 2.58, "sellers pay 0.5", X, Y, { size: 10 }) + T(9.6, 1.0, "D", X, Y) + T(9.7, 5.2, "S", X, Y) + T(9.4, 7.4, "S + tax", X, Y, { size: 11 });
    s += ticksX([6.5, 7], X, Y, -0.75) + ticksY([2.5, 3, 3.5], X, Y, -0.15);
    return s + ax("Quantity (thousands)", "Price", 10, 10.5, X, Y);
  }, "A $1 tax: the wedge"), "Supply and demand with a 1 dollar tax wedge", "The tax lifts supply by 1. Quantity falls from 7 to 6.5, buyers pay 3.50, sellers keep 2.50. The red triangle is the deadweight loss (0.25)."];

  // TW4 Q13: BMW, two markets (prices in \$000, quantities in millions)
  F["s3-ex13"] = [figure(460, 310, [0, 2.2], [0, 52], pad, (X, Y) => {
    let s = L(0, 40, 2.2, 18, X, Y, DM, 2.5) + L(0, 40, 1.1, 18, X, Y, DM, 2, "6 4") + L(0, 50, 1, 0, X, Y, SU, 2.5) + L(0, 50, 0.5, 0, X, Y, SU, 2, "6 4") + L(0, 20, 2.2, 20, X, Y, K, 1.6);
    s += dash(1, 0, 1, 30, X, Y) + dash(0.3, 0, 0.3, 35, X, Y) + dash(0, 30, 1, 30, X, Y) + dash(0, 35, 0.3, 35, X, Y);
    s += dot(1, 30, X, Y, DM) + dot(0.3, 35, X, Y, SU) + T(1.05, 31.5, "Europe: Q 1m, P 30k", X, Y, { anchor: "start", size: 11, fill: DM }) + T(0.36, 38, "US: Q 0.3m, P 35k", X, Y, { anchor: "start", size: 11, fill: SU });
    s += T(2.15, 21.5, "MC = 20k", X, Y, { anchor: "end", size: 11 }) + T(2.1, 15.5, "D Europe", X, Y, { anchor: "end", size: 11, fill: DM }) + T(0.85, 6, "D US", X, Y, { size: 11, fill: SU });
    s += ticksX([0.3, 1], X, Y, -4) + ticksY([20, 30, 35], X, Y, -0.03);
    return s + ax("Cars (millions)", "Price ($000)", 2.2, 52, X, Y);
  }, "BMW: MR = MC in each market"), "Europe and US demand and MR curves with MC = 20", "Each market's MR (dashed) meets MC = 20 at its own quantity. The US demand is less elastic, so the US price is higher."];

  // TW4 Q14: block pricing
  F["s3-ex14"] = [figure(460, 300, [0, 1050], [0, 260], pad, (X, Y) => {
    let s = P([[0, 250], [600, 100], [0, 100]], X, Y, "#d7e6fb") + P([[600, 100], [700, 75], [600, 75]], X, Y, "#d7e6fb") + P([[0, 100], [600, 100], [600, 40], [0, 40]], X, Y, "#cdeedb") + P([[600, 75], [700, 75], [700, 40], [600, 40]], X, Y, "#cdeedb");
    s += L(0, 250, 1000, 0, X, Y, DM, 2.5) + L(0, 40, 1040, 40, X, Y, SU, 2.5) + dash(600, 0, 600, 100, X, Y) + dash(700, 0, 700, 75, X, Y);
    s += T(300, 64, "profit 36,000", X, Y, { size: 11 }) + T(650, 52, "3,500", X, Y, { size: 10 }) + T(150, 135, "CS", X, Y) + T(1000, 46, "MC 40", X, Y, { anchor: "end", size: 11 }) + T(960, 22, "D", X, Y);
    s += ticksX([600, 700], X, Y, -18) + ticksY([40, 75, 100, 250], X, Y, -12);
    return s + ax("Tyres per month", "Price", 1050, 260, X, Y);
  }, "Block pricing: $100 then $75"), "Demand with two price blocks and MC 40", "Green is profit (39,500), blue is what consumers keep (46,250). A second, cheaper block sells 100 extra tyres without cutting the price on the first 600."];

  // TW5 Q14 / TW6 Q13: reaction curves for Q = 53 − P, MC = 5
  const reaction53 = (stack) => figure(440, 320, [0, 50], [0, 50], pad, (X, Y) => {
    let s = L(24, 0, 0, 48, X, Y, DM, 2.5) + L(0, 24, 48, 0, X, Y, SU, 2.5) + L(24, 0, 0, 24, X, Y, MRc, 1.6, "4 4");
    s += dash(16, 0, 16, 16, X, Y) + dash(0, 16, 16, 16, X, Y) + dot(16, 16, X, Y) + T(17, 17.5, "Cournot (16, 16)", X, Y, { anchor: "start", size: 11 });
    if (stack) s += dash(24, 0, 24, 12, X, Y) + dot(24, 12, X, Y, "#e0a400") + T(25, 13, "Stackelberg (24, 12)", X, Y, { anchor: "start", size: 11 });
    s += T(1, 44, "R₁: Q₁ = 24 − Q₂/2", X, Y, { anchor: "start", size: 11, fill: DM }) + T(47, 3, "R₂: Q₂ = 24 − Q₁/2", X, Y, { anchor: "end", size: 11, fill: SU }) + T(2, 20, "monopoly total 24", X, Y, { anchor: "start", size: 10, fill: MRc });
    s += ticksX([16, 24, 48], X, Y, -3) + ticksY([12, 16, 24, 48], X, Y, -0.8);
    return s + ax("Q₁", "Q₂", 50, 50, X, Y);
  }, stack ? "Stackelberg: the leader picks its point on R₂" : "Cournot: where the reaction curves cross");
  F["s4-ex14"] = [reaction53(false), "Reaction curves crossing at 16, 16", "Each line is one firm's best output for every output of the rival. Only at (16, 16) is each firm on its own curve, which makes it the Cournot equilibrium."];
  F["s5-ex13"] = [reaction53(true), "Reaction curves with the Stackelberg point 24, 12", "The leader doesn't stay on its own curve: it chooses the point on the follower's curve R₂ that is best for itself, (24, 12)."];

  // TW5 Q15: asymmetric Cournot
  F["s4-ex15"] = [figure(440, 320, [0, 8.4], [0, 8.4], pad, (X, Y) => {
    let s = L(4, 0, 0, 8, X, Y, DM, 2.5) + L(0, 3.8, 7.6, 0, X, Y, SU, 2.5) + dash(2.8, 0, 2.8, 2.4, X, Y) + dash(0, 2.4, 2.8, 2.4, X, Y) + dot(2.8, 2.4, X, Y);
    s += T(3.0, 2.75, "(2.8, 2.4)", X, Y, { anchor: "start", size: 11 }) + T(0.25, 7.4, "R₁: Q₁ = 4 − 0.5Q₂", X, Y, { anchor: "start", size: 11, fill: DM }) + T(7.5, 0.5, "R₂: Q₂ = 3.8 − 0.5Q₁", X, Y, { anchor: "end", size: 11, fill: SU });
    s += ticksX([2.8, 4, 7.6], X, Y, -0.5) + ticksY([2.4, 3.8, 8], X, Y, -0.12);
    return s + ax("Q₁", "Q₂", 8.4, 8.4, X, Y);
  }, "Cournot with different costs"), "Reaction curves crossing at 2.8, 2.4", "Firm 1 has the lower marginal cost, so its curve sits further out and it produces more (2.8 vs 2.4)."];

  // TW5 Q11: long-run monopolistic competition
  F["s4-disc11"] = [figure(440, 300, [0, 5], [0, 5], pad, (X, Y) => {
    const a = Math.sqrt(15), Q = a / 2.5, Pp = a - Q; let atc = "";
    for (let q = 0.7; q <= 5.001; q += 0.05) atc += `${q === 0.7 ? "M" : "L"}${X(q).toFixed(1)},${Y(3 / q + 0.25 * q).toFixed(1)} `;
    let s = `<path d="${atc}" fill="none" stroke="${AT}" stroke-width="2.5"/>` + L(0, 0, 5, 2.5, X, Y, SU, 2.5) + L(0, a, a, 0, X, Y, DM, 2.5) + L(0, a, a / 2, 0, X, Y, MRc, 2, "6 4");
    s += dash(Q, 0, Q, Pp, X, Y) + dash(Math.sqrt(12), 0, Math.sqrt(12), Math.sqrt(3), X, Y) + dot(Q, Pp, X, Y);
    s += T(Q + 0.1, Pp + 0.3, "P = ATC", X, Y, { anchor: "start", size: 11 }) + T(4.9, 1.45, "ATC", X, Y, { anchor: "end", size: 11 }) + T(4.9, 2.7, "MC", X, Y, { anchor: "end", size: 11 }) + T(3.3, 0.85, "D", X, Y) + T(1.0, 1.2, "MR", X, Y, { size: 11 });
    s += T(Q, -0.35, "q", X, Y, { size: 11 }) + T(Math.sqrt(12), -0.35, "min ATC", X, Y, { size: 11 }) + T(2.5, 0.2, "excess capacity", X, Y, { size: 10, fill: G });
    return s + ax("Output of one brand", "Price", 5, 5, X, Y);
  }, "Long run: zero profit, P > MC, excess capacity"), "Demand tangent to ATC to the left of minimum ATC", "Each brand ends up at P = ATC (no profit), but above MC and short of the cheapest output. That gap is the 'too many brands' cost. The benefit is variety."];

  // TW6 Q14: price reaction curves
  F["s5-ex14"] = [figure(440, 320, [0, 42], [0, 42], pad, (X, Y) => {
    let s = L(10, 0, 40, 60, X, Y, DM, 2.5) + L(0, 10, 60, 40, X, Y, SU, 2.5);
    s = L(10, 0, 31, 42, X, Y, DM, 2.5) + L(0, 10, 42, 31, X, Y, SU, 2.5);
    s += dash(20, 0, 20, 20, X, Y) + dash(0, 20, 20, 20, X, Y) + dot(20, 20, X, Y) + dash(30, 0, 30, 25, X, Y) + dash(0, 25, 30, 25, X, Y) + dot(30, 25, X, Y, "#e0a400");
    s += T(21, 18, "Nash (20, 20)", X, Y, { anchor: "start", size: 11 }) + T(31, 23, "leader 30, follower 25", X, Y, { anchor: "start", size: 11 });
    s += T(25, 40, "P₁ = 10 + P₂/2", X, Y, { anchor: "end", size: 11, fill: DM }) + T(41, 33, "P₂ = 10 + P₁/2", X, Y, { anchor: "end", size: 11, fill: SU });
    s += ticksX([20, 30], X, Y, -2.6) + ticksY([20, 25], X, Y, -0.6);
    return s + ax("P₁", "P₂", 42, 42, X, Y);
  }, "Price reaction curves slope UP"), "Upward-sloping price reaction curves", "In price games reaction curves slope upward: if your rival raises its price, you can raise yours too. The leader picks 30 and the follower answers with 25, just below it."];

  // TW6 Q15: dominant firm
  F["s5-ex15"] = [figure(460, 320, [0, 410], [0, 210], pad, (X, Y) => {
    let s = L(0, 200, 400, 0, X, Y, DM, 2.5) + L(0, 20, 180, 200, X, Y, SU, 2) + L(0, 140, 420 / 3 * 3, 0, X, Y, DM, 2, "6 4");
    s = L(0, 200, 400, 0, X, Y, DM, 2.5) + L(0, 20, 180, 200, X, Y, SU, 2) + L(0, 140, 420, 0, X, Y, MRc, 2, "6 4") + L(0, 140, 180, 20, X, Y, MRc, 1.6, "2 3") + L(0, 20, 400, 20, X, Y, K, 1.6);
    s += dash(180, 0, 180, 80, X, Y) + dash(0, 80, 240, 80, X, Y) + dash(60, 0, 60, 80, X, Y) + dash(240, 0, 240, 80, X, Y) + dot(180, 80, X, Y, MRc) + dot(60, 80, X, Y, SU);
    s += T(186, 88, "dominant: 180 at P = 80", X, Y, { anchor: "start", size: 11 }) + T(64, 94, "fringe: 60", X, Y, { anchor: "start", size: 11, fill: SU }) + T(66, 190, "market demand", X, Y, { anchor: "start", size: 11, fill: DM });
    s += T(170, 182, "fringe supply", X, Y, { anchor: "end", size: 11, fill: SU }) + T(250, 112, "dominant's demand", X, Y, { anchor: "start", size: 11, fill: MRc }) + T(400, 26, "MC 20", X, Y, { anchor: "end", size: 11 });
    s += ticksX([60, 180, 240], X, Y, -14) + ticksY([20, 80, 140, 200], X, Y, -4);
    return s + ax("Quantity", "Price", 410, 210, X, Y);
  }, "Dominant firm with five fringe firms"), "Market demand, fringe supply, the dominant firm's residual demand and MR", "The dominant firm's demand (purple) is market demand minus what the fringe supplies. Its MR (dotted) meets MC = 20 at 180. Price 80 is read off its demand, and the fringe supplies 60 at that price."];

  // TW8 Q14: MRP steps
  F["s7-ex14"] = [figure(460, 300, [0, 6.8], [0, 44], pad, (X, Y) => {
    const m = [40, 30, 24, 20, 16, 10]; let s = "";
    m.forEach((v, i) => { s += P([[i + 0.6, 0], [i + 1.4, 0], [i + 1.4, v], [i + 0.6, v]], X, Y, v >= 16 ? "#cdeedb" : "#f6d0dc") + T(i + 1, v + 1, String(v), X, Y, { size: 11 }) + T(i + 1, -3.2, String(i + 1), X, Y, { size: 11, weight: 500 }); });
    s += L(0.3, 16, 6.7, 16, X, Y, K, 1.8, "7 4") + L(0.3, 21, 6.7, 21, X, Y, SU, 1.8, "7 4") + T(6.7, 17, "w = 16 → hire 5", X, Y, { anchor: "end", size: 11 }) + T(6.7, 22, "w = 21 → hire 3", X, Y, { anchor: "end", size: 11, fill: SU });
    return s + ax("Worker number", "MRP ($)", 6.8, 44, X, Y);
  }, "Hire every worker whose MRP covers the wage"), "Bar chart of MRP for workers 1 to 6 with wage lines", "Each bar is what that worker adds to revenue (P × MP). Keep hiring while the bar reaches the wage line."];

  // TW7 Q14: bargaining backward
  F["s6-ex14"] = [figure(460, 230, [0, 10], [0, 4.4], { l: 20, r: 20, t: 30, b: 16 }, (X, Y) => {
    const rows = [[3.4, "Round 1: $100, A offers", 90, 10], [2.2, "Round 2: $90, B offers", 80, 10], [1.0, "Round 3: $80, A offers", 80, 0]];
    let s = "";
    rows.forEach(([y, t, a, b]) => { const w = 6 / 100; s += T(0, y + 0.35, t, X, Y, { anchor: "start", size: 11 }) + P([[3.6, y - 0.3], [3.6 + a * w, y - 0.3], [3.6 + a * w, y + 0.1], [3.6, y + 0.1]], X, Y, "#d7e6fb") + P([[3.6 + a * w, y - 0.3], [3.6 + (a + b) * w, y - 0.3], [3.6 + (a + b) * w, y + 0.1], [3.6 + a * w, y + 0.1]], X, Y, "#f6d0dc") + T(3.6 + a * w / 2, y - 0.2, "A " + a, X, Y, { size: 11 }) + (b ? T(3.6 + (a + b / 2) * w, y - 0.2, "B " + b, X, Y, { size: 10 }) : ""); });
    s += T(0, 4.25, "Solve from the bottom up ↑", X, Y, { anchor: "start", size: 11, fill: G });
    return s;
  }, "Bargaining: work backwards"), "Bars showing each round's split", "Start at round 3 (A takes 80), use it to find round 2 (B must give A 80), then round 1 (A gives B just 10)."];

  // TW10 Q13: effort and revenue
  F["s8-ex13"] = [figure(460, 300, [0, 9], [0, 27], pad, (X, Y) => {
    let r = ""; for (let e = 0; e <= 9.001; e += 0.1) r += `${e ? "L" : "M"}${X(e).toFixed(1)},${Y(10 * e - e * e).toFixed(1)} `;
    let s = `<path d="${r}" fill="none" stroke="${DM}" stroke-width="2.5"/>`;
    [[1, 9, "flat $2: e = 1"], [4, 24, "w = R/2: e = 4"], [4.5, 24.75, "w = R − 12.5: e = 4.5"]].forEach(([e, v, t], i) => { s += dash(e, 0, e, v, X, Y) + dot(e, v, X, Y, [SU, MRc, "#2f9d63"][i]) + T(e + 0.15, v + [-1.6, 1.2, -2.6][i], t, X, Y, { anchor: "start", size: 11, fill: [SU, MRc, "#2f9d63"][i] }); });
    s += T(8.8, 10, "R = 10e − e²", X, Y, { anchor: "end", size: 11, fill: DM }) + ticksX([1, 4, 4.5], X, Y, -2) + ticksY([9, 24], X, Y, -0.1);
    return s + ax("Effort e", "Revenue", 9, 27, X, Y);
  }, "Pay schemes change effort"), "Revenue curve with the effort chosen under three pay schemes", "The flatter the link between pay and results, the less effort. When the worker keeps all the extra revenue, effort goes to 4.5, where one more unit of effort adds exactly 1 to revenue."];

  // TW11 Q13: gold and silver (best-response lines)
  F["s9-ex13"] = [figure(440, 320, [0, 1600], [0, 1250], pad, (X, Y) => {
    let s = L(1000, 200, 1500, 1200, X, Y, DM, 2.5) + L(0, 300, 1600, 1100, X, Y, SU, 2.5) + L(850, 50, 1450, 1250, X, Y, DM, 2, "6 4");
    s = L(900, 0, 1500, 1200, X, Y, DM, 2.5) + L(0, 300, 1600, 1100, X, Y, SU, 2.5) + L(825, 0, 1425, 1200, X, Y, DM, 2, "6 4");
    s += dot(1400, 1000, X, Y) + dot(1300, 950, X, Y, DM) + T(1380, 1050, "(1,400, 1,000)", X, Y, { anchor: "end", size: 11 }) + T(1290, 880, "after discovery (1,300, 950)", X, Y, { anchor: "end", size: 11, fill: DM });
    s += T(1500, 1180, "gold demand", X, Y, { anchor: "start", size: 11, fill: DM }) + T(100, 380, "silver demand", X, Y, { anchor: "start", size: 11, fill: SU });
    return s + ax("Price of gold", "Price of silver", 1600, 1250, X, Y);
  }, "Two linked markets solved together"), "Two price lines crossing at the equilibrium", "Each line shows one market's price given the other's price. Equilibrium is where both hold. More gold shifts the gold line left, and both prices fall: the feedback effect."];

  // TW11 Q15: comparative advantage PPFs
  F["s9-ex15"] = [figure(440, 300, [0, 85], [0, 22], pad, (X, Y) => {
    let s = L(0, 16, 80, 0, X, Y, DM, 2.5) + L(0, 20, 60, 0, X, Y, SU, 2.5) + dot(40, 8, X, Y, DM) + dot(30, 10, X, Y, SU);
    s += T(80, 1.2, "A: 1 wine = 5 cheese", X, Y, { anchor: "end", size: 11, fill: DM }) + T(58, 3.2, "B: 1 wine = 3 cheese", X, Y, { anchor: "end", size: 11, fill: SU }) + T(41, 9, "A before trade", X, Y, { anchor: "start", size: 10 }) + T(31, 11, "B before trade", X, Y, { anchor: "start", size: 10 });
    s += ticksX([60, 80], X, Y, -1.6) + ticksY([16, 20], X, Y, -1);
    return s + ax("Cheese (lb)", "Wine (bottles)", 85, 22, X, Y);
  }, "Production possibilities of A and B"), "Two straight-line PPFs for countries A and B", "A flatter PPF means wine is relatively expensive. A gives up 5 cheese per wine, B only 3, so B should make wine and A cheese."];
  return F;
};
