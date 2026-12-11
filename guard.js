/* Garde-fou anti-« clickjacking » : l'app refuse de s'afficher dans un cadre (iframe)
   d'un site inconnu. Exceptions : Microsoft Teams et SharePoint / Microsoft 365. */
(function(){
  var OK=/(^|\.)(teams\.microsoft\.com|teams\.live\.com|teams\.cloud\.microsoft|cloud\.microsoft|sharepoint\.com|office\.com|microsoft365\.com)$/i;
  var framed;try{framed=window.top!==window.self}catch(e){framed=true}
  if(!framed)return;
  var hosts=[];
  try{var ao=window.location.ancestorOrigins;if(ao)for(var i=0;i<ao.length;i++)hosts.push(new URL(ao[i]))}catch(e){}
  if(!hosts.length&&document.referrer){try{hosts.push(new URL(document.referrer))}catch(e){}}
  var me=location.origin;
  var allowed=hosts.length>0&&hosts.every(function(h){return h.origin===me||(h.protocol==='https:'&&OK.test(h.hostname))});
  if(allowed)return;
  window.CDM_BLOQUE=true;
  document.documentElement.style.visibility='hidden';
  document.addEventListener('DOMContentLoaded',function(){
    var u=location.href.split('#')[0];
    document.body.innerHTML='';
    var d=document.createElement('div');
    d.style.cssText='font:16px/1.5 system-ui,sans-serif;max-width:520px;margin:40px auto;padding:24px;border:1px solid #d6dce5;border-radius:12px;background:#fff;color:#14233a;text-align:center';
    var h=document.createElement('h1');h.textContent='Planning d’équipe CDM';h.style.cssText='font-size:20px;margin:0 0 10px';
    var p=document.createElement('p');p.textContent='Pour votre sécurité, le planning ne peut pas s’afficher à l’intérieur de ce site.';
    var a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';a.textContent='Ouvrir le planning dans un nouvel onglet';
    a.style.cssText='display:inline-block;margin-top:8px;padding:10px 18px;border-radius:8px;background:#e30613;color:#fff;text-decoration:none;font-weight:700';
    d.appendChild(h);d.appendChild(p);d.appendChild(a);document.body.appendChild(d);
    document.documentElement.style.visibility='visible';
  });
})();
