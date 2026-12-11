// README(.en).md를 읽어 웹페이지로 보여 준다. README만 고치면 웹페이지도 함께 바뀐다.
// 검색엔진·AI 크롤러용 본문은 tools/build_profile.py가 HTML에 미리 구워 둔다(자바스크립트를 실행하지 않는 크롤러 대비).
// README를 고친 뒤에는 python tools/build_profile.py 를 한 번 실행해 구운 본문도 맞춰 둔다.
(function () {
  const target = document.getElementById('content');
  const src = target.dataset.src;

  // GitHub과 같은 방식으로 제목 앵커를 만든다 (목차 링크가 그대로 동작하도록).
  function slug(text, seen) {
    let s = text.trim().toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
      .replace(/ /g, '-');
    if (seen[s] !== undefined) { seen[s] += 1; s = s + '-' + seen[s]; }
    else { seen[s] = 0; }
    return s;
  }

  fetch(src, { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(md => {
      target.innerHTML = marked.parse(md);

      // README 맨 위의 '웹페이지 주소' 안내는 웹페이지에서는 필요 없으므로 숨긴다.
      const bq = target.querySelector('blockquote');
      if (bq && bq.querySelector('a[href*="sonovman.github.io/CS_profile"]')) bq.remove();

      const seen = {};
      target.querySelectorAll('h1, h2, h3, h4').forEach(h => { h.id = slug(h.textContent, seen); });

      // README 사이 링크를 웹페이지 주소로 바꾼다.
      target.querySelectorAll('a[href]').forEach(a => {
        const href = a.getAttribute('href');
        if (href === 'README.en.md') a.setAttribute('href', 'en.html');
        else if (href === 'README.md') a.setAttribute('href', './');
        else if (href.startsWith('https://sonovman.github.io/CS_profile/')) a.setAttribute('href', href.replace('https://sonovman.github.io/CS_profile/', '') || './');
        else if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
      });

      // 넓은 표는 모바일에서 가로로 밀어 볼 수 있게 감싼다.
      target.querySelectorAll('table').forEach(t => {
        const w = document.createElement('div');
        w.className = 'table-wrap';
        t.parentNode.insertBefore(w, t);
        w.appendChild(t);
      });

      if (location.hash) {
        const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (el) el.scrollIntoView();
      }
    })
    .catch(() => {
      // 미리 구워 둔 본문(tools/build_profile.py)이 있으면 그대로 둔다.
      if (target.dataset.prerendered && target.querySelector('h1, h2')) return;
      target.innerHTML = '<p class="error">내용을 불러오지 못했습니다. / Could not load the page.<br>' +
        '<a href="https://github.com/sonovman/CS_profile">GitHub에서 보기 · View on GitHub</a></p>';
    });
})();
