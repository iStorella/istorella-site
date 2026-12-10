// Métricas do site (Google Analytics 4) + aviso de cookies (LGPD).
// Para ligar: coloque o ID da propriedade (começa com G-) abaixo. Vazio = nada é carregado.
(function(){
  var GA_ID='';
  if(!GA_ID)return;

  var KEY='istorella_cookies';
  var get=function(){try{return localStorage.getItem(KEY)}catch(e){return null}};
  var set=function(v){try{localStorage.setItem(KEY,v)}catch(e){}};

  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)}
  window.gtag=gtag;
  var ok=get()==='sim';
  gtag('consent','default',{analytics_storage:ok?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('js',new Date());
  gtag('config',GA_ID,{page_path:location.pathname+location.hash});
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);

  // Páginas de produto (#produto/...) contam como visualizações separadas
  window.addEventListener('hashchange',function(){
    gtag('event','page_view',{page_path:location.pathname+location.hash,page_title:document.title});
  });

  // Nome do produto a partir do elemento clicado
  var produto=function(el){
    var c=el.closest('[data-pid]');
    if(c){var h=c.querySelector('h3');if(h)return h.textContent.trim()}
    var pdp=el.closest('.pdp-info');
    if(pdp){var h1=pdp.querySelector('h1');if(h1)return h1.textContent.trim()}
    return '';
  };
  var origem=function(a){
    if(a.id==='waGo')return 'fechar_pedido_sacola';
    if(a.id==='waTop'||a.id==='waIcon'||a.id==='waFoot')return 'atendimento';
    if(a.closest('.card'))return 'card_produto';
    if(a.closest('.pdp-info'))return 'pagina_produto';
    if(a.closest('.slide'))return 'capa';
    return 'outro';
  };

  document.addEventListener('click',function(ev){
    var a=ev.target.closest&&ev.target.closest('a,button');
    if(!a)return;
    var href=a.getAttribute('href')||'';
    if(href.indexOf('wa.me/')>-1){
      gtag('event','clique_whatsapp',{origem:origem(a),produto:produto(a).slice(0,100)});
    }else if(href.indexOf('instagram.com')>-1){
      gtag('event','clique_instagram',{});
    }else if(a.hasAttribute('data-padd')||a.hasAttribute('data-add')){
      gtag('event','add_to_cart',{produto:produto(a).slice(0,100)});
    }
  },true);

  if(get())return;
  var css=document.createElement('style');
  css.textContent='#ckb{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#111;color:#fff;border:1px solid #c9a45c;border-radius:14px;padding:16px 18px;font:14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);display:flex;gap:14px;align-items:center;flex-wrap:wrap}#ckb p{margin:0;flex:1 1 260px}#ckb .b{display:flex;gap:8px}#ckb button{border:0;border-radius:999px;padding:9px 16px;font:600 14px inherit;cursor:pointer}#ckb .y{background:#c9a45c;color:#111}#ckb .n{background:transparent;color:#fff;border:1px solid #555}';
  document.head.appendChild(css);
  var b=document.createElement('div');b.id='ckb';b.setAttribute('role','dialog');b.setAttribute('aria-label','Aviso de cookies');
  b.innerHTML='<p>Usamos cookies para entender quantas pessoas visitam o site e melhorar sua experiência. Você aceita?</p><div class="b"><button class="n" type="button">Recusar</button><button class="y" type="button">Aceitar</button></div>';
  var fecha=function(v){set(v);b.remove();if(v==='sim')gtag('consent','update',{analytics_storage:'granted'})};
  b.querySelector('.y').onclick=function(){fecha('sim')};
  b.querySelector('.n').onclick=function(){fecha('nao')};
  var put=function(){document.body.appendChild(b)};
  if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
})();
