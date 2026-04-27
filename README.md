# GitHub Pages 개발자 포트폴리오 (정적 다중 페이지)

GitHub Pages `프로젝트 페이지` 배포를 기준으로 만든 정적 포트폴리오 템플릿입니다.

## 포함된 페이지

- `index.html`: 홈
- `about.html`: 소개
- `projects.html`: 프로젝트
- `contact.html`: 연락처(Formspree 연동)
- `404.html`: 404 안내

## 폴더 구조

```text
.
├─ assets/
│  ├─ css/styles.css
│  └─ js/
│     ├─ main.js
│     ├─ config.js
│     └─ contact.js
├─ .github/workflows/deploy.yml
├─ .nojekyll
├─ index.html
├─ about.html
├─ projects.html
├─ contact.html
└─ 404.html
```

## 빠른 커스터마이징

1. 이름/소개/프로젝트/연락 링크를 실제 정보로 교체
1. 각 HTML 파일의 `<!-- 교체 지점 -->` 주석 위치 우선 수정
1. `assets/js/config.js`에서 Formspree ID 설정

```js
window.PORTFOLIO_CONFIG = {
  FORMSPREE_FORM_ID: "YOUR_REAL_FORMSPREE_ID"
};
```

## 문의 폼(Formspree) 설정

1. [Formspree](https://formspree.io/)에서 폼 생성
1. form ID 발급
1. `assets/js/config.js`의 `FORMSPREE_FORM_ID` 교체

폼은 다음을 포함합니다.

- 필수값 검증(이름/이메일/메시지)
- honeypot 필드(`_gotcha`) 기반 스팸 완화
- 제출 성공/실패 상태 메시지

## GitHub Pages 배포

`main` 브랜치에 푸시하면 `.github/workflows/deploy.yml`이 자동 실행됩니다.

1. GitHub 저장소에서 `Settings > Pages`
1. Source를 `GitHub Actions`로 설정
1. `main`에 푸시 후 Actions 성공 확인

## 개발 메모

- GitHub Pages 프로젝트 경로 이슈를 피하기 위해 링크/에셋을 상대 경로(`./...`)로 구성했습니다.
- v1 범위: 정적 페이지, 한국어 단일 언어, 블로그/커스텀 도메인 제외
