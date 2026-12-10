export const widgetIds = ['profile','bank','card'];
export const layoutKey = mode => `qa-desk-layout-v1:${mode}`;
export function defaultLayout(mode) {
  return mode==='mobile'
    ? [{id:'profile',x:0,y:0,w:1,h:14},{id:'bank',x:0,y:14,w:1,h:11},{id:'card',x:0,y:25,w:1,h:9}]
    : [{id:'profile',x:0,y:0,w:6,h:12},{id:'bank',x:6,y:0,w:6,h:12},{id:'card',x:0,y:12,w:12,h:9}];
}
export function cleanLayout(value,mode) {
  if(!Array.isArray(value)||value.length!==widgetIds.length)return null;
  const seen=new Set(),cols=mode==='mobile'?1:12,minW=mode==='mobile'?1:4;
  const result=[];
  for(const item of value){
    if(!item||!widgetIds.includes(item.id)||seen.has(item.id))return null;
    seen.add(item.id);
    const {id,x,y,w,h}=item;
    if(![x,y,w,h].every(Number.isInteger)||x<0||y<0||y>100||w<minW||w>cols||x+w>cols||h<5||h>30)return null;
    result.push({id,x,y,w,h});
  }
  return result;
}
