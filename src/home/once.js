// 한 번 들어와서 한 번만 보내는 계측('구좌가 보였다' 같은 것).
// 보냈는지를 기억하는 값은 컴포넌트 파일 밖, 여기에 둔다.
import { track } from '../analytics.js';

const sent = new Set();
export function trackOnce(event, props) {
  if (sent.has(event)) return false;
  sent.add(event);
  track(event, props);
  return true;
}
