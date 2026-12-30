const languages=['Português','Español','English','简体中文','Français','Italiano']
const locales=['pt-BR','es-ES','en-US','zh-CN','fr-FR','it-IT']
const lang=Math.max(0,locales.indexOf(localStorage.getItem('lotus.locale')))
document.documentElement.lang=locales[lang]
const messages=new Map(`
Início|Inicio|Home|首页|Accueil|Home
Sobre|Acerca de|About|关于|À propos|Chi siamo
Ranking|Clasificación|Rankings|排行榜|Classement|Classifica
Eventos|Eventos|Events|活动|Événements|Eventi
Comunidade|Comunidad|Community|社区|Communauté|Comunità
Encontre sua próxima aventura|Encuentra tu próxima aventura|Find your next adventure|开启下一场冒险|Trouvez votre prochaine aventure|Trova la tua prossima avventura
Confira os próximos desafios e combine horários com seus aliados.|Consulta los próximos desafíos y coordina horarios con tus aliados.|Check upcoming challenges and plan with your allies.|查看即将到来的挑战，与队友安排时间。|Consultez les prochains défis et organisez-vous avec vos alliés.|Scopri le prossime sfide e organizzati con gli alleati.
Conheça os personagens em destaque no Hall da Fama.|Descubre los personajes destacados en la clasificación.|Meet the characters in the Hall of Fame.|查看排行榜上的角色。|Découvrez les personnages en tête du classement.|Scopri i personaggi in cima alla classifica.
Tire dúvidas e abra um chamado com a equipe.|Resuelve dudas y abre una consulta con el equipo.|Find answers and open a support ticket.|查看常见问题并提交工单。|Trouvez des réponses et ouvrez un ticket.|Trova risposte e apri un ticket di assistenza.
Apenas personagens com participação autorizada.|Solo personajes inscritos voluntariamente.|Only characters opted into the ranking appear here.|仅显示自愿参与排名的角色。|Seuls les personnages inscrits volontairement sont affichés.|Solo i personaggi iscritti volontariamente.
Download|Descargas|Download|下载|Téléchargement|Download
Doações|Donaciones|Donations|捐赠|Dons|Donazioni
Área de membros|Área de miembros|Member area|会员中心|Espace membre|Area membri
Sair|Salir|Sign out|退出|Déconnexion|Esci
Idioma|Idioma|Language|语言|Langue|Lingua
Minha conta|Mi cuenta|My account|我的账户|Mon compte|Il mio account
Criar conta|Crear cuenta|Sign up|注册|Créer un compte|Registrati
Desperte seu|Despierta tu|Awaken your|唤醒你的|Éveillez votre|Risveglia il tuo
Cosmo.|Cosmos.|Cosmos.|小宇宙。|Cosmos.|Cosmo.
Vista sua armadura, reúna seus aliados e enfrente os desafios do Santuário em SSO Games Lotus.|Ponte la armadura, reúne a tus aliados y afronta los desafíos del Santuario en SSO Games Lotus.|Don your armor, rally your allies and face the trials of Sanctuary in SSO Games Lotus.|穿上圣衣，集结伙伴，在 SSO Games Lotus 中迎接圣域的挑战。|Revêtez votre armure, rassemblez vos alliés et affrontez les épreuves du Sanctuaire dans SSO Games Lotus.|Indossa l’armatura, raduna gli alleati e affronta le sfide del Santuario in SSO Games Lotus.
Baixar cliente|Descargar|Get client|下载客户端|Télécharger|Scarica
O UNIVERSO LOTUS|EL UNIVERSO LOTUS|THE LOTUS UNIVERSE|莲花世界|L’UNIVERS LOTUS|L’UNIVERSO LOTUS
Seu caminho até as estrelas|Tu camino a las estrellas|Your path to the stars|通往星辰之路|Votre chemin vers les étoiles|La tua strada verso le stelle
Personagens|Personajes|Characters|角色|Personnages|Personaggi
Escolha seu estilo de combate e desenvolva suas habilidades ao longo da jornada.|Elige tu estilo de combate y mejora tus habilidades en el camino.|Choose your fighting style and hone your skills along the way.|选择战斗风格，在旅途中提升技能。|Choisissez votre style de combat et perfectionnez vos compétences au fil du voyage.|Scegli il tuo stile di combattimento e affina le tue abilità lungo il cammino.
Desafios em grupo|Desafíos en grupo|Group challenges|团队挑战|Défis en groupe|Sfide di gruppo
Entre em instâncias com seus aliados, enfrente chefes e conquiste recompensas.|Explora instancias con tus aliados, derrota a los jefes y consigue recompensas.|Enter dungeons with allies, defeat bosses and earn rewards.|与伙伴一起挑战副本，击败首领，赢取奖励。|Explorez les instances avec vos alliés, battez les boss et gagnez des récompenses.|Esplora le istanze con gli alleati, sconfiggi i boss e ottieni ricompense.
Armaduras|Armaduras|Armor|圣衣|Armures|Armature
Combine equipamentos e aprimore sua proteção para as próximas batalhas.|Combina equipo y mejora tu defensa para las próximas batallas.|Combine gear and strengthen your defenses for the battles ahead.|搭配装备，提升防御，迎接下一场战斗。|Combinez vos équipements et renforcez votre défense pour les prochains combats.|Combina gli equipaggiamenti e rafforza le difese per le prossime battaglie.
Cliente para Windows|Cliente para Windows|Windows client|Windows 客户端|Client Windows|Client Windows
Extraia o pacote completo em uma pasta nova. Abra LotusLauncher.exe e aguarde a verificação dos arquivos antes de jogar.|Extrae todo en una carpeta nueva. Abre LotusLauncher.exe y espera la verificación antes de jugar.|Extract the complete package into a new folder. Open LotusLauncher.exe and wait for file verification before playing.|将完整安装包解压到新文件夹。打开 LotusLauncher.exe，等待文件验证完成后再开始游戏。|Extrayez le paquet complet dans un nouveau dossier. Ouvrez LotusLauncher.exe et attendez la vérification des fichiers avant de jouer.|Estrai il pacchetto in una nuova cartella. Apri LotusLauncher.exe e attendi la verifica dei file prima di giocare.
Download público em breve|Descarga pública próximamente|Public download coming soon|即将开放下载|Téléchargement public à venir|Download pubblico in arrivo
APOIE O PROJETO|APOYA EL PROYECTO|SUPPORT THE PROJECT|支持项目|SOUTENIR LE PROJET|SOSTIENI IL PROGETTO
Seu apoio ajuda a manter o servidor e o desenvolvimento do jogo. Os pagamentos ainda não estão disponíveis.|Tu apoyo mantiene el servidor y el desarrollo del juego. Los pagos aún no están disponibles.|Your support helps keep the server running and funds game development. Payments are not available yet.|您的支持有助于服务器维护和游戏开发。暂未开放支付。|Votre soutien finance le serveur et le développement du jeu. Les paiements ne sont pas encore disponibles.|Il tuo sostegno aiuta a mantenere il server e sviluppare il gioco. I pagamenti non sono ancora disponibili.
Minhas Stars|Mis Stars|My Stars|我的 Stars|Mes Stars|Le mie Stars
Prévia local de homologação|Vista previa local|Local preview|本地预览|Aperçu local|Anteprima locale
Enviar Stars|Enviar Stars|Send Stars|发送 Stars|Envoyer des Stars|Invia Stars
Histórico|Historial|History|历史记录|Historique|Cronologia
Segurança|Seguridad|Security|安全|Sécurité|Sicurezza
Suporte|Soporte|Support|帮助|Assistance|Assistenza
Mínimo de 10 caracteres|Mínimo 10 caracteres|At least 10 characters|至少 10 个字符|10 caractères minimum|Almeno 10 caratteri
Usuário|Usuario|Username|用户名|Identifiant|Utente
Nome de usuário|Nombre de usuario|Username|用户名|Nom d’utilisateur|Nome utente
Senha|Contraseña|Password|密码|Mot de passe|Password
Confirmar senha|Confirmar contraseña|Confirm password|确认密码|Confirmer le mot de passe|Conferma password
Entrar|Entrar|Sign in|登录|Connexion|Accedi
Já tenho uma conta|Ya tengo cuenta|I already have an account|已有账户|J’ai déjà un compte|Ho già un account
Criar uma conta|Crear una cuenta|Create an account|创建账户|Créer un compte|Crea un account
Portal de teste · Use uma senha fictícia.|Portal de prueba · Usa una contraseña ficticia.|Test portal · Use a dummy password.|测试门户 · 请使用测试密码。|Portail de test · Utilisez un mot de passe fictif.|Portale di prova · Usa una password fittizia.
O acesso ao jogo é separado.|El acceso al juego es independiente.|Game login is separate.|游戏登录独立。|L’accès au jeu est séparé.|L’accesso al gioco è separato.
As senhas são diferentes.|Las contraseñas no coinciden.|Passwords do not match.|密码不一致。|Les mots de passe diffèrent.|Le password non coincidono.
Nenhum envio encontrado.|No hay envíos.|No transfers found.|暂无转账。|Aucun transfert.|Nessun invio.
Personagem|Personaje|Character|角色|Personnage|Personaggio
Nível|Nivel|Level|等级|Niveau|Livello
Nenhum personagem disponível.|No hay personajes.|No characters available.|暂无角色。|Aucun personnage disponible.|Nessun personaggio disponibile.
CARTEIRA DA CONTA|CARTERA DE LA CUENTA|ACCOUNT WALLET|账户钱包|PORTEFEUILLE|PORTAFOGLIO
Disponíveis para seus personagens|Disponibles para tus personajes|Available for your characters|可分配给角色|Disponibles pour vos personnages|Disponibili per i tuoi personaggi
Últimos envios|Últimos envíos|Recent transfers|最近转账|Derniers transferts|Ultimi invii
Ver todos|Ver todos|View all|查看全部|Tout voir|Vedi tutti
Envios para|Envíos a|Transfers to|转账给|Transferts vers|Invii a
SALDO DISPONÍVEL|SALDO DISPONIBLE|AVAILABLE BALANCE|可用余额|SOLDE DISPONIBLE|SALDO DISPONIBILE
Quantidade de Stars|Cantidad de Stars|Number of Stars|Stars 数量|Nombre de Stars|Quantità di Stars
Revisar envio|Revisar envío|Review transfer|核对转账|Vérifier l’envoi|Rivedi invio
É preciso ter saldo e um personagem para enviar Stars.|Necesitas saldo y un personaje.|You need a balance and a character to send Stars.|需要余额和角色才能发送 Stars。|Il faut un solde et un personnage.|Servono saldo e un personaggio.
Filtrar por personagem|Filtrar por personaje|Filter by character|按角色筛选|Filtrer par personnage|Filtra per personaggio
Todos|Todos|All|全部|Tous|Tutti
Alterar senha|Cambiar contraseña|Change password|修改密码|Modifier le mot de passe|Cambia password
A troca encerra as outras sessões deste portal. Use apenas senhas de teste.|El cambio cierra las otras sesiones. Usa solo contraseñas de prueba.|Changing your password ends other sessions. Use test passwords only.|修改密码将结束其他会话。请仅使用测试密码。|Les autres sessions seront fermées. Utilisez un mot de passe de test.|Le altre sessioni saranno chiuse. Usa solo password di prova.
Senha atual|Contraseña actual|Current password|当前密码|Mot de passe actuel|Password attuale
Nova senha|Nueva contraseña|New password|新密码|Nouveau mot de passe|Nuova password
Confirmar nova senha|Confirmar nueva contraseña|Confirm new password|确认新密码|Confirmer le nouveau mot de passe|Conferma nuova password
Salvar senha|Guardar contraseña|Save password|保存密码|Enregistrer|Salva password
Perguntas frequentes|Preguntas frecuentes|Frequently asked questions|常见问题|Questions fréquentes|Domande frequenti
Posso usar esta conta no jogo?|¿Puedo usar esta cuenta en el juego?|Can I use this account in the game?|此账户能用于游戏吗？|Puis-je jouer avec ce compte ?|Posso usare questo account nel gioco?
Por enquanto, ela funciona apenas no portal local.|Solo funciona en el portal local por ahora.|For now it only works on the local portal.|目前仅限本地门户。|Ce compte fonctionne uniquement sur le portail local pour le moment.|Per ora funziona solo sul portale locale.
Como envio Stars?|¿Cómo envío Stars?|How do I send Stars?|如何发送 Stars？|Comment envoyer des Stars ?|Come invio Stars?
Em Enviar Stars, escolha o personagem, informe a quantidade e revise antes de confirmar. Consulte o histórico antes de repetir um envio.|En Enviar Stars, elige personaje y cantidad. Revisa antes de confirmar y consulta el historial antes de repetir.|Under Send Stars, choose a character and amount. Review before confirming and check your history before retrying.|选择发送 Stars，指定角色和数量并核对后确认。重试前请查看历史记录。|Dans Envoyer des Stars, choisissez le personnage et le montant. Vérifiez avant de confirmer et consultez l’historique avant de réessayer.|In Invia Stars scegli personaggio e quantità. Verifica prima di confermare e consulta la cronologia prima di riprovare.
As doações estão disponíveis?|¿Se puede donar?|Can I donate?|可以捐赠吗？|Les dons sont-ils disponibles ?|Posso donare?
Ainda não há pagamentos. Cada cadastro começa com 1.200 Stars fictícias.|Aún no hay pagos. Cada cuenta recibe 1.200 Stars ficticias.|Payments are unavailable. Each account starts with 1,200 simulated Stars.|尚未开放支付。每个账户有 1,200 颗测试 Stars。|Pas encore de paiements. Chaque compte reçoit 1 200 Stars fictives.|Pagamenti non disponibili. Ogni account riceve 1.200 Stars fittizie.
MEMBRO • DEV|MIEMBRO • DEV|MEMBER • DEV|会员 • DEV|MEMBRE • DEV|MEMBRO • DEV
PORTAL DO JOGADOR|PORTAL DEL JUGADOR|PLAYER PORTAL|玩家中心|PORTAIL JOUEUR|PORTALE GIOCATORE
Homologação · Personagens e Stars fictícios|Prueba · Personajes y Stars ficticios|Test environment · Simulated characters and Stars|测试环境 · 角色和 Stars 均为模拟数据|Test · Personnages et Stars fictifs|Test · Personaggi e Stars fittizi
Senha atualizada.|Contraseña actualizada.|Password updated.|密码已更新。|Mot de passe modifié.|Password aggiornata.
Enviar {0} Stars para {1}?|¿Enviar {0} Stars a {1}?|Send {0} Stars to {1}?|向 {1} 发送 {0} Stars？|Envoyer {0} Stars à {1} ?|Inviare {0} Stars a {1}?
Saldo após o envio|Saldo tras el envío|Remaining balance|转账后余额|Solde après envoi|Saldo dopo l’invio
Confirmar envio|Confirmar envío|Confirm transfer|确认发送|Confirmer l’envoi|Conferma invio
Cancelar|Cancelar|Cancel|取消|Annuler|Annulla
Envio confirmado para {0}.|Envío confirmado a {0}.|Transfer to {0} confirmed.|已向 {0} 转账。|Transfert vers {0} confirmé.|Invio a {0} confermato.
Serviço indisponível.|Servicio no disponible.|Service unavailable.|服务不可用。|Service indisponible.|Servizio non disponibile.
Escolha uma nova senha de 10 a 100 caracteres.|Elige otra contraseña de 10 a 100 caracteres.|Choose a new password of 10–100 characters.|新密码需 10 至 100 个字符。|Choisissez un nouveau mot de passe de 10 à 100 caractères.|Scegli una nuova password da 10 a 100 caratteri.
Senha atual incorreta.|Contraseña actual incorrecta.|Incorrect current password.|当前密码错误。|Mot de passe actuel incorrect.|Password attuale errata.
Entre novamente.|Vuelve a entrar.|Sign in again.|请重新登录。|Reconnectez-vous.|Accedi di nuovo.
Use 4 a 20 letras, números ou _ e senha de 10 a 100 caracteres.|Usa 4–20 letras, números o _ y una contraseña de 10–100 caracteres.|Use 4–20 letters, digits or _ and a 10–100 character password.|用户名为 4–20 个英文字母、数字或 _，密码为 10–100 个字符。|Utilisez 4 à 20 lettres, chiffres ou _ et un mot de passe de 10 à 100 caractères.|Usa 4–20 lettere, numeri o _ e una password di 10–100 caratteri.
Aguarde um minuto.|Espera un minuto.|Wait one minute.|请等一分钟。|Patientez une minute.|Attendi un minuto.
Nome indisponível.|Nombre no disponible.|Username unavailable.|用户名不可用。|Identifiant indisponible.|Nome non disponibile.
Usuário ou senha inválidos.|Usuario o contraseña incorrectos.|Invalid username or password.|用户名或密码错误。|Identifiant ou mot de passe incorrect.|Utente o password errati.
Não foi possível concluir. Confira os dados e o saldo.|Revisa los datos y el saldo.|Check your details and balance.|请检查信息和余额。|Vérifiez les données et le solde.|Verifica i dati e il saldo.
Confira o valor e o destino.|Revisa la cantidad y el destino.|Check amount and recipient.|请核对数量和收款人。|Vérifiez le montant et le destinataire.|Verifica quantità e destinatario.
Pedido já utilizado.|Solicitud ya usada.|Request already used.|请求已使用。|Demande déjà utilisée.|Richiesta già usata.
Saldo insuficiente ou personagem indisponível.|Saldo insuficiente o personaje no disponible.|Insufficient balance or unavailable character.|余额不足或角色不可用。|Solde insuffisant ou personnage indisponible.|Saldo insufficiente o personaggio non disponibile.
`.trim().split('\n').map(line=>line.trim().split('|')).map(row=>[row[0],row]))
function t(key,...args){
 return (messages.get(key)?.[lang]??key).replace(/\{(\d+)\}/g,(_,i)=>args[i])
}
const flags=[
 '<rect width="30" height="20" fill="#009739"/><path fill="#ffdf00" d="M2 10 15 2 28 10 15 18Z"/><circle cx="15" cy="10" r="5" fill="#002776"/><path stroke="white" fill="none" d="M10 9Q15 8 20 12"/>',
 '<rect width="30" height="20" fill="#aa151b"/><path fill="#f1bf00" d="M0 5h30v10H0z"/><path fill="#a11" d="M7 8h4v5H7z"/><path stroke="white" d="M6 8v5m6-5v5"/>',
 '<rect width="30" height="20" fill="white"/><path stroke="#b22234" stroke-width="1.54" d="M0 .77h30M0 3.85h30M0 6.93h30M0 10h30M0 13.07h30M0 16.15h30M0 19.23h30"/><rect width="13" height="11" fill="#3c3b6e"/><path stroke="white" stroke-dasharray="1 1" d="M1 2h11M2 4h9M1 6h11M2 8h9M1 10h11"/>',
 '<rect width="30" height="20" fill="#de2910"/><path fill="#ffde00" d="M5 2 7 9 2 5H9L3 9Z M10 2h2v1h-2M13 4h2v1h-2M13 7h2v1h-2M10 10h2v1h-2"/>',
 ...['#002395','#009246'].map(c=>'<rect width="30" height="20" fill="white"/><rect width="10" height="20" fill="'+c+'"/><rect x="20" width="10" height="20" fill="#ed2939"/>')
]
const flag=i=>'<svg aria-hidden="true" width="21" height="14" viewBox="0 0 30 20">'+flags[i]+'</svg>'
const $=s=>document.querySelector(s)
const root=$('#portal')
const num=n=>n.toLocaleString(locales[lang])
let user,selected,flash=''
const tabs={conta:t('Minha conta'),personagens:t('Personagens'),stars:t('Enviar Stars'),historico:t('Histórico'),seguranca:t('Segurança'),ajuda:t('Suporte')}
for(const k of pagesExtra)tabs[k]=w(k)
let latency='…'
function showLatency(ms){
 latency=ms
 const el=$('#latency')
 if(el)el.textContent=ms
}

