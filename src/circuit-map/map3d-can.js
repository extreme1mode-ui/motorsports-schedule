// 이 기기가 3D 서킷 맵을 그릴 수 있나(WebGL2). 못 그리면 부르는 쪽이 2D 지도를 열거나(웹), 진입점을 보이지 않는다.
// 뷰어를 띄우는 모듈(map3d-host.js)과 따로 둔 까닭: 진입점을 그릴 때 바로 물어야 하는 곳은 이 작은 파일만 가져가면 된다.
let can = null;   // 한 번만 잰다(WebGL 문맥을 만드는 일이라 싸지 않다)
export function canDraw3D() {
  if (can !== null) return can;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    can = !!gl;
    const lose = gl && gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
  } catch { can = false; }
  return can;
}
