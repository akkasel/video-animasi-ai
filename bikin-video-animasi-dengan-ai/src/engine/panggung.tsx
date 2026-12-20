import { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, getInputProps, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
// Alur gambar: (1) warna, (2) arah permukaan + jarak, (3) garis tinta, (4) blur lensa.
export type Lensa = { fokus: number; kuat: number };
export type Adegan = (s: THREE.Scene, k: THREE.PerspectiveCamera) => (frame: number) => Lensa;
const VERT = "varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const bahanData = (map: THREE.Texture | null) => new THREE.ShaderMaterial({
  side: THREE.DoubleSide, uniforms: { map: { value: map } }, defines: map ? { KARTU: "" } : {},
  vertexShader: "varying vec3 n; varying float d; varying vec2 u; void main(){ u = uv; n = normalMatrix * normal; vec4 p = modelViewMatrix * vec4(position,1.); d = -p.z; gl_Position = projectionMatrix * p; }",
  fragmentShader: "varying vec3 n; varying float d; varying vec2 u; uniform sampler2D map; void main(){\n#ifdef KARTU\n if (texture2D(map,u).a < .5) discard; gl_FragColor = vec4(0.,0.,1.,d);\n#else\n gl_FragColor = vec4(normalize(n) * (gl_FrontFacing ? 1. : -1.), d);\n#endif\n}",
});
const TINTA = `varying vec2 u; uniform sampler2D warna, data; uniform vec2 px; uniform float skala;
void main(){
  vec4 c = texture2D(data,u); float tebal = mix(1.75, 1.0, smoothstep(6., 30., c.a)) * skala, garis = 0.;
  vec2 arah[4]; arah[0]=vec2(1.,0.); arah[1]=vec2(0.,1.); arah[2]=vec2(.7,.7); arah[3]=vec2(.7,-.7);
  for(int i=0;i<4;i++){ vec4 a=texture2D(data,u+arah[i]*px*tebal), b=texture2D(data,u-arah[i]*px*tebal);
    garis = max(garis, smoothstep(.012,.03, abs(a.a+b.a-2.*c.a)/min(c.a,min(a.a,b.a))));
    garis = max(garis, smoothstep(.35,.7, length(a.xyz-b.xyz)) * step(abs(a.a-b.a), c.a*.2)); }
  vec3 w = texture2D(warna,u).rgb; float jauh = smoothstep(14., 60., c.a);
  gl_FragColor = vec4(mix(w, mix(vec3(.006,.005,.01), w*.45, jauh), garis), c.a);
}`;
const LENSA = `varying vec2 u; uniform sampler2D gbr; uniform vec2 px; uniform float fokus, kuat, skala;
float buram(float d){ return clamp((abs(d-fokus)-.9)/d*1.5,0.,1.)*kuat*skala; }
vec3 srgb(vec3 c){ return mix(c*12.92, 1.055*pow(max(c,0.),vec3(1./2.4))-.055, step(.0031308,c)); }
void main(){
  vec4 c=texture2D(gbr,u); float r0=buram(c.a); vec3 s=c.rgb; float w=1.;
  for(int i=1;i<40;i++){ float j=sqrt(float(i)/40.)*kuat*skala, t=float(i)*2.39996; vec4 q=texture2D(gbr,u+vec2(cos(t),sin(t))*j*px);
    float r=buram(q.a); if(q.a>c.a) r=min(r,r0); float k=smoothstep(j-1.,j+1.,r); s+=q.rgb*k; w+=k; }
  vec3 o=srgb(s/w); vec2 v=u-.5; o*=1.-dot(v,v)*.28; gl_FragColor=vec4(o,1.);
}`;
export const Panggung: React.FC<{ adegan: Adegan }> = ({ adegan }) => {
  const f = useCurrentFrame(), { width, height } = useVideoConfig();
  // mutu 1 = penuh. Angka lebih kecil = render draf lebih cepat
  const q = Number(getInputProps().mutu ?? 1), W = Math.round(width * q), H = Math.round(height * q);
  const kanvas = useRef<HTMLCanvasElement>(null), lukis = useRef<((f: number) => void) | null>(null);
  useLayoutEffect(() => {
    const r = new THREE.WebGLRenderer({ preserveDrawingBuffer: true });
    // Salin ke kanvas 2D biasa: tangkapan layar langsung dari WebGL kadang rusak
    const salin = kanvas.current!.getContext("2d", { willReadFrequently: true })!;
    r.setPixelRatio(1); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    const s = new THREE.Scene(), k = new THREE.PerspectiveCamera(30, W / H, 0.1, 200), perbarui = adegan(s, k);
    const rt = (samples: number, type: THREE.TextureDataType) => new THREE.WebGLRenderTarget(W, H, { samples, type });
    const A = rt(4, THREE.HalfFloatType), B = rt(4, THREE.HalfFloatType), C = rt(0, THREE.HalfFloatType), px = { value: new THREE.Vector2(1 / W, 1 / H) }, skala = { value: Math.max(W, H) / 1920 };
    const layar = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) => { const z = new THREE.Scene(); const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false })); m.frustumCulled = false; z.add(m); return z; };
    const fokus = { value: 9 }, kuat = { value: 8 }, kc = new THREE.Camera();
    const tinta = layar(TINTA, { warna: { value: A.texture }, data: { value: B.texture }, px, skala }), lensa = layar(LENSA, { gbr: { value: C.texture }, px, skala, fokus, kuat });
    const padat = bahanData(null), jala: THREE.Mesh[] = []; s.traverse((o) => { if ((o as THREE.Mesh).isMesh) jala.push(o as THREE.Mesh); });
    const asli = jala.map((m) => m.material), data = jala.map((m) => (m.userData.kartu ? bahanData((m.material as THREE.MeshBasicMaterial).map) : padat));
    lukis.current = (n) => {
      const l = perbarui(n), latar = s.background; fokus.value = l.fokus; kuat.value = l.kuat;
      r.setRenderTarget(A); r.render(s, k);
      const halus = jala.filter((m) => m.userData.tanpaTinta && m.visible); halus.forEach((m) => (m.visible = false));
      jala.forEach((m, i) => (m.material = data[i])); s.background = null; r.shadowMap.autoUpdate = false; r.setClearColor(0x000000, 1);
      r.setRenderTarget(B); (r as any).state.buffers.color.setClear(0, 0, 0, 150, false); r.autoClear = false;
      r.getContext().clearColor(0, 0, 0, 150); r.clear(); r.render(s, k); r.autoClear = true;
      halus.forEach((m) => (m.visible = true)); jala.forEach((m, i) => (m.material = asli[i])); s.background = latar; r.shadowMap.autoUpdate = true;
      r.setRenderTarget(C); r.render(tinta, kc); r.setRenderTarget(null); r.render(lensa, kc); r.getContext().finish(); salin.drawImage(r.domElement, 0, 0);
    };
    lukis.current(f);
    return () => { lukis.current = null; r.dispose(); r.forceContextLoss(); };
  }, [adegan, W, H]);
  useLayoutEffect(() => lukis.current?.(f), [f]);
  return <AbsoluteFill><canvas ref={kanvas} width={W} height={H} style={{ width: "100%", height: "100%" }} /></AbsoluteFill>;
};
