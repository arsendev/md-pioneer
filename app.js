const features = [
  {
    file: 'fray',
    demo: { en: 'Fray Tool demo', 'zh-CN': '毛边工具演示', ja: 'ほつれツールのデモ', ko: '올 풀림 툴 데모' },
    en: ['Fray Tool', 'Add fraying to a pattern outline or internal line, and preserve the effect when exporting to USD.', 'Draw a short fray along a pattern outline, then drag one endpoint to see how much of the edge is affected.'],
    'zh-CN': ['毛边工具', '在板片外线或内部线上创建毛边，并在导出 USD 时保留毛边效果。', '您可以在板片外线上画一小段毛边，再拖动其中一个端点，看看毛边的范围如何变化。'],
    ja: ['ほつれツール', 'パターンの外周線や内部線にほつれを加えるほか、USDにエクスポートした際もその表現を保持します。', 'パターンの外周線に短いほつれを作り、端点を片方だけドラッグして、ほつれる範囲がどう変わるか確認してみましょう。'],
    ko: ['올 풀림 툴', '패턴 외곽선이나 내부선에 올 풀림을 표현하고, USD로 내보낼 때도 효과를 유지할 수 있습니다.', '패턴 외곽선에 짧게 올 풀림을 만든 다음, 한쪽 끝점을 드래그해 적용 범위가 어떻게 달라지는지 확인해 보세요.'],
  },
  {
    file: 'zipper-animation',
    demo: { en: 'Interactive Zip-Up', 'zh-CN': '模拟状态下开合拉链', ja: 'シミュレーション中のファスナー開閉', ko: '시뮬레이션 중 지퍼 여닫기' },
    en: ['Zipper Animation', 'Open and close a zipper during simulation, and keyframe the puller position to animate the movement.', 'Open an existing garment with a zipper. Enable Interactive Zip-Up, then open and close the zipper during simulation to see how the fabric responds.'],
    'zh-CN': ['拉链动画', '在模拟过程中实时开合拉链，并通过关键帧记录拉头位置，制作拉链开合动画。', '找一件您已有的带拉链服装，启用「模拟状态下开合拉链」，在模拟中拉开再拉上拉链，观察布料的变化。'],
    ja: ['ファスナーアニメーション', 'シミュレーション中にファスナーをリアルタイムで開閉し、プーラーの位置をキーフレームに記録してアニメーションにします。', 'ファスナーが付いた衣装を開き、「インタラクティブ ファスナー」を有効にします。シミュレーション中にファスナーを開閉して、生地の動きを確認してみましょう。'],
    ko: ['지퍼 애니메이션', '시뮬레이션 중에 지퍼를 실시간으로 여닫고 슬라이더 위치를 키프레임으로 기록할 수 있습니다.', '지퍼가 있는 기존 의상을 열고 ‘Interactive Zip-Up (Simulation)’을 켭니다. 시뮬레이션 중에 지퍼를 열었다 닫으면서 원단의 움직임을 확인해 보세요.'],
  },
  {
    file: 'metahuman-control-rig',
    demo: { en: 'MetaHuman Control Rig demo', 'zh-CN': 'MetaHuman控制绑定演示', ja: 'MetaHumanコントロールリグのデモ', ko: '메타휴먼 컨트롤 리그 데모' },
    en: ['MetaHuman Control Rig', 'Use the Control Rig to pose and animate MetaHuman avatars imported in DNA format.', 'Select and rotate one of your MetaHuman’s arm controls to see how the pose changes.'],
    'zh-CN': ['MetaHuman控制绑定', '通过控制绑定操控 DNA 格式的 MetaHuman 角色，应用姿势与动画。', '您可以选中 MetaHuman 的一个手臂控制器，转动它，看看手臂姿势如何变化。'],
    ja: ['MetaHumanコントロールリグ', 'DNA形式で読み込んだMetaHumanアバターに、コントロールリグでポーズやアニメーションを付けます。', 'MetaHumanの腕のコントローラーを一つ選んで回転させ、ポーズの変化を確認してみましょう。'],
    ko: ['메타휴먼 컨트롤 리그', 'DNA 파일로 불러온 메타휴먼 아바타를 컨트롤 리그로 조작해 포즈와 애니메이션을 적용할 수 있습니다.', '메타휴먼의 팔 컨트롤을 하나 선택해 회전시키고, 자세가 어떻게 달라지는지 확인해 보세요.'],
  },
  {
    file: 'knot-tying', manualStem: 'md-manual_knot-tying',
    demo: { en: 'Knot Tying demo', 'zh-CN': '打结演示', ja: '結び目ツールのデモ', ko: '매듭 묶기 데모' },
    en: ['Knot Tying', 'Tie fabric patterns into knots and save knot curves as reusable presets.', 'Place a knot preset on an avatar, pair a strip of fabric with the knot curve, then click Tie. While it runs, try pinching the fabric in the 3D Window to adjust the shape.'],
    'zh-CN': ['打结', '将板片打成绳结，并将绳结曲线保存为可复用的预设。', '您可以在虚拟模特上放置一个绳结预设，将布条与绳结曲线配对后单击「打结」。模拟过程中，试着在 3D 窗口里捏持面料，调整绳结形状。'],
    ja: ['結び目ツール', 'パターンを結んで結び目を作り、カーブを再利用できるプリセットとして保存します。', 'アバターに結び目のプリセットを配置し、細長いパターンと結び目のカーブをペアにして「結ぶ」をクリックします。実行中に3Dウィンドウで生地をつまみ、結び目の形を調整してみましょう。'],
    ko: ['매듭 묶기', '패턴을 묶어 매듭을 만들고, 매듭 커브를 프리셋으로 저장해 다시 사용할 수 있습니다.', '아바타에 매듭 프리셋을 배치하고, 띠 모양의 패턴을 매듭 커브와 짝지은 뒤 Tie를 클릭하세요. 실행 중에 3D 창에서 원단을 핀칭해 매듭 모양을 조정해 보세요.'],
  },
  {
    file: 'animation-graph',
    en: ['Animation Graph Editor', 'View keyframes as curves and adjust interpolation to make motion transitions smoother.', 'Open an existing animation. Switch a position keyframe between Linear and Cubic interpolation, then play it back to compare the transitions.'],
    'zh-CN': ['动画编辑器曲线视图', '在曲线视图中查看关键帧，微调动画曲线和插值，让动作过渡更平滑。', '打开一段您已有的动画，为一个位置关键帧分别试用线性和三次插值，播放对比过渡效果。'],
    ja: ['アニメーショングラフエディター', 'キーフレームをカーブで確認し、補間を調整して動きのつながりをなめらかにします。', '既存のアニメーションを開き、位置のキーフレームの補間をリニア（Linear）とキュービック（Cubic）で切り替え、再生して動きの違いを比べてみましょう。'],
    ko: ['애니메이션 그래프 에디터', '키프레임을 커브로 확인하고 보간 방식을 조정해 움직임을 더 자연스럽게 연결할 수 있습니다.', '기존 애니메이션에서 위치 키프레임 하나에 선형(Linear)과 3차(Cubic) 보간을 각각 적용하고, 재생해 움직임을 비교해 보세요.'],
    screenshot: { en: 'Animation Editor graph with keyframes and interpolation curves', 'zh-CN': '动画编辑器曲线视图中的关键帧与插值曲线', ja: 'キーフレームと補間カーブを表示したアニメーション編集のグラフ', ko: '키프레임과 보간 커브가 표시된 애니메이션 에디터' },
  },
  {
    file: 'python-editor',
    en: ['Python Editor 2.0', 'Edit, run, and manage Python scripts in Marvelous Designer. Group or pin scripts to find them quickly.', 'Pin a script you use often, then reopen it from the Pinned section at the top of the script list.'],
    'zh-CN': ['Python编辑器2.0', '在 Marvelous Designer 内编辑、运行和管理 Python 脚本，通过脚本分组和置顶快速找到常用脚本。', '将一个您常用的脚本置顶，再从脚本列表顶部的置顶区打开它。'],
    ja: ['Pythonエディター2.0', 'Marvelous Designer内でPythonスクリプトを編集・実行・管理します。グループ分けやピン留め機能によって、よく使うスクリプトを見つけやすくなります。', 'よく使うスクリプトをピン留めし、一覧の上部にあるピン留め済み（Pinned）の欄から開き直してみましょう。'],
    ko: ['파이썬 에디터 2.0', 'Marvelous Designer에서 파이썬 스크립트를 편집하고 실행할 수 있습니다. 그룹이나 상단 고정으로 자주 쓰는 스크립트를 편리하게 관리하세요.', '자주 쓰는 스크립트 하나를 상단에 고정한 뒤, 스크립트 목록 위쪽의 고정(Pinned) 영역에서 다시 열어 보세요.'],
    screenshot: { en: 'Python Editor script list showing the Pinned section and script menu', 'zh-CN': 'Python 编辑器的脚本列表、置顶区和脚本菜单', ja: 'Pythonエディターのスクリプト一覧。ピン留め欄とスクリプトメニューを表示', ko: '파이썬 에디터의 상단 고정 영역과 스크립트 메뉴' },
  },
];

