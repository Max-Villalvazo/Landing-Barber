// Fondo de la portada: satén oscuro en movimiento lento.
(() => {
  const canvas = document.getElementById('backdrop');
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return; // queda el degradado de CSS

  const FRAG = `
precision highp float;
uniform vec2 res; uniform float time, light;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}

// Pliegues de tela: brillo alto solo en la cresta
float satin(vec2 p){
  float t=time*.05;
  p=mat2(.82,.57,-.57,.82)*p;
  p.x+=.55*sin(p.y*1.3+t*1.7);
  p.y+=.35*sin(p.x*1.9-t*1.3);
  p.x+=.22*sin(p.y*3.1+t*2.1);
  float a=.5+.5*sin(p.x*3.2+p.y*.9);
  float b=.5+.5*sin(p.x*5.1-p.y*1.7+1.3);
  float c=.5+.5*sin(p.x*8.3+p.y*2.1);
  return pow(a,7.)*.75+pow(b,18.)*.5+pow(c,70.)*.55*a+a*.08;
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);
  vec2 uv=(px-.5*res)/max(res.y,res.x*.6);
  float s=satin(uv*1.5);
  float vig=smoothstep(1.15,.2,length(uv));
  float dark=.022+s*.17*(.45+.55*vig);
  float pale=.87+s*.09-(1.-smoothstep(0.,.32,s))*.07;
  float v=mix(dark,pale,light)+(hash(px+fract(time))-.5)/160.;
  gl_FragColor=vec4(vec3(v)*mix(vec3(.985,.995,1.02),vec3(1.),light),1.);
}`;

  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, 'p');
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
  const u = {};
  ['res', 'time', 'light'].forEach(n => { u[n] = gl.getUniformLocation(program, n); });

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const isLight = () => document.documentElement.dataset.theme === 'light' ? 1 : 0;
  let light = isLight(), last = 0, frame = 0, visible = true;

  function draw(now) {
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform1f(u.time, now / 1000 + 20);
    gl.uniform1f(u.light, light);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // 30 cuadros por segundo bastan para un movimiento tan lento
  function loop(now) {
    frame = requestAnimationFrame(loop);
    if (now - last < 31) return;
    last = now;
    light += (isLight() - light) * 0.15;
    draw(now);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    if (document.hidden || !visible) return;
    if (reduced.matches) { light = isLight(); draw(0); } else frame = requestAnimationFrame(loop);
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 1.5, 1600 / Math.max(w, h));
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw(reduced.matches ? 0 : performance.now());
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; refresh(); }).observe(canvas);
  document.addEventListener('visibilitychange', refresh);
  reduced.addEventListener('change', refresh);
  new MutationObserver(() => { if (reduced.matches) refresh(); }).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  canvas.addEventListener('webglcontextlost', () => { canvas.style.visibility = 'hidden'; });
  refresh();
})();
