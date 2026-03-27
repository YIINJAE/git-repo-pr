# GitHub 학습 흐름

이 저장소는 작은 예제 하나로 GitHub의 기본 운영 흐름을 익히도록 구성했습니다.

## 1. 저장소 준비

- `main` 브랜치를 기본 브랜치로 사용합니다.
- 초기 구조와 문서는 `main`에 있습니다.

## 2. 프로젝트 만들기

GitHub에서 이 저장소 또는 계정 수준 Project를 만들고 아래 필드를 추천합니다.

- Status
- Priority
- Assignee
- Iteration
- Target date

추천 상태는 아래와 같습니다.

- Todo
- In Progress
- In Review
- Done

## 3. 이슈 만들기

예시 이슈:

- `[FEATURE] 완료된 작업 일괄 삭제 버튼 추가`
- `[BUG] 빈 입력이 추가되는 문제 수정`

이슈를 만들 때 작업 목표와 완료 조건을 적습니다.

## 4. 브랜치 만들기

브랜치 이름 예시:

- `feature/add-clear-completed`
- `fix/prevent-empty-task`

## 5. 작업과 커밋

작업 후 커밋 메시지는 변경 의도가 보이게 작성합니다.

예시:

- `feat: add task memo app scaffold`
- `feat: add clear completed action`
- `fix: prevent empty tasks from being added`

## 6. Pull Request 열기

PR 본문에 관련 이슈를 연결합니다.

예시:

`Closes #3`

## 7. 머지 후 확인

- 이슈가 닫혔는지 확인합니다.
- Project 상태를 `Done`으로 이동합니다.
- `main` 기준으로 코드가 반영됐는지 확인합니다.
