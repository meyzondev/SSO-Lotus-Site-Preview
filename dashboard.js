const words=new Map(`
profile|Perfil|Perfil|Profile|个人资料|Profil|Profilo
wallet|Carteira|Cartera|Wallet|钱包|Portefeuille|Portafoglio
daily|Recompensa diária|Recompensa diaria|Daily reward|每日奖励|Récompense quotidienne|Premio giornaliero
invite|Indicações|Invitaciones|Referrals|邀请|Parrainage|Inviti
coupon|Cupom|Cupón|Coupon|优惠码|Code promo|Coupon
ticket|Chamado|Consulta|Ticket|工单|Ticket|Ticket
ranking|Hall da fama|Clasificación|Hall of fame|排行榜|Classement|Classifica
quests|Conquistas|Logros|Achievements|成就|Succès|Obiettivi
events|Eventos|Eventos|Events|活动|Événements|Eventi
mail|Notificações|Notificaciones|Notifications|通知|Notifications|Notifiche
read|Marcar como lidas|Marcar como leídas|Mark as read|标为已读|Tout marquer comme lu|Segna come lette
badge|Insígnia|Insignia|Badge|徽章|Insigne|Distintivo
main|Personagem principal|Personaje principal|Main character|主角色|Personnage principal|Personaggio principale
show|Exibir meu personagem e nível no ranking local|Mostrar personaje y nivel en la clasificación local|Show my character and level on the local leaderboard|在本地排行榜显示角色和等级|Afficher mon personnage et son niveau au classement local|Mostra personaggio e livello nella classifica locale
save|Salvar|Guardar|Save|保存|Enregistrer|Salva
saved|Concluído|Completado|Completed|已完成|Terminé|Completato
copy|Copiar|Copiar|Copy|复制|Copier|Copia
copied|Copiado|Copiado|Copied|已复制|Copié|Copiato
invalid|Confira os dados|Revisa los datos|Check your input|请检查输入|Vérifiez les données|Controlla i dati
days|Dias de conta|Días de cuenta|Account age in days|注册天数|Ancienneté en jours|Giorni di iscrizione
login|Acesso|Acceso|Sign-in|登录|Connexion|Accesso
last|Último acesso|Último acceso|Last sign-in|上次登录|Dernière connexion|Ultimo accesso
local|Portal local|Portal local|Local portal|本地门户|Portail local|Portale locale
claim|Resgatar|Canjear|Claim|领取|Réclamer|Riscatta
claimed|Já resgatado|Ya canjeado|Already claimed|已领取|Déjà reçu|Già riscattato
today|5 Stars por dia · 50 no 7º dia consecutivo · Brasília|5 Stars al día · 50 el séptimo día consecutivo · Brasilia|5 Stars daily · 50 on day 7 in a row · Brasília time|每日 5 Stars，连续七天奖励 50 · 巴西利亚时间|5 Stars par jour · 50 au 7e jour consécutif · Brasília|5 Stars al giorno · 50 il settimo giorno consecutivo · Brasilia
badCoupon|Cupom inválido ou já usado|Cupón inválido o usado|Invalid or used code|无效或已使用|Code invalide ou utilisé|Codice non valido o usato
ref|Cada novo cadastro por este link dá 25 Stars de teste para ambos. Funciona só neste computador.|Cada registro por este enlace da 25 Stars de prueba a ambos. Solo en este equipo.|Each signup gives both accounts 25 test Stars. This link only works on this computer.|每次注册双方获 25 测试 Stars。链接仅限本机。|Chaque inscription offre 25 Stars fictives aux deux comptes. Lien limité à cet ordinateur.|Ogni iscrizione dà a entrambi 25 Stars di prova. Solo su questo computer.
send|Envio|Envío|Transfer|转账|Envoi|Invio
first|Primeiro envio|Primer envío|First transfer|首次转账|Premier envoi|Primo invio
date|Data e hora|Fecha y hora|Date and time|日期时间|Date et heure|Data e ora
details|Comprovante|Recibo|Receipt|凭证|Reçu|Ricevuta
amount|Quantidade|Cantidad|Amount|数量|Montant|Quantità
status|Estado|Estado|Status|状态|Statut|Stato
open|Aberto|Abierto|Open|待处理|Ouvert|Aperto
closed|Fechado|Cerrado|Closed|已关闭|Fermé|Chiuso
answered|Respondido|Respondido|Answered|已回复|Répondu|Risposto
close|Fechar|Cerrar|Close|关闭|Fermer|Chiudi
reply|Responder|Responder|Reply|回复|Répondre|Rispondi
subject|Assunto|Asunto|Subject|主题|Sujet|Oggetto
text|Mensagem|Mensaje|Message|消息|Message|Messaggio
new|Abrir chamado local|Crear consulta local|Open local ticket|新建本地工单|Ouvrir un ticket local|Apri ticket locale
team|Equipe local|Equipo local|Local team|本地团队|Équipe locale|Team locale
pin|PIN de envio · 6 dígitos|PIN de envío · 6 dígitos|Transfer PIN · 6 digits|转账密码 · 6 位|PIN de transfert · 6 chiffres|PIN di invio · 6 cifre
badPin|PIN incorreto|PIN incorrecto|Wrong PIN|PIN 错误|PIN incorrect|PIN errato
devices|Sessões ativas|Sesiones activas|Active sessions|活跃会话|Sessions actives|Sessioni attive
current|Esta sessão|Esta sesión|This session|当前会话|Cette session|Questa sessione
revoke|Encerrar outras sessões|Cerrar otras sesiones|End other sessions|退出其他会话|Fermer les autres sessions|Chiudi altre sessioni
password|Senha alterada|Contraseña cambiada|Password changed|密码已修改|Mot de passe modifié|Password modificata
setup|Configurar autenticador|Configurar autenticador|Set up authenticator|设置验证器|Configurer l’authentificateur|Configura autenticatore
enable|Ativar 2FA|Activar 2FA|Enable 2FA|启用双重验证|Activer 2FA|Attiva 2FA
disable|Desativar 2FA|Desactivar 2FA|Disable 2FA|停用双重验证|Désactiver 2FA|Disattiva 2FA
code|Código 2FA ou recuperação|Código 2FA o recuperación|2FA or recovery code|验证码或恢复码|Code 2FA ou de secours|Codice 2FA o recupero
optional|Se ativado|Si está activo|If enabled|如已启用|Si activé|Se attivo
otpError|Use um código novo do autenticador|Usa un código nuevo|Use a fresh authenticator code|请输入新验证码|Utilisez un nouveau code|Usa un nuovo codice
secret|Adicione esta chave manualmente no aplicativo autenticador|Añade esta clave en tu autenticador|Enter this key manually in your authenticator|请在验证器中手动输入密钥|Ajoutez cette clé dans votre application|Inserisci questa chiave nell’autenticatore
recovery|Guarde agora o código de recuperação de uso único|Guarda el código de recuperación de un solo uso|Save your single-use recovery code now|请立即保存一次性恢复码|Conservez ce code de secours à usage unique|Salva il codice di recupero monouso
empty|Sem registros|Sin registros|No records|没有记录|Aucun résultat|Nessun dato
demo|Simulação local|Simulación local|Local simulation|本地模拟|Simulation locale|Simulazione locale
boss|Desafio dos chefes|Desafío de jefes|Boss challenge|首领挑战|Défi des boss|Sfida dei boss
arena|Torneio da arena|Torneo de arena|Arena tournament|竞技场比赛|Tournoi d’arène|Torneo dell’arena
power|Poder|Poder|Power|战力|Puissance|Potenza
bag|Mochila|Mochila|Inventory|背包|Inventaire|Inventario
`.trim().split('\n').map(line=>{const [key,...values]=line.split('|');return [key,values]}))
const w=k=>words.get(k)?.[lang]??t(k)
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const date=ts=>ts?new Date(ts).toLocaleString(locales[lang],{dateStyle:'short',timeStyle:'short'}):'—'
const badges=['✦','☽','♛','✵']
const submit=(action,fields='',caption=action)=>`<form data-op="${action}">${fields}<button class="gold">${w(caption)}</button></form>`
const input=(key,name=key,extra='')=>`<label>${w(key)}<input required name="${name}" ${extra}></label>`
const hidden=(key,id)=>`<input type="hidden" name="${key}" value="${id}">`
const copy=value=>`<button type="button" class="link" data-copy="${safe(value)}">${w('copy')} ID</button>`
const pagesExtra=['profile','bag','wallet','daily','coupon','invite','ranking','quests','events','mail']

