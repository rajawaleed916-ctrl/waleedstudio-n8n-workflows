const assert=require('node:assert/strict');
const endpoint='http://127.0.0.1:5678/webhook/trade-quote-intake';
const base={inquiry_id:'normal-0001',email:'demo@example.invalid',service:'plumbing',postcode:'35394',description:'Synthetic quote request for heating maintenance',urgency:'normal'};
const cases=[
 ['normal',base,201,'saved_and_notified','plumbing'],
 ['replay',base,200,'replayed','plumbing'],
 ['urgent',{...base,inquiry_id:'urgent-0001',service:'heating',urgency:'urgent'},201,'saved_and_notified','heating'],
 ['manual',{...base,inquiry_id:'review-0001',postcode:'bad'},201,'saved_and_notified','manual-review'],
 ['invalid',{...base,inquiry_id:'bad',email:'bad'},422,'invalid_input',undefined],
 ['crm-failure',{...base,inquiry_id:'failcrm-001'},502,'storage_failed',undefined],
 ['slack-failure',{...base,inquiry_id:'failslack-01'},202,'saved_notification_failed','plumbing'],
 ['replay-after-alert-failure',{...base,inquiry_id:'failslack-01'},200,'replayed','plumbing'],
];
(async()=>{for(const [name,p,status,expected,route] of cases){
const r=await fetch(endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(p)});const raw=await r.text();console.log(name,r.status,raw);let data;try{data=JSON.parse(raw)}catch{};assert.equal(r.status,status,name+' status');assert.equal(data.status,expected,name+' body');if(route)assert.equal(data.route,route,name+' route');}
const stats=await (await fetch('http://127.0.0.1:9988/stats')).json();console.log('STATS',stats);assert.deepEqual(stats,{records:4,alerts:3,requests:7});console.log('PASS 8/8 HTTP acceptance cases; four distinct records; three accepted mock Slack notifications; seven storage calls');
})().catch(e=>{console.error(e);process.exit(1)});