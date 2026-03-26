/* ==========================================================
   櫻花樹下的邂逅 — 校園戀愛互動故事  (script.js)
   ========================================================== */

// ─── 故事資料 ───
const storyData = {
  start: {
    text: "開學第一天的午後，春風吹拂著校園的林蔭道。你正低頭看著手中的校園地圖，試著找到下一堂課的教室。\n\n突然，一陣風吹走了你手中的地圖！你急忙追上去，卻和一個人撞了個正著——\n\n「啊、對不起！」\n\n你抬頭，看見一個帶著燦爛笑容的人正把地圖遞還給你。\n\n「你是新生吧？需要我帶路嗎？」",
    scene: "campus_road",
    choices: [
      { text: "😊「太好了！麻煩你了！」（愉快地接受）", next: "walk_together" },
      { text: "😳「不、不用了……我自己可以。」（害羞地婉拒）", next: "go_alone" },
      { text: "🤔「你也是這個學校的嗎？你叫什麼名字？」（好奇地提問）", next: "ask_name" }
    ]
  },

  walk_together: {
    text: "「我叫小晴，二年級的。」對方笑著說，一邊帶你穿過爬滿藤蔓的走廊。\n\n「對了，你選了什麼社團？學校下禮拜有社團博覽會喔。」\n\n你們一起走過鐘塔廣場，聊了很多。到了教室門口時，小晴揮揮手：\n\n「期待在社團博覽會上再見到你喔！」\n\n一週後，社團博覽會熱鬧登場——",
    scene: "corridor",
    choices: [
      { text: "🎭 去找小晴提過的話劇社攤位", next: "drama_club" },
      { text: "📚 先逛逛文學社的攤位", next: "literature_club" }
    ]
  },

  go_alone: {
    text: "你禮貌地拒絕了對方的好意，獨自走向教學大樓。\n\n然而，校園比你想像中複雜得多，你在迴廊裡繞了好幾圈。就在快要遲到的時候，你注意到圖書館前的長椅上坐著一個安靜看書的人。\n\n對方似乎感受到了你的目光，抬起頭來，微微一笑：\n\n「迷路了嗎？」\n\n這個人看起來溫柔而沉靜。",
    scene: "library",
    choices: [
      { text: "📖「嗯……你在看什麼書？」（鼓起勇氣搭話）", next: "talk_at_library" },
      { text: "🏃「啊，我趕著上課！能告訴我 B 棟在哪嗎？」", next: "rush_to_class" }
    ]
  },

  ask_name: {
    text: "「我叫小晴！你呢？」對方眨了眨眼。\n\n你們就這樣站在路邊聊了起來，從最喜歡的科目聊到放學後最常去的地方。\n\n「其實我最喜歡去的地方……是學校後山的那棵老櫻花樹。」小晴的眼神突然變得有些夢幻，「聽說那裡有個傳說呢——」\n\n「什麼傳說？」\n\n「嘿嘿，這個嘛～改天再告訴你！」小晴促狹地笑了笑，「先交換通訊帳號吧？」",
    scene: "campus_road",
    choices: [
      { text: "📱 交換帳號，之後在訊息裡追問那個傳說", next: "message_legend" },
      { text: "🌸「櫻花樹嗎？帶我去看看吧！」（直接邀約）", next: "visit_tree_early" }
    ]
  },

  drama_club: {
    text: "你在話劇社的攤位前停下腳步，果然看到小晴正熱情地向新生們介紹。\n\n「你來了！」小晴看見你，表情瞬間亮了起來。\n\n在接下來的一個月裡，你們一起排練話劇、一起熬夜做佈景。某個傍晚排練結束後，你們坐在空蕩的舞台上休息。\n\n「謝謝你加入話劇社，」小晴輕聲說，「有你在，排演變得好開心。」\n\n落日的光芒穿過彩排室的窗戶，把一切都染成了金色。",
    scene: "stage",
    choices: [
      { text: "💝「其實……是因為想和你在一起才加入的。」（認真告白）", next: "ending_confession_drama" },
      { text: "😄「我也很開心！大家一起努力的感覺真好。」（保持友情）", next: "ending_friendship" }
    ]
  },

  literature_club: {
    text: "你走向文學社的攤位，被一本精美的社刊吸引了目光。\n\n「喜歡的話可以拿一本喔。」一個戴眼鏡的學長微笑著說，「我是文學社的社長，叫子墨。」\n\n你翻開社刊，裡面的詩句深深打動了你。之後的日子裡，你成了文學社的常客，和子墨一起在傍晚的社辦裡討論詩歌和小說。\n\n某天放學後，子墨把一張手寫的紙條遞給你：\n\n「寫了一首詩，想請你第一個讀。」\n\n紙條上寫著一首關於春天與相遇的詩。",
    scene: "club_room",
    choices: [
      { text: "💌「這首詩……是寫給我的嗎？」（心跳加速地問）", next: "ending_poem" },
      { text: "📝「寫得真好，我們把它收進下一期社刊吧！」", next: "ending_friendship" }
    ]
  },

  talk_at_library: {
    text: "「《小王子》，」對方輕聲回答，「你讀過嗎？」\n\n你坐了下來，兩個人就這樣在圖書館前的長椅上聊了起來。對方叫子默，是個安靜但很有想法的人。\n\n之後的日子裡，你們常常在圖書館不期而遇。漸漸地，你開始期待每一次的偶遇。\n\n某個雨天，你們在圖書館窗邊並肩看書。子默突然說：\n\n「你知道學校那棵老櫻花樹的傳說嗎？」\n\n「什麼傳說？」\n\n「據說在櫻花盛開的時候，和重要的人一起站在樹下，許的願望就會成真。」",
    scene: "library",
    choices: [
      { text: "🌸「那……櫻花開的時候，你願意和我一起去嗎？」", next: "ending_sakura" },
      { text: "📚「原來如此，這個傳說可以寫進我們的讀書報告呢。」", next: "ending_friendship" }
    ]
  },

  rush_to_class: {
    text: "「B 棟的話，從這裡右轉到底就到了。」對方指了指方向。\n\n「謝謝！」你飛奔而去，勉強趕上了上課鈴。\n\n之後的幾天，你漸漸適應了校園生活。某天中午，你在校園的自動販賣機前猶豫要選什麼飲料——\n\n「推薦草莓牛奶喔，」一個熟悉的聲音從背後響起，「上次在圖書館前遇到的那位急性子同學。」\n\n你轉頭一看，正是那天幫你指路的人。\n\n「我叫子默，你呢？」",
    scene: "vending",
    choices: [
      { text: "🥤 跟子默一起買飲料，坐在廣場聊天", next: "talk_at_library" },
      { text: "🌳 「聽說後山有櫻花樹，一起去看看？」", next: "visit_tree_early" }
    ]
  },

  message_legend: {
    text: "加了好友之後，你們每天都會傳訊息。從課業煩惱到喜歡的音樂，什麼都聊。\n\n終於有一天，你發了一則訊息問起那個傳說：\n\n「你上次說的櫻花樹傳說，到底是什麼？」\n\n過了幾分鐘，螢幕上跳出了回覆：\n\n「據說在櫻花盛開的時候，在那棵樹下對重要的人說出心裡的話，就一定不會後悔。」\n\n「……要不要這個週末一起去看看？🌸」",
    scene: "phone",
    choices: [
      { text: "💕「好啊！約你唷！」（期待地接受）", next: "ending_sakura" },
      { text: "😅「感覺很有趣！找大家一起去吧！」", next: "ending_friendship" }
    ]
  },

  visit_tree_early: {
    text: "你們沿著校園小徑來到了後山。眼前是一棵巨大的老櫻花樹，粉色花瓣在微風中紛紛飄落。\n\n「好美……」你不由自主地讚嘆。\n\n風吹過樹梢，花瓣在你們身邊飛舞，像是一場粉色的小雪。對方微微閉上眼睛，享受著這一刻的寧靜。\n\n某一瞬間，你發現自己的心跳快了起來。\n\n對方睜開眼，看著你說：「你知道嗎，這棵櫻花樹有個傳說……」",
    scene: "sakura",
    choices: [
      { text: "💗「什麼傳說都好……這一刻，有你在就夠了。」", next: "ending_sakura" },
      { text: "🌿「嗯，以後我們可以常來這裡！和朋友們一起！」", next: "ending_friendship" },
      { text: "✨「願望……我的願望就是，時間能在這裡停下來。」", next: "ending_time_stop" }
    ]
  }
};

