const base = document.body.dataset.base;
function whenVisible(action) {
  if (document.visibilityState === 'visible') {
    action();
    return;
  }
  const onVisible = () => {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', onVisible);
    action();
  };
  document.addEventListener('visibilitychange', onVisible);
}

const publicPageviews = document.querySelectorAll('[data-public-pageviews]');
if (publicPageviews.length) {
  whenVisible(() => {
    const narrow = window.matchMedia('(max-width: 1100px)');
    const image = new Image();
    image.alt = '全站累计浏览量';
    image.height = 20;
    image.referrerPolicy = 'no-referrer';
    const place = () => publicPageviews[narrow.matches ? 1 : 0].append(image);
    place();
    narrow.addEventListener('change', place);
    image.addEventListener('load', () => {
      for (const slot of publicPageviews) slot.hidden = false;
    }, { once: true });
    image.src = 'https://hits.sh/nemo-crypto.github.io/Web3.svg?view=total&label=%E6%B5%8F%E8%A7%88%E9%87%8F&color=416530';
  });
}

const visitStats = document.querySelectorAll('[data-visit-stats]');
if (visitStats.length) {
  async function recordVisit() {
    try {
      const remoteEndpoint = document.body.dataset.visitEndpoint;
      let visitor = '1';
      if (remoteEndpoint) {
        const key = 'web3-course:visitor:v1';
        visitor = localStorage.getItem(key);
        if (!visitor) {
          visitor = crypto.randomUUID();
          localStorage.setItem(key, visitor);
        }
      }
      const response = await fetch(remoteEndpoint || `${base}/api/visit`, {
        method: 'POST',
        headers: { 'X-Course-Visit': visitor },
      });
      if (!response.ok) return;
      const { visitors, pageViews } = await response.json();
      if (!Number.isSafeInteger(visitors) || !Number.isSafeInteger(pageViews)) return;
      const format = new Intl.NumberFormat('zh-CN');
      for (const badge of visitStats) {
        badge.querySelector('[data-visitors]').textContent = format.format(visitors);
        badge.querySelector('[data-page-views]').textContent = format.format(pageViews);
        badge.hidden = false;
      }
    } catch {
      // The badge stays hidden while counts are unavailable.
    }
  }
  whenVisible(recordVisit);
}
const progressKey = 'web3-course:progress:v1';
const lastKey = 'web3-course:last-lesson:v1';
const lessonPath = /^course\/[a-z0-9-]+\/[a-z0-9-]+\.md$/;

function isLessonPath(value) {
  return typeof value === 'string' && lessonPath.test(value);
}

function readStorage(key, fallback, onError = fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return onError;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function readProgress(fallback = new Set()) {
  const stored = readStorage(progressKey, [], null);
  if (stored === null) return new Set(fallback);
  return new Set(Array.isArray(stored) ? stored.filter(isLessonPath) : []);
}

let progress = readProgress();
const lesson = document.querySelector('[data-lesson]');
const completion = document.querySelector('[data-complete]');
const resume = document.querySelector('[data-resume]');
const resumeLessonPaths = resume?.dataset.resumeLessons;
const currentLessons = resumeLessonPaths ? new Set(resumeLessonPaths.split(' ')) : null;
const resumeDefault = resume && { href: resume.getAttribute('href'), label: resume.firstChild.textContent };
const catalog = document.querySelector('[data-catalog]');
const stageProgress = document.querySelector('[data-stage-progress]');
const normalize = text => text.normalize('NFKC').toLowerCase();
const catalogFilters = catalog && {
  query: catalog.querySelector('[data-catalog-query]'),
  stage: catalog.querySelector('[data-catalog-stage]'),
  unread: catalog.querySelector('[data-catalog-unread]'),
  status: catalog.querySelector('[data-catalog-status]'),
};

function updateCatalog() {
  if (!catalogFilters) return;
  const { query, stage, unread, status } = catalogFilters;
  const terms = normalize(query.value.trim()).split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const section of catalog.querySelectorAll('[data-stage]')) {
    let sectionCount = 0;
    for (const link of section.querySelectorAll('[data-lesson-link]')) {
      const content = normalize(link.textContent + ' ' + link.dataset.lessonLink);
      link.hidden = (stage.value !== '' && stage.value !== section.dataset.stage)
        || (unread.checked && progress.has(link.dataset.lessonLink))
        || !terms.every(term => content.includes(term));
      if (!link.hidden) sectionCount++;
    }
    section.hidden = sectionCount === 0;
    visible += sectionCount;
  }
  status.textContent = visible ? `显示 ${visible} 课` : '没有符合条件的课程，试试调整筛选。';
}

if (catalogFilters) {
  catalogFilters.query.addEventListener('input', updateCatalog);
  catalogFilters.stage.addEventListener('change', updateCatalog);
  catalogFilters.unread.addEventListener('change', updateCatalog);
}

