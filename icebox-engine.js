/* IceBox engine for ICEberg. Built from v2/pack-engine.js. Do not edit here.
   PackEngine.makeCase(IcePacks, ["hf", "af"], 3, 7) gives one chart and its answer list. */
/* PACK ENGINE, version 2. Build steps 1 to 3 of pack-format-spec.md. No dependencies.
   Knows no medicine except the arithmetic in FORMULAS. Everything else clinical is in the pack it is given.

     PackEngine.resolve(pack, ['hf', 'ckd4'], { seed: 7 })     build one patient from conditions
     PackEngine.plant(pack, ['hf'], [{ rule: 'hfPotassium', then: 'reduce' }], { seed: 7 })
                                                               build a patient who has that problem. Leave out "then" for any answer
     PackEngine.ask(pack, 'hfPotassium', patient, { seed: 7 }) a finished question, up to 4 choices in a shuffled order, or null
     PackEngine.merge([packA, packB])                          { pack, problems }, one pack out of several

     PackEngine.detect(pack, 'hfPotassium', patient)           what a rule says about a patient
     PackEngine.applies(pack, 'hfPotassium', patient)          is this rule meant for this patient at all?
     PackEngine.asked(pack, 'hfPotassium', patient)            false where there is no fair answer, e.g. guidelines disagree
     PackEngine.fair(pack, 'hfPotassium', patient)             both of the above, and enough choices to ask it
     PackEngine.options(pack, 'hfPotassium', patient)          every option, with why it is right or wrong here
     PackEngine.explain(pack, 'hfPotassium', patient)          why the right answer is right
     PackEngine.total(pack, 'pram', patient)                   the points a scoring rule adds up to
     PackEngine.check(pack)                                    { errors, warnings, unfinished }

   How resolve() settles one variable:
     1. The condition with the highest severity that "sets" it wins. The baseline is a condition with severity 0.
     2. Every "shifts" is added on top, and the result is kept inside the variable's domain.
     3. Constraints from rules are required. They may leave the usual range, and that is listed in "stretched",
        but they may not leave a range a real condition sets, or its wider "reach" if it has one. If they cannot be met, "ok" is false and "problems" says why.
     4. A calculated variable is NEVER set directly. A range wanted for it is worked back to one of the variables it is
        calculated from, that one is drawn, and the calculated value is computed last, from the finished patient.

   How plant() works: it reads a rule backwards into constraints, never values, and hands them all to resolve() at once.
   The finished patient is then read forwards again, and is only returned if every rule still says what was asked for. */
