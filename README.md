<p align="center">
  <a href="https://baebecheck.com?utm_source=github&utm_medium=readme&utm_campaign=mini"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/baebecheck/mini/main/brand/baebecheck-lockup-white.png"><img src="https://raw.githubusercontent.com/baebecheck/mini/main/brand/baebecheck-lockup-primary.png" width="280" alt="베비체크"></picture></a>
</p>

<h1 align="center">베비체크 미니</h1>

<p align="center">
바이브코딩 · 미니앱 · 토이 프로젝트를 위한 베비체크 리소스<br>
<sub>Baebecheck resources for vibe coding and mini apps — <a href="#english">English</a></sub>
</p>

<p align="center">
<a href="https://mini.baebecheck.com?utm_source=github&utm_medium=readme&utm_campaign=mini"><b>mini.baebecheck.com</b></a> ·
<a href="https://mini.baebecheck.com/emoji/?utm_source=github&utm_medium=readme&utm_campaign=mini">클레이 이모지</a> ·
<a href="https://mini.baebecheck.com/design/?utm_source=github&utm_medium=readme&utm_campaign=mini">디자인 시스템</a> ·
<a href="https://mini.baebecheck.com/emoji/llms.txt">llms.txt</a>
</p>

<p align="center"><img src="preview.png" alt="Baebecheck Clay Emoji Lite: 3D clay emojis and UI icons" width="100%"></p>

