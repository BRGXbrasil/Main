// BRGX Intelligence | Engine | v1.0.0 | deterministic processing | test-only synthetic inputs
function validNumber(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0}

function round(x){return Math.round((x+Number.EPSILON)*10000)/10000}

function analyzeStock(rows,{leadDays=10}={}){
 if(!Array.isArray(rows))throw new TypeError("rows must be array");
 if(!Number.isInteger(leadDays)||leadDays<0||leadDays>365)throw new RangeError("leadDays");
 const seen=new Map();for(const row of rows){let id=String(row?.code??"").trim();if(id)seen.set(id,(seen.get(id)||0)+1)}
 const items=[],rejected=[];
 rows.forEach((row,index)=>{
  let code=String(row?.code??"").trim(),issues=[];
  if(!code)issues.push("missing_code");
  if(code&&seen.get(code)>1)issues.push("duplicate_code");
  if(!validNumber(row?.stock))issues.push("invalid_stock");
  if(!validNumber(row?.outflow30))issues.push("invalid_or_missing_30d_outflow");
  if(row?.inbound!==undefined&&!validNumber(row.inbound))issues.push("invalid_inbound");
  if(row?.minimum!==undefined&&!validNumber(row.minimum))issues.push("invalid_minimum");
  if(issues.length){rejected.push({index,code,issues});return}
  let inbound=row.inbound??0, baseline=row.outflow30>row.stock?row.outflow30:0;
  let recommendedOrder=Math.max(0,round(baseline-inbound));
  let projectedConsumption=round(row.outflow30*leadDays/30);
  let projectedAtArrival=round(row.stock+inbound-projectedConsumption);
  items.push({code,stock:row.stock,outflow30:row.outflow30,minimum:row.minimum??null,inbound,leadDays,projectedConsumption,projectedAtArrival,arrivalRisk:projectedAtArrival<0,recommendedOrder,reviewRequired:projectedAtArrival<0||Boolean(row.ambiguous)})
 });
 return {items,rejected,method:"consumption_30d_when_outflow_exceeds_stock_minus_confirmed_inbound",notice:"Projection assumes uniform demand; validate source dates, units and inbound delivery timing."}
}

function reconcile(a,b,{key="code",value="amount"}={}){
 if(!Array.isArray(a)||!Array.isArray(b))throw new TypeError("two report arrays required");
 let errors=[];
 const collect=(rows,label)=>{let m=new Map();rows.forEach((row,i)=>{let id=String(row?.[key]??"").trim(),n=row?.[value];if(!id||typeof n!=="number"||!Number.isFinite(n)){errors.push(label+":"+i+":invalid");return}if(m.has(id)){errors.push(label+":"+i+":duplicate:"+id);return}m.set(id,n)});return m};
 let am=collect(a,"A"),bm=collect(b,"B"),keys=[...new Set([...am.keys(),...bm.keys()])].sort();
 let differences=keys.filter(k=>!am.has(k)||!bm.has(k)||round(am.get(k)-bm.get(k))!==0).map(code=>({code,A:am.get(code)??null,B:bm.get(code)??null,difference:round((am.get(code)??0)-(bm.get(code)??0)),status:!am.has(code)?"only_in_B":!bm.has(code)?"only_in_A":"value_mismatch"}));
 let totalA=round([...am.values()].reduce((x,y)=>x+y,0)),totalB=round([...bm.values()].reduce((x,y)=>x+y,0));
 return {valid:errors.length===0,errors,totalA,totalB,difference:round(totalA-totalB),differences,warning:"Compare dates, filters, currencies and report granularity before interpreting."}
}

function auditRows(rows,{key="id",required=[key]}={}){
 if(!Array.isArray(rows))throw new TypeError("rows must be an array");
 let seen=new Map(),duplicates=[],missing=Object.fromEntries(required.map(k=>[k,0]));
 rows.forEach((row,index)=>{for(const field of required)if(row?.[field]===null||row?.[field]===undefined||String(row[field]).trim()==="")missing[field]++;
 let id=String(row?.[key]??"").trim();if(!id)return;if(seen.has(id))duplicates.push({key:id,firstIndex:seen.get(id),index});else seen.set(id,index)});
 return {count:rows.length,uniqueValidKeys:seen.size,duplicates,missing,originalsPreserved:true}
}

function conversionMetrics(rows,{opportunities,targetRate=0.15}={}){
 if(!Array.isArray(rows))throw new TypeError("rows must be an array");
 if(!Number.isInteger(opportunities)||opportunities<0)throw new RangeError("opportunities must be a nonnegative integer");
 if(typeof targetRate!=="number"||targetRate<0||targetRate>1)throw new RangeError("invalid targetRate");
 let completed=new Set(),activated=new Set();
 for(const row of rows){if(row?.origin!=="activation")continue;let id=String(row?.client??"").trim();if(!id)continue;activated.add(id);if(row.status==="completed")completed.add(id)}
 return {opportunities,activatedClients:activated.size,completedClients:completed.size,rate:opportunities===0?null:round(completed.size/opportunities),targetRate,targetCompleted:Math.ceil(opportunities*targetRate),notice:"Validating eligible opportunities and attribution period is mandatory."}
}
export { analyzeStock, reconcile, auditRows, conversionMetrics };
