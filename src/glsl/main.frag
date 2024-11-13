precision mediump float;

varying vec3 vPosition;

void main() {
  vec4 color = vec4( 1.0, 1.0, 0.0, 1.0 );
	// color.g += sin(vPosition.x * 10.0 ) * 0.5;
  color.a = mod(vPosition.y * 10.0, 1.0);

  gl_FragColor = color;
}
