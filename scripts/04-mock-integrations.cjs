const http=require('node:http');
const records=new Map();let seq=0,alerts=0,requests=0;
http.createServer(async(req,res)=>{
  let raw='';for await(const x of req)raw+=x;
  const reply=(status,data)=>{res.writeHead(status,{'content-type':'application/json'});res.end(JSON.stringify(data))};
  if(req.url==='/stats')return reply(200,{records:records.size,alerts,requests});
  try {const b=JSON.parse(raw);
    if(req.url==='/v0/mock-base/mock-table'&&req.method==='PATCH'){
      requests++;
      if(b.performUpsert?.fieldsToMergeOn?.[0]!=='Inquiry ID')return reply(400,{error:'bad upsert'});
      const f=b.records[0].fields,id=f['Inquiry ID'];
      if(id==='failcrm-001')return reply(503,{error:'mock unavailable'});
      const prior=records.get(id),rec=prior?.id||'recMock'+(++seq);
      records.set(id,{id:rec,fields:f});
      return reply(200,{records:[{id:rec,fields:f}],createdRecords:prior?[]:[rec],updatedRecords:prior?[rec]:[]});
    }
    if(req.url==='/api/chat.postMessage'&&req.method==='POST'){
      if(!b.channel||typeof b.text!=='string'||b.text.includes('@')||b.text.includes('customer details'))return reply(400,{ok:false,error:'invalid_or_sensitive'});
      if(b.text.includes('failslack-01'))return reply(200,{ok:false,error:'channel_not_found'});
      alerts++; return reply(200,{ok:true,ts:'000.000'});
    }
    reply(404,{error:'unknown route'});
  }catch(e){reply(500,{error:'bad mock request'})}
}).listen(9988,'127.0.0.1',()=>console.log('MOCK READY'));