# 검색엔진·AI 검색용 설정

이 폴더의 `profile.json`이 검색엔진과 AI 검색에 알려 주는 인물 정보의 원본입니다.

## README를 고쳤을 때
1. 저장소 폴더에서 `python tools/build_profile.py` 실행 (Windows는 `python`, macOS는 `python3`)
2. `바꾼 파일: index.html, ...`이 나오면 그 파일들까지 함께 커밋
3. 확인만 하려면 `python tools/build_profile.py --check` → `최신입니다`

`index.html`·`en.html`의 `<!-- seo:... -->` 표지 사이는 도구가 다시 쓰므로 손으로 고치지 않습니다.
README를 고치고 굽기를 잊으면 GitHub의 Actions 탭에서 `profile-check`가 실패로 알려 줍니다.

## 소유 확인 코드를 받았을 때
Search Console·Bing Webmaster Tools·네이버 서치어드바이저가 주는 HTML 태그의 `content="..."` 값만
`profile.json`의 `verification`(google / bing / naver)에 넣고 다시 굽습니다.

## 다른 공식 프로필을 더할 때
`person.common.sameAs`에 본인 공식 프로필 주소(예: ORCID, 링크드인, 학회 회원 페이지)를 추가하고 다시 굽습니다.
프로필 사진을 올렸다면 `person.common`에 `"image": "https://sonovman.github.io/CS_profile/assets/프로필.jpg"`를 넣습니다.
