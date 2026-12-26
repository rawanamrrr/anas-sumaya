// Phones have no single video format with transparency, so the clip carries two pictures side by side:
// the colours on the left and, on the right, how solid each point is. The graphics chip joins them again.

const VERTEX = `attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x + 1., 1. - p.y) / 2.; gl_Position = vec4(p, 0., 1.); }`;
// `inset` keeps the two halves from bleeding into each other at the seam.
const FRAGMENT = `precision mediump float; varying vec2 v; uniform sampler2D t; uniform float inset;
void main(){ float x = clamp(v.x / 2., inset, .5 - inset); float a = texture2D(t, vec2(x + .5, v.y)).r;
a = a < .02 ? 0. : a > .98 ? 1. : a; gl_FragColor = vec4(min(texture2D(t, vec2(x, v.y)).rgb, vec3(a)), a); }`;

/** Returns a function that paints the video's current frame on the canvas, or null if this browser can't. */
export const alphaPainter = (video: HTMLVideoElement, canvas: HTMLCanvasElement): (() => boolean) | null => {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "p");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
  for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);

  return () => {
    if (video.readyState < 2 || gl.isContextLost()) return false;
    const width = video.videoWidth / 2;
    if (canvas.width !== width || canvas.height !== video.videoHeight) {
      canvas.width = width;
      canvas.height = video.videoHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    gl.uniform1f(gl.getUniformLocation(program, "inset"), 1 / video.videoWidth);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    return true;
  };
};
