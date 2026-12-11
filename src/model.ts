export type Program={id:string;name:string;beneficiaries:number;complete:boolean};
export type Volunteer={id:string;alias:string;role:string};
export function metrics(p:Program[]){return {total:p.length,people:p.reduce((a,b)=>a+b.beneficiaries,0),completion:p.length?Math.round(100*p.filter(x=>x.complete).length/p.length):0};}
export function csvCell(v:string|number){let s=String(v);if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
export function report(p:Program[]){return [['Program','Beneficiaries','Status'],...p.map(x=>[x.name,x.beneficiaries,x.complete?'Complete':'Active'])].map(r=>r.map(csvCell).join(',')).join('\r\n');}