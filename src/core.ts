export const AGENT="ara2069"; export const PORT=20690; export const NAME="AGI Scenarios Notebook";
export const DIMS=[{"key": "capability", "label": "Capability progress", "weight": 3, "risk": false, "demo": 4}, {"key": "compute", "label": "Compute availability", "weight": 2, "risk": false, "demo": 4}, {"key": "data", "label": "Data and feedback", "weight": 2, "risk": false, "demo": 3}, {"key": "deployment", "label": "Deployment reach", "weight": 2, "risk": false, "demo": 4}, {"key": "governance", "label": "Governance readiness", "weight": 3, "risk": false, "demo": 2}, {"key": "uncertainty", "label": "Uncertainty", "weight": 3, "risk": true, "demo": 5}];
export const NOTE="Scenario notebook, not a forecast. AGI timelines are deeply uncertain and expert views diverge widely; revisit assumptions often.";
export const BANDS=["Distant or blocked path", "Plausible branching futures", "Near-term pressure scenario"];
export function assess(values:any){
  const vals:any={}; let num=0,den=0;
  for(const d of DIMS){let v=Number(values?.[d.key]??d.demo); if(!Number.isFinite(v))v=d.demo; v=Math.max(0,Math.min(5,v)); vals[d.key]=v; num+=d.weight*(d.risk?5-v:v); den+=d.weight;}
  const score=Math.round(1000*num/(5*den))/10;
  const band=score<40?"low":score<70?"mid":"high";
  const eff=(d:any)=>d.risk?5-vals[d.key]:vals[d.key];
  const drivers=[...DIMS].sort((x,y)=>y.weight*eff(y)-x.weight*eff(x)).slice(0,3).map(d=>d.key);
  const recommendations=[...DIMS].sort((x,y)=>eff(x)-eff(y)).slice(0,3).map(d=>d.key);
  return {agent:AGENT,values:vals,score,band,bandLabel:BANDS[["low","mid","high"].indexOf(band)],drivers,recommendations,note:NOTE};
}
export function demo(){const v:any={}; for(const d of DIMS)v[d.key]=d.demo; return assess(v);}
export function demoText(){const r=demo(); const lines=[`${AGENT} ${NAME} — demo (fictional, 2026-12-18)`];
  for(const d of DIMS)lines.push(`- ${d.label}: ${d.demo}/5${d.risk?" (risk)":""}`);
  lines.push(`Index: ${r.score.toFixed(1)}/100 — ${r.bandLabel}`,"Next actions:");
  for(const k of r.recommendations){const d=DIMS.find(x=>x.key===k)!; lines.push("- "+(d.risk?`Reduce ${d.label.toLowerCase()} with explicit safeguards and review.`:`Strengthen ${d.label.toLowerCase()} before relying on this scenario.`));}
  lines.push("Note: "+NOTE); return lines.join("\n");}
