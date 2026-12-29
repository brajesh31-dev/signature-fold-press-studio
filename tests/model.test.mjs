import {
  test
}
from "node:test";
import assert from "node:assert/strict";
import {
  COUNTS,DEFAULT,normalize,impose,locate,reading,createBench
}
from "../site/model.mjs";
function inverse(n,p){
  let low=p<=n/2?p:n+1-p;
  let sheet=Math.ceil(low/2);
  let front=low%2===1;
  return {
    sheet,side:front?"front":"back",position:p<=n/2?(front?"right":"left"):(front?"left":"right")
  };
}
test("all page numbers and independent inverse permutation",()=>{
  let valid=0,invalid=0;
  for(const n of COUNTS){
    const expected=Array.from({
      length:n/4
    },(_,i)=>({
      sheet:i+1,front:[0,0],back:[0,0]
    }));
    for(let p=1;
    p<=n;
    p++){
      const a=inverse(n,p);
      expected[a.sheet-1][a.side][a.position==="left"?0:1]=p;
      assert.deepEqual(locate(n,p),a);
      valid++;
    }
    assert.deepEqual(impose(n),expected);
    assert.deepEqual(impose(n).flatMap(s=>[...s.front,...s.back]).sort((a,
    b)=>a-b),Array.from({
      length:n
    },(_,i)=>i+1));
    assert.deepEqual(reading(n).flat(),Array.from({
      length:n
    },(_,i)=>i+1));
    for(const p of [-1,0,n+1,n+2,1.5,"1",null]){
      assert.equal(locate(n,p),null);
      invalid++;
    }
  }
  assert.equal(valid,84);
  assert.equal(invalid,42);
});
test("count domain and exact transactional history",()=>{
  let cases=0;
  for(let n=-120;
  n<=120;
  n++){
    assert.equal(normalize(n),n>=4&&n<=24&&n%4===0?n:DEFAULT);
    cases++;
  }
  assert.equal(cases,241);
  for(const n of COUNTS)assert.equal(normalize(String(n)),n);
  for(const n of COUNTS)for(const k of COUNTS){
    const b=createBench(n);
    assert.equal(b.apply(k),n!==k);
    assert.equal(b.count,k);
    assert.equal(b.undo(),n!==k);
    assert.equal(b.count,n);
    b.reset();
    assert.equal(b.depth,0);
  }
  const b=createBench();
  for(let i=0;
  i<40;
  i++)b.apply(i%2?8:4);
  assert.equal(b.depth,32);
  assert.equal(b.count,8);
  assert.ok(b.undo());
  assert.equal(b.count,4);
  b.reset();
  assert.equal(b.count,12);
});
