# Tappy

한국어, 영어, 중국어, 일본어 타이핑 연습 웹앱입니다. 빌드 없이 정적 웹 서버에서 실행할 수 있습니다.

## 실행

`python -m http.server 3000` 실행 후 http://localhost:3000 에서 확인합니다. GitHub Pages에서 main 브랜치의 루트 폴더를 선택해 배포할 수 있습니다.

## 데이터

개인 단어장은 내 교재 메뉴에서 불러옵니다. 가져온 단어와 기록은 해당 브라우저의 로컬 저장소에 저장됩니다. 업로드 서버나 분석 도구를 사용하지 않습니다.

## 리소스

Nunito 글꼴은 SIL Open Font License로 배포됩니다. OFL.txt를 참조하세요.
기본 영어 녹음은 Piper와 [LJ Speech 음성 모델](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/ljspeech/medium)로 생성했습니다.
