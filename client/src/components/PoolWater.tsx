import { forwardRef, useEffect, useImperativeHandle, useRef, type RefObject } from "react";
import { useTheme } from "@/components/ThemeProvider";

const MAX_DROPS = 12;

const VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform float uScale, uTime, uNight;
uniform vec3 uBoard;               // x, y, side in CSS px
uniform vec4 uDrops[${MAX_DROPS}]; // x, y, start time, strength

float grout(vec2 cell, float width) {
  vec2 edge = min(fract(cell), 1.0 - fract(cell));
  return 1.0 - smoothstep(0.0, width, min(edge.x, edge.y));
}

float caustic(vec2 p, float t) {
  vec2 i = p;
  float c = 0.0;
  for (int n = 1; n <= 4; n++) {
    float s = t * (1.0 - 2.6 / float(n));
    i = p + vec2(cos(s - i.x) + sin(s + i.y), sin(s - i.y) + cos(s + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + s) * 260.0), p.y / (cos(i.y + s) * 260.0)));
  }
  c = 1.18 - pow(c / 4.0, 1.35);
  return clamp(pow(abs(c), 9.0), 0.0, 1.0);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, gl_FragCoord.y) / uScale;
  p.y = uSize.y - p.y;

  // Slow swell, then a ring for every splash.
  vec2 bend = 1.8 * vec2(
    sin(p.y * 0.023 + uTime * 0.9) + sin(p.x * 0.011 - uTime * 0.6),
    cos(p.x * 0.019 + uTime * 0.8) + sin(p.y * 0.013 + uTime * 0.7));
  float glint = 0.0;
  for (int n = 0; n < ${MAX_DROPS}; n++) {
    vec4 drop = uDrops[n];
    float age = uTime - drop.z;
    if (drop.w <= 0.0 || age < 0.0 || age > 3.5) continue;
    vec2 away = p - drop.xy;
    float r = length(away) + 0.001;
    float ring = r - age * 190.0;
    float wave = sin(ring * 0.13) * exp(-abs(ring) * 0.028) * exp(-age * 1.5) * drop.w;
    bend += away / r * wave * 9.0;
    glint += wave;
  }
  vec2 q = p + bend;

  vec3 water = mix(vec3(0.305, 0.790, 0.850), vec3(0.020, 0.255, 0.415), uNight);
  vec3 line  = mix(vec3(0.420, 0.860, 0.895), vec3(0.035, 0.315, 0.480), uNight);
  vec3 light = mix(vec3(0.955, 0.995, 0.985), vec3(0.690, 0.930, 0.930), uNight);
  vec3 dark  = mix(vec3(0.020, 0.480, 0.640), vec3(0.015, 0.360, 0.530), uNight);
  vec3 trim  = vec3(0.030, 0.190, 0.265);

  vec3 floorColor = mix(water, line, grout(q / 30.0, 0.05) * 0.75);

  vec2 b = (q - uBoard.xy) / uBoard.z * 8.0;
  vec2 outside = max(-b, b - 8.0);
  float edge = max(outside.x, outside.y);
  if (edge < 0.17) floorColor = trim;
  if (edge < 0.0) {
    float odd = mod(floor(b.x) + floor(b.y), 2.0);
    floorColor = mix(light, dark, odd);
    floorColor = mix(floorColor, mix(floorColor, line, 0.45), grout(b * 2.0, 0.035));
  }

  // Sunlight gathers over the board and stays calm behind the text.
  float near = 1.0 - smoothstep(0.0, 4.5, edge);
  float sun = caustic(mod((p + bend * 2.0) / 62.0, 6.2831853) - 250.0, uTime * 0.55 + 20.0);
  floorColor += min(sun, 0.75) * mix(0.07, 0.22, near) * mix(vec3(1.0), vec3(0.45, 0.95, 1.0), uNight);
  floorColor += glint * 0.16;

  // After dark, light the pool from the board outwards.
  float lamp = 1.0 - smoothstep(0.0, 11.0, max(edge, 0.0));
  floorColor *= mix(1.0, mix(0.50, 1.08, lamp), uNight);

  gl_FragColor = vec4(floorColor, 1.0);
}`;

export type PoolHandle = {
  /** Drops a ripple at viewport coordinates. */
  splash: (clientX: number, clientY: number, strength?: number) => void;
};

type PoolWaterProps = {
  boardRef: RefObject<HTMLElement>;
  /** Called once the shader is drawing, so the CSS fallback can step aside. */
  onReady: (ready: boolean) => void;
};

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

const PoolWater = forwardRef<PoolHandle, PoolWaterProps>(({ boardRef, onReady }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drops = useRef(new Float32Array(MAX_DROPS * 4));
  const nextDrop = useRef(0);
  const started = useRef(performance.now());
  const night = useRef(false);
  const redraw = useRef<() => void>(() => {});
  const { theme } = useTheme();

  useImperativeHandle(ref, () => ({
    splash(clientX, clientY, strength = 1) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const box = canvas.getBoundingClientRect();
      const now = (performance.now() - started.current) / 1000;
      drops.current.set(
        [clientX - box.left, clientY - box.top, now, strength],
        nextDrop.current * 4,
      );
      nextDrop.current = (nextDrop.current + 1) % MAX_DROPS;
    },
  }), []);

  useEffect(() => {
    // ThemeProvider sets the class in its own effect, which runs after this one.
    const id = requestAnimationFrame(() => {
      night.current = document.documentElement.classList.contains("dark");
      redraw.current();
    });
    return () => cancelAnimationFrame(id);
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    const program = gl && compile(gl);
    if (!gl || !program) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uSize = uniform("uSize");
    const uScale = uniform("uScale");
    const uTime = uniform("uTime");
    const uNight = uniform("uNight");
    const uBoard = uniform("uBoard");
    const uDrops = uniform("uDrops");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      const pool = canvas.getBoundingClientRect();
      const board = boardRef.current?.getBoundingClientRect();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uScale, scale);
      gl.uniform2f(uSize, canvas.width / scale, canvas.height / scale);
      if (board) gl.uniform3f(uBoard, board.left - pool.left, board.top - pool.top, board.width);
    };

    const draw = () => {
      gl.uniform1f(uTime, still.matches ? 4 : (performance.now() - started.current) / 1000);
      gl.uniform1f(uNight, night.current ? 1 : 0);
      gl.uniform4fv(uDrops, still.matches ? new Float32Array(MAX_DROPS * 4) : drops.current);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = () => {
      draw();
      frame = visible && !still.matches ? requestAnimationFrame(loop) : 0;
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      loop();
    };
    redraw.current = restart;

    const sizes = new ResizeObserver(() => {
      resize();
      restart();
    });
    sizes.observe(canvas);
    if (boardRef.current) sizes.observe(boardRef.current);

    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) restart();
    });
    sight.observe(canvas);

    const lost = () => {
      cancelAnimationFrame(frame);
      visible = false;
      redraw.current = () => {};
      onReady(false);
    };
    canvas.addEventListener("webglcontextlost", lost);
    still.addEventListener("change", restart);

    // Web fonts can shift the board without resizing anything.
    void document.fonts?.ready.then(() => {
      resize();
      restart();
    });
    onReady(true);

    return () => {
      cancelAnimationFrame(frame);
      visible = false;
      redraw.current = () => {};
      sizes.disconnect();
      sight.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      still.removeEventListener("change", restart);
    };
  }, [boardRef, onReady]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
});
PoolWater.displayName = "PoolWater";

export default PoolWater;