// ─── 結局資料 ───
const endings = {
  ending_confession_drama: {
    title: "🎭 結局：舞台上的告白",
    badge: "💝 真心相印",
    text: "在金色夕陽的舞台上，你鼓起了全部的勇氣。\n\n小晴愣了一瞬，然後露出了你見過最燦爛的笑容：「笨蛋，我也是啊。」\n\n後來的話劇公演上，你們一起站在舞台中央，演著台本裡沒有的、屬於你們自己的故事。\n\n——那個春天，是你最美的回憶。",
    scene: "ending_love"
  },
  ending_poem: {
    title: "📝 結局：一首春天的詩",
    badge: "💌 文字傳情",
    text: "子墨推了推眼鏡，耳朵微微發紅：「……如果你這樣覺得的話，那就是吧。」\n\n你笑了，窗外的夕陽灑進社辦，照在攤開的筆記本上。\n\n後來，那首詩發表在文學社刊上，標題是：《關於遇見你這件小事》。\n\n所有讀過的人都說，那是他們讀過最溫柔的情詩。\n\n——而你知道，那些文字裡的每一個字，都是真的。",
    scene: "ending_love"
  },
  ending_sakura: {
    title: "🌸 結局：櫻花樹下的約定",
    badge: "🌸 春日誓約",
    text: "那個週末，你們站在滿開的櫻花樹下。\n\n粉色花瓣紛飛，像是整個世界都在為你們祝福。\n\n「我的願望是——」你吸了一口氣，「希望以後的每個春天，都能跟你一起看櫻花。」\n\n對方沒有說話，只是輕輕握住了你的手。\n\n花瓣落在你們交握的手上。\n\n——傳說是真的，在櫻花樹下說出的真心話，不會被辜負。",
    scene: "ending_sakura"
  },
  ending_friendship: {
    title: "🤝 結局：最好的朋友",
    badge: "✨ 珍貴的友誼",
    text: "你選擇了以朋友的身份守護這段關係。\n\n畢業典禮上，你們和一群朋友一起站在校門口拍了最後一張合照。\n\n「以後也要常聯絡喔！」大家笑著喊。\n\n你看著身邊的每一張笑臉，心想：青春裡最美好的事，未必是轟轟烈烈的愛情，而是那些一起走過的平凡日常。\n\n——那些人、那些事、那些笑聲，比什麼都珍貴。",
    scene: "ending_friend"
  },
  ending_time_stop: {
    title: "⏳ 結局：被留住的瞬間",
    badge: "🔮 時光永恆",
    text: "你的話剛說完，一陣溫柔的風吹過，漫天的花瓣忽然停在了半空中。\n\n世界真的安靜了下來。\n\n對方歪頭看著你，在漫天靜止的花瓣中輕聲說：「傻瓜，時間不會停的。但這一刻，我會替你好好記住的。」\n\n花瓣再次飄落，但你的心裡，這個畫面已經永遠定格。\n\n——有些瞬間不需要被留住，因為它早已住進了心裡。",
    scene: "ending_sakura"
  }
};