const en = {
  documentTitle: 'Marvelous Designer 2026.2 Pioneer Resource Hub',
  skip: 'Skip to content', language: 'Page language', sections: 'Page sections',
  edition: '2026.2 EARLY ACCESS', title: 'Pioneer Resource Hub',
  intro: 'Feature demos, manuals, and feedback resources for the Marvelous Designer Pioneer Program.',
  heroAction: 'Explore key features', start: 'Getting started', features: 'Key features', feedback: 'Share feedback',
  startBody: 'Pick a feature that fits your workflow and try it in a project you know. Watch the demo where available, or use the manual for step-by-step instructions.',
  accessTitle: 'Early Access build', accessBody: 'Use the personal download link shared with you by the Pioneer team. Please keep that link for your own use.',
  feedbackBody: "Tell us what you tried, what worked, and where you got stuck. Feedback from real projects is valuable even when you don't find a bug.",
  discord: 'Use the channels in the private 2026.2 Pioneer category.',
  discordStart: 'Read announcements and find the Early Access guide and resources.',
  discordLounge: 'Ask a quick question or show us what you’re testing.',
  discordReports: 'Start a new post and choose Bug Report or Workflow Feedback.',
  workflowTitle: 'Workflow feedback template', bugTitle: 'Bug report template',
  workflow: 'Feature or workflow area:\nWhat worked well:\nWhat felt confusing or unexpected:\nSuggested improvement:\nReal workflow context:\nScreenshot or video (optional):',
  bug: 'What went wrong:\n\nSteps to reproduce:\n1.\n2.\n3.\n\nDid it happen in the previous version? Yes / No / Not sure\nMarvelous Designer version / build:\nOS / device:\nScreenshots, video, or sample file (if available):',
  rewardTitle: 'Participant reward', rewardBody: 'Try at least one key feature and submit at least one piece of feedback based on your experience to receive a one-month Marvelous Designer license.',
  footer: 'Marvelous Designer 2026.2 Pioneer Program', back: 'Back to top',
  copy: 'Copy template', copied: 'Copied', copyFailed: 'Please copy the selected text manually.',
  manual: 'Read manual', demo: 'Watch demo', tryTitle: 'Try this', close: 'Close', videoFile: 'Open video in a new tab',
};

