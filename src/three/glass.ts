// Coordenadas locais para que cada uma das seis faces tenha seu próprio bisel.
export const vertexShader = `
  varying vec2 face;
  varying vec3 n;
  varying vec3 eye;
  void main() {
    face = uv;
    n = normalize(normalMatrix * normal);
    vec4 pos = modelViewMatrix * vec4(position, 1.);
    eye = -pos.xyz;
    gl_Position = projectionMatrix * pos;
  }
`

export const fragmentShader = `
  varying vec2 face;
  varying vec3 n;
  varying vec3 eye;
  uniform float time;
  uniform float stage;
  uniform float core;
  uniform vec3 tint;
  uniform vec3 gleam;
  uniform float daylight;
  uniform float focus;
  uniform sampler2D emblem;
  float band(float x, float a, float b) {
    float aa = fwidth(x) * .75;
    return smoothstep(a-aa,a+aa,x) - smoothstep(b-aa,b+aa,x);
  }
  void main() {
    vec3 v = normalize(eye);
    vec3 N = normalize(n);
    vec3 r = reflect(-v,N);
    vec2 edge = min(face,1.-face);
    float d = min(edge.x,edge.y);
    float rim = pow(1.-abs(dot(N,v)), 2.);
    vec3 purple = mix(vec3(.32,.01,1.), tint, stage);
    vec3 cyan = mix(vec3(.02,.83,1.), gleam, stage);
    vec3 lilac = mix(vec3(.96,.36,1.), mix(gleam, vec3(1.), .42), stage);
    float angle = dot(N, normalize(vec3(-.85,.25,.14)));
    vec3 base = mix(vec3(.18,.018,.79), purple, .5+.45*r.y);
    base = mix(base, cyan, clamp(angle*.86 + .17*stage,0.,1.));
    base = mix(base, lilac, clamp(.48*N.y+.45*N.x+.2*face.y,0.,1.));
    vec3 col = base * (.53+.48*face.y+.24*face.x);
    // Reflexos prismáticos, faixa especular e arestas internas do cristal.
    float cut = face.y - face.x;
    float beam = face.x + face.y*.62 + .17*r.x + .12*sin(time*.7);
    col += mix(purple, cyan, face.y) * (.22*step(0.,cut)+.13*step(1.,face.x+face.y));
    col += vec3(.72,.48,1.) * (band(beam,.65,.93)*.24 + band(beam,.58,.61)*.36);
    col += .28 * pow(max(0.,1. - 2.*d),8.) * mix(cyan,lilac,face.x);
    col += .38*rim + band(d,.048,.058)*vec3(.45,.48,.58);
    col += band(d,.012,.042)*mix(vec3(.11,.39,.82),vec3(.58,.12,.66),face.x);
    col = mix(col, vec3(.92,1.,1.), 1.-smoothstep(.007,.012+fwidth(d),d));
    col += pow(max(0.,1.-length(edge)),17.) * 1.7;
    if (core > .5) col = mix(col, vec3(.82,.86,1.),.34);
    float opacity = core>.5 ? .85 : clamp(.68+rim+.34*(1.-smoothstep(.05,.1,d)),0.,1.);
    // O bisel ganha contraste no papel claro. Só a face frontal recebe o símbolo.
    col *= 1. - stage * (.14 + .17 * daylight) * smoothstep(.04,.10,d);
    if (focus > .0 && N.z > .75) {
      float ink = texture2D(emblem, face).a;
      vec3 enamel = mix(tint * .32, min(col, 1.) * .52, face.y);
      col = mix(col, enamel, smoothstep(.05,.09,d) * focus);
      col = mix(col, vec3(1.), ink * focus);
      opacity = mix(opacity, 1., focus);
    }
    gl_FragColor = vec4(col,opacity);
  }
`
