// Rolling Days · MY WORLD
window.renderRollingDays = function(detail, project) {
  document.title = project.title + ' — MY Portfolio';
  detail.classList.add('rolling-detail');
  detail.innerHTML = `<a class="work-back" href="work.html?year=2026&amp;type=digital">←︎ 返回数字与新媒体</a>
<div class="detail-heading">
  <div><p class="eyebrow">DIGITAL &amp; NEW MEDIA / ${window.formatProjectDate(project)}</p>
    <h1>${project.title}</h1>
  </div>
  <a class="rd-visit" href="https://lavarose04.github.io/rolling-days/" target="_blank" rel="noopener noreferrer">在线试玩 <span>PLAY ↗</span></a>
</div>
<div class="rd-story">
<section class="rd-opening" aria-labelledby="rd-introduction">
  <div class="rd-intro-copy"><span class="rd-kicker">Rolling Days</span>
    <h2 id="rd-introduction">一小块可以虚度的草地</h2>
    <p><span class="L-zh"><span class="rd-name">在清华，课表排得很满。</span>好不容易空出一个下午，又忍不住想，这几个小时还能拿来做点什么。</span></p><p><span class="L-zh">情人坡是个例外。有人<span class="rd-name">坐在树下聊天</span>，有人<span class="rd-name">躺着看天</span>，还有人把胳膊一抱，顺着坡就滚了下去。</span></p><p><span class="L-zh">我把这片草坡做成了一款 3D 网页游戏。哪怕只是在这里躺上五分钟，也能暂时放下那句总在催自己的「我是不是还该做点什么」。这是我想留在校园里的一座小小乌托邦。</span></p>
  </div>
  <div class="review-media rd-cinema">
    <div class="rd-switch" role="group" aria-label="影片 · Films">
      <button type="button" class="rd-link" aria-pressed="true" aria-controls="rd-intro"><span class="L-zh">开场短片</span></button>
      <button type="button" class="rd-link" aria-pressed="false" aria-controls="rd-demo"><span class="L-zh">实机演示</span></button>
    </div>
    <figure class="review-video" id="rd-intro">
      <video controls muted playsinline preload="metadata" width="960" height="540" src="assets/rolling-days/intro.mp4" poster="assets/rolling-days/intro.webp" aria-label="开场短片 · Opening film"></video>
    </figure>
    <figure class="review-video" id="rd-demo">
      <video controls muted playsinline preload="none" width="1280" height="720" src="assets/rolling-days/roll.mp4" poster="assets/rolling-days/poster.webp" aria-label="实机演示 · Gameplay"></video>
      <figcaption class="t-body"><span class="L-zh">选个方向，按住空格，顺着草坡滚下去。</span></figcaption>
    </figure>
  </div>

</section>
<section class="rd-chapter" id="memories" aria-labelledby="rd-memories">
  <div class="rd-heading">
    <div><span class="rd-kicker">Memories of Lovers’ Slope</span><h2 id="rd-memories">今天什么也没做</h2></div>
    <div><p><span class="L-zh">第一次打滚，你会得到一枚叫「来都来了」的徽章。滚到坡底，保温杯可能比你先到。等你沿路折回去找，刚才擦肩而过的小朋友，正拿着你的东西等你。</span></p><p><span class="L-zh">我最喜欢的却是另一枚徽章。想拿到它，只要在草坡上待满五分钟，一次也不滚。</span></p><p><span class="L-zh">它叫「今天什么也没做」。</span></p></div>
  </div>
  <div class="review-media rd-album">
    <div class="rd-achievements" id="rd-album">
      <div class="rd-photo">
        <div class="rd-stage">
          <div class="fr case-photo"><img id="rd-frame" width="1728" height="972" src="assets/rolling-days/rest.jpg" data-zoom="chapter-2" alt="穿着学士袍躺在树影里" loading="lazy"></div>
          <div class="rd-cards" hidden><button type="button" class="rd-card" aria-pressed="false">
        <span class="rd-flip"><img src="assets/rolling-days/01.webp" width="298" height="146" alt="李铭玥" loading="lazy"><img src="assets/rolling-days/01-cat.webp" width="298" height="146" alt="狸花猫 / Tabby" loading="lazy"></span>
        <span class="t-cap"><span class="rd-front"><span class="L-zh ">翻到背面</span></span><span class="rd-back"><span class="L-zh ">狸花猫 · 翻回正面</span></span> ↻</span>
      </button></div>
        </div>
        <div class="rd-shortcuts">
          <button class="rd-link" type="button" data-badge="22"><span class="L-zh">我的校园卡</span> ↗</button>
          <button class="rd-link" type="button" data-badge="12"><span class="L-zh">毕业纪念照</span> ↗</button>
        </div>
      </div>
      <div class="rd-catalog"><p class="rd-guide"><span class="L-zh">点一枚徽章，翻看坡上的回忆</span></p><div class="rd-icons" role="group" aria-label="情人坡回忆录，24 枚徽章">
      <button type="button" aria-pressed="false" aria-controls="badge-0" data-memory="first-roll.webp" style="--ink:#c1e981">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 10V6H3V8H5V3H7V6H9V4H11V8H9V10Z"/><path fill="#fff3c8" d="M5 1h2v2H5z"/></svg>
        <span class="rd-hidden"><span class="L-zh">来都来了</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-1" data-memory="bottom.webp" style="--ink:#ffc469">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M0 3H4V5H6V7H8V9H12V11H0Z"/><path fill="#fff3c8" d="M6 1h3v3H6z"/></svg>
        <span class="rd-hidden"><span class="L-zh">一滚到底</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-2" data-memory="roll-ten.webp" style="--ink:#ffa788">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 2H5V3H7V2H11V10H7V11H5V10H1Z"/><path fill="#fff3c8" d="M5 4h2v5H5zM2 4h2v1H2zM8 4h2v1H8z"/></svg>
        <span class="rd-hidden"><span class="L-zh">滚学导论</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-3" data-memory="roll-hundred.webp" style="--ink:#c4b1ff">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M0 3H3V2H9V3H12V5H9V6H3V5H0ZM3 7H9V10H3Z"/><path fill="#fff3c8" d="M10 5h1v4h-1z"/></svg>
        <span class="rd-hidden"><span class="L-zh">滚学博士</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-4" data-memory="sports.webp" style="--ink:#91dbef">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M0 4H2V2H10V4H12V8H9V11H3V8H0Z"/><path fill="#fff3c8" d="M4 2h4v2H4zM5 4h2v6H5z"/></svg>
        <span class="rd-hidden"><span class="L-zh">体育课算学分吗</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-5" data-memory="fly.webp" style="--ink:#ffdb83">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 3H3V1H9V3H11V6H1Z"/><path fill="#fff3c8" d="M3 6h1v2H3zM8 6h1v2H8zM4 8h4v3H4z"/></svg>
        <span class="rd-hidden"><span class="L-zh">天降大学生</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-6" data-memory="guard.webp" style="--ink:#c1e981">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M3 1H8V3H5V7H7V9H11V10H9V11H3V9H1V4H3Z"/><path fill="#fff3c8" d="M8 4h3v2H8zM9 3h1v4H9z"/></svg>
        <span class="rd-hidden"><span class="L-zh">这里不让睡觉</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-7" data-memory="stopped.webp" style="--ink:#ffc469">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 2H10V4H11V7H9V8H2V6H1ZM3 9H11V10H3Z"/><path fill="#fff3c8" d="M5 4h3v2H5z"/></svg>
        <span class="rd-hidden"><span class="L-zh">差不多得了</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-8" data-memory="familiar.webp" style="--ink:#ffa788">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 2H4V1H8V2H11V7H10V9H8V10H7V11H5V10H4V9H2V7H1Z"/><path fill="#fff3c8" d="M5 3h2v5H5zM3 5h6v1H3z"/></svg>
        <span class="rd-hidden"><span class="L-zh">老熟人</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-9" data-memory="radio.jpg" style="--ink:#c4b1ff">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 4H4V3H6V2H8V9H6V8H4V11H2V7H1Z"/><path fill="#fff3c8" d="M10 3h1v5h-1zM9 1h1v1H9zM9 9h1v1H9z"/></svg>
        <span class="rd-hidden"><span class="L-zh">无体育，不清华</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-10" data-memory="broadcast-roll.webp" style="--ink:#91dbef">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M3 1H9V3H11V9H9V11H3V9H1V3H3Z"/><path fill="#fff3c8" d="M5 2h2v4h2v2H5z"/></svg>
        <span class="rd-hidden"><span class="L-zh">五点了，去运动！</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-11" data-memory="rainroll.webp" style="--ink:#ffdb83">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 4H3V2H8V3H10V4H11V7H1Z"/><path fill="#fff3c8" d="M2 8h1v2H2zM5 9h1v2H5zM8 8h1v2H8z"/></svg>
        <span class="rd-hidden"><span class="L-zh">淋雨一直滚</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-12" data-memory="souvenir.webp" style="--ink:#c1e981">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M0 3H4V1H8V3H12V10H0Z"/><path fill="#fff3c8" d="M4 5h4v3H4zM9 4h2v1H9z"/></svg>
        <span class="rd-hidden"><span class="L-zh">毕业快乐</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-13" data-memory="wallet.webp" style="--ink:#ffc469">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 3H3V1H8V3H10V6H9V7H7V8H5V6H7V4H4V5H1Z"/><path fill="#fff3c8" d="M5 9h2v2H5z"/></svg>
        <span class="rd-hidden"><span class="L-zh">谁的东西？</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-14" data-memory="hand-in.webp" style="--ink:#ffa788">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 3H5V5H7V3H11V7H9V9H7V11H5V9H3V7H1Z"/><path fill="#fff3c8" d="M2 4h2v1H2z"/></svg>
        <span class="rd-hidden"><span class="L-zh">拾金不昧</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-15" data-memory="ledger-ten.webp" style="--ink:#c4b1ff">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M0 4H2V2H10V4H12V6H0ZM1 6H3V9H9V6H11V11H1Z"/><path fill="#fff3c8" d="M3 3h2v3H3zM7 3h2v3H7z"/></svg>
        <span class="rd-hidden"><span class="L-zh">失物招领处编外人员</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-16" data-memory="claim.webp" style="--ink:#91dbef">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 4H3V2H5V1H7V2H9V4H11V11H1Z"/><path fill="#fff3c8" d="M4 6h4v5H4z"/></svg>
        <span class="rd-hidden"><span class="L-zh">原来是我的</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-17" data-memory="empty.webp" style="--ink:#ffdb83">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 2H10V4H3V5H11V10H1Z"/><path fill="#fff3c8" d="M7 6h4v2H7z"/></svg>
        <span class="rd-hidden"><span class="L-zh">一无所有</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-18" data-memory="all-back.webp" style="--ink:#c1e981">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M3 1H9V3H11V9H9V11H3V9H1V3H3Z"/><path fill="#fff3c8" d="M2 5h2v2H2zM4 7h2v2H4zM6 5h2v2H6zM8 3h2v2H8z"/></svg>
        <span class="rd-hidden"><span class="L-zh">完璧归赵</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-19" data-memory="my-id.webp" style="--ink:#ffc469">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M0 2H12V10H0Z"/><path fill="#fff3c8" d="M2 4h3v2H2zM1 7h5v1H1zM7 4h4v1H7zM7 6h3v1H7z"/></svg>
        <span class="rd-hidden"><span class="L-zh">挂失之前</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-20" data-memory="together.webp" style="--ink:#ffa788">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 1H5V5H1ZM7 1H11V5H7ZM1 7H5V11H1Z"/><path fill="#fff3c8" d="M7 7h4v4H7z"/></svg>
        <span class="rd-hidden"><span class="L-zh">法不责众</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-21" data-memory="child.webp" style="--ink:#c4b1ff">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 1H11V8H6V10H4V11H3V8H1Z"/><path fill="#fff3c8" d="M3 4h1v1H3zM5 4h1v1H5zM7 4h1v1H7z"/></svg>
        <span class="rd-hidden"><span class="L-zh">童言无忌</span></span>
      </button>
      <button type="button" aria-pressed="false" aria-controls="badge-22" data-memory="creator" style="--ink:#91dbef">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 1H3V3H9V1H11V9H9V11H3V9H1Z"/><path fill="#fff3c8" d="M3 5h1v2H3zM8 5h1v2H8zM5 8h2v1H5z"/></svg>
        <span class="rd-hidden"><span class="L-zh">幕后玩家</span></span>
      </button>
      <button type="button" aria-pressed="true" aria-controls="badge-23" data-memory="rest.jpg" style="--ink:#ffdb83">
        <svg aria-hidden="true" viewBox="0 0 12 12"><path fill="currentColor" d="M1 6H3V4H5V2H9V4H10V6H12V9H1Z"/><path fill="#fff3c8" d="M4 5h2v1H4zM6 3h2v1H6z"/></svg>
        <span class="rd-hidden"><span class="L-zh">今天什么也没做</span></span>
      </button></div><div class="rd-help t-body" aria-live="polite"><div id="badge-0" hidden><strong><span class="L-zh">来都来了</span></strong><p><span class="L-zh">第一次在草坡上打滚。</span></p></div>
<div id="badge-1" hidden><strong><span class="L-zh">一滚到底</span></strong><p><span class="L-zh">从坡顶一口气滚到坡底。</span></p></div>
<div id="badge-2" hidden><strong><span class="L-zh">滚学导论</span></strong><p><span class="L-zh">累计打滚 10 次。</span></p></div>
<div id="badge-3" hidden><strong><span class="L-zh">滚学博士</span></strong><p><span class="L-zh">累计打滚 100 次。</span></p></div>
<div id="badge-4" hidden><strong><span class="L-zh">体育课算学分吗</span></strong><p><span class="L-zh">穿着运动服滚到坡底。</span></p></div>
<div id="badge-5" hidden><strong><span class="L-zh">天降大学生</span></strong><p><span class="L-zh">回到坡顶，双脚落地。</span></p></div>
<div id="badge-6" hidden><strong><span class="L-zh">这里不让睡觉</span></strong><p><span class="L-zh">在草地上睡到保安来叫醒你。</span></p></div>
<div id="badge-7" hidden><strong><span class="L-zh">差不多得了</span></strong><p><span class="L-zh">打滚时被保安拦下。</span></p></div>
<div id="badge-8" hidden><strong><span class="L-zh">老熟人</span></strong><p><span class="L-zh">累计被保安制止 5 次。</span></p></div>
<div id="badge-9" hidden><strong><span class="L-zh">无体育，不清华</span></strong><p><span class="L-zh">打开声音，听完一次锻炼广播。</span></p></div>
<div id="badge-10" hidden><strong><span class="L-zh">五点了，去运动！</span></strong><p><span class="L-zh">锻炼广播响起时正在打滚。</span></p></div>
<div id="badge-11" hidden><strong><span class="L-zh">淋雨一直滚</span></strong><p><span class="L-zh">在雨中滚到坡底。</span></p></div>
<div id="badge-12" hidden><strong><span class="L-zh">毕业快乐</span></strong><p><span class="L-zh">和石廊边的同学拍一张毕业照。</span></p></div>
<div id="badge-13" hidden><strong><span class="L-zh">谁的东西？</span></strong><p><span class="L-zh">第一次捡到别人的失物。</span></p></div>
<div id="badge-14" hidden><strong><span class="L-zh">拾金不昧</span></strong><p><span class="L-zh">第一次把失物送去招领亭。</span></p></div>
<div id="badge-15" hidden><strong><span class="L-zh">失物招领处编外人员</span></strong><p><span class="L-zh">累计送交 10 件失物。</span></p></div>
<div id="badge-16" hidden><strong><span class="L-zh">原来是我的</span></strong><p><span class="L-zh">在招领亭领回自己的东西。</span></p></div>
<div id="badge-17" hidden><strong><span class="L-zh">一无所有</span></strong><p><span class="L-zh">同时丢掉杯子、校园卡、一件贵重物品和戴着的学士帽。运动服无需丢帽子。</span></p></div>
<div id="badge-18" hidden><strong><span class="L-zh">完璧归赵</span></strong><p><span class="L-zh">把掉在坡上的随身物品全部找回来。</span></p></div>
<div id="badge-19" hidden><strong><span class="L-zh">挂失之前</span></strong><p><span class="L-zh">找回自己的校园卡。</span></p></div>
<div id="badge-20" hidden><strong><span class="L-zh">法不责众</span></strong><p><span class="L-zh">邀请坡顶穿粉衣的同学，和另外两位同学一起滚。</span></p></div>
<div id="badge-21" hidden><strong><span class="L-zh">童言无忌</span></strong><p><span class="L-zh">听小朋友说「长大了我也要上清华」。</span></p></div>
<div id="badge-22" hidden><strong><span class="L-zh">幕后玩家</span></strong><p><span class="L-zh">找到三张美术学院主创校园卡。</span></p></div>
<div id="badge-23"><strong><span class="L-zh">今天什么也没做</span></strong><p><span class="L-zh">在草坡上连续五分钟不打滚。</span></p></div>
</div></div>
    </div>
    </div>
</section>
<section class="rd-chapter" id="campus" aria-labelledby="rd-campus">
  <span class="rd-kicker">Campus memories</span>
  <h2 id="rd-campus">留在坡上的声音和名字</h2>
  <div class="review-media rd-pair">
    <article class="rv">
      <div class="fr case-photo"><img src="assets/rolling-days/radio.jpg" width="1152" height="720" data-zoom="chapter-3" alt="草坡左下角亮起 17:00 校园广播" loading="lazy"></div>
      <h3 class="t-lead"><span class="L-zh">17:00　校园广播</span></h3>
      <div class="t-body"><p><span class="L-zh">下午五点，校园里响起了熟悉的锻炼广播。有人去跑步了，我还<span class="rd-name">躺在坡上。</span>要是这时候下起雨，喇叭里的声音就会变得闷闷的，像隔着一层水。</span></p></div>
      <audio aria-label="校园广播" controls id="rd-audio" preload="metadata" src="assets/rolling-days/school-bell.wav"></audio>
      <button type="button" class="rd-link rd-listen" aria-controls="rd-audio" hidden>
        <span class="rd-sound" aria-hidden="true"></span>
        <span class="rd-play"><span class="L-zh">听听广播</span></span><span class="rd-pause" hidden><span class="L-zh">暂停广播</span></span>
        <span class="rd-time" aria-hidden="true">0:18</span>
      </button>
    </article>
    <article class="rv">
      <div class="fr case-photo rd-keepsake"><img id="rd-id" src="assets/rolling-days/student-id.jpg" width="1152" height="720" data-zoom="chapter-3" alt="朱令同学的旧学生证，照片的位置是一朵小白花" loading="lazy">
        <img hidden id="rd-flower" src="assets/rolling-days/flower.png" width="1050" height="820" data-zoom="chapter-3" alt="回忆录下方，纪念朱令同学的小白花" loading="lazy"></div>
      <h3 class="t-lead"><span class="L-zh">轻轻放回原处</span></h3>
      <div class="t-body"><p><span class="L-zh">草坡僻静的地方，有<span class="rd-name">一张旧学生证</span>。上面写着<span class="rd-name">「朱令，</span>化学系，1992 级」。照片的位置是<span class="rd-name">一朵小白花。</span></span></p><p><span class="L-zh">看完，轻轻放回原处。回忆录里会多出一朵小白花。</span></p><p><span class="L-zh"><span class="rd-name">纪念朱令同学。</span></span></p></div>
      <button type="button" class="rd-link rd-remember" aria-controls="rd-id rd-flower" aria-pressed="false">
        <span><span class="L-zh">看回忆录里的小白花</span></span><span hidden><span class="L-zh">再看一眼学生证</span></span>
      </button>
    </article>
  </div>

</section>
<dialog class="rd-zoom" aria-label="查看大图"><button type="button" aria-label="关闭大图">×</button><img alt=""></dialog>
</div>`;
  const $ = selector => detail.querySelector(selector);
  const all = selector => [...detail.querySelectorAll(selector)];
  const pressed = (el, state) => el.setAttribute('aria-pressed', String(state));
  const media = all('.rd-cinema video, #rd-audio');
  media.forEach(el => el.addEventListener('play', () => {
    media.forEach(other => { if (other !== el) other.pause(); });
  }));
  window.addEventListener('pagehide', () => media.forEach(el => el.pause()));

  const films = all('.rd-switch button');
  function showFilm(current) {
    films.forEach(button => {
      const figure = document.getElementById(button.getAttribute('aria-controls'));
      pressed(button, button === current);
      const video = figure.querySelector('video');
      if (button === current) video.preload = 'metadata';
      else video.pause();
      figure.hidden = button !== current;
    });
  }
  films.forEach(button => button.addEventListener('click', () => showFilm(button)));
  showFilm(films[0]);
  $('.rd-cinema').classList.add('ready');

  const audio = $('#rd-audio');
  const listen = $('.rd-listen');
  const time = $('.rd-time');
  function updateAudio() {
    const playing = !audio.paused;
    listen.classList.toggle('playing', playing);
    $('.rd-play').hidden = playing;
    $('.rd-pause').hidden = !playing;
    const seconds = Math.ceil((audio.duration || 17.89) - (audio.ended ? 0 : audio.currentTime));
    time.textContent = '0:' + String(seconds).padStart(2, '0');
  }
  ['play','pause','timeupdate','ended'].forEach(name => audio.addEventListener(name, updateAudio));
  listen.addEventListener('click', async () => {
    if (!audio.paused) return audio.pause();
    try { await audio.play(); }
    catch { audio.controls = true; listen.hidden = true; }
  });
  // Retain a working native player in the static HTML.
  if (!window.portfolioPrerender) {
    listen.hidden = false;
    audio.controls = false;
  }

  const memorial = $('.rd-remember');
  memorial.addEventListener('click', () => {
    const showFlower = $('#rd-flower').hidden;
    $('#rd-id').hidden = showFlower;
    $('#rd-flower').hidden = !showFlower;
    pressed(memorial, showFlower);
    memorial.children[0].hidden = showFlower;
    memorial.children[1].hidden = !showFlower;
  });

  const badges = all('.rd-icons button');
  const shortcuts = all('[data-badge]');
  const card = $('.rd-card');
  const frame = $('#rd-frame');
  const dir = 'assets/rolling-days/';
  const description = i => document.getElementById(badges[i].getAttribute('aria-controls'));
  frame.addEventListener('load', () => { frame.style.visibility = ''; });
  frame.addEventListener('error', () => { frame.style.visibility = ''; });
  function selectBadge(index) {
    badges.forEach((button, i) => {
      pressed(button, i === index);
      description(i).hidden = i !== index;
    });
    shortcuts.forEach(button => pressed(button, Number(button.dataset.badge) === index));
    const memory = badges[index].dataset.memory;
    const showCard = memory === 'creator';
    frame.parentElement.hidden = showCard;
    $('.rd-cards').hidden = !showCard;
    pressed(card, false);
    if (showCard) return;
    const src = dir + memory;
    // Until the selected still loads, never show a different badge's photo.
    if (frame.dataset.full !== src) {
      const variants = window.portfolioMedia[src]?.variants;
      frame.style.visibility = 'hidden';
      frame.dataset.full = src;
      if (variants) {
        frame.sizes = '(max-width:960px) 94vw, 58vw';
        frame.srcset = variants.map(v => v.src + ' ' + v.width + 'w').join(', ');
      } else {
        frame.removeAttribute('srcset');
      }
      frame.src = window.portfolioAsset(src, 960);
      if (frame.complete) frame.style.visibility = '';
    }
    frame.alt = description(index).querySelector('strong').innerText;
  }
  card.addEventListener('click', () => pressed(card, card.getAttribute('aria-pressed') !== 'true'));
  shortcuts.forEach(button => button.addEventListener('click', () => selectBadge(Number(button.dataset.badge))));
  badges.forEach((button, i) => {
    description(i).querySelector('strong').dataset.index = String(i + 1).padStart(2,'0') + ' / 24';
    button.addEventListener('click', () => selectBadge(i));
    button.addEventListener('keydown', event => {
      const step = {ArrowDown:6, ArrowUp:-6, ArrowLeft:-1, ArrowRight:1}[event.key];
      if (!step) return;
      event.preventDefault();
      const next = (i + step + badges.length) % badges.length;
      badges[next].focus();
      selectBadge(next);
    });
  });
  const requested = Number(new URLSearchParams(location.search).get('badge'));
  selectBadge(Number.isInteger(requested) && requested >= 1 && requested <= badges.length
    ? requested - 1 : badges.length - 1);

  const viewer = $('.rd-zoom');
  const large = viewer.querySelector('img');
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  all('[data-zoom]').forEach(image => {
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-haspopup','dialog');
    const full = {'rd-id':'student-id.jpg','rd-flower':'flower.png'};
    image.addEventListener('click', () => {
      large.src = image.dataset.full || dir + (full[image.id] || 'radio.jpg');
      large.alt = image.alt;
      viewer.showModal();
    });
    image.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        image.click();
      }
    });
  });
};