const zh = {
  documentTitle: 'Marvelous Designer 2026.2 先锋计划｜资源中心',
  skip: '跳转到正文', language: '页面语言', sections: '页面导航',
  edition: '2026.2 抢先体验', title: '先锋计划资源中心',
  intro: 'Marvelous Designer 2026.2 功能演示、操作手册和反馈指引。',
  heroAction: '查看重点功能', start: '开始体验', features: '重点功能', feedback: '提交反馈',
  startBody: '请选择一项与您日常工作相关的功能，在自己的项目中试用。您可以先观看演示，再查阅英文手册了解具体操作。',
  accessTitle: '抢先体验版本', accessBody: '请使用先锋计划团队单独发给您的下载链接。该链接仅供您本人使用，请勿转发。',
  feedbackBody: '欢迎告诉我们您试用了哪项功能、在哪个场景下使用，以及哪些地方好用、哪些步骤不顺手。不一定要发现 Bug，实际使用感受同样有帮助。',
  workflowTitle: '使用反馈模板', bugTitle: '问题报告模板',
  workflow: '您试用的功能或工作流程：\n哪些地方好用：\n哪些地方不清楚或与预期不符：\n改进建议：\n实际使用场景：\n截图或录屏（选填）：',
  bug: '出现了什么问题：\n\n复现步骤：\n1.\n2.\n3.\n\n上一个版本是否也出现过：是 / 否 / 不确定\nMarvelous Designer 版本号：\n操作系统 / 设备：\n截图、录屏或示例文件（如有）：',
  rewardTitle: '参与奖励', rewardBody: '体验至少一项重点功能，并提交至少一条基于实际使用的反馈，即可获得一个月的 Marvelous Designer 许可证。',
  footer: 'Marvelous Designer 2026.2 先锋计划', back: '返回顶部',
  copy: '复制模板', copied: '已复制', copyFailed: '请手动复制已选中的内容。',
  manual: '查看英文手册', demo: '观看演示', tryTitle: '建议试一下', close: '关闭', videoFile: '在新标签页打开视频',
  manualLocalized: '查看简中手册',
};

