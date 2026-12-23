"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { localize } from "@/lib/i18n";

const vertex = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

/** Folded silk: each fold has one crisp lit edge and falls off softly on the other side. */
const fragment = `
precision highp float;
uniform vec2 size;
uniform float time, scroll, power, dawn;

float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

float fold(vec2 p, float phase, float slope, float amp, float soft){
  float t = time * .16 + phase;
  float edge = slope * p.x + amp * sin(p.x * 1.55 + t) + amp * .45 * sin(p.x * 3.3 - t * .8 + phase * 2.);
  float d = p.y - edge;
  float body = exp(-max(-d, 0.) * soft) * (1. - smoothstep(0., .035, d));
  float sheen = .62 + .38 * sin(p.x * 4.2 + p.y * 3. + t * 1.3);
  return body * sheen;
}

float thread(vec2 p, float phase, float slope, float amp){
  float t = time * .16 + phase;
  float edge = slope * p.x + amp * sin(p.x * 1.55 + t) + amp * .45 * sin(p.x * 3.3 - t * .8 + phase * 2.);
  float d = abs(p.y - edge);
  return exp(-d * 150.) * .5 + exp(-d * 26.) * .12;
}

void main(){
  vec2 uv = gl_FragCoord.xy / size;
  vec2 p = (uv - .5) * vec2(max(size.x / size.y, .9), 1.) * 2.;
  // On first load the light starts low and rises into place.
  p.y += (1. - dawn) * .7;
  float s = scroll * .55;
  float side = cos(s * 1.9);

  // Light gathers at the sides so the middle stays dark for text.
  float x = (uv.x - .5) * 2.;
  float left = smoothstep(.18, 1., -x * side);
  float right = smoothstep(.3, 1.05, x * side);

  float a = fold(p + vec2(0., -.12), s, -.42, .34, 1.7) * left;
  float b = fold(p + vec2(.3, .05), s + 1.7, -.3, .4, 2.6) * left;
  float c = fold(p + vec2(0., .62), s + 3.1, .28, .3, 1.8) * right;
  float line = thread(p + vec2(0., .1), s, -.32, .3) * (.22 + .9 * smoothstep(.3, .95, abs(x)));

  // Wide screens have empty margins to light; on phones text runs edge to edge.
  float wide = smoothstep(.9, 1.5, size.x / size.y);
  float lum = (a * .75 + b * .5 + c * .7) * mix(.8, 1.4, wide * smoothstep(.55, 1., power));
  vec3 deep = vec3(.075, .15, .42);
  vec3 blue = vec3(.337, .522, 1.);
  vec3 silver = vec3(.87, .91, 1.);
  vec3 col = mix(deep, blue, smoothstep(.0, .5, lum));
  col = mix(col, silver, smoothstep(.3, .95, lum)) * lum;
  col += mix(blue, silver, .55) * line;

  col = vec3(.0196, .0235, .0353) + col * power * dawn;
  col += (hash(gl_FragCoord.xy + fract(time)) - .5) / 120.;
  gl_FragColor = vec4(col, 1.);
}`;

/** Fixed light behind every page. The glass panels refract it, so it changes as they scroll past. */
export function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  const home = localize(usePathname(), "en") === "/";
  // Full brightness needs the empty margins of the home page; case studies start with text at the edge.
  const peak = useRef(0.38);
  useEffect(() => {
    peak.current = home ? 0.38 : 0;
  }, [home]);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    const fail = () => canvas.parentElement!.setAttribute("data-flat", "");
    if (!gl) return fail();

    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return fail();
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const uSize = u("size");
    const uTime = u("time");
    const uScroll = u("scroll");
    const uPower = u("power");
    const uDawn = u("dawn");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    const born = performance.now();
    let dawn = 0;
    let scroll = window.scrollY / window.innerHeight;

    function resize() {
      // Soft shapes survive a small buffer, which keeps this cheap on any GPU.
      const scale = Math.min(1, 1100 / window.innerWidth);
      canvas.width = Math.round(window.innerWidth * scale);
      canvas.height = Math.round(window.innerHeight * scale);
      gl!.viewport(0, 0, canvas.width, canvas.height);
      draw(performance.now());
    }

    function draw(now: number) {
      const target = window.scrollY / window.innerHeight;
      scroll += (target - scroll) * (still.matches ? 1 : 0.14);
      const end = document.documentElement.scrollHeight / window.innerHeight - 1;
      // Bright at the top and the bottom of the page, quiet in between.
      const edge = Math.max(1 - scroll / 0.9, 1 - (end - scroll) / 0.9, 0);
      gl!.uniform2f(uSize, canvas.width, canvas.height);
      gl!.uniform1f(uTime, still.matches ? 8 : 8 + now / 1000);
      gl!.uniform1f(uScroll, still.matches ? 0 : scroll);
      gl!.uniform1f(uPower, 0.62 + peak.current * Math.min(edge, 1));
      const t = Math.min(Math.max((now - born) / 2400, 0), 1);
      dawn = still.matches ? 1 : 1 - (1 - t) ** 3;
      gl!.uniform1f(uDawn, dawn);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    }

    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      // Half rate is enough for slow drift; the opening runs at full rate.
      if (dawn === 1 && now - last < 31) return;
      last = now;
      draw(now);
    }

    function start() {
      cancelAnimationFrame(frame);
      if (!still.matches && !document.hidden) frame = requestAnimationFrame(loop);
      else draw(performance.now());
    }

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", start);
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", start);
      still.removeEventListener("change", start);
    };
  }, []);

  // One listener lights the edge of whichever pane is under the pointer.
  useEffect(() => {
    let lit: HTMLElement | null = null;
    const clear = () => {
      lit?.style.removeProperty("--mx");
      lit?.style.removeProperty("--my");
      lit = null;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const pane = (e.target as Element).closest?.<HTMLElement>("[data-lit]") ?? null;
      if (pane !== lit) clear();
      lit = pane;
      if (!pane) return;
      const r = pane.getBoundingClientRect();
      pane.style.setProperty("--mx", `${e.clientX - r.left}px`);
      pane.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      clear();
    };
  }, []);

  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-10 bg-bg data-flat:bg-[radial-gradient(60%_50%_at_0%_30%,rgb(86_133_255/0.25),transparent),radial-gradient(50%_50%_at_100%_90%,rgb(86_133_255/0.2),transparent)]"
    >
      <canvas ref={ref} className="size-full" />
    </div>
  );
}
