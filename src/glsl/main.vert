uniform mat4 modelMatrix;
uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;

attribute vec3 position;

varying vec3 vPosition;

void main() {
  vec4 pos = modelMatrix * vec4( position, 1.0 );

  // pos.z += sin(position.x * 20.0 ) * 0.8;
  // pos.y += cos(position.x * 10.0 ) * 0.2;

  gl_Position = projectionMatrix * viewMatrix * pos;

  vPosition = pos.xyz;
}