function receipts(list){
 if(!list.length)return `<div class="blank">✧ &nbsp; ${t('Nenhum envio encontrado.')} <a class="link" href="#stars">${w('first')} →</a></div>`
 const times=new Map(user.journal.filter(x=>x.kind==='send').map(x=>[x.ref,x.ts]))
 return '<div class="ledger">'+list.map(x=>`<details><summary><span>${date(times.get(x.ref))}</span><strong>${x.name}</strong><b>− ${num(x.amount)} Stars</b><span class="ok">✓ ${w('saved')}</span></summary><div>${w('details')} · ${w('demo')}<br><code>${safe(x.ref)}</code> ${copy(x.ref)}</div></details>`).join('')+'</div>'
}
const box=(title,body)=>'<article><h3>'+w(title)+'</h3>'+body+'</article>'
const eventList=()=>box('events','<p>'+w('demo')+' · Brasília</p>'+['boss','arena'].map((k,i)=>'<div class="row record"><b>'+w(k)+'</b>'+new Date((Math.floor((Date.now()-10800000)/604800000)*7+7+i)*86400000+82800000).toLocaleDateString(locales[lang],{timeZone:'America/Sao_Paulo'})+' · 20:00</div>').join(''))
const rankList=entries=>box('ranking',entries.map((h,i)=>`<div class="row record"><span>✦ ${i+1}　 ${safe(h.name)}</span><b>${w('Nível')} ${h.level}</b></div>`).join('')||w('empty'))
function decorate(pages,hero){
 const u=user
 const list=items=>items.length?items.map(x=>`<div class="row record"><span>${w(x.kind)} ${x.amount?'<b>'+ (x.amount>0?'+':'')+num(x.amount)+' Stars</b>':''}</span><time>${date(x.ts)}</time></div>`).join(''):'<p>'+w('empty')+'</p>'

 const daily=`<div class="week">${Array.from({length:7},(_,i)=>'<span class="'+(i<u.streak?'earned':'')+'">'+(i<u.streak?'✓':i+1)+'</span>').join('')}</div><p>${w('today')}</p>${u.claimed?'<span class="ok">✓ '+w('claimed')+'</span>':submit('daily','','claim')}`
 const last=u.journal.filter(x=>x.kind==='login')[1]||u.journal.find(x=>x.kind==='login')
 const age=u.created?Math.floor((Date.now()-u.created)/86400000):'—'
 const security=`<div class="row"><span>${w('last')} · ${date(last?.ts)}</span><span>127.0.*.*</span></div><p>PIN ${u.pin?'✓':'—'}　 2FA ${u.otp?'✓':'—'}　 ·　 ${w('devices')} ${u.devices.length}</p>`
 const stats=[['wallet','✦ '+num(u.balance)+' Stars'],['Personagens',u.heroes.length],['days',age]]
 pages.conta='<div class="stats">'+stats.map(([k,v])=>`<a href="#${k==='days'?'profile':k==='Personagens'?'personagens':k}">${w(k)}<strong>${v}</strong></a>`).join('')+'</div>'+pages.conta+'<div class="duo">'+box('daily',daily)+box('Segurança',security+'<a class="link" href="#seguranca">'+w('Segurança')+' →</a>')+'</div>'
 if(hero){
   const xp=[78,42,19][u.heroes.indexOf(hero)%3]
   const progress=`<p>XP · ${xp}%　 /　 ${w('Nível')} ${hero.level+1}</p><progress value="${xp}" max="100"></progress><p>${w('power')} · ${num(hero.level*1842)}　 ·　 ${w('demo')}</p>`
   for(const key of ['conta','personagens'])pages[key]=pages[key].replace('</b></div>','</b>'+progress+'</div>')
 }
 pages.profile=box('profile',submit('profile',`<label>${w('main')}<select name="main">${u.heroes.map(h=>`<option value="${h.id}" ${h.id===u.main?'selected':''}>${h.name}</option>`).join('')}</select></label><fieldset><legend>${w('badge')}</legend>${badges.map((b,i)=>`<label><input type="radio" name="badge" value="${i}" ${i===(u.badge||0)?'checked':''}>${b}</label>`).join('')}</fieldset><label class="opt"><input type="checkbox" name="rank" ${u.rank?'checked':''}>${w('show')}</label>`,'save'))
 pages.bag=box('bag',`<p>${w('badge')} · ${w('demo')}</p><div class="badges">${badges.join('　')}</div><a href="#profile" class="link">${w('profile')} →</a>`)
 pages.wallet=box('wallet',`<h2 class="balance">✦ ${num(u.balance)} Stars</h2><a href="#stars" class="gold">${w('Enviar Stars')}</a> <a href="#coupon" class="link">${w('coupon')}</a>`)+box('Histórico',list(u.journal.filter(x=>x.amount)))
 pages.daily=box('daily',daily)
 pages.coupon=box('coupon',u.coupon?w('claimed'):submit('coupon',input('coupon','coupon','placeholder="LOTUS50"')+'<p>'+w('demo')+' · LOTUS50 · +50 Stars</p>','claim'))
 const url=location.href.split('#')[0]+'?ref='+u.login+'#cadastro'
 pages.invite=box('invite',`<p>${w('ref')}</p><code>${url}</code>${copy(url).replace(' ID','')}<h3>${w('invite')} · ${u.invites}</h3>`)
 pages.ranking=rankList(u.ranking)+box('profile','<a href="#profile" class="link">'+w('show')+' →</a>')
 const quests=[['first',u.history.length>0],['coupon',u.coupon],['invite',u.invites>0],['daily',u.streak===7],['enable',u.otp]]
 pages.quests=box('quests',quests.map(([k,v])=>'<div class="record">'+(v?'✓':'◇')+'　'+w(k)+'</div>').join(''))
 pages.events=eventList()
 pages.mail=box('mail',submit('read')+list(u.journal))
 const current=password(t('Senha atual'),'current')
 const code=input('code','code','autocomplete="one-time-code"')
 pages.seguranca=box('Segurança',security)+pages.seguranca+box('pin',submit('pin',current+input('pin','pin','type="password" inputmode="numeric" pattern="[0-9]{6}"')+(u.otp?code:''),'save'))+
 box('2FA',u.setup?'<p>'+w('secret')+'</p><code>'+u.setup+'</code>'+submit('enable',code):u.otp?submit('disable',current+code):submit('setup',current))+
 box('devices',u.devices.map(v=>`<div class="row record">${v.agent} · ${date(v.ts)} ${v.current?w('current'):submit('revoke',hidden('device',v.device),'Sair')}</div>`).join('')+submit('revoke'))+
 box('Histórico',list(u.journal.filter(x=>['login','password','pin','enable','disable','revoke'].includes(x.kind))))
 if(u.recovery)pages.seguranca=box('recovery','<code>'+u.recovery+'</code>')+pages.seguranca
 const message='<label>'+w('text')+'<textarea required maxlength="600" name="text"></textarea></label>'
 pages.ajuda=box('ticket',submit('ticket',input('subject','title','maxlength="80"')+message,'new'))+u.tickets.map(r=>box('ticket',`<details><summary>#${r.id} · ${safe(r.title)} · ${w(r.state)}</summary>${r.thread.map(m=>'<p><b>'+(m.staff?w('team'):u.login)+'</b> · '+date(m.ts)+'<br>'+safe(m.text)+'</p>').join('')}${r.state==='closed'?'':submit('reply',hidden('ticket',r.id)+message)+submit('close',hidden('ticket',r.id))}</details>`)).join('')+pages.ajuda
}
function bindDashboard(){
 for(const form of root.querySelectorAll('form[data-op]'))form.onsubmit=task(async()=>{
   const data=Object.fromEntries(new FormData(form))
   for(const k of ['badge','main','ticket'])if(k in data)data[k]=Number(data[k])
   user=await api(form.dataset.op,data)
   if(form.dataset.op==='profile')selected=user.main
   flash=w('saved')
   render()
   window.scrollTo(0,0)
 })
}
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-copy]')
 if(el){
   try{await navigator.clipboard.writeText(el.dataset.copy);el.textContent=w('copied')}
   catch{el.textContent=el.dataset.copy}
 }
})