const ja = {
  documentTitle: 'Marvelous Designer 2026.2 パイオニアプログラム｜リソースハブ',
  skip: '本文へ移動', language: '表示言語', sections: 'ページ内ナビゲーション',
  edition: '2026.2 早期アクセス', title: 'パイオニア リソースハブ',
  intro: '本ページでは「Marvelous Designer 2026.2 パイオニアプログラム」参加者向けの機能デモ動画・マニュアル・フィードバックのためのリソースをまとめています。',
  heroAction: '主な新機能を見る', start: 'はじめに', features: '主な新機能', feedback: 'フィードバックを送る',
  startBody: '普段行われている作業に合った機能を一つ選び、使い慣れたプロジェクトでぜひお試しください。機能のデモは動画で確認できるほか、詳しい使用方法は日本語・英語のマニュアルでご覧いただけます。',
  accessTitle: '早期アクセス版', accessBody: 'パイオニアプログラム運営チームから個別にお送りしたダウンロードリンクをご利用ください。リンクは参加者本人専用のため、他の方への共有はご遠慮ください。',
  feedbackBody: 'どの機能をどのように使ったか、便利だった点や作業中に迷った点をお聞かせください。直接的な不具合が見つからない場合も、実際に使ってみたご感想やご意見をぜひお聞かせいただければ幸いです。',
  discord: 'Discordの2026.2 パイオニアプログラム専用カテゴリーをご利用ください。',
  discordStart: '最新のお知らせや早期アクセスのご案内、関連資料をご確認いただけます。',
  discordLounge: 'ちょっとした質問や、試している内容の共有にご利用ください。',
  discordReports: '不具合は「Bug Report」、使用感のフィードバックは「Workflow Feedback」のタグを選んで、新しい投稿を作成してください。',
  workflowTitle: '使用感・ワークフローに関するフィードバック用テンプレート', bugTitle: '不具合報告用テンプレート',
  workflow: '試した機能や作業内容：\n便利だった点：\nわかりにくかった点・予想と違った点：\n機能改善のための提案：\n機能を使用された場面・状況：\nスクリーンショットや録画（任意）：',
  bug: '発生した問題：\n\n再現手順：\n1.\n2.\n3.\n\n以前のバージョンでも発生しましたか？ はい／いいえ／わからない\nMarvelous Designerのバージョン／ビルド：\nOS／使用デバイス：\nスクリーンショット、録画、サンプルファイル（お持ちの場合）：',
  rewardTitle: 'プログラム参加特典', rewardBody: '主な新機能をおひとつ以上お試しいただいたうえで、使用感についてフィードバックを一件以上お送りいただいた方に、御礼としてMarvelous Designer 1か月分のライセンスを進呈いたします。',
  footer: 'Marvelous Designer 2026.2 パイオニアプログラム', back: 'ページの先頭へ',
  copy: 'テンプレートをコピー', copied: 'コピーしました', copyFailed: '選択されたテキストを手動でコピーしてください。',
  manual: '英語マニュアルを見る', demo: 'デモを見る', tryTitle: '試してみる', close: '閉じる', videoFile: '新しいタブで動画を開く',
  manualLocalized: '日本語のマニュアルを見る',
};