function refreshResume() {
  if (!resume) return;
  const last = readStorage(lastKey, '');
  if (isLessonPath(last) && (!currentLessons || currentLessons.has(last))) {
    resume.href = `${base}/${last.replace(/\.md$/, '.html')}`;
    resume.firstChild.textContent = '继续上次阅读 ';
  } else {
    resume.setAttribute('href', resumeDefault.href);
    resume.firstChild.textContent = resumeDefault.label;
  }
}

function updateProgress() {
  for (const link of document.querySelectorAll('[data-lesson-link]')) {
    link.classList.toggle('is-complete', progress.has(link.dataset.lessonLink));
  }
  if (completion) {
    const complete = progress.has(lesson.dataset.lesson);
    completion.setAttribute('aria-pressed', String(complete));
    completion.textContent = complete ? '已完成 · 点击取消' : '标记为已学';
  }
  const overall = document.querySelector('[data-overall-progress]');
  if (overall) {
    const completed = currentLessons
      ? [...progress].filter(path => currentLessons.has(path)).length
      : progress.size;
    overall.textContent = completed ? `已学 ${completed} / ${document.body.dataset.courseSize} 课` : '';
  }
  if (stageProgress) {
    const total = stageProgress.querySelector('progress');
    const completed = stageProgress.querySelectorAll('[data-lesson-link].is-complete').length;
    total.value = completed;
    stageProgress.querySelector('[data-stage-label]').textContent = `已完成 ${completed} / ${total.max}`;
  }
  updateCatalog();
}

const completionMessage = completion?.closest('.completion').querySelector('p');
const completionHint = completionMessage?.textContent;
function updateCompletion(id, markComplete) {
  progress = readProgress(progress);
  if (markComplete) progress.add(id);
  else progress.delete(id);
  const saved = saveStorage(progressKey, [...progress]);
  if (saved) {
    completionMessage.textContent = completionHint;
    completionMessage.removeAttribute('role');
  } else {
    completionMessage.textContent = '当前浏览器无法保存进度，本次标记会在离开页面后清除。';
    completionMessage.setAttribute('role', 'status');
  }
  updateProgress();
}

completion?.addEventListener('click', async () => {
  if (completion.getAttribute('aria-disabled') === 'true') return;

  const id = lesson.dataset.lesson;
  const markComplete = !progress.has(id);
  if (!navigator.locks) {
    updateCompletion(id, markComplete);
    return;
  }

  completion.setAttribute('aria-disabled', 'true');
  let lockAcquired = false;
  try {
    await navigator.locks.request(progressKey, () => {
      lockAcquired = true;
      updateCompletion(id, markComplete);
    });
  } catch (error) {
    if (lockAcquired) throw error;
    updateCompletion(id, markComplete);
  } finally {
    completion.removeAttribute('aria-disabled');
  }
});

function refreshPage() {
  if (lesson) saveStorage(lastKey, lesson.dataset.lesson);
  refreshResume();
  updateProgress();
}
refreshPage();
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    progress = readProgress();
    refreshPage();
  }
});
window.addEventListener('storage', event => {
  if (event.key === progressKey || event.key === null) {
    progress = readProgress();
    updateProgress();
  }
  if (event.key === lastKey || event.key === null) refreshResume();
});

const dialog = document.getElementById('search-dialog');
const input = document.getElementById('search-input');
const results = document.getElementById('search-results');
const status = document.getElementById('search-status');
const retrySearch = document.getElementById('search-retry');
let index;
let request;
let opener;
let composing = false;

function search() {
  if (composing) return;
  results.replaceChildren();
  if (!index) return;
  const query = normalize(input.value).trim();
  if (!query) {
    status.textContent = '输入课名、案例或关键词。';
    return;
  }

  const words = query.split(/\s+/);
  const matches = index.map(({ entry, title, body, content }) => {
    const valid = words.every(word => title.includes(word) || body.includes(word) || content.includes(word));
    const score = valid
      ? 1 + (title.includes(query) ? 10 : 0) + (body.includes(query) ? 3 : 0) + words.filter(word => title.includes(word)).length
      : 0;
    return { entry, score };
  }).filter(match => match.score > 0).sort((a, b) => b.score - a.score);

  status.textContent = matches.length > 20
    ? `找到 ${matches.length} 条结果，显示前 20 项`
    : matches.length ? `找到 ${matches.length} 条结果` : '没有找到结果，试试其他关键词。';
  for (const { entry } of matches.slice(0, 20)) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    const title = document.createElement('strong');
    const summary = document.createElement('small');
    link.href = `${base}/${entry.path}`;
    title.textContent = entry.title;
    summary.textContent = entry.stage;
    link.append(title, summary);
    item.append(link);
    results.append(item);
  }
}

async function loadSearchIndex(url, options) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.ok) throw new Error('Search index unavailable');
    const entries = await response.json();
    if (!Array.isArray(entries) || entries.some(entry => !entry ||
        typeof entry.path !== 'string' || typeof entry.title !== 'string' ||
        typeof entry.content !== 'string')) {
      throw new Error('Invalid search index');
    }
    return entries.map(entry => ({
      entry,
      title: normalize(entry.title),
      body: normalize([entry.summary, entry.stage, entry.terms, entry.path].join(' ')),
      content: normalize(entry.content),
    }));
  } finally {
    clearTimeout(timeout);
  }
}

