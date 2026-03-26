/**
 * 1. 要素の取得（ここが抜けていると動きません！）
 */
const btn        = document.querySelector( '#copy-btn' );
const refreshBtn = document.querySelector( '#refresh-btn' );
const target     = document.querySelector( '#target-div' );
const wallpaper  = document.querySelector( '#wallpaper-bg' );
const statusMsg  = document.querySelector( '#status-msg' );

// 壁紙リスト
const WALLPAPERS = [
  'cool_1.png',
  'cool_2.png',
  'cool_3.png',
  'cool_4.png'
];

/**
 * 2. デザイン変更関数
 */
function applyRandomVibe() {
  if(!target) return;

  // --- ここを修正 ---
  // Math.random() * 4 に + 1 をすることで、0を排除し「1, 2, 3, 4」のいずれかにします
  const randomIndex = Math.floor( Math.random() * 4 );  
  target.className = ''; 
  target.classList.add( `pattern-${ randomIndex }` );

  console.log( target.className );
  
  // ...以下の処理はそのまま...

  const now = new Date();
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const weekdayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

  const mText = monthNames[now.getMonth()];
  const dNum  = now.getDate().toString().padStart(2, '0');
  const wText = weekdayNames[now.getDay()];

  // ★24時間表記
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const timeStr24 = `${hours}:${minutes}`;

    if (randomIndex === 0) {
    target.innerHTML = `      
      <div class="pattern-0-date-block">
        <div class="text-group">
          <div class="month">${mText.toUpperCase()}</div>
          <div class="date">${dNum}</div>
        </div>
        <div class="vertical-line"></div>
      </div>
      <div class="pattern-0-vertical-container">
        <div class="weekday">${wText}</div>
        <div class="center-separator-line"></div>
        <div class="time">${timeStr24}</div>
      </div>
    `;
  } else if (randomIndex === 1) {
    target.innerHTML = `
      <div class="pattern-1-top">
        <div class="month">${mText}</div>
        <div class="date-number">${dNum}</div>
      </div>
      <div class="pattern-1-vertical">
        <div class="vertical-text">Date</div>
      </div>
      <div class="pattern-1-bottom">
        <div class="weekday">${wText}</div>
        <div class="separator-line"></div>
        <div class="time">${timeStr24}</div>
      </div>
    `;
  } else if (randomIndex === 2) {
    const mNum = (now.getMonth() + 1).toString().padStart(2, '0');
    target.innerHTML = `
      <div class="weekday-stack">
        <div class="weekday outline top">${wText}</div>
        <div class="weekday solid">${wText}</div>
        <div class="weekday outline bottom">${wText}</div>
      </div>
      <div class="pattern-2-date-wrap">
        <div class="month">${mNum}</div>
        <div class="date">${dNum}</div>
      </div>
      <div class="pattern-2-sidebar">
        <div class="time-wrap">
          <div class="date-label">date</div>
          <div class="time">${timeStr24}</div>
        </div>
      </div>
    `;
 } else if (randomIndex === 3) {
    target.innerHTML = `
      <div class="pattern-3-date-wrap">
        <div class="month">${mText}</div>
        <div class="date-separator"></div>
        <div class="date-number">${dNum}</div>
      </div>
      
      <div class="time">${timeStr24}</div>
      
      <div class="pattern-3-bottom">
        <div class="weekday">${wText}</div>
        <div class="separator-line"></div>
      </div>
    `; }


  // console.log( `Vibe updated: Pattern ${ randomIndex }` );
}

/**
 * 3. 定期更新
 */
function tick() {
  const now = new Date();
  const timeEl = document.querySelector('.time'); 
  if (timeEl) {
    const h = now.getHours().toString().padStart(2, '0');
    const m = now.getMinutes().toString().padStart(2, '0');
    timeEl.textContent = `${h}:${m}`;
  }
}

/**
 * 4. 実行部分
 */
applyRandomVibe();
setInterval(tick, 1000);

if(refreshBtn) {
  refreshBtn.addEventListener('click', applyRandomVibe);
}

// 保存ボタンの処理
if(btn) {
  btn.addEventListener( 'click', async () => {
    const originalContent = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = 'SAVING...';

    try {
      const canvas = await html2canvas( target, {
        backgroundColor: null,
        scale: 4,
        useCORS: true,
        width: target.offsetWidth,
        height: target.offsetHeight
      });


      console.log( canvas );


      canvas.toBlob( async ( blob ) => {
        const item = new ClipboardItem( { 'image/png': blob } );
        await navigator.clipboard.write( [ item ] );
        btn.innerHTML = 'COPIED!';
        setTimeout( () => {
          btn.innerHTML = originalContent;
          btn.disabled = false;
        }, 3000 );
      }, 'image/png' );
    } catch ( err ) {
      console.error(err);
      btn.disabled = false;
      btn.innerHTML = originalContent;
    }
  });
}