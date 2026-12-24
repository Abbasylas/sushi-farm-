/**
 * Ripples for the still water in the hero. The photograph is redrawn on a canvas
 * only while something is moving, and the plain picture is shown the rest of the time.
 */
const VERTEX = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';

const FRAGMENT = `precision highp float;
varying vec2 v;uniform sampler2D scene,hold;uniform vec4 crop;uniform vec4 drops[8];uniform float now,horizon,aspect;
// Where a point on the picture lies on the surface of the water.
vec2 ground(vec2 s){float d=.16/max(s.y-horizon,.012);return vec2((s.x-.5)*d*aspect*2.2,d*2.6);}
void main(){
  vec2 s=crop.xy+vec2(v.x,1.-v.y)*crop.zw;vec2 g=ground(s);float push=0.,lit=0.;
  for(int i=0;i<8;i++){
    float age=now-drops[i].z;if(drops[i].w<=0.||age<0.||age>4.)continue;
    float r=distance(g,ground(drops[i].xy)),back=r-age*.34;
    float swell=drops[i].w*exp(-back*back*60.)*exp(-age*.95)*smoothstep(0.,.08,age);
    push+=swell*sin(back*52.);lit+=swell*cos(back*52.);
  }
  float still=max(texture2D(hold,s).r,smoothstep(horizon+.10,horizon+.02,s.y));
  float near=clamp((s.y-horizon)*2.2,0.,1.);
  vec2 bend=vec2(push*.002,push*.008)*(1.-still)*near;
  vec3 c=texture2D(scene,s+bend).rgb;
  // The near side of each swell catches the sky, the far side loses it.
  c=c*(1.-.35*max(-lit,0.)*(1.-still))+max(lit,0.)*(1.-still)*near*vec3(.24,.23,.18);
  gl_FragColor=vec4(c,1.);
}`;

export type Water = { drop: (x: number, y: number, strength?: number) => void; stop: () => void };

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

/** `x` and `y` passed to `drop` are in CSS pixels from the canvas's top left. */
export async function makeWater(canvas: HTMLCanvasElement, img: HTMLImageElement, hold: string, horizon: number): Promise<Water | null> {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return null;
  const [scene, mask] = await Promise.all([load(img.currentSrc || img.src), load(hold)]);

  const program = gl.createProgram();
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
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, 'p');
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
  [scene, mask].forEach((image, i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  });
  const at = (name: string) => gl.getUniformLocation(program, name);
  const place = { crop: at('crop'), drops: at('drops[0]'), now: at('now') };
  gl.uniform1i(at('scene'), 0);
  gl.uniform1i(at('hold'), 1);
  gl.uniform1f(at('horizon'), horizon);
  gl.uniform1f(at('aspect'), scene.width / scene.height);

  const drops = new Float32Array(32);
  let next = 0;
  let last = -10;
  let frame = 0;
  let crop: [number, number, number, number] = [0, 0, 1, 1];

  /** The part of the picture that `object-fit: cover` leaves showing. */
  const measure = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    const density = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(w * density);
    canvas.height = Math.round(h * density);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const zoom = Math.max(w / scene.width, h / scene.height);
    const [px = 50, py = 50] = getComputedStyle(img).objectPosition.split(' ').map(parseFloat);
    const cw = w / zoom / scene.width;
    const ch = h / zoom / scene.height;
    crop = [((1 - cw) * px) / 100, ((1 - ch) * py) / 100, cw, ch];
  };

  const clock = () => performance.now() / 1000;
  const draw = () => {
    const now = clock();
    gl.uniform4f(place.crop, ...crop);
    gl.uniform4fv(place.drops, drops);
    gl.uniform1f(place.now, now % 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const moving = now - last < 4;
    canvas.style.visibility = moving ? 'visible' : 'hidden';
    frame = moving ? requestAnimationFrame(draw) : 0;
  };

  return {
    drop(x, y, strength = 1) {
      if (!frame) measure();
      last = clock();
      drops.set(
        [crop[0] + (x / canvas.clientWidth) * crop[2], crop[1] + (y / canvas.clientHeight) * crop[3], last % 1000, strength],
        next * 4,
      );
      next = (next + 1) % 8;
      frame ||= requestAnimationFrame(draw);
    },
    stop() {
      cancelAnimationFrame(frame);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
