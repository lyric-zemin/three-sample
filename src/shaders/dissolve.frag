varying vec2 vUv;

uniform sampler2D map;
uniform sampler2D map2;

uniform float progress;

void main() {

  vec4 color = texture2D(map, vUv);
  vec4 color2 = texture2D(map2, vUv);

  vec4 c = color;

  if(progress >= color2.r
  //  && progress >= vUv.x
  ) {
    c = color2;
  }

  gl_FragColor = c;
}
