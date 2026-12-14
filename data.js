// Ganti koleksi di sini; VR dan AR otomatis ikut berubah.
const KOLEKSI = [
 {nama:"Candi", info:"Bangunan batu peninggalan masa Hindu-Buddha di Nusantara.", parts:[
  ["box",{width:1.4,height:.3,depth:1.4},"0 .15 0","#77756d"],
  ["box",{width:1,height:.5,depth:1},"0 .55 0","#85837a"],
  ["box",{width:.7,height:.35,depth:.7},"0 .97 0","#77756d"],
  ["cone",{"radius-bottom":.3,"radius-top":.05,height:.5},"0 1.4 0","#85837a"]]},
 {nama:"Gong", info:"Alat musik pukul dari logam, bagian penting dalam gamelan.", parts:[
  ["box",{width:.1,height:1.4,depth:.1},"-.7 .7 0","#6b2d1a"],
  ["box",{width:.1,height:1.4,depth:.1},".7 .7 0","#6b2d1a"],
  ["box",{width:1.6,height:.1,depth:.12},"0 1.4 0","#6b2d1a"],
  ["cylinder",{radius:.5,height:.12},"0 .75 0","#b8892e","90 0 0"],
  ["sphere",{radius:.14},"0 .75 .06","#d4a947"]]},
 {nama:"Tumpeng", info:"Nasi berbentuk kerucut yang disajikan pada acara syukuran.", parts:[
  ["cylinder",{radius:.8,height:.1},"0 .05 0","#a5743f"],
  ["cylinder",{radius:.7,height:.04},"0 .12 0","#3f7a35"],
  ["cone",{"radius-bottom":.45,"radius-top":.02,height:1},"0 .63 0","#f2c230"],
  ["sphere",{radius:.13},".55 .25 0","#c0392b"],
  ["sphere",{radius:.13},"-.55 .25 0","#8a5a2b"],
  ["sphere",{radius:.13},"0 .25 .55","#f5efe0"]]}
];

function el(tag, attrs, parent){
  const e = document.createElement(tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function buatModel(k, parent){
  const g = el("a-entity", {}, parent);
  k.parts.forEach(([t, ukuran, position, color, rotation]) =>
    el("a-"+t, {...ukuran, position, color, rotation: rotation || "0 0 0"}, g));
  return g;
}
