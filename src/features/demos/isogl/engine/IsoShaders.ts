/**
 * ============================================================================
 * IsoGL — GLSL SHADERS (WebGL1 & WebGL2 Compatible)
 * ============================================================================
 * 1) Solid/Alpha Geometry Program: isometric terrain diamonds, grid lines,
 *    conduit pipelines, shadows, and validity highlights.
 * 2) Textured Sprite Program: depth-sorted Nano Banana isometric PNG buildings
 *    with hover lift, selection glow tint, and placement ghost alpha.
 */

export const SOLID_VERTEX_SHADER = `
  attribute vec2 a_pos;
  uniform vec2 u_viewport;
  uniform vec2 u_camPos;
  uniform float u_camZoom;

  void main() {
    vec2 screen = (a_pos - u_camPos) * u_camZoom + u_viewport * 0.5;
    vec2 clip = (screen / u_viewport) * 2.0 - 1.0;
    gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  }
`;

export const SOLID_FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec4 u_color;

  void main() {
    gl_FragColor = u_color;
  }
`;

export const SPRITE_VERTEX_SHADER = `
  attribute vec2 a_pos;
  attribute vec2 a_uv;
  uniform vec2 u_viewport;
  uniform vec2 u_camPos;
  uniform float u_camZoom;
  varying vec2 v_uv;

  void main() {
    v_uv = a_uv;
    vec2 screen = (a_pos - u_camPos) * u_camZoom + u_viewport * 0.5;
    vec2 clip = (screen / u_viewport) * 2.0 - 1.0;
    gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  }
`;

export const SPRITE_FRAGMENT_SHADER = `
  precision mediump float;
  uniform sampler2D u_tex;
  uniform float u_alpha;
  uniform vec3 u_tint;
  uniform float u_tintStrength;
  varying vec2 v_uv;

  void main() {
    vec4 texColor = texture2D(u_tex, v_uv);
    if (texColor.a < 0.03) discard;
    vec3 rgb = mix(texColor.rgb, u_tint, u_tintStrength);
    gl_FragColor = vec4(rgb, texColor.a * u_alpha);
  }
`;

export function compileProgram(
  gl: WebGLRenderingContext,
  vsSource: string,
  fsSource: string,
): WebGLProgram | null {
  const vs = gl.createShader(gl.VERTEX_SHADER);
  const fs = gl.createShader(gl.FRAGMENT_SHADER);
  if (!vs || !fs) return null;

  gl.shaderSource(vs, vsSource);
  gl.compileShader(vs);
  if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.shaderSource(fs, fsSource);
  gl.compileShader(fs);
  if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}