const demoHeroes=['Aurora','Orion','Lyra'].map((name,i)=>({id:i+1,name,level:[86,52,31][i],stars:0}))
const demoUser={login:'LotusDemo',balance:1200,heroes:demoHeroes,ranking:demoHeroes,devices:[],tickets:[],journal:[],history:[],invites:0,streak:3}
async function api(path){
 if(path==='ranking')return demoHeroes
 if(path==='me')return demoUser
 throw Error(w('demo'))
}
function task(fn){
 return async e=>{
  e.preventDefault()
  const button=e.submitter||e.currentTarget
  button.disabled=true
  $('#status').textContent=''
  try{await fn(e)}catch(err){$('#status').textContent=w(err.message)}
  finally{button.disabled=false}
 }
}
const password=(label,name)=>`<label>${label}<input required type="password" name="${name}" minlength="10" maxlength="100" autocomplete="off" placeholder="${t('Mínimo de 10 caracteres')}"></label>`
function auth(register){
 root.innerHTML=`<div class="gate"><div class="box login">
 <div class="crest"><i></i></div><small>SSO GAMES LOTUS</small>
 <h2>${register?t('Criar conta'):t('Área de membros')}</h2>
 <form><label>${t('Usuário')}<input name="login" required pattern="[a-zA-Z0-9_]{4,20}" placeholder="${t('Nome de usuário')}" autocomplete="username"></label>
 ${password(t('Senha'),'password')}${register?password(t('Confirmar senha'),'confirm'):''}
 ${register?'':'<label>'+w("code")+'<input name="code" autocomplete="one-time-code" placeholder="'+w("optional")+'"></label>'}<button class="gold">${register?t('Criar conta'):t('Entrar')}</button></form>
 <p role="status" id="status"></p><a class="link" href="#${register?'conta':'cadastro'}">${register?t('Já tenho uma conta'):t('Criar uma conta')}</a>
 <p class="hint">${t('Portal de teste · Use uma senha fictícia.')}<br>${t('O acesso ao jogo é separado.')}</p></div></div>`
 $('form').onsubmit=task(async e=>{
  const {login,password,confirm,code}=Object.fromEntries(new FormData(e.target))
  if(register&&password!==confirm)throw Error(t('As senhas são diferentes.'))
  user=await api(register?'register':'login',{login,password,code,invite:new URLSearchParams(location.search).get('ref')})
  selected=null
  if(register)history.replaceState(null,'','#conta')
  render()
 })
}
const faq=()=>`<article><h3>${t('Perguntas frequentes')}</h3><details><summary>${t('Posso usar esta conta no jogo?')}</summary><p>${t('Por enquanto, ela funciona apenas no portal local.')}</p></details><details><summary>${t('Como envio Stars?')}</summary><p>${t('Em Enviar Stars, escolha o personagem, informe a quantidade e revise antes de confirmar. Consulte o histórico antes de repetir um envio.')}</p></details><details><summary>${t('As doações estão disponíveis?')}</summary><p>${t('Ainda não há pagamentos. Cada cadastro começa com 1.200 Stars fictícias.')}</p></details></article>`
const rows=receipts
function render(){
 updateHeader()
 if(!membersPage)return
 const route=location.hash.slice(1)
 setTitle(user?tabs[Object.hasOwn(tabs,route)?route:'conta']:t(route==='cadastro'?'Criar conta':'Área de membros'))
 if(!user)return auth(route==='cadastro')
 const tab=Object.hasOwn(tabs,route)?route:'conta'
 const hero=user.heroes.find(h=>h.id===(selected??user.main))||user.heroes[0]
 const selector=`<label>${t('Personagem')}<select id="hero">${user.heroes.map(h=>`<option value="${h.id}" ${hero===h?'selected':''}>${h.name} · ${t('Nível')} ${h.level}</option>`).join('')}</select></label>`
 const card=hero?`<div class="portrait"><small>${t('Nível').toUpperCase()} ${hero.level}</small><h2>${hero.name}</h2><b>✦ ${num(hero.stars)} Stars</b></div>`:`<p>${t('Nenhum personagem disponível.')}</p>`
 const available=hero&&user.balance>0
 const pages={
 conta:`<div class="duo"><article>${selector}${card}</article><article><small>${t('CARTEIRA DA CONTA')}</small><h2 class="balance">✦ ${num(user.balance)} Stars</h2><p>${t('Disponíveis para seus personagens')}</p><a class="gold" href="#stars">${t('Enviar Stars')}</a></article></div>
 <article><div class="row"><h3>${t('Últimos envios')}</h3><a class="link" href="#historico">${t('Ver todos')} →</a></div>${rows(user.history.slice(0,3))}</article>`,
 personagens:`<article>${selector}${card}<h3>${t('Envios para')} ${hero?.name||'personagem'}</h3>${rows(user.history.filter(x=>x.name===hero?.name))}<a class="gold" href="#stars">${t('Enviar Stars')}</a></article>`,
 stars:`<article><small>${t('SALDO DISPONÍVEL')}</small><h2 class="balance">✦ ${num(user.balance)} Stars</h2>${selector}
 <div id="review">${available?`<form><label>${t('Quantidade de Stars')}<input name="amount" required type="number" min="1" max="${user.balance}" step="1"></label><button class="gold">${t('Revisar envio')}</button></form>`:`<p>${t('É preciso ter saldo e um personagem para enviar Stars.')}</p>`}</div></article>`,
 historico:`<article><label>${t('Filtrar por personagem')}<select id="filter"><option value="">${t('Todos')}</option>${user.heroes.map(h=>'<option>'+h.name+'</option>').join('')}</select></label><div id="records">${rows(user.history)}</div></article>`,
 seguranca:`<article><h3>${t('Alterar senha')}</h3><p>${t('A troca encerra as outras sessões deste portal. Use apenas senhas de teste.')}</p><form>${password(t('Senha atual'),'current')}${password(t('Nova senha'),'password')}${password(t('Confirmar nova senha'),'confirm')}<button class="gold">${t('Salvar senha')}</button></form></article>`,
 ajuda:faq()
 }
 decorate(pages,hero)
 const unread=user.journal.filter(x=>x.ts>(user.read||0)).length
 root.innerHTML=`<div class="dashboard"><aside class="box"><div class="identity"><span>${badges[user.badge||0]}</span><strong>${user.login}</strong><small>${t('MEMBRO • DEV')}</small></div>
 ${["conta","profile","personagens","bag","wallet","stars","historico","daily","coupon","invite","quests","ranking","events","mail","seguranca","ajuda"].map(id=>`<a href="#${id}" ${tab===id?'aria-current="page"':''}>${tabs[id]}${id==="mail"&&unread?" · "+unread:""}</a>`).join('')}
 <a href="/#doacoes">${t('Doações')} ↗</a><a href="/#download">${t('Download')} ↗</a></aside>
 <div class="content"><div class="row"><small>${t('PORTAL DO JOGADOR')}</small><a href="#mail" class="link"><span class="ok">● ${w("local")} <span id="latency">${latency}</span></span> · ${w("mail")} (${unread})</a></div><h2>${tabs[tab]}</h2><div class="hint">${t('Homologação · Personagens e Stars fictícios')}</div><div role="status" id="status">${flash}</div>${pages[tab]}</div></div>`
 flash=''
 const nav=root.querySelector('aside')
 if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft=nav.querySelector('[aria-current]').offsetLeft-nav.offsetLeft-10
 bindDashboard()
 if($('#hero'))$('#hero').onchange=e=>{selected=Number(e.target.value);render()}
 if($('#filter'))$('#filter').onchange=e=>$('#records').innerHTML=rows(user.history.filter(x=>!e.target.value||x.name===e.target.value))
 if(tab==='seguranca')$('#portal form:not([data-op])').onsubmit=task(async e=>{
  const {current,password,confirm}=Object.fromEntries(new FormData(e.target))
  if(password!==confirm)throw Error(t('As senhas são diferentes.'))
  user=await api('password',{current,password})
  flash=t('Senha atualizada.');render()
 })
 if(tab==='stars'&&available)$('form').onsubmit=e=>{
  e.preventDefault()
  const amount=Number(e.target.elements.amount.value),ref=crypto.randomUUID()
  $('#hero').disabled=true
  const modal=document.createElement('dialog')
  root.append(modal)
  modal.innerHTML=`<h3>${t("Enviar {0} Stars para {1}?",num(amount),hero.name)}</h3><p>${t('Saldo após o envio')}: ${num(user.balance-amount)} Stars.</p>${user.pin?input("pin","pin",'type="password" inputmode="numeric" maxlength="6"'):""}<p role="alert"></p><button class="gold">${t('Confirmar envio')}</button><button class="link">${t('Cancelar')}</button>`
  modal.oncancel=render
  modal.showModal()
  modal.querySelector('.link').onclick=render
  modal.querySelector('.gold').onclick=task(async()=>{
    try{user=await api('send',{hero:hero.id,amount,ref,pin:modal.querySelector('input')?.value})}catch(err){modal.querySelector('[role=alert]').textContent=w(err.message);return}
    modal.close()
    flash=t('Envio confirmado para {0}.',hero.name)
    location.hash='conta'
  })
 }
}

