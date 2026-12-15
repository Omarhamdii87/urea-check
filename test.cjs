const assert=require('node:assert/strict');
const {kg,run,orders,fixed,csv}=require('./math.js');
for(const [preset,a,b,c] of [['equal','214.00000','214.00000','0.00000'],['double','354.00000','353.00000','1.00000'],['trade','4397696.76008','4372506.70397','25190.05611']]){
  const r=run(orders[preset]);
  assert.deepEqual([fixed(r.parts),fixed(r.published),fixed(r.diff)],[a,b,c]);
  assert.equal(r.count,2);
  assert.equal(csv(r).trim().split('\r\n').length,5);
}
assert.equal(fixed(run(orders.trade).mass,3),'3297175.512');
assert.equal(kg('٢٩٨٦٩٢٫٣٤٦'),298692346);
for(const x of ['1.2222','-1','1e3','','12,700','1.','7 7','1.2.3','+3','NaN','0x1','100000000'])assert.equal(kg(x),null);
for(const a of ['0','.001','100','100.100','99999999.999'].map(s=>s.startsWith('.')?'0'+s:s)){
  for(const b of ['0','2.346','100','99999999.999']){
    const r=run([b,a,b,a]);
    assert.equal(r.diff,kg(b)-kg(a));
    assert.equal(r.parts-r.published,r.diff);
    assert.ok(Number.isSafeInteger(r.parts));
  }
}
console.log('PASS three presets, Arabic input, invalid quantities, signs and exact arithmetic');
