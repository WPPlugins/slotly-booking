(() => {
  // bdvb-rt:preact/hooks
  var H = window.BDVB_RT.hooks, useCallback = H.useCallback, useEffect = H.useEffect, useMemo = H.useMemo, useRef = H.useRef, useState = H.useState;

  // bdvb-rt:i18n
  var I = window.BDVB_RT.i18n, t = I.t, parts = I.parts;

  // assets/src/widget/lib/format.js
  var SYMBOLS = { GBP: "\xA3", EUR: "\u20AC", USD: "$" };
  function money(pence, currency = "GBP") {
    let symbol = SYMBOLS[String(currency).toUpperCase()] ?? `${String(currency).toUpperCase()} `, sign = pence < 0 ? "-" : "", abs = Math.abs(pence), amount = abs % 100 === 0 ? Math.round(abs / 100).toLocaleString("en-GB") : (abs / 100).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `${sign}${symbol}${amount}`;
  }
  function dayLabel(date, opts = {}) {
    let d = /* @__PURE__ */ new Date(`${date}T12:00:00Z`);
    return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC", ...opts }).format(d);
  }
  function addDays(date, n) {
    let d = /* @__PURE__ */ new Date(`${date}T12:00:00Z`);
    return d.setUTCDate(d.getUTCDate() + n), d.toISOString().slice(0, 10);
  }

  // assets/src/widget/lib/calendar.js
  var stamp = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  function googleUrl({ title, start, end, location, details }) {
    return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${stamp(start)}/${stamp(end)}`, location, details })}`;
  }
  function outlookUrl({ title, start, end, location, details }) {
    return `https://outlook.live.com/calendar/0/deeplink/compose?${new URLSearchParams({
      path: "/calendar/action/compose",
      rru: "addevent",
      subject: title,
      startdt: new Date(start).toISOString(),
      enddt: new Date(end).toISOString(),
      location,
      body: details
    })}`;
  }
  var esc = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
  function ics({ uid, title, start, end, location, details, now = (/* @__PURE__ */ new Date()).toISOString() }) {
    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Slotly//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${stamp(now)}`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(end)}`,
      `SUMMARY:${esc(title)}`,
      `LOCATION:${esc(location)}`,
      `DESCRIPTION:${esc(details)}`,
      "END:VEVENT",
      "END:VCALENDAR",
      ""
    ].join(`\r
`);
  }

  // bdvb-rt:preact/jsx-runtime
  var J = window.BDVB_RT.jsx, jsx = J.jsx, jsxs = J.jsxs, jsxDEV = J.jsx, Fragment = J.Fragment;

  // assets/src/widget/components/ui.jsx
  function Button({ variant = "primary", loading = !1, children, class: cls = "", ...rest }) {
    return /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        class: `bdvb-btn bdvb-btn--${variant} ${loading ? "is-loading" : ""} ${cls}`,
        "aria-busy": loading ? "true" : void 0,
        ...rest,
        children: [
          loading && /* @__PURE__ */ jsx("span", { class: "bdvb-spinner", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { class: "bdvb-btn__label", children })
        ]
      }
    );
  }
  function LinkButton({ children, ...rest }) {
    return /* @__PURE__ */ jsx("button", { type: "button", class: "bdvb-link", ...rest, children });
  }
  function Alert({ tone = "info", children, action }) {
    return /* @__PURE__ */ jsxs("div", { class: `bdvb-alert bdvb-alert--${tone}`, role: tone === "danger" ? "alert" : "status", children: [
      /* @__PURE__ */ jsx("span", { class: "bdvb-alert__text", children }),
      action
    ] });
  }
  function Skeleton({ lines = 3 }) {
    return /* @__PURE__ */ jsx("div", { class: "bdvb-skeleton", "aria-hidden": "true", children: Array.from({ length: lines }, (_, i) => /* @__PURE__ */ jsx("span", { class: "bdvb-skeleton__line" }, i)) });
  }
  function Loading({ lines }) {
    return /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("span", { class: "bdvb-sr", children: t("loading") }),
      /* @__PURE__ */ jsx(Skeleton, { lines })
    ] });
  }
  var Tick = () => /* @__PURE__ */ jsx("svg", { class: "bdvb-icon", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ jsx("path", { d: "M20 6 9 17l-5-5", fill: "none", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round", "stroke-linejoin": "round" }) }), Chevron = ({ dir = "right" }) => /* @__PURE__ */ jsx("svg", { class: `bdvb-icon bdvb-icon--${dir}`, viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ jsx("path", { d: "m9 18 6-6-6-6", fill: "none", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round", "stroke-linejoin": "round" }) });
  var PATHS = {
    tick: "M20 6 9 17l-5-5",
    arrow: "M5 12h14M13 6l6 6-6 6",
    shield: "M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6zM9 12l2 2 4-4",
    back: "M19 12H5M11 18l-6-6 6-6",
    bag: "M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0",
    pin: "M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
    lock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
    refresh: "M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4",
    mail: "M4 6h16v12H4zM4 7l8 6 8-6",
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
    down: "m6 9 6 6 6-6",
    calendar: "M3 9h18M8 3v4M16 3v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
    card: "M2 10h20M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z",
    spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
    search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3",
    drop: "M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z",
    heart: "M3 12h4l2-4 3 8 2-4h7M20.4 7.6a5 5 0 0 0-8.4-2.2 5 5 0 0 0-8.4 2.2",
    ear: "M7 10a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.6M10 10a2 2 0 0 1 4 0",
    tooth: "M7 3.5c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 8 .4 2.7 1 4.5 2.3 4.5 1.5 0 1.6-4.5 4.7-4.5s3.2 4.5 4.7 4.5c1.3 0 1.9-1.8 2.3-4.5.5-3.5 2-5 2-8 0-2.5-1.5-4.5-4-4.5-2 0-3 1-5 1s-3-1-5-1z",
    sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",
    spine: "M12 3v18M9 5h6M8.5 9h7M8 13h8M8.5 17h7",
    mind: "M9.5 4a4 4 0 0 0-4 4 3.5 3.5 0 0 0-1 6.5A3.5 3.5 0 0 0 9 19.5h.5V4zM14.5 4a4 4 0 0 1 4 4 3.5 3.5 0 0 1 1 6.5 3.5 3.5 0 0 1-4.5 5h-.5V4z",
    car: "M5 16h14M6 16l1.5-5h9L18 16M6 16v3M18 16v3M8 13.5h.01M16 13.5h.01M7.5 11l1-3h7l1 3",
    // Category icons for every business type (lib/icons.js picks one from the category name).
    chat: "M7.9 20A9 9 0 1 0 4 16.1L2 22z",
    steth: "M6 3v5a4 4 0 0 0 8 0V3M10 12v3a5 5 0 0 0 10 0v-2M22 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0z",
    clip: "M9 3h6v3H9zM8 4.5H6V21h12V4.5h-2M9 12h6M9 16h4",
    cross: "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM12 8v8M8 12h8",
    syringe: "M18 2l4 4M19 9 8.7 19.3a2.4 2.4 0 0 1-3.4 0l-.6-.6a2.4 2.4 0 0 1 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6",
    zap: "M13 2 4 14h7l-1 8 9-12h-7z",
    scissors: "M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12",
    palette: "M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.5 3.3A2 2 0 0 1 12 22zM7.5 11.5h.01M10.5 7.5h.01M15.5 8.5h.01",
    razor: "M4 5h16v4H4zM12 9v12M10 21h4",
    polish: "M10 2h4v6h-4zM8 8h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2zM6 14h12",
    hand: "M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15",
    activity: "M3 12h4l3-8 4 16 3-8h4",
    leaf: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.1-6",
    camera: "M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3",
    case: "M4 7h16v13H4zM9 7V4h6v3M4 12h16",
    calc: "M6 2h12v20H6zM9 6h6v3H9zM9 13h.01M12 13h.01M15 13h.01M9 17h.01M12 17h.01M15 17h.01",
    scales: "M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z",
    chart: "M3 20h18M4 16l5-5 4 3 7-7M15 7h5v5",
    book: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20",
    flask: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 15h9",
    cap: "M22 10 12 5 2 10l10 5zM6 12v5c3 2 9 2 12 0v-5M22 10v6",
    dumbbell: "M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"
  }, Icon = ({ name }) => /* @__PURE__ */ jsx("svg", { class: "bdvb-icon", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ jsx("path", { d: PATHS[name] || "", fill: "none", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round", "stroke-linejoin": "round" }) });

  // assets/src/widget/components/Calendar.jsx
  var monthOf = (d) => d.slice(0, 7), WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  function cells(month, today) {
    let iso = (d) => d.toISOString().slice(0, 10), monday = (d) => {
      let x = new Date(d);
      return x.setUTCDate(x.getUTCDate() - (x.getUTCDay() + 6) % 7), x;
    };
    if (today && today.slice(0, 7) === month) {
      let start = monday(/* @__PURE__ */ new Date(`${today}T12:00:00Z`));
      return Array.from({ length: 35 }, (_, i) => {
        let d = new Date(start);
        return d.setUTCDate(d.getUTCDate() + i), iso(d);
      }).map((d) => d < today ? null : d);
    }
    let first = /* @__PURE__ */ new Date(`${month}-01T12:00:00Z`), lead = (first.getUTCDay() + 6) % 7, daysIn = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate(), out = Array.from({ length: lead }, () => null);
    for (let i = 1; i <= daysIn; i++) out.push(`${month}-${String(i).padStart(2, "0")}`);
    return out;
  }
  var shiftMonth = (month, n) => {
    let d = /* @__PURE__ */ new Date(`${month}-01T12:00:00Z`);
    return d.setUTCMonth(d.getUTCMonth() + n), d.toISOString().slice(0, 7);
  }, spanName = (a, b) => {
    let f = (m) => new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${m}-01T12:00:00Z`));
    return `${f(a)} to ${f(b)} ${b.slice(0, 4)}`;
  }, monthName = (month) => new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${month}-01T12:00:00Z`));
  function Calendar({ days, date, onDate, today, earliest, onMore, loadingMore }) {
    let byDate = Object.fromEntries(days.map((d) => [d.date, d])), last = days.length ? days[days.length - 1].date : today, [month, setMonth] = useState(monthOf(date || today)), [dir, setDir] = useState(0), grid = useRef(null);
    useEffect(() => {
      date && monthOf(date) !== month && setMonth(monthOf(date));
    }, [date]);
    let canPrev = month > monthOf(today), go = (n) => {
      let next = shiftMonth(month, n);
      n > 0 && month === monthOf(today) && monthOf(addDays(today, 28)) > next && (next = monthOf(addDays(today, 28))), setDir(n), setMonth(next), n > 0 && onMore && `${next}-31` > last && onMore(addDays(last, 1));
    }, lastKnownMonth = monthOf(last), canNext = !!onMore || month < lastKnownMonth, onKey = (e) => {
      let steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
      if (!(e.key in steps) || !date) return;
      e.preventDefault();
      let d = date;
      for (let i = 0; i < 60; i++)
        if (d = addDays(d, steps[e.key] > 0 ? 1 : -1), !(Math.abs(steps[e.key]) === 7 && i < 6)) {
          if (byDate[d]?.available) break;
          if (d < today || d > last) return;
        }
      byDate[d]?.available && (onDate(d), setTimeout(() => grid.current?.querySelector('[aria-pressed="true"]')?.focus(), 0));
    };
    return /* @__PURE__ */ jsxs("div", { class: "bdvb-cal-month", children: [
      /* @__PURE__ */ jsxs("div", { class: "bdvb-cal-month__head", children: [
        /* @__PURE__ */ jsx("span", { class: "bdvb-cal-month__name", "aria-live": "polite", children: month === monthOf(today) && monthOf(addDays(today, 28)) !== month ? spanName(month, monthOf(addDays(today, 28))) : monthName(month) }),
        /* @__PURE__ */ jsx("button", { type: "button", class: "bdvb-icon-btn", "aria-label": t("date_prev_month"), disabled: !canPrev, onClick: () => go(-1), children: /* @__PURE__ */ jsx(Chevron, { dir: "left" }) }),
        /* @__PURE__ */ jsx("button", { type: "button", class: "bdvb-icon-btn", "aria-label": t("date_next_month"), disabled: !canNext, onClick: () => go(1), children: /* @__PURE__ */ jsx(Chevron, {}) })
      ] }),
      /* @__PURE__ */ jsx("div", { class: "bdvb-cal-month__week", "aria-hidden": "true", children: WEEK.map((w) => /* @__PURE__ */ jsx("span", { children: t(`wd_${w.toLowerCase()}`) || w }, w)) }),
      /* @__PURE__ */ jsx("div", { class: `bdvb-cal-month__grid ${dir > 0 ? "is-next" : dir < 0 ? "is-prev" : ""}`, ref: grid, role: "group", "aria-label": monthName(month), onKeyDown: onKey, children: cells(month, today).map((d, i) => {
        if (!d) return /* @__PURE__ */ jsx("span", {}, `x${i}`);
        let ok = !!byDate[d]?.available, selected = d === date, n = Number(d.slice(8)), otherMonth = d.slice(0, 7) !== month && n === 1;
        return /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            class: `bdvb-cal-day ${ok ? "is-free" : ""} ${selected ? "is-selected" : ""} ${d === today ? "is-today" : ""} ${d === earliest ? "is-earliest" : ""}`,
            disabled: !ok,
            tabIndex: selected || !date && d === earliest ? 0 : -1,
            "aria-pressed": selected ? "true" : "false",
            "aria-label": `${new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${d}T12:00:00Z`))}${ok ? "" : `, ${t("date_no_times")}`}`,
            onClick: () => onDate(d),
            children: [
              otherMonth && /* @__PURE__ */ jsx("span", { class: "bdvb-cal-day__mon", children: new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${d}T12:00:00Z`)) }),
              n
            ]
          },
          d
        );
      }) }, month),
      loadingMore && /* @__PURE__ */ jsx("p", { class: "bdvb-hint", children: t("loading") })
    ] });
  }

  // assets/src/widget/lib/slots.js
  var PERIODS = [
    { key: "morning", until: 12 },
    { key: "afternoon", until: 17 },
    { key: "evening", until: 24 }
  ];
  function groupByPeriod(slots) {
    let groups = PERIODS.map((p) => ({ key: p.key, slots: [] }));
    for (let s of slots) {
      let hour = parseInt(s.time.slice(0, 2), 10), index = PERIODS.findIndex((p) => hour < p.until);
      groups[index].slots.push(s);
    }
    return groups.filter((g) => g.slots.length > 0);
  }

  // assets/src/widget/components/TimeStep.jsx
  var MAX_VISIBLE = 12;
  function SlotList({ slots, earliest, held, holding, onSlot }) {
    let [more, setMore] = useState(!1), visible = more ? slots : slots.slice(0, MAX_VISIBLE), groups = groupByPeriod(visible);
    return /* @__PURE__ */ jsxs("div", { class: "bdvb-slots", children: [
      groups.map((g) => /* @__PURE__ */ jsxs("div", { class: "bdvb-slot-group", children: [
        /* @__PURE__ */ jsx("h3", { class: "bdvb-eyebrow", children: t(g.key) }),
        /* @__PURE__ */ jsx("div", { class: "bdvb-chips", children: g.slots.map((s) => {
          let selected = held?.start === s.start, busy = holding === s.start;
          return /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              class: `bdvb-chip ${selected ? "is-selected" : ""}`,
              "aria-pressed": selected ? "true" : "false",
              "aria-label": selected ? t("selected_time", { time: s.time }) : t("choose_time", { time: s.time }),
              "aria-busy": busy ? "true" : void 0,
              disabled: !!holding,
              onClick: () => onSlot(s),
              children: [
                selected && /* @__PURE__ */ jsx("span", { class: "bdvb-chip__tick", "aria-hidden": "true", children: /* @__PURE__ */ jsx(Tick, {}) }),
                /* @__PURE__ */ jsx("span", { class: "bdvb-chip__time", children: s.time }),
                s.start === earliest && !selected && /* @__PURE__ */ jsx("span", { class: "bdvb-badge", children: t("earliest") })
              ]
            },
            s.start
          );
        }) })
      ] }, g.key)),
      slots.length > MAX_VISIBLE && !more && /* @__PURE__ */ jsx(LinkButton, { onClick: () => setMore(!0), children: t("more_times") })
    ] });
  }

  // assets/src/widget/components/ManageApp.jsx
  var call = (base, path, body) => fetch(base + path, { method: body ? "POST" : "GET", headers: { Accept: "application/json", ...body ? { "Content-Type": "application/json" } : {} }, body: body ? JSON.stringify(body) : void 0, credentials: "same-origin" }).then(async (r) => {
    let d = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(d.message || t("network_error")), { status: r.status });
    return d;
  });
  function ManageApp({ config, token }) {
    let base = config.restUrl, [b, setB] = useState(null), [error, setError] = useState(""), [mode, setMode] = useState(""), [done, setDone] = useState(""), [busy, setBusy] = useState(!1), [slots, setSlots] = useState(null), [date, setDate] = useState(null), [pick, setPick] = useState(null), load = () => call(base, `manage?token=${encodeURIComponent(token)}`).then(setB).catch((e) => setError(e.message));
    if (useEffect(() => {
      let clean = new URL(window.location.href);
      clean.searchParams.delete("bdvb_manage"), history.replaceState(history.state, "", clean.toString()), load();
    }, []), useEffect(() => {
      if (mode !== "change" || !b || slots) return;
      let from = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      call(base, `slots?service=${encodeURIComponent(b.service.slug)}&clinic=${encodeURIComponent(b.clinic.slug)}&from=${from}&to=${addDays(from, 30)}${b.option?.slug ? `&option=${encodeURIComponent(b.option.slug)}` : ""}${b.person?.slug ? `&clinician=${encodeURIComponent(b.person.slug)}` : ""}`).then((d) => {
        setSlots(d), setDate(d.days.find((x) => x.available)?.date || null);
      }).catch((e) => setError(e.message));
    }, [mode]), error && !b)
      return /* @__PURE__ */ jsx("div", { class: "bdvb-app", children: /* @__PURE__ */ jsx(Alert, { tone: "danger", children: error }) });
    if (!b)
      return /* @__PURE__ */ jsx("div", { class: "bdvb-app", children: /* @__PURE__ */ jsx(Loading, { lines: 3 }) });
    let event = {
      uid: `${b.ref}@${window.location.host}`,
      title: `${b.service?.name} (${b.business})`,
      start: b.start,
      end: b.end,
      location: [b.clinic?.name, b.clinic?.address, b.clinic?.postcode].filter(Boolean).join(", "),
      details: `${t("booked_ref")} ${b.ref}`
    }, downloadIcs = () => {
      let a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics(event)], { type: "text/calendar;charset=utf-8" })), a.download = `booking-${b.ref}.ics`, document.body.appendChild(a), a.click(), setTimeout(() => a.remove(), 0);
    }, cancelled = b.status === "cancelled", doCancel = () => {
      setBusy(!0), call(base, "manage/cancel", { token }).then((r) => {
        setDone(r.refunded_pence > 0 ? t("manage_cancelled_refund", { amount: money(r.refunded_pence, b.currency) }) : t("manage_cancelled")), setMode(""), load();
      }).catch((e) => setError(e.message)).finally(() => setBusy(!1));
    }, doChange = () => {
      setBusy(!0), setError(""), call(base, "manage/reschedule", { token, start: pick.start }).then(() => {
        setDone(t("manage_moved", { when: `${dayLabel(pick.date || date)}, ${pick.time}` })), setMode(""), setSlots(null), setPick(null), load();
      }).catch((e) => setError(e.message)).finally(() => setBusy(!1));
    };
    return /* @__PURE__ */ jsx("div", { class: "bdvb-app", children: /* @__PURE__ */ jsxs("section", { class: "bdvb-manage", children: [
      /* @__PURE__ */ jsx("div", { class: `bdvb-done__tick ${cancelled ? "is-off" : ""}`, "aria-hidden": "true", children: cancelled ? /* @__PURE__ */ jsx(Icon, { name: "calendar" }) : /* @__PURE__ */ jsx(Tick, {}) }),
      /* @__PURE__ */ jsx("h2", { class: "bdvb-step-title", children: cancelled ? t("manage_title_cancelled") : t("manage_title", { name: b.first_name }) }),
      done && /* @__PURE__ */ jsx(Alert, { tone: "success", children: done }),
      error && b && /* @__PURE__ */ jsx(Alert, { tone: "danger", children: error }),
      /* @__PURE__ */ jsxs("div", { class: "bdvb-ticket-w", children: [
        /* @__PURE__ */ jsxs("div", { class: "bdvb-ticket-w__when", children: [
          /* @__PURE__ */ jsx("span", { children: dayLabel(b.date) }),
          /* @__PURE__ */ jsx("strong", { children: b.time })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "bdvb-ticket-w__what", children: [
          /* @__PURE__ */ jsx("strong", { children: b.service?.name }),
          /* @__PURE__ */ jsx("span", { children: b.clinic?.name }),
          /* @__PURE__ */ jsx("span", { class: "bdvb-muted", children: [b.clinic?.address, b.clinic?.postcode].filter(Boolean).join(", ") })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { class: "bdvb-muted bdvb-manage__ref", children: [
        t("booked_ref"),
        " ",
        /* @__PURE__ */ jsx("strong", { children: b.ref })
      ] }),
      !cancelled && mode === "" && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsxs("div", { class: "bdvb-manage__grid", children: [
          /* @__PURE__ */ jsxs("a", { class: "bdvb-tile-w", href: b.map_url, target: "_blank", rel: "noopener", children: [
            /* @__PURE__ */ jsx(Icon, { name: "pin" }),
            t("manage_directions")
          ] }),
          /* @__PURE__ */ jsxs("a", { class: "bdvb-tile-w", href: googleUrl(event), target: "_blank", rel: "noopener", children: [
            /* @__PURE__ */ jsx(Icon, { name: "calendar" }),
            t("cal_google")
          ] }),
          /* @__PURE__ */ jsxs("button", { type: "button", class: "bdvb-tile-w", onClick: downloadIcs, children: [
            /* @__PURE__ */ jsx(Icon, { name: "calendar" }),
            t("cal_ics")
          ] }),
          /* @__PURE__ */ jsxs("a", { class: "bdvb-tile-w", href: outlookUrl(event), target: "_blank", rel: "noopener", children: [
            /* @__PURE__ */ jsx(Icon, { name: "calendar" }),
            t("cal_outlook")
          ] })
        ] }),
        b.can_change ? /* @__PURE__ */ jsxs("div", { class: "bdvb-manage__actions", children: [
          /* @__PURE__ */ jsx(Button, { onClick: () => setMode("change"), children: t("manage_change") }),
          /* @__PURE__ */ jsx(Button, { variant: "secondary", onClick: () => setMode("cancel"), children: t("manage_cancel") }),
          /* @__PURE__ */ jsx("p", { class: "bdvb-hint", children: t("manage_policy", { hours: b.notice_hours }) })
        ] }) : /* @__PURE__ */ jsx(Alert, { children: b.phone ? t("manage_too_late", { phone: b.phone }) : t("manage_too_late_nophone") })
      ] }),
      mode === "cancel" && /* @__PURE__ */ jsxs("div", { class: "bdvb-manage__box", children: [
        /* @__PURE__ */ jsx("h3", { class: "bdvb-label-lg", children: t("manage_cancel_q") }),
        /* @__PURE__ */ jsx("p", { children: b.refund_pence > 0 ? t("manage_cancel_refund", { amount: money(b.refund_pence, b.currency) }) : t("manage_cancel_norefund") }),
        /* @__PURE__ */ jsxs("div", { class: "bdvb-manage__actions", children: [
          /* @__PURE__ */ jsx(Button, { loading: busy, onClick: doCancel, children: t("manage_cancel_yes") }),
          /* @__PURE__ */ jsx(LinkButton, { onClick: () => setMode(""), children: t("manage_keep") })
        ] })
      ] }),
      mode === "change" && /* @__PURE__ */ jsxs("div", { class: "bdvb-manage__box", children: [
        /* @__PURE__ */ jsx("h3", { class: "bdvb-label-lg", children: t("manage_change_title") }),
        !slots && /* @__PURE__ */ jsx(Loading, { lines: 3 }),
        slots && !slots.days.some((x) => x.available) && /* @__PURE__ */ jsx(Alert, { children: t("manage_no_times") }),
        slots && slots.days.some((x) => x.available) && /* @__PURE__ */ jsxs("div", { class: "bdvb-picktime", children: [
          /* @__PURE__ */ jsx(Calendar, { days: slots.days, date, onDate: (x) => (setDate(x), setPick(null)), today: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), earliest: slots.next_available?.date }),
          /* @__PURE__ */ jsx("div", { class: "bdvb-picktime__slots", children: /* @__PURE__ */ jsx(SlotList, { slots: slots.days.find((x) => x.date === date)?.slots || [], earliest: slots.next_available?.start, held: pick, holding: null, onSlot: (s) => setPick({ ...s, date }) }, date) })
        ] }),
        /* @__PURE__ */ jsxs("div", { class: "bdvb-manage__actions", children: [
          /* @__PURE__ */ jsx(Button, { loading: busy, disabled: !pick, onClick: doChange, children: pick ? t("manage_change_to", { when: `${dayLabel(date)}, ${pick.time}` }) : t("manage_pick") }),
          /* @__PURE__ */ jsx(LinkButton, { onClick: () => (setMode(""), setPick(null)), children: t("manage_keep") })
        ] })
      ] }),
      cancelled && /* @__PURE__ */ jsx("div", { class: "bdvb-manage__actions", children: /* @__PURE__ */ jsx("a", { class: "bdvb-btn bdvb-btn--primary", href: config.bookingUrl || "/", children: t("manage_book_again") }) }),
      b.phone && /* @__PURE__ */ jsx("p", { class: "bdvb-footnote", children: t("call_us", { phone: b.phone }) })
    ] }) });
  }

  // lite/stubs/steps.jsx
  window.BDVB_STEPS = { ManageApp };
})();
