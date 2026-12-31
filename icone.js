/* Icône de l'app selon la saison et les grands moments de l'année.
   - onglet du navigateur : elle change toute seule, à la date voulue ;
   - app installée sur PC ou sur Android : le manifeste du moment est proposé au navigateur, qui met l'icône à jour.
     Le carré rouge et le calendrier ne bougent pas : le navigateur ne remplace l'icône sans poser de question
     que si elle change peu (moins de 10 % de l'image) et pas deux fois en 24 heures. À respecter pour tout nouveau dessin.
     Sur Android, le remplacement se fait pendant que le téléphone charge en Wi-Fi : on le propose donc un jour plus tôt ;
   - iPhone et iPad : l'icône est figée au moment de l'ajout. On y garde l'icône d'origine ; qui le souhaite
     met l'icône du moment depuis la page icones/<nom>.html (lien dans l'Aide), et l'app lui rappelle quand la changer. */
(function(){
  function paques(y){var a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,g=(8*b+13)/25|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return new Date(y,(n/31|0)-1,n%31+1)}
  function plus(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n)}
  /* le dernier qui convient l'emporte : d'abord les saisons, ensuite les fêtes. Chaque fête commence au moins six jours avant :
     il suffit d'ouvrir l'app une fois dans la semaine pour avoir la bonne icône le jour même */
  var DATES=[['hiver','01-11','03-19'],['printemps','03-20','06-20'],['ete','06-21','09-21'],['automne','09-22','11-30'],
    ['mai','04-25','05-03'],['nationale','07-15','07-22'],['armistice','11-05','11-11'],
    ['noel','12-01','12-25'],['nouvelan','12-26','12-31'],['nouvelan','01-01','01-10']];
  function brut(d){
    var md=('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2),r='',p=paques(d.getFullYear()),t=plus(d,0);
    DATES.forEach(function(x){if(md>=x[1]&&md<=x[2])r=x[0]});
    return t>=plus(p,-7)&&t<=plus(p,1)?'paques':r;
  }
  /* une icône prévue pour moins de trois jours laisse la place à la suivante */
  function nom(d){
    var n=brut(d),a=0,b=0;
    while(a<3&&brut(plus(d,-a-1))===n)a++;
    while(b<3&&brut(plus(d,b+1))===n)b++;
    return a+b<2?brut(plus(d,b+1)):n;
  }
  var ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1,android=/Android/.test(ua);
  function pose(){
    var j=new Date(),n=nom(j),i=document.querySelector('link[rel="icon"]'),m=document.querySelector('link[rel="manifest"]'),q=nom(android?plus(j,1):j);
    if(i&&i.dataset.nom!==n){i.dataset.nom=n;i.href='icones/'+n+'.svg'}
    if(m&&!ios&&m.dataset.nom!==q){m.dataset.nom=q;m.href='icones/'+q+'.webmanifest'}
  }
  /* iPhone : l'icône choisie est notée dans l'adresse de départ de l'app installée */
  try{var c=/[?&]icone=([a-z]+)/.exec(location.search);if(c)localStorage.setItem('cdm-icone',c[1])}catch(e){}
  window.CDM_ICONE={nom:nom,pose:pose,ios:ios};
  pose();
  document.addEventListener('visibilitychange',function(){if(!document.hidden)pose()});
})();
