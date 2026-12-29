// сжатие комнаты: картинки в webp, числа вершин короче
import{NodeIO}from'@gltf-transform/core';import{ALL_EXTENSIONS,EXTTextureWebP}from'@gltf-transform/extensions';import{quantize,weld,prune,dedup}from'@gltf-transform/functions';import sharp from'sharp';
const[,,a,b]=process.argv,io=new NodeIO().registerExtensions(ALL_EXTENSIONS),d=await io.read(a);
await d.transform(dedup(),prune({keepAttributes:true,keepLeaves:true}),weld(),quantize({pattern:/^(NORMAL|TEXCOORD.*)$/,quantizeNormal:10,quantizeTexcoord:14}));
d.createExtension(EXTTextureWebP).setRequired(true);const nor=new Set,arm=new Set;for(const m of d.getRoot().listMaterials()){nor.add(m.getNormalTexture());arm.add(m.getMetallicRoughnessTexture())}
for(const t of d.getRoot().listTextures()){const al=(await sharp(t.getImage()).metadata()).hasAlpha,q=nor.has(t)?80:arm.has(t)?64:80;let s=sharp(t.getImage());const w=t.getSize()[0];if(arm.has(t)&&w>=512)s=s.resize(Math.round(w/2));t.setImage(await s.webp({quality:q,smartSubsample:true,effort:5}).toBuffer()).setMimeType('image/webp')}
await io.write(b,d);console.log(b,(await import('fs')).statSync(b).size>>10,'КБ')