// 節點深度對照表（用於進度條）
const nodeDepth = {
  start:0,
  walk_together:1, go_alone:1, ask_name:1,
  drama_club:2, literature_club:2, talk_at_library:2, rush_to_class:2, message_legend:2, visit_tree_early:2,
  ending_confession_drama:3, ending_poem:3, ending_sakura:3, ending_friendship:3, ending_time_stop:3
};
const maxDepth = 3;

let currentNode = "start";
let visitedNodes = [];

// ─── 畫面切換 ───
function showScreen(id){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  el.classList.remove('active');
  // 觸發 reflow 讓動畫重新播放
  void el.offsetWidth;
  el.classList.add('active');
}

// ─── 遊戲開始 ───
function startGame(){
  currentNode = "start";
  visitedNodes = [];
  renderNode(currentNode);
  showScreen('story-screen');
}

// ─── 渲染故事節點 ───
function renderNode(nodeId){
  currentNode = nodeId;
  visitedNodes.push(nodeId);

  // 檢查是否為結局
  if(endings[nodeId]){
    renderEnding(nodeId);
    return;
  }

  const node = storyData[nodeId];
  if(!node) return;

  // 進度條
  const depth = nodeDepth[nodeId] ?? 0;
  document.getElementById('progress-bar').style.width = ((depth / maxDepth)*100) + '%';

  // 場景圖
  drawScene(document.getElementById('scene-art'), node.scene);

  // 文字（打字機效果）
  const textEl = document.getElementById('story-text');
  typeWriter(textEl, node.text);

  // 選項
  const choicesEl = document.getElementById('choices');
  choicesEl.innerHTML = '';
  node.choices.forEach((c, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = c.text;
    btn.style.animationDelay = (i * 0.1) + 's';
    btn.addEventListener('click', () => renderNode(c.next));
    choicesEl.appendChild(btn);
  });

  showScreen('story-screen');
}