async function openSearch(element) {
  if (dialog.open) return;
  opener = element;
  dialog.showModal();
  input.focus();
  await prepareSearch();
}

async function prepareSearch() {
  if (index) {
    search();
    return;
  }

  if (retrySearch) retrySearch.hidden = true;
  status.textContent = '正在载入搜索索引…';
  try {
    const stableIndex = `${base}/assets/search-index.json`;
    const versionedIndex = dialog.dataset.index;
    const loadStable = () => loadSearchIndex(stableIndex, { cache: 'no-cache' });
    request ??= versionedIndex && versionedIndex !== stableIndex
      ? loadSearchIndex(versionedIndex).catch(loadStable)
      : loadStable();
    index = await request;
    search();
  } catch {
    request = undefined;
    status.textContent = '暂时无法加载搜索，仍可在课程目录手动查找。';
    if (retrySearch) retrySearch.hidden = false;
  }
}

for (const button of document.querySelectorAll('[data-open-search]')) {
  button.addEventListener('click', () => openSearch(button));
}
retrySearch?.addEventListener('click', () => {
  input.focus();
  void prepareSearch();
});
input.addEventListener('compositionstart', () => { composing = true; });
input.addEventListener('compositionend', () => {
  composing = false;
  search();
});
input.addEventListener('input', event => {
  if (!event.isComposing) search();
});
results.addEventListener('click', event => {
  if (event.target.closest('a') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    dialog.close();
  }
});
function isSearchNavigationKey(event) {
  return !event.isComposing && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

results.addEventListener('keydown', event => {
  if (!isSearchNavigationKey(event)) return;
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

  const link = event.target.closest('a');
  if (!link) return;
  const row = link.parentElement;
  const next = event.key === 'ArrowDown'
    ? row.nextElementSibling?.querySelector('a')
    : row.previousElementSibling?.querySelector('a') ?? input;
  if (next) {
    event.preventDefault();
    next.focus();
  }
});
input.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' && !composing && isSearchNavigationKey(event)) {
    const first = results.querySelector('a');
    if (first) {
      event.preventDefault();
      first.focus();
    }
  }
});
document.addEventListener('keydown', event => {
  const editing = event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]');
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.isComposing && !editing && !dialog.open) {
    event.preventDefault();
    openSearch(document.activeElement);
  }
});
dialog.addEventListener('close', () => {
  composing = false;
  opener?.focus();
});

const caseList = document.querySelector('[data-case-list]');
if (caseList) {
  const entries = Array.from(caseList.querySelectorAll('[data-topic]'));
  const filters = Array.from(document.querySelectorAll('[data-case-filters] [data-filter]'));
  const status = caseList.querySelector('[data-case-status]');
  function filterCases(topic) {
    for (const filter of filters) filter.setAttribute('aria-pressed', String(filter.dataset.filter === topic));
    const shown = entries.filter(entry => {
      entry.hidden = topic !== '' && entry.dataset.topic !== topic;
      return !entry.hidden;
    });
    status.textContent = `${shown.length} 个案例`;
    if (shown.length && !shown.some(entry => entry.open)) shown[0].open = true;
  }
  for (const filter of filters) filter.addEventListener('click', () => filterCases(filter.dataset.filter));
  function openLinkedCase() {
    const entry = entries.find(entry => `#${entry.id}` === location.hash);
    if (!entry) return;
    const wasHidden = entry.hidden;
    if (wasHidden) filterCases(entry.dataset.topic);
    entry.open = true;
    if (wasHidden) entry.scrollIntoView();
  }
  openLinkedCase();
  window.addEventListener('hashchange', openLinkedCase);
  for (const form of caseList.querySelectorAll('[data-case-quiz]')) {
    const feedback = form.querySelector('[data-case-feedback]');
    form.addEventListener('change', () => { feedback.hidden = true; });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const answer = form.querySelector('input:checked');
      if (!answer) return;
      const correct = answer.dataset.correct === 'true';
      feedback.textContent = `${correct ? '判断正确。' : '再核对一下。'}${answer.dataset.reason}`;
      feedback.dataset.result = correct ? 'correct' : 'retry';
      feedback.hidden = false;
    });
  }
}

const diagrams = document.querySelectorAll('[data-diagram]');
if (diagrams.length) {
  const script = document.createElement('script');
  script.src = `${base}/assets/mermaid.min.js`;
  script.addEventListener('load', () => {
    if (!window.mermaid) return;
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'neutral',
      flowchart: { htmlLabels: false },
    });
    for (const node of diagrams) {
      const fallback = node.textContent;
      window.mermaid.run({ nodes: [node] }).catch(() => {
        node.textContent = fallback;
        node.removeAttribute('data-processed');
      });
    }
  });
  document.head.append(script);
}