$('#preview').textContent=['Demonstração • Somente leitura • Dados fictícios','Demostración • Solo lectura • Datos ficticios','Demo • Read only • Sample data','演示 • 只读 • 模拟数据','Démo • Lecture seule • Données fictives','Demo • Sola lettura • Dati fittizi'][lang]
function adaptLinks(){
 for(const a of document.querySelectorAll('a[href^="/"]'))a.setAttribute('href','.'+a.getAttribute('href').replace(/^\/(membros|ranking|eventos|comunidade|suporte)/,'/$1.html'))
 for(const field of root.querySelectorAll('form input,form button,form textarea,form select'))field.disabled=true
}
new MutationObserver(adaptLinks).observe(document.body,{childList:true,subtree:true})
const membersPage=document.documentElement.dataset.route==='/membros'
const account=$('#account')
const tools=document.createElement('div')
tools.className='toolbar'
account.before(tools)
tools.innerHTML=`<details class="languages"><summary aria-label="${t('Idioma')} · ${languages[lang]}">${flag(lang)}${languages[lang]}</summary><div>${languages.map((name,i)=>`<button lang="${locales[i]}" data-choice="${i}" aria-pressed="${i===lang}">${flag(i)}${name}</button>`).join('')}</div></details>`
tools.append(account)
const guestIcon=account.querySelector('svg')
const exit=document.createElement('button')
exit.id='logout'
exit.textContent=t('Sair')
tools.append(exit)
exit.hidden=account.hidden=true
const menu=$('.languages')
menu.onclick=e=>{
 const option=e.target.closest('button')
 if(!option)return
 menu.open=false
 localStorage.setItem('lotus.locale',locales[option.dataset.choice])
 location.reload()
}
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})
function updateHeader(){
 account.hidden=false
 exit.hidden=!user
 account.classList.toggle('signed',!!user)
 account.replaceChildren(guestIcon,document.createTextNode(user?.login||t('Área de membros')))
 account.href=user?'./membros.html#conta':'/membros'
 account.title=user?.login||t('Área de membros')
 const signup=$('.actions .outline')
 signup.href=user?'./membros.html#conta':'/membros#cadastro'
 signup.textContent=t(user?'Minha conta':'Criar conta')
}
exit.onclick=async()=>{
 exit.disabled=true
 try{
   await api('logout',{})
   user=null;selected=null;flash=''
   if(membersPage)history.replaceState(null,'','/membros')
   render()
 }catch{alert(t('Serviço indisponível.'))}
 finally{exit.disabled=false}
}
for(const el of document.querySelectorAll('nav a,#inicio h1,#inicio em,#inicio h2,#inicio h3,#inicio p,#inicio a,#inicio button,#inicio small,footer')){
 for(const node of el.childNodes){
  if(node.nodeType!==3)continue
  const key=node.data.split(/[/✦]/).pop().trim()
  if(key)node.data=node.data.replace(key,key==='PT-BR'?locales[lang].toUpperCase():t(key==='DOWNLOAD'?'Download':key))
 }
}
function setTitle(name){
 document.title=name.toLocaleUpperCase(locales[lang])+' • SSO Games Lotus'
}
const pages={'/comunidade':'Comunidade','/ranking':'Ranking','/eventos':'Eventos','/suporte':'Suporte'}
function activePage(){
 const url=document.documentElement.dataset.route+(location.hash||'/#inicio'.slice(1))
 for(const a of document.querySelectorAll('nav a')){
   const active=a.getAttribute('href').slice(1).replace('.html','')===(document.documentElement.dataset.route==='/'?url:document.documentElement.dataset.route)
   if(active){a.setAttribute('aria-current','page');setTitle(a.textContent)}
   else a.removeAttribute('aria-current')
 }
}
if(!membersPage){
 activePage()
 addEventListener('hashchange',activePage)
}
if(Object.hasOwn(pages,document.documentElement.dataset.route)){
 $('#inicio').hidden=true
 root.hidden=false
 root.className='public-page'
 const name=t(pages[document.documentElement.dataset.route])
 root.innerHTML='<div class="page-wrap"><small>✦　SSO GAMES LOTUS</small><h1>'+name+'</h1><div id="page-body"></div></div>'
 const body=$('#page-body')
 if(document.documentElement.dataset.route==='/comunidade'){
   const links=[
     ['/eventos','Eventos','Confira os próximos desafios e combine horários com seus aliados.'],
     ['/ranking','Ranking','Conheça os personagens em destaque no Hall da Fama.'],
     ['/suporte','Suporte','Tire dúvidas e abra um chamado com a equipe.']
   ]
   body.innerHTML='<h2>'+t('Encontre sua próxima aventura')+'</h2>'+links.map(([url,title,description])=>
     '<a class="community-card" href="'+url+'"><article><h3>'+t(title)+' →</h3><p>'+t(description)+'</p></article></a>').join('')
 }else if(document.documentElement.dataset.route==='/suporte'){
   body.innerHTML=faq()+'<a class="gold" href="/membros#ajuda">'+w('new')+'</a>'
 }else if(document.documentElement.dataset.route==='/eventos'){
   body.innerHTML=eventList()
 }else{
   body.textContent='…'
   api('ranking').then(entries=>{
     body.innerHTML=rankList(entries)+'<p>'+t('Apenas personagens com participação autorizada.')+'</p><a class="gold" href="/membros#profile">'+w('profile')+'</a>'
   }).catch(()=>body.textContent=t('Serviço indisponível.'))
 }
}
if(membersPage){
 $('#inicio').hidden=true
 root.hidden=false
 document.title=t('Área de membros')+' • SSO Games Lotus'
 addEventListener('hashchange',render)
}
async function sync(){
 try{
  const data=await api('me')
  if(user===undefined||user?.login!==data?.login){user=data;selected=null;render();return}
  if(membersPage&&data&&!user.setup&&!user.recovery&&!root.querySelector('dialog,details[open]')&&!root.contains(document.activeElement)&&!Array.from(root.querySelectorAll('form')).some(f=>f.matches(':focus-within')||[...f.querySelectorAll('textarea,input:not([type=hidden])')].some(el=>el.value!==el.defaultValue))){
    if(data.journal[0]?.id!==user.journal[0]?.id||data.balance!==user.balance||data.claimed!==user.claimed){user=data;render()}
  }
 }catch{showLatency(t('Serviço indisponível.'));if(membersPage&&user===undefined)root.textContent=t('Serviço indisponível.')}
}
addEventListener('pageshow',e=>{if(e.persisted)sync()})
addEventListener('focus',sync)
setInterval(()=>{if(!document.hidden&&user)sync()},15000)
sync()
