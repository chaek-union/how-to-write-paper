/*
 * 교과서 개념 애니메이션의 공용 재생기.
 *
 * 장면 HTML은 이 파일을 읽은 뒤 conceptAnimation(scene)을 한 번 부른다.
 *   scene.seconds               길이(초)
 *   scene.size(view)            [너비, 높이] 장면 좌표의 크기
 *   scene.setup(view)           배치를 계산한다. 폭이 바뀌면 다시 부른다
 *   scene.paint(pen, time, view) 그 시각의 그림을 캔버스에 그린다
 *   scene.caption(time, view)   그 시각의 설명 한두 문장
 *   scene.alt(view)             화면 낭독기용 설명
 * view = { lang: 'ko' | 'en', narrow: boolean, L(ko, en), font }
 *
 * 그림은 time만으로 정해진다. 그래서 시간 막대로 어느 순간이든 되돌아갈 수 있다.
 */
(() => {
  const NARROW = 560 // px. 이보다 좁으면 장면이 좁은 배치를 쓴다
  const HOLD = 4 // 다 끝난 그림을 보여 주는 시간(초)
  const FONT = "PyeojinGothic, Pretendard, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', sans-serif"
  const WORDS = { pause: ['일시정지', 'Pause'], play: ['재생', 'Play'], time: ['애니메이션 시간', 'Animation time'] }
  const CSS = `
    @font-face { font-family: PyeojinGothic; src: url('/fonts/PyeojinGothic-Regular.woff2') format('woff2'); font-weight: 400; }
    @font-face { font-family: PyeojinGothic; src: url('/fonts/PyeojinGothic-SemiBold.woff2') format('woff2'); font-weight: 600; }
    html, body { margin: 0; background: #fff; overflow: hidden; }
    body { font-family: ${FONT}; color: #333; }
    figure { margin: 0; padding: 1px 0; }
    canvas { display: block; width: 100%; border-radius: 6px; }
    .bar { display: flex; align-items: center; gap: 10px; margin-top: 6px; }
    button { flex: none; width: 32px; height: 32px; margin-left: -8px; padding: 0; border: 0; background: none; color: #2d6a6a; cursor: pointer; }
    button svg { display: block; margin: auto; }
    input { -webkit-appearance: none; appearance: none; flex: 1; min-width: 0; height: 24px; margin: 0; background: none; cursor: pointer; }
    input::-webkit-slider-runnable-track { height: 2px; background: linear-gradient(#2d6a6a, #2d6a6a) 0 / var(--done, 0%) 100% no-repeat #dfe4e5; }
    input::-moz-range-track { height: 2px; background: linear-gradient(#2d6a6a, #2d6a6a) 0 / var(--done, 0%) 100% no-repeat #dfe4e5; }
    input::-webkit-slider-thumb { -webkit-appearance: none; width: 10px; height: 10px; margin-top: -4px; border-radius: 50%; background: #2d6a6a; }
    input::-moz-range-thumb { width: 10px; height: 10px; border: 0; border-radius: 50%; background: #2d6a6a; }
    button:focus-visible, input:focus-visible { outline: 2px solid #2d6a6a; outline-offset: 2px; border-radius: 4px; }
    .caption { margin: 2px 0 0; font-size: 15px; line-height: 1.55; word-break: keep-all; }
  `
  const ICON = {
    pause: '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M3 1.5h2.6v11H3zM8.4 1.5H11v11H8.4z"/></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M3 1.2v11.6L12.4 7z"/></svg>',
  }

  /** 본문 제목의 언어를 따른다. 주소의 ?lang= 값이 먼저이고, 번역 여부를 알 수 없으면 장면 HTML의 lang(기본 ko)을 쓴다. */
  function language() {
    const asked = new URLSearchParams(location.search).get('lang')
    if (asked === 'ko' || asked === 'en') return asked
    try {
      const title = window.parent !== window && window.parent.document.querySelector('.book-content h1')
      if (title) return /[가-힣]/.test(title.textContent) ? 'ko' : 'en'
    } catch { /* 다른 사이트에 넣은 경우 */ }
    return document.documentElement.lang === 'en' ? 'en' : 'ko'
  }

  window.conceptAnimation = (scene) => {
    const lang = language()
    const L = (ko, en) => (lang === 'en' ? en : ko)
    const view = { lang, L, narrow: false, font: FONT }

    document.documentElement.lang = lang
    document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }))
    document.body.innerHTML = `<figure><canvas role="img"></canvas>
      <div class="bar"><button type="button"></button><input type="range" min="0" max="${scene.seconds}" step="0.1"></div>
      <p class="caption"></p></figure>`
    const [figure, canvas, button, slider, caption] = ['figure', 'canvas', 'button', 'input', '.caption'].map((q) => document.querySelector(q))
    const pen = canvas.getContext('2d')
    canvas.setAttribute('aria-label', scene.alt(view))
    slider.setAttribute('aria-label', L(...WORDS.time))

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let time = still ? scene.seconds : 0
    let held = 0
    let playing = !still
    let visible = false
    let frame = 0
    let last = null // 앞 프레임의 시각. iframe에서는 performance.now()와 기준이 달라 프레임 시각끼리만 뺀다
    let scale = 1
    let icon = ''

    function show() {
      pen.setTransform(scale, 0, 0, scale, 0, 0)
      scene.paint(pen, time, view)
      const text = scene.caption(time, view)
      if (caption.textContent !== text) caption.textContent = text
      slider.value = time
      slider.style.setProperty('--done', `${(100 * time) / scene.seconds}%`)
      slider.setAttribute('aria-valuetext', text)
      const now = playing ? 'pause' : 'play'
      if (icon !== now) {
        icon = now
        button.innerHTML = ICON[now]
        button.setAttribute('aria-label', L(...WORDS[now]))
      }
    }

    function tick(now) {
      const step = Math.min(0.1, (now - (last ?? now)) / 1000)
      last = now
      frame = requestAnimationFrame(tick)
      if (time < scene.seconds) time = Math.min(scene.seconds, time + step)
      else if ((held += step) > HOLD) time = held = 0
      else return
      show()
    }

    function update() {
      const run = playing && visible
      if (run && !frame) {
        last = null
        frame = requestAnimationFrame(tick)
      } else if (!run && frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }

    button.addEventListener('click', () => {
      playing = !playing
      if (playing && time >= scene.seconds) time = 0
      held = 0
      show()
      update()
    })
    slider.addEventListener('input', () => {
      time = Number(slider.value)
      playing = false
      update()
      show()
    })
    addEventListener('beforeprint', () => scene.paint(pen, scene.seconds, view))
    addEventListener('afterprint', show)

    /** 폭이 바뀌면 배치를 다시 계산하고, 본문 iframe의 높이를 내용에 맞춘다. */
    function layout() {
      const width = figure.clientWidth
      if (!width) return
      view.narrow = width < NARROW
      const [w, h] = scene.size(view)
      const dense = Math.min(3, window.devicePixelRatio || 1)
      canvas.style.height = `${(width * h) / w}px`
      canvas.width = Math.round(width * dense)
      canvas.height = Math.round((width * h * dense) / w)
      scale = canvas.width / w
      scene.setup(view)
      hold()
      show()
      fit()
    }
    /** 가장 긴 설명의 높이를 미리 비워 둔다. 설명이 바뀔 때 아래 본문이 밀리지 않는다. */
    function hold() {
      caption.style.minHeight = ''
      let height = 0
      let seen = null
      for (let t = 0; t <= scene.seconds; t += 0.5) {
        const text = scene.caption(t, view)
        if (text === seen) continue
        caption.textContent = seen = text
        height = Math.max(height, caption.getBoundingClientRect().height)
      }
      caption.style.minHeight = `${Math.ceil(height)}px`
    }
    function fit() {
      try {
        const host = window.frameElement
        const height = `${Math.ceil(figure.getBoundingClientRect().height)}px`
        if (host && host.style.height !== height) host.style.height = height
      } catch { /* 다른 사이트에 넣은 경우 */ }
    }

    layout()
    let width = innerWidth
    addEventListener('resize', () => {
      if (innerWidth === width) return
      width = innerWidth
      layout()
    })
    new ResizeObserver(fit).observe(figure)
    document.fonts?.load(`600 13px PyeojinGothic`).finally(layout)
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        update()
      },
      { threshold: 0.35 }
    ).observe(canvas)

    // 검사와 정지 그림 제작에서 원하는 시각을 바로 그린다.
    window.showAt = (t) => {
      playing = false
      time = Math.min(scene.seconds, t)
      update()
      show()
    }
  }

  /* 장면이 함께 쓰는 작은 도구 */
  const clamp = (v) => Math.max(0, Math.min(1, v))
  window.motion = {
    clamp,
    mix: (a, b, t) => a + (b - a) * t,
    /** 두 시각 사이에서 0부터 1까지 부드럽게 변하는 값 */
    phase(time, from, to) {
      const t = clamp((time - from) / (to - from))
      return t * t * (3 - 2 * t)
    },
    /** 순간에 커졌다가 천천히 꺼지는 빛 */
    flash: (time, at, fade = 0.8) => (time < at ? 0 : Math.min(1, (time - at) / 0.08) * Math.exp(-(time - at) / (fade / 2.5))),
    /** 같은 씨앗이면 늘 같은 수열을 주는 난수 */
    seeded(seed) {
      let a = seed | 0
      return () => {
        a = (a + 0x6d2b79f5) | 0
        let t = Math.imul(a ^ (a >>> 15), 1 | a)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32
      }
    },
  }
})()
