document.querySelectorAll('.chip').forEach(function(chip){
  chip.setAttribute('aria-pressed',String(chip.classList.contains('on')));
  chip.addEventListener('click',function(){
    var f=chip.dataset.filter;
    document.querySelectorAll('.chip').forEach(function(c){c.classList.toggle('on',c===chip);c.setAttribute('aria-pressed',String(c===chip))});
    document.querySelectorAll('#cards .pcard').forEach(function(card){card.hidden=!(f==='all'||card.dataset.group===f)});
  });
});

(function(){
  var NO='6282126107151';
  function wa(lines){return 'https://wa.me/'+NO+'?text='+encodeURIComponent(lines.filter(Boolean).join('\n'))}
  function v(id){return document.getElementById(id).value.trim()}
  function checked(f,n){return f.querySelector('input[name='+n+']:checked').value}
  function bind(formId,btnId,build){
    var f=document.getElementById(formId),b=document.getElementById(btnId);
    if(!f||!b)return;
    function upd(){b.href=wa(build(f))}
    f.addEventListener('input',upd);f.addEventListener('change',upd);upd();
  }
  document.querySelectorAll('[data-program]').forEach(function(link){
    link.addEventListener('click',function(){
      var select=document.getElementById('rProg');
      if(!select)return;
      select.value=link.dataset.program;
      select.dispatchEvent(new Event('change',{bubbles:true}));
      requestAnimationFrame(function(){select.focus({preventScroll:true});});
    });
  });
  bind('reqForm','reqSend',function(f){return [
    'Halo BoostSkill, saya mau request kelas '+checked(f,'tipe')+'.',
    'Program: '+v('rProg'),'Mode belajar: '+v('rFmt'),
    v('rWaktu')&&'Waktu yang diinginkan: '+v('rWaktu'),
    v('rNama')&&'Nama: '+v('rNama'),
    v('rCatatan')&&'Catatan: '+v('rCatatan')]});
  bind('cForm','cSend',function(f){return [
    'Halo BoostSkill, saya mau konsultasi soal: '+checked(f,'topik')+'.',
    v('cNama')&&'Nama: '+v('cNama'),
    v('cPesan')&&'Pertanyaan: '+v('cPesan')]});
})();