const ko = {
  documentTitle: 'Marvelous Designer 2026.2 파이오니어 프로그램 | 리소스 허브',
  skip: '본문으로 건너뛰기', language: '페이지 언어', sections: '페이지 내 메뉴',
  edition: '2026.2 얼리 액세스', title: '파이오니어 리소스 허브',
  intro: 'Marvelous Designer 2026.2의 기능 데모와 매뉴얼, 피드백 제출 방법을 한곳에서 확인하세요.',
  heroAction: '주요 기능 보기', start: '시작하기', features: '주요 기능', feedback: '피드백 남기기',
  startBody: '평소 작업에 맞는 기능을 골라 익숙한 프로젝트에서 사용해 보세요. 데모 영상이 있는 기능은 영상으로 먼저 확인하고, 자세한 사용 방법은 영문 매뉴얼을 참고해 주세요.',
  accessTitle: '얼리 액세스 버전', accessBody: '파이오니어 프로그램 팀이 개별적으로 보내 드린 다운로드 링크를 사용해 주세요. 링크는 본인만 사용할 수 있으니 다른 사람에게 공유하지 말아 주세요.',
  feedbackBody: '어떤 작업에서 기능을 사용했는지, 편했던 점과 막혔던 부분은 무엇인지 알려 주세요. 버그를 발견하지 않았더라도 실제 작업에서 느낀 점을 공유해 주시면 도움이 됩니다.',
  discord: 'Discord의 2026.2 파이오니어 프로그램 비공개 카테고리를 이용해 주세요.',
  discordStart: '공지사항과 얼리 액세스 안내, 관련 자료를 확인할 수 있습니다.',
  discordLounge: '간단한 질문을 하거나 테스트 중인 내용을 자유롭게 공유해 주세요.',
  discordReports: '버그는 ‘Bug Report’, 사용 경험은 ‘Workflow Feedback’ 태그를 선택해 새 글로 올려 주세요.',
  workflowTitle: '작업 흐름 피드백 양식', bugTitle: '버그 신고 양식',
  workflow: '사용한 기능 또는 작업 과정:\n편했던 점:\n이해하기 어렵거나 예상과 달랐던 점:\n개선 제안:\n실제 사용 상황:\n스크린샷 또는 화면 녹화(선택):',
  bug: '발생한 문제:\n\n재현 단계:\n1.\n2.\n3.\n\n이전 버전에서도 발생했나요? 예 / 아니요 / 잘 모르겠어요\nMarvelous Designer 버전 / 빌드:\n운영체제 / 기기:\n스크린샷, 화면 녹화 또는 샘플 파일(있는 경우):',
  rewardTitle: '참여 혜택', rewardBody: '주요 기능을 한 가지 이상 사용해 보고, 실제 사용 경험을 바탕으로 피드백을 한 건 이상 남겨 주시면 Marvelous Designer 1개월 라이선스를 드립니다.',
  footer: 'Marvelous Designer 2026.2 파이오니어 프로그램', back: '맨 위로',
  copy: '양식 복사', copied: '복사되었습니다', copyFailed: '선택된 텍스트를 직접 복사해 주세요.',
  manual: '영문 매뉴얼 보기', demo: '데모 보기', tryTitle: '이렇게 테스트해 보세요', close: '닫기', videoFile: '새 탭에서 동영상 열기',
  manualLocalized: '한국어 매뉴얼 보기',
};

const locales = new Map([['en', en], ['zh-CN', zh], ['ja', ja], ['ko', ko]]);
const dialog = document.querySelector('#demo-dialog');
const video = document.querySelector('#demo-video');
const grid = document.querySelector('#feature-grid');
let language = 'en';
let copy = en;
let lastTrigger;

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function featureImage(src, alt = '') {
  const image = element('img', 'feature-image');
  image.src = src;
  image.alt = alt;
  image.loading = 'lazy';
  image.decoding = 'async';
  return image;
}

function openDemo(feature, trigger) {
  const file = `media/${feature.file}.mp4`;
  if (typeof dialog.showModal !== 'function') {
    window.location.assign(file);
    return;
  }
  lastTrigger = trigger;
  document.querySelector('#demo-title').textContent = feature.demo[language];
  document.querySelector('#demo-file').href = file;
  video.poster = `media/${feature.file}.jpg`;
  video.src = file;
  dialog.showModal();
  video.play().catch(() => {});
}

dialog.addEventListener('close', () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
  lastTrigger?.focus();
});

function manualLink(feature, locale, text, featureName, secondary = false) {
  const link = element('a', secondary ? 'manual-link manual-link-secondary' : 'manual-link', text);
  const suffix = locale === 'en' ? '' : `-${locale}`;
  const stem = feature.manualStem ?? `md-manual_${feature.file}_v0.2`;
  link.href = `manuals/${stem}${suffix}.html`;
  link.hreflang = locale;
  link.target = '_blank';
  link.rel = 'noopener';
  link.setAttribute('aria-label', `${text}: ${featureName}`);
  return link;
}