// ─── 渲染結局 ───
function renderEnding(endingId){
  const e = endings[endingId];
  drawScene(document.getElementById('ending-art'), e.scene);
  document.getElementById('ending-title').textContent = e.title;
  document.getElementById('ending-text').textContent = e.text;
  document.getElementById('ending-badge').textContent = e.badge;
  showScreen('ending-screen');
}

// ─── 重新開始 ───
function restartGame(){
  showScreen('title-screen');
}

// ─── 打字機效果 ───
function typeWriter(el, text, speed = 28){
  el.textContent = '';
  el.style.animation = 'none';
  let i = 0;
  function tick(){
    if(i < text.length){
      el.textContent += text[i];
      i++;
      setTimeout(tick, speed);
    }
  }
  tick();
}

/* ==========================================================
   Canvas 繪圖（純程式繪圖，不使用外部圖片）
   ========================================================== */

// ─── 場景路由 ───
function drawScene(canvas, sceneName){
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const w = canvas.width, h = canvas.height;

  switch(sceneName){
    case 'campus_road':  drawCampusRoad(ctx,w,h); break;
    case 'corridor':     drawCorridor(ctx,w,h); break;
    case 'library':      drawLibrary(ctx,w,h); break;
    case 'stage':        drawStage(ctx,w,h); break;
    case 'club_room':    drawClubRoom(ctx,w,h); break;
    case 'phone':        drawPhone(ctx,w,h); break;
    case 'sakura':       drawSakura(ctx,w,h); break;
    case 'vending':      drawVending(ctx,w,h); break;
    case 'ending_love':  drawEndingLove(ctx,w,h); break;
    case 'ending_sakura':drawEndingSakura(ctx,w,h); break;
    case 'ending_friend':drawEndingFriend(ctx,w,h); break;
    default:             drawDefault(ctx,w,h);
  }
}

// ─── 工具函式 ───
function drawGradientBg(ctx,w,h,c1,c2){
  const g = ctx.createLinearGradient(0,0,0,h);
  g.addColorStop(0,c1); g.addColorStop(1,c2);
  ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
}

function drawSakuraPetal(ctx,x,y,size,angle,color='rgba(255,183,197,0.7)'){
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0,0);
  ctx.bezierCurveTo(size*0.5,-size,size,0,0,size*0.5);
  ctx.bezierCurveTo(-size,0,-size*0.5,-size,0,0);
  ctx.fill();
  ctx.restore();
}

