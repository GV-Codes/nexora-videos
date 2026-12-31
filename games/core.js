(function(){
var N=window.NexoraGames=window.NexoraGames||{games:{}};
var FIT='<style>header,footer,h1,.subtitle{display:none!important}body{min-height:0!important;padding:8px!important}</style>';
N.add=function(id,html){
  N.games[id]=function(box){
    var f=document.createElement('iframe');
    f.className='ngframe';f.title=id;
    function load(){f.srcdoc=html.replace('</head>',function(){return FIT+'</head>';});}
    load();box.appendChild(f);
    return {reset:load,destroy:function(){f.remove();}};
  };
};
})();
