(() => {
'use strict';
const {codes,kg,fixed,orders,run,csv}=window.Urea;
const $=id=>document.getElementById(id);
const labels=Array.from(document.querySelectorAll('[data-ar]'),el=>[el,el.textContent]);
const options=[...document.querySelectorAll('[data-order]')];
let ar=location.hash==='#ar', generation=0;
const say=(en,arabic)=>ar?arabic:en;
function fmt(n,d=5,sign=false){
  const [v,f]=fixed(Math.abs(n),d).split('.');
  const frac=f.replace(/0+$/,'');
  return (n<0?'−':sign&&n?'+':'')+v.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(frac?'.'+frac:'');
}
const base=run(orders.equal);
const inputs=base.rows.map((r,i)=>{
  const item=document.createElement('div'), line=document.createElement('div');
  item.className='entry';line.className='line';
  item.innerHTML='<label for="q'+i+'"><bdi>'+r.code+'</bdi><span dir="ltr">'+fixed(r.direct,2)+' + '+fixed(r.indirect,2)+' <small dir="auto"></small> '+fixed(r.total,2)+'</span></label><input id="q'+i+'" dir="ltr" inputmode="decimal" type="text" autocomplete="off" aria-describedby="help error">';
  line.innerHTML='<bdi>'+r.code+'</bdi><div class="track" aria-hidden="true"><i></i></div><bdi></bdi>';
  $('rows').append(item);$('chart').append(line);
  const input=$('q'+i);input.value=orders.equal[i];
  input.addEventListener('input',update);return input;
});
const current=()=>run(inputs.map(f=>f.value));
function update(){
  generation++;$('manual').hidden=true;$('manual').value='';$('status').textContent='';
  const r=current();
  inputs.forEach(el=>el.setAttribute('aria-invalid',String(kg(el.value)===null)));
  for(const btn of options){
    const match=r&&r.rows.every((row,i)=>row.mass===kg(orders[btn.dataset.order][i]));
    btn.setAttribute('aria-pressed',String(!!match));
  }
  $('preset').textContent=r?.trade?say('2025 trade','تجارة ٢٠٢٥'):say('Illustrative order','طلبية افتراضية');
  $('mix').hidden=!r?.trade;
  $('error').hidden=!!r;$('empty').hidden=!!r;$('result').hidden=!r;
  for(const id of ['download','ask','print'])$(id).disabled=!r;
  if(!r){
    $('mass').textContent='';$('quick').textContent='';$('showNet').disabled=true;
    $('error').textContent=say('Use 0 to 99999999.999 tonnes. Enter 0 for an unused code.','أدخل وزناً من ٠ حتى ٩٩٩٩٩٩٩٩٫٩٩٩ طن. اكتب صفراً إذا لم تستخدم البند.');
    return;
  }
  $('error').textContent='';
  $('mass').textContent=fmt(r.mass,3)+say(' t',' طن');
  $('quick').textContent=fmt(r.diff,5,true)+' tCO₂e';
  $('showNet').disabled=false;
  $('parts').textContent=fmt(r.parts);$('published').textContent=fmt(r.published);
  $('net').textContent=fmt(r.diff,5,true)+' tCO₂e';
  const max=Math.max(1,...r.rows.map(row=>Math.abs(row.diff)));
  r.rows.forEach(({diff},i)=>{
    const line=$('chart').children[i],bar=line.querySelector('i');
    line.lastElementChild.textContent=fmt(diff,5,true);
    bar.className=diff<0?'neg':'pos';
    bar.style.width=50*Math.abs(diff)/max+'%';
    line.classList.toggle('zero',diff===0);
  });
  let message;
  if(!r.mass)message=say('Set a quantity above zero to compare the lines.','أدخل كمية موجبة لأحد البنود حتى تقارن النتائج.');
  else if(!r.count)message=say('Both methods agree on every line with a quantity.','تتفق الطريقتان في كل بند له كمية.');
  else if(!r.diff)message=say('The totals match. One line is '+fmt(Math.abs(r.rows[1].diff))+' tCO₂e lower and the other is higher by exactly the same amount.','يتطابق الإجماليان. ينخفض أحد البندين بمقدار '+fmt(Math.abs(r.rows[1].diff))+' طن مكافئ ثاني أكسيد الكربون ويرتفع الآخر بالمقدار نفسه.');
  else if(r.trade)message=say('The larger quantity of 31021019 outweighs the opposite difference on 31021015. Two other lines match exactly.','ترجّح الكمية الأكبر في بند 31021019 كفة الزيادة على النقص في بند 31021015. يتطابق البندان الآخران تماماً.');
  else message=r.diff>0?say('The component sum is higher. Check which figures the buyer used on each line.','مجموع المكوّنين أكبر. اسأل المشتري عن الأرقام التي استخدمها في كل بند.'):say('The component sum is lower. Check which figures the buyer used on each line.','مجموع المكوّنين أقل. اسأل المشتري عن الأرقام التي استخدمها في كل بند.');
  $('explain').textContent=message;
}
function language(){
  document.documentElement.lang=ar?'ar':'en'; document.documentElement.dir=ar?'rtl':'ltr';
  labels.forEach(([el,en])=>el.textContent=ar?el.dataset.ar:en);
  $('lang').textContent=ar?'English':'العربية';$('lang').lang=ar?'en':'ar';
  document.title=document.querySelector('h1').textContent+' | '+say('Omar Hamdy','عمر حمدي');
  inputs.forEach((el,i)=>el.setAttribute('aria-label',say('Tonnes of urea, code ','أطنان اليوريا، رمز ')+codes[i]));
  document.querySelectorAll('.entry small').forEach(el=>el.textContent=say('vs','مقابل'));
  update();
}
$('lang').onclick=()=>{ar=!ar;language();try{history.replaceState(null,'',ar?'#ar':location.pathname)}catch{}};
window.addEventListener('hashchange',()=>{ar=location.hash==='#ar';language()});
for(const button of options)button.onclick=()=>{
  inputs.forEach((input,i)=>input.value=orders[button.dataset.order][i]);update();
};
$('download').onclick=()=>{
  const result=current();if(!result)return;
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([csv(result)],{type:'text/csv;charset=utf-8'}));
  a.download='urea-'+(result.trade?'trade-2025':'example')+'.csv';document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),12000);
};
$('ask').onclick=async()=>{
  const r=current();if(!r)return;
  const op=++generation;
  const msg=say('For each urea code, did you use the published total or add the displayed direct and indirect figures? Could you share the source version and the formula for each line?','هل استخدمتم الإجمالي المنشور لكل بند من بنود اليوريا أم جمعتم الرقمين الظاهرين للانبعاثات المباشرة وغير المباشرة؟ هل يمكنكم مشاركة نسخة المصدر ومعادلة كل بند؟');
  try{
    await navigator.clipboard.writeText(msg);
    if(generation===op)$('status').textContent=say('Question copied. No quantities included.','نُسخ السؤال دون أي كميات.');
  }catch{
    if(generation!==op)return;
    $('manual').hidden=false;$('manual').value=msg;$('manual').select();
    $('status').textContent=say('Copy the selected question.','انسخ السؤال المحدد.');
  }
};
$('print').onclick=()=>window.print();
$('showNet').onclick=()=>{$('compare').focus({preventScroll:true});$('compare').scrollIntoView({block:'start'})};
$('back').onclick=()=>{$('order').focus({preventScroll:true});$('scenarios').parentElement.scrollIntoView({block:'start'})};
language();
})();
