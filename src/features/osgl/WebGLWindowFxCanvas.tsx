import React, { useEffect, useRef } from 'react';
import type { WindowMinimizeAnimation } from './types';
import { extractGradientStops } from './windowHeaderStyle';

function parseCssColorToRgb(color: string, fallback: [number, number, number]): [number, number, number] {
  const c = color.trim();
  if (c.startsWith('#')) {
    const hex = c.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16) / 255,
        parseInt(hex[1] + hex[1], 16) / 255,
        parseInt(hex[2] + hex[2], 16) / 255,
      ];
    }
    if (hex.length >= 6) {
      return [
        parseInt(hex.slice(0, 2), 16) / 255,
        parseInt(hex.slice(2, 4), 16) / 255,
        parseInt(hex.slice(4, 6), 16) / 255,
      ];
    }
  }
  const rgbMatch = c.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgbMatch) {
    return [
      Math.min(1, Number(rgbMatch[1]) / 255),
      Math.min(1, Number(rgbMatch[2]) / 255),
      Math.min(1, Number(rgbMatch[3]) / 255),
    ];
  }
  return fallback;
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_progress;
  uniform float u_mode;
  uniform float u_intensity;
  uniform vec3 u_colorA;
  uniform vec3 u_colorB;

  void main() {
    vec2 uv = v_uv;
    float p = clamp(u_progress, 0.0, 1.0);
    float inten = clamp(u_intensity, 0.2, 1.6);

    if (u_mode < 0.5) {
      // Mode 0: Launch Preloader liquid aurora + radial energy wave
      vec2 center = vec2(0.5, 0.5);
      float dist = distance(uv, center);
      float wave = sin(dist * 14.0 - p * 8.0 * inten) * 0.5 + 0.5;
      float glow = smoothstep(0.65, 0.0, dist) * (0.28 + 0.22 * wave);
      float diag = clamp(uv.x * 0.6 + (1.0 - uv.y) * 0.4 + 0.12 * sin(p * 6.28 + uv.y * 4.0), 0.0, 1.0);
      vec3 col = mix(u_colorA, u_colorB, diag);
      col += vec3(0.22, 0.25, 0.30) * glow * inten;
      float alpha = (1.0 - smoothstep(0.72, 1.0, p)) * 0.96;
      gl_FragColor = vec4(col, alpha);
      return;
    }

    // Minimize Modes: 1=genie, 2=scale, 3=slide, 4=suck
    vec2 mUv = uv;
    float mask = 1.0;

    if (u_mode < 1.5) {
      // Genie funnel warp toward bottom center
      float squeeze = mix(1.0, 0.22 + 0.78 * (1.0 - uv.y), p * inten);
      mUv.x = (uv.x - 0.5) / max(0.15, squeeze) + 0.5;
      float dropY = uv.y + p * 0.45 * inten;
      float inX = step(0.0, mUv.x) * step(mUv.x, 1.0);
      float inY = step(0.0, dropY) * step(dropY, 1.0);
      mask = inX * inY * (1.0 - smoothstep(0.55, 1.0, p));
    } else if (u_mode < 2.5) {
      // Scale implosion
      float s = mix(1.0, 0.35, p);
      vec2 scaled = (uv - 0.5) / s + 0.5;
      mask = step(0.0, scaled.x) * step(scaled.x, 1.0) * step(0.0, scaled.y) * step(scaled.y, 1.0);
      mask *= (1.0 - smoothstep(0.45, 1.0, p));
    } else if (u_mode < 3.5) {
      // Slide down motion trail
      float yShift = uv.y + p * 0.75 * inten;
      mask = step(yShift, 1.0) * (1.0 - smoothstep(0.4, 1.0, p));
    } else {
      // Suck vortex pull
      vec2 d = uv - vec2(0.5, 0.1);
      float r = length(d);
      float angle = atan(d.y, d.x) + p * 3.5 * inten * (1.0 - r);
      float pull = mix(1.0, 0.18, p);
      mask = smoothstep(0.95 * pull, 0.1 * pull, r) * (1.0 - smoothstep(0.55, 1.0, p));
      mUv = vec2(0.5 + cos(angle) * r, 0.5 + sin(angle) * r);
    }

    vec3 grad = mix(u_colorA, u_colorB, clamp(mUv.x * 0.65 + mUv.y * 0.35, 0.0, 1.0));
    float shimmer = 0.12 * sin((mUv.x + mUv.y) * 10.0 - p * 9.0) * inten;
    gl_FragColor = vec4(grad + shimmer, mask * 0.24);
  }
`;

function resolveModeNumber(mode: 'launch' | 'minimize', variant: WindowMinimizeAnimation): number {
  if (mode === 'launch') return 0;
  switch (variant) {
    case 'genie':
      return 1;
    case 'scale':
      return 2;
    case 'slide':
      return 3;
    case 'suck':
      return 4;
    default:
      return 1;
  }
}

export function WebGLWindowFxCanvas({
  mode,
  variant = 'genie',
  gradient,
  fallbackColor = '#3b82f6',
  durationMs = 420,
  intensity = 100,
  borderRadius = 16,
}: {
  mode: 'launch' | 'minimize';
  variant?: WindowMinimizeAnimation;
  gradient?: string;
  fallbackColor?: string;
  durationMs?: number;
  intensity?: number;
  borderRadius?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = (canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false }) ??
        canvas.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: false })) as WebGLRenderingContext | null;
    } catch {
      gl = null;
    }
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      if (!gl) return null;
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_pos');
    const uProgress = gl.getUniformLocation(program, 'u_progress');
    const uMode = gl.getUniformLocation(program, 'u_mode');
    const uIntensity = gl.getUniformLocation(program, 'u_intensity');
    const uColorA = gl.getUniformLocation(program, 'u_colorA');
    const uColorB = gl.getUniformLocation(program, 'u_colorB');

    const [stop1, stop2] = extractGradientStops(gradient, fallbackColor);
    const rgbA = parseCssColorToRgb(stop1, [0.23, 0.51, 0.96]);
    const rgbB = parseCssColorToRgb(stop2, [0.48, 0.23, 0.93]);
    const modeNum = resolveModeNumber(mode, variant);
    const inten = Math.max(0.2, Math.min(1.6, intensity / 100));

    let rafId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      if (!gl || !canvas) return;
      const w = Math.max(1, canvas.clientWidth || 320);
      const h = Math.max(1, canvas.clientHeight || 240);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(program);
      gl.enableVertexAttribArray(aPos);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      const progress = Math.min(1, Math.max(0, (now - start) / Math.max(80, durationMs)));
      gl.uniform1f(uProgress, progress);
      gl.uniform1f(uMode, modeNum);
      gl.uniform1f(uIntensity, inten);
      gl.uniform3f(uColorA, rgbA[0], rgbA[1], rgbA[2]);
      gl.uniform3f(uColorB, rgbB[0], rgbB[1], rgbB[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      try {
        gl?.deleteBuffer(buffer);
        gl?.deleteProgram(program);
        gl?.deleteShader(vs);
        gl?.deleteShader(fs);
      } catch {
        // ignore cleanup errors
      }
    };
  }, [mode, variant, gradient, fallbackColor, durationMs, intensity]);

  return (
    <canvas
      ref={canvasRef}
      data-osgl-webgl-fx={mode}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        borderRadius,
        pointerEvents: 'none',
      }}
    />
  );
}

