import {widgetIds,layoutKey,defaultLayout,cleanLayout} from './layout.js?v=20261210-widgets';

export function initWidgets({notify,icons}) {
  const edit=document.getElementById('edit-layout'),reset=document.getElementById('reset-layout');
  if(!window.GridStack){edit.disabled=true;reset.disabled=true;notify('Не вдалося завантажити віджети.');return;}
  const titles={profile:'Профіль',bank:'Банки',card:'Картки'};
  const gridElement=document.createElement('div');gridElement.className='grid-stack widget-dashboard';gridElement.id='widget-dashboard';
  const footer=document.querySelector('main > footer');footer.before(gridElement);
  const controls=new Map();
  let editing=false,switching=false,mode=matchMedia('(max-width: 700px)').matches?'mobile':'desktop';
  const columns=()=>mode==='mobile'?1:12;
  function button(icon,label){const b=document.createElement('button');b.type='button';b.className='icon-button';b.title=label;b.setAttribute('aria-label',label);const i=document.createElement('i');i.setAttribute('data-lucide',icon);b.append(i);return b;}
  for(const id of widgetIds){
    const title=document.getElementById(id+'-title');const section=title.closest('section');
    const item=document.createElement('div');item.className='grid-stack-item';item.setAttribute('gs-id',id);
    const content=document.createElement('div');content.className='grid-stack-item-content widget';
    const header=document.createElement('div');header.className='widget-header';
    const heading=section.querySelector('.section-heading');
    const grip=button('grip-vertical','Перемістити: '+titles[id]);grip.classList.add('widget-grip');
    header.append(grip,heading);
    const options=document.createElement('div');options.className='widget-options';
    const up=button('arrow-up','Вище: '+titles[id]),down=button('arrow-down','Нижче: '+titles[id]);
    up.addEventListener('click',()=>reorder(id,-1));down.addEventListener('click',()=>reorder(id,1));
    options.append(up,down);
    const inputs={};
    for(const [field,label] of [['w','Ширина'],['h','Висота']]){
      const wrapper=document.createElement('label');wrapper.textContent=label;
      const input=document.createElement('input');input.type='number';input.step='1';input.setAttribute('aria-label',label+': '+titles[id]);
      input.addEventListener('input',()=>{const value=Number(input.value);if(Number.isInteger(value)&&value>=Number(input.min)&&value<=Number(input.max))resize(id,field,input);});
      input.addEventListener('change',()=>resize(id,field,input));wrapper.append(input);options.append(wrapper);inputs[field]=input;
    }
    controls.set(id,{...inputs,up,down});
    section.className='widget-body';section.removeAttribute('style');content.append(header,options,section);item.append(content);gridElement.append(item);
  }
  const read=()=>{try{return cleanLayout(JSON.parse(localStorage.getItem(layoutKey(mode))),mode)||defaultLayout(mode);}catch{return defaultLayout(mode);}};
  const grid=window.GridStack.init({column:columns(),cellHeight:48,margin:7,animate:false,float:false,disableDrag:true,disableResize:true,handle:'.widget-grip',resizable:{handles:'se,sw'},draggable:{scroll:true},alwaysShowResizeHandle:true},gridElement);
  function snapshot(){
    // GridStack omits dimensions equal to minW/minH; persistence needs explicit geometry.
    return cleanLayout(grid.save(false,false,(node,saved)=>{for(const key of ['id','x','y','w','h'])saved[key]=node[key];},columns()),mode);
  }
  function sync(){const layout=snapshot();if(!layout)return;const sorted=[...layout].sort((a,b)=>a.y-b.y||a.x-b.x);for(const item of layout){const c=controls.get(item.id);c.w.min=String(mode==='mobile'?1:4);c.w.max=String(columns());c.w.value=String(item.w);c.w.disabled=mode==='mobile';c.h.min='5';c.h.max='30';c.h.value=String(item.h);const index=sorted.findIndex(x=>x.id===item.id);c.up.disabled=index===0;c.down.disabled=index===sorted.length-1;}}
  function save(){if(switching)return;const layout=snapshot();sync();if(!layout)return;try{localStorage.setItem(layoutKey(mode),JSON.stringify(layout));}catch{notify('Не вдалося зберегти розкладку в браузері.');}}
  function load(layout){switching=true;grid.batchUpdate();for(const id of widgetIds){const el=gridElement.querySelector(`[gs-id="${id}"]`);grid.update(el,{minW:mode==='mobile'?1:4,maxW:columns(),minH:5,maxH:30});}grid.load(layout,false);grid.batchUpdate(false);switching=false;sync();}
  function resize(id,field,input){const value=Number(input.value),min=Number(input.min),max=Number(input.max);if(!Number.isInteger(value)||value<min||value>max){sync();return;}grid.update(gridElement.querySelector(`[gs-id="${id}"]`),{[field]:value});save();}
  function reorder(id,direction){const layout=snapshot();if(!layout)return;layout.sort((a,b)=>a.y-b.y||a.x-b.x);const at=layout.findIndex(x=>x.id===id),to=at+direction;if(to<0||to>=layout.length)return;[layout[at],layout[to]]=[layout[to],layout[at]];let y=0;for(const item of layout){item.x=0;item.y=y;y+=item.h;}load(layout);save();}
  grid.on('dragstop resizestop',()=>{save();});
  grid.on('change',()=>sync());
  load(read());
  edit.addEventListener('click',()=>{editing=!editing;gridElement.classList.toggle('editing',editing);edit.setAttribute('aria-pressed',String(editing));edit.title=editing?'Завершити редагування':'Редагувати віджети';edit.setAttribute('aria-label',edit.title);grid.enableMove(editing);grid.enableResize(editing);if(!editing)save();sync();});
  reset.addEventListener('click',()=>{load(defaultLayout(mode));save();notify('Стандартну розкладку відновлено');});
  matchMedia('(max-width: 700px)').addEventListener('change',event=>{save();mode=event.matches?'mobile':'desktop';switching=true;grid.column(columns(),'none');switching=false;load(read());grid.enableMove(editing);grid.enableResize(editing);});
  icons();
}
