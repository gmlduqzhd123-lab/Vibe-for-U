import { loadMissions } from "../src/missionStore";
// 앱은 첫 화면 뒤에 미션 글을 받아 온다. 단위 테스트는 시작할 때 미리 받아 둔다.
await loadMissions();
