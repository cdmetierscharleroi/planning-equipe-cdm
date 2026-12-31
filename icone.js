/* Icône de l'app selon la saison et les grands moments de l'année.
   - onglet du navigateur : elle change toute seule, à la date voulue ;
   - app installée sur Android ou sur PC : le manifeste du moment est proposé au navigateur, qui met l'icône à jour.
     Le carré rouge et le calendrier ne bougent pas : le navigateur ne remplace l'icône sans poser de question
     que si elle change peu (moins de 10 % de l'image). À respecter pour tout nouveau dessin ;
   - iPhone et iPad : l'icône est figée au moment de l'ajout, on y garde donc l'icône classique. */
(function(){
  function paques(y){var a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,g=(8*b+13)/25|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return new Date(y,(n/31|0)-1,n%31+1)}
  function jour(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+(n||0)).getTime()}
  /* le dernier qui convient l'emporte : d'abord les saisons, ensuite les fêtes */
  var DATES=[['hiver','01-11','03-19'],['printemps','03-20','06-20'],['ete','06-21','09-21'],['automne','09-22','11-30'],
    ['mai','04-27','05-03'],['nationale','07-17','07-22'],['armistice','11-08','11-11'],
    ['noel','12-01','12-25'],['nouvelan','12-26','12-31'],['nouvelan','01-01','01-10']];
  function nom(d){
    var md=('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2),r='',p=paques(d.getFullYear()),t=jour(d);
    DATES.forEach(function(x){if(md>=x[1]&&md<=x[2])r=x[0]});
    /* Pâques : la semaine d'avant, jusqu'au lundi. Si le printemps vient de commencer, on passe directement à Pâques :
       une icône doit rester au moins trois jours, car le navigateur n'en remplace qu'une par 24 heures sans rien demander. */
    var deb=jour(p,-7),pr=new Date(d.getFullYear(),2,20);if(deb>pr.getTime()&&deb<jour(pr,3))deb=pr.getTime();
    if(t>=deb&&t<=jour(p,1))r='paques';
    return r;
  }
  function pose(){
    var n=nom(new Date()),i=document.querySelector('link[rel="icon"]'),m=document.querySelector('link[rel="manifest"]');
    if(!n||!i||i.dataset.nom===n)return;
    i.dataset.nom=n;i.href='icones/'+n+'.svg';
    var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
    if(m&&!ios)m.href='icones/'+n+'.webmanifest';
  }
  window.CDM_ICONE={nom:nom,pose:pose};
  pose();
  document.addEventListener('visibilitychange',function(){if(!document.hidden)pose()});
})();
