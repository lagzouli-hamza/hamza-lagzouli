import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";

const vertex = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

// The strait at sunset, then at night: moon, stars and the Cap Spartel lighthouse
const fragment = `
precision highp float;
uniform vec2 size; uniform float time; uniform float dusk; uniform vec2 pointer;
float hash(vec2 v){return fract(sin(dot(v,vec2(41.3,289.1)))*43758.5453);}
float noise(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 v){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(v);v=v*2.03+7.;a*=.5;}return s;}
const float H=.36;
vec3 sky(vec2 v,vec2 sun){
  float h=clamp((v.y-H)/(1.-H),0.,1.);
  vec3 day=mix(vec3(1.,.72,.42),vec3(.96,.42,.34),smoothstep(0.,.38,h));
  day=mix(day,vec3(.24,.24,.40),smoothstep(.3,.8,h));
  day=mix(day,vec3(.04,.17,.25),smoothstep(.7,1.,h));
  vec3 night=mix(vec3(.10,.32,.38),vec3(.012,.07,.10),smoothstep(0.,.7,h));
  vec3 c=mix(day,night,dusk);
  float d=length(v-sun);
  c+=vec3(1.,.55,.25)*exp(-d*4.)*.55*(1.-dusk*.9);
  float R=min(.17,size.x/size.y*.27);
  float bands=fbm(vec2(v.x*1.6-time*.012,v.y*9.));
  c+=vec3(1.,.5,.35)*smoothstep(.5,.8,bands)*.16*(1.-dusk)*smoothstep(0.,.25,h)*smoothstep(1.,.5,h);
  c=mix(c,vec3(1.,.90,.66),smoothstep(R+.003,R-.003,d)*(1.-dusk*.6));
  vec2 m=vec2(max(.055,size.x/size.y*.07),.94);
  float full=smoothstep(.034,.031,length(v-m));
  float bite=smoothstep(.034,.031,length(v-m-vec2(-.017,.008)));
  c+=vec3(1.,.93,.78)*(full*(1.-bite)+.22*exp(-length(v-m)*14.))*smoothstep(.55,1.,dusk);
  return c;}
void main(){
  vec2 v=gl_FragCoord.xy/size.y; float ratio=size.x/size.y;
  vec2 sun=vec2(ratio*.5+pointer.x*.03,H+.31-dusk*.52);
  vec3 c;
  float coast=H+.012+.05*fbm(vec2(v.x*3.+4.,1.))*smoothstep(.15,.9,abs(v.x/ratio-.42)*1.8);
  if(v.y>H){
    c=sky(v,sun);
    vec2 g=floor(v*170.); float st=step(.9965,hash(g));
    c+=st*dusk*smoothstep(H+.1,.8,v.y)*(.5+.5*sin(time*1.5+hash(g+3.)*40.));
    float land=smoothstep(coast+.002,coast-.002,v.y);
    c=mix(c,mix(vec3(.42,.20,.26),vec3(.02,.09,.12),dusk),land);
    vec2 q=vec2(floor(v.x*120.),0.);
    float lamp=step(.72,hash(q))*smoothstep(.0035,.0,abs(v.y-H-.006))*smoothstep(.35,.1,abs(fract(v.x*120.)-.5));
    c+=vec3(1.,.75,.35)*lamp*dusk*1.4;
    vec2 light=vec2(ratio*.11,H+.072); vec2 d=v-light; float turn=cos(time*.55);
    float tower=step(abs(d.x),.0045+max(0.,-d.y)*.03)*step(-.06,d.y)*step(d.y,0.);
    c=mix(c,mix(vec3(.24,.11,.16),vec3(.14,.13,.12),dusk),tower);
    float side=d.x*sign(turn);
    float beam=smoothstep(.0,.02,side)*exp(-side*1.5/(abs(turn)+.05))
      *smoothstep(.10,.0,abs(d.y-side*.03)/(side+.03));
    c+=vec3(1.,.88,.58)*(beam*.5*abs(turn)+exp(-length(d)*70.)*(1.+pow(1.-abs(turn),6.)*2.))*dusk;
  }else{
    float z=(H-v.y)/H; float depth=1./(z+.04);
    float w=fbm(vec2((v.x-ratio*.5)*depth*2.6,depth*3.2+time*.55));
    float w2=noise(vec2((v.x-ratio*.5)*depth*9.,depth*11.-time*1.1));
    vec2 r=vec2(v.x+(w-.5)*.10*(z+.25),2.*H-v.y+(w-.45)*.22*(z+.1));
    c=sky(r,sun)*mix(.80,.42,z);
    c=mix(c,vec3(.02,.13,.18),.30+.40*z);
    float path=exp(-pow((v.x-sun.x)/(.07+z*.24),2.));
    c+=vec3(1.,.72,.40)*path*smoothstep(.50,.86,w2*.65+w*.5)*(1.-dusk*.85)*1.1;
    c+=vec3(.5,.75,.8)*smoothstep(.76,.95,w2)*.10;
  }
  c+=(hash(gl_FragCoord.xy+time)-.5)*.018;
  gl_FragColor=vec4(c,1.);
}`;

type StraitProps = {
  dusk?: MotionValue<number>;
};

const Strait = ({ dusk }: StraitProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false });

    if (!canvas || !gl) return;

    const program = gl.createProgram();

    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }

    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "p");
    gl.vertexAttribPointer(
      gl.getAttribLocation(program, "p"),
      2,
      gl.FLOAT,
      false,
      0,
      0,
    );

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      size: uniform("size"),
      time: uniform("time"),
      dusk: uniform("dusk"),
      pointer: uniform("pointer"),
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };
    let frame = 0;
    let visible = false;

    const draw = (now: number) => {
      pointer.x += (target.x - pointer.x) * 0.04;
      pointer.y += (target.y - pointer.y) * 0.04;
      gl.uniform2f(uniforms.size, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, still.matches ? 8 : now / 1000);
      gl.uniform1f(uniforms.dusk, dusk ? dusk.get() : 1);
      gl.uniform2f(uniforms.pointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !still.matches) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      // Rendered below native size: the scene is soft and phones stay cool
      const scale = Math.min(window.devicePixelRatio, 1.5) * 0.75;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (still.matches || !visible) draw(performance.now());
    };

    const move = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const sizes = new ResizeObserver(resize);
    const views = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      visible = entry.isIntersecting;
      if (visible) frame = requestAnimationFrame(draw);
    });

    sizes.observe(canvas);
    views.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [dusk]);

  return <canvas ref={canvasRef} className="strait" aria-hidden="true" />;
};

export default Strait;
