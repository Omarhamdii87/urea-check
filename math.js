/* All quantities in kg, all factors in hundredths. Result unit = 0.00001 tCO2e. */
(function(root) {
  'use strict';
  const codes=['31021012','31021015','31021019','31021090'];
  const factors=[[44,2,46],[72,2,75],[132,8,139],[129,7,136]];
  const orders={equal:['0','100','100','0'],double:['0','100','200','0'],trade:['15534','298692.346','2817697.957','165251.209']};
  function kg(t){
    let clean=String(t).trim().replace(/[٠-٩]/g,s=>String(s.charCodeAt(0)-1632)).replace(/[۰-۹]/g,s=>String(s.charCodeAt(0)-1776)).replace('٫','.');
    if(!/^\d{1,8}(?:\.\d{1,3})?$/.test(clean))return null;
    const [part,tail='']=clean.split('.');
    return Number(part)*1000+Number(tail.padEnd(3,'0'));
  }
  function fixed(n,digits=5){
    if(!Number.isSafeInteger(n))throw Error('Integer required');
    const s=String(Math.abs(n)).padStart(digits+1,'0');
    return (n<0?'-':'')+s.slice(0,-digits)+'.'+s.slice(-digits);
  }
  function run(entries){
    if(!Array.isArray(entries)||entries.length!==4)throw Error('Four entries required');
    const weights=entries.map(kg);
    if(weights.some(x=>x===null))return null;
    const rows=weights.map((mass,i)=>{
      const [direct,indirect,total]=factors[i];
      const parts=mass*(direct+indirect), published=mass*total;
      return {code:codes[i],mass,direct,indirect,total,parts,published,diff:parts-published};
    });
    const sum=k=>rows.reduce((total,row)=>total+row[k],0);
    return {rows,mass:sum('mass'),parts:sum('parts'),published:sum('published'),diff:sum('diff'),
      count:rows.filter(r=>r.diff!==0).length,trade:weights.every((w,i)=>w===kg(orders.trade[i]))};
  }
  function csv(result){
    return '\ufeffcn8,tonnes,direct_per_t,indirect_per_t,published_per_t,components_tco2e,published_tco2e,difference_tco2e\r\n'+
      result.rows.map(r=>[r.code,fixed(r.mass,3),fixed(r.direct,2),fixed(r.indirect,2),fixed(r.total,2),fixed(r.parts),fixed(r.published),fixed(r.diff)].join(',')).join('\r\n')+'\r\n';
  }
  const api={codes,orders,kg,fixed,run,csv};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.Urea=api;
})(globalThis);