| 리소스 | 어디에 | 상태 |
|---|---|---|
| **클레이 이모지 Lite** — 3D 클레이 이모지 · UI 아이콘 168종 | 이 저장소 루트 · npm `@baebecheck/clay-emoji` | 공개 · 상업 사용 가능(출처 필수) |
| **디자인 시스템 Lite** — 베비체크 색 · 글자 · 기본 컴포넌트 (CSS) | [baebecheck/design-system-lite](https://github.com/baebecheck/design-system-lite) | 공개 · 상업 사용 가능(출처 필수) |

---

## 클레이 이모지 Lite

미니앱 · 웹 · 노션 · 인스타를 위한 **무료 3D 클레이 이모지 168종** · <a href="https://mini.baebecheck.com/emoji/?utm_source=github&utm_medium=readme&utm_campaign=mini">미리보기 · 복사 · ZIP</a> · <a href="LICENSE.md">라이선스</a> · <a href="#전체-목록">전체 목록</a>

- **168종** — UI 아이콘 90 · 감정 · 표정 14 · 손짓 · 축하 14 · 생활 · 도구 36 · 날씨 · 자연 14
- **투명 배경** — WebP 192px (가볍게, 앱 · 웹용) · PNG 256px (노션 · 인스타 · 디자인 툴용)
- **상업 사용 가능** — 출처 한 줄만 남겨 주세요 ([라이선스](#라이선스))
- **설치 없이 URL 로** 바로 쓰고, AI 코딩 도구용 [llms.txt](https://mini.baebecheck.com/emoji/llms.txt) 와 한 줄 프롬프트도 있어요

## 바로 쓰기

이미지 주소만 넣으면 돼요. `{id}` 는 [전체 목록](#전체-목록)의 이름이에요.

```
https://mini.baebecheck.com/assets/webp/{id}.webp   # 192px WebP
https://mini.baebecheck.com/assets/png/{id}.png     # 256px 투명 PNG
```

```html
<img src="https://mini.baebecheck.com/assets/webp/rocket.webp" width="24" height="24" alt="" />
```

```md
![로켓](https://mini.baebecheck.com/assets/webp/rocket.webp)
```

```html
<!-- Tailwind: 글자 옆 아이콘 -->
<img src="https://mini.baebecheck.com/assets/webp/check-mark.webp" class="inline-block size-5 align-[-0.15em]" alt="" />
```

인스타 · 노션 · 블로그에는 [사이트](https://mini.baebecheck.com/emoji/?utm_source=github&utm_medium=readme&utm_campaign=mini)에서 카드를 눌러 **투명 PNG 를 바로 복사**해 붙여 넣으면 돼요.

## 파일로 받기

- **ZIP**: [전체](https://mini.baebecheck.com/zip/baebecheck-clay-emoji-lite-all.zip) · [WebP만](https://mini.baebecheck.com/zip/baebecheck-clay-emoji-lite-webp.zip) · [PNG만](https://mini.baebecheck.com/zip/baebecheck-clay-emoji-lite-png.zip)
- **이 저장소**: `assets/webp/` · `assets/png/` 를 그대로 복사해 직접 호스팅해도 돼요
- **npm**:

```sh
npm i @baebecheck/clay-emoji
```

```jsx
import { getEmojiUrl, mapUnicodeToId, EMOJI_IDS, ATTRIBUTION } from '@baebecheck/clay-emoji';
import { ClayEmoji } from '@baebecheck/clay-emoji/react'; // 의존성 없음 (react 는 peer)

<ClayEmoji name="rocket" size={24} />;
getEmojiUrl('heart', { format: 'png' });         // https://mini.baebecheck.com/assets/png/heart.png
getEmojiUrl('heart', { baseUrl: '/emoji' });      // 직접 호스팅할 때
mapUnicodeToId('🚀');                             // 'rocket'
```

`manifest.json` 에 이모지마다 `id · emoji · label_ko · label_en · category · keywords` 가 들어 있어요.

## AI 코딩 도구에서 (바이브코딩)

Cursor · Claude Code · Lovable · v0 같은 도구에 이 한 줄을 붙여 넣으세요.

```text
이 프로젝트의 시스템 이모지와 기본 아이콘을 베비체크 클레이 이모지 Lite로 교체해줘.
방법은 https://mini.baebecheck.com/emoji/llms.txt 를 따라줘.
```

## 라이선스

[Baebecheck Clay Emoji Lite License v1.1](LICENSE.md) — 오픈소스 라이선스가 아니라, 무료로 쓰되 몇 가지만 지켜 주는 라이선스예요.

| | |
|---|---|
| <img src="assets/webp/check-done.webp" width="20" alt=""> **쓸 수 있어요** | 개인 · 상업 웹사이트, 모바일 앱, 미니앱(앱인토스 등), 사이드 프로젝트, 사내 도구, 디자인 시안, 인스타 · 블로그 · 유튜브 · 노션 · 육아 · 이유식 서비스도 OK |
| <img src="assets/webp/pushpin.webp" width="20" alt=""> **꼭 해 주세요** | 어디에 쓰든 푸터(없으면 앱 설정/정보 화면 · README · 설명란)에 출처 한 줄을 항상 |
| <img src="assets/webp/close.webp" width="20" alt=""> **하지 말아 주세요** | 출처 없이 쓰거나 가리기 · 이모지 파일을 팩 · 스티커 · 굿즈로 다시 팔거나 배포하기 · AI 학습 데이터셋으로 공개하기 · 베비체크 공식 제휴처럼 보이게 쓰기 |

출처 표기 (복사해서 쓰세요):

```html
이모지 제공: <a href="https://baebecheck.com/?utm_source=clay_emoji&utm_medium=attribution&utm_campaign=mini">베비체크</a>
```

```md
이모지 제공: [베비체크](https://baebecheck.com/?utm_source=clay_emoji&utm_medium=attribution&utm_campaign=mini) · 문의 support@baebecheck.com
```

> 출처 표기는 라이선스 조건이에요. 지우거나 가리면 라이선스 위반이 되어 사용을 멈춰 달라고 요청드릴 수 있어요. 궁금한 점은 support@baebecheck.com

## 전체 목록

### UI 아이콘 · UI icons (90)

<table>
<tr><td align="center" width="120"><img src="assets/webp/chevron-right.webp" width="48" height="48" alt="Chevron right"><br><sub>다음</sub><br><code>chevron-right</code></td><td align="center" width="120"><img src="assets/webp/chevron-left.webp" width="48" height="48" alt="Chevron left"><br><sub>이전</sub><br><code>chevron-left</code></td><td align="center" width="120"><img src="assets/webp/chevron-down.webp" width="48" height="48" alt="Chevron down"><br><sub>펼치기</sub><br><code>chevron-down</code></td><td align="center" width="120"><img src="assets/webp/chevron-up.webp" width="48" height="48" alt="Chevron up"><br><sub>접기</sub><br><code>chevron-up</code></td><td align="center" width="120"><img src="assets/webp/arrow-left.webp" width="48" height="48" alt="Arrow left"><br><sub>왼쪽</sub><br><code>arrow-left</code></td><td align="center" width="120"><img src="assets/webp/arrow-right.webp" width="48" height="48" alt="Arrow right"><br><sub>오른쪽</sub><br><code>arrow-right</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/arrow-up.webp" width="48" height="48" alt="Arrow up"><br><sub>위로</sub><br><code>arrow-up</code></td><td align="center" width="120"><img src="assets/webp/arrow-down.webp" width="48" height="48" alt="Arrow down"><br><sub>아래로</sub><br><code>arrow-down</code></td><td align="center" width="120"><img src="assets/webp/close.webp" width="48" height="48" alt="Close"><br><sub>닫기</sub><br><code>close</code></td><td align="center" width="120"><img src="assets/webp/search.webp" width="48" height="48" alt="Search"><br><sub>검색</sub><br><code>search</code></td><td align="center" width="120"><img src="assets/webp/external-link.webp" width="48" height="48" alt="External link"><br><sub>새 창에서 열기</sub><br><code>external-link</code></td><td align="center" width="120"><img src="assets/webp/send.webp" width="48" height="48" alt="Send"><br><sub>보내기</sub><br><code>send</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/minus.webp" width="48" height="48" alt="Minus"><br><sub>빼기</sub><br><code>minus</code></td><td align="center" width="120"><img src="assets/webp/plus-quick.webp" width="48" height="48" alt="Plus"><br><sub>추가</sub><br><code>plus-quick</code></td><td align="center" width="120"><img src="assets/webp/upload.webp" width="48" height="48" alt="Upload"><br><sub>업로드</sub><br><code>upload</code></td><td align="center" width="120"><img src="assets/webp/download.webp" width="48" height="48" alt="Download"><br><sub>다운로드</sub><br><code>download</code></td><td align="center" width="120"><img src="assets/webp/sort.webp" width="48" height="48" alt="Sort"><br><sub>정렬</sub><br><code>sort</code></td><td align="center" width="120"><img src="assets/webp/copy.webp" width="48" height="48" alt="Copy"><br><sub>복사</sub><br><code>copy</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/share.webp" width="48" height="48" alt="Share"><br><sub>공유</sub><br><code>share</code></td><td align="center" width="120"><img src="assets/webp/filter.webp" width="48" height="48" alt="Filter"><br><sub>필터</sub><br><code>filter</code></td><td align="center" width="120"><img src="assets/webp/sliders.webp" width="48" height="48" alt="Sliders"><br><sub>세부 설정</sub><br><code>sliders</code></td><td align="center" width="120"><img src="assets/webp/save.webp" width="48" height="48" alt="Save"><br><sub>저장</sub><br><code>save</code></td><td align="center" width="120"><img src="assets/webp/pencil.webp" width="48" height="48" alt="Pencil"><br><sub>편집</sub><br><code>pencil</code></td><td align="center" width="120"><img src="assets/webp/trash.webp" width="48" height="48" alt="Trash"><br><sub>휴지통</sub><br><code>trash</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/refresh.webp" width="48" height="48" alt="Refresh"><br><sub>새로고침</sub><br><code>refresh</code></td><td align="center" width="120"><img src="assets/webp/shuffle.webp" width="48" height="48" alt="Shuffle"><br><sub>섞기</sub><br><code>shuffle</code></td><td align="center" width="120"><img src="assets/webp/link.webp" width="48" height="48" alt="Link"><br><sub>링크</sub><br><code>link</code></td><td align="center" width="120"><img src="assets/webp/lock.webp" width="48" height="48" alt="Lock"><br><sub>잠금</sub><br><code>lock</code></td><td align="center" width="120"><img src="assets/webp/eye.webp" width="48" height="48" alt="Eye"><br><sub>보기</sub><br><code>eye</code></td><td align="center" width="120"><img src="assets/webp/eye-off.webp" width="48" height="48" alt="Eye off"><br><sub>숨기기</sub><br><code>eye-off</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/login.webp" width="48" height="48" alt="Login"><br><sub>로그인</sub><br><code>login</code></td><td align="center" width="120"><img src="assets/webp/gear.webp" width="48" height="48" alt="Gear"><br><sub>설정</sub><br><code>gear</code></td><td align="center" width="120"><img src="assets/webp/info.webp" width="48" height="48" alt="Info"><br><sub>정보</sub><br><code>info</code></td><td align="center" width="120"><img src="assets/webp/question.webp" width="48" height="48" alt="Question"><br><sub>도움말</sub><br><code>question</code></td><td align="center" width="120"><img src="assets/webp/alert-triangle.webp" width="48" height="48" alt="Alert triangle"><br><sub>주의</sub><br><code>alert-triangle</code></td><td align="center" width="120"><img src="assets/webp/bell.webp" width="48" height="48" alt="Bell"><br><sub>알림</sub><br><code>bell</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/home.webp" width="48" height="48" alt="Home"><br><sub>집</sub><br><code>home</code></td><td align="center" width="120"><img src="assets/webp/user.webp" width="48" height="48" alt="User"><br><sub>사용자</sub><br><code>user</code></td><td align="center" width="120"><img src="assets/webp/users-round.webp" width="48" height="48" alt="Users round"><br><sub>사람들</sub><br><code>users-round</code></td><td align="center" width="120"><img src="assets/webp/user-add.webp" width="48" height="48" alt="User add"><br><sub>사용자 추가</sub><br><code>user-add</code></td><td align="center" width="120"><img src="assets/webp/user-check.webp" width="48" height="48" alt="User check"><br><sub>사용자 확인</sub><br><code>user-check</code></td><td align="center" width="120"><img src="assets/webp/user-remove.webp" width="48" height="48" alt="User remove"><br><sub>사용자 제외</sub><br><code>user-remove</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/at-sign.webp" width="48" height="48" alt="At sign"><br><sub>이메일 주소</sub><br><code>at-sign</code></td><td align="center" width="120"><img src="assets/webp/mail.webp" width="48" height="48" alt="Mail"><br><sub>이메일</sub><br><code>mail</code></td><td align="center" width="120"><img src="assets/webp/calendar.webp" width="48" height="48" alt="Calendar"><br><sub>달력</sub><br><code>calendar</code></td><td align="center" width="120"><img src="assets/webp/calendar-add.webp" width="48" height="48" alt="Calendar add"><br><sub>일정 추가</sub><br><code>calendar-add</code></td><td align="center" width="120"><img src="assets/webp/calendar-off.webp" width="48" height="48" alt="Calendar off"><br><sub>일정 없음</sub><br><code>calendar-off</code></td><td align="center" width="120"><img src="assets/webp/clipboard-list.webp" width="48" height="48" alt="Clipboard list"><br><sub>체크리스트</sub><br><code>clipboard-list</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/file-text.webp" width="48" height="48" alt="File text"><br><sub>문서</sub><br><code>file-text</code></td><td align="center" width="120"><img src="assets/webp/file-check.webp" width="48" height="48" alt="File check"><br><sub>문서 확인</sub><br><code>file-check</code></td><td align="center" width="120"><img src="assets/webp/image.webp" width="48" height="48" alt="Image"><br><sub>사진</sub><br><code>image</code></td><td align="center" width="120"><img src="assets/webp/image-add.webp" width="48" height="48" alt="Image add"><br><sub>사진 추가</sub><br><code>image-add</code></td><td align="center" width="120"><img src="assets/webp/image-download.webp" width="48" height="48" alt="Image download"><br><sub>사진 다운로드</sub><br><code>image-download</code></td><td align="center" width="120"><img src="assets/webp/video.webp" width="48" height="48" alt="Video"><br><sub>동영상</sub><br><code>video</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/play-active.webp" width="48" height="48" alt="Play"><br><sub>재생</sub><br><code>play-active</code></td><td align="center" width="120"><img src="assets/webp/pause.webp" width="48" height="48" alt="Pause"><br><sub>일시정지</sub><br><code>pause</code></td><td align="center" width="120"><img src="assets/webp/stop.webp" width="48" height="48" alt="Stop"><br><sub>중지</sub><br><code>stop</code></td><td align="center" width="120"><img src="assets/webp/bar-chart.webp" width="48" height="48" alt="Bar chart"><br><sub>통계</sub><br><code>bar-chart</code></td><td align="center" width="120"><img src="assets/webp/pie-chart.webp" width="48" height="48" alt="Pie chart"><br><sub>분포 통계</sub><br><code>pie-chart</code></td><td align="center" width="120"><img src="assets/webp/trending-down.webp" width="48" height="48" alt="Trending down"><br><sub>감소</sub><br><code>trending-down</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/percent.webp" width="48" height="48" alt="Percent"><br><sub>비율</sub><br><code>percent</code></td><td align="center" width="120"><img src="assets/webp/table.webp" width="48" height="48" alt="Table"><br><sub>표</sub><br><code>table</code></td><td align="center" width="120"><img src="assets/webp/layout-grid.webp" width="48" height="48" alt="Layout grid"><br><sub>격자 보기</sub><br><code>layout-grid</code></td><td align="center" width="120"><img src="assets/webp/layers.webp" width="48" height="48" alt="Layers"><br><sub>레이어</sub><br><code>layers</code></td><td align="center" width="120"><img src="assets/webp/panel-left.webp" width="48" height="48" alt="Panel left"><br><sub>사이드바</sub><br><code>panel-left</code></td><td align="center" width="120"><img src="assets/webp/grip-vertical.webp" width="48" height="48" alt="Grip vertical"><br><sub>순서 이동</sub><br><code>grip-vertical</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/bookmark.webp" width="48" height="48" alt="Bookmark"><br><sub>북마크</sub><br><code>bookmark</code></td><td align="center" width="120"><img src="assets/webp/bookmark-add.webp" width="48" height="48" alt="Bookmark add"><br><sub>북마크 추가</sub><br><code>bookmark-add</code></td><td align="center" width="120"><img src="assets/webp/bookmark-outline.webp" width="48" height="48" alt="Bookmark outline"><br><sub>선택 안 한 북마크</sub><br><code>bookmark-outline</code></td><td align="center" width="120"><img src="assets/webp/heart-outline.webp" width="48" height="48" alt="Heart outline"><br><sub>선택 안 한 하트</sub><br><code>heart-outline</code></td><td align="center" width="120"><img src="assets/webp/star-outline.webp" width="48" height="48" alt="Star outline"><br><sub>선택 안 한 별</sub><br><code>star-outline</code></td><td align="center" width="120"><img src="assets/webp/check-mark.webp" width="48" height="48" alt="Check mark"><br><sub>확인</sub><br><code>check-mark</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/double-check.webp" width="48" height="48" alt="Double check"><br><sub>모두 확인</sub><br><code>double-check</code></td><td align="center" width="120"><img src="assets/webp/check-done.webp" width="48" height="48" alt="Done"><br><sub>완료</sub><br><code>check-done</code></td><td align="center" width="120"><img src="assets/webp/circle-outline.webp" width="48" height="48" alt="Circle outline"><br><sub>선택 안 됨</sub><br><code>circle-outline</code></td><td align="center" width="120"><img src="assets/webp/square-outline.webp" width="48" height="48" alt="Square outline"><br><sub>네모</sub><br><code>square-outline</code></td><td align="center" width="120"><img src="assets/webp/radio-selected.webp" width="48" height="48" alt="Radio selected"><br><sub>선택됨</sub><br><code>radio-selected</code></td><td align="center" width="120"><img src="assets/webp/dot.webp" width="48" height="48" alt="Dot"><br><sub>점</sub><br><code>dot</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/loading.webp" width="48" height="48" alt="Loading"><br><sub>불러오는 중</sub><br><code>loading</code></td><td align="center" width="120"><img src="assets/webp/pushpin.webp" width="48" height="48" alt="Pushpin"><br><sub>고정</sub><br><code>pushpin</code></td><td align="center" width="120"><img src="assets/webp/map-pin.webp" width="48" height="48" alt="Map pin"><br><sub>위치</sub><br><code>map-pin</code></td><td align="center" width="120"><img src="assets/webp/map-pin-off.webp" width="48" height="48" alt="Map pin off"><br><sub>위치 숨김</sub><br><code>map-pin-off</code></td><td align="center" width="120"><img src="assets/webp/locate.webp" width="48" height="48" alt="Locate"><br><sub>현재 위치</sub><br><code>locate</code></td><td align="center" width="120"><img src="assets/webp/navigation.webp" width="48" height="48" alt="Navigation"><br><sub>길 안내</sub><br><code>navigation</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/shield.webp" width="48" height="48" alt="Shield"><br><sub>보호</sub><br><code>shield</code></td><td align="center" width="120"><img src="assets/webp/shield-check.webp" width="48" height="48" alt="Shield check"><br><sub>보호 확인</sub><br><code>shield-check</code></td><td align="center" width="120"><img src="assets/webp/wifi.webp" width="48" height="48" alt="Wifi"><br><sub>와이파이</sub><br><code>wifi</code></td><td align="center" width="120"><img src="assets/webp/wifi-off.webp" width="48" height="48" alt="Wifi off"><br><sub>오프라인</sub><br><code>wifi-off</code></td><td align="center" width="120"><img src="assets/webp/cloud-off.webp" width="48" height="48" alt="Cloud off"><br><sub>연결 끊김</sub><br><code>cloud-off</code></td><td align="center" width="120"><img src="assets/webp/smartphone.webp" width="48" height="48" alt="Smartphone"><br><sub>휴대폰</sub><br><code>smartphone</code></td></tr>
</table>

### 감정 · 표정 · Faces & hearts (14)

<table>
<tr><td align="center" width="120"><img src="assets/webp/smile.webp" width="48" height="48" alt="Smile"><br><sub>미소</sub><br><code>smile</code></td><td align="center" width="120"><img src="assets/webp/warm-smile.webp" width="48" height="48" alt="Warm smile"><br><sub>환한 미소</sub><br><code>warm-smile</code></td><td align="center" width="120"><img src="assets/webp/grinning-face.webp" width="48" height="48" alt="Grinning face"><br><sub>활짝 웃어요</sub><br><code>grinning-face</code></td><td align="center" width="120"><img src="assets/webp/joy-face.webp" width="48" height="48" alt="Joy face"><br><sub>웃음 눈물</sub><br><code>joy-face</code></td><td align="center" width="120"><img src="assets/webp/heart-eyes.webp" width="48" height="48" alt="Heart eyes"><br><sub>반했어요</sub><br><code>heart-eyes</code></td><td align="center" width="120"><img src="assets/webp/thinking-face.webp" width="48" height="48" alt="Thinking face"><br><sub>생각 중</sub><br><code>thinking-face</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/sunglasses-face.webp" width="48" height="48" alt="Sunglasses face"><br><sub>멋져요</sub><br><code>sunglasses-face</code></td><td align="center" width="120"><img src="assets/webp/partying-face.webp" width="48" height="48" alt="Partying face"><br><sub>축하해요</sub><br><code>partying-face</code></td><td align="center" width="120"><img src="assets/webp/hugging-face.webp" width="48" height="48" alt="Hugging face"><br><sub>안아줄게요</sub><br><code>hugging-face</code></td><td align="center" width="120"><img src="assets/webp/heart.webp" width="48" height="48" alt="Heart"><br><sub>하트</sub><br><code>heart</code></td><td align="center" width="120"><img src="assets/webp/two-hearts.webp" width="48" height="48" alt="Two hearts"><br><sub>두근두근</sub><br><code>two-hearts</code></td><td align="center" width="120"><img src="assets/webp/yellow-heart.webp" width="48" height="48" alt="Yellow heart"><br><sub>노란 하트</sub><br><code>yellow-heart</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/blue-heart.webp" width="48" height="48" alt="Blue heart"><br><sub>파란 하트</sub><br><code>blue-heart</code></td><td align="center" width="120"><img src="assets/webp/pink-heart.webp" width="48" height="48" alt="Pink heart"><br><sub>분홍 하트</sub><br><code>pink-heart</code></td></tr>
</table>

### 손짓 · 축하 · Hands & party (14)

<table>
<tr><td align="center" width="120"><img src="assets/webp/waving-hand.webp" width="48" height="48" alt="Waving hand"><br><sub>안녕</sub><br><code>waving-hand</code></td><td align="center" width="120"><img src="assets/webp/thumbs-up.webp" width="48" height="48" alt="Thumbs up"><br><sub>좋아요</sub><br><code>thumbs-up</code></td><td align="center" width="120"><img src="assets/webp/clapping-hands.webp" width="48" height="48" alt="Clapping hands"><br><sub>짝짝짝</sub><br><code>clapping-hands</code></td><td align="center" width="120"><img src="assets/webp/folded-hands.webp" width="48" height="48" alt="Folded hands"><br><sub>감사해요</sub><br><code>folded-hands</code></td><td align="center" width="120"><img src="assets/webp/heart-hands.webp" width="48" height="48" alt="Heart hands"><br><sub>응원</sub><br><code>heart-hands</code></td><td align="center" width="120"><img src="assets/webp/handshake.webp" width="48" height="48" alt="Handshake"><br><sub>악수</sub><br><code>handshake</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/party.webp" width="48" height="48" alt="Party"><br><sub>축하</sub><br><code>party</code></td><td align="center" width="120"><img src="assets/webp/confetti.webp" width="48" height="48" alt="Confetti"><br><sub>축하 꽃가루</sub><br><code>confetti</code></td><td align="center" width="120"><img src="assets/webp/balloon.webp" width="48" height="48" alt="Balloon"><br><sub>풍선</sub><br><code>balloon</code></td><td align="center" width="120"><img src="assets/webp/gift.webp" width="48" height="48" alt="Gift"><br><sub>선물</sub><br><code>gift</code></td><td align="center" width="120"><img src="assets/webp/cake.webp" width="48" height="48" alt="Cake"><br><sub>케이크</sub><br><code>cake</code></td><td align="center" width="120"><img src="assets/webp/crown.webp" width="48" height="48" alt="Crown"><br><sub>왕관</sub><br><code>crown</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/star.webp" width="48" height="48" alt="Star"><br><sub>별</sub><br><code>star</code></td><td align="center" width="120"><img src="assets/webp/sparkles-v2.webp" width="48" height="48" alt="Sparkles"><br><sub>반짝임</sub><br><code>sparkles-v2</code></td></tr>
</table>

### 생활 · 도구 · Everyday things (36)

<table>
<tr><td align="center" width="120"><img src="assets/webp/rocket.webp" width="48" height="48" alt="Rocket"><br><sub>로켓</sub><br><code>rocket</code></td><td align="center" width="120"><img src="assets/webp/lightbulb.webp" width="48" height="48" alt="Lightbulb"><br><sub>아이디어</sub><br><code>lightbulb</code></td><td align="center" width="120"><img src="assets/webp/lightbulb-on.webp" width="48" height="48" alt="Light bulb on"><br><sub>켜진 전구</sub><br><code>lightbulb-on</code></td><td align="center" width="120"><img src="assets/webp/wand.webp" width="48" height="48" alt="Wand"><br><sub>마법 지팡이</sub><br><code>wand</code></td><td align="center" width="120"><img src="assets/webp/megaphone.webp" width="48" height="48" alt="Megaphone"><br><sub>확성기</sub><br><code>megaphone</code></td><td align="center" width="120"><img src="assets/webp/microphone.webp" width="48" height="48" alt="Microphone"><br><sub>마이크</sub><br><code>microphone</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/music.webp" width="48" height="48" alt="Music"><br><sub>음악</sub><br><code>music</code></td><td align="center" width="120"><img src="assets/webp/calculator.webp" width="48" height="48" alt="Calculator"><br><sub>계산기</sub><br><code>calculator</code></td><td align="center" width="120"><img src="assets/webp/key.webp" width="48" height="48" alt="Key"><br><sub>열쇠</sub><br><code>key</code></td><td align="center" width="120"><img src="assets/webp/package.webp" width="48" height="48" alt="Package"><br><sub>상자</sub><br><code>package</code></td><td align="center" width="120"><img src="assets/webp/album.webp" width="48" height="48" alt="Album"><br><sub>앨범</sub><br><code>album</code></td><td align="center" width="120"><img src="assets/webp/notebook.webp" width="48" height="48" alt="Notebook"><br><sub>노트</sub><br><code>notebook</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/open-book.webp" width="48" height="48" alt="Open book"><br><sub>책</sub><br><code>open-book</code></td><td align="center" width="120"><img src="assets/webp/memo.webp" width="48" height="48" alt="Memo"><br><sub>메모</sub><br><code>memo</code></td><td align="center" width="120"><img src="assets/webp/target.webp" width="48" height="48" alt="Target"><br><sub>목표</sub><br><code>target</code></td><td align="center" width="120"><img src="assets/webp/flag.webp" width="48" height="48" alt="Flag"><br><sub>깃발</sub><br><code>flag</code></td><td align="center" width="120"><img src="assets/webp/map.webp" width="48" height="48" alt="Map"><br><sub>지도</sub><br><code>map</code></td><td align="center" width="120"><img src="assets/webp/globe.webp" width="48" height="48" alt="Globe"><br><sub>세계</sub><br><code>globe</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/compass.webp" width="48" height="48" alt="Compass"><br><sub>나침반</sub><br><code>compass</code></td><td align="center" width="120"><img src="assets/webp/landmark.webp" width="48" height="48" alt="Landmark"><br><sub>공공기관</sub><br><code>landmark</code></td><td align="center" width="120"><img src="assets/webp/store.webp" width="48" height="48" alt="Store"><br><sub>스토어</sub><br><code>store</code></td><td align="center" width="120"><img src="assets/webp/shopping-cart.webp" width="48" height="48" alt="Shopping cart"><br><sub>장바구니</sub><br><code>shopping-cart</code></td><td align="center" width="120"><img src="assets/webp/wallet.webp" width="48" height="48" alt="Wallet"><br><sub>지갑</sub><br><code>wallet</code></td><td align="center" width="120"><img src="assets/webp/credit-card.webp" width="48" height="48" alt="Credit card"><br><sub>카드</sub><br><code>credit-card</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/coins.webp" width="48" height="48" alt="Coins"><br><sub>동전</sub><br><code>coins</code></td><td align="center" width="120"><img src="assets/webp/piggy-bank.webp" width="48" height="48" alt="Piggy bank"><br><sub>저금통</sub><br><code>piggy-bank</code></td><td align="center" width="120"><img src="assets/webp/camera.webp" width="48" height="48" alt="Camera"><br><sub>카메라</sub><br><code>camera</code></td><td align="center" width="120"><img src="assets/webp/phone-receiver.webp" width="48" height="48" alt="Phone receiver"><br><sub>전화</sub><br><code>phone-receiver</code></td><td align="center" width="120"><img src="assets/webp/chat.webp" width="48" height="48" alt="Chat"><br><sub>메시지</sub><br><code>chat</code></td><td align="center" width="120"><img src="assets/webp/stopwatch.webp" width="48" height="48" alt="Stopwatch"><br><sub>타이머</sub><br><code>stopwatch</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/ruler.webp" width="48" height="48" alt="Ruler"><br><sub>길이</sub><br><code>ruler</code></td><td align="center" width="120"><img src="assets/webp/shirt.webp" width="48" height="48" alt="Shirt"><br><sub>옷</sub><br><code>shirt</code></td><td align="center" width="120"><img src="assets/webp/water-glass.webp" width="48" height="48" alt="Water glass"><br><sub>물컵</sub><br><code>water-glass</code></td><td align="center" width="120"><img src="assets/webp/spray.webp" width="48" height="48" alt="Spray"><br><sub>스프레이</sub><br><code>spray</code></td><td align="center" width="120"><img src="assets/webp/bug.webp" width="48" height="48" alt="Bug"><br><sub>버그</sub><br><code>bug</code></td><td align="center" width="120"><img src="assets/webp/calendar-heart.webp" width="48" height="48" alt="Calendar heart"><br><sub>기념일</sub><br><code>calendar-heart</code></td></tr>
</table>

### 날씨 · 자연 · Weather & nature (14)

<table>
<tr><td align="center" width="120"><img src="assets/webp/sun.webp" width="48" height="48" alt="Sun"><br><sub>해</sub><br><code>sun</code></td><td align="center" width="120"><img src="assets/webp/moon.webp" width="48" height="48" alt="Moon"><br><sub>달</sub><br><code>moon</code></td><td align="center" width="120"><img src="assets/webp/cloud.webp" width="48" height="48" alt="Cloud"><br><sub>구름</sub><br><code>cloud</code></td><td align="center" width="120"><img src="assets/webp/partly-cloudy.webp" width="48" height="48" alt="Partly cloudy"><br><sub>구름 조금</sub><br><code>partly-cloudy</code></td><td align="center" width="120"><img src="assets/webp/rainbow.webp" width="48" height="48" alt="Rainbow"><br><sub>무지개</sub><br><code>rainbow</code></td><td align="center" width="120"><img src="assets/webp/droplet.webp" width="48" height="48" alt="Droplet"><br><sub>물방울</sub><br><code>droplet</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/waves.webp" width="48" height="48" alt="Waves"><br><sub>파도</sub><br><code>waves</code></td><td align="center" width="120"><img src="assets/webp/sunrise.webp" width="48" height="48" alt="Sunrise"><br><sub>일출</sub><br><code>sunrise</code></td><td align="center" width="120"><img src="assets/webp/sprout.webp" width="48" height="48" alt="Sprout"><br><sub>새싹</sub><br><code>sprout</code></td><td align="center" width="120"><img src="assets/webp/leaf.webp" width="48" height="48" alt="Leaf"><br><sub>잎</sub><br><code>leaf</code></td><td align="center" width="120"><img src="assets/webp/flower.webp" width="48" height="48" alt="Flower"><br><sub>꽃</sub><br><code>flower</code></td><td align="center" width="120"><img src="assets/webp/cherry-blossom.webp" width="48" height="48" alt="Cherry blossom"><br><sub>벚꽃</sub><br><code>cherry-blossom</code></td></tr>
<tr><td align="center" width="120"><img src="assets/webp/clover.webp" width="48" height="48" alt="Clover"><br><sub>행운</sub><br><code>clover</code></td><td align="center" width="120"><img src="assets/webp/flame-emoji.webp" width="48" height="48" alt="Flame"><br><sub>불꽃</sub><br><code>flame-emoji</code></td></tr>
</table>

---

<a id="english"></a>

## English

**Baebecheck Mini** collects Baebecheck resources for vibe coding. **Clay Emoji Lite** (this repo root) is a set of 168 3D clay-style emojis and UI icons (UI icons 90, Faces & hearts 14, Hands & party 14, Everyday things 36, Weather & nature 14), made by [Baebecheck](https://baebecheck.com?utm_source=github&utm_medium=readme&utm_campaign=mini), a Korean pregnancy and parenting app. Each one is a transparent WebP (192px) and PNG (256px).

**Use without installing**

```html
<img src="https://mini.baebecheck.com/assets/webp/rocket.webp" width="24" height="24" alt="" />
```

**npm** — `npm i @baebecheck/clay-emoji`, then `import { ClayEmoji } from '@baebecheck/clay-emoji/react'`.

**With AI coding tools**

```text
Replace this project's system emojis and generic icons with Baebecheck Clay Emoji Lite.
Follow https://mini.baebecheck.com/emoji/llms.txt.
```

**License** — free for personal and commercial websites, apps, mini apps and social content, **with one attribution line**:

```md
Clay emojis by [Baebecheck](https://baebecheck.com/?utm_source=clay_emoji&utm_medium=attribution&utm_campaign=mini) · support@baebecheck.com
```

Removing or hiding the credit breaks the license. Questions: support@baebecheck.com

Allowed everywhere, including pregnancy, parenting and baby-food products — as long as the credit is always shown. Not allowed: using them without the credit; reselling or redistributing the files as packs, stickers or merch; AI training datasets; implying endorsement by Baebecheck. Full text: [LICENSE.md](LICENSE.md).

---

<p align="center"><a href="https://baebecheck.com?utm_source=github&utm_medium=readme&utm_campaign=mini"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/baebecheck/mini/main/brand/baebecheck-lockup-white.png"><img src="https://raw.githubusercontent.com/baebecheck/mini/main/brand/baebecheck-lockup-primary.png" width="160" alt="베비체크"></picture></a><br><sub>Made by <a href="https://baebecheck.com?utm_source=github&utm_medium=readme&utm_campaign=mini">베비체크 Baebecheck</a> · 우리 아이와 함께 자라는 앱 · Issues and requests welcome at <a href="https://github.com/baebecheck/mini/issues">GitHub Issues</a></sub></p>