function drawTree(ctx,x,y,trunkH,canopyR,trunkColor='#8B6F47',canopyColor='#FFB7C5'){
  ctx.fillStyle = trunkColor;
  ctx.fillRect(x-6,y-trunkH,12,trunkH);
  ctx.fillStyle = canopyColor;
  ctx.beginPath(); ctx.arc(x,y-trunkH,canopyR,0,Math.PI*2); ctx.fill();
  ctx.fillStyle = 'rgba(255,200,210,0.5)';
  ctx.beginPath(); ctx.arc(x-canopyR*0.4,y-trunkH-canopyR*0.3,canopyR*0.6,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(x+canopyR*0.4,y-trunkH-canopyR*0.3,canopyR*0.6,0,Math.PI*2); ctx.fill();
}

function drawSun(ctx,x,y,r){
  const g = ctx.createRadialGradient(x,y,r*0.2,x,y,r);
  g.addColorStop(0,'rgba(255,240,180,0.9)');
  g.addColorStop(1,'rgba(255,200,100,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
}

function scatterPetals(ctx,w,h,count){
  for(let i=0;i<count;i++){
    drawSakuraPetal(ctx, Math.random()*w, Math.random()*h, 4+Math.random()*6, Math.random()*Math.PI*2);
  }
}

// ─── 各場景繪圖 ───

function drawCampusRoad(ctx,w,h){
  drawGradientBg(ctx,w,h,'#87CEEB','#E0F0FF');
  drawSun(ctx,w*0.82,30,40);
  // 草地
  ctx.fillStyle='#7EC87E'; ctx.fillRect(0,h*0.6,w,h*0.4);
  // 小路
  ctx.fillStyle='#D4C4A0';
  ctx.beginPath();
  ctx.moveTo(w*0.35,h); ctx.lineTo(w*0.45,h*0.6);
  ctx.lineTo(w*0.55,h*0.6); ctx.lineTo(w*0.65,h);
  ctx.fill();
  // 樹
  drawTree(ctx,w*0.15,h*0.6,40,28);
  drawTree(ctx,w*0.85,h*0.6,45,32);
  // 花瓣
  scatterPetals(ctx,w,h,12);
}

function drawCorridor(ctx,w,h){
  drawGradientBg(ctx,w,h,'#F5E6D3','#FFF0E0');
  // 走廊牆壁
  ctx.fillStyle='#E8D5B8';
  ctx.fillRect(0,h*0.2,w,h*0.5);
  // 窗戶
  for(let i=0;i<4;i++){
    ctx.fillStyle='#87CEEB';
    ctx.fillRect(w*0.1+i*(w*0.22),h*0.28,w*0.15,h*0.25);
    ctx.strokeStyle='#C4A882'; ctx.lineWidth=2;
    ctx.strokeRect(w*0.1+i*(w*0.22),h*0.28,w*0.15,h*0.25);
  }
  // 地板
  ctx.fillStyle='#D4B896'; ctx.fillRect(0,h*0.7,w,h*0.3);
  // 藤蔓
  ctx.strokeStyle='#5B8C5A'; ctx.lineWidth=2;
  for(let i=0;i<6;i++){
    const sx=i*w/6;
    ctx.beginPath(); ctx.moveTo(sx,h*0.2);
    ctx.quadraticCurveTo(sx+15,h*0.35,sx+5,h*0.45);
    ctx.stroke();
    ctx.fillStyle='#7EC87E';
    ctx.beginPath(); ctx.arc(sx+5,h*0.45,4,0,Math.PI*2); ctx.fill();
  }
  scatterPetals(ctx,w,h,6);
}

function drawLibrary(ctx,w,h){
  drawGradientBg(ctx,w,h,'#F0EAD6','#E8E0D0');
  // 建築
  ctx.fillStyle='#C9B99A'; ctx.fillRect(w*0.15,h*0.2,w*0.7,h*0.5);
  ctx.fillStyle='#B8A888'; ctx.fillRect(w*0.15,h*0.15,w*0.7,h*0.06);
  // 門
  ctx.fillStyle='#8B6F47'; ctx.fillRect(w*0.43,h*0.4,w*0.14,h*0.3);
  // 窗
  ctx.fillStyle='#E8D8B0';
  ctx.fillRect(w*0.22,h*0.3,w*0.12,h*0.15);
  ctx.fillRect(w*0.66,h*0.3,w*0.12,h*0.15);
  // 長椅
  ctx.fillStyle='#A0784C'; ctx.fillRect(w*0.25,h*0.72,w*0.2,h*0.04);
  ctx.fillRect(w*0.27,h*0.76,0.03*w,h*0.06);
  ctx.fillRect(w*0.42,h*0.76,0.03*w,h*0.06);
  // 地面
  ctx.fillStyle='#7EC87E'; ctx.fillRect(0,h*0.82,w,h*0.18);
  scatterPetals(ctx,w,h,8);
}

function drawStage(ctx,w,h){
  drawGradientBg(ctx,w,h,'#2C1810','#4A2828');
  // 舞台地板
  ctx.fillStyle='#8B6F47'; ctx.fillRect(w*0.1,h*0.55,w*0.8,h*0.25);
  // 幕布
  ctx.fillStyle='#8B0000';
  ctx.beginPath();
  ctx.moveTo(0,0); ctx.lineTo(w*0.15,h*0.5); ctx.lineTo(0,h*0.5); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(w,0); ctx.lineTo(w*0.85,h*0.5); ctx.lineTo(w,h*0.5); ctx.fill();
  // 橫幕
  ctx.fillStyle='#8B0000'; ctx.fillRect(0,0,w,h*0.08);
  // 聚光燈
  const lg = ctx.createRadialGradient(w*0.5,h*0.3,10,w*0.5,h*0.5,120);
  lg.addColorStop(0,'rgba(255,240,180,0.4)'); lg.addColorStop(1,'rgba(255,200,100,0)');
  ctx.fillStyle=lg;
  ctx.beginPath(); ctx.arc(w*0.5,h*0.5,120,0,Math.PI*2); ctx.fill();
  // 夕照
  drawSun(ctx,w*0.5,h*0.1,50);
}

function drawClubRoom(ctx,w,h){
  drawGradientBg(ctx,w,h,'#FFF8DC','#F5E8C8');
  // 書架
  ctx.fillStyle='#A0784C';
  ctx.fillRect(w*0.05,h*0.1,w*0.2,h*0.65);
  for(let r=0;r<5;r++){
    ctx.fillStyle=['#D2691E','#CD853F','#DEB887','#A0522D','#BC8F8F'][r];
    ctx.fillRect(w*0.07,h*(0.14+r*0.12),w*0.16,h*0.08);
  }
  // 窗戶（夕陽）
  ctx.fillStyle='#FFD700';
  const sunG = ctx.createLinearGradient(w*0.55,h*0.05,w*0.55,h*0.45);
  sunG.addColorStop(0,'#FF8C00'); sunG.addColorStop(1,'#FFE4B5');
  ctx.fillStyle=sunG;
  ctx.fillRect(w*0.5,h*0.08,w*0.35,h*0.35);
  ctx.strokeStyle='#C4A882'; ctx.lineWidth=3;
  ctx.strokeRect(w*0.5,h*0.08,w*0.35,h*0.35);
  // 桌子
  ctx.fillStyle='#D2B48C'; ctx.fillRect(w*0.3,h*0.55,w*0.5,h*0.06);
  ctx.fillRect(w*0.35,h*0.61,0.04*w,h*0.2);
  ctx.fillRect(w*0.72,h*0.61,0.04*w,h*0.2);
  // 筆記本
  ctx.fillStyle='#FFF'; ctx.fillRect(w*0.45,h*0.47,w*0.12,h*0.08);
  ctx.strokeStyle='#CCC'; ctx.lineWidth=1;
  ctx.strokeRect(w*0.45,h*0.47,w*0.12,h*0.08);
}

function drawPhone(ctx,w,h){
  drawGradientBg(ctx,w,h,'#1a1a2e','#16213e');
  // 手機框
  const px=w*0.3, py=h*0.08, pw=w*0.4, ph=h*0.82;
  ctx.fillStyle='#333'; ctx.strokeStyle='#555'; ctx.lineWidth=3;
  roundRect(ctx,px,py,pw,ph,14,true,true);
  // 螢幕
  ctx.fillStyle='#0f3460';
  roundRect(ctx,px+8,py+20,pw-16,ph-40,8,true,false);
  // 訊息氣泡
  ctx.fillStyle='#e94560';
  roundRect(ctx,px+14,py+40,pw*0.6,24,10,true,false);
  ctx.fillStyle='#FFF'; ctx.font='11px sans-serif';
  ctx.fillText('櫻花樹的傳說…🌸',px+20,py+56);

  ctx.fillStyle='#533483';
  roundRect(ctx,px+pw*0.25,py+75,pw*0.65,24,10,true,false);
  ctx.fillStyle='#FFF';
  ctx.fillText('要一起去看看嗎？',px+pw*0.3,py+91);
  // 星星
  for(let i=0;i<15;i++){
    ctx.fillStyle='rgba(255,255,255,'+(0.3+Math.random()*0.5)+')';
    ctx.beginPath();
    ctx.arc(Math.random()*w, Math.random()*h*0.5, 1+Math.random(), 0, Math.PI*2);
    ctx.fill();
  }
}

function drawSakura(ctx,w,h){
  drawGradientBg(ctx,w,h,'#FFE4E1','#FFC0CB');
  // 大櫻花樹
  ctx.fillStyle='#6B4226'; ctx.fillRect(w*0.44,h*0.3,w*0.12,h*0.7);
  // 樹枝
  ctx.strokeStyle='#6B4226'; ctx.lineWidth=4;
  ctx.beginPath(); ctx.moveTo(w*0.5,h*0.4); ctx.lineTo(w*0.2,h*0.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w*0.5,h*0.35); ctx.lineTo(w*0.8,h*0.15); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w*0.5,h*0.5); ctx.lineTo(w*0.15,h*0.4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w*0.5,h*0.45); ctx.lineTo(w*0.85,h*0.3); ctx.stroke();
  // 花冠
  const blobs = [[0.5,0.25,50],[0.3,0.2,35],[0.7,0.18,38],[0.2,0.3,28],[0.8,0.25,30],[0.4,0.12,30],[0.6,0.1,28]];
  blobs.forEach(([bx,by,br])=>{
    ctx.fillStyle='rgba(255,182,193,0.7)';
    ctx.beginPath(); ctx.arc(w*bx,h*by,br,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(255,200,210,0.5)';
    ctx.beginPath(); ctx.arc(w*bx+8,h*by-5,br*0.7,0,Math.PI*2); ctx.fill();
  });
  // 草地
  ctx.fillStyle='#90EE90'; ctx.fillRect(0,h*0.85,w,h*0.15);
  // 飄落花瓣
  scatterPetals(ctx,w,h,25);
}

function drawVending(ctx,w,h){
  drawGradientBg(ctx,w,h,'#E8F5E8','#D0E8D0');
  // 販賣機
  ctx.fillStyle='#E04040';
  roundRect(ctx,w*0.3,h*0.1,w*0.4,h*0.7,8,true,false);
  // 顯示窗
  ctx.fillStyle='#222';
  ctx.fillRect(w*0.34,h*0.15,w*0.32,h*0.35);
  // 飲料格
  const drinkColors=['#FF69B4','#87CEEB','#FFD700','#98FB98','#DDA0DD','#FFA07A'];
  for(let r=0;r<2;r++){
    for(let c=0;c<3;c++){
      ctx.fillStyle=drinkColors[r*3+c];
      roundRect(ctx,w*(0.36+c*0.1),h*(0.18+r*0.15),w*0.07,h*0.12,3,true,false);
    }
  }
  // 取物口
  ctx.fillStyle='#111';
  ctx.fillRect(w*0.34,h*0.6,w*0.32,h*0.1);
  // 地面
  ctx.fillStyle='#C0C0C0'; ctx.fillRect(0,h*0.82,w,h*0.18);
}

function drawEndingLove(ctx,w,h){
  drawGradientBg(ctx,w,h,'#FFD1DC','#FFABC8');
  // 大愛心
  drawHeart(ctx,w*0.5,h*0.42,50,'rgba(255,80,120,0.6)');
  drawHeart(ctx,w*0.5,h*0.42,35,'rgba(255,100,140,0.7)');
  // 小愛心飄散
  for(let i=0;i<10;i++){
    drawHeart(ctx,Math.random()*w,Math.random()*h,6+Math.random()*10,'rgba(255,150,180,'+(0.3+Math.random()*0.4)+')');
  }
  scatterPetals(ctx,w,h,15);
}

function drawEndingSakura(ctx,w,h){
  drawGradientBg(ctx,w,h,'#FFF0F5','#FFE4E1');
  // 樹幹
  ctx.fillStyle='#6B4226'; ctx.fillRect(w*0.46,h*0.35,w*0.08,h*0.65);
  // 花冠（大）
  const g = ctx.createRadialGradient(w*0.5,h*0.25,10,w*0.5,h*0.25,80);
  g.addColorStop(0,'rgba(255,192,203,0.9)');
  g.addColorStop(1,'rgba(255,182,193,0.3)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(w*0.5,h*0.25,80,0,Math.PI*2); ctx.fill();
  // 大量花瓣
  scatterPetals(ctx,w,h,35);
  // 光暈
  drawSun(ctx,w*0.5,h*0.15,60);
}

function drawEndingFriend(ctx,w,h){
  drawGradientBg(ctx,w,h,'#E8F5FF','#D0E0F8');
  drawSun(ctx,w*0.75,h*0.15,50);
  // 校門
  ctx.fillStyle='#B0A090';
  ctx.fillRect(w*0.15,h*0.3,w*0.08,h*0.55);
  ctx.fillRect(w*0.77,h*0.3,w*0.08,h*0.55);
  ctx.fillRect(w*0.15,h*0.25,w*0.7,h*0.06);
  // 「畢業」文字
  ctx.fillStyle='#6B4226'; ctx.font='bold 14px sans-serif';
  ctx.textAlign='center';
  ctx.fillText('🎓 畢業快樂',w*0.5,h*0.23);
  ctx.textAlign='start';
  // 地面
  ctx.fillStyle='#90D090'; ctx.fillRect(0,h*0.85,w,h*0.15);
  scatterPetals(ctx,w,h,10);
}

function drawDefault(ctx,w,h){
  drawGradientBg(ctx,w,h,'#E0E8F0','#D0D8E8');
  scatterPetals(ctx,w,h,10);
}

// ─── 愛心繪製 ───
function drawHeart(ctx,x,y,size,color){
  ctx.save();
  ctx.fillStyle=color;
  ctx.beginPath();
  ctx.moveTo(x,y);
  ctx.bezierCurveTo(x-size*0.5,y-size*0.6,x-size,y-size*0.15,x,y+size*0.5);
  ctx.moveTo(x,y);
  ctx.bezierCurveTo(x+size*0.5,y-size*0.6,x+size,y-size*0.15,x,y+size*0.5);
  ctx.fill();
  ctx.restore();
}

// ─── roundRect 工具 ───
function roundRect(ctx,x,y,w,h,r,fill,stroke){
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.lineTo(x+w-r,y);
  ctx.quadraticCurveTo(x+w,y,x+w,y+r);
  ctx.lineTo(x+w,y+h-r);
  ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  ctx.lineTo(x+r,y+h);
  ctx.quadraticCurveTo(x,y+h,x,y+h-r);
  ctx.lineTo(x,y+r);
  ctx.quadraticCurveTo(x,y,x+r,y);
  ctx.closePath();
  if(fill) ctx.fill();
  if(stroke) ctx.stroke();
}

/* ==========================================================
   背景動畫 — 飄落的櫻花花瓣
   ========================================================== */
(function initBgCanvas(){
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let petals = [];

  function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Petal {
    constructor(){this.reset(true)}
    reset(init){
      this.x = Math.random()*canvas.width;
      this.y = init ? Math.random()*canvas.height : -10;
      this.size = 4 + Math.random()*8;
      this.speedY = 0.3 + Math.random()*0.8;
      this.speedX = -0.2 + Math.random()*0.4;
      this.angle = Math.random()*Math.PI*2;
      this.spin = (Math.random()-0.5)*0.02;
      this.opacity = 0.25 + Math.random()*0.35;
    }
    update(){
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.angle)*0.3;
      this.angle += this.spin;
      if(this.y > canvas.height+10) this.reset(false);
    }
    draw(ctx){
      drawSakuraPetal(ctx,this.x,this.y,this.size,this.angle,'rgba(255,183,197,'+this.opacity+')');
    }
  }

  for(let i=0;i<30;i++) petals.push(new Petal());

  function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    petals.forEach(p=>{p.update();p.draw(ctx)});
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ===== 首頁 Canvas 插圖 ===== */
(function drawTitleArt(){
  const c = document.getElementById('title-art');
  const ctx = c.getContext('2d');
  const w=c.width, h=c.height;
  drawGradientBg(ctx,w,h,'#FFE4E1','#E8D0F0');
  drawSun(ctx,w*0.8,25,35);
  // 草地
  ctx.fillStyle='#90D090'; ctx.fillRect(0,h*0.7,w,h*0.3);
  // 老櫻花樹
  ctx.fillStyle='#6B4226'; ctx.fillRect(w*0.46,h*0.3,w*0.08,h*0.5);
  ctx.strokeStyle='#6B4226'; ctx.lineWidth=3;
  ctx.beginPath(); ctx.moveTo(w*0.5,h*0.4); ctx.lineTo(w*0.25,h*0.22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w*0.5,h*0.35); ctx.lineTo(w*0.75,h*0.2); ctx.stroke();
  // 花冠
  [[0.5,0.22,35],[0.3,0.2,25],[0.7,0.18,25],[0.4,0.12,20],[0.6,0.1,20]].forEach(([bx,by,br])=>{
    ctx.fillStyle='rgba(255,182,193,0.7)';
    ctx.beginPath(); ctx.arc(w*bx,h*by,br,0,Math.PI*2); ctx.fill();
  });
  scatterPetals(ctx,w,h,18);
})();
