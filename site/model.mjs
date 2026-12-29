export const COUNTS=Object.freeze([4,8,12,16,20,24]);
export const DEFAULT=12;
export function normalize(n){
  const v=Number(n);
  return COUNTS.includes(v)?v:DEFAULT;
}
export function impose(raw){
  const n=normalize(raw);
  return Array.from({
    length:n/4
  },(_,i)=>({
    sheet:i+1,front:[n-2*i,1+2*i],back:[2+2*i,n-1-2*i]
  }));
}
export function locate(raw,page){
  const n=normalize(raw);
  if(!Number.isInteger(page)||page<1||page>n)return null;
  for(const s of impose(n))for(const side of ["front","back"]){
    const at=s[side].indexOf(page);
    if(at>=0)return {
      sheet:s.sheet,side,position:at?"right":"left"
    };
  }
  return null;
}
export function reading(raw){
  const n=normalize(raw);
  return Array.from({
    length:n/2
  },(_,i)=>[2*i+1,2*i+2]);
}
export function createBench(input=DEFAULT){
  const initial=normalize(input);
  let count=initial,history=[];
  return Object.freeze({
    get count(){
      return count;
    },get depth(){
      return history.length;
    },apply(raw){
      const next=normalize(raw);
      if(next===count)return false;
      history.push(count);
      if(history.length>32)history.shift();
      count=next;
      return true;
    },undo(){
      if(!history.length)return false;
      count=history.pop();
      return true;
    },reset(){
      count=initial;
      history=[];
    }
  });
}
