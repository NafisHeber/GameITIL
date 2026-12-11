
const state = { screen:"intro", currentIndex:0, selectedLevel:null, showResult:false, score:0, combo:0, history:[], playerName:"", timeLeft:60, timer:null, adminLogged:false, adminTab:"dashboard", editingId:null };
let scenariosData = loadScenarios();
let configData = loadConfig();

function beep(freq=440,duration=120,type="sine",volume=0.03){ try{ const ctx=new(window.AudioContext||window.webkitAudioContext)(); const osc=ctx.createOscillator(); const gain=ctx.createGain(); osc.type=type; osc.frequency.value=freq; gain.gain.value=volume; osc.connect(gain); gain.connect(ctx.destination); osc.start(); setTimeout(()=>{osc.stop();ctx.close();},duration);}catch(e){} }
function shuffleArray(array){ for(let i=array.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [array[i],array[j]]=[array[j],array[i]]; } }
function currentScenario(){ return scenariosData[state.currentIndex]; }
function getScenarioTime(sc){ return Number(sc.time || configData.globalTime || 60); }
function calcAccuracy(){ if(!state.history.length) return 0; const ok=state.history.filter(h=>h.isCorrect).length; return Math.round((ok/state.history.length)*100); }
function saveRanking(){ const ranking=loadRanking(); ranking.push({ name:state.playerName||"Analista", score:state.score, date:new Date().toLocaleString("pt-BR"), accuracy:calcAccuracy() }); ranking.sort((a,b)=>b.score-a.score); saveRankingList(ranking.slice(0,20)); }
function levelStats(){ return ["N1","N2","N3"].map(level=>{ const total=state.history.filter(h=>h.correct===level).length; const ok=state.history.filter(h=>h.correct===level&&h.isCorrect).length; return {level,total,ok,percent:total?Math.round((ok/total)*100):0}; }); }
function difficultyStats(){ return ["Fácil","Médio","Difícil","Crítico"].map(label=>{ const total=state.history.filter(h=>h.difficulty===label).length; const ok=state.history.filter(h=>h.difficulty===label&&h.isCorrect).length; return {label,total,ok,percent:total?Math.round((ok/total)*100):0}; }); }
function certificateStatus(){ return state.score >= Number(configData.passingScore||300) ? "APROVADO" : "EM DESENVOLVIMENTO"; }
function clearTimer(){ if(state.timer){ clearInterval(state.timer); state.timer=null; } }
function updateTimerUI(){ const el=document.getElementById("timerValue"); if(el) el.textContent=state.timeLeft; }
function startTimer(){ clearTimer(); const sc=currentScenario(); state.timeLeft=getScenarioTime(sc); updateTimerUI(); state.timer=setInterval(()=>{ state.timeLeft -= 1; updateTimerUI(); if(sc.critical && state.timeLeft<=5 && state.timeLeft>0) beep(900,80,"square",0.025); if(state.timeLeft<=0){ clearTimer(); if(!state.showResult){ state.selectedLevel="Tempo esgotado"; state.showResult=true; state.combo=0; state.history.push({id:sc.id,title:sc.title,chosen:"Tempo esgotado",correct:sc.correctLevel,isCorrect:false,difficulty:sc.difficulty}); render(); } } },1000); }
function startGame(){ const playerInput=document.getElementById("playerName"); state.playerName=(playerInput&&playerInput.value.trim().slice(0,80))||"Analista"; scenariosData=[...loadScenarios()]; shuffleArray(scenariosData); state.screen="game"; state.currentIndex=0; state.selectedLevel=null; state.showResult=false; state.score=0; state.combo=0; state.history=[]; state.timeLeft=getScenarioTime(currentScenario()); render(); startTimer(); }
function chooseLevel(level){ if(state.showResult) return; state.selectedLevel=level; state.showResult=true; clearTimer(); const sc=currentScenario(); const isCorrect=level===sc.correctLevel; if(isCorrect){ const gained=Number(sc.score||10)+state.combo*2+state.timeLeft; state.score += gained; state.combo +=1; } else { state.combo=0; } state.history.push({id:sc.id,title:sc.title,chosen:level,correct:sc.correctLevel,isCorrect,difficulty:sc.difficulty}); render(); }
function nextScenario(){ if(state.screen!=="game" || !state.showResult) return; if(state.currentIndex<scenariosData.length-1){ state.currentIndex +=1; state.selectedLevel=null; state.showResult=false; state.timeLeft=getScenarioTime(currentScenario()); render(); startTimer(); } else { state.screen="summary"; saveRanking(); clearTimer(); render(); } }
function restartGame(){ clearTimer(); state.screen="intro"; state.currentIndex=0; state.selectedLevel=null; state.showResult=false; state.score=0; state.combo=0; state.history=[]; render(); }
function printReport(){ window.print(); }
function choiceClass(level){ const sc=currentScenario(); if(!state.showResult) return ""; if(sc.correctLevel===level) return "correct"; if(state.selectedLevel===level) return "wrong"; return "dim"; }
function renderHeader(){ return `
<header class="topbar">
<div class="container"><div class="hero">
<div><div class="badge">Treinamento Corporativo • Service Desk</div>
<h1>${escapeHtml(configData.gameName)}</h1>
<p>Treine decisões de N1, N2 e N3 com cenários progressivos, incidentes críticos, pontuação por desempenho e dashboard final do analista.</p></div>
<div class="score-grid"><div class="score-box">
<div class="label">Pontuação</div><div class="value">${state.score}</div></div><div class="score-box">
<div class="label">Combo</div><div class="value">${state.combo}</div></div>
<div class="score-box"><div class="label">Fase</div>
<div class="value">${state.screen==="game"?state.currentIndex+1:state.screen==="summary"?scenariosData.length:0}/${scenariosData.length}</div></div>
<div class="score-box"><div class="label">Analista</div>
<div class="value" style="font-size:18px">${escapeHtml(state.playerName||"—")}</div></div></div></div></div></header>`; }
function renderIntro(){
  return `
  <main class="container fade-in">
    <div class="grid grid-2">

      <!-- ESQUERDA -->
      <section class="card card-pad">
        <h2 class="title-lg">Treinamento corporativo interativo</h2>

        <div class="grid grid-3 mt-20">

          <div class="info-box blue">
            <div class="title-sm">🎧 N1 resolve</div>
            <div class="small">
              Casos simples, padronizados e remotos, como senha, dúvida,
              acessos e erros básicos orientados por script.
            </div>
          </div>

          <div class="info-box amber">
            <div class="title-sm">🛠️ N2 presencial</div>
            <div class="small">
              Quando o atendimento depende de presença física, troca de peça,
              verificação local ou suporte técnico em bancada/unidade.
            </div>
          </div>

          <div class="info-box red">
            <div class="title-sm">🧠 N3 especializado</div>
            <div class="small">
              Falhas de servidor, banco de dados, rede central, segurança,
              e incidentes críticos.
            </div>
          </div>

          <div class="info-box">
            <div class="title-sm">🧩 Dificuldade progressiva</div>
            <div class="small">
              O treinamento começa com cenários simples e evolui para
              incidentes complexos e críticos.
            </div>
          </div>

          <div class="info-box green">
            <div class="title-sm">📊 Dashboard final</div>
            <div class="small">
              Veja desempenho por nível, dificuldade, percentual de acerto
              e ranking do analista.
            </div>
          </div>

          <div class="info-box red">
            <div class="title-sm">🚨 Tempo de resposta</div>
            <div class="small">
              Cada cenário tem um tempo configurável.
            </div>
          </div>

        </div>

        <div class="highlight mt-20">
          <strong>Objetivo:</strong><br>
          Treinar o analista de Service Desk para classificar corretamente
          chamados: resolver no N1, escalar para N2 presencial ou acionar N3,
          mantendo qualidade, rapidez e decisão técnica.
        </div>
      </section>

      <!-- DIREITA -->
      <aside class="card card-pad">
        <h2 class="title-lg">Iniciar missão</h2>

        <input id="playerName" class="input mt-12"
          placeholder="Apelido fictício (opcional)" maxlength="80" value="${escapeHtml(state.playerName || "")}" />

       <div class="row mt-20 no-print"><button class="btn btn-primary" onclick="startGame()">Começar treinamento</button>
<button class="btn btn-dark" onclick="openAdmin()">Editor local</button>
</div>
        <div class="mt-20 small">
          <strong>Regras rápidas:</strong>
          <ul>
            <li>${scenariosData.length} cenários misturados (N1, N2, N3)</li>
            <li>Pontuação com bônus por tempo e combo</li>
            <li>No final, você pode imprimir/exportar o relatório.</li>
          </ul>
        </div>
      </aside>

    </div>
  </main>
  `;
}
function renderGame(){ const sc=currentScenario(); const percent=Math.round(((state.currentIndex+1)/scenariosData.length)*100); return `<main class="container fade-in"><div class="progress-head"><span>Progresso</span><span>${state.currentIndex+1} de ${scenariosData.length}</span></div><div class="progress"><div style="width:${percent}%"></div></div><div class="grid grid-2 mt-20"><section class="card card-pad ${sc.critical?'glow':''}"><div class="scenario-head"><div><div class="pill">Canal: ${escapeHtml(sc.channel)}</div><div class="pill">Dificuldade: ${escapeHtml(sc.difficulty)}</div>${sc.critical?'<div class="pill pill-critical">🚨 Incidente crítico</div>':''}<h2 class="title-lg">${escapeHtml(sc.title)}</h2><div class="text-muted">Solicitante: ${escapeHtml(sc.user)}</div></div><div class="row"><div class="value-box"><div class="v1">Pontos</div><div class="v2">+${sc.score}</div></div><div class="value-box"><div class="v1">Tempo</div><div class="v2" id="timerValue">${state.timeLeft}</div></div></div></div><div class="highlight mt-20"><div class="small">${escapeHtml(sc.description)}</div></div><div class="grid grid-3 mt-20">${sc.clues.map(c=>`<div class="info-box ${sc.critical?'red':'blue'}"><div class="small">${escapeHtml(c)}</div></div>`).join("")}</div><div class="choice-grid mt-20"><button class="choice ${choiceClass("N1")}" onclick="chooseLevel('N1')"><div class="c-emoji">🎧</div><div class="c-title">N1</div><div class="c-desc">Remoto e padronizado.</div></button><button class="choice ${choiceClass("N2")}" onclick="chooseLevel('N2')"><div class="c-emoji">🛠️</div><div class="c-title">N2</div><div class="c-desc">Presencial e técnico local.</div></button><button class="choice ${choiceClass("N3")}" onclick="chooseLevel('N3')"><div class="c-emoji">🧠</div><div class="c-title">N3</div><div class="c-desc">Especializado e crítico.</div></button></div></section><aside class="grid"><section class="card card-pad"><div class="title-md">Guia rápido</div><div class="info-box blue"><div class="small">N1: senha, dúvida, acesso, correção simples.</div></div><div class="info-box amber mt-12"><div class="small">N2: equipamento, cabo, monitor, visita técnica.</div></div><div class="info-box red mt-12"><div class="small">N3: servidor, banco, AD, firewall, segurança.</div></div></section>${state.showResult?`<section class="result ${state.selectedLevel===sc.correctLevel?'success':'fail'} fade-in"><div class="title-md">${state.selectedLevel===sc.correctLevel?"Decisão correta":"Decisão incorreta"}</div><div class="small">${escapeHtml(sc.reason)}</div><div class="title-sm mt-16">Etapas sugeridas</div><ol class="list">${sc.steps.map(v=>`<li>${escapeHtml(v)}</li>`).join("")}</ol><div class="tags mt-16">${sc.examples.map(v=>`<span class="tag">${escapeHtml(v)}</span>`).join("")}</div><button class="btn btn-dark mt-20" onclick="nextScenario()">${state.currentIndex<scenariosData.length-1?"Próxima fase":"Ver dashboard final"}</button></section>`:""}</aside></div><div class="footer-note">${escapeHtml(configData.footerText)}</div></main>`; }
function renderSummary(){ const level=levelStats(); const diff=difficultyStats(); const ranking=loadRanking(); const passed=certificateStatus(); return `<main class="container fade-in"><div class="grid grid-2"><section class="card card-pad"><div class="title-lg">Dashboard final</div><div class="dash-grid"><div class="dash-card"><div class="small text-muted">Pontuação</div><div class="title-lg">${state.score}</div></div><div class="dash-card"><div class="small text-muted">Acurácia</div><div class="title-lg">${calcAccuracy()}%</div></div><div class="dash-card"><div class="small text-muted">Cenários</div><div class="title-lg">${state.history.length}</div></div><div class="dash-card"><div class="small text-muted">Status</div><div class="title-sm">${passed}</div></div></div><div class="title-md mt-24">Desempenho por nível</div>${level.map(item=>`<div class="mt-12"><div class="row between"><strong>${item.level}</strong><span class="small">${item.ok}/${item.total} • ${item.percent}%</span></div><div class="bar"><div style="width:${item.percent}%"></div></div></div>`).join("")}<div class="title-md mt-24">Desempenho por dificuldade</div>${diff.map(item=>`<div class="mt-12"><div class="row between"><strong>${item.label}</strong><span class="small">${item.ok}/${item.total} • ${item.percent}%</span></div><div class="bar"><div style="width:${item.percent}%;background:linear-gradient(90deg,#8b5cf6,#1f5ed6)"></div></div></div>`).join("")}<div class="row mt-24 no-print"><button class="btn btn-primary" onclick="restartGame()">Jogar novamente</button><button class="btn btn-soft" onclick="printReport()">Exportar / Imprimir</button></div></section><section class="card card-pad"><div class="title-md">Ranking local</div>${ranking.length?ranking.map((r,i)=>`<div class="ranking-item"><div><strong>#${i+1}</strong> ${escapeHtml(r.name)} <span class="small">• ${r.accuracy}%</span></div><div><strong>${r.score} pts</strong></div></div>`).join(""):'<div class="small">Sem ranking salvo.</div>'}</section></div><div class="certificate mt-24"><h3>Certificado de Participação</h3><div class="small">Treinamento corporativo de triagem e escalonamento</div><div class="name">${escapeHtml(state.playerName||"Analista")}</div><div class="small">Concluiu a plataforma <strong>${escapeHtml(configData.gameName)}</strong> com pontuação <strong>${state.score}</strong> e acurácia <strong>${calcAccuracy()}%</strong>.</div><div class="small mt-8">Resultado: <strong>${passed}</strong> • Nota mínima configurada: <strong>${configData.passingScore}</strong></div></div><div class="footer-note">${escapeHtml(configData.footerText)}</div></main>`; }
