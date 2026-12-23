// Fondo: satén oscuro en movimiento lento con pequeños destellos de luz.
(() => {
  const canvas = document.getElementById('backdrop');
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return; // queda el degradado de CSS

  const FRAG = `
precision highp float;
uniform vec2 res, mouse; uniform float time, scroll, light, unit;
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
// Un destello por celda, solo en algunas, con cruz fina
float glints(vec2 px,float size,float seed){
  vec2 g=px/size,id=floor(g),f=fract(g)-.5;
  float h=hash(id+seed);
  if(h<.40)return 0.;
  vec2 o=(vec2(hash(id+seed+3.1),hash(id+seed+7.7))-.5)*.6;
  vec2 d=(f-o)*size/unit;
  float tw=pow(max(0.,sin(time*(.35+h*.5)+h*90.)),9.);
  float r=length(d);
  float core=exp(-r*r*.34);
  float halo=exp(-r*.17)*.22;
  float len=9.+20.*fract(h*37.);
  float flare=exp(-abs(d.y)*1.7)*exp(-abs(d.x)/len*2.4)+exp(-abs(d.x)*1.7)*exp(-abs(d.y)/len*2.4);
  return (core+halo+flare*.5)*tw*(.45+.55*fract(h*91.));
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);
  vec2 uv=(px-.5*res)/max(res.y,res.x*.6);
  float s=satin(uv*1.5+vec2(0.,scroll*.35));
  float near=exp(-dot(px-mouse,px-mouse)/(res.y*res.y*.05));
  float g=glints(px+vec2(0.,scroll*res.y*.35),120.*unit,1.)
         +glints(px+vec2(40.,scroll*res.y*.6),210.*unit,9.)*1.4;
  g*=.55+.9*smoothstep(.02,.5,s)+near*.8;
  float vig=smoothstep(1.15,.2,length(uv));
  float dark=.022+s*(.27+near*.14)*(.45+.55*vig)+g*.95;
  float pale=.86+s*.12-(1.-smoothstep(0.,.32,s))*.10+g*.6-near*.02;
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
  ['res', 'mouse', 'time', 'scroll', 'light', 'unit'].forEach(n => { u[n] = gl.getUniformLocation(program, n); });

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4 };
  const isLight = () => document.documentElement.dataset.theme === 'light' ? 1 : 0;
  let scale = 1, light = isLight(), last = 0, frame = 0;

  function draw(now) {
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform2f(u.mouse, pointer.x * scale, pointer.y * scale);
    gl.uniform1f(u.time, now / 1000 + 20);
    gl.uniform1f(u.scroll, scrollY / innerHeight);
    gl.uniform1f(u.light, light);
    gl.uniform1f(u.unit, scale);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // 30 cuadros por segundo bastan para un movimiento tan lento
  function loop(now) {
    frame = requestAnimationFrame(loop);
    if (now - last < 31) return;
    last = now;
    pointer.x += (pointer.tx - pointer.x) * 0.12;
    pointer.y += (pointer.ty - pointer.y) * 0.12;
    light += (isLight() - light) * 0.15;
    draw(now);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    if (document.hidden) return;
    if (reduced.matches) { light = isLight(); draw(0); } else frame = requestAnimationFrame(loop);
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    scale = Math.min(devicePixelRatio || 1, 1.5, 1600 / Math.max(w, h));
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw(reduced.matches ? 0 : performance.now());
  }

  new ResizeObserver(resize).observe(canvas);
  document.addEventListener('visibilitychange', refresh);
  reduced.addEventListener('change', refresh);
  new MutationObserver(() => { if (reduced.matches) refresh(); }).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  addEventListener('scroll', () => { if (reduced.matches) draw(0); }, { passive: true });
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    if (pointer.tx < -999) { pointer.x = e.clientX; pointer.y = e.clientY; }
    pointer.tx = e.clientX;
    pointer.ty = e.clientY;
  }, { passive: true });
  canvas.addEventListener('webglcontextlost', () => { canvas.style.visibility = 'hidden'; });
  refresh();
})();
