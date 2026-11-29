import type { Mission } from "./model";
// 미션 글(39개 미션의 목표·예상·검사·힌트)은 첫 화면에 필요 없어 따로 받아 온다.
// 받아 온 뒤에는 data.ts의 미션 배열과 같은 배열을 가리키므로, 선생님 미션을 더해도 어디서나 같이 보인다.
// 받기 전에는 빈 배열이다. 앱은 작품을 읽기 전에 loadMissions()가 끝나기를 기다린다.
export let missions: Mission[] = [];
let ready: Promise<Mission[]> | null = null;
export function loadMissions() {
  ready ??= import("./data").then((m) => {
    missions = m.missions;
    return missions;
  });
  return ready;
}
