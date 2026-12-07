(function(){
  var form=document.querySelector('form[data-autosave]');
  if(!form) return;
  var key='nm-form-'+form.getAttribute('data-autosave');

  // Subdominio: minúsculas, sin tildes ni espacios
  form.querySelectorAll('[data-slug]').forEach(function(el){
    el.addEventListener('input',function(){
      el.value=el.value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9-]/g,'');
    });
  });

  // Grupos de casillas obligatorios: al menos una marcada
  form.addEventListener('submit',function(ev){
    var bad=null;
    form.querySelectorAll('[data-req-group]').forEach(function(fs){
      var ok=fs.querySelector('input[type=checkbox]:checked');
      fs.classList.toggle('invalid',!ok);
      if(!ok && !bad) bad=fs;
    });
    if(bad){ev.preventDefault();bad.scrollIntoView({behavior:'smooth',block:'center'});}
  });

  // Autoguardado en el navegador (no incluye archivos)
  function save(){
    try{
      var data={};
      Array.prototype.forEach.call(form.elements,function(el){
        if(!el.name||el.type==='file'||el.type==='hidden'||el.name==='bot-field') return;
        if(el.type==='checkbox'||el.type==='radio'){ if(el.checked){(data[el.name]=data[el.name]||[]).push(el.value);} }
        else data[el.name]=el.value;
      });
      localStorage.setItem(key,JSON.stringify(data));
    }catch(e){}
  }
  function load(){
    try{
      var raw=localStorage.getItem(key); if(!raw) return;
      var data=JSON.parse(raw);
      Array.prototype.forEach.call(form.elements,function(el){
        if(!el.name||!(el.name in data)||el.type==='file'||el.type==='hidden') return;
        if(el.type==='checkbox'||el.type==='radio') el.checked=data[el.name].indexOf(el.value)>-1;
        else el.value=data[el.name];
      });
    }catch(e){}
  }
  load();
  form.addEventListener('input',save);
  form.addEventListener('change',save);
})();