(function (root) {
  'use strict';

  // ---------- repeatable random numbers ----------
  function hash(s) { for (var h = 2166136261, i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }
  // Every variable gets its own stream, so adding a condition or a variable does not re-roll the others.
  function stream(seed, name) {
    var s = hash(String(seed) + '|' + name);
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------- ranges, held as whole steps so 5.6 - 0.1 is exactly 5.5 ----------
  var ANY = [-Infinity, Infinity];
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function up(x, m) { return Math.ceil(x * m - 1e-6); }
  function down(x, m) { return Math.floor(x * m + 1e-6); }
  function steps(r, m) { return [up(r.min, m), down(r.max, m)]; }
  function meet(a, b) { return [Math.max(a[0], b[0]), Math.min(a[1], b[1])]; }
  function empty(r) { return r[0] > r[1]; }
  function draw(rand, r) { return r[0] + Math.floor(rand() * (r[1] - r[0] + 1)); }
  function show(r, m) { return r[0] / m + ' to ' + r[1] / m; }
  function shuffle(list, rand) { list = list.slice(); for (var i = list.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)), t = list[i]; list[i] = list[j]; list[j] = t; } return list; }
  function common(a, b) { return a.filter(function (x) { return b.indexOf(x) >= 0; }); }
  function named(list) { return list.map(function (s) { return s.by || 'a constraint'; }).join(' and '); }

  // ---------- formulas for calculated variables ----------
  // "solve" is the input a wanted result is worked back to. The result must only rise, or only fall, as that input rises.
  var FORMULAS = {
    ckdEpi: { needs: 'creatinine, age, sex', count: 3, solve: 0, fn: function (scr, age, sex) {               // CKD-EPI 2021, micromol/L
      var male = sex === 'M', x = scr / 88.4 / (male ? 0.9 : 0.7);
      return 142 * Math.pow(Math.min(x, 1), male ? -0.302 : -0.241) * Math.pow(Math.max(x, 1), -1.2) * Math.pow(0.9938, age) * (male ? 1 : 1.012); } },
    cockcroftGault: { needs: 'creatinine, age, sex, weight', count: 4, solve: 0, fn: function (scr, age, sex, kg) { return (140 - age) * kg * (sex === 'M' ? 1.23 : 1.04) / scr; } },
    percentRise: { needs: 'before, after', count: 2, solve: 0, fn: function (a, b) { return (b - a) / a * 100; } },
    ratio: { needs: 'top, bottom', count: 2, solve: 0, fn: function (a, b) { return a / b; } }
  };
  function inputs(v) { return v.needs.filter(function (x) { return typeof x === 'string'; }); }
  // In whole steps, so a rule judges the same rounded number the student sees.
  function calculate(pack, v, patient) {
    return Math.round(FORMULAS[v.from].fn.apply(null, v.needs.map(function (x) { return typeof x === 'string' ? patient[x] : fact(pack, x.fact).v; })) * Math.pow(10, v.dp || 0));
  }

  // ---------- what the chosen conditions say about each variable ----------
  function baselineId(pack) { return Object.keys(pack.conditions).filter(function (id) { return pack.conditions[id].baseline; })[0] || null; }
  function gather(pack, ids) {
    var base = baselineId(pack), vars = {};
    (base ? [base] : []).concat(ids).forEach(function (id) {
      var decl = pack.conditions[id].vars || {};
      Object.keys(decl).forEach(function (name) {
        var d = decl[name], v = vars[name] = vars[name] || { sets: [], shifts: [], domain: null, values: null, from: null, needs: null, dp: null, notTaking: false };
        if (d.sets) v.sets.push({ by: id, base: id === base, severity: id === base ? 0 : d.severity || 0, to: d.sets, reach: d.reach || d.sets });
        if (d.shifts) v.shifts.push({ by: id, to: d.shifts });
        if (d.domain) v.domain = v.domain ? { min: Math.max(v.domain.min, d.domain.min), max: Math.min(v.domain.max, d.domain.max) } : d.domain;
        if (d.values) v.values = v.values ? common(v.values, d.values) : d.values.slice();
        if (d.from) { v.from = d.from; v.needs = d.needs; }
        if (d.dp != null) v.dp = Math.max(v.dp || 0, d.dp);
        if (d.notTaking) v.notTaking = true;
      });
    });
    return vars;
  }
  function solved(v) { return v.needs[FORMULAS[v.from].solve]; }
  // The other inputs of a calculated variable are settled before the one that gets solved for.
  function order(vars) {
    var out = [], doing = {}, names = Object.keys(vars).sort();
    function visit(n) {
      if (out.indexOf(n) >= 0) return;
      if (doing[n]) throw new Error('Calculated variables go round in a circle at "' + n + '"');
      doing[n] = 1;
      names.forEach(function (d) { var v = vars[d]; if (v.from && solved(v) === n) inputs(v).forEach(function (i) { if (i !== n) visit(i); }); });
      out.push(n);
    }
    names.forEach(function (n) { if (!vars[n].from) visit(n); });
    return out;
  }
  function span(c, m) {                                                       // one constraint as a range of steps
    var r = ANY;
    if (c.atLeast != null) r = meet(r, [up(c.atLeast, m), Infinity]);
    if (c.above != null) r = meet(r, [down(c.above, m) + 1, Infinity]);
    if (c.atMost != null) r = meet(r, [-Infinity, down(c.atMost, m)]);
    if (c.below != null) r = meet(r, [-Infinity, up(c.below, m) - 1]);
    return r;
  }
  // Which steps of the solved variable give a result inside "want"? Found by halving the range, not by trial and error.
  function workBack(pack, v, name, sv, want, patient) {
    var m = Math.pow(10, sv.dp || 0), d = steps(sv.domain, m), p = Object.assign({}, patient);
    function g(x) { p[name] = x / m; return calculate(pack, v, p); }
    function first(test) { var a = d[0], b = d[1] + 1; while (a < b) { var mid = Math.floor((a + b) / 2); if (test(g(mid))) b = mid; else a = mid + 1; } return a; }
    return g(d[1]) >= g(d[0]) ? [first(function (y) { return y >= want[0]; }), first(function (y) { return y > want[1]; }) - 1]
                              : [first(function (y) { return y <= want[1]; }), first(function (y) { return y < want[0]; }) - 1];
  }

  function matches(c, x) {                                                    // one constraint against one listed value
    return (!c.oneOf || c.oneOf.indexOf(x) >= 0) && (!c.not || c.not.indexOf(x) < 0)
      && (c.atLeast == null || x >= c.atLeast) && (c.above == null || x > c.above) && (c.atMost == null || x <= c.atMost) && (c.below == null || x < c.below);
  }
  function listed(pack, ids, key) { var out = []; ids.forEach(function (id) { (pack.conditions[id][key] || []).forEach(function (d) { if (out.indexOf(d) < 0) out.push(d); }); }); return out; }

  // ---------- STEP 1: conditions + constraints -> one patient ----------
  // constraint: { var, atLeast, atMost, above, below, oneOf, not, by }, or { has: 'nsaid', by } or { lacks: 'mra', by }
  function resolve(pack, ids, opts) {
    opts = opts || {};
    var seed = opts.seed == null ? 1 : opts.seed, base = baselineId(pack), wrong = [], got = null;
    ids = ids.filter(function (x, i) { return ids.indexOf(x) === i && x !== base; }).sort();     // the order asked for never matters
    ids.forEach(function (id) { if (!own(pack.conditions, id)) throw new Error('No condition called "' + id + '"'); });
    ids.forEach(function (a) { (pack.conditions[a].excludes || []).forEach(function (b) { if (ids.indexOf(b) >= 0) wrong.push(a + ' and ' + b + ' cannot be in the same patient'); }); });
    var vars = gather(pack, ids), wants = {}, feeds = {};
    var meds = listed(pack, ids, 'meds'), could = meds.concat(listed(pack, ids, 'mayTake')), takes = {};
    // A variable marked "notTaking" names a drug class this patient is not on, so the list and the variable can never disagree.
    var gaps = Object.keys(vars).filter(function (n) { return vars[n].notTaking && vars[n].values; });
    function want(c) { (wants[c.var] = wants[c.var] || []).push(c); }
    (opts.constraints || []).forEach(function (c) {
      var on = own(c, 'has'), drug = on ? c.has : c.lacks; if (c.var) return want(c);
      if (own(takes, drug) && takes[drug].on !== on) return wrong.push(drug + ': ' + named([takes[drug], c]) + ' need it both on and off the medication list');
      if (on && could.indexOf(drug) < 0) return wrong.push(drug + ': none of these conditions list it');
      takes[drug] = { on: on, by: c.by };
      gaps.forEach(function (n) { if (vars[n].values.indexOf(drug) >= 0) want(on ? { 'var': n, not: [drug], by: c.by } : { 'var': n, oneOf: [drug], by: c.by }); });
    });
    Object.keys(wants).forEach(function (n) { if (!own(vars, n)) wrong.push(n + ': none of these conditions declare it'); });
    Object.keys(vars).forEach(function (n) { if (vars[n].from) inputs(vars[n]).forEach(function (i) {
      feeds[i] = 1; if (!own(vars, i)) wrong.push(n + ': calculated from ' + i + ', which none of these conditions declare'); }); });
    if (wrong.length) got = { problems: wrong, stretched: [], patient: {} };
    // A calculated range can be out of reach at one age or weight and fine at another, so those are drawn again before giving up.
    for (var k = 0; !got || (got.retry && k < 100); k++) got = settle(pack, vars, wants, seed, k, feeds);

    Object.keys(takes).forEach(function (d) { if (takes[d].on && meds.indexOf(d) < 0) meds.push(d); });
    meds = meds.filter(function (d) { return !(own(takes, d) && !takes[d].on) && !gaps.some(function (n) { return got.patient[n] === d; }); });
    return { ok: !got.problems.length, problems: got.problems, stretched: got.stretched, conditions: ids, seed: seed,
             patient: got.problems.length ? null : { vars: got.patient, meds: meds, conditions: ids } };           // never hand back a patient that is half right
  }

  function winners(v) { var top = v.sets.reduce(function (m, s) { return Math.max(m, s.severity); }, -1); return v.sets.filter(function (s) { return s.severity === top; }); }
  var TIE = ' at the same severity. Give one a higher severity';

  function settle(pack, vars, wants, seed, k, feeds) {
    var problems = [], stretched = [], patient = {}, retry = false, calc = {};
    Object.keys(vars).forEach(function (name) {                                // what is wanted of each calculated variable
      var v = vars[name], need = wants[name] || []; if (!v.from) return;
      var m = Math.pow(10, v.dp || 0), w = winners(v), hard = w.length > 0 && !w[0].base;
      var set = w.reduce(function (r, s) { return meet(r, steps(s.to, m)); }, ANY), edge = w.reduce(function (r, s) { return meet(r, steps(s.reach, m)); }, ANY);
      var must = need.reduce(function (r, c) { return meet(r, span(c, m)); }, v.domain ? steps(v.domain, m) : ANY);
      if (empty(set)) return problems.push(name + ': ' + named(w) + ' set ranges that do not overlap' + TIE);
      if (empty(must)) return problems.push(name + ': ' + named(need) + ' ask for ranges that do not overlap');
      if (hard) must = meet(must, edge);
      if (empty(must)) return problems.push(name + ': ' + named(need) + ' cannot be met inside ' + show(edge, m) + ', which ' + named(w) + ' sets');
      calc[name] = { must: must, soft: meet(must, set), asked: need.length > 0, by: named(need.concat(hard ? w : [])) };
    });
    if (problems.length) return { problems: problems, stretched: [], patient: {} };

    order(vars).forEach(function (name) {
      if (problems.length) return;
      var v = vars[name], need = wants[name] || [], key = k && feeds[name] ? name + '|try' + k : name, rand = stream(seed, key);
      var win = winners(v), who = named(win), hard = win.length > 0 && !win[0].base, asked = named(need);

      if (v.values) {                                                          // a word, a yes/no, or a short list of doses
        var list = v.values;
        win.forEach(function (s) { list = common(list, s.to.oneOf); });
        if (!list.length) return problems.push(name + ': ' + who + ' set it to different things' + TIE);
        var fits = function (x) { return need.every(function (c) { return matches(c, x); }); };
        var usualList = list.filter(fits), any = hard ? usualList : v.values.filter(fits);
        if (!any.length) return problems.push(name + ': ' + asked + ' leave no allowed value');
        if (!usualList.length) stretched.push(name);
        var from = usualList.length ? usualList : any;
        patient[name] = from[draw(rand, [0, from.length - 1])];
        return;
      }

      if (!win.length) return problems.push(name + ': nothing gives it a starting range');
      var m = Math.pow(10, v.dp || 0), domain = v.domain ? steps(v.domain, m) : ANY;
      var start = win.reduce(function (r, s) { return meet(r, steps(s.to, m)); }, domain);
      if (empty(start)) return problems.push(name + ': ' + who + ' set ranges that do not overlap' + TIE);
      var shifts = v.shifts.map(function (s) { return { by: s.by, to: [Math.round(s.to.min * m), Math.round(s.to.max * m)] }; });
      var back = Object.keys(calc).filter(function (d) { return solved(vars[d]) === name && (isFinite(calc[d].soft[0]) || isFinite(calc[d].soft[1])); });

      if (!need.length && !back.length) {
        var x = draw(rand, start);
        shifts.forEach(function (s) { x += draw(stream(seed, key + '|' + s.by), s.to); });
        patient[name] = Math.min(Math.max(x, domain[0]), domain[1]) / m;
        return;
      }
      function moved(r) { return meet(domain, shifts.reduce(function (r, s) { return [r[0] + s.to[0], r[1] + s.to[1]]; }, r)); }
      var usual = moved(start), room = hard ? moved(win.reduce(function (r, s) { return meet(r, steps(s.reach, m)); }, domain)) : domain;
      var must = need.reduce(function (r, c) { return meet(r, span(c, m)); }, ANY);
      if (empty(must)) return problems.push(name + ': ' + asked + ' ask for ranges that do not overlap');
      if (empty(meet(must, room))) return problems.push(name + ': ' + asked + ' cannot be met inside ' + show(room, m) + (hard ? ', which ' + who + ' sets' : ', its domain'));
      var soft = must;
      back.forEach(function (d) { must = meet(must, workBack(pack, vars[d], name, v, calc[d].must, patient)); soft = meet(soft, workBack(pack, vars[d], name, v, calc[d].soft, patient)); });
      if (empty(meet(must, room))) { retry = true; return problems.push(back.join(' and ') + ': ' + named(back.map(function (d) { return calc[d]; }).concat(need)) + ' cannot be reached by changing ' + name + ' inside ' + show(room, m)); }
      var pick = [meet(soft, usual), meet(soft, room), meet(must, usual), meet(must, room)].filter(function (r) { return !empty(r); })[0], got = draw(rand, pick);
      patient[name] = got / m;
      if ((need.length || back.some(function (d) { return calc[d].asked; })) && (got < usual[0] || got > usual[1])) stretched.push(name);
    });
    if (!problems.length) Object.keys(calc).forEach(function (n) { patient[n] = calculate(pack, vars[n], patient) / Math.pow(10, vars[n].dp || 0); });   // always last
    return { problems: problems, stretched: stretched, patient: patient, retry: retry };
  }

  // ---------- STEP 2: rules as data ----------
  function fact(pack, id) { if (!own(pack.facts, id)) throw new Error('No fact called "' + id + '"'); return pack.facts[id]; }
  function read(patient, name) { if (!own(patient.vars, name)) throw new Error('The patient has no "' + name + '"'); return patient.vars[name]; }
  function num(x) { if (typeof x !== 'number' || !isFinite(x)) throw new Error('Expected a number, got ' + JSON.stringify(x)); return x; }
  var OPS = {
    '>':  function (a, b) { return num(a) >  num(b); },
    '>=': function (a, b) { return num(a) >= num(b); },
    '<':  function (a, b) { return num(a) <  num(b); },
    '<=': function (a, b) { return num(a) <= num(b); },
    '==': function (a, b) { return a === b; }
  };
  function evaluate(pack, node, patient, sum) {
    if (node === null || typeof node !== 'object') return node;
    var keys = Object.keys(node), op = keys[0], a = node[op];
    function go(x) { return evaluate(pack, x, patient, sum); }
    if (keys.length !== 1) throw new Error('One operator at a time, got ' + JSON.stringify(node));
    if (op === 'var') return a === 'score' && sum != null ? sum : read(patient, a);
    if (op === 'fact') return fact(pack, a).v;
    if (op === 'has') return patient.meds.indexOf(a) >= 0;
    if (op === 'lacks') return patient.meds.indexOf(a) < 0;
    if (op === 'condition') { if (!patient.conditions) throw new Error('The patient has no list of conditions'); return patient.conditions.indexOf(a) >= 0; }
    if (op === 'rule') return detect(pack, a, patient);                         // the verdict of another rule
    if (op === 'and') return a.every(go);
    if (op === 'or') return a.some(go);
    if (!own(OPS, op)) throw new Error('Unknown operator "' + op + '"');
    if (!Array.isArray(a) || a.length !== 2) throw new Error('"' + op + '" compares two things');
    return OPS[op](go(a[0]), go(a[1]));
  }

  function rule(pack, id) { if (!own(pack.rules, id)) throw new Error('No rule called "' + id + '"'); return pack.rules[id]; }
  function shape(r) { return r.cases ? (r.score ? 'score' : 'cases') : r.maps ? 'lookup' : own(r, 'then') ? 'fixed' : null; }
  function total(pack, id, patient) { return rule(pack, id).score.reduce(function (n, c) { return n + (evaluate(pack, c.when, patient) ? c.points : 0); }, 0); }
  function judge(pack, id, patient) {                                          // first match wins
    var r = rule(pack, id), s = shape(r);
    if (s === 'fixed') return { then: r.then, because: r.because, sum: null };
    if (s === 'lookup') { var k = read(patient, r.maps); if (!own(r.to, k)) throw new Error(id + ' has no entry for "' + k + '"'); return { then: r.to[k], because: r.because, sum: null }; }
    if (!s) throw new Error(id + ' is not one of the four rule shapes');
    var sum = s === 'score' ? total(pack, id, patient) : null;
    for (var i = 0; i < r.cases.length; i++) if (!r.cases[i].when || evaluate(pack, r.cases[i].when, patient, sum)) return { then: r.cases[i].then, because: r.cases[i].because, sum: sum, line: i, asked: r.cases[i].ask !== false };
    throw new Error(id + ' has no last case to fall back on');
  }
  function detect(pack, id, patient) { return judge(pack, id, patient).then; }
  function asked(pack, id, patient) { return judge(pack, id, patient).asked !== false; }     // false where guidelines disagree or no answer is fair
  function applies(pack, id, patient) { var r = rule(pack, id); return !own(r, 'for') || evaluate(pack, r['for'], patient) === true; }
  var FEWEST = 3;                                                              // with fewer choices than this it is not a fair question
  function fair(pack, id, patient) { return applies(pack, id, patient) && asked(pack, id, patient) && (!rule(pack, id).options || options(pack, id, patient).length >= FEWEST); }
  function verdicts(r) {
    var all = r.cases ? r.cases.map(function (c) { return c.then; }) : r.maps ? Object.keys(r.to).map(function (k) { return r.to[k]; }) : [r.then];
    return all.filter(function (x, i) { return all.indexOf(x) === i; });
  }

  function dpOf(pack, name) { return Object.keys(pack.conditions).reduce(function (d, c) { var v = (pack.conditions[c].vars || {})[name]; return v && v.dp != null ? Math.max(d || 0, v.dp) : d; }, null); }
  function fill(pack, text, patient, j) {
    return text.replace(/\{(?:(fact|var):([^}]+)|score)\}/g, function (all, kind, name) {
      if (!kind) return String(j.sum);
      var x = kind === 'fact' ? fact(pack, name).v : read(patient, name), dp = kind === 'fact' ? fact(pack, name).dp || 0 : dpOf(pack, name);
      return typeof x === 'number' && dp != null ? x.toFixed(dp) : String(x);
    });
  }
  // "why" is one sentence that holds whatever the answer is, or one sentence per answer when it does not.
  function whyFor(o, answer) { return !o || !o.why ? null : typeof o.why === 'string' ? o.why : o.why[answer] || null; }
  // The matched case's own "because" comes first: the same answer can be right for two different reasons.
  function reason(r, j, key) { return key === j.then ? j.because || whyFor((r.options || {})[key], key) : whyFor(r.options[key], j.then); }
  function explain(pack, id, patient) { var j = judge(pack, id, patient), t = reason(rule(pack, id), j, j.then); return t ? fill(pack, t, patient, j) : null; }
  function options(pack, id, patient) {
    var r = rule(pack, id), j = judge(pack, id, patient);
    if (j.asked === false) return [];                                          // a case marked "ask": false has a verdict but no fair question
    return Object.keys(r.options || {}).filter(function (k) { var o = r.options[k]; return k === j.then || !o.when || evaluate(pack, o.when, patient, j.sum); }).map(function (k) {
      var why = reason(r, j, k);
      return { id: k, right: k === j.then, text: fill(pack, r.options[k].text, patient, j), why: why ? fill(pack, why, patient, j) : null };
    });
  }

  // One finished question: the right answer and up to three wrong ones. Same seed, same question.
  function ask(pack, id, patient, opts) {
    opts = opts || {};
    var r = rule(pack, id); if (!r.asks || !r.options || !fair(pack, id, patient)) return null;
    var all = options(pack, id, patient), most = opts.choices || 4, rand = stream(opts.seed == null ? 1 : opts.seed, 'ask|' + id);
    var wrong = shuffle(all.filter(function (o) { return !o.right; }), rand);
    wrong = wrong.filter(function (o) { return o.why; }).concat(wrong.filter(function (o) { return !o.why; })).slice(0, most - 1);      // a wrong option that can explain itself goes first
    var picked = all.filter(function (o) { return o.right || wrong.indexOf(o) >= 0; });
    if (!r.inOrder) picked = shuffle(picked, rand);                             // "inOrder" is for scales such as mild, moderate, severe
    return { rule: id, question: fill(pack, r.asks, patient, judge(pack, id, patient)), answer: picked.map(function (o) { return o.right; }).indexOf(true),
             choices: picked.map(function (o) { return { id: o.id, text: o.text, why: o.why }; }), why: explain(pack, id, patient) };
  }

  // ---------- STEP 3: the planter ----------
  // Works through a list of goals. Where a goal can be met in more than one way, the ways are tried in an order the seed decides,
  // so every branch of an "or" and every reason for an answer comes up. A dead end goes back and tries the next way.
  var FLIP = { '>': '<', '>=': '<=', '<': '>', '<=': '>=', '==': '==' };
  var AS = { '>': ['above', 'atMost'], '>=': ['atLeast', 'below'], '<': ['below', 'atLeast'], '<=': ['atMost', 'above'] };     // what it takes to make each one true, and false
  function search(pack, ids, wants, opts) {
    var vars = gather(pack, ids), rand = stream(opts.seed, 'plant|' + ids.join() + '|' + JSON.stringify(wants)), could = listed(pack, ids, 'meds').concat(listed(pack, ids, 'mayTake')), tries = 0, looks = 0, last = [];
    function room(v) {                                                         // the most this variable could ever be with these conditions
      var win = winners(v), hard = win.length && !win[0].base, m = Math.pow(10, v.dp || 0), r = v.domain ? steps(v.domain, m) : ANY;
      if (v.values) return hard ? win.reduce(function (l, s) { return common(l, s.to.oneOf); }, v.values) : v.values;
      if (hard) { var set = win.reduce(function (x, s) { return meet(x, steps(s.reach, m)); }, ANY); r = meet(r, v.shifts.reduce(function (x, s) { return [x[0] + Math.round(s.to.min * m), x[1] + Math.round(s.to.max * m)]; }, set)); }
      return r;
    }
    function put(o, k, x) { var c = Object.assign({}, o); c[k] = x; return c; }
    function add(st, c) {                                                      // null as soon as something cannot be, so dead ends are found early
      var v = own(vars, c.var) ? vars[c.var] : null; if (!v) { last = [c.var + ': none of these conditions declare it']; return null; }
      var was = own(st.left, c.var) ? st.left[c.var] : room(v), now = v.values ? was.filter(function (x) { return matches(c, x); }) : meet(was, span(c, Math.pow(10, v.dp || 0)));
      if (v.values ? !now.length : empty(now)) { last = [c.var + ': ' + (c.by || 'a constraint') + ' asks for something the conditions or the other problems rule out']; return null; }
      return { list: st.list.concat([c]), left: put(st.left, c.var, now), meds: st.meds, sums: st.sums };
    }
    function drug(st, d, on, by) {
      if (own(st.meds, d)) return st.meds[d] === on ? st : null;
      if (on && could.indexOf(d) < 0) { last = [d + ': none of these conditions list it']; return null; }
      return { list: st.list.concat([on ? { has: d, by: by } : { lacks: d, by: by }]), left: st.left, meds: put(st.meds, d, on), sums: st.sums };
    }
    function known(x) { return x === null || typeof x !== 'object' ? { v: x } : x.fact ? { v: fact(pack, x.fact).v } : null; }
    function any(list, next) { list = shuffle(list, rand); for (var i = 0; i < list.length; i++) { var r = next(list[i]); if (r) return r; } return null; }

    function solve(goals, st) {
      if (!st || tries >= 60/*cases*/ / (opts.hurry || 1)/*end cases*/ || ++looks > 20000) return null;
      if (!goals.length) return finish(st);
      var g = goals[0], rest = goals.slice(1);
      return g.rule ? verdict(g, rest, st) : g.lines ? points(g, rest, st) : g.gates ? gate(g, rest, st) : truth(g, rest, st);
    }
    // { is: expression, want: true or false, by: the rule it is in }
    function truth(g, rest, st) {
      var n = g.is, want = g.want, by = g.by; if (typeof n === 'boolean') return n === want ? solve(rest, st) : null;
      var op = Object.keys(n)[0], a = n[op];
      function each(x) { return { is: x, want: want, by: by }; }
      if (op === 'and' || op === 'or') return (op === 'and') === want ? solve(a.map(each).concat(rest), st) : any(a, function (x) { return solve([each(x)].concat(rest), st); });
      if (op === 'has' || op === 'lacks') return solve(rest, drug(st, a, (op === 'has') === want, by));
      if (op === 'condition') return (ids.indexOf(a) >= 0) === want ? solve(rest, st) : null;
      var x = a[0], y = a[1], k = known(y);
      if (!k && known(x)) { k = known(x); x = y; op = FLIP[op]; } else if (k && known(x)) return OPS[op](known(x).v, k.v) === want ? solve(rest, st) : null;
      if (!k) return solve(rest, st);                                          // one variable against another: left to chance, and checked at the end
/*cases*/      if (x.condition) return OPS[op](ids.indexOf(x.condition) >= 0, k.v) === want ? solve(rest, st) : null;           // "does not have this condition"
/*end cases*/      if (x.rule) return any(verdicts(rule(pack, x.rule)).filter(function (v) { return (v === k.v) === want; }), function (v) { return solve([{ rule: x.rule, then: v }].concat(rest), st); });
      function limit(name) { var c = { 'var': x.var, by: by }; c[name] = k.v; return c; }
      if (x.var === 'score') {
        var ways = op !== '==' ? [limit(AS[op][want ? 0 : 1])] : want ? [{ atLeast: k.v, atMost: k.v }] : [limit('below'), limit('above')];
        return any(ways, function (c) { var r = meet(st.sums[by] || ANY, span(c, 100)); return empty(r) ? null : solve(rest, { list: st.list, left: st.left, meds: st.meds, sums: put(st.sums, by, r) }); });
      }
      if (op !== '==') return solve(rest, add(st, limit(AS[op][want ? 0 : 1])));
      if (own(vars, x.var) && vars[x.var].values) return solve(rest, add(st, want ? { 'var': x.var, oneOf: [k.v], by: by } : { 'var': x.var, not: [k.v], by: by }));
      return want ? solve(rest, add(st, { 'var': x.var, atLeast: k.v, atMost: k.v, by: by })) : any(['below', 'above'], function (s) { return solve(rest, add(st, limit(s))); });
    }
    // { rule: id, then: the answer wanted, or null for any, fair: true when it is going to be asked }
    function verdict(g, rest, st) {
      var id = g.rule, r = rule(pack, id), s = shape(r);
      if (g.then == null) return any(verdicts(r), function (v) { return solve([{ rule: id, then: v, fair: g.fair }].concat(rest), st); });
      if (g.fair && r.options) {                                               // some options are only fair for some patients, so make sure enough of them are: four if possible
        var others = Object.keys(r.options).filter(function (k) { return k !== g.then; }), shut = others.filter(function (k) { return r.options[k].when; }), open = 1 + others.length - shut.length;
        for (var n = 4; n >= FEWEST; n--) { var got = open + shut.length < n ? null : solve([{ rule: id, then: g.then, settled: true }, { gates: shut, need: n - open, by: id }].concat(rest), st); if (got) return got; }
        return null;
      }
      if (s === 'fixed') return r.then === g.then ? solve(rest, st) : null;
      if (s === 'lookup') return any(Object.keys(r.to).filter(function (k) { return r.to[k] === g.then; }), function (k) { return solve(rest, add(st, { 'var': r.maps, oneOf: [k], by: id })); });
      return any(r.cases.map(function (c, i) { return i; }).filter(function (i) { return r.cases[i].then === g.then && !((g.fair || g.settled) && r.cases[i].ask === false); }), function (i) {
        var need = r.cases.slice(0, i).map(function (c) { return { is: c.when, want: false, by: id }; });              // the first match wins, so every earlier case has to miss
        if (r.cases[i].when) need.unshift({ is: r.cases[i].when, want: true, by: id });
        if (s === 'score') need.push({ lines: id, at: 0, sum: 0 });
        return solve(need.concat(rest), s === 'score' ? { list: st.list, left: st.left, meds: st.meds, sums: put(st.sums, id, ANY) } : st);
      });
    }
    // { gates: option names, need: how many of them this patient has to be offered }
    function gate(g, rest, st) {
      if (g.need <= 0) return solve(rest, st);
      return any(g.gates, function (k) { return solve([{ is: rule(pack, g.by).options[k].when, want: true, by: g.by }, { gates: g.gates.filter(function (x) { return x > k; }), need: g.need - 1, by: g.by }].concat(rest), st); });
    }
    // { lines: id, at, sum }: which lines of a score to make true, so the total lands where it has to
    function points(g, rest, st) {
      var lines = rule(pack, g.lines).score, want = st.sums[g.lines], low = g.sum, high = g.sum;
      lines.slice(g.at).forEach(function (l) { if (l.points < 0) low += l.points; else high += l.points; });
      if (empty(meet(want, [Math.round(low * 100), Math.round(high * 100)]))) return null;
      if (g.at === lines.length) return solve(rest, st);
      return any([true, false], function (yes) { return solve([{ is: lines[g.at].when, want: yes, by: g.lines }, { lines: g.lines, at: g.at + 1, sum: g.sum + (yes ? lines[g.at].points : 0) }].concat(rest), st); });
    }
    function finish(st) {
      tries++;
      var r = resolve(pack, ids, { seed: opts.seed, constraints: st.list.concat(opts.constraints || []) }); if (!r.ok) { last = r.problems; return null; }
      var bad = wants.filter(function (w) { try { return !fair(pack, w.rule, r.patient) || (w.then != null && detect(pack, w.rule, r.patient) !== w.then); } catch (e) { return true; } });
      if (bad.length) { last = [bad[0].rule + ': too few fair choices for this patient']; return null; }
      r.planted = wants.map(function (w) { return { rule: w.rule, then: detect(pack, w.rule, r.patient) }; });
      return r;
    }
    var goals = []; wants.forEach(function (w) { var r = rule(pack, w.rule); if (own(r, 'for')) goals.push({ is: r['for'], want: true, by: w.rule }); goals.push({ rule: w.rule, then: w.then, fair: true }); });
    return { got: solve(goals, { list: [], left: {}, meds: {}, sums: {} }), why: last };
  }
  function plant(pack, ids, wants, opts) {
    opts = Object.assign({ seed: 1 }, opts);
    var base = baselineId(pack), problems = [];
    ids = ids.filter(function (x, i) { return ids.indexOf(x) === i && x !== base; }).sort();
    ids.forEach(function (id) { if (!own(pack.conditions, id)) throw new Error('No condition called "' + id + '"'); });
    wants = wants.map(function (w) { return typeof w === 'string' ? { rule: w } : w; });
    function say(w) { return w.rule + (w.then == null ? '' : ' "' + w.then + '"'); }
    wants.forEach(function (w) {
      var r = rule(pack, w.rule), V = verdicts(r); if (w.then == null) return;
      if (V.indexOf(w.then) < 0) problems.push(say(w) + ' is not an answer this rule can give. It can give ' + V.join(', '));
      else if (r.cases && r.cases.every(function (c) { return c.then !== w.then || c.ask === false; })) problems.push(say(w) + ' is never asked, because there is no fair answer');
    });
    if (!problems.length) {
      var s = search(pack, ids, wants, opts); if (s.got) return s.got;
      var who = ids.length ? 'a patient with ' + ids.join(' and ') : 'a healthy patient';                      // say which one is to blame, never return fewer without a word
      wants.forEach(function (w) { var t = search(pack, ids, [w], opts); if (!t.got) problems.push(say(w) + ' cannot be planted in ' + who + (t.why.length ? ' (' + t.why.join('; ') + ')' : '')); });
      if (!problems.length) wants.forEach(function (a, i) { wants.slice(i + 1).forEach(function (b) { if (!search(pack, ids, [a, b], opts).got) problems.push(say(a) + ' and ' + say(b) + ' cannot be true of the same patient'); }); });
      if (!problems.length) problems.push(wants.map(say).join(', ') + ' fit in pairs, but not all together');
    }
    return { ok: false, problems: problems, stretched: [], conditions: ids, seed: opts.seed, patient: null, planted: [] };
  }

  // ---------- several packs as one ----------
  // The same name may be in two packs only if both say exactly the same about it. Baselines are joined variable by variable.
  function merge(packs) {
    packs = packs.filter(function (p, i) { return packs.indexOf(p) === i; });
    var out = { pack: {}, facts: {}, conditions: {}, rules: {} }, from = { facts: {}, conditions: {}, rules: {}, sources: {}, baseline: {}, unit: {}, vars: {} }, problems = [], base = null;
    function text(x) { return x === null || typeof x !== 'object' ? JSON.stringify(x) : Array.isArray(x) ? '[' + x.map(text) + ']' : '{' + Object.keys(x).sort().map(function (k) { return JSON.stringify(k) + ':' + text(x[k]); }) + '}'; }
    function name(p, i) { return (p.pack || {}).id || 'pack ' + (i + 1); }
    function put(to, seen, id, x, who, what) {
      if (!own(to, id)) { to[id] = JSON.parse(JSON.stringify(x)); seen[id] = who; } else if (text(to[id]) !== text(x)) problems.push(what + ' "' + id + '" is in both ' + seen[id] + ' and ' + who + ', and they differ');
    }
    packs.forEach(function (p, i) {
      var who = name(p, i), b = baselineId(p);
      ['facts', 'rules'].forEach(function (t) { Object.keys(p[t]).forEach(function (id) { put(out[t], from[t], id, p[t][id], who, t.slice(0, -1)); }); });
      if (p.sources) { out.sources = out.sources || {}; Object.keys(p.sources).forEach(function (id) { put(out.sources, from.sources, id, p.sources[id], who, 'source'); }); }
      Object.keys(p.conditions).forEach(function (id) {
        var c = p.conditions[id];
        // Two packs may only share a variable through the baseline. "flares" could mean joints in one and lungs in the other.
        if (id !== b) Object.keys(c.vars || {}).forEach(function (n) {
          if (!own(from.vars, n)) from.vars[n] = who;
          else if (from.vars[n] !== who && !packs.some(function (q) { var h = baselineId(q); return h && own(q.conditions[h].vars || {}, n); })) problems.push('variable "' + n + '" is in both ' + from.vars[n] + ' and ' + who + '. If it means the same thing, move it to the shared baseline. If not, rename one');
        });
        Object.keys(c.vars || {}).forEach(function (n) { var u = c.vars[n].unit; if (u == null) return; if (!own(from.unit, n)) from.unit[n] = [u, who]; else if (from.unit[n][0] !== u && from.unit[n][1] !== who) problems.push('variable "' + n + '" is in ' + from.unit[n][0] + ' in ' + from.unit[n][1] + ' and in ' + u + ' in ' + who); });
        if (id !== b) return put(out.conditions, from.conditions, id, c, who, 'condition');
        if (!base) { base = id; out.conditions[id] = Object.assign({}, JSON.parse(JSON.stringify(c)), { vars: {} }); from.conditions[id] = who; }
        Object.keys(c.vars || {}).forEach(function (n) { put(out.conditions[base].vars, from.baseline, n, c.vars[n], who, 'baseline variable'); });
      });
    });
/*cases*/    packs.forEach(function (p) { if (!p.chart) return; if (out.chart) problems.push('only one pack may have a "chart" table'); else out.chart = JSON.parse(JSON.stringify(p.chart)); });
    // chart.with adds details to a condition for full cases only, so the quick questions on the club site stay as they are.
    var extra = (out.chart || {})['with'] || {}; Object.keys(extra).forEach(function (id) {
      var c = out.conditions[id], x = extra[id]; if (!c) return problems.push('chart.with names a condition that is not here: ' + id);
      Object.keys(x.vars || {}).forEach(function (n) { c.vars[n] = Object.assign({}, c.vars[n], x.vars[n]); });
      ['meds', 'mayTake'].forEach(function (k) { if (x[k]) c[k] = (c[k] || []).concat(x[k]); });
    });
/*end cases*/    var info = packs.map(function (p) { return p.pack || {}; });
    out.pack = { id: packs.map(name).join('+'), title: info.map(function (p) { return p.title; }).join(' + '), version: info.map(function (p) { return p.version; }).join('+'), madeFrom: info.map(function (p) { return { id: p.id, version: p.version, reviewedBy: p.reviewedBy || [] }; }) };
    return { pack: problems.length ? null : out, problems: problems };
  }

  // ---------- can every case be reached, and does every option have its reason? ----------
  // Tries patients sitting on and beside every cut-off. A case nobody reaches is dead, e.g. because two facts crossed over.
  function explore(pack, id) {
    var cuts = {}, words = {}, has = {}, hit = {}, seen = {}, rand = stream(1, 'reach|' + id), r = rule(pack, id), gaps = {}, dead = [];
    function cut(n, x) { var s = Math.pow(10, -(dpOf(pack, n) || 0)); cuts[n] = (cuts[n] || []).concat([x - s, x, x + s].map(function (y) { return +y.toFixed(6); })); }
    function walk(n) {
      if (n === null || typeof n !== 'object') return;
      if (Array.isArray(n)) return n.forEach(walk);
      Object.keys(n).forEach(function (op) {
        var a = n[op];
        if (op === 'var') { if (a !== 'score') cuts[a] = cuts[a] || []; return; }
        if (op === 'has' || op === 'lacks') { has[a] = 1; return; }
        if (op === 'condition') return;
        if (op === 'rule') return enter(a);
        if (own(OPS, op) && a[0] && a[1]) { if (a[0].var && a[1].fact && a[0].var !== 'score') cut(a[0].var, fact(pack, a[1].fact).v); if (a[0].fact && a[1].var && a[1].var !== 'score') cut(a[1].var, fact(pack, a[0].fact).v); }
        walk(a);
      });
    }
    function enter(rid) { if (seen[rid]) return; seen[rid] = 1; var q = rule(pack, rid); if (q.maps) walk({ 'var': q.maps }); (q.score || []).concat(q.cases || []).forEach(function (c) { if (c.when) walk(c.when); }); }
    Object.keys(r.options || {}).forEach(function (k) { if (r.options[k].when) walk(r.options[k].when); });
    enter(id);
    Object.keys(cuts).forEach(function (n) { Object.keys(pack.conditions).forEach(function (c) { var v = (pack.conditions[c].vars || {})[n]; if (v && v.values) words[n] = v.values; }); });
    for (var i = 0; i < 4000; i++) {
      var p = { vars: {}, meds: Object.keys(has).filter(function () { return rand() < 0.5; }), conditions: Object.keys(pack.conditions).filter(function () { return rand() < 0.5; }) };
      Object.keys(cuts).forEach(function (n) { var l = words[n] || (cuts[n].length ? cuts[n] : [1]); p.vars[n] = l[Math.floor(rand() * l.length)]; });
      var j = judge(pack, id, p); hit[j.line] = 1;
      if (j.asked !== false && !reason(r, j, j.then)) gaps[id + ': why is "' + j.then + '" right?'] = 1;
      if (j.asked !== false) Object.keys(r.options || {}).forEach(function (k) {
        if (k !== j.then && !reason(r, j, k) && (!r.options[k].when || evaluate(pack, r.options[k].when, p, j.sum))) gaps[id + ': why is "' + k + '" wrong when the answer is "' + j.then + '"?'] = 1;
      });
    }
    (r.cases || []).forEach(function (c, n) { if (!hit[n]) dead.push(n + 1); });
    return { dead: dead, gaps: Object.keys(gaps).sort() };
  }

  // ---------- checks that need no medical knowledge ----------
  // Is it even laid out like a pack? Anything found here would trip up the real checks below.
  function layout(pack) {
    var errors = [];
    function obj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
    function need(ok, m) { if (!ok) errors.push(m); return ok; }
    function names(x, m) { need(x === undefined || (Array.isArray(x) && x.every(function (y) { return typeof y === 'string'; })), m + ' must be a list of names'); }
    function table(x, m, each) { if (need(obj(x), m + ' must be a table')) Object.keys(x).forEach(function (k) { if (need(obj(x[k]), m + ', ' + k + ': must be a table')) each(x[k], m + ', ' + k); }); }
    function text(x, m) { need(x === undefined || x === null || typeof x === 'string', m + ' must be text'); }
    if (!need(obj(pack), 'the pack must be a table')) return errors;
    table(pack.facts, 'facts', function () {});
    table(pack.conditions, 'conditions', function (c, at) {
      names(c.meds, at + ', meds'); names(c.mayTake, at + ', mayTake'); names(c.excludes, at + ', excludes');
      if (c.vars !== undefined || c.baseline) table(c.vars, at + ', vars', function (v, here) {
        need(v.values === undefined || (Array.isArray(v.values) && v.values.length > 0), here + ': values must be a list with something in it');
        need(v.dp === undefined || (typeof v.dp === 'number' && v.dp >= 0 && v.dp <= 6 && v.dp % 1 === 0), here + ': dp must be a small whole number');
        need(v.severity === undefined || typeof v.severity === 'number', here + ': severity must be a number');
        ['sets', 'reach', 'shifts', 'domain'].forEach(function (k) { if (v[k] === undefined || !need(obj(v[k]), here + ', ' + k + ': must be a table')) return; need(v[k].oneOf === undefined || (k === 'sets' && Array.isArray(v[k].oneOf)), here + ', ' + k + ': oneOf must be a list, and only sets can have one'); });
        need(!(v.values && (v.shifts || v.from)), here + ': a variable with a values list cannot also be shifted or calculated');
      });
    });
    table(pack.rules, 'rules', function (r, at) {
      ['label', 'asks', 'because'].forEach(function (k) { text(r[k], at + ', ' + k); }); names(r.facts, at + ', facts');
      ['cases', 'score'].forEach(function (k) { if (r[k] !== undefined && need(Array.isArray(r[k]) && r[k].length > 0, at + ', ' + k + ': must be a list')) r[k].forEach(function (c, i) { if (need(obj(c), at + ', ' + k + ' ' + (i + 1) + ': must be a table')) text(c.because, at + ', ' + k + ' ' + (i + 1) + ', because'); }); });
      if (r.maps !== undefined || r.to !== undefined) { need(typeof r.maps === 'string', at + ', maps: must name a variable'); need(obj(r.to) && Object.keys(r.to).length > 0, at + ', to: must be a table'); }
      if (r.options !== undefined) table(r.options, at + ', options', function (o, here) { if (obj(o.why)) Object.keys(o.why).forEach(function (k) { text(o.why[k], here + ', why ' + k); }); else text(o.why, here + ', why'); });
    });
    return errors;
  }
  // Never throws. A checker that crashes tells an author nothing.
  function check(pack) {
    var errors = layout(pack); if (errors.length) return { errors: errors, warnings: [], unfinished: [] };
    try { return inspect(pack); } catch (e) { return { errors: ['the checks could not be finished: ' + e.message], warnings: [], unfinished: [] }; }
  }
  function inspect(pack) {
    var errors = [], warnings = [], unfinished = [], C = pack.conditions, base = baselineId(pack), declared = {}, offered = {}, ids = Object.keys(C).filter(function (c) { return c !== base; });
    function inBase(n, k) { return !!(base && (C[base].vars[n] || {})[k]); }
    Object.keys(pack.facts).forEach(function (id) {
      var f = pack.facts[id];
      if (typeof f.v !== 'number') errors.push('fact ' + id + ' has no number');
      if (!f.src) warnings.push('fact ' + id + ' has no source');
      if (!f.quote) warnings.push('fact ' + id + ' has no quote from its source');
    });
    Object.keys(C).forEach(function (id) {
      (C[id].meds || []).concat(C[id].mayTake || []).forEach(function (m) { offered[m] = 1; });
      Object.keys(C[id].vars || {}).forEach(function (n) { var d = declared[n] = declared[n] || {}, v = C[id].vars[n]; if (v.from) d.from = 1; if (v.domain) d.domain = 1; });
    });
    if (declared.score) errors.push('"score" is kept for scoring rules, so no variable can use that name');
    Object.keys(C).forEach(function (id) {
      (C[id].excludes || []).forEach(function (x) { if (!own(C, x)) errors.push('condition ' + id + ' excludes "' + x + '", which does not exist'); });
      Object.keys(C[id].vars || {}).forEach(function (n) {
        var d = C[id].vars[n], at = 'condition ' + id + ', ' + n + ': ', calc = !!declared[n].from;
        if (d.from) {
          var f = own(FORMULAS, d.from) ? FORMULAS[d.from] : null;
          if (!f) errors.push(at + 'unknown formula "' + d.from + '"');
          else if (!Array.isArray(d.needs) || d.needs.length !== f.count) errors.push(at + d.from + ' needs ' + f.needs);
          else {
            d.needs.forEach(function (x) {
              if (typeof x !== 'string') { if (!x || !own(pack.facts, x.fact)) errors.push(at + 'needs a fact that does not exist'); }
              else if (!own(declared, x)) errors.push(at + 'calculated from "' + x + '", which no condition declares');
              else if (declared[x].from) errors.push(at + 'calculated from "' + x + '", which is itself calculated');
            });
            var s = d.needs[f.solve]; if (typeof s !== 'string' || !(declared[s] || {}).domain) errors.push(at + 'its ' + f.needs.split(', ')[f.solve] + ' must be a variable with a domain, so a result can be worked back to it');
          }
        }
        if (calc && d.shifts) errors.push(at + 'a calculated variable cannot be shifted. Shift what it is calculated from');
        if (!d.sets && !d.shifts && !d.values && !d.from) errors.push(at + 'needs sets, shifts, values or from');
        if (d.sets && d.shifts) errors.push(at + 'use sets or shifts, not both');
        if (d.sets && d.sets.oneOf && !d.values && !inBase(n, 'values')) errors.push(at + 'oneOf needs a values list');
        if (d.reach && !(d.sets && d.reach.min <= d.sets.min && d.reach.max >= d.sets.max)) errors.push(at + 'reach must be at least as wide as sets');
        ['sets', 'reach', 'shifts', 'domain'].forEach(function (p) { var x = d[p]; if (x && !x.oneOf && !(typeof x.min === 'number' && typeof x.max === 'number' && x.min <= x.max)) errors.push(at + p + ' needs min and max, in that order'); });
        if (d.sets && !calc && !d.sets.oneOf && !d.domain && !inBase(n, 'domain')) errors.push(at + 'no domain');
      });
    });
    if (!errors.length) ids.forEach(function (a, i) {                           // every condition alone, then every pair
      [null].concat(ids.slice(i + 1)).forEach(function (b) {
        if (b && ((C[a].excludes || []).indexOf(b) >= 0 || (C[b].excludes || []).indexOf(a) >= 0)) return;
        for (var s = 1; s <= 5; s++) { var p = resolve(pack, b ? [a, b] : [a], { seed: s }).problems; if (p.length) return errors.push((b ? a + ' + ' + b : a) + ': ' + p.join('; ')); }
      });
    });

    var before = errors.length;
    Object.keys(pack.rules).forEach(function (id) {
      var r = pack.rules[id], s = shape(r), used = {}, bad = function (m) { m = 'rule ' + id + ': ' + m; if (errors.indexOf(m) < 0) errors.push(m); };
      if (!s) return bad('not one of the four rule shapes');
      function needVar(n) { if (!own(declared, n)) bad('reads "' + n + '", which no condition declares'); }
      function needFact(f) { used[f] = 1; if (!own(pack.facts, f)) bad('uses fact "' + f + '", which does not exist'); }
      function circle(at, been) {
        if (at === id) return true; if (been[at] || !own(pack.rules, at)) return false; been[at] = 1;
        return (JSON.stringify(pack.rules[at]).match(/"rule":"[^"]+"/g) || []).some(function (x) { return circle(x.slice(8, -1), been); });
      }
      function walk(n, scored) {
        if (typeof n === 'number') return bad('the number ' + n + ' is typed into "when"');
        if (n === null || typeof n !== 'object') return;
        if (Array.isArray(n)) return bad('a list where a test should be: ' + JSON.stringify(n));
        var keys = Object.keys(n), op = keys[0], a = n[op];
        if (keys.length !== 1) return bad('one operator at a time, got ' + JSON.stringify(n));
        if (op === 'var') { if (a !== 'score') needVar(a); else if (!scored) bad('"score" is read where there is no total yet'); }
        else if (op === 'fact') needFact(a);
        else if (op === 'has' || op === 'lacks') { if (!own(offered, a)) bad('tests for "' + a + '", which is in no condition\'s meds or mayTake'); }
        else if (op === 'condition') { if (!own(C, a)) bad('is for condition "' + a + '", which does not exist'); }
        else if (op === 'rule') { if (!own(pack.rules, a)) bad('asks rule "' + a + '", which does not exist'); else if (circle(a, {})) bad('goes round in a circle through "' + a + '"'); }
        else if (op === 'and' || op === 'or') { if (!Array.isArray(a) || !a.length || a.some(function (x) { return x === null || (typeof x !== 'object' && typeof x !== 'boolean'); })) bad('"' + op + '" needs a list of tests'); else a.forEach(function (x) { walk(x, scored); }); }
        else if (own(OPS, op)) { if (!Array.isArray(a) || a.length !== 2) bad('"' + op + '" compares two things'); else a.forEach(function (x) { walk(x, scored); }); }
        else bad('unknown operator "' + op + '"');
      }
      function words(text, at, dosesAllowed) {
        var plain = text.replace(/\{(fact|var):([^}]+)\}/g, function (_, t, n) { (t === 'fact' ? needFact : needVar)(n); return ''; });
        if (s === 'score') plain = plain.replace(/\{score\}/g, '');
        if (/[{}]/.test(plain)) bad('unknown {} in ' + at);
        if (!dosesAllowed && /(^|[^A-Za-z0-9])\d/.test(plain)) bad('a number is typed into ' + at);
        return plain;
      }

      if (own(r, 'for')) walk(r['for'], false); else warnings.push('rule ' + id + ' does not say who it is for, so anyone can be asked it');
      if (r.cases) {
        (r.score || []).forEach(function (c) { if (typeof c.points !== 'number') bad('a score line has no points'); if (c.when) walk(c.when, false); else bad('a score line has no when'); });
        r.cases.forEach(function (c, i) {
          var last = i === r.cases.length - 1;
          if (!own(c, 'then')) bad('case ' + (i + 1) + ' has no then');
          if (last && c.when) bad('the last case must have no when, so there is always an answer');
          if (!last && !c.when) bad('case ' + (i + 1) + ' has no when, so nothing after it can be reached');
          if (c.when) walk(c.when, s === 'score');
          if (c.because) words(c.because, 'because');
        });
      } else {
        if (s === 'lookup') needVar(r.maps);
        if (r.because) words(r.because, 'because');
      }
      if (r.asks) words(r.asks, 'asks');
      var V = verdicts(r), texts = [];
      if (r.options) {
        Object.keys(r.options).forEach(function (k) {
          var o = r.options[k];
          if (!o || typeof o.text !== 'string') return bad('option "' + k + '" needs a text and a why');
          if (o.when) walk(o.when, s === 'score');
          texts.push(words(o.text, 'option "' + k + '"', true));
          if (typeof o.why === 'string') words(o.why, 'the why of "' + k + '"');
          else Object.keys(o.why || {}).forEach(function (v) { if (V.indexOf(v) < 0) bad('option "' + k + '" explains "' + v + '", which is never the answer'); words(o.why[v], 'the why of "' + k + '"'); });
        });
        V.forEach(function (v) { if (!own(r.options, v) && !(r.cases || []).every(function (c) { return c.then !== v || c.ask === false; })) bad('no option for "' + v + '"'); });
      } else if (r.asks) warnings.push('rule ' + id + ' is asked but has no options');
      // An option's text may hold a dose, but not a typed copy of a number this rule takes from the facts table.
      Object.keys(used).forEach(function (f) { var x = pack.facts[f]; if (x && texts.some(function (t) { return (t.match(/(^|[^A-Za-z0-9.])\d+(\.\d+)?/g) || []).some(function (y) { return y.replace(/^[^\d]/, '') === x.v.toFixed(x.dp || 0); }); })) bad('an option has fact "' + f + '" typed in as a number'); });
      Object.keys(used).forEach(function (f) { if ((r.facts || []).indexOf(f) < 0) bad('uses fact "' + f + '" without listing it'); });
      (r.facts || []).forEach(function (f) { if (!own(used, f)) bad('lists fact "' + f + '" but never uses it'); });
    });
    // Read every rule that says who it is for against one real patient per condition. It may only read what those patients have.
    if (!errors.length) ids.concat(base ? [base] : []).forEach(function (c) {
      var p = resolve(pack, [c], { seed: 1 }).patient; if (!p) return;
      Object.keys(pack.rules).forEach(function (id) { if (own(pack.rules[id], 'for')) try { if (applies(pack, id, p)) { explain(pack, id, p); options(pack, id, p); } } catch (e) { errors.push('rule ' + id + ', for a patient with ' + c + ': ' + e.message); } });
    });
    if (errors.length === before) Object.keys(pack.rules).forEach(function (id) { var e = explore(pack, id); e.dead.forEach(function (n) { errors.push('rule ' + id + ': case ' + n + ' can never be reached'); }); unfinished = unfinished.concat(e.gaps); });
    return { errors: errors, warnings: warnings, unfinished: unfinished };
  }

  // ---------- how a patient reads: "JD, 52-year-old male" and one plain sentence ----------
  var LETTERS = 'ABCDEGHJKLMNPRSTW';
  var NOT_INITIALS = 'AA AC AD AE AK AS BA BC BD BG BJ BM BP BS CA CD CK CP CR CT DM DT DW ED EE EP ES ET GA GB GP HB HC HD HR HS HT JC KG KK LA LD LP MD MG MR MS MT NA NB NG NP NS PA PC PE PH PR PT RA RN RR RT SA SC SE SL SS ST TB TC TG TH TS WC WP WT'.split(' ');
  var WORDS = { ef: 'ejection fraction', creatinineBefore: 'earlier creatinine', egfr: 'eGFR', crcl: 'creatinine clearance', creatinineRisePct: 'creatinine change', sbp: 'systolic blood pressure', dbp: 'diastolic blood pressure', hr: 'heart rate', fev1: 'FEV1', eos: 'eosinophils', ldl: 'LDL', frs: 'Framingham risk', asthmaHistory: 'history of asthma', ascvd: 'cardiovascular disease', strokeRisk: 'high stroke risk',
    acei_arni: 'an ACE inhibitor/ARB/ARNI', betaBlocker: 'a beta blocker', nonSelectiveBb: 'a non-selective beta blocker', dhpCcb: 'a dihydropyridine calcium channel blocker', nonDhpCcb: 'a non-dihydropyridine calcium channel blocker', doac: 'a DOAC', icsFormoterol: 'an ICS-formoterol inhaler', loop: 'a loop diuretic', mra: 'an MRA', nsaid: 'an NSAID', saba: 'a SABA inhaler', tmpSmx: 'TMP-SMX', acetaminophenRegular: 'regular acetaminophen', stJohnsWort: 'St. John\u2019s wort', sglt2: 'an SGLT2 inhibitor', statin: 'a statin', thiazide: 'a thiazide', lama: 'a LAMA inhaler', laba: 'a LABA inhaler' };
  function plain(id) { return own(WORDS, id) ? WORDS[id] : id.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase(); }
  function lower(t) { return /^[A-Z][a-z]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t; }
  function initials(seed) { var r = stream(seed, 'initials'), s; do s = LETTERS[Math.floor(r() * LETTERS.length)] + LETTERS[Math.floor(r() * LETTERS.length)]; while (NOT_INITIALS.indexOf(s) >= 0); return s; }
  function join(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0]; }
  function wording(pack, name) { var w = {}; Object.keys(pack.conditions).forEach(function (c) { var v = (pack.conditions[c].vars || {})[name] || {}; ['unit', 'label', 'drug', 'notTaking'].forEach(function (k) { if (w[k] == null && v[k] != null) w[k] = v[k]; }); }); return w; }
  function phrase(w, name, x, dp) {
    var label = w.label ? lower(w.label) : plain(name), unit = w.unit || '';
    if (x === true) return label.replace(/^is /, '');
    if (x === false) return /^is /.test(label) ? 'not ' + label.slice(3) : 'no ' + label.replace(/^(has|had|takes|uses) /, '');
    if (x === 'none') return 'no ' + label;
    if (x === 1) unit = unit.replace(/^(day|hour|time|point|month|week|year)s\b/, '$1');
    if (typeof x === 'number' && /^(a|per|in|this|last) /.test(unit)) return x + ' ' + (x === 1 ? label.replace(/s$/, '') : label) + ' ' + unit;
    return label + ' ' + (own(WORDS, x) ? WORDS[x] : typeof x === 'number' && dp ? x.toFixed(dp) : x) + (/^%/.test(unit) ? unit : unit ? ' ' + unit : '');
  }
  // names: the variables worth telling. Same seed, same initials. A drug that is missing is never announced, because that would be the answer.
  function introduce(pack, patient, names, seed) {
    var v = patient.vars, who = [initials(seed == null ? 1 : seed)], out = [], facts = [], drugs = {}, seen = {}, sex = v.sex === 'M' ? 'male' : v.sex === 'F' ? 'female' : '';
    var ill = patient.conditions.filter(function (c) { return !pack.conditions[c].baseline; }).map(function (c) { var k = pack.conditions[c]; return k.say != null ? k.say : lower(k.label || plain(c)); }).filter(Boolean);
    if (own(v, 'age')) who.push(v.age + '-year-old' + (sex ? ' ' + sex : '')); else if (sex) who.push(sex);
    var bp = names.indexOf('sbp') >= 0 && names.indexOf('dbp') >= 0 && own(v, 'sbp') && own(v, 'dbp');
    Object.keys(v).forEach(function (n) { var w = wording(pack, n); if (w.drug) { seen[n] = true; drugs[w.drug] = typeof v[n] === 'number' ? lower(w.label || plain(n)) + ' ' + v[n] + ' ' + w.unit : (/^[AEIOU]/i.test(v[n]) ? 'an ' : 'a ') + v[n]; } if (w.notTaking) seen[n] = true; });
    names.forEach(function (n) {
      if (!own(v, n) || seen[n] || n === 'age' || n === 'sex' || (bp && n === 'dbp')) return; seen[n] = true;
      var t = bp && n === 'sbp' ? 'blood pressure ' + v.sbp + '/' + v.dbp + ' mmHg' : phrase(wording(pack, n), n, v[n], dpOf(pack, n));
      if (v[n] === true && ill.some(function (c) { return t.indexOf(c) >= 0; })) return;
      var w = wording(pack, n), dp = dpOf(pack, n), x = v[n], both = bp && n === 'sbp'; out.push(t);
      facts.push({ name: n, label: both ? 'blood pressure' : (w.label ? lower(w.label) : plain(n)).replace(typeof x === 'boolean' ? /^(is|has|had|takes|uses) / : /^$/, ''), unit: both ? 'mmHg' : w.unit || '',
        value: both ? x + '/' + v.dbp : x === true ? 'Yes' : x === false ? 'No' : own(WORDS, x) ? WORDS[x] : typeof x === 'number' && dp ? x.toFixed(dp) : String(x) });
    });
    var t = out.join(', '), m = patient.meds.map(function (d) { return drugs[d] || plain(d); });
    return { facts: facts, who: who.join(', '), has: ill.length ? 'Has ' + join(ill) + '.' : '', meds: m.length ? 'Takes ' + join(m) + '.' : 'Takes no regular medicines.', findings: t ? (/^[a-z][a-z]/.test(t) ? t.charAt(0).toUpperCase() + t.slice(1) : t) + '.' : '' };
  }

