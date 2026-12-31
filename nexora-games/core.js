(function(){
var N=window.NexoraGames=window.NexoraGames||{games:{}};
N.add=function(id,html){
  N.games[id]=function(box){
    var f=document.createElement('iframe');
    f.className='ngframe';f.title=id;
    function load(){f.srcdoc=html;}
    load();box.appendChild(f);
    return {reset:load,destroy:function(){f.remove();}};
  };
};
})();
