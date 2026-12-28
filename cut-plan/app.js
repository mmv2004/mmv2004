"use strict";
(() => {
  // src/planner.ts
  var NODE_LIMIT = 5e4;
  var MAX_ROWS = 12;
  var MAX_PIECES = 300;
  function integer(label, value, min, max) {
    if (!Number.isSafeInteger(value) || value < min || value > max) {
      throw new Error(label + " \u2014 \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u043E\u0442 " + min + " \u0434\u043E " + max + ".");
    }
  }
  function code(index) {
    return String.fromCharCode(65 + index);
  }
  function expand({ stock, kerf, keep, rows }) {
    integer("\u0414\u043B\u0438\u043D\u0430 \u0437\u0430\u0433\u043E\u0442\u043E\u0432\u043A\u0438", stock, 1, 1e6);
    integer("\u0428\u0438\u0440\u0438\u043D\u0430 \u043F\u0440\u043E\u043F\u0438\u043B\u0430", kerf, 0, stock);
    integer("\u0414\u0435\u043B\u043E\u0432\u043E\u0439 \u043E\u0441\u0442\u0430\u0442\u043E\u043A", keep, 0, stock);
    integer("\u0427\u0438\u0441\u043B\u043E \u043F\u043E\u0437\u0438\u0446\u0438\u0439", rows.length, 1, MAX_ROWS);
    const pieces = [];
    rows.forEach(({ length, quantity }, index) => {
      const id = code(index);
      integer("\u0414\u043B\u0438\u043D\u0430 " + id, length, 1, stock);
      integer("\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E " + id, quantity, 1, MAX_PIECES);
      if (length < stock && length + kerf > stock) {
        throw new Error(
          "\u0414\u043B\u044F \u0434\u0435\u0442\u0430\u043B\u0438 " + id + " \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u0435\u0441\u0442\u0430 \u043D\u0430 \u043F\u043E\u043B\u043D\u044B\u0439 \u043F\u0440\u043E\u043F\u0438\u043B."
        );
      }
      if (pieces.length + quantity > MAX_PIECES)
        throw new Error("\u041D\u0435 \u0431\u043E\u043B\u0435\u0435 300 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0432 \u043E\u0434\u043D\u043E\u043C \u0437\u0430\u043A\u0430\u0437\u0435.");
      for (let i = 0; i < quantity; i++) pieces.push({ id, length });
    });
    return pieces.sort((a, b) => b.length - a.length);
  }
  function fits(free, cost, kerf) {
    const tail = free - cost;
    return tail === 0 || tail >= kerf;
  }
  function pack(parts, stock, kerf) {
    const capacity = stock + kerf;
    const bound = Math.ceil(
      parts.reduce((v, p) => v + p.length + kerf, 0) / capacity
    );
    const bins = [];
    const free = [];
    for (const p of parts) {
      const cost = p.length + kerf;
      let at = -1;
      free.forEach((space, j) => {
        if (fits(space, cost, kerf) && (at < 0 || space < free[at])) at = j;
      });
      if (at < 0) {
        at = bins.length;
        bins.push([]);
        free.push(capacity);
      }
      free[at] -= cost;
      bins[at].push(p);
    }
    if (bins.length === bound || parts.length > 40)
      return { bins, bound, proven: bins.length === bound };
    let nodes = 0;
    let best = bins;
    const current = [];
    const spaces = [];
    function search(i) {
      if (current.length >= best.length || best.length === bound || ++nodes > NODE_LIMIT)
        return;
      if (i === parts.length) {
        best = current.map((row) => row.slice());
        return;
      }
      const p = parts[i], cost = p.length + kerf;
      const visited = /* @__PURE__ */ new Set();
      for (let j = 0; j < spaces.length; j++) {
        if (nodes > NODE_LIMIT || best.length === bound) return;
        const gap = spaces[j];
        if (visited.has(gap) || !fits(gap, cost, kerf)) continue;
        visited.add(gap);
        spaces[j] -= cost;
        current[j].push(p);
        search(i + 1);
        spaces[j] = gap;
        current[j].pop();
      }
      if (current.length + 1 < best.length) {
        spaces.push(capacity - cost);
        current.push([p]);
        search(i + 1);
        spaces.pop();
        current.pop();
      }
    }
    search(0);
    return {
      bins: best,
      bound,
      proven: best.length === bound || nodes <= NODE_LIMIT
    };
  }
  function plan(request) {
    const { stock, kerf, keep } = request;
    const parts = expand(request);
    const { bins, bound, proven } = pack(parts, stock, kerf);
    const bars = bins.map((pieces) => {
      const length = pieces.reduce((v, p) => v + p.length, 0);
      const exact = length + (pieces.length - 1) * kerf === stock;
      const cuts2 = pieces.length - Number(exact);
      return { pieces, cuts: cuts2, remnant: stock - length - cuts2 * kerf };
    });
    const product = parts.reduce((s, p) => s + p.length, 0);
    const cuts = bars.reduce((s, b) => s + b.cuts, 0);
    const kept = bars.reduce(
      (s, b) => s + (b.remnant >= keep ? b.remnant : 0),
      0
    );
    return {
      bars,
      proven,
      bound,
      product,
      cuts,
      kept,
      scrap: bars.length * stock - product - kept
    };
  }
  function csv(request, result) {
    const rows = [
      "\u0417\u0430\u0433\u043E\u0442\u043E\u0432\u043A\u0430;\u0414\u043B\u0438\u043D\u0430 \u0437\u0430\u0433\u043E\u0442\u043E\u0432\u043A\u0438;\u041F\u043E\u0437\u0438\u0446\u0438\u044F;\u041D\u0430\u0447\u0430\u043B\u043E;\u041A\u043E\u043D\u0435\u0446;\u0414\u043B\u0438\u043D\u0430 \u0434\u0435\u0442\u0430\u043B\u0438;\u041F\u0440\u043E\u043F\u0438\u043B \u043F\u043E\u0441\u043B\u0435 \u0434\u0435\u0442\u0430\u043B\u0438;\u041E\u0441\u0442\u0430\u0442\u043E\u043A \u0432 \u043A\u043E\u043D\u0446\u0435;\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
    ];
    result.bars.forEach((b, index) => {
      let offset = 0;
      b.pieces.forEach((p, i) => {
        const end = offset + p.length;
        const saw = i < b.cuts ? request.kerf : 0;
        const last = i === b.pieces.length - 1;
        rows.push(
          [
            index + 1,
            request.stock,
            p.id,
            offset,
            end,
            p.length,
            saw,
            last ? b.remnant : "",
            last && b.remnant > 0 && b.remnant >= request.keep ? "\u0414\u0430" : ""
          ].join(";")
        );
        offset = end + saw;
      });
    });
    return rows.join("\r\n") + "\r\n";
  }

  // src/app.ts
  var sample = {
    stock: 6e3,
    kerf: 3,
    keep: 400,
    rows: [
      { length: 2300, quantity: 3 },
      { length: 1600, quantity: 3 },
      { length: 1250, quantity: 3 },
      { length: 970, quantity: 4 },
      { length: 675, quantity: 4 }
    ]
  };
  var colors = [
    "#ff9169",
    "#6fc6c3",
    "#f6cc69",
    "#a9bdfa",
    "#b9ce82",
    "#ecadca",
    "#ccaff0",
    "#95d6e0",
    "#ecc6a3",
    "#9ed9ab",
    "#9ab0c7",
    "#f4ac97"
  ];
  var storageKey = "cut-plan-v1";
  var el = (id) => document.getElementById(id);
  var input = (id) => el(id);
  var btn = (id) => el(id);
  var fmt = (n) => n.toLocaleString("ru-RU");
  var editor = el("rows");
  function read() {
    return {
      stock: input("stock").valueAsNumber,
      kerf: input("kerf").valueAsNumber,
      keep: input("keep").valueAsNumber,
      rows: Array.from(editor.children, (row) => {
        const [length, quantity] = row.querySelectorAll("input");
        return { length: length.valueAsNumber, quantity: quantity.valueAsNumber };
      })
    };
  }
  function addRow({ length, quantity }) {
    const row = document.createElement("div");
    row.className = "line";
    row.innerHTML = '<span class="chip"></span><input type="number" min="1" step="1"><input type="number" min="1" step="1"><button class="remove">\xD7</button>';
    const fields = row.querySelectorAll("input");
    fields[0].value = String(length);
    fields[1].value = String(quantity);
    row.querySelector("button").onclick = () => {
      const next = row.nextElementSibling || row.previousElementSibling;
      row.remove();
      recalc();
      next?.querySelector("input")?.focus();
    };
    editor.append(row);
  }
  function show(request) {
    input("stock").value = String(request.stock);
    input("kerf").value = String(request.kerf);
    input("keep").value = String(request.keep);
    editor.replaceChildren();
    request.rows.forEach(addRow);
    recalc();
  }
  function draw(request, result) {
    const { bars, product, kept, cuts, scrap, proven, bound } = result;
    const { stock, kerf, keep } = request;
    const width = (mm) => 100 * mm / stock + "%";
    el("status").textContent = proven ? "\u2713 \u041C\u0438\u043D\u0438\u043C\u0443\u043C \u0437\u0430\u0433\u043E\u0442\u043E\u0432\u043E\u043A" : "\u041D\u0438\u0436\u043D\u044F\u044F \u0433\u0440\u0430\u043D\u0438\u0446\u0430 \xB7 " + bound;
    const ratio = (100 * product / (stock * bars.length)).toLocaleString(
      "ru-RU",
      { maximumFractionDigits: 1 }
    );
    el("numbers").innerHTML = [
      ["\u0417\u0430\u0433\u043E\u0442\u043E\u0432\u043A\u0438", bars.length + " \u0448\u0442."],
      ["\u0412\u044B\u0445\u043E\u0434 \u0434\u0435\u0442\u0430\u043B\u0435\u0439", ratio + " %"],
      ["\u0420\u0435\u0437\u044B", cuts],
      ["\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C, \u043C\u043C", fmt(kept)]
    ].map(
      ([label, v]) => '<div class="metric">' + label + "<b>" + v + "</b></div>"
    ).join("");
    el("heading").textContent = "\u0417\u0430\u0433\u043E\u0442\u043E\u0432\u043A\u0430 " + fmt(stock) + " \xB7 \u043F\u0440\u043E\u043F\u0438\u043B " + kerf;
    el("ruler").innerHTML = Array.from(
      { length: 5 },
      (_, i) => "<span>" + fmt(i * stock / 4) + "</span>"
    ).join("");
    el("bars").replaceChildren();
    for (const [index, b] of bars.entries()) {
      const row = document.createElement("div");
      row.className = "bar";
      const sizes = [];
      const track = document.createElement("div");
      track.className = "track";
      track.setAttribute("aria-hidden", "true");
      for (const [i, p] of b.pieces.entries()) {
        sizes.push(p.id + " " + p.length);
        const item = document.createElement("div");
        item.className = p.length / stock < 0.1 ? "segment narrow" : "segment";
        item.style.width = width(p.length);
        item.style.background = colors[p.id.charCodeAt(0) - 65];
        if (i < b.cuts) item.style.marginRight = width(kerf);
        item.title = p.id + " \xB7 " + p.length + " \u043C\u043C";
        item.innerHTML = '<span class="code">' + p.id + '<span class="value"> ' + p.length + "</span></span>";
        track.append(item);
      }
      if (b.remnant) {
        const tail = document.createElement("div");
        tail.className = b.remnant >= keep ? "hatch" : "waste";
        tail.style.width = width(b.remnant);
        tail.title = "\u041E\u0441\u0442\u0430\u0442\u043E\u043A " + b.remnant + " \u043C\u043C";
        track.append(tail);
      }
      row.innerHTML = '<div class="bar-head"><b>\u2116 ' + (index + 1) + "</b><span>\u041E\u0441\u0442\u0430\u0442\u043E\u043A " + fmt(b.remnant) + " \u043C\u043C</span></div>";
      const list = document.createElement("div");
      list.className = "cut-list";
      list.textContent = sizes.join(" \xB7 ") + " / \u0440\u0435\u0437\u043E\u0432 " + b.cuts;
      row.append(track, list);
      el("bars").append(row);
    }
    const kerfLoss = cuts * kerf;
    el("loss").textContent = "\u041F\u0440\u043E\u043F\u0438\u043B\u044B " + fmt(kerfLoss) + " \u043C\u043C \xB7 \u043E\u0431\u0440\u0435\u0437\u044C " + fmt(scrap - kerfLoss) + " \u043C\u043C";
  }
  function recalc() {
    Array.from(editor.children).forEach((row, i) => {
      const id = code(i);
      const chip = row.querySelector("span");
      chip.textContent = id;
      chip.style.background = colors[i];
      const [length, quantity] = row.querySelectorAll("input");
      length.setAttribute("aria-label", "\u0414\u043B\u0438\u043D\u0430 " + id);
      quantity.setAttribute("aria-label", "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E " + id);
      const remove = row.querySelector("button");
      remove.setAttribute("aria-label", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C " + id);
      remove.disabled = editor.childElementCount <= 1;
    });
    btn("add").disabled = editor.childElementCount >= MAX_ROWS;
    const request = read();
    const error = el("error");
    let valid = false;
    try {
      draw(request, plan(request));
      valid = true;
      try {
        localStorage.setItem(storageKey, JSON.stringify(request));
      } catch {
      }
    } catch (e) {
      el("status").textContent = "";
      error.textContent = e instanceof Error ? e.message : "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B.";
    }
    error.hidden = valid;
    el("plan").hidden = !valid;
    btn("export").disabled = btn("print").disabled = !valid;
  }
  btn("export").onclick = () => {
    const request = read();
    const blob = new Blob(["\uFEFF", csv(request, plan(request))], {
      type: "text/csv;charset=utf-8"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "cut-plan.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1e3);
  };
  btn("print").onclick = () => window.print();
  btn("reset").onclick = () => {
    if (confirm("\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u0437\u0430\u043A\u0430\u0437 \u043F\u0440\u0438\u043C\u0435\u0440\u043E\u043C?")) show(sample);
  };
  btn("add").onclick = () => {
    addRow({
      length: Math.min(input("stock").valueAsNumber || 500, 500),
      quantity: 1
    });
    recalc();
    editor.lastElementChild.querySelector("input").select();
  };
  document.querySelector("aside").addEventListener("input", recalc);
  function initial() {
    try {
      const request = JSON.parse(
        localStorage.getItem(storageKey) || "null"
      );
      plan(request);
      return request;
    } catch {
      return sample;
    }
  }
  show(initial());
})();
