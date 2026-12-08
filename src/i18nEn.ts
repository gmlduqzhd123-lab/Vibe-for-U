// 학생 화면 전체의 영어 번역. 영어를 고를 때만 불러온다(src/missionText.ts).
// 한국어 문장이 열쇠이며, {n}처럼 중괄호 안 이름은 화면에서 값으로 바뀐다.
export const en: Record<string, string> = {
  "{n}개로 나눈 파일의 다운로드를 요청했어요. 브라우저의 여러 파일 다운로드를 허용하고 모두 보관해 주세요.":
    "Requested download of {n} split files. Please allow multiple downloads in your browser and keep them all.",
  "「{title}」의 현재 편집본, 버전 {n}개와 모든 검사 기록을 이 기기에서 삭제해요. 먼저 파일로 백업할 수 있어요.":
    "This deletes the current draft of “{title}”, its {n} versions, and all check records from this device. You can back it up to a file first.",
  "이 브라우저의 뚝딱 작품 {n}개와 모든 버전·학습 기록·모드 설정·학급 평가 목록을 삭제해요. 같은 주소의 다른 앱 데이터는 지우지 않아요.":
    "This deletes all {n} Ttukttak works in this browser, plus all versions, learning records, mode settings, and the class review list. Other apps' data at the same address is not deleted.",
  "「{label}」을 버전으로 저장 중이에요. 저장 상태를 확인해 주세요.":
    "Saving “{label}” as a version. Please check the save status.",
  "「{title}」에서 선택한 검사 기록 {n}개를 현재 편집본과 저장 버전에서 삭제해요. 작품 설정과 나머지 기록은 유지돼요.":
    "This deletes {n} selected check records of “{title}” from the current draft and saved versions. The work's settings and other records stay.",
  "「{label}」의 저장된 설정과 검사 묶음을 삭제해요. 현재 편집본과 다른 버전은 유지돼요. 처음 시작 버전은 보존해요.":
    "This deletes the saved settings and checks of “{label}”. The current draft and other versions stay. The first starting version is kept.",
  "{who}의 검사 결과를 ‘친구·교사 의견’ 기록으로 더했어요.":
    "Added {who}'s check results as a “Friend & teacher feedback” record.",
  친구: "Friend",
  "작품 {n}개를 새 ID의 복사본으로 가져왔어요.":
    "Imported {n} works as copies with new IDs.",
  "가져오지 못했어요.": "Couldn't import.",
  "내보낸 JSON 파일을 다시 선택해 주세요.":
    "Please choose the exported JSON file again.",
  "기존 작품은 그대로예요.": "Your existing works are unchanged.",
  "수업 진행 화면": "Class presentation view",
  "제목 없는 작품": "Untitled work",
  "잘 고치는 것도 멋진 만들기예요.": "Fixing things well is great making, too.",
  "한 번에 완벽하지 않아도 괜찮아요. 다시 해 봐요!":
    "It's okay if it's not perfect the first time. Try again!",
  "이 기기에 읽지 못한 기록이 {n}개 있어요. 더 새로운 앱에서 만들었거나 손상된 기록일 수 있어요. 나머지 작품은 그대로 쓸 수 있고, 읽지 못한 기록은 지우지 않았어요.":
    "There are {n} records on this device that couldn't be read. They may be from a newer app or damaged. Your other works still work, and the unread records were not deleted.",
  "읽지 못한 기록 원본 내려받기": "Download unread original records",
  "합치지 못했어요.": "Couldn't merge.",
  "현재 브라우저에 저장된 작품 목록을 확인하거나 작품 파일을 가져와 주세요.":
    "Check the list of works saved in this browser, or import a work file.",
  "엽쌤의 다른 앱 보기 →": "See Yeopssam's other apps →",
  "작품 JSON 파일": "Work JSON file",
  "직접 선택해서 복사해 주세요": "Please select and copy it yourself",
  "브라우저가 클립보드 쓰기를 허용하지 않았어요. 아래 내용을 선택한 뒤 Ctrl+C 또는 기기의 복사 메뉴를 사용해 주세요.":
    "The browser didn't allow copying to the clipboard. Select the text below, then use Ctrl+C or your device's copy menu.",
  "복사할 내용": "Text to copy",
  "내용 전체 선택": "Select all",
  닫기: "Close",
  "삭제 전 파일 백업": "Back up to a file before deleting",
  "처리하지 못했어요. 다시 시도해 주세요.":
    "Something went wrong. Please try again.",
  "대상 삭제": "Delete",
  "누가 쓰나요?": "Who will use it?",
  "우리 반 친구가 쓸": "Friends in my class",
  "동생이 쓸": "My younger sibling",
  "선생님이 쓸": "My teacher",
  "무엇을 만들까요?": "What will you make?",
  "{kind}를 만들고 싶어요.": "I want to make a {kind}.",
  "누르면 어떻게 되나요?": "What happens when you press it?",
  "꼭 지킬 약속": "Rules it must follow",
  "낱말 블록으로 요청 만들기": "Build a request with word blocks",
  "블록을 눌러 고르고, 다시 누르면 빠져요. 다 고르면 아래 버튼으로 원문에 넣어요.":
    "Tap a block to pick it, tap again to remove it. When you're done, use the button below to add it to the original text.",
  "아직 고른 블록이 없어요.": "No blocks picked yet.",
  "원문에 이어 붙이기": "Add to the original text",
  "이 문장을 원문으로 쓰기": "Use this sentence as the original text",
  "검사 이름·기대한 결과 바꾸기": "Edit check name & expected result",
  "검사 이름": "Check name",
  "{label} 기대한 결과": "{label} expected result",
  "검사 기록은 100개까지예요. 백업 후 필요 없는 기록을 선택해 삭제해 주세요.":
    "You can keep up to 100 check records. Back up, then select and delete records you don't need.",
  "{label} 기록 선택": "Select {label} record",
  "자동 검사": "Auto check",
  "학습자 직접 확인": "Checked by me",
  "친구·교사 의견": "Friend & teacher feedback",
  기대: "Expected",
  "어떤 결과여야 하는지 적어 주세요.": "Write what the result should be.",
  실제: "Actual",
  통과: "Pass",
  "수정 필요": "Needs fixing",
  미확인: "Not checked",
  "{label} 실제 결과": "{label} actual result",
  "어떤 버튼을 눌렀고, 실제로 무엇이 보였나요?":
    "Which button did you press, and what did you actually see?",
  "예상과 달라도 실제로 본 내용을 그대로 적어요.":
    "Even if it's different from your prediction, write exactly what you saw.",
  "{label} 확인 상태": "{label} check status",
  "검사 이름, 기대한 결과와 직접 관찰한 실제 결과를 먼저 적어 주세요.":
    "First write the check name, the expected result, and the actual result you saw.",
  "아직 확인하지 않음": "Not checked yet",
  "직접 확인함": "Checked it myself",
  "수정할 점이 있음": "Something to fix",
  "검사 순서와 기록": "Check steps and records",
  "세 가지만 차례로 해 봐요": "Just do these three steps in order",
  "‘자동 검사’로 앱의 규칙을 확인해요.":
    "Use “Auto check” to test the app's rules.",
  "준비된 카드대로 직접 누르고 ‘실제 결과와 확인 상태’를 적어요.":
    "Follow the ready cards, press the buttons yourself, and write the “actual result and check status.”",
  "바꿀 점을 고친 뒤 같은 검사를 다시 하고, ‘이유’를 적어요.":
    "Fix what needs changing, run the same check again, and write the “reason.”",
  "자동 검사 {p}/{n}개 통과": "Auto check: {p}/{n} passed",
  "자동 검사 전": "Before auto check",
  "직접 관찰 {o}/{n}개 기록": "Observed: {o}/{n} recorded",
  "검사 기록을 준비하지 못했어요.": "Couldn't prepare the check records.",
  "현재 설정 자동 검사": "Auto check current settings",
  "이 버튼으로 직접 확인 카드도 함께 준비해요. 자동 검사는 템플릿의 동작만 확인하며, 직접 봤다는 기록을 대신 쓰지 않아요.":
    "This button also prepares your hands-on check cards. Auto check only tests the template's behavior. It doesn't write your “I saw it” records for you.",
  "내 눈으로 확인해요": "Check with your own eyes",
  "위의 자동 검사 버튼을 누르면 이번 미션의 직접 확인 카드가 나와요.":
    "Press the auto check button above to get this mission's hands-on check cards.",
  "자동 검사 결과 {n}개": "{n} auto check results",
  "수정할 규칙이 있어요": "Some rules need fixing",
  "모두 통과했어요": "All passed",
  "검사 카드·친구 의견 더하기": "Add check cards & friend feedback",
  "미션 직접 확인 카드 추가": "Add mission check cards",
  "나의 검사": "My checks",
  "나의 검사 추가": "Add my check",
  "직접 사용한 뒤 의견 듣기": "Get feedback after using it",
  "친구·교사 의견 추가": "Add friend & teacher feedback",
  "이전 설정의 검사 {n}개는 포트폴리오에 보존돼요. 현재 설정에서는 다시 확인해 주세요.":
    "{n} checks from earlier settings are kept in the portfolio. Please check again with the current settings.",
  "선택한 학습 기록 {n}개 삭제": "Delete {n} selected learning records",
  "예상 → 실행 → {test} → 수정": "Predict → Run → {test} → Fix",
  "미션 {n}": "Mission {n}",
  "학습용 오류가 있는 시작 작품": "Starting work with a practice bug",
  "정상 규칙으로 시작하는 작품": "Work that starts with correct rules",
  "이번에는 이렇게 해 봐요": "Try this time",
  "먼저 예상하기": "Predict first",
  "검사할 것": "What to check",
  "완료 기준": "Done when",
  "마무리 질문": "Wrap-up question",
  "생각할 준비 됐나요?": "Ready to think?",
  "여기서는 준비된 코드와 규칙을 바꿔요. 자유로운 요청문 자체를 코드로 실행하지 않아요.":
    "Here you change ready-made code and rules. Your free-form request is not run as code.",
  "이 미션 시작하기": "Start this mission",
  "정상 규칙의 새 작품 만들기": "Make a new work with correct rules",
  "같은 미션 링크 복사": "Copy link to this mission",
  "링크에는 미션 번호만 들어가요. 내 학습 기록은 공유되지 않아요.":
    "The link only has the mission number. Your learning records are not shared.",
  "현재 기기와 브라우저에 저장돼요. 다른 기기에서 이어 하려면 파일로 내보내세요. 공용 기기의 기록은 개인별로 비밀 보호되지 않아요.":
    "Saved on this device and browser. To continue on another device, export to a file. Records on a shared device are not kept private.",
  "이전 사용자의 작품 {n}개는 이어서 학습에 연결하지 않았어요.":
    "{n} works from the previous user were not linked to your learning.",
  "공용 기기 기록을 명시적으로 열기": "Open shared device records on purpose",
  "{n} / 5단계 기록": "{n} / 5 steps recorded",
  "버전 {n}개": "{n} versions",
  "최근 수정": "Last edited",
  "{title} 삭제": "Delete {title}",
  "첫 생각을 담을 빈 선반이에요": "An empty shelf for your first ideas",
  "미션 하나를 골라 작품을 만들어 보세요. 백업 파일이 있다면 가져올 수도 있어요.":
    "Pick a mission and make a work. If you have a backup file, you can import it too.",
  "미션 고르기": "Choose a mission",
  "다음 사용자는 이전 기록을 자동으로 이어받지 않아요. 삭제 전에는 파일 백업을 선택할 수 있어요.":
    "The next user won't automatically get earlier records. You can back up to a file before deleting.",
  "가져오기: JSON 2MB 이하 · 한 파일 최대 50작품 · 작품당 버전 30개 · 문항 20개 · 장면 24개 · 글 4,000자":
    "Import: JSON up to 2MB · up to 50 works per file · 30 versions per work · 20 questions · 24 scenes · 4,000 characters",
  "실행 화면": "Run view",
  "준비된 패턴 그리기 앱": "Ready-made pattern drawing template",
  "{n}×{n} 판 · 칠한 칸 {p}개 · 현재 위치 {at}":
    "{n}×{n} board · {p} cells colored · now at {at}",
  "점선은 목표 칸 {n}개": "Dotted lines show {n} target cells",
  "목표 모양을 점선으로 보기": "Show target shape with dotted lines",
  "모두 그리기": "Draw all",
  "한 칸씩 그리기": "Draw one cell",
  "↺ 처음으로": "↺ Start over",
  "다 그렸어요. 목표와 달라요: 빠진 칸 {m}개, 더 칠한 칸 {e}개":
    "Done drawing. It doesn't match the target: {m} cells missing, {e} extra cells",
  "다 그렸어요. 목표 모양과 같아요!":
    "Done drawing. It matches the target shape!",
  "그리기 전에 어떤 모양이 나올지 예상해 보세요.":
    "Before drawing, predict what shape will appear.",
  "동작 설명 · 지금 앱이 기억하는 값":
    "How it works · values the app remembers now",
  "명령 묶음을 {n}번 반복 → 한 칸씩 이동 →":
    "Repeat the command set {n} times → move one cell at a time →",
  "만약 다음 칸이 막혀 있으면 오른쪽으로 돌기":
    "If the next cell is blocked, turn right",
  "판 밖이면 멈추기": "Stop if off the board",
  "판 밖이면 반대편으로 넘어가기": "Wrap to the other side if off the board",
  "→ 도착한 칸 칠하기": "→ Color the cell you land on",
  "현재 위치": "Current position",
  "칠한 칸": "Colored cells",
  이동: "Moves",
  "넘어감 · 멈춤": "Wrapped · Stopped",
  "조건으로 돈 횟수": "Turns by condition",
  "명령:": "Commands:",
  "{dir} {n}칸": "{dir} {n} cells",
  "판 크기 ({a}~{b}칸)": "Board size ({a}–{b} cells)",
  "명령 묶음 반복 (1~{n}번)": "Repeat command set (1–{n} times)",
  "판 가장자리 규칙": "Board edge rule",
  "가장자리에서 멈추기 (정상 규칙)": "Stop at the edge (correct rule)",
  "반대편으로 넘어가기 (학습용 규칙)": "Wrap to the other side (practice rule)",
  "조건 규칙 · 만약 다음 칸이 막혀 있으면 (판 끝·이미 칠한 칸)":
    "Condition rule · If the next cell is blocked (board edge or already colored)",
  "조건 없음 (가장자리 규칙을 따름)": "No condition (follow the edge rule)",
  "오른쪽으로 돌아서 계속 가기": "Turn right and keep going",
  "명령 묶음 · 위에서부터 차례대로": "Command set · in order from the top",
  "명령 {n} 방향": "Command {n} direction",
  "명령 {n} 칸 수": "Command {n} cells",
  "명령 {n} 삭제": "Delete command {n}",
  "명령 추가": "Add command",
  "목표 모양 · 칸을 눌러 넣고 빼요":
    "Target shape · tap cells to add or remove",
  "목표 칸 고르기": "Choose target cells",
  "목표 칸 {id}": "Target cell {id}",
  "명령은 {n}개까지, 한 명령은 {k}칸까지예요. 칸 이름은 (가로, 세로)이고 왼쪽 위가 (0,0)이에요.":
    "Up to {n} commands, and up to {k} cells per command. Cells are named (across, down), and the top left is (0,0).",
  "아직 기록하지 않았어요.": "Not recorded yet.",
  확인됨: "Checked",
  "만든 결과와, 만들어 온 과정": "What you made, and how you made it",
  "나의 과정 포트폴리오": "My process portfolio",
  "쓴 문장의 길이가 아닌, 생각과 검사의 근거를 모아요.":
    "We collect the reasons behind your thinking and checks, not how long you wrote.",
  "이어서 기록하기": "Keep recording",
  "뚝딱 작품": "Ttukttak work",
  "작품 파일": "Work file",
  "인쇄 / PDF 저장": "Print / Save PDF",
  "과정 기록": "Process record",
  "{n}단계": "Step {n}",
  "기록 남음": "Recorded",
  "01. 만들 앱과 처음 정한 요구사항": "01. The app and first requirements",
  "사용할 사람": "Who will use it",
  "해결할 문제": "Problem to solve",
  "처음 정한 기능": "First planned features",
  "처음 완료 조건": "First done-when rules",
  "현재 완료 조건": "Current done-when rules",
  "입력과 예외": "Inputs and exceptions",
  "처음 쓴 요청문": "First request",
  "정리한 요청문": "Cleaned-up request",
  "02. 실행 전 예상": "02. Prediction before running",
  "현재 설정 실행 기록:": "Current settings run record:",
  "직접 버튼을 눌러 봄": "Pressed the buttons myself",
  "현재 설정은 아직 실행하지 않음": "Current settings not run yet",
  "03. 기대와 실제 · 검사 기록": "03. Expected vs. actual · check records",
  "자동 검사는 기본 연습 템플릿의 동작을 확인합니다. 직접 확인과 의견은 사용자가 기록한 내용입니다.":
    "Auto check tests the basic practice template's behavior. Hands-on checks and feedback are what users recorded.",
  "학습 검사 기록표 · 좌우 방향키로 이동해 읽기":
    "Learning check table · use left/right arrow keys to read",
  "검사한 작품 / 출처": "Checked work / source",
  "검사와 기대": "Check and expected result",
  "실제 결과": "Actual result",
  판정: "Result",
  "아직 검사 기록이 없어요.": "No check records yet.",
  "04. 발견한 문제와 수정 · 재검사": "04. Problems found, fixes, and rechecks",
  "수정 전후 버전": "Versions before and after fixing",
  "저장한 이유:": "Reason saved:",
  "수정 이유:": "Reason for fix:",
  "해당 설정 검사:": "Checks for these settings:",
  미기록: "Not recorded",
  "원본 설정 데이터 보기": "View original settings data",
  "05. 작동 원리와 새로운 과제에 적용":
    "05. How it works and using it in new tasks",
  "도움받은 내용": "Help I got",
  "미션 힌트:": "Mission hint:",
  "{n}번째 힌트까지 열어 봄": "Opened up to hint {n}",
  "열어 보지 않음": "Not opened",
  "06. 실제 AI 제작 활동 (별도 기록)":
    "06. Real AI build activity (separate record)",
  "사용 도구:": "Tool used:",
  "도움:": "Help:",
  "실행 전 예상:": "Prediction before running:",
  "검사 기준:": "Check criteria:",
  "실제 관찰:": "What I actually saw:",
  "사용자 판정:": "My judgment:",
  "기준 충족을 관찰함": "Saw that it met the criteria",
  "수정할 점을 관찰함": "Saw something to fix",
  "수정 요청:": "Fix request:",
  "요청문 복사 여부로 실제 AI 제작 완료를 판단하지 않으며, 외부 AI 코드를 자동으로 검증하지 않습니다.":
    "Copying a request does not mean the real AI build is done, and code from outside AI is not checked automatically.",
  "07. 과정 평가 · 나와 선생님": "07. Process assessment · Me and my teacher",
  "작품 기록을 근거로 매긴 단계예요. 앱이 자동으로 매긴 점수가 아니에요.":
    "These levels are based on your work records. They are not scores the app gave automatically.",
  "과정 평가 비교표 · 좌우 방향키로 이동해 읽기":
    "Process assessment comparison table · Use the left and right arrow keys to read",
  "관찰 항목": "What we looked at",
  "나의 평가": "My assessment",
  "선생님의 평가": "Teacher's assessment",
  "스스로 돌아보며 다음에 해 볼 것": "Looking back: what I'll try next",
  "선생님 · 확인한 근거와 다음 도움":
    "Teacher · Evidence checked and next help",
  "선생님 평가:": "Teacher's assessment:",
  "준비된 퀴즈 앱": "Ready-made quiz template",
  완료: "Done",
  "문제 {i} / {n}": "Question {i} / {n}",
  "{n}점": "{n} pts",
  "퀴즈를 모두 풀었어요!": "You finished the quiz!",
  "최종 점수": "Final score",
  "결과 보기": "See results",
  "다음 문제": "Next question",
  "답이라고 생각하는 것을 눌러 보세요.": "Tap the answer you think is right.",
  "↺ 다시 시작": "↺ Start over",
  점수: "Score",
  "문제 번호": "Question number",
  "이미 답함": "Already answered",
  예: "Yes",
  아니요: "No",
  "채점 규칙:": "Scoring rule:",
  "아직 답하지 않았을 때만 점수 반영": "Add points only if not answered yet",
  "누를 때마다 점수 반영 (학습용)": "Add points on every tap (practice)",
  "문제당 {n}점": "{n} pts per question",
  "준비된 이야기 앱": "Ready-made story template",
  "나의 선택, 새로운 장면": "My choice, a new scene",
  "이야기의 결말": "The end of the story",
  "↺ 처음으로 돌아가기": "↺ Back to the start",
  "동작 설명 · 장면의 연결": "How it works · Linking scenes",
  "선택을 누르면 → 이어진 장면을 찾고 → 그 장면을 보여 줘요":
    "Press a choice → find the linked scene → show that scene",
  "현재 장면:": "Current scene:",
  "준비된 타이머 앱": "Ready-made timer template",
  "시간이 흐르고 있어요": "Time is running",
  "시간 종료": "Time's up",
  "멈춘 상태": "Paused",
  시작: "Start",
  재개: "Resume",
  일시정지: "Pause",
  초기화: "Reset",
  "종료 안내 표시가 꺼져 있어요.": "The time's-up message is turned off.",
  "시작 전 시간을 예상해 보세요.":
    "Before you start, guess how long it will take.",
  "동작 설명 · 시간과 상태": "How it works · Time and state",
  "시작을 누르면 → 이미 돌고 있는지 확인하고 → 끝나는 때를 기억해 → 남은 시간을 보여 줘요":
    "Press start → check if it is already running → remember the end time → show the time left",
  "남은 초": "Seconds left",
  "실행 중": "Running",
  "안내 횟수": "Message count",
  "멈추면 남은 시간을 기억해요. 다른 화면에 다녀오면 타이머는 멈춘 상태로 돌아와요.":
    "When paused, it remembers the time left. If you visit another screen, the timer comes back paused.",
  "뚝딱 바이브 공작소 홈": "Ttukttak Vibe Workshop home",
  앱: "App",
  설치: "Install",
  "QR 코드로 접속": "Open with QR code",
  "전체 메뉴": "All menus",
  "첫 작품 만들기": "Make your first work",
  "작은 앱으로 배우는 코딩의 원리": "Learn how coding works with tiny apps",
  "누가 사용하나요": "Who is it for?",
  "퀴즈·이야기·타이머를 만들고 고치며 배워요":
    "Learn by making and fixing quizzes, stories, and timers",
  "직접 해 보고 싶어요": "I want to try it myself",
  "학생으로 시작": "Start as a student",
  "3분 체험에서 작은 퀴즈를 고쳐봐요": "Fix a small quiz in a 3-minute tryout",
  "체험 시작": "Start tryout",
  "수업에 활용하고 싶어요": "I want to use it in class",
  "교사로 시작": "Start as a teacher",
  "40분 수업과 활동지를 준비해요":
    "Get a 40-minute lesson and worksheets ready",
  "수업 준비": "Prepare lesson",
  "전에 만든 작품이 있나요?": "Have you made a work before?",
  "이어서 만들기": "Keep making",
  "가입 없이 시작해요": "Start without signing up",
  "학습 기록은 내 기기에 남아요": "Your learning records stay on your device",
  "채점 규칙": "Scoring rule",
  "문제당 한 번 (정상 규칙)": "Once per question (normal rule)",
  "누를 때마다 (학습용 규칙)": "On every tap (practice rule)",
  "문제당 점수 (1~10)": "Points per question (1–10)",
  "다시 시작할 때 점수 초기화": "Reset score when starting over",
  "정답 안내": "Correct answer message",
  "오답 안내": "Wrong answer message",
  "문항 {n}": "Question {n}",
  "문항 {n} 내용": "Question {n} text",
  "문항 {n} 선택지 {k}": "Question {n} choice {k}",
  "문항 {n} 정답": "Question {n} answer",
  "{n}번": "No. {n}",
  "새 선택지": "New choice",
  "선택지 추가": "Add choice",
  "마지막 선택지 삭제": "Delete last choice",
  "문항 삭제": "Delete question",
  "새 문제를 적어 주세요.": "Write a new question.",
  "선택 1": "Choice 1",
  "선택 2": "Choice 2",
  "문항 추가": "Add question",
  "최대 문항 20개 · 선택지 6개. 설정을 바꾸면 실행 화면은 처음으로 돌아가요.":
    "Up to 20 questions · 6 choices. Changing settings sends the run screen back to the start.",
  "시작 장면": "Start scene",
  "장면 {n}": "Scene {n}",
  "장면 {n} 제목": "Scene {n} title",
  "장면 {n} 설명": "Scene {n} description",
  다음으로: "Next",
  "결말 장면": "Ending scene",
  "도달해야 하는 결말에 포함": "Include in endings to reach",
  "장면 {n} 선택 {k}": "Scene {n} choice {k}",
  "도착 장면 {n}": "Goes to scene {n}",
  "이 선택 삭제": "Delete this choice",
  "새로운 길": "A new path",
  "선택 추가": "Add choice",
  "장면 삭제": "Delete scene",
  "새로운 결말": "A new ending",
  "어떤 일이 생겼나요?": "What happened?",
  "새 장면 추가": "Add new scene",
  "최대 장면 24개 · 장면마다 선택 6개. 장면을 삭제하면 해당 장면으로 가던 길은 시작 장면으로 연결돼요.":
    "Up to 24 scenes · 6 choices per scene. If you delete a scene, paths that led to it will link to the start scene.",
  "제한 시간 (1~3,600초)": "Time limit (1–3,600 seconds)",
  "0초가 되면 종료 안내 표시": "Show time's-up message at 0 seconds",
  "종료 안내 문장": "Time's-up message",
  "시작을 여러 번 눌러도 한 번만 실행해요. 남은 시간은 0보다 작아지지 않고, 종료 안내는 한 번만 나와요.":
    "Pressing Start many times runs it only once. Time left never goes below 0, and the time's-up message shows only once.",
  "공유 창으로 파일을 보냈어요.": "Sent the file with the share window.",
  "공유하지 못했어요. 내려받기로 저장해 보내 주세요.":
    "Couldn't share. Please download it and send it.",
  "장면 연결 지도": "Scene link map",
  "시작에서 갈 수 없는 장면 {n}개": "Scenes not reachable from start: {n}",
  "모든 장면에 갈 수 있어요": "Every scene can be reached",
  "닿을 수 없는 목표 결말 {n}개": "Goal endings that can't be reached: {n}",
  "장면 {n}개의 연결 지도. 아래 목록에 같은 연결이 있어요.":
    "Link map of {n} scenes. The list below shows the same links.",
  "갈 수 없음": "Can't reach",
  "목표 결말": "Goal ending",
  결말: "Ending",
  장면: "Scene",
  "시작에서 갈 수 없어요": "Can't be reached from the start",
  "기본 연습실": "Basic practice room",
  "실제 AI 제작 활동": "Real AI build activity",
  "이 탭은 읽기 전용이에요. 두 탭에서 함께 고치면 나중에 저장한 쪽이 앞의 내용을 덮어쓸 수 있어요.":
    "This tab is read-only. If you edit in two tabs, the one saved last may overwrite the other.",
  "실행 화면도 이 설정을 사용해요": "The run screen uses these settings too",
  "학습용 오류 규칙 포함": "Include practice bug rules",
  "현재 설정으로 검사해 보세요": "Check with the current settings",
  "실제 AI 제작 기록": "Real AI build record",
  "준비된 코드와 규칙을 바꾸며 연습해요.":
    "Practice by changing ready-made code and rules.",
  "외부 도구는 교사·성인이 조작해요.":
    "A teacher or adult uses the outside tools.",
  "실제 AI 활동": "Real AI activity",
  "요청은 여기서, 실제 제작은 외부 도구에서":
    "Write the request here, build it in an outside tool",
  "내가 쓴 요청문과 검사 조건을 교사·성인에게 전달해요. 교사·성인이 외부 AI 도구로 만들고 실행하면, 그 결과를 함께 관찰해요.":
    "Give your request and check conditions to a teacher or adult. When they build and run it with an outside AI tool, watch the result together.",
  "외부 AI 개발 도구에 요청문을 붙여 넣어 생성·실행한 뒤 직접 관찰한 결과를 기록하세요.":
    "Paste the request into an outside AI coding tool, build and run it, then record what you saw yourself.",
  "복사만으로 실제 제작이 완료되지는 않아요.":
    "Copying alone does not finish the real build.",
  "제작 요청문 복사": "Copy build request",
  "수정 요청문 복사": "Copy fix request",
  "실제로 사용한 외부 AI 도구명": "Name of the outside AI tool you used",
  "도구에서 도움받은 내용": "How the tool helped",
  "외부 실행 전 예상": "Prediction before running outside",
  "외부 결과의 검사 기준": "Check criteria for the outside result",
  "실제로 실행하여 관찰한 결과": "What I saw when I actually ran it",
  "내가 확인한 외부 결과": "Outside result I checked",
  "직접 검사 기준 충족을 관찰함": "Saw it meet my check criteria myself",
  "수정할 동작을 관찰함": "Saw a behavior to fix",
  "외부 AI에 보낼 수정 요청문": "Fix request to send to outside AI",
  "이 수정 요청문 복사": "Copy this fix request",
  "아래 실행 화면과 자동 검사는 기본 연습 템플릿만 확인해요. 외부 AI 코드의 동작을 자동 검증하지 않아요.":
    "The run screen and auto check below only check the basic practice template. They do not check outside AI code automatically.",
  "아래 내용은 시작 예시예요. 내 생각에 맞게 고치고, 아래의 ‘이 약속으로 만들기’를 눌러 확인해요.":
    "This is a starting example. Change it to match your idea, then tap “Make with this promise” below to check.",
  "작품 제목": "Work title",
  "입력 · 조건 · 앱이 기억하는 값":
    "Input · Condition · Values the app remembers",
  "입력은 내가 누른 답이에요. 조건은 “정답인가? 이미 답했나?”를 확인하는 약속이에요. 앱은 점수와 문제 번호처럼 다음 행동에도 필요한 값을 기억해요.":
    "Input is the answer you tapped. A condition is a rule that checks “Is it right? Was it already answered?” The app remembers values it needs next, like the score and question number.",
  "글쓰기가 어렵다면 · 낱말 블록으로 만들기":
    "If writing is hard · Build with word blocks",
  "내가 처음 쓴 요청문 (원문)": "My first request (original text)",
  "우리 반 친구가 쓸 퀴즈를 만들고 싶어요. 답을 고르면…":
    "I want to make a quiz for my classmates. When you pick an answer…",
  "목적과 원하는 기능을 자유롭게 적으세요.":
    "Write your goal and the features you want.",
  "만들기 약속으로 요청문 정리": "Tidy up the request with build promises",
  "정리한 제작 요청문": "Tidied-up build request",
  "원문은 따로 보존해요. 자유롭게 적은 문장을 실행 코드로 바꾸지 않아요. 실행 결과는 다음 단계에서 확인한 설정과 규칙에 따라 결정돼요.":
    "The original text is kept separately. Free writing is not turned into code. What happens when it runs depends on the settings and rules you check in the next step.",
  "실행 전 나의 예상": "My prediction before running",
  "이렇게 누르면… 이렇게 될 것 같아요. 왜냐하면…":
    "If I tap this… I think this will happen. Because…",
  "예상 문장 시작 블록": "Prediction sentence starter blocks",
  "설정과 규칙": "Settings and rules",
  "설정을 바꾸면 새 설정 버전이 생겨요. 이전 검사 기록은 보존되며 재검사가 필요해요.":
    "Changing settings makes a new settings version. Earlier check records are kept, and you need to check again.",
  "이번 수정 과제": "This fix task",
  "바꾼 내용과 이유를 남겨요": "Write what you changed and why",
  "바꾸려는 동작": "Behavior to change",
  "예: 한 번 답한 문제는 다시 채점하지 않게 바꿨어요.":
    "e.g. I changed it so a question already answered isn't scored again.",
  "왜 이렇게 수정했나요?": "Why did you fix it this way?",
  "문제가 없었다면, 무엇을 더 좋게 바꾸었거나 그대로 둔 이유를 적어도 좋아요.":
    "If there was no problem, you can write what you made better or why you left it as is.",
  "수정 요청문을 보낼 때 · 자세한 기록":
    "When sending a fix request · Detailed record",
  "친구에게 검사 부탁하기": "Ask a friend to check",
  "요청 파일에는 앱 설정과 검사 항목만 들어가요. 친구가 자기 기기의 ‘친구 작품 검사하기’에서 열어 결과 파일을 돌려주면, ‘파일 가져오기’로 열어 친구 의견 기록으로 더해요.":
    "The request file only has the app settings and check items. When your friend opens it in “Check a friend's work” on their device and sends back a result file, open it with “Import file” to add it as friend feedback.",
  "친구 검사 요청 파일 만들기": "Make a peer check request file",
  "친구 검사 요청": "Peer check request",
  "요청 파일 공유로 보내기": "Send request file with share",
  "설정으로 돌아가 수정하기": "Go back to settings to fix",
  "작동 원리와 배운 점": "How it works and what I learned",
  "내가 누른 것 → 적용한 규칙 → 기억하는 값 → 화면에 나온 결과":
    "What I tapped → Rule used → Value remembered → Result on screen",
  "친구·교사·도구에게 도움받은 내용": "Help from friends, teachers, or tools",
  "어떤 도움을 받았나요? 혼자 했다면 그렇게 적어도 좋아요.":
    "What help did you get? If you did it alone, you can write that.",
  "✓ 검사 확인 기록": "✓ Check record",
  "✓ 설정 변경 후 재검사 기록": "✓ Re-check recorded after changing settings",
  "✓ 수정 이유 작성": "✓ Wrote a reason for the fix",
  "배지는 확인 가능한 기록에 연결돼요. 이해도나 창의성 점수는 자동으로 매기지 않아요.":
    "Badges link to records you can check. Understanding and creativity are not scored automatically.",
  "나의 과정 스스로 평가하기": "Assess my own process",
  "내 기록을 보고 네 가지 항목에서 어디까지 했는지 골라요. 선생님 평가와 함께 포트폴리오에 나와요.":
    "Look at your records and pick how far you got in each of the four areas. It shows in your portfolio with your teacher's rating.",
  "포트폴리오 모아 보기": "View portfolio",
  "이 단계의 기록이 채워졌어요.": "This step's records are filled in.",
  "예시를 읽고, 내 약속을 정한 뒤 아래 버튼으로 확인해 주세요.":
    "Read the example, set your own promise, then check it with the button below.",
  "원문과 정리한 요청문을 모두 적어 주세요.":
    "Please write both the original text and your cleaned-up request.",
  "예상을 적고 현재 설정의 앱을 눌러 보세요.":
    "Write your prediction, then try the app with the current settings.",
  "직접 관찰·수정 이유를 적고, 미확인·수정 필요 항목을 다시 검사해요.":
    "Write what you saw and why you fixed it, then re-check items that are unchecked or need fixing.",
  "작동 원리와 도움받은 내용을 적어 주세요.":
    "Write how it works and what help you got.",
  "빈 만들기 약속을 먼저 채워 주세요.":
    "Please fill in the empty making promises first.",
  "설명과 성찰 기록": "Explanation and reflection",
  "직접 해 보는 작은 앱": "A tiny app to try yourself",
  "기본 연습": "Basic practice",
  "누르기 전에, 어떻게 될지 예상해 볼까요?":
    "Before you tap, can you guess what will happen?",
  "예상을 적은 다음 직접 실행하면 과정 기록으로 남아요.":
    "Write a prediction, then run it, and it is saved in your process record.",
  "먼저 예상 적기": "Write a prediction first",
  "예상과 달라도 괜찮아요.":
    "It's okay if it's different from your prediction.",
  "어떤 규칙 때문인지 찾아보는 게 배움이에요.":
    "Finding which rule caused it is how you learn.",
  "{n} / 30개": "{n} / 30",
  "버전은 고치기 전후의 모습을 이름 붙여 남긴 것이에요. 저장한 모습을 비교하거나 다시 열 수 있어요.":
    "A version is a named snapshot from before or after a fix. You can compare saved versions or open them again.",
  "이번 버전 이름": "Name for this version",
  "예: 중복 점수 수정 후 재검사": "e.g. Re-check after fixing double points",
  "현재 편집본을 버전으로 저장": "Save current draft as a version",
  "자동 저장은 현재 편집 내용을 보관해요. 버전 저장은 설정·검사·수정 이유를 한 묶음으로 남겨요. 복원 전 편집본도 버전으로 보존해요. 버전은 30개·묶음 600KB까지, 직접 검사 글은 항목당 500자까지 보관해요.":
    "Autosave keeps what you are editing now. Saving a version keeps settings, checks, and fix reasons together. The draft from before a restore is also kept as a version. You can keep up to 30 versions (600KB total), and up to 500 characters per check note.",
  "이 버전 복원": "Restore this version",
  "이 버전 삭제": "Delete this version",
  "두 버전에서 바뀐 점": "What changed between the two versions",
  "설정과 기록이 같아요.": "Settings and records are the same.",
  "설정과 규칙은 같아요.": "Settings and rules are the same.",
  "이전에만 있음:": "Only in the earlier one:",
  "다음에 새로 생김:": "New in the later one:",
  "요약에 드러나지 않는 설정(문항·장면 내용 등)이 바뀌었어요.":
    "Settings not shown in the summary (like question or scene content) changed.",
  "바뀐 기록:": "Changed records:",
  "나란히 실행 닫기": "Close side-by-side run",
  "두 버전 나란히 실행해 보기": "Run two versions side by side",
  "이전 버전 실행": "Run earlier version",
  "다음 버전 실행": "Run later version",
  "나란히 실행은 비교용이에요. 여기서 누른 결과는 실행 기록으로 남지 않아요.":
    "Side-by-side run is just for comparing. What you tap here is not saved as a run record.",
  "비교할 이전 버전": "Earlier version to compare",
  "비교할 다음 버전": "Later version to compare",
  "현재 편집본": "Current draft",
  "설정 {rev} · 검사 {n}개": "Settings {rev} · {n} checks",
  "예상:": "Prediction:",
  "원문:": "Original text:",
  "정리한 요청:": "Cleaned-up request:",
  "설정과 해당 검사 기록 자세히 보기": "See settings and their check records",
  "문항 {n}개 · 문제당 {p}점": "{n} questions · {p} points each",
  "채점: {v}": "Scoring: {v}",
  "문제마다 한 번만": "Only once per question",
  "정답을 누를 때마다 (학습용 오류)":
    "Every time the right answer is tapped (practice bug)",
  "다시 시작: {v}": "Restart: {v}",
  "점수·문제 번호·응답 상태 모두 초기화":
    "Reset score, question number, and answers",
  "점수는 유지하고 문제 번호·응답 상태 초기화":
    "Keep score, reset question number and answers",
  "정답 안내: {v}": "Right-answer message: {v}",
  "오답 안내: {v}": "Wrong-answer message: {v}",
  "장면 {n}개 · 도달해야 할 결말 {e}개": "{n} scenes · {e} endings to reach",
  "시작: {v}": "Start: {v}",
  "{from}에서 ‘{choice}’ → {to}": "From {from}, ‘{choice}’ → {to}",
  "판 {s}×{s} · 명령 묶음 {r}번 반복":
    "Board {s}×{s} · repeat commands {r} times",
  "명령: {v}": "Commands: {v}",
  "가장자리: {v}": "At the edge: {v}",
  멈추기: "Stop",
  "반대편으로 넘어가기 (학습용 오류)": "Wrap to the other side (practice bug)",
  "조건: 만약 다음 칸이 막히면 오른쪽으로 돌기":
    "Condition: if the next cell is blocked, turn right",
  "목표 칸 {n}개": "{n} target cells",
  "제한 시간: {n}초": "Time limit: {n} sec",
  "종료 안내: {v}": "End message: {v}",
  표시함: "Shown",
  "표시하지 않음 (학습용 오류)": "Not shown (practice bug)",
  "안내 문장: {v}": "Message: {v}",
  "다시 열면 정지 상태로 시작": "Starts stopped when reopened",
  "이전 설정 (버전 저장 전)": "Earlier settings (before saving a version)",
  "발생 상황": "When it happened",
  "기대한 결과": "Expected result",
  "유지할 동작": "Behavior to keep",
  "수정 후 검사": "Check after fixing",
  "수정 이유": "Reason for fix",
  "기록 보존 상태": "Record safety status",
  "보존 요청 허락됨": "Keep request allowed",
  "보존 요청 전": "Keep not requested yet",
  "사용 중": "In use",
  "사용 가능 약 {n}": "About {n} available",
  "브라우저 저장 공간이 부족해도 이 앱의 기록을 먼저 지우지 않아요. 브라우저 데이터를 직접 삭제하면 지워지니 파일 백업도 함께 해 주세요.":
    "Even if browser storage runs low, this app's records won't be erased first. Deleting browser data yourself will erase them, so back up to a file too.",
  "보존을 요청하지 않으면 저장 공간이 부족할 때 브라우저가 기록을 지울 수 있어요. 공용 기기라면 꼭 파일로도 백업해 주세요.":
    "If you don't ask to keep records, the browser may erase them when storage runs low. On a shared device, be sure to back up to a file too.",
  "저장 공간이 거의 찼어요. 오래된 작품을 백업한 뒤 정리해 주세요.":
    "Storage is almost full. Back up old works, then clean them up.",
  "이 기기에 기록 보존 요청": "Ask to keep records on this device",
  "작은 생각을 만드는 공작소 친구": "Your workshop buddy for small ideas",
  "막히면 힌트를 열어 보세요": "Stuck? Open a hint",
  "힌트 {n}": "Hint {n}",
  "기기 설정을 저장하지 못했어요. 현재 화면에서는 계속 사용할 수 있어요. 파일 백업을 권장해요.":
    "Couldn't save device settings. You can keep using this screen. Backing up to a file is recommended.",
  "기기 저장소를 열 수 없어요. 편집은 계속할 수 있으며, 파일로 내보내어 보관해 주세요.":
    "Can't open device storage. You can keep editing, but please export to a file to keep it.",
  "다른 탭에서 이 작품을 편집하고 있어요. 이 탭에서 편집하기를 누른 뒤 다시 시도해 주세요.":
    "This work is being edited in another tab. Tap Edit in this tab, then try again.",
  "한 단계 되돌렸어요.": "Undid one step.",
  "되돌린 것을 다시 했어요.": "Redid what you undid.",
  "먼저 복사할 내용을 작성해 주세요.": "Please write something to copy first.",
  "클립보드에 복사했어요.": "Copied to clipboard.",
  "작품 JSON 파일의 다운로드를 요청했어요.":
    "Requested download of the work JSON file.",
  "파일을 만들지 못했어요. 불필요한 버전을 백업 후 정리해 주세요.":
    "Couldn't make the file. Back up and remove versions you don't need.",
  "백업할 작품이 없어요.": "No works to back up.",
  "선택한 작품을 삭제했어요.": "Deleted the selected work.",
  "다음 사용자는 새 작품으로 시작해요.":
    "The next user starts with a new work.",
  "버전은 작품당 30개까지예요. 파일로 백업해 주세요.":
    "Each work can have up to 30 versions. Please back up to a file.",
  "버전 이름을 적어 주세요.": "Please name the version.",
  "수정 버전 묶음은 600KB까지예요. 파일 백업 후 새 작품으로 이어 가거나 불필요한 버전을 삭제해 주세요.":
    "Versions can total up to 600KB. Back up to a file and continue in a new work, or delete versions you don't need.",
  "복원 전 편집본을 보존할 공간이 필요해요. 먼저 파일로 백업해 주세요.":
    "Space is needed to keep the draft from before restoring. Please back up to a file first.",
  "복원 전 편집본을 보존할 공간이 부족해요. 먼저 파일로 백업하고 불필요한 버전을 삭제해 주세요.":
    "Not enough space to keep the draft from before restoring. Back up to a file first and delete versions you don't need.",
  "선택한 설정과 검사 기록을 복원했어요. 실행은 처음·정지 상태로 열려요.":
    "Restored the selected settings and check records. The app opens at the start, stopped.",
  "친구 검사 요청 파일이에요. 친구 작품 검사하기 화면에서 열었어요.":
    "This is a peer check request file. It opened in the Check a friend's work screen.",
  "이번 미션의 카드는 이미 준비되어 있어요. 실제 결과와 확인 상태를 기록해 주세요.":
    "Cards for this mission are already ready. Record the actual results and check status.",
  "친구 작품을 열었어요. 먼저 예상하고 직접 눌러 보세요.":
    "Opened your friend's work. Predict first, then try it yourself.",
  "파일을 다시 골라 주세요.": "Please choose the file again.",
  "검사 결과 파일을 만들었어요. 친구에게 돌려주면 친구가 ‘파일 가져오기’로 열어요.":
    "Made the check result file. Give it back to your friend, who opens it with ‘Import file’.",
  "완성 예제 눌러보기": "Try finished examples",
  "과정 평가표": "Process rubric",
  "학급 작품 모으기": "Collect class works",
  "어떤 상황에서 생긴 문제인가요?": "When did the problem happen?",
  "그대로 유지할 동작": "Behavior to keep the same",
  "수정 후 다시 할 검사": "Check to do again after fixing",
  "브라우저가 이 기기의 기록 보존을 허락했어요.":
    "The browser allowed keeping records on this device.",
  "브라우저가 보존을 허락하지 않았어요. 앱을 홈 화면에 설치하거나 자주 쓰면 허락될 수 있어요. 파일 백업을 권장해요.":
    "The browser didn't allow keeping records. Installing the app on your home screen or using it often may help. Backing up to a file is recommended.",
  "이 작품을 삭제할까요?": "Delete this work?",
  "이 앱의 데이터 전체를 삭제할까요?": "Delete all of this app's data?",
  "다음 사용자를 시작할까요?": "Start the next user?",
  "기존 작품은 삭제하지 않지만 목록에서 접어 두고, 이어서 학습 연결을 비워요. 공용 기록은 내 작품 화면에서 명시적으로 다시 열 수 있어요. 다음 사용자는 새 미션부터 시작해요.":
    "Existing works are not deleted, but they are folded away in the list and the continue-learning link is cleared. Shared records can be reopened on purpose from the My works screen. The next user starts from a new mission.",
  "다음 사용자로 시작": "Start as next user",
  "복원 전 편집본": "Draft before restore",
  "선택한 학습 기록을 삭제할까요?": "Delete the selected learning records?",
  "이 수정 버전을 삭제할까요?": "Delete this fixed version?",
  "답을 누르면 맞았는지 알려 줘요.": "Tap an answer to see if it's right.",
  "점수를 보여 줘요.": "Shows the score.",
  "마지막에 결과를 보여 줘요.": "Shows the result at the end.",
  "같은 답을 여러 번 눌러도 점수는 한 번만 올라요.":
    "Tapping the same answer many times adds points only once.",
  "다시 시작하면 0점이 돼요.": "Restarting sets the score to 0.",
  "고른 길에 따라 다른 장면이 나와요.":
    "Different paths lead to different scenes.",
  "결말이 두 개 있어요.": "There are two endings.",
  "모든 길은 있는 장면으로 가요.": "Every path goes to a real scene.",
  "처음으로 돌아갈 수 있어요.": "You can go back to the start.",
  "시작을 누르면 시간이 줄어요.": "Tap Start and the time counts down.",
  "멈췄다가 이어 갈 수 있어요.": "You can pause and keep going.",
  "0초가 되면 알려 줘요.": "It tells you when it hits 0 seconds.",
  "시작을 여러 번 눌러도 하나만 돌아가요.":
    "Tapping Start many times runs only one timer.",
  "시간은 0보다 작아지지 않아요.": "Time never goes below 0.",
  "명령대로 칸을 칠해요.": "Colors cells by the commands.",
  "같은 명령을 반복해요.": "Repeats the same commands.",
  "목표 모양과 비교해요.": "Compares with the target shape.",
  "판 끝에서 멈춰요.": "Stops at the edge of the board.",
  "처음으로 누르면 빈 판이 돼요.": "Tap Start over for an empty board.",
  "이렇게 누르면": "If I tap this",
  "이렇게 될 것 같아요.": "I think this will happen.",
  왜냐하면: "Because",
  오른쪽: "Right",
  아래: "Down",
  왼쪽: "Left",
  위: "Up",
  "문제와 요구사항": "Problem and needs",
  "사용할 사람과 불편한 점을 고른다.":
    "Picks who will use it and what bothers them.",
  "목적·기능·완료 조건을 연결한다.":
    "Connects goal, features, and done conditions.",
  "다른 사용자의 문제에 맞게 조건을 바꾸고 설명한다.":
    "Changes conditions to fit another user's problem and explains them.",
  "작동 원리 이해": "Understanding how it works",
  "입력과 화면 결과를 찾는다.": "Finds inputs and screen results.",
  "규칙과 앱이 기억하는 값을 연결한다.":
    "Connects rules with values the app remembers.",
  "상태 변화와 예외 상황의 원리를 설명하고 적용한다.":
    "Explains and applies how states change and how special cases work.",
  "검사와 수정": "Checking and fixing",
  "예상과 관찰을 기록한다.": "Records predictions and observations.",
  "기대·실제 결과를 비교하고 수정 후 재검사한다.":
    "Compares expected and actual results, and re-checks after fixing.",
  "검사 근거로 수정 이유를 설명하고 새로운 검사를 설계한다.":
    "Explains fix reasons with check evidence and designs new checks.",
  "설명과 새로운 과제에 적용": "Explaining and applying to new tasks",
  "바꾼 부분을 말한다.": "Tells what was changed.",
  "도움받은 내용과 변경 이유를 설명한다.":
    "Explains what help was used and why things changed.",
  "다른 조건의 과제에 배운 방법을 옮겨 설명한다.":
    "Explains how to use learned methods on a task with different conditions.",
  수행: "Doing",
  "관찰 기록 있음": "Has observation notes",
  "실제 결과 미기록": "Actual result not recorded",
  "시작 작품 · 현재 편집본": "Starter work · current draft",
  "가져온 복사본 · 현재 편집본": "Imported copy · current draft",
  "같은 정답 세 번": "Same right answer three times",
  "오답 점수": "Points for wrong answers",
  "마지막 결과": "Final result",
  "다시 시작 상태": "Restart state",
  "모든 선택의 연결": "All choices connected",
  "의도한 결말 도달": "Reaching the intended ending",
  "처음 장면": "First scene",
  "연속 시작": "Starting many times",
  "멈춤과 재개": "Pause and resume",
  "0초와 종료 안내": "0 seconds and end message",
  "목표 모양": "Target shape",
  "판 가장자리": "Board edge",
  "반복 실행": "Repeat run",
  "처음으로 다시 그리기": "Start over and redraw",
  "선생님 미션 「{title}」을 미션 공작대에 더했어요.":
    "Added the teacher's mission “{title}” to Mission Crew.",
  "수업 끝 정리 도우미": "End-of-class cleanup helper",
  "QR로 받기": "Get by QR",
  "화면 보기": "Display",
  "고대비 화면": "High-contrast screen",
  "읽기 쉬운 글꼴 · 넓은 줄 간격": "Easy-to-read font · Wider line spacing",
  "앱이 찾은 문제와 맞춤 힌트": "Problems the app found and hints for you",
  "힌트 보기": "See hint",
  "규칙으로 찾은 힌트예요. 고친 뒤에는 ‘현재 설정 자동 검사’를 다시 눌러 확인하고, 직접 눌러 본 결과도 기록해요.":
    "This hint comes from the rules. After you fix it, press ‘Auto-check current settings’ again, and write down what you saw when you tried it yourself.",
  "선생님 미션": "Teacher's mission",
  "방향키로 칸을 옮기고 Enter나 스페이스로 넣고 빼요.":
    "Use the arrow keys to move between cells. Press Enter or Space to add or remove.",
  "열지 못했어요.": "Couldn't open it.",
  "짝 활동 · 관찰자": "Pair activity · Observer",
  "친구가 보낸 요청 파일을 열어 앱을 직접 써 보고, 본 것을 적어 돌려줘요. 이 기기에는 저장하지 않아요.":
    "Open the request file your friend sent, try the app yourself, and write what you saw to send back. Nothing is saved on this device.",
  "친구 검사 요청 파일 열기": "Open a friend's check request file",
  "친구 검사 요청 파일": "Friend's check request file",
  "아직 연 요청 파일이 없어요": "No request file opened yet",
  "친구가 작업실의 검사 단계에서":
    "Open the file your friend made in the workshop's Check step with",
  "로 만든 파일을 열어 주세요.": ".",
  "비난 대신 본 것을 적어요. “~을 눌렀더니 ~이 나왔어요.”처럼요.":
    "Write what you saw, not blame. Like: “When I pressed ~, ~ showed up.”",
  "검사한 친구 (이름이나 별명)": "Friend who checked (name or nickname)",
  "기대:": "Expected:",
  "실제로 본 결과": "What I actually saw",
  "기대대로 됨": "Worked as expected",
  "고칠 점이 있음": "Something to fix",
  "이해된 점과 헷갈린 점": "What made sense and what was confusing",
  "검사 결과 파일 내려받기": "Download check result file",
  "친구 검사 결과": "Friend's check result",
  "친구가 만든 앱": "App made by a friend",
  "붙일 친구 검사 결과가 없어요": "No friend's check result to add",
  "내 작품 선반의 파일 가져오기로 친구 검사 결과 파일을 열어 주세요.":
    "Open the friend's check result file with ‘Import file’ on My Works shelf.",
  "검사 결과를 붙일 작품 고르기": "Choose a work to add the check result to",
  "요청을 보낸 작품을 이 기기에서 찾지 못했어요. 작품을 파일로 옮기면 작품 이름표가 새로 바뀌어요.":
    "Couldn't find the requested work on this device. Moving a work by file gives it a new ID.",
  "요청한 작품: 「{title}」.": "Requested work: “{title}”.",
  "같은 작품을 골라 주세요.": "Please choose the same work.",
  "같은 미션": "Same mission",
  "「{title}」에 검사 결과 합치기": "Add check result to “{title}”",
  "이 작품에 합치기": "Add to this work",
  "이 기기에 작품이 없어요": "No works on this device",
  "먼저 작품 파일을 가져온 뒤 검사 결과 파일을 다시 열어 주세요.":
    "Import the work file first, then open the check result file again.",
  "앱 파일(HTML)을 내려받았어요. 인터넷 없이 브라우저에서 열려요.":
    "Downloaded the app file (HTML). It opens in a browser without the internet.",
  "앱 파일로 내보내기": "Export as app file",
  "QR에 담기에는 작품이 커요. 파일 내려받기나 공유로 보내 주세요.":
    "This work is too big for a QR code. Send it by downloading a file or sharing.",
  "받기 주소가 담긴 QR 코드": "QR code with the receive link",
  "받을 기기의 카메라 앱으로 QR을 비춰요.":
    "Point the receiving device's camera app at the QR code.",
  "열린 주소에서 ‘받기’를 눌러요.": "On the page that opens, press ‘Receive’.",
  "QR에는 작품 설정만 들어가고 다른 학습 기록은 들어가지 않아요. 주소의 # 뒤쪽은 서버로 보내지지 않아요.":
    "The QR code holds only the work's settings, not other learning records. The part of the link after # is never sent to a server.",
  "받기 주소를 복사했어요.": "Copied the receive link.",
  "주소를 복사하지 못했어요. QR을 비춰 주세요.":
    "Couldn't copy the link. Please scan the QR code.",
  "주소 복사": "Copy link",
  "QR로 받은 내용을 읽고 있어요…": "Reading what came from the QR code…",
  "작품 「{title}」이 왔어요": "The work “{title}” has arrived",
  "친구가 「{title}」 검사를 부탁했어요":
    "A friend asked you to check “{title}”",
  "받으면 이 기기에 새 작품으로 더해요. 보낸 사람의 작품은 바뀌지 않아요.":
    "Receiving adds it as a new work on this device. The sender's work won't change.",
  "친구 작품 검사하기 화면에서 열어요. 이 기기에는 저장하지 않아요.":
    "Opens in ‘Check a friend's work’. Nothing is saved on this device.",
  "새 작품으로 받기": "Receive as new work",
  "친구 작품 검사하기로 열기": "Open in ‘Check a friend's work’",
  "받지 않기": "Don't receive",
  "낯선 말은 쉽게 풀어볼까요?": "Want tricky words explained simply?",
  "5초가 끝났어요! 잠깐 쉬어 가요.": "5 seconds are up! Take a short break.",
  "완성 예제부터 눌러보세요": "Start by trying a finished example",
  "어떤 앱을 만드는 곳인가요?": "What kind of apps do you make here?",
  "답을 고르고, 길을 바꾸고, 시간을 멈춰 보세요. 이 체험은 작품을 저장하지 않아요.":
    "Pick answers, change paths, and stop the clock. This demo doesn't save any work.",
  "완성 예제 선택": "Choose a finished example",
  "이제 내가 고쳐보기 · 3분": "Now fix it yourself · 3 min",
  "저장하지 않는 완성 예제": "Finished example (not saved)",
  "다섯 장면으로 보는 앱 만들기": "Making an app in five scenes",
  "완성 화면보다 예상하고 고친 이유가 중요해요.":
    "Your predictions and reasons for fixes matter more than the finished screen.",
  "작업실의 {stage}": "Workshop: {stage}",
  "{stage} 실제 화면 크게 보기 (새 탭)":
    "See the real {stage} screen bigger (new tab)",
  "{stage} 단계의 실제 작업실 화면":
    "The real workshop screen for the {stage} step",
  "규칙 비교 예제": "Rule comparison example",
  "이렇게 고치며 원리를 배워요": "Learn how it works by fixing it",
  "같은 문제의 같은 정답을 세 번 눌렀을 때, 두 규칙을 비교해 보세요.":
    "Press the same right answer to the same question three times and compare the two rules.",
  "고치기 전": "Before fixing",
  "누를 때마다 점수가 올라가요": "The score goes up every time you press",
  "버튼을 누를 때마다 1점씩 더하는 규칙":
    "A rule that adds 1 point every time you press the button",
  "고친 후": "After fixing",
  "한 문제는 한 번만 채점해요": "Each question is scored only once",
  "이미 답한 문제인지 기억하고 확인하는 규칙":
    "A rule that remembers and checks if a question was already answered",
  "같은 정답 세 번 비교하기": "Compare the same answer three times",
  "내 손으로 고쳐보기 →": "Fix it yourself →",
  "고친 까닭: 누른 횟수보다 맞힌 문제 수를 세려면, 이미 답했는지 기억해야 해요.":
    "Why we fixed it: To count correct questions instead of presses, the app must remember if you already answered.",
  "우리 수업에서는 이렇게 써요": "How we use it in class",
  "수업 아이디어예요. 문항·이야기·시간은 배운 내용에 맞게 바꿔요.":
    "These are class ideas. Change the questions, stories, and times to fit what you learned.",
  "{subject} 수업 아이디어": "{subject} class ideas",
  "{subject} 활동 안내 열기": "Open {subject} activity guide",
  "선생님의 수업 준비": "Teacher's class prep",
  "내일 바로 하는 40분 수업": "A 40-minute lesson you can teach tomorrow",
  "기기 1대당 2명 · 활동지 1인 1부 · 학생 계정 가입 없이 시작해요.":
    "2 students per device · 1 worksheet each · Start without student accounts.",
  "준비할 차시": "Lesson to prepare",
  "{n}차시": "Lesson {n}",
  "오늘의 목표": "Today's goal",
  준비물: "Materials",
  "브라우저에서 미션과 저장 상태를 먼저 확인하세요.":
    "First, check the mission and save status in the browser.",
  "도입 5분": "Intro 5 min",
  "활동 30분": "Activity 30 min",
  "정리 5분": "Wrap-up 5 min",
  "이 수업 미션 열기": "Open this lesson's mission",
  "이 차시 활동지 받기 · 2쪽": "Get this lesson's worksheet · 2 pages",
  "교사용 안내서 열기 · 새 탭": "Open teacher's guide · New tab",
  "전체 자료와 8차시 안내": "All materials and the 8-lesson guide",
  "다른 차시도 준비하기": "Prepare another lesson",
  "6차시의 외부 AI 도구는 교사·성인이 조작해요. 사전 예제를 준비하고 생성·미실행을 구별해 기록해요.":
    "In Lesson 6, a teacher or adult runs the outside AI tool. Prepare examples ahead, and record what was made and what wasn't run separately.",
  "수업에서 살펴볼 것": "What to watch for in class",
  "기기 문제가 생기면": "If a device has problems",
  "도움 조절": "Adjusting support",
  "3~4학년은 교사가 읽어 주고 선택 카드로 말해요. 5~6학년은 짝과 예상·실제·이유를 기록해요. 빠른 학생은 조건을 하나 더 바꾸고 재검사해요.":
    "For grades 3–4, the teacher reads aloud and students answer with choice cards. Grades 5–6 record prediction, actual result, and reason with a partner. Fast finishers change one more condition and check again.",
  "먼저 눌러보고, 하나만 고쳐봐요": "Try it first, then fix just one thing",
  "처음이어도 괜찮아요. 예제에서 시작하고 내 작품으로 이어갈 수 있어요.":
    "It's OK if you're new. Start from an example and continue with your own work.",
  홈으로: "Home",
  "처음이라면 · 예제 눌러보기": "New here? · Try an example",
  "3~4학년 · 선생님과 말로 설명":
    "Grades 3–4 · Explain out loud with the teacher",
  "5~6학년 · 짝과 예상·검사": "Grades 5–6 · Predict and check with a partner",
  "다음은 3분 첫 체험": "Next: 3-minute first try",
  "정답을 세 번 누르고 점수 규칙을 직접 고쳐봐요. 시간 제한은 없어요.":
    "Press the right answer three times and fix the scoring rule yourself. No time limit.",
  "3분 체험 시작 →": "Start the 3-minute try →",
  "한 차시를 골라 바로 준비하세요": "Pick a lesson and get ready right away",
  "설치나 학생 가입 없이, 예제·미션·활동지를 함께 준비합니다.":
    "Prepare examples, missions, and worksheets together, with no installs or student sign-ups.",
  "학급에 오늘의 미션 안내하기": "Share today's mission with the class",
  "차시를 고르면 학생이 바로 들어갈 QR 카드와 소개 문구가 준비돼요.":
    "Pick a lesson to get a QR card and intro text students can use to jump right in.",
  "수업 QR 카드 만들기 →": "Make a class QR card →",
  "오늘의 학생 활동 · 40분": "Today's student activity · 40 min",
  "오늘 할 일을 확인하고, 활동지를 준비한 뒤 미션을 시작해요.":
    "Check today's tasks, get your worksheet ready, then start the mission.",
  "함께 생각하기 5분": "Think together 5 min",
  "직접 해 보기 30분": "Try it yourself 30 min",
  "배운 점 말하기 5분": "Share what you learned 5 min",
  "지난 시간 작품이 있으면 내 작품 선반에서 열어 이어가요. 아직 작품이 없다면 연결된 미션에서 새로 시작할 수 있어요.":
    "If you have a work from last time, open it from My Works shelf and keep going. If not, start a new one from the linked mission.",
  "외부 AI 도구는 선생님·성인이 조작해요. 나는 요청과 예상, 실제로 본 결과를 기록해요.":
    "A teacher or adult runs the outside AI tool. I write down my request, my prediction, and the actual result I saw.",
  "오늘의 미션 안내 열기 →": "Open today's mission guide →",
  "지난 작품 이어하기": "Continue a past work",
  "{n}차시 활동지 열기 · 2쪽 · 새 탭":
    "Open Lesson {n} worksheet · 2 pages · New tab",
  "3분 첫 체험 · 시간 제한 없음": "3-minute first try · No time limit",
  "점수가 또 올라가요": "The score went up again",
  "한 문제는 1점. 같은 정답을 세 번 눌러도 한 문제의 점수만 받아야 해요.":
    "1 point per question. Even if you press the same right answer three times, you should only get points for one question.",
  "첫 체험 순서": "First-try steps",
  "1 먼저 예상해요": "1 Predict first",
  "같은 문제의 정답을 세 번 누르면 몇 점이어야 할까요?":
    "If you press the right answer to the same question three times, how many points should you get?",
  "예상은 틀려도 괜찮아요. 실제 결과와 비교할 내 생각을 먼저 남겨요.":
    "It's OK if your prediction is wrong. Write down your idea first to compare with the actual result.",
  "내 예상으로 실행해 보기 →": "Run it with my prediction →",
  "2 같은 정답을 세 번 눌러요": "2 Press the same right answer three times",
  "3 한 가지 규칙을 고치고 다시 검사해요": "3 Fix one rule and check again",
  "내 예상": "My prediction",
  "· 같은 정답 세 번 · 문제당 1점":
    "· Same answer 3 times · 1 point per question",
  "누를 때마다 1점": "1 point per press",
  "문제당 한 번만 1점": "1 point only once per question",
  "규칙을 바꾸면 0점부터 같은 검사를 다시 시작해요.":
    "When you change the rule, the same check starts again from 0 points.",
  "식물이 자라는 데 필요한 것은?": "What do plants need to grow?",
  "정답 햇빛과 물": "Answer: Sunlight and water",
  "누른 횟수 {n}/3 · 현재 점수": "Presses {n}/3 · Current score",
  실제로는: "Actually it became",
  "3점": "3 points",
  "이 되었어요. 누를 때마다 1점을 더하는 규칙 때문이에요. 우리가 정한 “한 문제는 한 번” 약속과 다르네요.":
    ". That's because of the rule that adds 1 point every press. It's different from our “one question, once” promise.",
  "규칙 하나 고치기 →": "Fix one rule →",
  "같은 행동으로 확인했어요": "Checked with the same actions",
  "1점": "1 point",
  "이미 답한 문제인지 기억하면, 또 눌러도 점수를 더하지 않을 수 있어요.":
    "If the app remembers that a question was already answered, it can skip adding points when you press again.",
  "내 말로 설명하기 · 왜 이렇게 고쳤나요?":
    "Explain in my own words · Why did I fix it this way?",
  "맞힌 문제 수를 세려면…": "To count correct questions…",
  "체험만 하면 기록은 남지 않아요. 새 작품을 만들면 내 예상과 설명을 옮겨요. 새 작품에서 실행·검사는 다시 해요.":
    "Just trying it doesn't save a record. If you make a new work, your prediction and explanation move over. You'll run and check again in the new work.",
  "같은 정답을 세 번 누르면 {n}점일 것 같아요.":
    "I think pressing the same right answer three times will give {n} points.",
  "고친 규칙으로 내 작품 만들기 →": "Make my work with the fixed rule →",
  "체험 처음부터 다시": "Start the demo over",
  "다른 완성 예제 눌러보기": "Try another finished example",
  "QR로 보내기": "Send by QR",
  "요청을 QR로 보내기": "Send request by QR",
  "{n}단계 완료": "Step {n} done",
  "세 단계를 차례로 하면 다음 사람이 이 기기의 기록을 이어 쓰지 않아요.":
    "Do the three steps in order so the next person doesn't continue your records on this device.",
  "저장이 끝났는지 확인해요": "Check that saving is done",
  "모든 편집이 이 기기에 저장됐어요.": "All edits are saved on this device.",
  "아직 저장 중이거나 저장에 실패한 작품이 있어요. 잠시 뒤 다시 확인해 주세요.":
    "Some works are still saving or failed to save. Please check again in a moment.",
  "모든 작품을 파일로 받아요": "Download all works as files",
  "작품 {n}개를 파일로 받아 학교가 정한 곳(학급 드라이브 등)에 보관해요.":
    "Download {n} works as files and keep them where your school decides (like a class drive).",
  "모든 작품 파일로 받기": "Download all works as files",
  "이미 백업했거나 보관하지 않아도 돼요":
    "Already backed up, or no need to keep them",
  "이 기기에 보관할 작품이 없어요.": "No works to keep on this device.",
  "다음에 이 기기를 쓸 상황을 골라요":
    "Choose how this device will be used next",
  "2단계에서 파일을 받거나 건너뛰기를 고르면 버튼이 켜져요.":
    "The button turns on after you download files or choose to skip in step 2.",
  "다음 반·다음 학생이 바로 써요":
    "The next class or student will use it right away",
  "작품을 지우지 않고 목록에서 접어요. 되돌리기 기록과 최근 작품 연결은 비워요.":
    "Folds works out of the list without deleting them. Clears undo history and recent work links.",
  "기기를 반납하거나 학기가 끝났어요":
    "Returning the device or the term is over",
  "이 앱의 작품·설정·학급 평가 목록·되돌리기 기록을 모두 지워요. 다른 앱 데이터는 지우지 않아요.":
    "Deletes all of this app's works, settings, class review lists, and undo history. Other apps' data is not deleted.",
  "아직 답을 고르지 않았어요.": "You haven't chosen an answer yet.",
  "선택 {n} → {rule} → 점수 {a} → {b} → {fb}":
    "Choice {n} → {rule} → score {a} → {b} → {fb}",
  "이미 답했는지 확인": "Check if already answered",
  "시도할 때마다 채점": "Score every try",
  "마지막 문제 확인 → 최종 결과 표시":
    "Check last question → Show final result",
  "다음 문제 → 문제 번호 1 증가 → 답한 상태 초기화":
    "Next question → Question number +1 → Reset answered state",
  "다시 시작 → 문제 번호 1, 답한 상태 비움, 점수 {n}":
    "Restart → Question number 1, answered state cleared, score {n}",
  "첫 칸(0,0)에서 시작해요.": "Start at the first cell (0,0).",
  "{dir} 막힘 → 오른쪽으로 돌아도 막힘 → 멈춤 (위치 {at})":
    "{dir} blocked → Turning right is blocked too → Stop (position {at})",
  "{dir} 막힘 → 만약 막히면 오른쪽으로 돌기 → {turn} 한 칸 → 위치 {at} 칠하기":
    "{dir} blocked → If blocked, turn right → {turn} one cell → Paint position {at}",
  "{dir} 한 칸 → 판 가장자리 → 멈춤 (위치 {at})":
    "{dir} one cell → Board edge → Stop (position {at})",
  "{dir} 한 칸 → 판 밖 → 반대편으로 넘어감 → 위치 {at} 칠하기":
    "{dir} one cell → Off the board → Wrap to the other side → Paint position {at}",
  "{dir} 한 칸 → 위치 {at} 칠하기": "{dir} one cell → Paint position {at}",
  "명령 {n}칸을 모두 실행했어요.": "Ran all {n} cells of commands.",
  "{n}점만 반영": "Only {n} points counted",
  "{screen}, {n}점": "{screen}, {n} points",
  "결과 화면": "Result screen",
  "문제 화면": "Question screen",
  "{n}점 · {i}번 문제 · {a}": "{n} points · Question {i} · {a}",
  "답하지 않음": "Not answered",
  답함: "Answered",
  "존재하는 장면으로 연결": "Links to scenes that exist",
  "모두 유효한 장면": "All scenes are valid",
  "없는 장면 발견": "Missing scene found",
  "{n}개 결말에 도달 가능": "{n} endings reachable",
  "시작 장면이 존재": "Start scene exists",
  없음: "None",
  "목표 칸 {n}개와 같은 모양": "Same shape as the {n} target cells",
  "칠한 칸 {p}개 · 빠진 칸 {m}개, 더 칠한 칸 {e}개":
    "{p} cells painted · {m} missing, {e} extra",
  "칠한 칸 {p}개 · 목표와 같음": "{p} cells painted · Matches the target",
  "판 밖으로 넘어가지 않음": "Doesn't go off the board",
  "반대편으로 {n}번 넘어감": "Wrapped to the other side {n} times",
  "가장자리에서 {n}번 멈춤": "Stopped at the edge {n} times",
  "넘어간 이동 없음": "No moves went past the edge",
  "명령 묶음 {r}번 · {n}칸 이동": "Command group {r} · moved {n} cells",
  "{n}칸 이동": "Moved {n} cells",
  "빈 판의 첫 칸(0,0)에서 시작":
    "Start at the first cell (0,0) of an empty board",
  "칠한 칸 {p}개 · 위치 {at}": "{p} cells colored · position {at}",
  "원래 종료 시각 유지": "Keeps the original end time",
  "같은 종료 시각": "Same end time",
  "종료 시각 변경": "End time changed",
  "남은 시간을 유지하고 재개": "Resume with the time left",
  "유지 후 재개": "Keep time, then resume",
  불일치: "Mismatch",
  "{s}초 · 안내 {n}번": "{s} sec · {n} end messages",
  "{s}초 · 정지": "{s} sec · paused",
  결과: "Result",
  "없는 장면이에요.": "That scene doesn't exist.",
  "이야기가 끝났어요.": "The story is over.",
  멈춤: "Pause",
  "{n}초": "{n} sec",
  "시간이 끝났어요!": "Time's up!",
  그리기: "Draw",
  "{n}×{n} 판 · 칠한 칸 {p}개": "{n}×{n} board · {p} cells colored",
  "다 그렸어요. 목표 모양과 달라요.":
    "Drawing done. It doesn't match the target shape.",
  "뚝딱 바이브 공작소에서 만든 작은 앱":
    "A tiny app made in Ttukttak Vibe Workshop",
  "이 파일에는 작품 설정만 들어 있고 학습 기록은 들어 있지 않아요. 인터넷 없이 열려요.":
    "This file has only the work's settings, not learning records. It opens without the internet.",
  "QR로 받은 작품을 새 작품으로 더했어요.":
    "Added the work from the QR code as a new work.",
  "QR로 받은 작품": "Work from a QR code",
  "다른 탭을 닫은 뒤 다시 시도해 주세요.": "Close other tabs and try again.",
  "저장하지 못했어요.": "Couldn't save.",
  "저장이 취소되었어요.": "Saving was canceled.",
  "작품 형식을 알 수 없어요.": "Unknown work format.",
  "가져오기 저장 실패": "Couldn't save the import",
  "한 작품의 파일이 2MB를 넘어요. 백업할 검사 기록과 버전을 줄여 주세요.":
    "One work's file is over 2MB. Keep fewer check records and versions in the backup.",
  "{path}: 객체 형식이 필요해요.": "{path}: Must be an object.",
  "{path}: {max}자 이내의 글자여야 해요.":
    "{path}: Must be text of {max} characters or fewer.",
  "{path}: 참/거짓 값이 필요해요.": "{path}: Must be true or false.",
  "{path}: {min}~{max}의 정수여야 해요.":
    "{path}: Must be a whole number from {min} to {max}.",
  "{path}: 항목 {min}~{max}개가 필요해요.": "{path}: Needs {min}–{max} items.",
  "{path}: 지원하지 않는 값이에요.": "{path}: This value isn't supported.",
  "{path}: 올바른 날짜가 아니에요.": "{path}: Not a valid date.",
  "{path}: 이름표가 비었거나 중복돼요.":
    "{path}: A label is empty or repeated.",
  설정: "Settings",
  "프로젝트 종류": "Project type",
  "판 크기": "Board size",
  명령: "Commands",
  "명령 방향": "Command direction",
  "명령 칸 수": "Command cells",
  "목표 칸": "Target cells",
  "목표 칸: 판 안의 칸이어야 해요.":
    "Target cells: Must be cells on the board.",
  "반복 횟수": "Repeat count",
  "가장자리 규칙": "Edge rule",
  "조건 규칙": "Condition rule",
  문항: "Questions",
  선택지: "Choices",
  "문항 이름표": "Question label",
  문제: "Question",
  "정답 번호": "Correct answer number",
  "문제당 점수": "Points per question",
  "점수 초기화": "Score reset",
  "장면 이름표": "Scene label",
  "장면 제목": "Scene title",
  "장면 설명": "Scene description",
  "결말 여부": "Is it an ending?",
  "장면 선택지": "Scene choices",
  "장면 선택": "Scene choice",
  "선택 문장": "Choice text",
  "도착 장면": "Destination scene",
  "의도한 결말": "Intended endings",
  "결말 이름표": "Ending label",
  "장면 연결: 존재하는 장면과 결말을 연결해 주세요.":
    "Scene links: Connect to scenes and endings that exist.",
  "장면: 결말에는 선택지가 없어야 하고, 진행 장면에는 선택지가 필요해요.":
    "Scenes: Endings must have no choices, and other scenes need choices.",
  "제한 시간": "Time limit",
  "종료 안내": "End message",
  "종료 표시": "End display",
  "작품 내용": "Work content",
  "작품과 버전의 프로젝트 종류가 달라요.":
    "The work and the version have different project types.",
  "만들기 약속": "Building promises",
  "AI 기록": "AI records",
  도구명: "Tool name",
  도움: "Help",
  "AI 실제 결과": "AI actual result",
  "AI 예상": "AI prediction",
  "AI 검사 기준": "AI check criteria",
  "AI 판정": "AI verdict",
  "AI 수정 요청": "AI fix request",
  "수정 기록": "Fix records",
  "검사 기록": "Check records",
  검사: "Check",
  "검사 ID": "Check ID",
  "기대 결과": "Expected result",
  "검사 종류": "Check type",
  "검사 상태": "Check status",
  "검사 버전": "Checked version",
  "검사 시각": "Check time",
  "설정 버전": "Settings version",
  "만들기 약속 확인": "Building promises check",
  원문: "Original text",
  "정리 요청문": "Tidied-up request",
  예상: "Prediction",
  "실행 설정 버전": "Run settings version",
  성찰: "Reflection",
  "도움 기록": "Help records",
  "활동 종류": "Activity type",
  "{what}의 스키마 버전을 알 수 없어요. 이 앱은 {supported}를 읽어요.":
    "Unknown schema version for {what}. This app reads {supported}.",
  "더 새로운 앱에서 만든 {what}이에요(스키마 버전 {v}). 이 앱은 {supported}를 읽어요. 최신 주소에서 새로고침한 뒤 다시 가져와 주세요.":
    "This {what} was made in a newer app (schema version {v}). This app reads {supported}. Refresh at the latest address and import again.",
  작품: "Work",
  "평가 단계": "Review stage",
  "평가 의견": "Review comment",
  "평가 시각": "Review time",
  미션: "Mission",
  "지원하지 않는 미션이에요.": "This mission isn't supported.",
  버전: "Version",
  "버전 ID": "Version ID",
  "버전 제목": "Version title",
  "버전 이유": "Version reason",
  "버전 시각": "Version time",
  "수정 버전 묶음은 600KB까지예요. 필요한 버전만 남긴 파일을 선택해 주세요.":
    "A fix version bundle can be up to 600KB. Choose a file with only the versions you need.",
  "작품 ID": "Work ID",
  "만든 시각": "Created",
  "고친 시각": "Edited",
  "편집본 이름": "Current draft name",
  "힌트 사용": "Hints used",
  "파일은 2MB 이하여야 해요. 작품을 나누어 내보내 주세요.":
    "Files must be 2MB or smaller. Export your works separately.",
  "JSON 파일을 읽을 수 없어요. 원래 내보낸 .json 파일을 선택해 주세요.":
    "Can't read the JSON file. Choose the original exported .json file.",
  파일: "File",
  "뚝딱 백업 파일({supported})을 선택해 주세요.":
    "Choose a Ttukttak backup file ({supported}).",
  "백업 파일": "Backup file",
  "작품 목록": "Work list",
  "평가 목록을 저장하지 못했어요.": "Couldn't save the review list.",
  "{what}: 객체 형식이 필요해요.": "{what}: Must be an object.",
  "{what}: {max}자 이내의 글자여야 해요.":
    "{what}: Must be text of {max} characters or fewer.",
  "{what}: 항목이 {max}개 이하여야 해요.":
    "{what}: Must have {max} items or fewer.",
  "지원하지 않는 친구 검사 요청 파일이에요.":
    "This friend check request file isn't supported.",
  "검사 항목": "Check items",
  "지원하지 않는 친구 검사 결과 파일이에요.":
    "This friend check result file isn't supported.",
  "검사 시각이 올바르지 않아요.": "The check time isn't valid.",
  "검사한 친구": "Friend who checked",
  "검사 결과": "Check results",
  "검사 판정: 지원하지 않는 값이에요.":
    "Check verdict: This value isn't supported.",
  "친구 의견": "Friend's comment",
  "친구가 적은 검사 결과가 없어요.":
    "Your friend didn't write any check results.",
  "검사 기록은 100개까지예요. 필요 없는 기록을 정리한 뒤 다시 가져와 주세요.":
    "You can have up to 100 check records. Clean up ones you don't need, then import again.",
  "검사 기록은 100개까지예요. 파일로 백업한 뒤 필요 없는 기록을 선택해 삭제해 주세요.":
    "You can have up to 100 check records. Back them up to a file, then select and delete ones you don't need.",
  "QR 주소를 읽지 못했어요. QR을 다시 비추거나 파일로 주고받아 주세요.":
    "Couldn't read the QR address. Scan the QR again or share by file.",
  힌트: "Hint",
  요청문: "Request",
  "만들고 싶은 것과 지켜야 할 약속을 설명하는 말이에요.":
    "Words that explain what you want to make and the promises it must keep.",
  "내 생각대로 움직이는지 직접 확인하는 일이에요.":
    "Seeing for yourself if it works the way you think.",
  버그: "Bug",
  "기대한 것과 다르게 움직이는 부분이에요.":
    "A part that works differently from what you expected.",
  상태: "State",
  "점수나 남은 시간처럼 앱이 지금 기억하는 값이에요.":
    "A value the app is remembering right now, like the score or time left.",
  "고치기 전후의 모습을 이름 붙여 남긴 것이에요.":
    "A named snapshot of how it looked before and after a fix.",
  "예상·검사·수정 이유를 모아 내가 배운 것을 소개하는 기록이에요.":
    "A record of your predictions, checks, and fix reasons that shows what you learned.",
  "퀴즈 눌러보기": "Try the quiz",
  "정답을 고르면 안내와 점수가 나와요.":
    "Pick an answer to see a message and your score.",
  "이야기 눌러보기": "Try the story",
  "내 선택에 따라 다른 결말로 가요.": "Your choices lead to different endings.",
  "타이머 눌러보기": "Try the timer",
  "5초를 시작하고 멈췄다가 이어 가요.":
    "Start 5 seconds, pause, then keep going.",
  생각하기: "Think",
  "누가 쓸까요?": "Who will use it?",
  "친구가 쓸 퀴즈를 만들래요.": "I'll make a quiz for my friends.",
  설명하기: "Explain",
  "무엇이 나와야 할까요?": "What should happen?",
  "같은 문제는 한 번만 채점해 줘.": "Score each question only once.",
  실행하기: "Run",
  "먼저 예상하고 눌러요.": "Predict first, then press.",
  "세 번 눌러도 1점일 것 같아요.":
    "I think it'll be 1 point even if I press three times.",
  고치기: "Fix",
  "다르면 규칙을 바꿔요.": "If it's different, change the rule.",
  "3점이네? 한 번만 채점하도록 고칠래요.":
    "3 points? I'll fix it to score only once.",
  소개하기: "Share",
  "바꾼 까닭을 말해요.": "Tell why you changed it.",
  "이미 답했는지 기억하면 돼요.":
    "It just needs to remember if I already answered.",
  과학: "Science",
  "배운 내용을 확인하는 퀴즈": "A quiz to check what you learned",
  "식물에게 필요한 것을 묻고, 정답·오답 안내를 바꿔요.":
    "Ask what plants need, and change the right/wrong messages.",
  국어: "Korean language arts",
  "내 선택으로 이어지는 이야기": "A story shaped by your choices",
  "갈림길의 선택과 결말을 연결하고 친구가 읽기 쉽게 고쳐요.":
    "Link choices at the forks to endings, and make it easy for friends to read.",
  체육: "PE",
  "운동과 휴식을 알리는 타이머": "A timer for exercise and rest",
  "운동할 시간을 정하고 멈춤·재개·종료 안내를 검사해요.":
    "Set the exercise time and check the pause, resume, and end messages.",
  예상하기: "Predict",
  "이상한 점수 발견": "Found a strange score",
  "규칙 수정과 재검사": "Fix the rule and check again",
  "같은 정답을 여러 번 누르면 점수가 또 올라요.":
    "Pressing the same right answer again keeps raising the score.",
  "설정의 ‘채점 규칙’을 ‘문제당 한 번 (정상 규칙)’으로 바꿔 보세요. 앱이 ‘이미 답했는지’를 기억해야 해요.":
    "In Settings, change ‘Scoring rule’ to ‘Once per question (normal rule)’. The app needs to remember ‘if it was already answered’.",
  "다시 시작해도 점수가 남아 있어요.": "The score stays even after restarting.",
  "설정의 ‘다시 시작할 때 점수 초기화’를 켜 보세요. 처음으로 돌아갈 때 앱이 기억하던 점수도 0으로 돌아가야 해요.":
    "In Settings, turn on ‘Reset score on restart’. When you go back to the start, the score the app remembered should go back to 0 too.",
  "없는 장면으로 가는 선택이 {n}개 있어요.":
    "{n} choices go to scenes that don't exist.",
  "「{scene}」 장면의 ‘도착 장면’을 지금 있는 장면으로 골라 주세요.":
    "Set the ‘Destination scene’ of the “{scene}” scene to a scene that exists.",
  "목표 결말 {n}개에 갈 수 없어요.": "{n} target endings can't be reached.",
  "장면 연결 지도에서 「{scene}」이 ‘갈 수 없음’으로 보여요. 시작에서 갈 수 있는 장면 가운데 하나의 ‘도착 장면’을 「{scene}」으로 바꿔 길을 이어 보세요.":
    "In the Scene connection map, “{scene}” shows as ‘Unreachable’. Change the ‘Destination scene’ of a scene you can reach from the start to “{scene}” to connect the path.",
  "0초가 돼도 끝났다는 안내가 나오지 않아요.":
    "No end message appears at 0 seconds.",
  "설정의 ‘0초가 되면 종료 안내 표시’를 켜 보세요.":
    "In Settings, turn on ‘Show end message at 0 seconds’.",
  "그림이 판 밖으로 나가 반대편에서 다시 나와요.":
    "The drawing goes off the board and comes back on the other side.",
  "설정의 ‘판 가장자리 규칙’을 ‘가장자리에서 멈추기 (정상 규칙)’로 바꿔 보세요. 앱은 다음 칸이 판 안인지 먼저 확인해야 해요.":
    "In Settings, change ‘Board edge rule’ to ‘Stop at the edge (normal rule)’. The app should first check if the next cell is on the board.",
  "목표인데 칠하지 않은 칸이 {n}개 있어요.": "{n} target cells aren't colored.",
  "마지막 위치는 {at}이에요. 가장 가까운 빠진 칸 {to}까지 ‘{dir} {k}칸’ 명령을 더해 보세요.":
    "The last position is {at}. Add a ‘{dir} {k} cells’ command to reach the nearest missing cell {to}.",
  "목표에 없는 칸을 {n}개 더 칠했어요.":
    "You colored {n} extra cells that aren't in the target.",
  "‘한 칸씩 그리기’로 따라가며 처음 목표 밖으로 나가는 명령을 찾고, 그 명령의 칸 수나 반복 횟수를 줄여 보세요.":
    "Use ‘Draw one step’ to find the first command that goes outside the target, then lower its cell count or repeat count.",
  "QR로 받은 복사본 · 현재 편집본": "QR copy · current draft",
  "버그 탐정 {n}번 · {title}": "Bug detective #{n} · {title}",
  "개인정보처럼 보이는 글이 {n}곳 있어요: {list}. 실제 이름·전화번호·주소는 지우고 보내는 게 안전해요. 그래도 보낼까요?":
    "Found {n} spots that look like personal info: {list}. It's safer to delete real names, phone numbers and addresses before sending. Send anyway?",
  "버그 탐정 무한 연습": "Bug detective endless practice",
  "오늘 수업 키트": "Today's lesson kit",
  "나의 미션 지도": "My mission map",
  "학기말 성장 포트폴리오": "End-of-term growth portfolio",
  "정상 작품에 앱이 몰래 버그 하나를 숨겨 둬요. 예상하고 실행해 보며 이상한 점을 찾고, 규칙을 고친 뒤 자동 검사로 확인해요.":
    "The app secretly hides one bug in a working app. Predict, run it, spot what's odd, fix the rule, then confirm with the auto check.",
  "새 도전 받기": "Get a new challenge",
  "아무 종류나": "Any type",
  "어디가 틀렸는지는 알려 주지 않아요. 막히면 ‘검사하고 수정’ 단계에서 자동 검사를 누르고 맞춤 힌트를 열어 보세요.":
    "It won't tell you where the bug is. If you're stuck, press the auto check in the ‘Check and fix’ step and open a custom hint.",
  "찾아 고친 버그 {n}개 / 도전 {m}개":
    "Bugs found and fixed: {n} / Challenges: {m}",
  고쳤어요: "Fixed",
  "버그가 숨어 있어요": "A bug is hiding",
  "다시 보기": "Review",
  "이어서 찾기": "Keep looking",
  "아직 받은 도전이 없어요.": "No challenges yet.",
  스스로: "Self",
  선생님: "Teacher",
  항목: "Item",
  값: "Value",
  "파일은 2MB 이하여야 해요.": "Files must be 2MB or smaller.",
  "읽지 못했어요.": "Couldn't read it.",
  학생이: "Select several JSON files at once that students exported with",
  "직접 확인": "Checked myself",
  평가: "Rating",
  남음: "Left",
  "{n}개": "{n}",
  "실행 전 예상": "Prediction before running",
  "학생 자기 평가": "Student self-rating",
  "과정 평가": "Process rating",
  "확인한 근거와 다음 도움": "Evidence checked & next support",
  "내가 만들고 고쳐 온 길": "The path of making and fixing",
  "작품 {n}개 · {from} ~ {to}": "{n} works · {from} – {to}",
  "다섯 단계를 모두 기록한 작품 {n}개":
    "{n} works with all five steps recorded",
  "아직 작품이 없어요. 미션을 하나 골라 시작해 보세요.":
    "No work yet. Pick a mission to get started.",
  "스스로 평가한 단계의 변화": "How my self-rating changed",
  처음: "First",
  마지막: "Last",
  자랐어요: "I grew!",
  "자기 평가를 한 작품이 두 개 이상이면 처음과 마지막을 비교해요.":
    "Once two or more works have a self-rating, the first and last are compared.",
  "살펴볼 것": "What to watch for",
  "시작 설정": "Starting setup",
  "검사 {n}": "Check {n}",
  지우기: "Delete",
  "내가 걸어온 길": "The path I've taken",
  "다섯 단계를 모두 기록한 미션 {n}개 / 전체 {m}개":
    "Missions with all five steps recorded: {n} / {m}",
  "지도 표시": "Map legend",
  "오늘의 미션": "Today's mission",
  도입: "Opening",
  정리: "Wrap-up",
  "{n}분": "{n} min",
  확인: "OK",
  "지나온 길 {n}개": "Path so far: {n}",
  "준비된 만약 규칙 앱": "Ready-made if-then rule templates",
  "만약 {cond} → 「{msg}」": "If {cond} → “{msg}”",
  "지금 맞는 조건": "Condition that matches now",
  "그 밖에 → 「{msg}」": "Otherwise → “{msg}”",
  "기억하는 값 이름": "Remembered value name",
  "처음 값": "Starting value",
  "가장 작은 값 (비우면 제한 없음)":
    "Smallest value (leave blank for no limit)",
  "버튼 (1~4개)": "Buttons (1–4)",
  "버튼 {n} 이름": "Button {n} name",
  "버튼 {n} · 바꾸는 값": "Value button {n} changes",
  "버튼 {n} 삭제": "Delete button {n}",
  "새 버튼": "New button",
  "버튼 추가": "Add button",
  "조건 · 위에서부터 확인하고 처음 맞는 것 하나만 써요":
    "Conditions · checked from the top; only the first match is used",
  "조건 {n}": "Condition {n}",
  "조건 {n} 종류": "Condition {n} type",
  "이상이면 (≥)": "Or more (≥)",
  "이하이면 (≤)": "Or less (≤)",
  "같으면 (=)": "Equals (=)",
  "조건 {n} 값": "Condition {n} value",
  "조건 {n} 문구": "Condition {n} message",
  "조건 {n} 위로": "Move condition {n} up",
  "조건 {n} 아래로": "Move condition {n} down",
  "조건 {n} 삭제": "Delete condition {n}",
  "새 조건 문구": "New condition message",
  "조건 추가": "Add condition",
  "그 밖에 문구 (어떤 조건에도 맞지 않을 때)":
    "Otherwise message (when no condition matches)",
  "앱 전체 소개": "Whole app introduction",
  "예제부터 눌러보고 내 작품으로 이어가요.":
    "Try the examples first, then move on to your own work.",
  "같은 정답을 세 번 누르고 점수 규칙을 고쳐요.":
    "Press the same right answer three times, then fix the scoring rule.",
  "{n}차시 {title}": "Lesson {n} {title}",
  "오늘의 목표와 활동지를 보고, 연결된 미션에서 시작해요.":
    "Check today's goal and worksheet, then start from the linked mission.",
  "뚝딱 바이브 공작소에서 퀴즈·이야기·타이머를 만들고 고치며 코딩의 원리를 배워요.\\\\n오늘의 안내: {title}\\\\n{detail}\\\\n학생 가입 없이 시작할 수 있어요.\\\\n{url}":
    "At Ttukttak Vibe Workshop, students learn how coding works by making and fixing quizzes, stories and timers.\\\\nToday: {title}\\\\n{detail}\\\\nStart without student sign-up.\\\\n{url}",
  "이미지 변환 실패": "Image conversion failed",
  "이미지 저장 미지원": "Image saving not supported",
  "PNG 이미지 다운로드를 요청했어요. 브라우저의 다운로드 목록을 확인해 주세요.":
    "PNG download requested. Please check your browser's downloads.",
  "이미지 저장을 완료하지 못했어요. 카드 인쇄를 사용하거나 소개 문구와 주소를 복사해 주세요.":
    "Couldn't save the image. Print the card, or copy the intro text and link instead.",
  "함께 시작하는 수업": "Start the lesson together",
  "QR 소개 카드 만들기": "Make a QR intro card",
  "전체 앱이나 오늘의 차시를 골라 인쇄하고, PNG 이미지와 소개 문구로 나눠요.":
    "Pick the whole app or today's lesson, then print it or share it as a PNG image and intro text.",
  "QR 카드로 안내할 곳": "Where the QR card leads",
  "카드 인쇄": "Print card",
  "이미지 만드는 중…": "Making image…",
  "카드 PNG 저장": "Save card as PNG",
  "소개 문구 복사": "Copy intro text",
  "QR은 공개 웹앱 주소로 연결돼요. 학생 작품이나 기록은 포함하지 않아요. 휴대전화·태블릿에서 QR을 읽거나 아래 주소를 직접 열 수 있어요.":
    "The QR links to the public web app. It contains no student work or records. Scan the QR on a phone or tablet, or open the link below directly.",
  "{title} 인쇄용 QR 소개 카드": "Printable QR intro card for {title}",
  "{title} QR 카드": "{title} QR card",
  "{title} QR 소개 카드": "{title} QR intro card",
  "퀴즈·이야기·타이머를": "Make and fix quizzes,",
  "만들고 고치며 배워요": "stories and timers to learn",
  "코드를 몰라도, 규칙 하나부터 직접 바꿔봐요.":
    "No coding needed. Start by changing one rule yourself.",
  "오늘 함께할 활동": "Today's activity",
  "예상하기 → 눌러보기 → 고치기 → 설명하기": "Predict → Run → Fix → Explain",
  "QR을 읽고 바로 시작하세요 · 학생 가입 없이":
    "Scan the QR and start right away · no sign-up",
  "{title} 직접 열기 · 새 탭": "Open {title} directly · new tab",
  "바꾼 까닭": "Why I changed it",
  "미션 안내 열기": "Open mission guide",
  "수정과 재검사": "Fix and recheck",
  "처음 값 {v}에서 시작해요.": "Starts at the starting value {v}.",
  "맞는 조건 없음 → 그 밖에 문구": "No condition matches → otherwise message",
  "조건 {n}번이 처음으로 맞음": "Condition {n} is the first match",
  "처음으로 → {name} {v}": "Reset → {name} {v}",
  "모든 조건의 문구가 어떤 값에서는 나온다":
    "Every condition's message appears for some value",
  "앞 조건에 가려 나올 수 없는 조건 {n}개":
    "{n} condition(s) hidden by earlier conditions and can never appear",
  "모든 조건이 나올 수 있음": "Every condition can appear",
  "버튼을 누른 만큼 {name}이 바뀐다":
    "{name} changes each time a button is pressed",
  "3번 눌러 {a} → {b}": "Press 3 times: {a} → {b}",
  "{name} {v}에서 다시 시작": "Start again from {name} {v}",
  "가장 작은 값 제한 없음": "No smallest value limit",
  "{v}보다 작아지지 않음": "Never goes below {v}",
  "20번 줄여 {v}": "Decrease 20 times: {v}",
  "기억하는 값: {name} · 처음 {v}": "Remembered value: {name} · starts at {v}",
  "가장 작은 값: {v}": "Smallest value: {v}",
  "제한 없음": "No limit",
  "버튼 「{label}」: {name} {change}": "Button “{label}”: {name} {change}",
  "조건 {n}: 만약 {cond} 「{msg}」": "Condition {n}: if {cond} “{msg}”",
  "그 밖에: 「{msg}」": "Otherwise: “{msg}”",
  "보내기 전에 확인해요": "Check before sending",
  "그대로 보내기": "Send as is",
  "가장 작은 값": "Smallest value",
  버튼: "Button",
  "버튼 이름": "Button name",
  "버튼이 바꾸는 값": "Value the button changes",
  조건: "Condition",
  "조건 종류": "Condition type",
  "조건 값": "Condition value",
  "조건 문구": "Condition message",
  "그 밖에 문구": "Otherwise message",
  "버튼을 누르면 숫자가 바뀌어요.": "Pressing a button changes the number.",
  "만약 숫자가 5 이상이면 축하해요.": "If the number is 5 or more, celebrate.",
  "어떤 조건에도 안 맞으면 다른 문구를 보여 줘요.":
    "If no condition matches, show a different message.",
  "숫자는 0보다 작아지지 않아요.": "The number never goes below 0.",
  "더 좁은 조건을 먼저 확인해요.": "Check narrower conditions first.",
  "「{msg}」 문구는 앞 조건에 가려서 나올 수 없어요.":
    "The message “{msg}” can never show because an earlier condition hides it.",
  "앱은 조건을 위에서부터 확인하고 처음 맞는 것 하나만 써요. 조건 {n}번을 조건 {k}번보다 위로 올려 보세요.":
    "The app checks conditions from the top and uses only the first one that matches. Try moving condition {n} above condition {k}.",
  "1~8차시 예상·관찰·수정·재검사 기록지 · 차시마다 앞뒤 2쪽":
    "Prediction, observation, fix and re-check sheets for Lessons 1–8 · 2 pages (front and back) per lesson",
  "1~8차시 활동지를 같은 배치로 옮긴 영어판 · 영어 화면으로 배우는 학생용":
    "English version of the Lesson 1–8 worksheets with the same layout · for students learning with the English screen",
  "한 문제의 점수는 한 번만 반영된다.":
    "Each question's score counts only once.",
  "다시 시작하기": "Start over",
  "처음으로 돌아가기": "Go back to the beginning",
  "판 끝에서 멈추고 반대편 칸을 칠하지 않는다.":
    "It stops at the edge and doesn't fill squares on the opposite side.",
  "모두 기록": "Record all",
  "예상과 실제": "Prediction and actual",
  "고친 이유": "Reason for the fix",
  "작동 원리": "How it works",
  "만약 규칙": "If-then rule",
  "작은 문제를 앱으로": "Small problems into apps",
  "생활 속 작은 문제를 골라 첫 작품을 실행하고 한 가지를 바꾼다.":
    "Pick a small everyday problem, run a first work, and change one thing.",
  "기기 1대/짝, 퀴즈 첫 미션, 종이 메모":
    "1 device per pair, first quiz mission, paper notes",
  "불편했던 순간을 이야기하고 필요한 앱을 고른다.":
    "Talk about an inconvenient moment and choose an app that would help.",
  "목표와 사용할 사람 정하기 7분 → 첫 퀴즈 예상·실행 10분 → 안내 한 가지 수정·재검사 13분":
    "Set the goal and users 7 min → predict and run the first quiz 10 min → change one message and re-check 13 min",
  "무엇을 왜 바꿨는지 짝에게 설명한다.":
    "Explain to a partner what was changed and why.",
  "이 앱을 누가 언제 쓰면 도움이 될까요?": "Who would this app help, and when?",
  "문제와 기능을 연결하고 변경 이유를 말하는가?":
    "Does the student connect the problem to a feature and give a reason for the change?",
  "인쇄한 화면 카드에서 답을 고르고 점수 토큰으로 실행한다.":
    "Choose answers on printed screen cards and run it with score tokens.",
  "구체적으로 설명하기": "Explaining specifically",
  "목적·기능·완료 조건을 포함한 요청문을 쓴다.":
    "Write a request that includes the purpose, features and completion criteria.",
  "요청문 도우미, 수정 전 요청문": "Request helper, request before revision",
  "두 요청문을 비교해 모호한 말을 찾는다.":
    "Compare two requests and find vague words.",
  "원문 작성 8분 → 여섯 질문 채우기 12분 → 요청문 정리와 전후 비교 10분":
    "Write the original 8 min → answer the six questions 12 min → finalize the request and compare before/after 10 min",
  "새로 추가한 완료 조건 한 가지를 읽는다.":
    "Read one newly added completion criterion.",
  "잘 만들어 줘 대신 무엇을 확인하면 될까요?":
    "Instead of “make it nice,” what could we check?",
  "원문을 보존하며 검사 가능한 조건을 추가하는가?":
    "Does the student keep the original and add checkable criteria?",
  "여섯 질문을 종이에 적고 짝이 요청을 읽어 준다.":
    "Write the six questions on paper and have a partner read the request aloud.",
  "입력과 조건 알아보기": "Exploring inputs and conditions",
  "선택에 따른 결과를 예상하고 실행 결과와 비교한다.":
    "Predict results for each choice and compare them with the actual run.",
  "갈림길 이야기 미션, 장면 카드": "Branching story mission, scene cards",
  "갈림길 선택 하나의 결과를 예상한다.":
    "Predict the result of one branching choice.",
  "입력·조건 찾기 8분 → 두 길 예상·실행 12분 → 연결 수정과 비교 10분":
    "Find inputs and conditions 8 min → predict and run both paths 12 min → fix links and compare 10 min",
  "선택 → 규칙 → 결과를 설명한다.": "Explain choice → rule → result.",
  "같은 선택을 하면 항상 같은 장면에 도착하나요?":
    "Does the same choice always lead to the same scene?",
  "선택지 문장과 연결 규칙을 구별하는가?":
    "Does the student distinguish choice text from link rules?",
  "바닥에 장면 카드를 놓고 화살표로 연결한다.":
    "Lay scene cards on the floor and connect them with arrows.",
  "앱이 기억하는 값": "Values the app remembers",
  "점수·문제 번호·남은 시간을 찾아 초기화 전후를 비교한다.":
    "Find the score, question number and time left, and compare them before and after reset.",
  "퀴즈·타이머, 기록표": "Quiz and timer, record sheet",
  "앱이 잠깐 기억해야 할 값을 찾아본다.":
    "Find values the app needs to remember for a while.",
  "상태 값 관찰 10분 → 실행·멈춤·초기화 비교 12분 → 원리 설명 8분":
    "Observe state values 10 min → compare run, pause and reset 12 min → explain how it works 8 min",
  "초기화해야 하는 값 두 가지를 적는다.":
    "Write down two values that must be reset.",
  "화면이 처음으로 돌아가도 점수가 남아 있으면 어떨까요?":
    "What if the screen goes back to the start but the score stays?",
  "입력과 상태 값을 구별하고 초기화를 설명하는가?":
    "Does the student distinguish inputs from state values and explain resetting?",
  "점수판과 종이 타이머를 역할극으로 운영한다.":
    "Run a scoreboard and a paper timer as a role-play.",
  "버그 탐정 되기": "Becoming a bug detective",
  "준비된 오류를 재현하고 한 가지 규칙을 고쳐 재검사한다.":
    "Reproduce a prepared bug, fix one rule and re-check.",
  "퀴즈 중복 점수 미션, 검사 카드": "Quiz duplicate-score mission, check cards",
  "같은 답을 세 번 누르면 몇 점이어야 할지 이야기한다.":
    "Discuss how many points pressing the same answer three times should give.",
  "오류 재현·검사 10분 → 규칙 수정과 이유 10분 → 같은 조건으로 재검사·버전 저장 10분":
    "Reproduce and check the bug 10 min → fix the rule and give a reason 10 min → re-check under the same conditions and save a version 10 min",
  "기대한 결과와 실제 결과를 나란히 설명한다.":
    "Explain the expected result and actual result side by side.",
  "어떤 행동을 다시 해 보면 고쳤다고 말할 수 있나요?":
    "What action could you repeat to say it's fixed?",
  "설정 한 가지를 바꾸고 동일 검사를 다시 수행하는가?":
    "Does the student change one setting and run the same check again?",
  "반복 채점 규칙과 한 번 채점 규칙을 점수 토큰으로 비교한다.":
    "Compare repeat-scoring and score-once rules with score tokens.",
  "실제 AI와 만들기": "Building with real AI",
  "교사가 외부 AI를 조작하고 학생은 결과를 관찰·검사한다.":
    "The teacher operates an external AI tool while students observe and check the results.",
  "교사가 준비한 외부 AI 개발 도구, 사전 생성 예제, 요청문·검사표":
    "External AI coding tool prepared by the teacher, pre-generated examples, request and check sheets",
  "기본 연습과 실제 AI 제작 활동의 차이를 확인한다.":
    "Identify how basic practice differs from building with real AI.",
  "학생 요청·검사 조건 10분 → 교사가 외부 도구에서 생성·실행 10분 → 학생 검사·수정 요청 10분":
    "Student requests and check criteria 10 min → teacher generates and runs in the external tool 10 min → students check and request fixes 10 min",
  "사용한 도구·도움·관찰 결과를 기록한다.":
    "Record the tools used, help received and observations.",
  "복사한 사실과 실제 실행을 관찰한 사실은 어떻게 다를까요?":
    "How is copying a fact different from observing an actual run?",
  "실제 결과를 직접 기록하고 도구의 도움을 밝히는가?":
    "Does the student record actual results firsthand and disclose help from tools?",
  "생성이 늦거나 인터넷이 끊기면 교사가 준비한 사전 예제로 같은 검사를 진행하고 그 사실을 기록한다.":
    "If generation is slow or the internet drops, the teacher runs the same check with a prepared example and notes that.",
  "친구가 사용해 보기": "Letting a friend try it",
  "짝의 관찰 의견으로 안내와 동작을 개선한다.":
    "Improve messages and behavior using a partner's observations.",
  "각자의 작품, 짝 활동 검사표":
    "Each student's work, pair-activity check sheet",
  "비난 대신 관찰한 사실을 말하는 방법을 연습한다.":
    "Practice stating observed facts instead of blaming.",
  "운전자·관찰자 1차 사용 10분 → 역할 교대 10분 → 의견을 반영해 수정·재검사 10분":
    "Driver and observer, first use 10 min → switch roles 10 min → revise using feedback and re-check 10 min",
  "반영한 의견과 유지한 동작을 설명한다.":
    "Explain which feedback was used and which behavior was kept.",
  "친구가 멈칫한 순간에 어떤 안내가 필요했나요?":
    "When your friend hesitated, what guidance was needed?",
  "의견과 자동 검사 결과를 구분하고 수정 근거로 사용하는가?":
    "Does the student separate feedback from automatic check results and use them as reasons for fixes?",
  "인쇄한 장면·버튼 카드로 사용 상황을 재현한다.":
    "Act out use cases with printed scene and button cards.",
  "새 문제에 적용하기": "Applying to a new problem",
  "다른 조건의 과제로 옮겨 요청·예상·검사를 설계한다.":
    "Transfer to a task with different conditions and plan the request, prediction and check.",
  "포트폴리오, 새 과제 카드: 운동 20초·휴식 안내 타이머":
    "Portfolio, new task card: 20-second exercise and rest reminder timer",
  "기존 예제와 다른 사용자와 조건을 확인한다.":
    "Identify users and conditions that differ from the earlier example.",
  "새 요구와 요청 8분 → 예상·제작·검사 14분 → 포트폴리오 정리·설명 8분":
    "New needs and request 8 min → predict, build and check 14 min → organize and explain the portfolio 8 min",
  "다른 앱에도 적용할 검사 방법을 공유한다.":
    "Share check methods that work for other apps too.",
  "사용자가 달라져도 그대로 쓸 수 있는 검사와 바꿀 검사는 무엇인가요?":
    "Which checks still work for different users, and which need to change?",
  "새 상황에 완료 조건을 조정하고 원리와 근거를 설명하는가?":
    "Does the student adjust completion criteria for the new situation and explain how it works and why?",
  "종이에 요청문과 검사 계획을 작성하고 모의 실행으로 결과를 기록한다.":
    "Write a request and check plan on paper and record results with a mock run.",
  "햇빛과 물": "Sunlight and water",
  리모컨: "Remote control",
  장난감: "Toy",
  "친구와 함께 앱을 만들 때 좋은 방법은?":
    "What's a good way to build an app with a friend?",
  "혼자만 누르기": "Only one person presses",
  "생각을 나누고 번갈아 하기": "Share ideas and take turns",
  "검사하지 않기": "Skip checking",
  "정답이에요! 잘 생각했어요.": "Correct! Great thinking.",
  "괜찮아요. 다음 문제도 도전해 봐요.": "That's okay. Try the next one!",
  "숲속의 작은 갈림길": "The Little Fork in the Forest",
  "도서관에서 빌린 지도를 따라 숲에 도착했어요. 두 갈래 길 중 어디로 갈까요?":
    "You followed a map from the library into the forest. Which of the two paths will you take?",
  "커다란 나무 쪽으로": "Toward the big tree",
  "햇빛이 비치는 쪽으로": "Toward the sunlight",
  "나무 도서관": "Tree library",
  "나뭇가지 사이에 작은 도서관이 있었어요. 다람쥐와 책을 읽으며 하루를 보냈답니다.":
    "There was a tiny library among the branches. You spent the day reading books with a squirrel.",
  "햇살 정원": "Sunshine garden",
  "꽃이 가득한 정원을 찾았어요. 친구들과 씨앗을 심고 다음 만남을 약속했답니다.":
    "You found a garden full of flowers. You planted seeds with friends and promised to meet again.",
  "약속한 시간이 끝났어요! 잠깐 쉬어 가요.":
    "Time's up! Let's take a short break.",
  스티커: "Stickers",
  "+1 스티커 붙이기": "+1 Add a sticker",
  "−1 스티커 떼기": "−1 Remove a sticker",
  "우와, 스티커 5개를 모았어요!": "Wow, you collected 5 stickers!",
  "스티커를 모아 볼까요?": "Shall we collect some stickers?",
  "좋아요, 3개 넘게 모았어요!": "Nice, you got more than 3!",
  "최고예요! 6개를 모았어요!": "Awesome! You collected 6!",
  걸음: "Steps",
  "+1 한 걸음": "+1 One step",
  "+2 두 걸음": "+2 Two steps",
  "−1 뒤로": "−1 Back",
  "딱 10걸음, 보물 도착!": "Exactly 10 steps, you found the treasure!",
  "이제 막 출발했어요.": "You just set off.",
  "보물을 향해 걷는 중이에요.": "Walking toward the treasure.",
  "조건마다 나올 수 있음": "Can show for each condition",
  "버튼과 기억하는 값": "Buttons and remembered values",
  "처음으로 다시": "Start over",
  "뚝딱 바이브 공작소에서 퀴즈·이야기·타이머를 만들고 고치며 코딩의 원리를 배워요.\n오늘의 안내: {title}\n{detail}\n학생 가입 없이 시작할 수 있어요.\n{url}":
    "At Ttukttak Vibe Workshop, kids learn how coding works by making and fixing quizzes, stories and timers.\nToday's guide: {title}\n{detail}\nNo student sign-up needed.\n{url}",
  "{list} — 이 기기의 미션을 새 판으로 바꿀까요? 이미 만든 작품은 그대로 남고, 새로 시작하는 작품부터 새 판을 써요.":
    "{list} — Replace the mission on this device with the new edition? Works you already made stay as they are; new works use the new edition.",
  "선생님 미션 {n}개를 새 판으로 바꿨어요.":
    "Updated {n} teacher's mission(s) to the new edition.",
  "「{title}」은 이미 같은 판이 이 기기에 있어요.":
    "“{title}” is already on this device in the same edition.",
  "선생님 미션의 새 판이 왔어요":
    "A new edition of a teacher's mission arrived",
  "새 판으로 바꾸기": "Update to new edition",
  "코스 「{title}」을 받았어요. 나의 미션 지도에서 순서대로 열어요.":
    "Received the course “{title}”. Open it in order from My mission map.",
  "최근 되돌리기 기록도 함께 왔어요.": "Recent undo steps came along too.",
  "선생님 평가를 받았어요.": "Received the teacher’s assessment.",
  차시: "Lesson",
  "내가 설계한 검사 · 앱에게 실험 시키기":
    "My own test · let the app run the experiment",
  "‘이렇게 누르면 이런 결과가 나올 거야’를 적어요. 앱이 대신 눌러 본 결과와 비교해 ‘학습자 직접 확인’ 카드로 남겨요.":
    "Write ‘if I press it like this, this should happen’. The app presses for you, compares the result and saves a ‘Checked by learner’ card.",
  "어떻게 눌러 볼까요?": "How should the app press?",
  "예상 결과 (숫자나 문구)": "Expected result (a number or phrase)",
  "예: 점수 2": "e.g. score 2",
  "실험할 것: {label}": "Experiment: {label}",
  "예상 결과를 먼저 적어 주세요.": "Write the expected result first.",
  "예상대로였어요! 카드에 기록했어요.": "Just as expected! Saved to a card.",
  "예상과 달랐어요. 왜 다른지 생각해 보고 카드에 적어요.":
    "Not as expected. Think about why and write it on the card.",
  "실험하고 기록하기": "Run and record",
  "자동 검사 결과 듣기": "Listen to the automatic test results",
  "힌트 듣기": "Listen to the hint",
  빼기: "Remove",
  "미션 {n}개": "{n} missions",
  "우리 반 코스 · {title}": "Our class course · {title}",
  "{n} / {m} 완료": "{n} / {m} done",
  "다음에 할 미션": "Next mission",
  "결과 듣기": "Listen to the result",
  "친구가 물어본 것": "What your friend asked",
  "질문 {n}: {q}": "Question {n}: {q}",
  "누르기 전에 예상한 것": "Predicted before pressing",
  "눌러 본 뒤": "After pressing",
  예상대로였어요: "As I expected",
  "예상과 달랐어요": "Different from my prediction",
  "아직 표시하지 않았어요.": "Not marked yet.",
  "선택 {n}": "Choice {n}",
  "점수 {a} → {b}": "Score {a} → {b}",
  "점수 {n}점": "Score {n}",
  "문제 {i} · 점수 {n}": "Question {i} · score {n}",
  "장면 듣기": "Listen to the scene",
  "장면 {a} → {b}": "Scene {a} → {b}",
  "처음 장면으로 돌아감": "Back to the first scene",
  "남은 시간 {n}초": "{n} s left",
  "시계가 흐르기 시작함": "Clock started",
  "남은 시간을 기억하고 멈춤": "Paused, remembering the time left",
  "설정 시간으로 돌아가 정지": "Reset to the set time and stopped",
  "선생님 평가가 왔어요 · 「{title}」":
    "A teacher assessment arrived · “{title}”",
  "받으면 이 작품의 포트폴리오 ‘과정 평가 · 나와 선생님’에 선생님 평가가 들어가요.":
    "If you accept, the teacher assessment goes into this work’s portfolio under ‘Process assessment · me and my teacher’.",
  "이 기기에 「{title}」 작품이 없어요. 작품을 먼저 가져온 뒤 다시 비춰 주세요.":
    "The work “{title}” is not on this device. Import the work first, then scan again.",
  "평가 받기": "Accept assessment",
  "실제로 눌러 보니 예상과 어땠나요?":
    "After pressing, how did it compare with your prediction?",
  "무엇이 달랐나요? 틀린 예상도 소중한 배움이에요":
    "What was different? A wrong prediction is valuable learning too",
  "어떤 점이 맞았나요?": "What did you get right?",
  "친구에게 물어볼 것 (선택 · 한 줄에 하나, 5개까지)":
    "Questions for your friend (optional · one per line, up to 5)",
  "예: 점수가 두 번 오르는지 확인해 줘":
    "e.g. Check whether the score goes up twice",
  "답 번호": "Answer number",
  "모든 문제를 정답으로 풀기 → 최종 점수":
    "Answer every question correctly → final score",
  "{a}번 버튼을 {b}번 누르기 → 값과 문구":
    "Press button {a} {b} times → value and message",
  "버튼 번호": "Button number",
  "누르는 횟수": "Number of presses",
  "시작하고 {a}초 기다리기 → 남은 시간": "Start and wait {a} s → time left",
  "기다리는 초": "Seconds to wait",
  "명령을 모두 실행하기 → 칠한 칸 수": "Run all commands → painted cells",
  "시작 장면에서 {a}번 선택하기 → 다음 장면":
    "Pick choice {a} on the first scene → next scene",
  "선택 번호": "Choice number",
  "점수 {n}": "Score {n}",
  "최종 점수 {n}": "Final score {n}",
  "{name} {v} · 문구 「{m}」": "{name} {v} · message “{m}”",
  "남은 시간 0초 · {end}": "0 s left · {end}",
  "종료 안내 표시": "End message shown",
  "종료 안내 없음": "No end message",
  "칠한 칸 {n}개 · 목표와 다른 칸 {m}개":
    "{n} cells painted · {m} cells differ from the target",
  "장면 「{title}」": "Scene “{title}”",
  "이어지는 장면이 없어요": "No scene follows",
  "내가 설계한 검사": "My own test",
  "앱이 대신 눌러 봤어요": "The app pressed for you",
  "실행 기록 되감기 · {n}번 눌렀어요": "Rewind the run log · {n} presses",
  "한 칸 앞으로 되감기": "Rewind one step",
  "실행 기록 위치": "Run log position",
  "한 칸 뒤로": "Forward one step",
  "지난 기록을 보고 있어요. 실행 화면은 지금 값을 보여 줘요.":
    "You are viewing a past step. The app view shows the current values.",
  "예상 확인": "prediction check",
  "예상 확인 메모": "prediction check note",
  "되돌리기 기록": "undo history",
  "되돌리기 단계": "undo step",
  질문: "Question",
  "질문 답": "question answer",
  답: "answer",
  "평가가 비어 있어요.": "The assessment is empty.",
  "문제 {a}에서 {b}번 답 고르기 → 그 문제에서 얻은 점수":
    "Pick answer {b} on question {a} → points from that question",
  "문제 {a}에서 정답을 두 번 고르기 → 그 문제에서 얻은 점수":
    "Pick the correct answer twice on question {a} → points from that question",
  "이 문제에서 얻은 점수 {g} · 전체 점수 {n}":
    "Points from this question {g} · total score {n}",
  "평가를 돌려줄 작품을 알 수 없어요.":
    "Can't tell which work this assessment belongs to.",
  "일지 다 적음": "journal complete",
  "배운 점": "What I learned",
  "버그 탐정 일지 {n}편": "{n} bug detective journals",
  도전: "Challenge",
  "작품 {n}개가 마지막 백업 뒤에 바뀌었어요.":
    "{n} works changed since your last backup.",
  "기기에 따라 오래 열지 않으면 기록이 지워질 수 있어요(예: iPad Safari는 7일). 목록 백업으로 파일을 받아 두세요.":
    "Some devices erase records if the app isn't opened for a while (for example, iPad Safari after 7 days). Download a file with Back up list.",
  "지금 목록 백업": "Back up list now",
  "오늘은 그만 보기": "Hide for today",
  "짝 1": "Partner 1",
  "짝 2": "Partner 2",
  "역할을 바꿀 시간이에요. {next} 님이 조종사를 해요.":
    "Time to switch roles. {next} becomes the driver.",
  "이제 {name} 님이 조종사예요.": "{name} is now the driver.",
  "짝 활동 · 조종사 {a} · 길잡이 {b}": "Pair work · driver {a} · navigator {b}",
  "짝 활동 · 역할 나누기": "Pair work · share roles",
  "조종사는 누르고 입력해요. 길잡이는 무엇을 할지 말하고 예상해요. 이름 대신 별명을 써도 돼요.":
    "The driver presses and types. The navigator says what to do and predicts. You can use nicknames instead of names.",
  "짝 1 이름이나 별명": "Partner 1 name or nickname",
  "짝 2 이름이나 별명": "Partner 2 name or nickname",
  "역할 바꾸기 알림": "Role switch reminder",
  "{n}분마다": "Every {n} minutes",
  "알림 끄기": "No reminder",
  "역할 바꾸기": "Switch roles",
  "짝 활동 끝내기": "End pair work",
  "역할을 바꾼 기록 {n}번 · 포트폴리오에 나와요.":
    "Roles switched {n} times · shown in the portfolio.",
  "짝 활동 시작": "Start pair work",
  "짝 활동 기록": "Pair work record",
  "조종사 {a} · 길잡이 {b}": "driver {a} · navigator {b}",
  "자주 쓰는 의견 문장": "Frequently used comments",
  "내 문장 (이 기기에만 저장)": "My sentences (saved on this device only)",
  "내 문장 「{p}」 지우기": "Delete my sentence “{p}”",
  "새 문장": "New sentence",
  "내 문장으로 저장": "Save as my sentence",
  "보호자용 소개 한 장": "One-page card for families",
  "이렇게 눌러 봤어요": "Here is what I pressed",
  "지난 설정에서 남긴 기록이에요.": "This record is from earlier settings.",
  "넣은 카드 {n}장 / {m}장": "{n} of {m} cards placed",
  "준비된 분류 앱": "Ready-made sorting template",
  "다음 카드: 「{card}」 {name} {v}": "Next card: “{card}” {name} {v}",
  "카드를 모두 넣었어요.": "All cards are placed.",
  "한 장 넣기": "Place one card",
  "모두 넣기": "Place all",
  바구니: "Baskets",
  "나머지 · 어떤 조건에도 맞지 않을 때": "Leftover · when no condition matches",
  "비어 있어요": "Empty",
  "동작 설명 · 지금 앱이 하는 일": "How it works · what the app is doing",
  "만약 {name}이 {cond} → 「{bin}」": "If {name} is {cond} → “{bin}”",
  "그 밖에 → 「{bin}」": "Otherwise → “{bin}”",
  "비교하는 특징 이름": "Feature to compare",
  "바구니 · 위에서부터 확인하고 처음 맞는 바구니에 넣어요":
    "Baskets · checked from the top, the card goes into the first match",
  "바구니 {n}": "Basket {n}",
  "바구니 {n} 이름": "Basket {n} name",
  "바구니 {n} 조건 종류": "Basket {n} condition type",
  "바구니 {n} 기준 값": "Basket {n} limit value",
  "바구니 {n} 위로": "Move basket {n} up",
  "바구니 {n} 아래로": "Move basket {n} down",
  "바구니 {n} 삭제": "Delete basket {n}",
  "새 바구니": "New basket",
  "바구니 추가": "Add basket",
  "나머지 바구니 이름 (어떤 조건에도 맞지 않을 때)":
    "Leftover basket name (when no condition matches)",
  "카드 (1~12장)": "Cards (1–12)",
  "카드 {n} 이름": "Card {n} name",
  "카드 {n} {name}": "Card {n} {name}",
  "카드 {n} · 들어갈 바구니": "Basket card {n} should go into",
  "바구니를 골라 주세요": "Choose a basket",
  "카드 {n} 삭제": "Delete card {n}",
  "새 카드": "New card",
  "카드 추가": "Add card",
  원래대로: "Restore original",
  "버그 탐정 일지": "Bug detective journal",
  "탐정처럼 차례로 적어요. 틀린 의심도 괜찮아요. 다 적으면 성장 포트폴리오에 모여요.":
    "Write it step by step like a detective. A wrong guess is fine. When it's complete it goes into your growth portfolio.",
  "실행 기록 {n}개를 증거로 남겼어요. 포트폴리오에 나와요.":
    "Saved {n} run log steps as evidence. They show in the portfolio.",
  "{a}번 카드를 넣기 → 들어간 바구니": "Place card {a} → its basket",
  "카드 번호": "Card number",
  "모두 넣기 → {a}번 바구니에 든 카드 수":
    "Place all → number of cards in basket {a}",
  "바구니 번호 (마지막은 나머지)": "Basket number (last is leftover)",
  "「{card}」 → 「{bin}」 바구니": "“{card}” → basket “{bin}”",
  "「{bin}」에 카드 {n}장": "{n} cards in “{bin}”",
  "아직 카드를 넣지 않았어요.": "No cards placed yet.",
  "맞는 조건 없음 → 나머지 바구니": "no condition matches → leftover basket",
  "카드 {n}장을 모두 넣었어요.": "Placed all {n} cards.",
  "처음으로 → 카드를 모두 꺼냈어요.": "Start over → took all cards out.",
  "모든 바구니 조건이 어떤 값에서는 맞는다":
    "Every basket condition matches some value",
  "앞 조건에 가려 쓰이지 않는 바구니 {n}개":
    "{n} baskets never used because a condition above hides them",
  "모든 바구니가 쓰일 수 있음": "Every basket can be used",
  "카드 {n}장 모두 기대한 바구니에 들어간다":
    "All {n} cards go into their expected baskets",
  "「{card}」이 「{got}」에 들어감 · 다른 곳에 간 카드 {n}장":
    "“{card}” went into “{got}” · {n} cards went elsewhere",
  "모두 기대한 바구니에 들어감": "All went into their expected baskets",
  "카드 {n}장이 하나씩 바구니에 들어간다":
    "Each of the {n} cards goes into one basket",
  "넣은 카드 {n}장": "{n} cards placed",
  "바구니를 비우고 첫 카드부터": "Empty baskets, start from the first card",
  "비교하는 특징: {name} · 카드 {n}장": "Feature compared: {name} · {n} cards",
  "바구니 {n}: 만약 {cond} 「{bin}」": "Basket {n}: if {cond} “{bin}”",
  "나머지 바구니: 「{bin}」": "Leftover basket: “{bin}”",
  "카드 「{card}」 {name} {v} → 기대 「{bin}」":
    "Card “{card}” {name} {v} → expected “{bin}”",
  "이 기록을 증거로 남기기 (최근 {n}개)":
    "Save this log as evidence (last {n})",
  카드: "card",
  "카드 이름": "card name",
  "카드 값": "card value",
  "들어갈 바구니": "expected basket",
  "바구니 이름": "basket name",
  "바구니 조건 종류": "basket condition type",
  "바구니 조건 값": "basket condition value",
  "나머지 바구니 이름": "leftover basket name",
  "짝 활동": "pair work",
  "짝 1 이름": "partner 1 name",
  "짝 2 이름": "partner 2 name",
  "역할 바꾼 기록": "role switch record",
  "역할 바꾼 시각": "role switch time",
  조종사: "driver",
  단계: "step",
  "의심한 곳": "What I suspected",
  "해 본 실험": "Experiment I tried",
  "실험 결과": "What happened",
  "고친 것": "What I fixed",
  "실행 기록": "run log",
  "실행 기록 설정 판": "run log revision",
  "실행 기록 시각": "run log time",
  "실행 기록 한 줄": "run log step",
  "누른 것": "what was pressed",
  "바뀐 값": "changed value",
  "카드를 특징 값으로 바구니에 나눠 담아요.":
    "Sort cards into baskets by a feature value.",
  "만약 다리가 4개이면 네 발 바구니에 넣어요.":
    "If it has 4 legs, put it in the four-legged basket.",
  "어떤 조건에도 안 맞으면 나머지 바구니에 넣어요.":
    "If no condition matches, put it in the leftover basket.",
  "딱 기준 값인 카드도 알맞은 곳에 가요.":
    "A card exactly at the limit goes to the right place too.",
  "「{bin}」 바구니는 앞 조건에 가려서 카드가 들어갈 수 없어요.":
    "No card can go into “{bin}” because a condition above hides it.",
  "앱은 바구니 조건을 위에서부터 확인하고 처음 맞는 바구니에 넣어요. 바구니 {n}번을 바구니 {k}번보다 위로 올려 보세요.":
    "The app checks basket conditions from the top and uses the first match. Try moving basket {n} above basket {k}.",
  "「{card}」({name} {v})이 「{got}」에 들어갔어요. 기대한 곳은 「{want}」이에요.":
    "“{card}” ({name} {v}) went into “{got}”. It was expected in “{want}”.",
  "「{want}」이라는 바구니가 없어요. 카드의 ‘들어갈 바구니’를 바구니 이름과 똑같이 적어 주세요.":
    "There is no basket called “{want}”. Write the card's expected basket exactly like the basket name.",
  "「{want}」 바구니 조건도 맞지만 앞의 바구니 {k}번이 먼저 맞았어요. 바구니 순서를 바꿔 보세요.":
    "The “{want}” condition matches too, but basket {k} above matched first. Try changing the basket order.",
  "나머지 바구니로 가려면 어떤 바구니 조건에도 맞지 않아야 해요. 바구니 {k}번의 조건 값과 ‘이상·이하·같으면’을 확인해 보세요.":
    "To go to the leftover basket, a card must match no basket condition. Check basket {k}'s value and ‘or more · or less · equals’.",
  "「{want}」 바구니 조건이 {v}에서 맞지 않아요. 기준 값과 ‘이상·이하·같으면’을 확인해 보세요. 딱 기준 값인 카드가 어디로 가야 하는지 생각해 봐요.":
    "The “{want}” condition does not match at {v}. Check the limit and ‘or more · or less · equals’. Think about where a card exactly at the limit should go.",
  분류하기: "Sorting",
  "예: 점수가 두 번 오르는 것 같아요. 채점 규칙이 의심돼요.":
    "e.g. The score seems to go up twice. I suspect the scoring rule.",
  "예: 같은 정답을 세 번 눌러 봤어요.":
    "e.g. I pressed the same right answer three times.",
  "예: 3점이 됐어요. 누를 때마다 점수가 올랐어요.":
    "e.g. It became 3 points. The score rose every time I pressed.",
  "예: 채점 규칙을 ‘문제당 한 번’으로 바꿨어요.":
    "e.g. I changed the scoring rule to ‘once per question’.",
  "사용할 사람과 불편한 점을 분명하게 골랐어요.":
    "You clearly chose who will use it and what problem it solves.",
  "완료 조건을 한 가지 더 적어 보면 무엇을 확인할지 분명해져요.":
    "Adding one more done condition will make it clearer what to check.",
  "누른 것과 앱이 기억하는 값을 연결해 설명했어요.":
    "You explained how what you pressed connects to the value the app remembers.",
  "값이 바뀌는 순간을 실행 기록에서 찾아 설명해 보세요.":
    "Find the moment the value changes in the run log and explain it.",
  "예상과 실제 결과를 나란히 적고 고친 뒤 다시 검사했어요.":
    "You wrote your prediction next to the actual result and tested again after fixing.",
  "고친 뒤 같은 검사를 한 번 더 해서 기록을 남겨 보세요.":
    "After fixing, run the same test once more and record it.",
  "바꾼 이유를 자기 말로 설명했어요.":
    "You explained why you changed it in your own words.",
  "다른 친구의 문제에도 이 방법을 쓸 수 있는지 적어 보세요.":
    "Write whether this method would work for another friend's problem.",
  "다리 수": "number of legs",
  고양이: "Cat",
  "네 발 동물": "Four-legged",
  닭: "Chicken",
  "두 발 동물": "Two-legged",
  강아지: "Puppy",
  뱀: "Snake",
  "그 밖의 동물": "Other animals",
  참새: "Sparrow",
  "키(cm)": "height (cm)",
  민트: "Mint",
  "다음에 타요": "Ride next time",
  하늘: "Haneul",
  "탈 수 있어요": "Can ride",
  바다: "Bada",
  별이: "Byeol",
  "다리가 있어요": "Has legs",
  개미: "Ant",
  "다리가 많아요": "Many legs",
  거미: "Spider",
  "다리가 없어요": "No legs",
  "무게(g)": "weight (g)",
  연필: "Pencil",
  가벼워요: "Light",
  책: "Book",
  보통이에요: "Medium",
  수박: "Watermelon",
  무거워요: "Heavy",
  지우개: "Eraser",
  물병: "Water bottle",
  "바구니마다 카드가 들어갈 수 있음": "Every basket can get cards",
  "카드가 기대한 바구니로": "Cards go to expected baskets",
  "눌러 본 기록 {n}개를 검사 결과에 함께 담아요.":
    "{n} run log steps will be included in the test result.",
  "검사 결과에 담을 실행 기록 {n}개":
    "{n} run log steps to include in the result",
  "빠진 기록 살펴보기": "Check for missing records",
  "채우러 가기": "Go fill it in",
  "기록이 모두 채워졌어요. 인쇄하거나 파일로 보관해요.":
    "All records are filled in. Print it or keep it as a file.",
  "「{stage}」 단계에 기록할 내용이 남았어요.":
    "The “{stage}” step still has something to record.",
  "예상이 맞았는지 아직 표시하지 않았어요.":
    "You haven't marked whether your prediction was right.",
  "어떻게 눌러 봤는지 실행 기록 증거가 없어요.":
    "There is no run log evidence of what you pressed.",
  "스스로 평가를 아직 다 고르지 않았어요.":
    "You haven't finished your self-assessment.",
  "다음 카드: 「{card}」 {what}": "Next card: “{card}” {what}",
  "「{card}」 {what} → {rule} → 「{bin}」":
    "“{card}” {what} → {rule} → “{bin}”",
  "만약 {cond} → 「{bin}」 바구니": "If {cond} → basket “{bin}”",
  "둘째 특징 이름 (비우면 특징 하나로만 나눠요)":
    "Second feature name (leave empty to sort by one feature)",
  "둘째 특징을 적으면 바구니 조건에 ‘그리고’·‘또는’으로 둘째 조건을 붙일 수 있어요.":
    "With a second feature, you can add a second condition to a basket using ‘and’ or ‘or’.",
  "바구니 {n} 둘째 조건 잇기": "Basket {n} second condition link",
  "둘째 조건 없음": "No second condition",
  "그리고 (둘 다 맞아야)": "and (both must match)",
  "또는 (하나만 맞아도)": "or (one match is enough)",
  "바구니 {n} 둘째 조건 종류": "Basket {n} second condition type",
  "바구니 {n} 둘째 기준 값 ({name})": "Basket {n} second limit value ({name})",
  그리고: "and",
  또는: "or",
  "카드 「{card}」 {what} → 기대 「{bin}」":
    "Card “{card}” {what} → expected “{bin}”",
  "둘째 특징 이름": "second feature name",
  "카드 둘째 값": "card second value",
  "둘째 조건": "second condition",
  "둘째 조건 잇기": "second condition link",
  "둘째 조건 종류": "second condition type",
  "둘째 조건 값": "second condition value",
  "날개 수": "number of wings",
  나비: "Butterfly",
  "나는 곤충": "Flying insects",
  "걷는 곤충": "Walking insects",
  벌: "Bee",
  "곤충이 아니에요": "Not an insect",
  "기온(도)": "temperature (°C)",
  미세먼지: "fine dust",
  월요일: "Monday",
  "운동장 체육": "Playground PE",
  화요일: "Tuesday",
  "실내 체육": "Indoor PE",
  수요일: "Wednesday",
  목요일: "Thursday",
  금요일: "Friday",
  "선생님 평가표를 이 기기에 저장했어요.":
    "A teacher's assessment rubric was saved on this device.",
  "작품 나란히 비교": "Compare works side by side",
  "비교하려면 작품이 두 개 있어야 해요.": "You need two works to compare.",
  "미션 고르러 가기": "Go pick a mission",
  "작품 두 개를 골라 규칙이 어떻게 다른지 보고 나란히 눌러 봐요. 여기서 누른 것은 작품에 기록하지 않아요.":
    "Pick two works to see how their rules differ and try them side by side. What you press here is not recorded in the works.",
  "왼쪽 작품": "Left work",
  "오른쪽 작품": "Right work",
  "같은 작품이에요. 다른 작품을 골라 주세요.":
    "That's the same work. Pick a different one.",
  "종류가 다른 작품이에요. 규칙을 한 줄씩 비교하지는 못하지만 나란히 실행해 볼 수 있어요.":
    "These works are different kinds. Their rules can't be compared line by line, but you can run them side by side.",
  "두 작품의 규칙이 같아요.": "The two works have the same rules.",
  "규칙이 다른 곳 {n}줄을 아래에 표시했어요.":
    "{n} lines where the rules differ are marked below.",
  "다른 곳": "Different",
  "이 작품 열기": "Open this work",
  "준비된 반복 계산기 앱": "Ready-made loop calculator template",
  "반복한 횟수": "Number of repeats done",
  "{n}번째 했어요": "Repeat {n} done",
  "{n}번째 아직": "Repeat {n} not yet",
  "한 번 반복": "Repeat once",
  "끝까지 반복": "Repeat to the end",
  "{round}마다 {name}이 {change}씩 바뀌어요. {n}번 하면 멈춰요.":
    "Every {round}, {name} changes by {change}. It stops after {n} repeats.",
  "한 번 반복의 이름 (예: 일, 바퀴)": "Name of one repeat (e.g. day, lap)",
  "한 번에 바뀌는 값": "Change per repeat",
  "반복 횟수 (1~50)": "Number of repeats (1–50)",
  "반복 세는 방법": "How repeats are counted",
  "정한 횟수만큼 (정상 규칙)": "Exactly the set number (correct rule)",
  "한 번 더 반복 (학습용 규칙)": "One extra repeat (learning rule)",
  "목표 값 (반복이 끝났을 때)": "Goal value (when the loop ends)",
  "끝났을 때 문구": "Message when it ends",
  "다음에 해 볼 미션": "Missions to try next",
  "먼저 ‘예상하고 실행’ 단계에서 눌러 보고 ‘이 기록을 증거로 남기기’를 눌러 주세요.":
    "First press the app in “Predict and run”, then press “Save this log as evidence”.",
  "설명 틀을 채웠어요. 빈 곳을 내 말로 고쳐 써요.":
    "The explanation frame is filled in. Rewrite the blanks in your own words.",
  "실행 기록으로 설명 틀 채우기": "Fill the explanation frame from the run log",
  "{a}번 반복한 뒤 → 값": "After {a} repeats → value",
  "끝까지 반복하기 → 마지막 값": "Repeat to the end → final value",
  "{n}번째 {round} → {name} {a} → {b} → {rule}":
    "{round} {n} → {name} {a} → {b} → {rule}",
  "반복 {n}번을 채워 멈춤": "stopped after {n} repeats",
  "아직 {n}번 남음": "{n} repeats left",
  "{n}번 반복하고 멈춘다": "Repeats {n} times and stops",
  "{n}번 반복함": "Repeated {n} times",
  "값이 더 바뀌지 않는다": "The value doesn't change any more",
  "한 번({round})에 {change}씩 · {n}번 반복":
    "{change} per repeat ({round}) · {n} repeats",
  "반복 세는 방법: {v}": "How repeats are counted: {v}",
  "정한 횟수만큼": "exactly the set number",
  "한 번 더 반복 (학습용 오류)": "one extra repeat (learning bug)",
  "목표 값: {v} · 끝났을 때 「{msg}」":
    "Goal value: {v} · when it ends “{msg}”",
  "내가 누른 것: {v}": "What I pressed: {v}",
  "앱이 따른 규칙: {v}": "The rule the app followed: {v}",
  "앱이 기억한 값: {v}": "The value the app remembered: {v}",
  "그래서 화면에 나온 결과: ": "So the result on screen: ",
  "내가 알게 된 것: ": "What I found out: ",
  "한 번 반복의 이름": "name of one repeat",
  "목표 값": "goal value",
  "같은 일을 정한 횟수만큼 되풀이해요.":
    "Repeat the same thing a set number of times.",
  "한 번 할 때마다 값이 같은 만큼 바뀌어요.":
    "The value changes by the same amount each time.",
  "다 하면 끝났다고 알려 줘요.": "It tells you when it is finished.",
  "정한 횟수가 되면 멈춰요.": "It stops when it reaches the set number.",
  "처음으로 누르면 처음 값에서 다시 해요.":
    "Pressing Start over begins again from the starting value.",
  "{n}번만 반복해야 하는데 {m}번 반복해요.":
    "It should repeat only {n} times but repeats {m} times.",
  "설정의 ‘반복 세는 방법’을 ‘정한 횟수만큼 (정상 규칙)’으로 바꿔 보세요. 앱은 몇 번 했는지 세다가 정한 횟수가 되면 멈춰야 해요.":
    "In the settings, change “How repeats are counted” to “Exactly the set number (correct rule)”. The app should count the repeats and stop when it reaches the set number.",
  "반복이 끝난 값 {v}이 목표 {goal}과 달라요.":
    "The value when the loop ends, {v}, differs from the goal {goal}.",
  "처음 값 {start}에 한 번에 바뀌는 값 {change}을 {n}번 더하면 얼마인지 계산해 보세요. 횟수나 바뀌는 값, 목표 값 가운데 하나를 고쳐요.":
    "Work out the starting value {start} plus the change {change} added {n} times. Then fix the number of repeats, the change, or the goal value.",
  "반복 계산기": "Loop calculator",
  "하던 미션을 이어서 해요.": "Continue the mission you started.",
  "방금 끝낸 종류의 다음 미션이에요.":
    "The next mission of the kind you just finished.",
  "아직 안 해 본 종류예요.": "A kind you haven't tried yet.",
  "처음이라면 여기서 시작해요.": "Start here if this is your first time.",
  "모든 작품": "All works",
  "저금통(원)": "piggy bank (won)",
  일째: "day",
  "일주일 저금 끝! 3500원을 모았어요.":
    "A week of saving done! You saved 3500 won.",
  "읽은 쪽수": "pages read",
  "80쪽까지 읽었어요!": "You read up to page 80!",
  "줄넘기(개)": "jumps",
  세트: "set",
  "줄넘기 50개 끝!": "50 jumps done!",
  "남은 사탕(개)": "candies left",
  "번째 친구": "friend",
  "친구 6명에게 나눠 주고 2개가 남았어요.":
    "Shared with 6 friends and 2 are left.",
  "정한 횟수만큼 반복": "Repeats the set number of times",
  "반복이 끝난 값": "Value when the loop ends",
  "끝난 뒤 더 누르기": "Pressing after it ends",
  "{v} 이상이면": "{v} or more",
  "{v} 이하이면": "{v} or less",
  "{v}과 같으면": "equal to {v}",
  "「{item}」 넣기": "Add “{item}”",
  "「{item}」 → 이미 목록에 있어요.": "“{item}” is already in the list.",
  "{n}개 / 가장 많이 {m}개": "{n} / at most {m}",
  "준비된 목록 만들기 앱": "Ready-made list maker template",
  "하나 빼기": "Take one out",
  "빈 목록": "Empty list",
  "낱말은 맨 뒤에 들어가고, 하나 빼기는 맨 앞(먼저 넣은 것)을 꺼내요.":
    "Words go to the end, and “Take one out” removes the front one (the first added).",
  "낱말은 맨 뒤에 들어가고, 하나 빼기는 맨 뒤(나중에 넣은 것)를 꺼내요.":
    "Words go to the end, and “Take one out” removes the end one (the last added).",
  "앱이 기억하는 목록: {list}": "The list the app remembers: {list}",
  "목록 이름": "List name",
  "가장 많은 개수 (1~12)": "Most items (1–12)",
  "같은 낱말을 또 넣으면": "When the same word is added again",
  "넣지 않기 (정상 규칙)": "Don't add (normal rule)",
  "또 넣기 (학습용 규칙)": "Add again (practice rule)",
  "하나 빼기가 꺼내는 곳": "Where “Take one out” removes from",
  "맨 앞 (먼저 넣은 것)": "The front (first added)",
  "맨 뒤 (나중에 넣은 것)": "The end (last added)",
  "낱말 {n}": "Word {n}",
  "낱말 {n} 지우기": "Delete word {n}",
  "+ 낱말 추가": "+ Add word",
  "가득 찼을 때 문구": "Message when full",
  "낱말은 8개까지 만들 수 있어요.": "You can make up to 8 words.",
  "반복하기 전에 먼저 확인해요: 만약 {name}이 {cond} 횟수가 남아도 멈춰요.":
    "It checks before each repeat: if {name} is {cond}, it stops even if repeats are left.",
  "멈추는 방법": "How it stops",
  "횟수를 다 채우면 멈추기": "Stop after the set number of repeats",
  "값이 얼마 이상이면 멈추기": "Stop when the value is at least",
  "값이 얼마 이하이면 멈추기": "Stop when the value is at most",
  "값이 얼마와 같으면 멈추기": "Stop when the value equals",
  "멈춤 조건의 값": "Stop condition value",
  "멈춤 조건이 있으면 ‘반복 횟수’는 넘지 않을 가장 많은 횟수예요. 조건에 맞으면 그 전에 멈춰요.":
    "With a stop condition, “Number of repeats” is the most it will ever do. It stops earlier once the condition is met.",
  "미션 찾기": "Find a mission",
  "예: 점수, 반복, 줄 서기": "e.g. score, loop, line",
  "진행 상태": "Progress",
  "모든 상태": "Any progress",
  "미션 {n}개를 보여 줘요.": "Showing {n} missions.",
  "찾는 미션이 없어요": "No missions found",
  "다른 낱말로 찾거나 진행 상태를 ‘모든 상태’로 바꿔 보세요.":
    "Try another word, or set progress to “Any progress”.",
  "처음이라면 화면 둘러보기": "New here? Take a screen tour",
  "화면 둘러보기": "Screen tour",
  "둘러보기 {n} / {m} · {title}": "Tour {n} / {m} · {title}",
  "이전 안내": "Previous tip",
  "다음 안내": "Next tip",
  "둘러보기 끝내기": "End the tour",
  "다섯 단계": "Five steps",
  "목표부터 설명까지 다섯 단계를 차례로 해요. 단계 이름을 누르면 그 단계로 가고, 기록을 마친 단계에는 체크 표시가 생겨요.":
    "You go through five steps in order, from the goal to the explanation. Press a step name to go there. A finished step gets a check mark.",
  "지금 고치는 작품": "The work you are editing",
  "지금 고치는 작품의 이름이에요. 고친 내용은 저절로 이 기기에 저장돼요.":
    "This is the name of the work you are editing. Your changes are saved on this device automatically.",
  "이번 단계에서 할 일": "What to do in this step",
  "이 아래에 이번 단계의 글을 적어요. 3단계부터는 설정을 바꾸고 실행 화면을 직접 눌러 볼 수 있어요.":
    "Write this step's notes below. From step 3 you can change the settings and press the running app yourself.",
  "되돌리기와 백업": "Undo and backup",
  "잘못 고쳤으면 되돌리기를 눌러요. 파일 백업으로 작품을 파일로 남기고, 과정 포트폴리오에서 내가 한 일을 모아 봐요.":
    "If you make a wrong change, press Undo. “Back up file” keeps your work as a file, and the process portfolio gathers what you did.",
  "막힐 때는": "When you get stuck",
  "막히면 화면의 힌트를 열어 보세요. 한 단계를 마치면 아래의 ‘다음 단계’를 눌러 넘어가요.":
    "If you get stuck, open the hints on the screen. When a step is done, press “Next step” below to move on.",
  "{a}번 낱말을 {b}번 넣기 → 목록에 든 개수":
    "Add word {a} {b} times → number of items in the list",
  "낱말 번호": "Word number",
  "낱말을 모두 넣고 {a}번 빼기 → 남은 개수":
    "Add every word, then take out {a} times → items left",
  "빼는 횟수": "Times to take out",
  "모두 {n}개 · {list}": "{n} in all · {list}",
  "멈춤 조건 「{cond}」에 맞아 멈춤": "it is now {cond}, so it stops",
  "멈춤 조건에 아직 안 맞아 계속": "stop condition not met yet, so it goes on",
  "빈 목록에서 시작해요.": "It starts with an empty list.",
  "「{item}」 넣기 → 이미 {n}개로 가득 참 → 넣지 않음":
    "Add “{item}” → already full with {n} → not added",
  "「{item}」 넣기 → 이미 목록에 있음 → 넣지 않음":
    "Add “{item}” → already in the list → not added",
  "「{item}」 넣기 → {n}번 자리에 들어감 → 모두 {n}개":
    "Add “{item}” → goes into place {n} → {n} in all",
  "하나 빼기 → 목록이 비어 있어 그대로":
    "Take one out → the list is empty, so nothing changes",
  "하나 빼기 → 맨 앞 「{item}」이 빠짐 → 모두 {n}개":
    "Take one out → “{item}” leaves from the front → {n} in all",
  "하나 빼기 → 맨 뒤 「{item}」이 빠짐 → 모두 {n}개":
    "Take one out → “{item}” leaves from the end → {n} in all",
  "처음으로 → 빈 목록": "Start over → empty list",
  "「{cond}」 멈춘다": "It stops when the value is {cond}",
  "{n}번 반복하고 {name} {v}": "{n} repeats, then {name} {v}",
  "한 번만 들어간다 (모두 1개)": "It goes in only once (1 in all)",
  "모두 {n}개": "{n} in all",
  "{n}개까지만 들어간다": "It holds at most {n}",
  "하나가 빠져 {n}개가 된다": "One leaves, so there are {n}",
  "빈 목록 그대로": "Still an empty list",
  "멈춤 조건: 값이 {cond} 멈추기":
    "Stop condition: stop when the value is {cond}",
  "목록 이름: {name} · 낱말 {n}개": "List name: {name} · {n} words",
  "낱말: {v}": "Words: {v}",
  "같은 낱말을 또 넣으면: {v}": "When the same word is added again: {v}",
  "넣지 않기": "don't add",
  "또 넣기 (학습용 오류)": "add again (practice bug)",
  "가장 많이 {n}개 · 가득 차면 「{msg}」": "At most {n} · when full “{msg}”",
  "하나 빼기: {v}": "Take one out: {v}",
  "맨 앞에서": "from the front",
  "맨 뒤에서": "from the end",
  "멈춤 조건": "Stop condition",
  "멈춤 조건 값": "Stop condition value",
  낱말: "Word",
  "같은 낱말 규칙": "Same-word rule",
  "가장 많은 개수": "Most items",
  "빼는 곳": "Where to take from",
  "낱말을 누르면 목록 맨 뒤에 들어가요.":
    "Pressing a word adds it to the end of the list.",
  "목록에 몇 개 있는지 보여 줘요.": "It shows how many are in the list.",
  "하나 빼기를 누르면 먼저 넣은 것이 빠져요.":
    "Pressing “Take one out” removes the first one added.",
  "이미 있는 낱말은 또 넣지 않아요.":
    "A word already in the list is not added again.",
  "가득 차면 더 넣지 않아요.": "When it is full, nothing more is added.",
  "처음으로 누르면 빈 목록이 돼요.": "Pressing “Start over” empties the list.",
  "멈춤 조건 「{cond}」에 한 번도 맞지 않아 {n}번을 다 돌았어요.":
    "The value was never {cond}, so it ran all {n} repeats.",
  "값이 {change}씩 바뀌면 딱 그 숫자를 건너뛸 수 있어요. 멈춤 조건을 ‘이상이면’이나 ‘이하이면’으로 바꾸거나, 값이 닿을 수 있는 숫자로 고쳐 보세요.":
    "Changing by {change} each time can jump right over that number. Change the stop condition to “at least” or “at most”, or pick a number the value can actually reach.",
  "멈춤 조건에 맞아 멈춘 값이 {v}이에요. 목표 값을 실제로 멈추는 값으로 고치거나, 멈춤 조건의 숫자를 바꿔 보세요.":
    "It stopped at {v} when the stop condition was met. Change the goal value to where it really stops, or change the number in the stop condition.",
  "같은 낱말을 또 누르면 목록에 두 번 들어가요.":
    "Pressing the same word again puts it in the list twice.",
  "설정의 ‘같은 낱말을 또 넣으면’을 ‘넣지 않기 (정상 규칙)’로 바꿔 보세요. 앱은 넣기 전에 목록에 이미 있는지 확인해야 해요.":
    "In the settings, change “When the same word is added again” to “Don't add (normal rule)”. The app should check whether the word is already in the list before adding.",
  "목록 만들기": "List maker",
  "모은 돈(원)": "savings (won)",
  주째: "week",
  "3000원을 넘었어요! 이제 살 수 있어요.": "Over 3000 won! Now you can buy it.",
  "물통(mL)": "bottle (mL)",
  컵째: "cup",
  "물통이 찼어요. 그만 부어요!": "The bottle is full. Stop pouring!",
  "소풍 준비물": "Picnic packing list",
  도시락: "lunch box",
  물: "water",
  돗자리: "picnic mat",
  모자: "hat",
  "준비물 목록이 가득 찼어요!": "The packing list is full!",
  "작은 가방": "Small bag",
  공책: "notebook",
  필통: "pencil case",
  물통: "water bottle",
  우산: "umbrella",
  간식: "snack",
  "가방이 가득 찼어요. 하나를 빼야 넣을 수 있어요.":
    "The bag is full. Take one out before adding another.",
  "출석 명단": "Attendance list",
  나무: "Namu",
  구름: "Gureum",
  "명단이 가득 찼어요.": "The list is full.",
  "급식 줄": "Lunch line",
  "하늘 모둠": "Haneul group",
  "바다 모둠": "Bada group",
  "나무 모둠": "Namu group",
  "구름 모둠": "Gureum group",
  "줄이 가득 찼어요.": "The line is full.",
  "멈춤 조건에서 멈추기": "Stopping at the stop condition",
  "차례로 넣기": "Adding in order",
  "같은 낱말 다시 넣기": "Adding the same word again",
  "가득 찼을 때": "When it is full",
  "빈 목록에서 빼기": "Taking out of an empty list",
  "모두 차례로 넣기": "Add all in order",
  "낱말 {n}개 고치기": "Edit {n} words",
  "반복 안에서 확인해요: 만약 {n}의 배수 번째이면 {change}을 더 바꿔요.":
    "It checks inside the loop: on every repeat that is a multiple of {n}, it changes {change} more.",
  "반복 안의 조건 (몇 번째마다 더 바꾸기)":
    "Condition inside the loop (extra change every nth time)",
  "{n}의 배수 번째마다": "On every multiple of {n}",
  "그때 더 바뀌는 값": "Extra change at that time",
  "기록 완료 {n} / {m}": "Recorded {n} / {m}",
  "{kind} 진행": "{kind} progress",
  "처음 오셨나요?": "New here?",
  "이 화면의 다섯 곳을 차례로 짚어 드릴게요. 1분이면 돼요.":
    "We can point out five places on this screen, one by one. It takes about a minute.",
  "둘러보기 시작": "Start the tour",
  "괜찮아요, 바로 할게요": "No thanks, I'll start now",
  "보내기·내보내기": "Send · export",
  "더 해 보기 · 도전 과제 {n}개": "Go further · {n} challenges",
  "정답이 하나가 아니에요. 설정을 바꿔 조건에 맞는 앱을 만들면 여기에 달성 표시가 생겨요.":
    "There is more than one answer. Change the settings to make an app that fits, and a “Done!” mark appears here.",
  "달성!": "Done!",
  아직: "Not yet",
  "설정 바꾸러 가기": "Go change the settings",
  "{v} ({every}의 배수라 {bonus} 더)":
    "{v} (a multiple of {every}, so {bonus} more)",
  "반복 안의 조건: 만약 {n}의 배수 번째이면 {change} 더":
    "Condition inside the loop: on every multiple of {n}, {change} more",
  "개인정보 확인을 준비하지 못했어요. 잠시 뒤 다시 눌러 주세요.":
    "The personal-information check is not ready. Please press again in a moment.",
  "보너스 조건": "Bonus condition",
  "보너스 간격": "Bonus interval",
  "보너스 값": "Bonus value",
  "보너스까지 더하면 끝난 값이 {v}이에요. 보너스를 몇 번 받는지 세어 보고, 목표 값이나 보너스 숫자를 고쳐 보세요.":
    "With the bonus added, the final value is {v}. Count how many times the bonus is given, then fix the goal value or the bonus numbers.",
  "문제를 3개 이상으로 늘리고, 모두 맞히면 딱 9점이 되게 만들어 보세요.":
    "Make 3 or more questions so that getting them all right gives exactly 9 points.",
  "모든 문제의 선택지를 4개 이상으로 만들고, 정답이 모두 1번은 아니게 해 보세요.":
    "Give every question 4 or more choices, and make sure the right answer is not always number 1.",
  "결말을 3개 이상 만들고, 모든 결말에 갈 수 있게 길을 이어 보세요.":
    "Make 3 or more endings and connect the paths so every ending can be reached.",
  "선택을 세 번 해야 닿는 결말을 하나 만들어 보세요.":
    "Make one ending that takes three choices to reach.",
  "딱 1분 30초를 재고, 끝나면 내가 쓴 안내가 나오는 타이머를 만들어 보세요.":
    "Make a timer that counts exactly 1 minute 30 seconds and shows your own message at the end.",
  "목표 모양과 똑같이 그리면서, 칠한 칸이 딱 12개가 되게 만들어 보세요.":
    "Draw exactly the goal shape with exactly 12 painted cells.",
  "명령은 2개 이하로 쓰고, 반복을 3번 이상 써서 목표 모양을 그려 보세요.":
    "Draw the goal shape with 2 commands or fewer and 3 or more repeats.",
  "조건을 3개 이상 만들고, 어떤 조건도 앞 조건에 가리지 않게 순서를 정해 보세요.":
    "Make 3 or more conditions and order them so none is hidden by an earlier one.",
  "값을 줄이는 버튼을 넣고, 값이 0보다 작아지지 않게 막아 보세요.":
    "Add a button that lowers the value, and stop the value from going below 0.",
  "바구니를 3개 이상 만들고, 모든 카드가 기대한 바구니에 들어가게 해 보세요.":
    "Make 3 or more baskets so that every card lands in its expected basket.",
  "나머지 바구니에도 카드가 한 장 이상 들어가고, 모든 카드가 기대한 곳에 가게 해 보세요.":
    "Make at least one card land in the leftover basket, with every card where it is expected.",
  "처음 값이 0이 아닌데도 딱 100에서 끝나는 반복을 만들어 보세요.":
    "Make a loop that ends at exactly 100 even though its starting value is not 0.",
  "값이 줄어들다가 멈춤 조건에 맞아, 정한 횟수를 다 채우기 전에 멈추는 반복을 만들어 보세요.":
    "Make a loop that counts down and meets its stop condition before using up all its repeats.",
  "낱말을 6개 이상 만들고, 5개까지만 들어가며 먼저 넣은 것이 먼저 나오는 목록을 만들어 보세요.":
    "Make a list with 6 or more words that holds only 5, where the first one added comes out first.",
  "낱말 버튼이 모두 서로 다르고, 모두 넣어도 가득 차지 않는 목록을 만들어 보세요.":
    "Make a list where every word button is different and adding them all never fills it.",
  "칭찬 스티커(개)": "praise stickers",
  "열흘 동안 스티커 16개를 모았어요!": "16 stickers in ten days!",
  "발표 순서": "Speaking order",
  노을: "Noeul",
  별: "Byeol",
  "오늘 발표는 네 명까지예요.": "Only four speakers today.",
  "완료 기준과 마무리 질문 미리 보기":
    "Preview the finish criteria and closing question",
  "다른 방법으로 시작하기": "Start another way",
  "오류가 없는 정상 규칙으로 새 작품을 만들어, 내 마음대로 꾸며 볼 수 있어요.":
    "Make a new work with normal rules and no bug, and shape it however you like.",
  "지금까지 {n} / 5단계를 기록했어요": "You have recorded {n} / 5 steps so far",
  "여기를 더 채우면 좋아요.": "It would be good to fill in these.",
  "아직 안 적었어요": "Not written yet",
  "처음이라면 여기부터": "New here? Start here",
  "같은 답을 또 누를 때: ‘문제당 한 번’은 점수가 그대로이고, ‘누를 때마다’는 점수가 또 올라요.":
    "When the same answer is pressed again: “once per question” keeps the score, and “every press” adds to it again.",
  "고치면 실행 화면의 앱에 바로 반영돼요":
    "Changes show up in the running app at once",
  "지금은 기본 연습실이에요. 옆의 탭은 선생님과 함께할 때만 써요.":
    "This is the basic practice room. The other tab is only for when you work with your teacher.",
  "아래 글은 예시예요. 그대로 써도 되고 내 생각대로 고쳐도 돼요. 다 읽었으면 아래의 ‘목표 정했어요’를 눌러요.":
    "The text below is an example. Keep it or change it to your own idea. When you have read it, press “Goal set” below.",
  "더 자세히 정하기 (하고 싶을 때만)":
    "Decide in more detail (only if you want)",
  "① 만들고 싶은 앱을 내 말로 적어요.":
    "① Write the app you want in your own words.",
  "② 버튼을 누르면 앞에서 정한 목표로 깔끔하게 정리돼요.":
    "② Press the button and it is tidied up using the goal you set.",
  "여기 쓴 글은 계획이에요. 앱은 다음 단계에서 설정을 바꿔 직접 고쳐요.":
    "What you write here is a plan. You change the app yourself in the next step, using the settings.",
  "여기서 앱을 고쳐요. 고치면 실행 화면의 앱이 처음으로 돌아가고, 검사는 다시 해야 해요.":
    "Change the app here. After a change, the running app starts over and the checks need doing again.",
  "(하고 싶을 때만)": "(only if you want)",
  "다섯 단계를 모두 마쳤어요!": "You finished all five steps!",
  "목표를 정하고, 예상하고, 검사하고, 고친 까닭까지 적었어요. 내가 한 일은 포트폴리오에 모여 있어요.":
    "You set a goal, predicted, tested, and wrote why you fixed things. Everything you did is gathered in your portfolio.",
  "다음 미션: {title}": "Next mission: {title}",
  "아직 남은 것": "Still to do",
  "예시를 읽고 ‘목표 정했어요’를 눌러요.":
    "Read the example and press “Goal set”.",
  "내 말로 요청을 적고, 정리 버튼을 눌러요.":
    "Write the request in your own words, then press the tidy-up button.",
  "예상을 적고, 실행 화면의 앱을 눌러 봐요.":
    "Write your prediction, then press the running app.",
  "자동 검사를 누르고, 직접 눌러 본 결과와 고친 이유를 적어요.":
    "Press the auto check, then write what you saw yourself and why you fixed it.",
  "어떻게 움직이는지와 도움받은 것을 적어요.":
    "Write how it works and what help you got.",
  "목표 정했어요": "Goal set",
  "지금은 미리 보기예요. 눌러 봐도 되지만, 3단계에서 예상을 적고 제대로 눌러 볼 거예요.":
    "This is a preview for now. You may press it, but in step 3 you will write a prediction and try it properly.",
  "고친 내용은 저절로 저장돼요. ‘버전으로 저장’을 누르면 지금 모습에 이름을 붙여 남겨 두고, 나중에 다시 열 수 있어요. 30개까지 남길 수 있어요.":
    "Your changes are saved automatically. “Save as a version” keeps the current state under a name so you can open it again later. You can keep up to 30.",
  "검사 {n}개": "{n} checks",
  "누가 쓸 앱인지 골랐어요.": "I chose who the app is for.",
  "무엇을 만들지와 다 만든 모습을 정했어요.":
    "I decided what to make and what “finished” looks like.",
  "다른 사람이 쓸 때는 무엇을 바꿀지 말할 수 있어요.":
    "I can say what to change when someone else uses it.",
  "무엇을 누르면 무엇이 나오는지 찾았어요.":
    "I found what appears when I press something.",
  "앱이 기억하는 값이 규칙에 따라 바뀌는 걸 알아요.":
    "I know the value the app remembers changes by the rules.",
  "값이 왜 그렇게 바뀌는지 친구에게 설명할 수 있어요.":
    "I can explain to a friend why the value changes that way.",
  "예상한 것과 본 것을 적었어요.": "I wrote what I predicted and what I saw.",
  "예상과 실제를 비교하고, 고친 뒤 다시 검사했어요.":
    "I compared prediction and result, and checked again after fixing.",
  "왜 고쳤는지 말하고, 새 검사를 스스로 만들었어요.":
    "I said why I fixed it and made a new check myself.",
  "무엇을 바꿨는지 말할 수 있어요.": "I can say what I changed.",
  "도움받은 것과 바꾼 까닭을 설명했어요.":
    "I explained the help I got and why I changed things.",
  "배운 방법을 다른 앱에도 써 볼 수 있어요.":
    "I can use what I learned on another app.",
  "어떻게 되면 다 만든 걸까요?": "When is it finished?",
  "같은 것을 또 누르거나 다시 시작하면 어떻게 되나요?":
    "What happens if you press the same thing again or start over?",
  "누가 사용할 앱인가요?": "Who will use the app?",
  "예: 쉬는 시간에 함께 노는 우리 반 친구":
    "e.g. classmates who play together at break",
  "어떤 문제를 해결하나요?": "What problem does it solve?",
  "예: 배운 내용을 재미있게 복습하고 싶어요.":
    "e.g. I want a fun way to review what we learned.",
  "예: 한 문제에서는 점수가 한 번만 올라가요.":
    "e.g. The score goes up only once per question.",
  "어떤 기능과 결과가 필요한가요?": "What features and results does it need?",
  "예: 답을 고르면 안내와 점수가 나와요.":
    "e.g. Picking an answer shows a message and the score.",
  "무엇을 누르거나 입력하나요?": "What do you press or type?",
  "예: 정답이라고 생각하는 선택지를 눌러요.":
    "e.g. Press the choice you think is right.",
  "예: 여러 번 눌러도 한 번만 채점해요.":
    "e.g. It scores only once even if pressed many times.",
  "{v}와 같으면": "equal to {v}",
  "친구가 낸 확인": "Friend's check",
  "설정을 하나씩 바꿔 보며 무엇이 달라지는지 살펴봐요.":
    "Change the settings one at a time and watch what changes.",
  "친구의 앱은 어떤 규칙으로 움직였나요?":
    "What rules did your friend's app follow?",
  "미션 파일을 만들었어요. 친구가 작품 선반의 ‘파일 가져오기’로 열면 미션 목록에 생겨요.":
    "The mission file is ready. When your friend opens it with “Import file” in My works, it appears in the mission list.",
  "미션 파일을 만들지 못했어요.": "Could not make the mission file.",
  "친구에게 미션 내기": "Give a friend a mission",
  "지금 내 앱이 친구의 시작 작품이 돼요. 친구가 풀 질문과 할 일을 적어 미션 파일로 보내요. 내 기록은 들어가지 않아요.":
    "Your app as it is now becomes your friend's starting work. Write a question and a task for your friend and send them as a mission file. Your records are not included.",
  "미션 이름": "Mission name",
  "친구가 먼저 예상할 질문": "Question for your friend to predict first",
  "예: 같은 답을 두 번 누르면 점수는 몇 점일까?":
    "e.g. If you press the same answer twice, what is the score?",
  "친구가 할 일": "What your friend should do",
  "예: 점수가 두 번 오르지 않게 고쳐 줘.":
    "e.g. Fix it so the score does not go up twice.",
  "이렇게 되면 성공": "It works when",
  "예: 같은 답을 또 눌러도 1점 그대로다.":
    "e.g. Pressing the same answer again still gives 1 point.",
  "친구 미션 파일 만들기": "Make the friend mission file",
  "찾을 낱말": "Word to find",
  "목록에서 찾기": "Find in the list",
  "「{item}」 → 목록에 없어요.": "“{item}” is not in the list.",
  "「{item}」 → {n}번 자리에 있어요.": "“{item}” is in place {n}.",
  "순서 뒤집기": "Reverse order",
  "더 해 보기 · 멈춤 조건과 반복 안의 조건":
    "Go further · stop condition and condition inside the loop",
  "달성한 도전 과제": "Challenges done",
  "지금 {n}장": "{n} now",
  "이 말이 뭐예요?": "What does this word mean?",
  "지금 뭐 하면 돼요?": "What do I do now?",
  "다섯 단계를 모두 했어요! 과정 포트폴리오를 보거나 다음 미션을 해 봐요.":
    "You did all five steps! Look at your process portfolio or try the next mission.",
  "{n}단계 {name}": "Step {n} {name}",
  "지금 이 화면에서 하면 돼요.": "You can do it right on this screen.",
  "그 단계로 가기": "Go to that step",
  "실행 화면으로 내려가기": "Go down to the running app",
  "「{item}」 찾기 → {n}개를 모두 견주어 봄 → 목록에 없음":
    "Find “{item}” → compared all {n} → not in the list",
  "「{item}」 찾기 → 앞에서부터 {n}번 견주어 봄 → {n}번 자리에 있음":
    "Find “{item}” → compared {n} times from the front → it is in place {n}",
  "순서 뒤집기 → 맨 뒤 「{item}」이 1번 자리로":
    "Reverse order → the last one, “{item}”, moves to place 1",
  "순서 뒤집기 → 목록이 비어 있어 그대로":
    "Reverse order → the list is empty, so nothing changes",
  "도전 과제": "Challenge",
  "사물함 번호표": "Locker list",
  "사물함이 모두 찼어요.": "All the lockers are taken.",
  "이어달리기 순서": "Relay order",
  "1번 주자": "Runner 1",
  "2번 주자": "Runner 2",
  "3번 주자": "Runner 3",
  "4번 주자": "Runner 4",
  "주자는 네 명이에요.": "There are four runners.",
  "친구 미션": "Friend's mission",
  "더 보기": "More",
  "가져올 수 있는 파일의 크기": "Size limits for imported files",
  "짝과 함께 하기": "Work with a partner",
  "적기·고치기": "Write · edit",
  "앱 눌러 보기": "Try the app",
  "앱 눌러 보러 가기": "Go try the app",
  "설정이 바뀌어 앱이 처음부터 다시 시작했어요.":
    "The settings changed, so the app started over.",
  "활동지 순서로 하기 (1→5단계)": "Follow the worksheet order (steps 1→5)",
  "어? 문제는 하나인데 {n}점이 됐어요! 이런 걸 ‘버그’라고 해요. 직접 고쳐 볼래요?":
    "Huh? There is only one question, but the score is {n}! This is called a “bug”. Want to fix it yourself?",
  "정답! 1점이에요. 그런데… 같은 답을 한 번 더 눌러 볼래요?":
    "Correct! That's 1 point. Now… try pressing the same answer once more.",
  "아쉬워요. 다른 답도 눌러 봐요.": "Not quite. Try another answer.",
  "이 퀴즈, 뭔가 이상해요. 먼저 정답을 눌러 볼래요?":
    "Something is odd about this quiz. First, press the right answer.",
  "버그 고치러 가기": "Go fix the bug",
  "목록으로 보기": "View as a list",
  "길을 따라 미션을 하나씩 해 봐요. ‘여기부터’ 표시가 다음에 할 미션이에요. 다른 미션을 먼저 해도 괜찮아요.":
    "Follow the path and do the missions one by one. “Start here” marks your next mission. It is fine to try another one first.",
  여기부터: "Start here",
  "내 스티커 판": "My sticker board",
  "아직 스티커가 없어요. 미션 하나를 끝까지 하면 여기에 스티커가 붙어요!":
    "No stickers yet. Finish one mission to the end and a sticker appears here!",
  "미션 스티커 {n}개": "{n} mission stickers",
  "버그 탐정 배지 {n}개": "{n} bug detective badges",
  "도전 별 {n}개": "{n} challenge stars",
  "이 퀴즈, 뭔가 이상해요!": "Something is odd about this quiz!",
  "어떻게 시작할까요?": "How would you like to start?",
  "버그를 고쳤어요!": "You fixed the bug!",
  "처음 작품에 있던 문제가 지금 설정에는 없어요. 다시 눌러서 정말 고쳐졌는지 확인해 봐요.":
    "The problem in the starting work is gone from the settings now. Press again to check it is really fixed.",
  "어떻게 될 것 같나요? 하나 골라 봐요.":
    "What do you think will happen? Pick one.",
  "설정 살펴보기 (고치는 건 다음 장면에서)":
    "Look at the settings (fixing comes in the next scene)",
  "여기서 앱을 고쳐요": "Fix the app here",
  "이 앱은 누구를 위한 걸까요? 예시를 읽고, 바꾸고 싶은 곳만 고쳐요.":
    "Who is this app for? Read the example and change only what you want.",
  "어떤 앱인지 내 말로 한두 줄만 적어 봐요. 버튼을 누르면 깔끔하게 정리해 줄게요.":
    "Write a line or two about the app in your own words. Press the button and it will be tidied up.",
  "먼저 눌러 봐요! 누르기 전에 어떻게 될지 골라 보고, 맞았는지 확인해요.":
    "Press it first! Before you press, pick what you think will happen, then check.",
  "이상한 점을 찾았나요? 여기서 고치고, 다시 눌러서 확인해요.":
    "Found something odd? Fix it here, then press again to check.",
  "마지막이에요! 앱이 어떻게 움직이는지 친구에게 말하듯 적어요.":
    "Last one! Write how the app works, as if telling a friend.",
  "눌러 보기": "Try it",
  "고쳐 보기": "Fix it",
  자랑하기: "Show it",
  "정답이면 칭찬하는 말이, 다른 답이면 다른 말이 나올 것 같아요.":
    "I think the right answer gets praise and other answers get a different message.",
  "무엇을 눌러도 같은 말이 나올 것 같아요.":
    "I think the same message shows whatever I press.",
  "누를 때마다 올라서 3점이 될 것 같아요.":
    "I think it goes up each time and reaches 3 points.",
  "점수가 0점으로 돌아갈 것 같아요.": "I think the score goes back to 0.",
  "점수가 그대로 남아 있을 것 같아요.": "I think the score stays as it is.",
  "나무가 나오는 장면으로 갈 것 같아요.":
    "I think it goes to the scene with the tree.",
  "햇빛이 나오는 장면으로 갈 것 같아요.":
    "I think it goes to the scene with the sunshine.",
  "햇빛 쪽 선택이 가는 장면을 바꿔야 할 것 같아요.":
    "I think the scene the sunshine choice leads to must change.",
  "나무 쪽 선택이 가는 장면을 바꿔야 할 것 같아요.":
    "I think the scene the tree choice leads to must change.",
  "여러 번 눌러도 빠르기는 같을 것 같아요.":
    "I think the speed stays the same however many times I press.",
  "누를수록 더 빨리 줄어들 것 같아요.":
    "I think it counts down faster the more I press.",
  "시간이 끝났다는 말이 나와야 할 것 같아요.":
    "I think a message saying time is up should appear.",
  "아무 말 없이 멈춰도 될 것 같아요.":
    "I think it can just stop without a message.",
  "ㄱ자 모양이 될 것 같아요.": "I think it makes a corner shape.",
  "한 줄로 쭉 이어질 것 같아요.": "I think it goes on in one straight line.",
  "판 끝에서 멈출 것 같아요.": "I think it stops at the edge of the board.",
  "반대쪽으로 넘어가서 계속 칠할 것 같아요.":
    "I think it wraps to the other side and keeps painting.",
  "5번 눌러야 축하 문구가 나올 것 같아요.":
    "I think the cheer shows after 5 presses.",
  "4번만 눌러도 축하 문구가 나올 것 같아요.":
    "I think the cheer shows after only 4 presses.",
  "가장 좋은 문구가 나와야 하는데, 다른 문구가 나올 것 같아요.":
    "I think the best message should show, but a different one will.",
  "가장 좋은 문구가 잘 나올 것 같아요.":
    "I think the best message shows correctly.",
  "뱀은 나머지 바구니에 들어갈 것 같아요.":
    "I think the snake goes into the leftover basket.",
  "뱀은 두 발 동물 바구니에 들어갈 것 같아요.":
    "I think the snake goes into the two-legged basket.",
  "다리가 많아요 바구니에 들어갈 것 같아요.":
    "I think it goes into the “many legs” basket.",
  "다른 바구니에 먼저 들어가 버릴 것 같아요.":
    "I think it lands in another basket first.",
  "3번이면 1500원, 7번이면 3500원일 것 같아요.":
    "I think 3 times gives 1500 won and 7 times gives 3500 won.",
  "3번이면 500원, 7번이면 700원일 것 같아요.":
    "I think 3 times gives 500 won and 7 times gives 700 won.",
  "50개가 될 것 같아요.": "I think it will be 50.",
  "60개가 될 것 같아요.": "I think it will be 60.",
  "딱 1000mL가 되는 때는 없을 것 같아요.":
    "I think it is never exactly 1000 mL.",
  "언젠가 딱 1000mL가 될 것 같아요.":
    "I think it will be exactly 1000 mL at some point.",
  "1번 자리에는 물이 있을 것 같아요.": "I think water is in place 1.",
  "1번 자리에는 도시락이 있을 것 같아요.":
    "I think the lunch box is in place 1.",
  "1명일 것 같아요.": "I think there is 1.",
  "2명일 것 같아요.": "I think there are 2.",
  "방금 찾은 버그를 여기서 고쳐요. 채점 규칙을 바꾸고, 같은 정답을 세 번 눌러 1점에서 멈추는지 확인해요.":
    "Fix the bug you just found here. Change the scoring rule, then press the same right answer three times and check it stops at 1 point.",
  "같은 정답을 또 눌러도 1점 그대로일 것 같아요.":
    "I think it stays at 1 point even if I press the same right answer again.",
  "스티커를 받았어요!": "You got a sticker!",
  "내 스티커 판 보기": "See my sticker board",
  "왼쪽부터 차례로 다섯 단계를 해요. 단계 이름을 누르면 그 단계로 가고, 기록을 마친 단계에는 체크 표시가 생겨요.":
    "Do the five steps in order from the left. Press a step name to go there. A finished step gets a check mark.",
  "이 아래에서 이번 단계의 일을 해요. 예상을 고르거나 적고, 설정을 바꾸고, 실행 화면의 앱을 직접 눌러 봐요.":
    "Do this step's work below. Pick or write a prediction, change the settings, and press the running app yourself.",
  "시작 작품": "Starting work",
  "미션의 시작 설정": "The mission's starting settings",
  "장면 연결 지도 · 좌우 방향키로 이동해 보기":
    "Scene link map · use the left and right arrow keys to move",
  "다시 눌러 보니 기대한 대로 움직였어요.":
    "I pressed it again and it worked as expected.",
  "공작소에서 하기": "Do it in the workshop",
  "시작!": "Start!",
  "예상 고르기": "Pick a guess",
  "이 예상으로 할래요": "I'll go with this guess",
  "이제 직접 눌러 봐요! 다 눌러 봤으면 아래 버튼을 눌러요.":
    "Now press it yourself! When you are done, press the button below.",
  "다 눌러 봤어요": "I pressed everything",
  "내 예상은 「{guess}」였어요. 눌러 보니 어땠나요?":
    "My guess was “{guess}”. How did it go when you pressed it?",
  "예상과 비교하기": "Compare with your guess",
  "이런 문제가 있어요.": "Here is a problem.",
  "어느 쪽으로 고칠까요?": "Which way shall we fix it?",
  "설정에서 고쳐 볼까요?": "Shall we fix it in the settings?",
  "고쳐졌어요! 이제 다시 눌러서 확인해 봐요.":
    "Fixed! Now press it again to check.",
  "규칙 고르기": "Pick a rule",
  "그건 지금 규칙이에요. 다른 쪽을 골라 볼래요?":
    "That is the rule right now. Want to pick the other one?",
  "아직 고치는 중": "Still fixing",
  "확인하러 가기": "Go and check",
  "다 바꿨어요": "I changed it",
  "다시 눌러 보니 어땠나요?": "How did it go when you pressed it again?",
  "고친 앱을 다시 눌러 봐요. 정말 잘 움직이는지 확인해요.":
    "Press the fixed app again. Check that it really works.",
  "다시 확인한 결과": "Result of checking again",
  "기대한 대로 움직였어요": "It worked as expected",
  "아직 이상해요": "It is still odd",
  "왜 그렇게 고쳤나요?": "Why did you fix it that way?",
  "왜 그렇게 바꿨나요?": "Why did you change it that way?",
  "까닭 고르기": "Pick a reason",
  "이 앱의 규칙이에요. 가장 중요한 것 하나를 골라 봐요.":
    "These are this app's rules. Pick the most important one.",
  "이 앱은 이렇게 움직여요: {rule}": "This app works like this: {rule}",
  "마지막 질문이에요. 누가 도와줬나요?": "Last question. Who helped you?",
  "도움받은 것 고르기": "Pick who helped",
  "모험을 끝냈어요! 스티커를 받았어요.":
    "Adventure finished! You got a sticker.",
  "다음에 할 일": "What to do next",
  "다음 모험: {title}": "Next adventure: {title}",
  "지도 보기": "See the map",
  "공작소에서 더 만들기": "Make more in the workshop",
  모험: "Adventure",
  "{n} / {m} 화면": "Screen {n} of {m}",
  앞으로: "Back",
  "아쉬워요. 다른 것도 눌러 봐요.": "Not quite. Try pressing another one.",
  "안녕하세요! 나는 뚝딱이예요. 내가 만든 퀴즈를 한번 봐 줄래요?":
    "Hello! I'm Ttukttak. Will you take a look at the quiz I made?",
  "정답이라고 생각하는 것을 눌러 봐요.": "Press the one you think is right.",
  "맞았어요, 1점! 그런데… 같은 답을 한 번 더 눌러 볼래요?":
    "Correct, 1 point! But… will you press the same answer once more?",
  "어? 문제는 하나인데 2점이 됐어요! 뭐가 이상한 걸까요?":
    "Huh? There is one question but the score is 2! What is odd?",
  "내가 규칙을 잘못 썼나 봐요. 어느 쪽으로 고칠까요?":
    "I must have written the rule wrong. Which way shall we fix it?",
  "고쳤어요! 정답을 두 번 눌러서 확인해 줘요.":
    "Fixed! Press the right answer twice to check.",
  "1점에서 멈췄어요! 버그를 찾아서 고쳤네요. 고마워요. 다음에는 무엇을 만들어 볼까요?":
    "It stopped at 1 point! You found the bug and fixed it. Thank you. What shall we make next?",
  건너뛰기: "Skip",
  "좋아요!": "OK!",
  "이상한 점 고르기": "Pick what is odd",
  "같이 찾아봐요. 같은 답을 또 눌렀는데 점수가 또 오른 게 이상해요. 규칙을 고쳐 볼까요?":
    "Let's find it together. Pressing the same answer again raised the score again — that is odd. Shall we fix the rule?",
  "첫 모험 스티커": "First adventure sticker",
  "다음 모험": "Next adventure",
  "첫 모험 다시 하기": "Do the first adventure again",
  "이야기 만들기": "Make a story",
  "타이머 만들기": "Make a timer",
  "그림 그리기": "Draw a picture",
  "같은 답을 또 눌렀는데 점수가 또 올랐어요.":
    "Pressing the same answer again raised the score again.",
  "문제가 너무 어려워요.": "The question is too hard.",
  "잘 모르겠어요.": "I'm not sure.",
  "한 문제에 한 번만 1점": "1 point only once per question",
  "생각한 대로 잘 움직일 것 같아요.": "I think it will work the way I expect.",
  "어딘가 이상하게 움직일 것 같아요.": "I think something will work oddly.",
  "처음 정한 약속과 다르게 움직여서 고쳤어요.":
    "I fixed it because it did not work the way we first agreed.",
  "쓰는 사람이 헷갈리지 않게 하려고 고쳤어요.":
    "I fixed it so people using it don't get confused.",
  "더 재미있게 만들고 싶어서 바꿨어요.": "I changed it to make it more fun.",
  "혼자서 했어요.": "I did it on my own.",
  "친구가 도와줬어요.": "A friend helped me.",
  "선생님이나 어른이 도와줬어요.": "A teacher or grown-up helped me.",
  "누를 때마다 점수 올리기": "Raise the score on every press",
  "한 문제에 한 번만 점수 올리기": "Raise the score only once per question",
  "다시 시작해도 점수 그대로 두기": "Keep the score when starting again",
  "다시 시작하면 0점으로 돌리기": "Go back to 0 points when starting again",
  "0초가 돼도 아무 말 안 하기": "Say nothing when it reaches 0 seconds",
  "0초가 되면 끝났다고 알려 주기": "Say it is over when it reaches 0 seconds",
  "판 끝에서 반대쪽으로 넘어가기":
    "Jump to the other side at the edge of the board",
  "판 끝에서 멈추기": "Stop at the edge of the board",
  "넓은 조건을 먼저 확인하기": "Check the wide condition first",
  "좁은 조건을 먼저 확인하기": "Check the narrow condition first",
  "넓은 조건의 바구니를 먼저 확인하기":
    "Check the wide condition's basket first",
  "좁은 조건의 바구니를 먼저 확인하기":
    "Check the narrow condition's basket first",
  "정한 횟수보다 한 번 더 반복하기": "Repeat one more time than the set count",
  "정한 횟수만큼만 반복하기": "Repeat only the set number of times",
  "값이 딱 그 숫자와 같을 때만 멈추기":
    "Stop only when the value equals that number exactly",
  "값이 그 숫자를 넘어가면 멈추기": "Stop when the value goes past that number",
  "이미 있는 낱말도 또 넣기": "Add a word even if it is already there",
  "이미 있는 낱말은 넣지 않기": "Do not add a word that is already there",
  "한 가지를 바꿔 볼까요? 하나를 골라요.":
    "Shall we change one thing? Pick one.",
  "바꿀 것 고르기": "Pick what to change",
  "바꿨어요! 다시 눌러서 달라진 것을 확인해 봐요.":
    "Changed! Press it again and see what is different.",
  "설정을 열어 더 바꾸기": "Open the settings to change more",
  "이 앱의 규칙이에요. 가장 중요한 것 하나를 골라요.":
    "These are this app's rules. Pick the most important one.",
  "맞아요. 그 규칙이 이 앱을 움직여요. 누가 도와줬나요?":
    "Right. That rule makes this app work. Who helped you?",
  "마지막이에요. 누가 도와줬나요?": "Last one. Who helped you?",
  "안녕! 나는 뚝딱이예요. 내 퀴즈를 봐 줄래요?":
    "Hi! I'm Ttukttak. Will you look at my quiz?",
  "정답을 눌러 봐요.": "Press the right answer.",
  "맞았어요, 1점! 같은 답을 또 눌러 볼래요?":
    "Correct, 1 point! Will you press the same answer again?",
  "어? 문제는 하나인데 2점이에요! 뭐가 이상할까요?":
    "Huh? One question but 2 points! What is odd?",
  "규칙이 잘못됐나 봐요. 어느 쪽으로 고칠까요?":
    "The rule must be wrong. Which way shall we fix it?",
  "고쳤어요! 정답을 두 번 눌러 봐요.": "Fixed! Press the right answer twice.",
  "1점에서 멈췄어요! 버그를 고쳤네요. 다음엔 뭘 만들까요?":
    "It stopped at 1 point! You fixed the bug. What shall we make next?",
  "같이 찾아봐요. 같은 답인데 점수가 또 올랐어요. 어느 쪽으로 고칠까요?":
    "Let's find it together. Same answer, but the score went up again. Which way shall we fix it?",
  "끝! 수고했어요.": "Done! Good work.",
  "딩동댕! 맞았어요.": "Ding-dong! Correct.",
  "괜찮아요, 한 번 더!": "It's okay, try once more!",
  "우리 반 최고!": "Our class is the best!",
  "가방이 꽉 찼어요!": "The bag is packed full!",
  "큰 나무 아래로": "Under the big tree",
  "꽃길 쪽으로": "Toward the flower path",
  "또 놀러 올게요!": "I'll come and play again!",
  "꽃이 활짝 피었어요.": "The flowers are in full bloom.",
  "천천히 골라도 돼요.": "You can take your time choosing.",
  "여섯 발 동물": "Six-legged animals",
  "같은 답인데 점수가 또 올랐어요.":
    "Same answer, but the score went up again.",
  "약속대로 움직이게 고쳤군요. 멋져요!":
    "You fixed it to work as agreed. Great!",
  "쓰는 사람을 먼저 생각했군요!": "You thought of the people using it first!",
  "잘 모르겠지만 고치니 잘 움직였어요.":
    "I'm not sure, but it worked after I fixed it.",
  "괜찮아요. 고치고 확인한 것도 큰일이에요.":
    "That's okay. Fixing and checking is a big deal too.",
  "재미가 더해졌겠어요!": "It must be more fun now!",
  "쓰는 사람이 알기 쉽게 하려고 바꿨어요.":
    "I changed it so it is easy for people to understand.",
  "어떻게 달라지는지 궁금해서 바꿨어요.":
    "I changed it because I wondered what would be different.",
  "궁금한 건 해 보는 게 최고예요!": "Trying it is the best way to find out!",
  "혼자 해냈군요!": "You did it on your own!",
  "도와준 친구에게 고맙다고 해요.": "Say thank you to the friend who helped.",
  "도와주신 분께 고맙다고 해요.": "Say thank you to the person who helped.",
  "두 길 모두 같은 곳으로 가기": "Both paths go to the same place",
  "한 길은 「{scene}」으로 가기": "One path goes to “{scene}”",
  "여기서 그리기 끝내기": "Stop drawing here",
  "「{dir} {k}칸」 명령 더하기": "Add the command “{dir} {k} cells”",
  "막히면 그 자리에서 멈추기": "Stop right there when blocked",
  "막히면 오른쪽으로 돌아서 계속 가기":
    "Turn right and keep going when blocked",
  "답을 누르면 맞았는지 알려 주는 퀴즈예요.":
    "A quiz that tells you if your answer is right.",
  "문제를 맞힐 때마다 점수가 쌓여요.":
    "Points add up each time you get one right.",
  "이 퀴즈는 점수가 이상해요. 같이 찾아봐요!":
    "This quiz's score is odd. Let's find out why!",
  "다시 시작했는데 점수가 남아 있대요!":
    "It started again, but the score is still there!",
  "내가 고른 길로 이야기가 이어져요.": "The story follows the path you choose.",
  "길이 두 개면 끝도 두 개예요.": "Two paths mean two endings.",
  "어느 길로 가도 같은 곳이 나온대요!": "Every path leads to the same place!",
  "친구가 읽기 쉬운 이야기로 다듬어요.":
    "Polish the story so a friend can read it easily.",
  "시작을 누르면 시간이 줄어들어요.": "Press start and the time counts down.",
  "멈췄다가 다시 이어 갈 수 있어요.": "You can pause and carry on again.",
  "0초가 됐는데 아무 말이 없대요!": "It reached 0 seconds but says nothing!",
  "처음으로 돌려서 또 쓸 수 있어요.": "Reset it and use it again.",
  "명령 차례대로 칸을 칠해요.": "Paint cells in the order of the commands.",
  "같은 명령을 되풀이하면 계단이 돼요.":
    "Repeat the same commands to make stairs.",
  "그림이 반대쪽에서 튀어나온대요!": "The drawing pops out on the other side!",
  "네모가 덜 그려졌어요. 빠진 곳을 찾아요!":
    "The square is not finished. Find what is missing!",
  "벽에 막히면 그림이 멈춘대요!": "The drawing stops when it hits the wall!",
  "스티커 5개를 모으면 축하해 줘요.":
    "Collect 5 stickers and it cheers for you.",
  "스티커는 0개보다 적어질 수 없어요.": "You can't have fewer than 0 stickers.",
  "6개를 모아도 「최고예요!」가 안 나온대요!":
    "Even with 6, it never says “You're the best!”",
  "딱 10걸음일 때만 보물이 나와요.":
    "The treasure shows only at exactly 10 steps.",
  "동물을 다리 수로 나눠 담아요.": "Sort animals by number of legs.",
  "키가 120이면 놀이기구를 탈 수 있을까요?":
    "Can you ride if you are exactly 120 tall?",
  "「다리가 많아요」 바구니가 텅 비었대요!": "The “Many legs” basket is empty!",
  "가볍지도 무겁지도 않으면 어디로 갈까요?":
    "Where does it go if it is neither light nor heavy?",
  "다리가 6개이고 날개도 있어야 해요.": "It needs 6 legs and wings too.",
  "덥거나 먼지가 많으면 실내에서 해요.":
    "If it is hot or dusty, we stay indoors.",
  "매일 500원씩 일주일 동안 모아요.": "Save 500 won every day for a week.",
  "이미 읽은 쪽에서 이어서 세어요.":
    "Keep counting from the pages already read.",
  "줄넘기를 한 세트 더 했대요!": "It did one more set of jump rope!",
  "사탕을 나눠 주면 점점 줄어들어요.": "Sharing candies makes them go down.",
  "3000원이 모이면 그만 모아요.": "Stop saving when you reach 3000 won.",
  "물통이 넘치는데 멈추지 않는대요!": "The bottle overflows but it won't stop!",
  "5일째마다 스티커를 더 받아요.": "Get extra stickers every 5th day.",
  "소풍 준비물을 차례로 적어요.": "List picnic things in order.",
  "작은 가방에는 세 개만 들어가요.": "Only three things fit in the small bag.",
  "출석부에 같은 이름이 두 번 있대요!": "The same name is on the roll twice!",
  "먼저 줄 선 모둠이 먼저 받아요.": "The group that lined up first goes first.",
  "한 번에 여러 낱말을 넣어요.": "Add many words at once.",
  "찾는 이름이 몇 번째에 있을까요?": "Where in the list is the name?",
  "줄을 거꾸로 세워 봐요.": "Turn the line around.",
  "정답 안내를 「딩동댕! 맞았어요.」로 바꾸기":
    "Change the right-answer message to “Ding-dong! Correct.”",
  "오답 안내를 「괜찮아요, 한 번 더!」로 바꾸기":
    "Change the wrong-answer message to “It's okay, try once more!”",
  "문제당 점수를 {n}점으로 바꾸기": "Change points per question to {n}",
  "첫째 선택지를 「큰 나무 아래로」로 바꾸기":
    "Change the first choice to “Under the big tree”",
  "둘째 선택지를 「꽃길 쪽으로」로 바꾸기":
    "Change the second choice to “Toward the flower path”",
  "나무 도서관 결말에 「또 놀러 올게요!」 붙이기":
    "Add “I'll come and play again!” to the Tree Library ending",
  "햇살 정원 결말에 「꽃이 활짝 피었어요.」 붙이기":
    "Add “The flowers are in full bloom.” to the Sunny Garden ending",
  "갈림길 설명에 「천천히 골라도 돼요.」 붙이기":
    "Add “You can take your time choosing.” to the fork scene",
  "시간을 {n}초로 바꾸기": "Change the time to {n} seconds",
  "끝 문구를 「끝! 수고했어요.」로 바꾸기":
    "Change the end message to “Done! Good work.”",
  "두 명령의 순서 바꾸기": "Swap the order of the two commands",
  "반복을 {n}번으로 바꾸기": "Change repeats to {n}",
  "축하 문구를 「우리 반 최고!」로 바꾸기":
    "Change the cheer to “Our class is the best!”",
  "3개만 모아도 축하하기": "Cheer at just 3 stickers",
  "0 아래로 내려가도 되게 하기": "Let it go below 0",
  "0 아래로 못 내려가게 하기": "Keep it from going below 0",
  "10걸음 이상이면 보물 문구 보여 주기":
    "Show the treasure message at 10 steps or more",
  "딱 10걸음일 때만 보물 문구 보여 주기":
    "Show the treasure message only at exactly 10 steps",
  "개미 카드와 「여섯 발 동물」 바구니 더하기":
    "Add an ant card and a “Six-legged animals” basket",
  "거미 카드 더하기": "Add a spider card",
  "기준을 {n} 이상으로 바꾸기": "Change the limit to {n} or more",
  "가벼운 기준을 {n}g 이하로 바꾸기": "Change the light limit to {n} g or less",
  "무거운 기준을 {n}g 이상으로 바꾸기":
    "Change the heavy limit to {n} g or more",
  "날개가 {n}개 이상이어야 나는 곤충으로 하기":
    "Count as a flying insect only with {n} or more wings",
  "「또는」을 「그리고」로 바꾸기": "Change “or” to “and”",
  "「그리고」를 「또는」으로 바꾸기": "Change “and” to “or”",
  "하루에 {n}원씩 저금하기": "Save {n} won a day",
  "처음 값을 {n}으로 바꾸기": "Change the starting value to {n}",
  "친구를 {n}명으로 바꾸기": "Change to {n} friends",
  "사탕을 {n}개로 바꾸기": "Change to {n} candies",
  "{n}원이 모이면 멈추기": "Stop at {n} won",
  "일주일에 {n}원씩 모으기": "Save {n} won a week",
  "{n}일째마다 보너스 받기": "Get a bonus every {n} days",
  "보너스를 {n}개로 바꾸기": "Change the bonus to {n}",
  "낱말 「간식」 더하기": "Add the word “Snack”",
  "낱말 「별」 더하기": "Add the word “Star”",
  "가장 많은 개수를 {n}개로 바꾸기": "Change the most it can hold to {n}",
  "가득 찼을 때 문구를 「가방이 꽉 찼어요!」로 바꾸기":
    "Change the full message to “The bag is packed full!”",
  "맨 뒤에서 꺼내기": "Take from the back",
  "맨 앞에서 꺼내기": "Take from the front",
};
