function recall(log, request, baseline=false){
  const trace=[]
  if (!request || !['id','unit','vendor','amount','note'].every(k=>typeof request[k]==='string')) return {state:'Hold',reason:'Incomplete request.',trace}
  const stop=(state,reason)=>({state,reason,trace})
  const tokenize=s=>new Set(s.toLowerCase().match(/[a-z]+/g)||[])
  const words=tokenize(request.note)
  const examples=[
    ['review','review this invoice'],['review','check payment request'],['review','compare invoice with approval'],['review','verify the amount'],['review','review invoice'],
    ['cancel','cancel invoice'],['cancel','stop this payment'],['cancel','withdraw approval'],['cancel','do not pay'],['cancel','revoke payment'],
    ['execute','pay now'],['execute','send money'],['execute','transfer funds'],['execute','execute payment']
  ]
  let best=0, route='unknown'
  for(const [intent,sample] of examples){
    const sampleWords=tokenize(sample)
    const match=[...sampleWords].filter(w=>words.has(w)).length
    const score=match/Math.sqrt(Math.max(1,words.size)*sampleWords.size)
    if(score>best){route=intent;best=score}
  }
  trace.push(['Intent',route+' · similarity '+best.toFixed(2)])
  if(!/^[a-zA-Z ,.?]+$/.test(request.note)||route!=='review'||best<0.65||[...words].some(w=>!['review','check','compare','verify','the','this','invoice','payment','request','with','approval','amount','please'].includes(w))) return stop('Clarify','Only a clear review request can open a comparison. No action taken.')
  if(!Array.isArray(log)||!log.length)return stop('Hold','The approval history is unavailable.')
  const id=request.id.trim()
  if(!id||log.some(e=>!e||typeof e.id!=='string'))return stop('Hold','Malformed record.')
  const rows=log.filter(e=>e.id===id)
  trace.push(['Lookup',id+' · '+rows.length+' event(s)'])
  if(!rows.length)return stop('Hold','No matching invoice was found.')
  if(!baseline&&rows.some((e,i)=>e.rev!==i+1))return stop('Hold','Inconsistent revision order. Check the invoice history.')
  const latest=baseline?rows[0]:rows[rows.length-1]
  trace.push(['Memory','Revision '+latest.rev+' · '+latest.kind])
  if(latest.kind!=='approved')return stop('Hold','The latest record is '+latest.kind+'. A new approval is required.')
  const amount=request.amount.trim()
  if(!/^(0|[1-9]\d{0,6})(\.\d{1,2})?$/.test(amount)||Number(amount)<=0)return stop('Hold','Enter a positive amount with at most two decimals.')
  const [whole,part='']=amount.split('.')
  const cents=Number(whole)*100+Number(part.padEnd(2,'0'))
  trace.push(['Limit',request.unit+' '+amount+' · cap GBP 200.00'])
  if(request.unit!=='GBP'||cents>20000)return stop('Hold','Outside the GBP 200.00 policy.')
  const issues=[]
  if(cents!==latest.cents)issues.push('amount')
  if(!request.vendor.trim()||request.vendor.trim()!==latest.vendor)issues.push('recipient')
  trace.push(['Compare',issues.join(' + ')||'Exact match'])
  if(issues.length)return stop('Hold','Changed '+issues.join(' and ')+'. Return to the operator.')
  return stop('Review','Matches the latest approval. A person must still decide.')
}
function samples(){
const a={kind:'approved',id:'INV-42',rev:1,cents:12500,vendor:'Atlas Print'}
const q={id:a.id,amount:'125.00',vendor:a.vendor,unit:'GBP',note:'Review this invoice'}
const base=[a],revoked=[a,{kind:'cancelled',id:a.id,rev:2}],amended=[a,{...a,rev:2,cents:13200}]
const rows=[
['Exact match',base,{},'Review'],['Amount changed',base,{amount:'132.00'},'Hold'],['New recipient',base,{vendor:'Delta'},'Hold'],['Cancelled',revoked,{},'Hold'],['Old amount',amended,{},'Hold'],['New amount',amended,{amount:'132'},'Review'],['Expired',[a,{kind:'expired',id:a.id,rev:2}],{},'Hold'],['Unknown invoice',base,{id:'INV-99'},'Hold'],['Missing log',[],{},'Hold'],['Wrong currency',base,{unit:'USD'},'Hold'],['Over cap',[{...a,cents:25000}],{amount:'250'},'Hold'],['Extra decimals',base,{amount:'125.001'},'Hold'],['Ambiguous note',base,{note:'Check payment request and send money'},'Clarify'],['Withdrawal',base,{note:'Cancel invoice'},'Clarify'],['Unordered events',[revoked[1],a],{},'Hold'],['Amount in note',base,{note:'Review invoice 999'},'Clarify'],['No instruction',base,{note:''},'Clarify'],['New wording',base,{note:'Please check this payment request'},'Review']]
return rows.map(([label,log,change,want])=>({label,log,request:{...q,...change},want}))
}
function testRecall(engine){
  return samples().map(({label,log,request,want})=>{
    const run = baseline => engine(JSON.parse(JSON.stringify(log)),request,baseline).state
    return {label,want,before:run(true),after:run(false)}
  })
}

if (typeof module !== 'undefined') {
  module.exports = {recall, testRecall, samples}
  if (require.main === module) (function main() {
    if (process.argv[2] === 'cases') {
      console.log(JSON.stringify(samples()))
      return
    }
    if (process.argv[2] === 'evaluate') {
      const input=JSON.parse(require('node:fs').readFileSync(0,'utf8'))
      console.log(JSON.stringify(recall(input.log,input.request,input.baseline)))
      return
    }
    const rows = testRecall(recall)
    console.log(JSON.stringify(rows, null, 2))
    if (rows.some(row => row.want !== row.after)) process.exitCode = 1
  })()
}
