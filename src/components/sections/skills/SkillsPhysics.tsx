"use client";

import { prefersReducedMotion } from "@/lib/motion";
import { useEffect, useRef } from "react";
import "../chapters.css";

type Pill = { label: string; kind: "core" | "skill" | "ai" | "tool" | "feature"; size: "lg" | "md" };

/**
 * Skills fall from the top of the stage one after another, bounce and pile up on the floor.
 * - matter-js is loaded only when the stage is about to scroll into view (no cost before that)
 * - pills are real DOM text (crisp, translatable, selectable by screen readers), moved with transforms
 * - the simulation stops when everything is asleep and while the stage is off screen
 * - mouse can grab and throw pills on desktop; touch keeps normal page scrolling
 * - reduced motion: pills are simply laid out, no physics
 */
export function SkillsPhysics({ pills, hint }: { pills: Pill[]; hint: string }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stageEl = stage.current;
    if (!stageEl) return;
    const el: HTMLDivElement = stageEl;
    if (prefersReducedMotion()) {
      el.dataset.mode = "static";
      return;
    }

    const preventMenu = (e: Event) => e.preventDefault();
    let disposed = false;
    let started = false;
    let visible = false;
    let raf = 0;
    let cleanupWorld: (() => void) | null = null;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-pill]"));

    const start = async () => {
      started = true;
      const Matter = await import("matter-js");
      if (disposed) return;
      const { Engine, Bodies, Composite, Body, Mouse, MouseConstraint, Events, Sleeping, Query } = Matter;
      // collision categories: walls/floor vs pills (a tapped pill rises through the other pills)
      const WALLS = 0x0001;
      const PILLS = 0x0002;

      const engine = Engine.create({ enableSleeping: true });
      engine.gravity.y = 1.1;
      const W = el.clientWidth;
      const H = el.clientHeight;
      const wall = 200;
      // group must be 0: an undefined group makes matter-js treat every body as one "never collide" group
      const wallFilter = { group: 0, category: WALLS, mask: WALLS | PILLS };
      Composite.add(engine.world, [
        Bodies.rectangle(W / 2, H + wall / 2, W * 3, wall, { isStatic: true, collisionFilter: wallFilter }), // floor
        Bodies.rectangle(-wall / 2, H / 2, wall, H * 4, { isStatic: true, collisionFilter: wallFilter }),
        Bodies.rectangle(W + wall / 2, H / 2, wall, H * 4, { isStatic: true, collisionFilter: wallFilter }),
      ]);

      // only as many pills as the stage can hold: their total area stays under ~¾ of the stage,
      // so the pile always sits inside the frame (phones get fewer; the list is ordered by importance)
      const budget = W * H * 0.72; // tuned on a 375px phone: the pile ends ~70px under the stage top
      let used = 0;
      let max = 0;
      for (const node of nodes) {
        used += node.offsetWidth * node.offsetHeight;
        if (used > budget) break;
        max++;
      }
      const items = nodes.slice(0, max).map((node) => {
        const w = node.offsetWidth;
        const h = node.offsetHeight;
        const body = Bodies.rectangle(0, 0, w, h, {
          chamfer: { radius: h / 2 },
          restitution: 0.32,
          friction: 0.35,
          frictionAir: 0.012,
          density: 0.002,
          collisionFilter: { group: 0, category: PILLS, mask: WALLS | PILLS },
        });
        return { node, body, w, h };
      });
      nodes.slice(max).forEach((n) => (n.style.display = "none"));

      // drop them one after another from just above the stage
      let dropped = 0;
      const timers: number[] = [];
      items.forEach((it, i) => {
        timers.push(
          window.setTimeout(() => {
            const x = it.w / 2 + Math.random() * Math.max(1, W - it.w);
            Body.setPosition(it.body, { x, y: -it.h - 20 });
            Body.setAngle(it.body, (Math.random() - 0.5) * 0.6);
            Composite.add(engine.world, it.body);
            it.node.style.visibility = "visible";
            dropped++;
            wake();
          }, i * (W < 640 ? 90 : 70)),
        );
      });

      // press a pill (mouse or touch): on release it jumps up out of the pile and falls back in.
      // the longer the press, the higher the jump (a ring shows it charging)
      const taps = new Map<HTMLElement, { x: number; y: number; t: number }>();
      const CHARGE_MS = 900; // holding this long gives the highest jump
      const onTapStart = (e: PointerEvent) => {
        const node = e.currentTarget as HTMLElement;
        taps.set(node, { x: e.clientX, y: e.clientY, t: performance.now() });
        node.dataset.charging = "";
      };
      const onTapCancel = (e: PointerEvent) => {
        const node = e.currentTarget as HTMLElement;
        taps.delete(node);
        delete node.dataset.charging;
      };
      const onTapEnd = (e: PointerEvent) => {
        const node = e.currentTarget as HTMLElement;
        const start = taps.get(node);
        taps.delete(node);
        delete node.dataset.charging;
        // a drag or a scroll that started on the pill is not a press
        if (!start || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 16) return;
        const it = items.find((i) => i.node === node);
        if (!it) return;
        Sleeping.set(it.body, false);
        // jump high, even from the bottom of the pile: on the way up the pill passes through the
        // others (walls only), then it falls freely and lands back on top of the pile.
        // short press → ~45% of the stage, long press → up to the top: v = √(2·g·h), g per 60 Hz step
        const charge = Math.min(1, (performance.now() - start.t) / CHARGE_MS);
        const g = engine.gravity.y * engine.gravity.scale * (1000 / 60) ** 2;
        const target = H * (0.45 + charge * 0.5) * (0.92 + Math.random() * 0.08);
        const rise = Math.min(it.body.position.y - it.h * 0.5, target);
        Body.setVelocity(it.body, { x: (Math.random() - 0.5) * 4, y: -Math.sqrt(2 * g * Math.max(rise, H * 0.3)) });
        // a little spin, not enough to land upside down
        Body.setAngularVelocity(it.body, (Math.random() - 0.5) * 0.08);
        it.body.collisionFilter.mask = WALLS;
        jumping.add(it);
        // the pills that were resting on it settle into the gap
        items.forEach((o) => o !== it && Sleeping.set(o.body, false));
        delete el.dataset.settled;
        wake();
      };
      // a jumping pill collides with the others again once it is falling and clear of them
      const jumping = new Set<(typeof items)[number]>();
      const landJumpers = () => {
        for (const it of jumping) {
          if (it.body.velocity.y <= 0) continue;
          const others = items.filter((o) => o !== it && o.body.parent === o.body).map((o) => o.body);
          if (Query.collides(it.body, others).length === 0) {
            it.body.collisionFilter.mask = WALLS | PILLS;
            jumping.delete(it);
          }
        }
      };
      items.forEach((it) => {
        it.node.addEventListener("pointerdown", onTapStart);
        it.node.addEventListener("pointerup", onTapEnd);
        it.node.addEventListener("pointercancel", onTapCancel);
        it.node.addEventListener("pointerleave", onTapCancel);
        // phones: a long press must not open the text-selection / context menu
        it.node.addEventListener("contextmenu", preventMenu);
      });

      // mouse drag (desktop only)
      let mc: Matter.MouseConstraint | null = null;
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const mouse = Mouse.create(el);
        // matter-js listens to the wheel on the element; give the wheel back to the page
        const m = mouse as unknown as { mousewheel: EventListener };
        el.removeEventListener("wheel", m.mousewheel);
        el.removeEventListener("mousewheel", m.mousewheel);
        el.removeEventListener("DOMMouseScroll", m.mousewheel);
        mc = MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2, render: { visible: false } } });
        Composite.add(engine.world, mc);
        Events.on(mc, "startdrag", () => {
          el.dataset.dragging = "true";
          wake();
        });
        Events.on(mc, "enddrag", () => delete el.dataset.dragging);
        el.addEventListener("mousemove", wake);
      }

      let running = false;
      function frame() {
        Engine.update(engine, 1000 / 60);
        if (jumping.size) landJumpers();
        for (const it of items) {
          if (it.body.isSleeping) continue; // nothing moved: no style write, no repaint
          const { x, y } = it.body.position;
          it.node.style.transform = `translate3d(${x - it.w / 2}px, ${y - it.h / 2}px, 0) rotate(${it.body.angle}rad)`;
        }
        const settled = dropped === items.length && !jumping.size && items.every((it) => it.body.isSleeping) && !el.dataset.dragging;
        if (settled) {
          // flatten to 2D transforms and drop will-change: frees ~40 GPU layers once the pile rests
          for (const it of items) {
            const { x, y } = it.body.position;
            it.node.style.transform = `translate(${x - it.w / 2}px, ${y - it.h / 2}px) rotate(${it.body.angle}rad)`;
          }
          el.dataset.settled = "true";
        }
        if (settled || !visible) {
          running = false;
          return;
        }
        raf = requestAnimationFrame(frame);
      }
      function wake() {
        delete el.dataset.settled;
        if (mc && el!.dataset.dragging) items.forEach((it) => Sleeping.set(it.body, false));
        if (!running && visible) {
          running = true;
          raf = requestAnimationFrame(frame);
        }
      }
      wake();
      resume = wake;

      cleanupWorld = () => {
        timers.forEach(clearTimeout);
        items.forEach((it) => {
          it.node.removeEventListener("pointerdown", onTapStart);
          it.node.removeEventListener("pointerup", onTapEnd);
          it.node.removeEventListener("pointercancel", onTapCancel);
          it.node.removeEventListener("pointerleave", onTapCancel);
          it.node.removeEventListener("contextmenu", preventMenu);
        });
        cancelAnimationFrame(raf);
        el.removeEventListener("mousemove", wake);
        if (mc) Composite.remove(engine.world, mc);
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      };
    };

    let resume: (() => void) | null = null;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !started) start();
        else if (visible) resume?.();
      },
      { threshold: 0.25 },
    );
    io.observe(el);

    return () => {
      disposed = true;
      io.disconnect();
      cleanupWorld?.();
    };
  }, []);

  return (
    <div className="skills-stage" ref={stage} data-mode="physics">
      <ul className="skills-list">
        {pills.map((p) => (
          <li
            key={p.label}
            data-pill
            data-cursor="hover"
            className={`skill-pill skill-pill--${p.kind} ${p.size === "lg" ? "skill-pill--lg" : ""}`}
          >
            {p.label}
          </li>
        ))}
      </ul>
      <p className="skills-hint" aria-hidden="true">
        {hint}
      </p>
    </div>
  );
}