/*cases*/  // ---------- full cases, for open-book practice ----------
  // makeCase(pack, ['hf', 'af'], 3, 7) gives one chart and every drug therapy problem (DTP) that is true for it.
  // A problem is any rule answer with a "dtp" entry. Drug names, doses, allergies and history come from the pack's "chart" table.
  // Same pack, conditions, number and seed: same case. This part is left out of the club site.
  var LEVELS = ['high', 'medium', 'low'], CATEGORIES = { Necessity: ['unnecessary drug therapy', 'needs additional therapy'], Effectiveness: ['ineffective drug', 'dose too low'], Safety: ['dose too high', 'adverse drug reaction'], Adherence: ['non-adherence'] };
  function yes(pack, w, p) { return !w || evaluate(pack, w, p) === true; }
  function first(pack, list, p) { return list.filter(function (x) { return yes(pack, x.when, p); })[0]; }
  // A field is one sentence, or a list of { when, text } where the first match wins.
  function say(pack, t, p, meds, who, j) {
    if (Array.isArray(t)) { var f = first(pack, t, p); if (!f) throw new Error('No wording fits this patient'); t = f.text; }
    t = t.replace(/\{who\}/g, who || '').replace(/\{drug:([^}]+)\}/g, function (all, c) { var m = (meds || []).filter(function (x) { return x['class'] === c; })[0]; if (!m) throw new Error('No ' + c + ' on the chart to name'); return m.name; });
    return fill(pack, t, p, j || { sum: '' });
  }
  function medsOf(pack, p, seed) {
    var C = pack.chart, out = [];
    function put(cls, rows) { var r = first(pack, rows, p); if (!r) return; var o = r.pick[Math.floor(stream(seed, 'drug|' + cls)() * r.pick.length)]; out.push({ 'class': cls, name: o[0], dose: fill(pack, o[1], p, { sum: '' }), 'for': o[2] || '' }); }
    p.meds.forEach(function (c) { if (!own(C.drugs, c)) throw new Error('No drug name for "' + c + '"'); var n = out.length; put(c, C.drugs[c]); if (out.length === n) throw new Error('No ' + c + ' fits this patient'); });
    Object.keys(C.also || {}).forEach(function (c) { if (p.meds.indexOf(c) < 0) put(c, C.also[c]); });
    return out;
  }
  function problemsOf(pack, p, meds, who) {
    var out = { dtps: [], fine: [], unsure: [] };
    Object.keys(pack.rules).forEach(function (id) {
      var r = pack.rules[id]; if (!r.dtp || !applies(pack, id, p)) return;
      var j = judge(pack, id, p), d = r.dtp[j.then], t = function (x) { return say(pack, x, p, meds, who, j); };
      var later = first(pack, (pack.chart.defer || []).filter(function (x) { return x.rule === id; }), p); if (later && !later.as) return out.fine.push({ rule: id, text: t(later.text) });
      if (later) { j = { then: later.as, because: later.text, sum: null }; d = r.dtp[j.then]; }
      if (j.asked === false) return out.unsure.push({ rule: id, why: j.because ? fill(pack, j.because, p, j) : '' });
      if (!d) return;
      if (d.fine) return out.fine.push({ rule: id, text: t(d.fine) });
      out.dtps.push({ id: id + '.' + j.then, rule: id, about: d.about, sentence: t(d.sentence), type: d.type, category: d.category, problem: d.problem, label: (d.type === 'actual' ? 'Actual ' : 'Potential ') + d.category.toLowerCase() + ' DTP (' + d.problem + ')',
        priority: { level: d.priority.level, why: t(d.priority.why) }, rank: d.priority.rank, goals: d.goals.map(t), recommendation: t(d.recommendation), alternative: t(d.alternative),
        monitoring: { effect: d.monitoring.effect.map(t), safety: d.monitoring.safety.map(t) }, why: later ? t(later.text) : explain(pack, id, p) || '', basis: d.basis, source: r.src ? { name: r.srcName || r.src, url: r.src } : null, checked: !!r.checkedBy });
    });
    out.dtps.sort(function (a, b) { return a.rank - b.rank || (a.id < b.id ? -1 : 1); });
    return out;
  }
  function chartOf(pack, p, meds, who, seed) {
    var C = pack.chart, v = p.vars, seen = {}, c = { who: who, age: v.age, sex: v.sex, weight: v.weight, conditions: [], meds: meds, allergies: [], history: [], vitals: [], labs: [] };
    p.conditions.forEach(function (id) {
      if (pack.conditions[id].baseline) return; if (!own(C.complaints || {}, id)) return c.conditions.push(pack.conditions[id].label);
      c.history.push(fill(pack, first(pack, C.complaints[id], p).text, p, { sum: '' }));                                 // what the patient says, not the diagnosis
    });
    (C.conditions || []).forEach(function (x) { if (yes(pack, x.when, p) && c.conditions.indexOf(x.text) < 0) c.conditions.push(x.text); });
    if (!c.conditions.length) c.conditions.push('No long-term conditions');
    var al = C.allergies.filter(function (x) { return x.must && yes(pack, x.when, p); }), any = C.allergies.filter(function (x) { return !x.must; });
    c.allergies = al.length ? al.map(function (x) { return x.text; }) : [any[Math.floor(stream(seed, 'allergy')() * any.length)].text];
    C.show.forEach(function (x) {
      (x.vars || [x['var']]).forEach(function (n) { seen[n] = true; });
      if ((x.vars || [x['var']]).some(function (n) { return !own(v, n); }) || !yes(pack, x.when, p)) return;
      var n = x['var'], dp = n && dpOf(pack, n), val = n && v[n];
      if (x.text) return c[x['in']].push(fill(pack, x.text, p, { sum: '' }));
      var row = { id: n, label: x.label, value: x.value ? fill(pack, x.value, p, { sum: '' }) : typeof val === 'number' && dp != null ? val.toFixed(dp) : String(val), unit: x.unit || wording(pack, n).unit || '' };
      if (x.normal) row.normal = typeof x.normal === 'string' ? x.normal : x.normal[v.sex];
      c[x['in']].push(row);
    });
    // Anything a condition brings that the table does not mention is still told, so nothing on the chart is missing.
    var rest = []; p.conditions.forEach(function (id) { if (pack.conditions[id].baseline) return; Object.keys(pack.conditions[id].vars || {}).forEach(function (n) { var w = wording(pack, n); if (!seen[n] && own(v, n) && !pack.conditions[id].vars[n].quiet && !w.drug && !w.notTaking && n !== 'age' && n !== 'weight') { seen[n] = true; rest.push(phrase(w, n, v[n], dpOf(pack, n))); } }); });
    rest.forEach(function (t) { c.history.push(t.charAt(0).toUpperCase() + t.slice(1)); });
    (C.background || []).forEach(function (x, i) { if (yes(pack, x.when, p)) c.history.push(x.pick[Math.floor(stream(seed, 'background|' + i)() * x.pick.length)]); });
    return c;
  }
  // The rule answers that can be planted in these conditions.
  function plantable(pack, ids) {
    var out = [];
    Object.keys(pack.rules).forEach(function (id) {
      var r = pack.rules[id]; if (!r.dtp) return;
      var f = r['for'] || {}, need = (f.and || [f]).map(function (x) { return x.condition; }).filter(Boolean);
      if (need.some(function (c) { return ids.indexOf(c) < 0; }) || !need.length) return;
      Object.keys(r.dtp).forEach(function (t) { if (!r.dtp[t].fine) out.push({ rule: id, then: t }); });
    });
    return out;
  }
  // Why these conditions cannot share one patient, or '' when they can. For greying out a choice before a case is made.
  function cannotMix(pack, ids) {
    var both = function (a, b) { return ids.indexOf(a) >= 0 && ids.indexOf(b) >= 0; }, why = '';
    ((pack.chart || {}).apart || []).forEach(function (x) { if (both(x.pair[0], x.pair[1])) why = why || x.why; });
    ids.forEach(function (a) { (pack.conditions[a].excludes || []).forEach(function (b) { if (ids.indexOf(b) >= 0) why = why || a + ' and ' + b + ' cannot be in the same patient'; }); });
    return why;
  }
  function makeCase(pack, ids, count, seed) {
    if (!pack.chart) throw new Error('This pack has no "chart" table');
    seed = seed == null ? 1 : seed; ids = ids.filter(function (x, i) { return ids.indexOf(x) === i; }).sort();
    ids.forEach(function (id) { if (!own(pack.conditions, id) || pack.conditions[id].baseline) throw new Error('No condition called "' + id + '"'); });
    var no = cannotMix(pack, ids); if (no) return { ok: false, problems: [no], seed: seed, conditions: ids, chart: null, dtps: [], fine: [], planted: [] };
    var pool = plantable(pack, ids), best = null, C = pack.chart, who = initials(seed);
    if (!pool.length) return { ok: false, problems: ['No drug therapy problems are written yet for ' + ids.join(', ')], seed: seed, conditions: ids, chart: null, dtps: [], fine: [], planted: [] };
    for (var i = 0; i < 600; i++) {
      if (i === 150 && best && best.found.dtps.length < count) break;                                                   // planting would have reached the number by now
      var s = seed + '|' + i, rand = stream(s, 'case'), used = {}, want = Math.max(0, count - (i % 3 === 2 ? 1 : 0) - (i % 7 === 6 ? 1 : 0));
      var wants = shuffle(pool, rand).filter(function (w) { if (used[w.rule]) return false; used[w.rule] = true; return true; }).slice(0, want);
      var all = wants.concat(ids.filter(function (c) { return own(C.steady || {}, c); }).map(function (c) { return { rule: C.steady[c] }; }));
      var g = all.length ? search(pack, ids, all, { seed: s, hurry: 20 }).got : resolve(pack, ids, { seed: s }); if (!g || g.ok === false) continue;
      var p = JSON.parse(JSON.stringify(g.patient));
      (C.derive || []).forEach(function (d) { if (own(p.vars, d['var'])) p.vars[d['var']] = evaluate(pack, d.is, p); });
      if ((C.never || []).some(function (x) { return yes(pack, x.when, p); })) continue;
      var meds = medsOf(pack, p, s), found = problemsOf(pack, p, meds, who); if (found.unsure.length) continue;        // sources disagree about this patient, so it is not used
      var off = found.dtps.length - count, cost = off < 0 ? 100 - off : off;
      if (!best || cost < best.cost) best = { cost: cost, p: p, meds: meds, found: found, wants: wants, s: s };
      if (!off) break;
    }
    if (!best) return { ok: false, problems: ['No fair patient found with ' + ids.join(', ')], seed: seed, conditions: ids, chart: null, dtps: [], fine: [], planted: [] };
    var keys = best.found.dtps.map(function (d) { return d.id; }), planted = best.wants.map(function (w) { return w.rule + '.' + w.then; }).filter(function (k) { return keys.indexOf(k) >= 0; });
    best.found.dtps.forEach(function (d) { d.planted = planted.indexOf(d.id) >= 0; });
    return { ok: !best.cost, problems: best.cost ? ['Asked for ' + count + ', the closest fair patient has ' + keys.length] : [], seed: seed, conditions: ids, chart: chartOf(pack, best.p, best.meds, who, best.s), dtps: best.found.dtps, fine: best.found.fine, planted: planted, patient: best.p };
  }
  // Checks the parts that check() does not look at.
  function checkCases(pack) {
    var bad = [];
    function words(at, t, strict) {
      (Array.isArray(t) ? t.map(function (x) { return x.text; }) : [t]).forEach(function (x) {
        if (typeof x !== 'string' || !x) return bad.push(at + ' is empty');
        (x.match(/\{fact:([^}]+)\}/g) || []).forEach(function (m) { if (!own(pack.facts, m.slice(6, -1))) bad.push(at + ' uses an unknown fact ' + m); });
        if (strict && /(^|[\s(])\d/.test(x.replace(/\{[^}]*\}/g, ''))) bad.push(at + ' has a number typed in. Use {fact:} or {var:}');
        if (/\u2014/.test(x)) bad.push(at + ' has an em dash');
      });
      if (Array.isArray(t) && t[t.length - 1].when) bad.push(at + ' needs a last wording with no "when"');
    }
    Object.keys(pack.rules).forEach(function (id) {
      var r = pack.rules[id], V = verdicts(r);
      Object.keys(r.dtp || {}).forEach(function (t) {
        var d = r.dtp[t], at = id + '.' + t; if (V.indexOf(t) < 0) return bad.push(at + ' is not an answer of this rule'); if (d.fine) return words(at + ' fine', d.fine);
        if (!own(CATEGORIES, d.category) || CATEGORIES[d.category].indexOf(d.problem) < 0) bad.push(at + ' has a category and problem that do not go together');
        if (['actual', 'potential'].indexOf(d.type) < 0) bad.push(at + ' must be actual or potential'); if (!own(pack.conditions, d.about)) bad.push(at + ' is about an unknown condition');
        if (!d.priority || LEVELS.indexOf(d.priority.level) < 0 || typeof d.priority.rank !== 'number') return bad.push(at + ' needs a priority'); if (!d.basis) bad.push(at + ' does not say what it is based on');
        words(at + ' sentence', d.sentence, true); words(at + ' priority', d.priority.why, true); words(at + ' recommendation', d.recommendation); words(at + ' alternative', d.alternative);
        if (!d.goals || !d.goals.length) bad.push(at + ' has no goal'); else d.goals.forEach(function (x) { words(at + ' goal', x); });
        if (!d.monitoring || d.monitoring.effect.length !== 2 || d.monitoring.safety.length !== 1) bad.push(at + ' needs 2 effect and 1 safety checks'); else d.monitoring.effect.concat(d.monitoring.safety).forEach(function (x) { words(at + ' monitoring', x); });
      });
    });
    ((pack.chart || {}).apart || []).forEach(function (x) { if (!x.why || x.pair.some(function (c) { return !own(pack.conditions, c); })) bad.push('chart.apart has a pair that is not here, or no reason'); });
    ((pack.chart || {}).defer || []).forEach(function (x) { if (!own(pack.rules, x.rule) || (x.as && !(pack.rules[x.rule].dtp || {})[x.as])) bad.push('chart.defer points to something missing in ' + x.rule); });
    return bad;
  }
/*end cases*/  var API = { resolve: resolve, plant: plant, ask: ask, introduce: introduce, merge: merge, applies: applies, fair: fair, evaluate: evaluate, detect: detect, asked: asked, explain: explain, options: options, total: total, verdicts: verdicts, shape: shape, check: check, FORMULAS: FORMULAS };
/*cases*/  API.makeCase = makeCase; API.cannotMix = cannotMix; API.checkCases = checkCases;
/*end cases*/  root.PackEngine = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