function renderFeatures() {
  const fragment = document.createDocumentFragment();
  features.forEach((feature) => {
    const localized = language !== 'en';
    const [name, description, trial] = feature[language];
    const card = element('article', `feature${feature.demo ? ' feature-demo' : ' feature-manual'}`);
    card.id = feature.file;
    const heading = element('h3', '', name);
    heading.id = `${feature.file}-title`;
    card.setAttribute('aria-labelledby', heading.id);
    const body = element('div', 'feature-body');
    body.append(heading);
    if (localized) {
      const subtitle = element('p', 'feature-subtitle', feature.en[0]);
      subtitle.lang = 'en';
      body.append(subtitle);
    }
    body.append(element('p', 'feature-description', description));
    const suggestion = element('div', 'feature-try');
    suggestion.append(
      element('strong', '', copy.tryTitle),
      element('p', '', trial),
    );
    body.append(suggestion);
    const links = element('div', 'manual-links');
    if (localized) links.append(manualLink(feature, language, copy.manualLocalized, name));
    links.append(manualLink(feature, 'en', copy.manual, name, localized));
    body.append(links);
    if (feature.demo) {
      const demo = element('button', 'feature-media demo-trigger');
      demo.type = 'button';
      demo.setAttribute('aria-haspopup', 'dialog');
      demo.setAttribute('aria-label', `${copy.demo}: ${feature.demo[language]}`);
      const pill = element('span', 'demo-pill', copy.demo);
      demo.append(featureImage(`media/${feature.file}.jpg`), pill);
      demo.addEventListener('click', () => openDemo(feature, demo));
      card.append(demo);
    } else if (feature.screenshot) {
      const still = element('div', 'feature-media feature-still');
      still.append(featureImage(`media/${feature.file}.png`, feature.screenshot[language]));
      card.append(still);
    }
    card.append(body);
    fragment.append(card);
  });
  grid.replaceChildren(fragment);
}

function displayLanguage(value) {
  language = locales.has(value) ? value : 'en';
  copy = locales.get(language);
  document.documentElement.lang = language;
  document.title = copy.documentTitle;
  document.querySelector('#discord-feedback').hidden = language === 'zh-CN';
  document.querySelector('#wechat-feedback').hidden = language !== 'zh-CN';
  document.querySelectorAll('[data-copy]').forEach((node) => { node.textContent = copy[node.dataset.copy] ?? ''; });
  document.querySelectorAll('[data-aria]').forEach((node) => node.setAttribute('aria-label', copy[node.dataset.aria]));
  document.querySelectorAll('[data-lang]').forEach((link) => {
    if (link.dataset.lang === language) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  document.querySelector('#workflow-template').textContent = copy.workflow;
  document.querySelector('#bug-template').textContent = copy.bug;
  document.querySelector('#copy-status').textContent = '';
  renderFeatures();
}

function languageFromUrl() {
  return new URLSearchParams(window.location.search).get('lang');
}

document.querySelectorAll('[data-lang]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const selected = link.dataset.lang;
    if (selected === language) return;
    const search = new URLSearchParams(window.location.search);
    search.set('lang', selected);
    history.pushState(null, '', `?${search}${window.location.hash}`);
    displayLanguage(selected);
  });
});
window.addEventListener('popstate', () => displayLanguage(languageFromUrl()));

document.querySelectorAll('[data-template]').forEach((button) => {
  button.addEventListener('click', async () => {
    const template = document.getElementById(button.dataset.template);
    const status = document.querySelector('#copy-status');
    let copied = false;
    try {
      await navigator.clipboard.writeText(template.textContent);
      copied = true;
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(template);
      selection.removeAllRanges();
      selection.addRange(range);
      try { copied = document.execCommand('copy'); } catch { /* Manual selection remains available. */ }
      if (copied) selection.removeAllRanges();
    }
    button.textContent = copied ? copy.copied : copy.copyFailed;
    status.textContent = button.textContent;
    window.setTimeout(() => { button.textContent = copy.copy; }, 2400);
  });
});

displayLanguage(languageFromUrl());
