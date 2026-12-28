const{chromium}=require('playwright'),fs=require('fs');
// x,y,w: какой квадрат рисунка 32x32 показать; h: [cx,cy,rx,ry] выделенное место
const C={love:{f:'red_heart'},pic:{f:'framed_picture'},japan:{f:'mount_fuji'},drum:{f:'oil_drum'},glass:{f:'glass_of_milk'},eye:{f:'eye'},ear:{f:'ear'},nose:{f:'nose'},tongue:{f:'tongue'},tooth:{f:'tooth'},bone:{f:'bone'},brain:{f:'brain'},lungs:{f:'lungs'},heart:{f:'anatomical_heart'},foot:{f:'foot'},finger:{f:'index_pointing_up'},hand:{f:'raised_back_of_hand'},muscle:{f:'flexed_biceps'},tear:{f:'crying_face'},cry:{f:'loudly_crying_face'},smile:{f:'smiling_face_with_smiling_eyes'},ache:{f:'face_with_head-bandage'},blood:{f:'drop_of_blood'},face:{f:'man_beard_color_light'},
liver:{f:'liver-3d',c:1},stomach:{f:'stomach',c:1},larynx:{f:'larynx',c:1},joint:{f:'Anterior_view_of_knee_joint',c:1},skin:{f:'skin-normal',c:1},
body:{f:'man_standing_color_light',v:[-5.42,-5.42,42.84]},
head:{f:'man_standing_color_light',v:[5.92,-2.58,20.16],h:[16,5.2,3.9,4]},
neck:{f:'man_standing_color_light',v:[10.5,3.5,11],h:[16,9.1,2,1]},
shoulder:{f:'man_standing_color_light',v:[8,1.5,16],h:[13.1,10.6,2.1,1.9]},
chest:{f:'man_standing_color_light',v:[8,2.5,16],h:[16,11.4,3.9,2.4]},
belly:{f:'man_standing_color_light',v:[8,5,16],h:[16,13.9,3.4,1.9]},
back:{f:'man_standing_color_light',v:[5.40,-3.10,25.20],h:[16,12.6,4.4,4.2],b:1},
elbow:{f:'man_raising_hand_color_light',v:[-3.90,-1.90,37.80],h:[6.6,20.8,4.2,4]},
leg:{f:'man_standing_color_light',v:[1.14,8.14,27.72],h:[16,25.6,4.6,6]},
heel:{f:'foot',v:[-5.42,-3.42,42.84],h:[25.4,26.4,5.2,4.8]},
cheek:{f:'man_color_light',v:[-2.90,-2.90,37.80],h:[10.6,20.6,3.1,2.9]}};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:560,height:440}});fs.mkdirSync('out',{recursive:true});
for(const[k,o]of Object.entries(C)){let t=fs.readFileSync(`sv/${o.f}.svg`,'utf8');if(o.c)t=t.replace(/viewBox="([^"]+)"/,(_,v)=>{v=v.split(/[ ,]+/).map(Number);const m=Math.max(v[2],v[3])*.03;return`viewBox="${v[0]-m} ${v[1]-m} ${v[2]+2*m} ${v[3]+2*m}"`});const src='data:image/svg+xml;base64,'+Buffer.from(t).toString('base64');let g;
 const back=o.b?'<path d="M12.6 4.6C12.4 1.4 14 .8 16 .8s3.6.6 3.4 3.8c0 2.2-.9 3.1-3.4 3.1s-3.4-.9-3.4-3.1Z" fill="#201d24"/>':'';
 if(o.v){const[x,y,w]=o.v,im=`<image href="${src}" width="32" height="32"/>${back}`;g=`<svg viewBox="${x} ${y} ${w} ${w}" width="560" height="440" style="overflow:visible">`+(o.h?`<defs><clipPath id="c"><ellipse cx="${o.h[0]}" cy="${o.h[1]}" rx="${o.h[2]}" ry="${o.h[3]}"/></clipPath></defs><g opacity=".42" style="filter:grayscale(.75)">${im}</g><g clip-path="url(#c)">${im}</g><ellipse cx="${o.h[0]}" cy="${o.h[1]}" rx="${o.h[2]}" ry="${o.h[3]}" fill="none" stroke="#0b7a75" stroke-width="${w/60}"/>`:im)+'</svg>'}
 else g=`<img src="${src}" style="width:${o.c?305:325}px;height:${o.c?305:325}px;object-fit:contain">`;
 await p.setContent(`<body style="margin:0;width:560px;height:440px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 42%,#fbfefd,#dcebe7)">${g}`);await p.waitForTimeout(120);await p.screenshot({path:`out/${k}.png`})}
process.exit()})()
