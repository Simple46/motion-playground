// Tiny WebGL helpers shared by the shader experiments

export function createProgram(gl, vertexSource, fragmentSource) {
  const compile = (type, source) => {
    const shader = gl.createShader(type);
    if (!shader) {
      throw new Error(
        "Unable to create a WebGL shader. The graphics context may have been lost."
      );
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const stage = type === gl.VERTEX_SHADER ? "vertex" : "fragment";
      const info = gl.getShaderInfoLog(shader);
      throw new Error(
        `${stage} shader compilation failed${info ? `:\n${info}` : " (no compiler log available)."}`
      );
    }
    return shader;
  };

  const program = gl.createProgram();
  if (!program) {
    throw new Error(
      "Unable to create a WebGL program. The graphics context may have been lost."
    );
  }
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(program);
    throw new Error(
      `WebGL program linking failed${info ? `:\n${info}` : " (no linker log available)."}`
    );
  }
  return program;
}

export function createTexture(gl) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return texture;
}

export function uploadCanvas(gl, texture, canvas) {
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
}

// Theme colours as plain strings, because canvas and shaders can't read CSS variables
export function readColors() {
  const css = getComputedStyle(document.documentElement);
  const get = (name, fallback) => css.getPropertyValue(name).trim() || fallback;

  return {
    ink: get("--color-ink", "#0a0a0a"),
    paper: get("--color-paper", "#f4f1ea"),
    accent: get("--color-accent", "#b6ff3b"),
    family: get("--font-heading", "system-ui, sans-serif"),
  };
}
