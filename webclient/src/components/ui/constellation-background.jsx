"use client";;
import * as React from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
export function ConstellationBackground({
    particleCount = 64,
    linkDistance = 110,
    color = "#94a3b8",
    speed = 1,
    mouseRadius = 160,
    children,
    className,
    ...props
}) {
    const reducedMotion = useReducedMotion();
    const containerRef = React.useRef(null);
    const canvasRef = React.useRef(null);
    React.useEffect(() => {
        const container = containerRef.current;
        const canvas = canvasRef.current;
        if (!container || !canvas)
            return;
        const ctx = canvas.getContext("2d");
        if (!ctx)
            return;
        const count = Math.max(1, Math.floor(particleCount));
        const rand = mulberry32(count * 9301 + 49297);
        const particles = Array.from({ length: count }, () => {
            const angle = rand() * Math.PI * 2;
            const mag = (0.008 + rand() * 0.018) * speed;
            return {
                nx: rand(),
                ny: rand(),
                vx: Math.cos(angle) * mag,
                vy: Math.sin(angle) * mag,
                r: 0.9 + rand() * 1.6,
                phase: rand() * Math.PI * 2,
                ox: 0,
                oy: 0,
            };
        });
        const xs = new Array(count).fill(0);
        const ys = new Array(count).fill(0);
        let width = 0;
        let height = 0;
        let raf = 0;
        let last = 0;
        let elapsed = 0;
        let visible = false;
        const pointer = { x: 0, y: 0, active: false };
        const maxLinkSq = linkDistance * linkDistance;
        const drawFrame = (dt) => {
            elapsed += dt;
            const ease = Math.min(1, dt * 6);
            for (let i = 0; i < count; i++) {
                const p = particles[i];
                p.nx += p.vx * dt;
                p.ny += p.vy * dt;
                if (p.nx < -0.03)
                    p.nx += 1.06;
                else if (p.nx > 1.03)
                    p.nx -= 1.06;
                if (p.ny < -0.03)
                    p.ny += 1.06;
                else if (p.ny > 1.03)
                    p.ny -= 1.06;
                const bx = p.nx * width;
                const by = p.ny * height;
                let tx = 0;
                let ty = 0;
                if (pointer.active) {
                    const dx = pointer.x - bx;
                    const dy = pointer.y - by;
                    const d = Math.hypot(dx, dy);
                    if (d < mouseRadius) {
                        const falloff = 1 - d / mouseRadius;
                        tx = dx * 0.35 * falloff;
                        ty = dy * 0.35 * falloff;
                    }
                }
                p.ox += (tx - p.ox) * ease;
                p.oy += (ty - p.oy) * ease;
                xs[i] = bx + p.ox;
                ys[i] = by + p.oy;
            }
            ctx.clearRect(0, 0, width, height);
            ctx.lineWidth = 1;
            ctx.strokeStyle = color;
            ctx.fillStyle = color;
            for (let i = 0; i < count; i++) {
                for (let j = i + 1; j < count; j++) {
                    const dx = xs[i] - xs[j];
                    const dy = ys[i] - ys[j];
                    const d2 = dx * dx + dy * dy;
                    if (d2 > maxLinkSq)
                        continue;
                    ctx.globalAlpha = (1 - Math.sqrt(d2) / linkDistance) * 0.4;
                    ctx.beginPath();
                    ctx.moveTo(xs[i], ys[i]);
                    ctx.lineTo(xs[j], ys[j]);
                    ctx.stroke();
                }
            }
            if (pointer.active) {
                for (let i = 0; i < count; i++) {
                    const dx = pointer.x - xs[i];
                    const dy = pointer.y - ys[i];
                    const d = Math.hypot(dx, dy);
                    if (d >= mouseRadius)
                        continue;
                    ctx.globalAlpha = (1 - d / mouseRadius) * 0.55;
                    ctx.beginPath();
                    ctx.moveTo(pointer.x, pointer.y);
                    ctx.lineTo(xs[i], ys[i]);
                    ctx.stroke();
                }
            }
            for (let i = 0; i < count; i++) {
                const p = particles[i];
                ctx.globalAlpha = 0.55 + 0.35 * Math.sin(elapsed * 1.4 + p.phase);
                ctx.beginPath();
                ctx.arc(xs[i], ys[i], p.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        };
        const resize = () => {
            const rect = container.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.max(1, Math.round(width * dpr));
            canvas.height = Math.max(1, Math.round(height * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            drawFrame(0);
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(container);
        if (reducedMotion) {
            return () => ro.disconnect();
        }
        const loop = (t) => {
            if (!visible)
                return;
            const dt = last === 0 ? 0.016 : Math.min((t - last) / 1000, 0.05);
            last = t;
            drawFrame(dt);
            raf = requestAnimationFrame(loop);
        };
        const io = new IntersectionObserver((entries) => {
            const nowVisible = entries[0]?.isIntersecting ?? true;
            if (nowVisible && !visible) {
                visible = true;
                last = 0;
                raf = requestAnimationFrame(loop);
            }
            else if (!nowVisible && visible) {
                visible = false;
                cancelAnimationFrame(raf);
            }
        }, { threshold: 0 });
        io.observe(container);
        const onPointerMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
            pointer.active = true;
        };
        const onPointerLeave = () => {
            pointer.active = false;
        };
        container.addEventListener("pointermove", onPointerMove);
        container.addEventListener("pointerleave", onPointerLeave);
        return () => {
            visible = false;
            cancelAnimationFrame(raf);
            io.disconnect();
            ro.disconnect();
            container.removeEventListener("pointermove", onPointerMove);
            container.removeEventListener("pointerleave", onPointerLeave);
        };
    }, [particleCount, linkDistance, color, speed, mouseRadius, reducedMotion]);
    return (<div ref={containerRef} className={cn("relative overflow-hidden", className)} {...props}>
      
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full"/>
      {children != null && <div className="relative z-10">{children}</div>}
    </div>);
}
