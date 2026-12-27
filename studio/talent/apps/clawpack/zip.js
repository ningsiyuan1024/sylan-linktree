"use strict";
// ZIP32 store mode. All names are UTF-8 and paths are chosen locally by the caller.
const utf8=new TextEncoder();
const crcLookup=Uint32Array.from({length:256},(_,i)=>{
 for(let k=0;k<8;k++)i=(i&1)?(i>>>1)^0xedb88320:i>>>1;
 return i>>>0
});
function makeZIP(files){
 const local=[],central=[];
 let offset=0,dirLength=0;
 for(const [path,content] of files){
  const name=utf8.encode(path),data=typeof content==='string'?utf8.encode(content):content;
  let crc=0xffffffff;
  for(const b of data)crc=crcLookup[(crc^b)&255]^(crc>>>8);
  const header=new Uint8Array(30),v=new DataView(header.buffer);
  v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);
  const now=new Date();
  v.setUint16(10,(now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1),true);
  v.setUint16(12,((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate(),true);
  v.setUint32(14,crc^0xffffffff,true);v.setUint32(18,data.length,true);
  v.setUint32(22,data.length,true);v.setUint16(26,name.length,true);
  local.push(header,name,data);
  const item=new Uint8Array(46),dv=new DataView(item.buffer);
  dv.setUint32(0,0x02014b50,true);dv.setUint16(4,20,true);
  item.set(header.subarray(4),6);dv.setUint32(42,offset,true);
  central.push(item,name);
  offset+=header.length+name.length+data.length;dirLength+=item.length+name.length;
 }
 const end=new Uint8Array(22),dv=new DataView(end.buffer);
 dv.setUint32(0,0x06054b50,true);dv.setUint16(8,files.length,true);dv.setUint16(10,files.length,true);
 dv.setUint32(12,dirLength,true);dv.setUint32(16,offset,true);
 return new Blob([...local,...central,end],{type:'application/zip'})
}
async function eventSheet(){
 const schema='http://schemas.openxmlformats.org',rel=schema+'/officeDocument/2006/relationships';
 const sheet=schema+'/spreadsheetml/2006/main';
 const types='application/vnd.openxmlformats-officedocument.';
 const rows=[['距活动日','事项','负责人','完成情况','备注'],['14 天前','确认日期、场地和人数上限'],['10 天前','发布邀请，测试报名流程'],['7 天前','核对讲者提纲，准备物料'],['3 天前','完成流程彩排与设备测试'],['1 天前','发送路线和现场提醒'],['当天','签到、控场、收集反馈'],['1 天后','整理反馈，汇总复盘']];
 const rels=(type,target)=>`<Relationships xmlns="${schema}/package/2006/relationships"><Relationship Id="rId1" Type="${rel}/${type}" Target="${target}"/></Relationships>`;
 const blob=makeZIP([
  ['[Content_Types].xml',`<Types xmlns="${schema}/package/2006/content-types"><Default Extension="rels" ContentType="${types}package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${types}spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${types}spreadsheetml.worksheet+xml"/></Types>`],
  ['_rels/.rels',rels('officeDocument','xl/workbook.xml')],
  ['xl/workbook.xml',`<workbook xmlns="${sheet}" xmlns:r="${rel}"><sheets><sheet name="筹备倒排表" sheetId="1" r:id="rId1"/></sheets></workbook>`],
  ['xl/_rels/workbook.xml.rels',rels('worksheet','worksheets/sheet1.xml')],
  ['xl/worksheets/sheet1.xml',`<worksheet xmlns="${sheet}"><cols><col min="1" max="1" width="15" customWidth="1"/><col min="2" max="2" width="39" customWidth="1"/><col min="3" max="5" width="20" customWidth="1"/></cols><sheetData>${rows.map((row,i)=>'<row r="'+(i+1)+'">'+row.map((val,j)=>'<c r="'+'ABCDE'[j]+(i+1)+'" t="inlineStr"><is><t>'+val+'</t></is></c>').join('')+'</row>').join('')}</sheetData></worksheet>`]
 ]);
 return new Uint8Array(await blob.arrayBuffer())
}
