(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{id:`prj-104`,budget:4200,code:`PRJ-104`,name:`Core Banking Migration`,client:`Cairo Commercial Bank`,sponsor:`Nadia Fouad, CIO`,manager:`Mahmoud Hamdy`,phase:`Closing`,rag:`green`,start:`2026-01-05`,end:`2026-11-28`,planned:[180,320,420,480,480,420,420,380,380,320,280,120],actual:[180,330,415,470,470,415,410,375,370,315,270,0],note:`Cutover completed on 21 November. Two-week hypercare window closing; the final payment milestone depends on the bank closing three audit actions.`,milestones:[{id:`ms-104-1`,name:`Discovery and current-state assessment signed off`,due:`2026-02-13`,status:`done`,owner:`M. Hamdy`},{id:`ms-104-2`,name:`Target architecture approved by the bank architecture board`,due:`2026-04-10`,status:`done`,owner:`N. Fouad`},{id:`ms-104-3`,name:`Data migration dry run 1 (core accounts)`,due:`2026-06-19`,status:`done`,owner:`A. Zaki`},{id:`ms-104-4`,name:`UAT exit and go-live recommendation`,due:`2026-09-25`,status:`done`,owner:`M. Hamdy`},{id:`ms-104-5`,name:`Production cutover`,due:`2026-11-21`,status:`done`,owner:`S. Ibrahim`},{id:`ms-104-6`,name:`Closure and final acceptance certificate`,due:`2026-12-18`,status:`in_progress`,owner:`M. Hamdy`}]},{id:`prj-108`,budget:2600,code:`PRJ-108`,name:`ERP Rollout — Finance and HR`,client:`Delta Foods`,sponsor:`Hisham Adel, CFO`,manager:`Mahmoud Hamdy`,phase:`Build`,rag:`green`,start:`2026-03-01`,end:`2027-03-31`,planned:[0,0,120,220,300,300,320,340,340,340,220,200],actual:[0,0,110,205,285,295,300,315,320,325,0,0],note:`Finance build is one sprint ahead. HR scope still depends on the payroll parallel-run window in January, which the client has not confirmed.`,milestones:[{id:`ms-108-1`,name:`Process workshops complete (finance, procurement, HR)`,due:`2026-05-08`,status:`done`,owner:`R. Fathy`},{id:`ms-108-2`,name:`Fit-gap register and scope baseline signed off`,due:`2026-06-26`,status:`done`,owner:`H. Adel`},{id:`ms-108-3`,name:`Finance module build complete`,due:`2026-11-27`,status:`done`,owner:`R. Fathy`},{id:`ms-108-4`,name:`Integration test cycle 1 (bank, tax, POS)`,due:`2027-01-22`,status:`in_progress`,owner:`M. Hamdy`},{id:`ms-108-5`,name:`Payroll parallel run`,due:`2027-02-12`,status:`at_risk`,owner:`H. Adel`},{id:`ms-108-6`,name:`Go-live`,due:`2027-03-20`,status:`planned`,owner:`M. Hamdy`}]},{id:`prj-112`,budget:6800,code:`PRJ-112`,name:`Data Centre Consolidation`,client:`Cairo Commercial Bank`,sponsor:`Tarek Sami, COO`,manager:`Yasmine Nabil`,phase:`Transition`,rag:`red`,start:`2025-11-10`,end:`2027-02-28`,planned:[420,480,520,560,600,620,640,620,600,580,540,520],actual:[450,510,560,610,660,700,760,790,720,700,690,640],note:`Cost overrun driven by a second migration wave after the October rack failure. Recovery plan agreed with the sponsor: two waves merged, one vendor milestone de-scoped, and the closure date held.`,milestones:[{id:`ms-112-1`,name:`Site survey and capacity model`,due:`2026-01-16`,status:`done`,owner:`Y. Nabil`},{id:`ms-112-2`,name:`Network spine replacement`,due:`2026-04-24`,status:`done`,owner:`K. Mostafa`},{id:`ms-112-3`,name:`Migration wave 1 — 120 workloads`,due:`2026-07-31`,status:`done`,owner:`K. Mostafa`},{id:`ms-112-4`,name:`Migration wave 2 — 210 workloads`,due:`2026-12-11`,status:`at_risk`,owner:`Y. Nabil`},{id:`ms-112-5`,name:`Decommission legacy facility`,due:`2027-01-29`,status:`planned`,owner:`T. Sami`},{id:`ms-112-6`,name:`Final acceptance and closure`,due:`2027-02-26`,status:`planned`,owner:`Y. Nabil`}]},{id:`prj-115`,budget:1900,code:`PRJ-115`,name:`Customer App v2`,client:`Nile Retail Group`,sponsor:`Mariam Hassan, CDO`,manager:`Mahmoud Hamdy`,phase:`UAT`,rag:`amber`,start:`2026-02-02`,end:`2027-01-30`,planned:[60,140,190,210,220,210,200,180,170,140,120,80],actual:[70,150,205,230,250,245,230,215,205,190,0,0],note:`UAT defect closure is slower than planned: 34 of 61 defects remain open, mostly payment-sheet edge cases. Release scope is being protected by moving two "nice to have" stories to v2.1.`,milestones:[{id:`ms-115-1`,name:`Design system and UX sign-off`,due:`2026-04-17`,status:`done`,owner:`L. Sherif`},{id:`ms-115-2`,name:`Feature-complete build`,due:`2026-08-28`,status:`done`,owner:`A. Hany`},{id:`ms-115-3`,name:`UAT entry`,due:`2026-10-16`,status:`done`,owner:`M. Hassan`},{id:`ms-115-4`,name:`UAT exit — zero severity 1 and 2 defects`,due:`2026-12-20`,status:`at_risk`,owner:`M. Hamdy`},{id:`ms-115-5`,name:`App store submission`,due:`2027-01-15`,status:`planned`,owner:`A. Hany`},{id:`ms-115-6`,name:`Public launch`,due:`2027-01-29`,status:`planned`,owner:`M. Hassan`}]},{id:`prj-119`,budget:1200,code:`PRJ-119`,name:`Contact Centre Replacement`,client:`Nile Retail Group`,sponsor:`Omar Khaled, Head of Service`,manager:`Yasmine Nabil`,phase:`Procurement`,rag:`green`,start:`2026-09-01`,end:`2027-08-31`,planned:[0,0,0,0,0,0,0,0,40,90,120,140],actual:[0,0,0,0,0,0,0,0,35,80,110,95],note:`Two vendors shortlisted after the technical evaluation. Commercial clarification closes 9 January; the award recommendation goes to the investment committee on 14 January.`,milestones:[{id:`ms-119-1`,name:`Requirements and volumetrics agreed`,due:`2026-10-09`,status:`done`,owner:`O. Khaled`},{id:`ms-119-2`,name:`RFP issued to five vendors`,due:`2026-10-30`,status:`done`,owner:`Y. Nabil`},{id:`ms-119-3`,name:`Technical evaluation complete`,due:`2026-12-04`,status:`done`,owner:`M. Hamdy`},{id:`ms-119-4`,name:`Vendor award recommendation`,due:`2027-01-14`,status:`in_progress`,owner:`Y. Nabil`},{id:`ms-119-5`,name:`Contract signature`,due:`2027-02-26`,status:`planned`,owner:`O. Khaled`}]}],t=[{id:`raid-1`,projectId:`prj-112`,type:`issue`,title:`Migration wave 2 is 6 weeks behind after the October rack failure`,detail:`Replacement hardware landed late. Wave 2 is now merged with wave 3 and re-baselined to 11 December.`,owner:`Y. Nabil`,probability:5,impact:5,status:`mitigating`,raised:`2026-10-19`,due:`2026-12-11`},{id:`raid-2`,projectId:`prj-112`,type:`risk`,title:`Cost overrun may exceed the 12% contingency`,detail:`Forecast close at 6.9m against a 6.8m budget. Vendor credit note of 240k under negotiation.`,owner:`T. Sami`,probability:4,impact:4,status:`mitigating`,raised:`2026-11-02`,due:`2027-01-15`},{id:`raid-3`,projectId:`prj-115`,type:`risk`,title:`UAT defect closure rate below plan`,detail:`34 of 61 defects open. Payment-sheet edge cases need a vendor fix from the payment provider.`,owner:`M. Hamdy`,probability:4,impact:3,status:`mitigating`,raised:`2026-11-20`,due:`2026-12-20`},{id:`raid-4`,projectId:`prj-115`,type:`dependency`,title:`Payment provider sandbox for 3-D Secure`,detail:`Provider has not issued test merchant credentials. Blocks the last three checkout scenarios.`,owner:`A. Hany`,probability:3,impact:4,status:`open`,raised:`2026-11-06`,due:`2026-12-15`},{id:`raid-5`,projectId:`prj-108`,type:`assumption`,title:`Payroll parallel run can use the January pay cycle`,detail:`Assumes HR confirms by 20 December. If the cycle is missed, go-live moves to April.`,owner:`H. Adel`,probability:3,impact:5,status:`open`,raised:`2026-11-28`,due:`2026-12-20`},{id:`raid-6`,projectId:`prj-108`,type:`risk`,title:`Tax engine configuration depends on an external adviser`,detail:`Two configuration decisions sit with the client tax adviser; both are on the critical path for integration test 1.`,owner:`R. Fathy`,probability:3,impact:3,status:`mitigating`,raised:`2026-10-30`,due:`2027-01-09`},{id:`raid-7`,projectId:`prj-119`,type:`risk`,title:`Award slips past the committee calendar`,detail:`If the recommendation misses the 14 January committee, contract signature moves to late March and the implementation window shrinks by two months.`,owner:`Y. Nabil`,probability:2,impact:4,status:`open`,raised:`2026-12-01`,due:`2027-01-14`},{id:`raid-8`,projectId:`prj-119`,type:`dependency`,title:`Telephony carrier circuit lead time`,detail:`12 weeks quoted. Order can only be placed after award, so the circuit becomes the critical path.`,owner:`O. Khaled`,probability:4,impact:3,status:`open`,raised:`2026-11-24`,due:`2027-02-26`},{id:`raid-9`,projectId:`prj-104`,type:`issue`,title:`Three internal audit actions open before closure`,detail:`Access-review evidence and two segregation-of-duties exceptions. Closure certificate is held until they clear.`,owner:`N. Fouad`,probability:4,impact:3,status:`mitigating`,raised:`2026-11-25`,due:`2026-12-18`},{id:`raid-10`,projectId:`prj-104`,type:`risk`,title:`Hypercare exit may need one extra week`,detail:`Two low-severity incidents still repeating weekly. Decision point on 18 December.`,owner:`M. Hamdy`,probability:2,impact:2,status:`open`,raised:`2026-12-04`,due:`2026-12-18`},{id:`raid-11`,projectId:`prj-112`,type:`dependency`,title:`Bank change freeze from 20 December`,detail:`No production change is allowed between 20 December and 5 January. Any wave 2 remainder waits for the January window.`,owner:`K. Mostafa`,probability:5,impact:3,status:`open`,raised:`2026-11-30`,due:`2027-01-05`},{id:`raid-12`,projectId:`prj-108`,type:`issue`,title:`Two HR data-cleansing owners left the client team`,detail:`Backfill named on 8 December. Data cleansing is 3 weeks behind but not yet on the critical path.`,owner:`H. Adel`,probability:3,impact:2,status:`mitigating`,raised:`2026-12-08`,due:`2026-12-22`}],n=[{id:`del-1`,projectId:`prj-104`,name:`Closure report and lessons learned`,due:`2026-12-18`,status:`submitted`,approver:`N. Fouad`},{id:`del-2`,projectId:`prj-104`,name:`Final acceptance certificate`,due:`2026-12-18`,status:`pending`,approver:`T. Sami`},{id:`del-3`,projectId:`prj-108`,name:`Fit-gap register v2`,due:`2026-06-26`,status:`signed_off`,approver:`H. Adel`,signedAt:`2026-06-24T09:20:00.000Z`},{id:`del-4`,projectId:`prj-108`,name:`Integration test strategy`,due:`2026-12-19`,status:`submitted`,approver:`H. Adel`},{id:`del-5`,projectId:`prj-108`,name:`Payroll parallel-run plan`,due:`2027-01-08`,status:`pending`,approver:`H. Adel`},{id:`del-6`,projectId:`prj-112`,name:`Wave 2 migration runbook`,due:`2026-12-09`,status:`rejected`,approver:`K. Mostafa`},{id:`del-7`,projectId:`prj-112`,name:`Revised cost forecast and recovery plan`,due:`2026-12-16`,status:`submitted`,approver:`T. Sami`},{id:`del-8`,projectId:`prj-115`,name:`UAT exit report`,due:`2026-12-20`,status:`pending`,approver:`M. Hassan`},{id:`del-9`,projectId:`prj-115`,name:`App store release pack`,due:`2027-01-12`,status:`pending`,approver:`M. Hassan`},{id:`del-10`,projectId:`prj-119`,name:`Vendor evaluation scorecard`,due:`2026-12-04`,status:`signed_off`,approver:`O. Khaled`,signedAt:`2026-12-03T14:05:00.000Z`},{id:`del-11`,projectId:`prj-119`,name:`Award recommendation paper`,due:`2027-01-12`,status:`pending`,approver:`O. Khaled`}];function r(){return{version:2,currency:`EGP`,year:2026,projects:e,raid:t,deliverables:n,updatedAt:new Date().toISOString()}}var i=`northwind-pmo-v2`,a=new Set,o=s();function s(){try{let e=localStorage.getItem(i);if(e){let t=JSON.parse(e);if(t&&t.version===2&&Array.isArray(t.projects))return t}}catch{}return r()}function c(){o={...o,updatedAt:new Date().toISOString()};try{localStorage.setItem(i,JSON.stringify(o))}catch{}}function l(){return o}function u(e){a.add(e)}function d(e){o=e,c(),a.forEach(e=>e())}function f(){d(r())}function p(e){return`${e}-${Math.random().toString(36).slice(2,8)}`}function m(e){o.year;let t=h(e.budget,e.start,e.end),n={id:p(`prj`),code:e.code,name:e.name,client:e.client,sponsor:e.sponsor,manager:e.manager,phase:e.phase,rag:e.rag,start:e.start,end:e.end,budget:Math.round(e.budget),planned:t,actual:Array(12).fill(0),milestones:[],note:``};return d({...o,projects:[...o.projects,n]}),n}function h(e,t,n){let r=o.year,i=Array(12).fill(0),a=new Date(t),s=new Date(n),c=a.getFullYear()<r?0:a.getMonth(),l=s.getFullYear()>r?11:s.getMonth(),u=Math.max(1,l-c+1),d=Math.round(e/u);for(let e=c;e<=l;e++)i[e]=d;return i}function g(e,t,n){d({...o,projects:o.projects.map(r=>r.id===e?{...r,actual:r.actual.map((e,r)=>r===t?Math.max(0,Math.round(n)):e)}:r)})}function _(e,t){d({...o,projects:o.projects.map(n=>n.id===e?{...n,rag:t}:n)})}function v(e,t){d({...o,projects:o.projects.map(n=>n.id===e?{...n,note:t}:n)})}function y(e,t,n){d({...o,projects:o.projects.map(r=>r.id===e?{...r,milestones:r.milestones.map(e=>e.id===t?{...e,status:n}:e)}:r)})}function ee(e,t){d({...o,projects:o.projects.map(n=>n.id===e?{...n,milestones:[...n.milestones,{...t,id:p(`ms`)}]}:n)})}function b(e){d({...o,raid:[{...e,id:p(`raid`)},...o.raid]})}function te(e,t){d({...o,raid:o.raid.map(n=>n.id===e?{...n,status:t}:n)})}function ne(e,t,n){d({...o,deliverables:o.deliverables.map(r=>r.id===e?{...r,status:t,signedAt:t===`signed_off`?new Date().toISOString():void 0,approver:n??r.approver}:r)})}var x=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function S(e){let t=Math.abs(e);return t>=1e3?`EGP ${(e/1e3).toFixed(t>=1e4?1:2)}m`:`EGP ${Math.round(e)}k`}function C(e){return Math.abs(e)>=1e3?`${(e/1e3).toFixed(1)}m`:`${Math.round(e)}k`}var w=e=>`${Math.round(e)}%`;function T(e){return e?new Date(e).toLocaleDateString(`en-GB`,{day:`2-digit`,month:`short`,year:`numeric`}):`—`}function E(e){return e?new Date(e).toLocaleDateString(`en-GB`,{day:`2-digit`,month:`short`}):`—`}function D(e,t=new Date){let n=new Date(e).setHours(0,0,0,0),r=new Date(t).setHours(0,0,0,0);return Math.round((n-r)/864e5)}function O(e){let t=D(e);return t===0?`today`:t===1?`tomorrow`:t>1?`in ${t} days`:`${Math.abs(t)} days ago`}var k=e=>`<span class="chip ${e}"><span class="dot"></span>${e===`green`?`On track`:e===`amber`?`Watch`:`Off track`}</span>`,A={pending:[`Awaiting submission`,`plain`],submitted:[`In review`,`blue`],signed_off:[`Signed off`,`green`],rejected:[`Returned`,`red`]},j=e=>{let[t,n]=A[e];return`<span class="chip ${n}">${t}</span>`},M={open:[`Open`,`red`],mitigating:[`Mitigating`,`amber`],closed:[`Closed`,`green`]},N=e=>{let[t,n]=M[e];return`<span class="chip ${n}">${t}</span>`},P={risk:`Risk`,assumption:`Assumption`,issue:`Issue`,dependency:`Dependency`};function F(e,t){let n=e*t;return n>=15?`high`:n>=8?`medium`:`low`}function I(e,t){let n=F(e,t);return n===`high`?`#fecaca`:n===`medium`?`#fde68a`:`#dcfce7`}var L;function R(e){document.querySelector(`.toast`)?.remove();let t=document.createElement(`div`);t.className=`toast`,t.textContent=e,document.body.appendChild(t),window.clearTimeout(L),L=window.setTimeout(()=>t.remove(),2600)}function z({title:e,body:t,submitLabel:n=`Save`,onSubmit:r}){let i=document.createElement(`div`);i.className=`modal-backdrop`,i.innerHTML=`
    <div class="modal" role="dialog" aria-modal="true" aria-label="${x(e)}">
      <div class="modal-head">
        <h2>${x(e)}</h2>
        <button class="btn btn-ghost btn-sm" data-close aria-label="Close">✕</button>
      </div>
      <form>
        <div class="modal-body">${t}</div>
        <div class="modal-foot">
          <button type="button" class="btn" data-close>Cancel</button>
          <button type="submit" class="btn btn-primary">${x(n)}</button>
        </div>
      </form>
    </div>`;let a=()=>i.remove();i.addEventListener(`click`,e=>{e.target===i&&a()}),i.querySelectorAll(`[data-close]`).forEach(e=>e.addEventListener(`click`,a)),i.querySelector(`form`)?.addEventListener(`submit`,e=>{e.preventDefault(),r(new FormData(e.target),a)}),document.body.appendChild(i),i.querySelector(`input, select, textarea`)?.focus()}function B(e,t){let n=e.budget,r=e.actual.reduce((e,t)=>e+t,0),i=0;e.actual.forEach((e,t)=>{e>0&&(i=t)});let a=e.planned.slice(0,i+1).reduce((e,t)=>e+t,0),o=r-a,s=a>0?r/a*n:n,c=e.milestones.filter(e=>e.status===`done`).length,l=[...e.milestones].filter(e=>e.status!==`done`).sort((e,t)=>new Date(e.due).getTime()-new Date(t.due).getTime())[0];return{budget:n,actual:r,plannedToDate:a,variance:o,variancePct:a?o/a*100:0,consumedPct:n?r/n*100:0,forecast:s,milestoneDone:c,milestoneTotal:e.milestones.length,openHighRisks:t.filter(t=>t.projectId===e.id&&t.status!==`closed`&&t.probability*t.impact>=15).length,nextMilestone:l}}function V(e){let t=e.projects.map(t=>({project:t,metrics:B(t,e.raid)})),n=t.reduce((e,t)=>e+t.metrics.budget,0),r=t.reduce((e,t)=>e+t.metrics.actual,0),i=t.reduce((e,t)=>e+t.metrics.plannedToDate,0),a=t.reduce((e,t)=>e+t.metrics.forecast,0),o={green:e.projects.filter(e=>e.rag===`green`).length,amber:e.projects.filter(e=>e.rag===`amber`).length,red:e.projects.filter(e=>e.rag===`red`).length},s=e.raid.filter(e=>e.status!==`closed`),c=s.filter(e=>e.probability*e.impact>=15),l=e.projects.flatMap(e=>e.milestones.map(t=>({milestone:t,project:e}))),u=l.filter(({milestone:e})=>e.status!==`done`&&D(e.due)>=-3).sort((e,t)=>new Date(e.milestone.due).getTime()-new Date(t.milestone.due).getTime()),d=l.filter(({milestone:e})=>e.status!==`done`&&D(e.due)<0);return{metrics:t,budget:n,actual:r,plannedToDate:i,forecast:a,variance:r-i,consumedPct:n?r/n*100:0,rag:o,openRaid:s,highRaid:c,upcoming:u,overdue:d,pendingSignOff:e.deliverables.filter(e=>e.status===`submitted`||e.status===`pending`)}}var H=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function U(e,t){return H.map((n,r)=>e.reduce((e,n)=>e+n[t][r],0))}var W={green:`#22c55e`,amber:`#f59e0b`,red:`#ef4444`};function G(e,t,n,r=240){let i={top:16,right:16,bottom:28,left:52},a=720-i.left-i.right,o=r-i.top-i.bottom,s=e=>{let t=0;return e.map(e=>t+=e)},c=s(e),l=s(t),u=Math.max(...c,...l,1)*1.08,d=e=>i.left+a*e/(n.length-1),f=e=>i.top+o-o*e/u,p=(e,t=e.length-1)=>e.slice(0,t+1).map((e,t)=>`${t===0?`M`:`L`}${d(t).toFixed(1)},${f(e).toFixed(1)}`).join(` `),m=Math.max(0,t.findLastIndex(e=>e>0)),h=`${p(c)} L${d(n.length-1)},${f(0)} L${d(0)},${f(0)} Z`,g=Array.from({length:5},(e,t)=>{let n=u/4*t;return`<line x1="${i.left}" x2="${720-i.right}" y1="${f(n)}" y2="${f(n)}" stroke="#eef1f6" />
      <text x="${i.left-10}" y="${f(n)+4}" text-anchor="end">${Math.round(n/1e3)}m</text>`}).join(``),_=n.map((e,t)=>t%2==0?`<text x="${d(t)}" y="${r-8}" text-anchor="middle">${x(e)}</text>`:``).join(``);return`<svg class="chart" viewBox="0 0 720 ${r}" role="img" aria-label="Cumulative planned against actual spend">
    <defs>
      <linearGradient id="planFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bfdbfe" stop-opacity=".85" />
        <stop offset="100%" stop-color="#eff6ff" stop-opacity=".2" />
      </linearGradient>
    </defs>
    ${g}
    <path d="${h}" fill="url(#planFill)" />
    <path d="${p(c)}" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 4" />
    <path d="${p(l,m)}" fill="none" stroke="#1d4ed8" stroke-width="2.5" stroke-linecap="round" />
    ${l.slice(0,m+1).map((e,t)=>`<circle cx="${d(t)}" cy="${f(e)}" r="3" fill="#fff" stroke="#1d4ed8" stroke-width="2" />`).join(``)}
    ${_}
  </svg>`}function K(e,t=new Date){let n={top:26,right:18,bottom:24,left:132},r=n.top+e.length*34+n.bottom,i=760-n.left-n.right,a=e.map(e=>new Date(e.start).getTime()),o=e.map(e=>new Date(e.end).getTime()),s=Math.min(...a,t.getTime()),c=Math.max(...o,t.getTime()),l=Math.max(1,c-s),u=e=>n.left+(e-s)/l*i,d=[],f=new Date(s);for(f.setDate(1),f.setMonth(f.getMonth()+1);f.getTime()<c;)d.push(`<line x1="${u(f.getTime())}" x2="${u(f.getTime())}" y1="${n.top-8}" y2="${r-n.bottom}" stroke="#f1f5f9" />
       <text x="${u(f.getTime())}" y="${r-8}" text-anchor="middle">${f.toLocaleDateString(`en-GB`,{month:`short`})}</text>`),f.setMonth(f.getMonth()+1);let p=e.map((e,t)=>{let r=n.top+t*34,i=u(new Date(e.start).getTime()),a=u(new Date(e.end).getTime()),o=e.milestones.map(e=>{let t=u(new Date(e.due).getTime()),n=e.status===`done`?`#16a34a`:e.status===`at_risk`?`#f59e0b`:e.status===`in_progress`?`#1d4ed8`:`#cbd5e1`;return`<rect x="${t-4}" y="${r+17-8}" width="8" height="8" transform="rotate(45 ${t} ${r+17-4})" fill="${n}" />`}).join(``);return`
        <text x="${n.left-12}" y="${r+17+1}" text-anchor="end" font-weight="600" fill="#0f172a">${x(e.code)}</text>
        <text x="${n.left-12}" y="${r+17+13}" text-anchor="end" fill="#94a3b8" font-size="10">${x(e.phase)}</text>
        <rect x="${i}" y="${r+17-7}" width="${Math.max(6,a-i)}" height="14" rx="7" fill="${W[e.rag]}" opacity=".16" />
        <rect x="${i}" y="${r+17-3}" width="${Math.max(6,a-i)}" height="6" rx="3" fill="${W[e.rag]}" opacity=".55" />
        ${o}`}).join(``),m=u(t.getTime());return`<svg class="chart" viewBox="0 0 760 ${r}" role="img" aria-label="Portfolio timeline">
    ${d.join(``)}
    ${p}
    <line x1="${m}" x2="${m}" y1="${n.top-12}" y2="${r-n.bottom}" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="4 3" />
    <text x="${m+4}" y="${n.top-14}" fill="#1d4ed8" font-weight="600" font-size="10">TODAY</text>
  </svg>`}function q(e,t,n,r=new Date){let i={left:10,right:10,top:34},a=700-i.left-i.right,o=new Date(t).getTime(),s=new Date(n).getTime(),c=Math.max(1,s-o),l=e=>i.left+(e-o)/c*a,u=e.map((e,t)=>{let n=l(new Date(e.due).getTime()),r=e.status===`done`?`#16a34a`:e.status===`at_risk`?`#f59e0b`:e.status===`in_progress`?`#1d4ed8`:`#cbd5e1`,a=t%2==0?96:82;return`<g>
        <line x1="${n}" x2="${n}" y1="${i.top}" y2="78" stroke="${r}" stroke-width="1.5" opacity=".45" />
        <circle cx="${n}" cy="${i.top}" r="5" fill="${r}" />
        <text x="${n}" y="${a}" text-anchor="middle" font-size="10">${x(E(e.due))}</text>
      </g>`}).join(``),d=l(r.getTime()),f=r.getTime()>=o&&r.getTime()<=s;return`<svg class="chart" viewBox="0 0 700 104" role="img" aria-label="Milestone dates">
    <line x1="${i.left}" x2="${700-i.right}" y1="${i.top}" y2="${i.top}" stroke="#e2e8f0" stroke-width="2" />
    ${u}
    ${f?`<line x1="${d}" x2="${d}" y1="${i.top-16}" y2="82" stroke="#1d4ed8" stroke-dasharray="4 3" />`:``}
  </svg>`}function J(e,t=168){let n=e.reduce((e,t)=>e+t.value,0)||1,r=t/2-12,i=2*Math.PI*r,a=0,o=e.map(e=>{let o=e.value/n*i,s=`<circle cx="${t/2}" cy="${t/2}" r="${r}" fill="none" stroke="${e.color}"
        stroke-width="16" stroke-dasharray="${o} ${i-o}"
        stroke-dashoffset="${-a}" transform="rotate(-90 ${t/2} ${t/2})" stroke-linecap="butt" />`;return a+=o,s}).join(``);return`<svg class="chart" viewBox="0 0 ${t} ${t}" style="max-width:${t}px" role="img" aria-label="Portfolio status split">
    <circle cx="${t/2}" cy="${t/2}" r="${r}" fill="none" stroke="#f1f5f9" stroke-width="16" />
    ${o}
    <text x="${t/2}" y="${t/2-2}" text-anchor="middle" font-size="26" font-weight="700" fill="#0f172a">${n}</text>
    <text x="${t/2}" y="${t/2+16}" text-anchor="middle" font-size="11" fill="#64748b">projects</text>
  </svg>`}function Y(e){let t=[];for(let n=5;n>=1;n--)for(let r=1;r<=5;r++){let i=e.filter(e=>e.probability===r&&e.impact===n&&e.status!==`closed`),a=i.map(e=>e.title).join(` · `);t.push(`<div class="heat-cell" style="background:${I(r,n)}" title="${x(a)}">
          ${i.length||``}
        </div>`)}let n=[5,4,3,2,1].map(e=>`<div class="heat-axis">${e}</div>`).join(``),r=[1,2,3,4,5].map(e=>`<div class="heat-axis">${e}</div>`).join(``);return`<div class="heat-wrap">
    <div class="heat-y">Impact</div>
    <div class="heat-grid-area">
      <div class="heat-rows">${n}</div>
      <div class="heat">${t.join(``)}</div>
      <div class="heat-cols">${r}</div>
      <div class="heat-x">Probability</div>
    </div>
  </div>`}function X(e,t,n=46,r=30){let i=Math.max(e,t,1),a=e=>Math.max(e>0?2:0,e/i*(r-4));return`<svg class="chart" viewBox="0 0 ${n} ${r}" style="max-width:${n}px" aria-hidden="true">
    <rect x="6" y="${r-a(e)}" width="13" height="${a(e)}" rx="2" fill="#cbd5e1" />
    <rect x="24" y="${r-a(t)}" width="13" height="${a(t)}" rx="2" fill="#1d4ed8" />
  </svg>`}function re(e){let t=V(e),n=U(e.projects,`planned`),r=U(e.projects,`actual`),i=[...t.openRaid].sort((e,t)=>t.probability*t.impact-e.probability*e.impact).slice(0,5),a=t.variance>0?Math.abs(t.variance)/(t.plannedToDate||1)>.05?`red`:`amber`:`green`;return`
  <div class="page-head">
    <div>
      <h1>Portfolio overview</h1>
      <p class="lede">Five active projects across two clients. Budget, schedule and risk position for the reporting year ${e.year}.</p>
    </div>
    <div class="row">
      <button class="btn" data-action="add-project">+ New project</button>
      <a class="btn btn-primary" href="#/report">Weekly status report</a>
    </div>
  </div>

  <div class="grid g-4" style="margin-bottom:16px">
    <div class="card kpi">
      <div class="label">Approved budget</div>
      <div class="value">${S(t.budget)}</div>
      <div class="foot">${e.projects.length} projects · ${new Set(e.projects.map(e=>e.client)).size} clients</div>
    </div>
    <div class="card kpi">
      <div class="label">Actual to date</div>
      <div class="value">${S(t.actual)}</div>
      <div class="foot">${w(t.consumedPct)} of approved budget consumed</div>
    </div>
    <div class="card kpi">
      <div class="label">Variance to plan</div>
      <div class="value">${t.variance>0?`+`:``}${C(t.variance)}</div>
      <div class="foot"><span class="chip ${a}">${t.variance>0?`Over plan`:`Under plan`}</span> against ${C(t.plannedToDate)} planned</div>
    </div>
    <div class="card kpi">
      <div class="label">Open RAID items</div>
      <div class="value">${t.openRaid.length} <small>· ${t.highRaid.length} high</small></div>
      <div class="foot">${t.overdue.length} milestone${t.overdue.length===1?``:`s`} past due</div>
    </div>
  </div>

  <div class="grid" style="grid-template-columns: 2fr 1fr; margin-bottom:16px">
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Budget burn</div>
          <div class="card-sub">Cumulative planned against actual, all projects, ${e.year}</div>
        </div>
        <span class="chip ${a}">${t.variance>0?`+`:``}${C(t.variance)} to plan</span>
      </div>
      <div class="card-body">
        ${G(n,r,H)}
        <div class="legend">
          <span><i style="background:#60a5fa"></i>Planned</span>
          <span><i style="background:#1d4ed8"></i>Actual</span>
          <span class="muted">Figures in EGP, cumulative</span>
        </div>
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Delivery status</div>
          <div class="card-sub">RAG position this week</div>
        </div>
      </div>
      <div class="card-body" style="display:flex;flex-direction:column;align-items:center;gap:14px">
        ${J([{label:`On track`,value:t.rag.green,color:`#22c55e`},{label:`Watch`,value:t.rag.amber,color:`#f59e0b`},{label:`Off track`,value:t.rag.red,color:`#ef4444`}])}
        <div class="stack" style="width:100%">
          <div class="between tiny"><span class="chip green"><span class="dot"></span>On track</span><span class="strong">${t.rag.green}</span></div>
          <div class="between tiny"><span class="chip amber"><span class="dot"></span>Watch</span><span class="strong">${t.rag.amber}</span></div>
          <div class="between tiny"><span class="chip red"><span class="dot"></span>Off track</span><span class="strong">${t.rag.red}</span></div>
        </div>
      </div>
    </section>
  </div>

  <section class="card" style="margin-bottom:16px">
    <div class="card-head">
      <div>
        <div class="card-title">Projects</div>
        <div class="card-sub">Budget, consumption and the next commitment for each project</div>
      </div>
      <a class="btn btn-sm" href="#/projects">All projects</a>
    </div>
    <div style="overflow:auto">
      <table class="table">
        <thead>
          <tr>
            <th>Project</th><th>Client</th><th>Status</th><th>Phase</th>
            <th class="right">Budget</th><th class="right">Actual</th><th style="width:150px">Consumed</th>
            <th>Next milestone</th><th></th>
          </tr>
        </thead>
        <tbody>
          ${t.metrics.map(({project:e,metrics:t})=>`
            <tr>
              <td>
                <a href="#/project/${e.id}" class="strong">${x(e.name)}</a>
                <div class="tiny muted mono">${x(e.code)}</div>
              </td>
              <td>${x(e.client)}</td>
              <td>${k(e.rag)}</td>
              <td>${x(e.phase)}</td>
              <td class="right num">${S(t.budget)}</td>
              <td class="right num">${S(t.actual)}</td>
              <td>
                <div class="bar ${t.consumedPct>100?`bad`:t.consumedPct>92?`warn`:``}">
                  <span style="width:${Math.min(100,t.consumedPct).toFixed(0)}%"></span>
                </div>
                <div class="tiny muted" style="margin-top:4px">${w(t.consumedPct)} of budget</div>
              </td>
              <td>
                ${t.nextMilestone?`<div>${x(t.nextMilestone.name.length>34?t.nextMilestone.name.slice(0,34)+`…`:t.nextMilestone.name)}</div>
                     <div class="tiny muted">${E(t.nextMilestone.due)} · ${O(t.nextMilestone.due)}</div>`:`<span class="muted tiny">All milestones complete</span>`}
              </td>
              <td class="right"><a class="btn btn-sm" href="#/project/${e.id}">Open</a></td>
            </tr>`).join(``)}
        </tbody>
      </table>
    </div>
  </section>

  <div class="grid g-2">
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Next 30 days</div>
          <div class="card-sub">Milestones and decisions coming up</div>
        </div>
        <a class="btn btn-sm" href="#/projects">Timeline</a>
      </div>
      <div class="card-body stack">
        ${t.upcoming.slice(0,6).map(({milestone:e,project:t})=>`
          <div class="between" style="gap:12px">
            <div style="min-width:0">
              <div class="strong" style="font-size:13px">${x(e.name)}</div>
              <div class="tiny muted">${x(t.code)} · ${x(t.name)}</div>
            </div>
            <div style="text-align:right;white-space:nowrap">
              <div class="tiny strong">${E(e.due)}</div>
              <div class="tiny muted">${O(e.due)}</div>
            </div>
          </div>`).join(``)||`<div class="empty">Nothing scheduled in the next 30 days.</div>`}
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Top risks and issues</div>
          <div class="card-sub">Ranked by probability × impact</div>
        </div>
        <a class="btn btn-sm" href="#/raid">RAID log</a>
      </div>
      <div class="card-body stack">
        ${i.map(t=>{let n=e.projects.find(e=>e.id===t.projectId),r=F(t.probability,t.impact);return`
          <div class="between" style="gap:12px;align-items:flex-start">
            <div style="min-width:0">
              <div class="strong" style="font-size:13px">${x(t.title)}</div>
              <div class="tiny muted">${P[t.type]} · ${x(n?.code??``)} · ${x(t.owner)}</div>
            </div>
            <span class="chip ${r===`high`?`red`:r===`medium`?`amber`:`green`}">${t.probability*t.impact}</span>
          </div>`}).join(``)}
      </div>
    </section>
  </div>

  <section class="card" style="margin-top:16px">
    <div class="card-head">
      <div>
        <div class="card-title">Portfolio timeline</div>
        <div class="card-sub">Delivery windows with milestone markers</div>
      </div>
    </div>
    <div class="card-body">${K(e.projects)}</div>
  </section>

  <section class="card" style="margin-top:16px">
    <div class="card-head">
      <div>
        <div class="card-title">Risk heat map</div>
        <div class="card-sub">Open items by probability and impact</div>
      </div>
      <a class="btn btn-sm" href="#/raid">Open RAID log</a>
    </div>
    <div class="card-body" style="display:grid;grid-template-columns:340px 1fr;gap:28px;align-items:center">
      ${Y(e.raid)}
      <div class="tiny muted">
        Probability runs left to right (1–5), impact runs bottom to top (1–5). Each cell shows how many open
        items sit in it; hover for the titles. Red cells are the ones the steering committee sees first.
      </div>
    </div>
  </section>`}function ie(e){return`
  <div class="page-head">
    <div>
      <h1>Projects</h1>
      <p class="lede">Every project in the portfolio with its budget position, milestone progress and current status.</p>
    </div>
    <button class="btn btn-primary" data-action="add-project">+ New project</button>
  </div>

  <div class="grid g-2">
    ${V(e).metrics.map(({project:e,metrics:t})=>{let n=t.milestoneTotal?t.milestoneDone/t.milestoneTotal*100:0;return`
      <section class="card">
        <div class="card-head">
          <div>
            <div class="tiny mono muted">${x(e.code)}</div>
            <a href="#/project/${e.id}"><div class="card-title" style="font-size:15px">${x(e.name)}</div></a>
            <div class="card-sub">${x(e.client)} · ${x(e.phase)}</div>
          </div>
          ${k(e.rag)}
        </div>
        <div class="card-body">
          <div class="grid" style="grid-template-columns:repeat(3,1fr);gap:12px">
            <div>
              <div class="tiny muted">Budget</div>
              <div class="strong num">${S(t.budget)}</div>
            </div>
            <div>
              <div class="tiny muted">Actual</div>
              <div class="strong num">${S(t.actual)}</div>
            </div>
            <div>
              <div class="tiny muted">Forecast</div>
              <div class="strong num">${S(t.forecast)}</div>
            </div>
          </div>

          <div class="sep"></div>

          <div class="between tiny" style="margin-bottom:6px">
            <span class="muted">Budget consumed</span>
            <span class="strong">${w(t.consumedPct)}</span>
          </div>
          <div class="bar ${t.consumedPct>100?`bad`:t.consumedPct>92?`warn`:``}">
            <span style="width:${Math.min(100,t.consumedPct).toFixed(0)}%"></span>
          </div>

          <div class="between tiny" style="margin:12px 0 6px">
            <span class="muted">Milestones</span>
            <span class="strong">${t.milestoneDone}/${t.milestoneTotal}</span>
          </div>
          <div class="bar"><span style="width:${n.toFixed(0)}%;background:#16a34a"></span></div>

          <div class="between" style="margin-top:14px">
            <div class="tiny muted">
              ${t.nextMilestone?`Next: ${x(t.nextMilestone.name)} · ${E(t.nextMilestone.due)}`:`All milestones complete`}
            </div>
            <a class="btn btn-sm" href="#/project/${e.id}">Open</a>
          </div>
        </div>
      </section>`}).join(``)}
  </div>`}function ae(e,t){let n=e.projects.find(e=>e.id===t);if(!n)return`<div class="page"><div class="empty">Project not found. <a href="#/projects">Back to projects</a></div></div>`;let r=B(n,e.raid),i=e.raid.filter(e=>e.projectId===n.id),a=e.deliverables.filter(e=>e.projectId===n.id),o=i.filter(e=>e.status!==`closed`);return`
  <div class="page-head">
    <div>
      <div class="row" style="gap:10px;margin-bottom:6px">
        <span class="tiny mono muted">${x(n.code)}</span>
        ${k(n.rag)}
        <span class="chip plain">${x(n.phase)}</span>
      </div>
      <h1>${x(n.name)}</h1>
      <p class="lede">${x(n.client)} · Sponsor ${x(n.sponsor)} · Delivery manager ${x(n.manager)} · ${T(n.start)} to ${T(n.end)}</p>
    </div>
    <div class="row">
      <select class="select" data-action="set-rag" data-project="${n.id}" aria-label="Set project status" style="width:150px">
        <option value="green" ${n.rag===`green`?`selected`:``}>On track</option>
        <option value="amber" ${n.rag===`amber`?`selected`:``}>Watch</option>
        <option value="red" ${n.rag===`red`?`selected`:``}>Off track</option>
      </select>
      <button class="btn" data-action="log-spend" data-project="${n.id}">Log spend</button>
    </div>
  </div>

  <div class="grid g-4" style="margin-bottom:16px">
    <div class="card kpi"><div class="label">Budget</div><div class="value">${S(r.budget)}</div><div class="foot">Approved baseline</div></div>
    <div class="card kpi"><div class="label">Actual</div><div class="value">${S(r.actual)}</div><div class="foot">${w(r.consumedPct)} consumed</div></div>
    <div class="card kpi"><div class="label">Variance</div><div class="value">${r.variance>0?`+`:``}${S(r.variance)}</div><div class="foot">${r.variance>0?`Over`:`Under`} plan to date</div></div>
    <div class="card kpi"><div class="label">Milestones</div><div class="value">${r.milestoneDone}<small>/${r.milestoneTotal}</small></div><div class="foot">${o.length} open RAID items</div></div>
  </div>

  <section class="card" style="margin-bottom:16px">
    <div class="card-head">
      <div><div class="card-title">Spend curve</div><div class="card-sub">Cumulative planned against actual for ${e.year}</div></div>
    </div>
    <div class="card-body">${G(n.planned,n.actual,H)}</div>
  </section>

  <section class="card" style="margin-bottom:16px">
    <div class="card-head">
      <div><div class="card-title">Milestones</div><div class="card-sub">Delivery commitments and their status</div></div>
      <button class="btn btn-sm" data-action="add-milestone" data-project="${n.id}">+ Add milestone</button>
    </div>
    <div class="card-body">
      ${q(n.milestones,n.start,n.end)}
      <div style="margin-top:10px">
        ${n.milestones.map(e=>`
          <div class="milestone-row">
            <div>
              <div class="strong" style="font-size:13px">${x(e.name)}</div>
              <div class="tiny muted">${T(e.due)} · ${O(e.due)} · ${x(e.owner)}</div>
            </div>
            <div style="text-align:right">
              <select class="select" data-action="milestone-status" data-project="${n.id}" data-milestone="${e.id}" aria-label="Update milestone status" style="font-size:12px;padding:5px 8px">
                <option value="planned" ${e.status===`planned`?`selected`:``}>Planned</option>
                <option value="in_progress" ${e.status===`in_progress`?`selected`:``}>In progress</option>
                <option value="at_risk" ${e.status===`at_risk`?`selected`:``}>At risk</option>
                <option value="done" ${e.status===`done`?`selected`:``}>Done</option>
              </select>
            </div>
          </div>`).join(``)||`<div class="empty">No milestones yet. Add the first commitment.</div>`}
      </div>
    </div>
  </section>

  <div class="grid g-2" style="margin-bottom:16px">
    <section class="card">
      <div class="card-head"><div><div class="card-title">RAID</div><div class="card-sub">Risks, assumptions, issues and dependencies</div></div>
        <button class="btn btn-sm" data-action="add-risk" data-project="${n.id}">+ Log item</button></div>
      <div class="card-body stack">
        ${i.slice(0,6).map(e=>`
          <div class="between" style="gap:12px;align-items:flex-start">
            <div style="min-width:0">
              <div class="strong" style="font-size:13px">${x(e.title)}</div>
              <div class="tiny muted">${P[e.type]} · ${x(e.owner)} · due ${E(e.due)}</div>
            </div>
            <div class="row" style="gap:6px">
              <span class="chip ${F(e.probability,e.impact)===`high`?`red`:F(e.probability,e.impact)===`medium`?`amber`:`green`}">${e.probability*e.impact}</span>
              ${N(e.status)}
            </div>
          </div>`).join(``)||`<div class="empty">No RAID items recorded.</div>`}
      </div>
    </section>

    <section class="card">
      <div class="card-head"><div><div class="card-title">Deliverables and sign-off</div><div class="card-sub">What the client has accepted</div></div></div>
      <div class="card-body stack">
        ${a.map(e=>`
          <div class="between" style="gap:12px">
            <div style="min-width:0">
              <div class="strong" style="font-size:13px">${x(e.name)}</div>
              <div class="tiny muted">Due ${T(e.due)} · approver ${x(e.approver)}</div>
            </div>
            ${j(e.status)}
          </div>`).join(``)||`<div class="empty">No deliverables recorded.</div>`}
      </div>
    </section>
  </div>

  <section class="card">
    <div class="card-head">
      <div><div class="card-title">Delivery note</div><div class="card-sub">The paragraph that goes into the status report</div></div>
      <button class="btn btn-sm btn-primary" data-action="save-note" data-project="${n.id}">Save note</button>
    </div>
    <div class="card-body">
      <textarea class="textarea" id="project-note" data-project="${n.id}" rows="4" style="min-height:96px">${x(n.note)}</textarea>
      <div class="tiny muted" style="margin-top:8px">Shown verbatim in the weekly status report for this project.</div>
    </div>
  </section>

  <section class="card" style="margin-top:16px">
    <div class="card-head"><div><div class="card-title">Monthly spend</div><div class="card-sub">Planned against actual, thousands of EGP</div></div></div>
    <div class="card-body" style="display:grid;grid-template-columns:repeat(12,1fr);gap:8px">
      ${H.map((e,t)=>`
        <div>
          <div class="tiny muted" style="margin-bottom:4px">${e}</div>
          <div class="tiny strong num">${n.actual[t]?Math.round(n.actual[t])+`k`:`—`}</div>
          <div class="tiny muted num">${n.planned[t]?Math.round(n.planned[t])+`k`:`—`}</div>
          ${X(n.planned[t],n.actual[t])}
        </div>`).join(``)}
    </div>
  </section>`}var Z=[`risk`,`assumption`,`issue`,`dependency`],oe=[`open`,`mitigating`,`closed`];function se(e,t){let n=e.raid.filter(e=>(!t.type||e.type===t.type)&&(!t.status||e.status===t.status)&&(!t.project||e.projectId===t.project)),r={risk:e.raid.filter(e=>e.type===`risk`&&e.status!==`closed`).length,issue:e.raid.filter(e=>e.type===`issue`&&e.status!==`closed`).length,assumption:e.raid.filter(e=>e.type===`assumption`&&e.status!==`closed`).length,dependency:e.raid.filter(e=>e.type===`dependency`&&e.status!==`closed`).length},i=(e,n,r,i)=>{let a=new URLSearchParams({...t,[r]:n});n||a.delete(r);let o=`#/raid${a.toString()?`?${a.toString()}`:``}`;return`<a class="chip ${i?`blue`:`plain`}" href="${o}" style="text-decoration:none">${e}</a>`},a=[...n].sort((e,t)=>t.probability*t.impact-e.probability*e.impact);return`
  <div class="page-head">
    <div>
      <h1>RAID log</h1>
      <p class="lede">Risks, assumptions, issues and dependencies across the portfolio, ranked by probability × impact.</p>
    </div>
    <button class="btn btn-primary" data-action="add-risk">+ Log item</button>
  </div>

  <div class="grid g-4" style="margin-bottom:16px">
    ${Z.map(t=>`
      <div class="card kpi">
        <div class="label">Open ${P[t].toLowerCase()}s</div>
        <div class="value">${r[t]}</div>
        <div class="foot">${e.raid.filter(e=>e.type===t).length} logged in total</div>
      </div>`).join(``)}
  </div>

  <section class="card" style="margin-bottom:16px">
    <div class="card-head"><div><div class="card-title">Heat map</div><div class="card-sub">Open items by probability and impact</div></div></div>
    <div class="card-body" style="display:grid;grid-template-columns:260px 1fr;gap:24px;align-items:center">
      ${Y(e.raid)}
      <div class="tiny muted">Hover a cell to read the titles. Anything in the red band needs a decision or an owner action this week.</div>
    </div>
  </section>

  <section class="card">
    <div class="card-head" style="flex-wrap:wrap;gap:10px">
      <div><div class="card-title">${a.length} item${a.length===1?``:`s`}</div><div class="card-sub">Filtered view</div></div>
      <div class="tag-list">
        ${i(`All types`,``,`type`,!t.type)}
        ${Z.map(e=>i(P[e],e,`type`,t.type===e)).join(``)}
        <span style="width:8px"></span>
        ${i(`Any status`,``,`status`,!t.status)}
        ${oe.map(e=>i(e[0].toUpperCase()+e.slice(1),e,`status`,t.status===e)).join(``)}
      </div>
    </div>
    <div style="overflow:auto">
      <table class="table">
        <thead>
          <tr><th>Item</th><th>Project</th><th>Type</th><th>Owner</th><th class="right">Score</th><th>Status</th><th style="min-width:78px">Due</th><th></th></tr>
        </thead>
        <tbody>
          ${a.map(t=>{let n=e.projects.find(e=>e.id===t.projectId),r=F(t.probability,t.impact);return`
            <tr>
              <td>
                <div class="strong" style="font-size:13px">${x(t.title)}</div>
                <div class="tiny muted">${x(t.detail)}</div>
              </td>
              <td class="tiny">${x(n?.code??`—`)}</td>
              <td class="tiny">${P[t.type]}</td>
              <td class="tiny">${x(t.owner)}</td>
              <td class="right">
                <span class="chip ${r===`high`?`red`:r===`medium`?`amber`:`green`}">${t.probability*t.impact}</span>
              </td>
              <td>${N(t.status)}</td>
              <td class="tiny">${E(t.due)}</td>
              <td class="right">
                ${t.status===`closed`?`<button class="btn btn-sm" data-action="raid-status" data-id="${t.id}" data-status="open">Reopen</button>`:`<button class="btn btn-sm" data-action="raid-status" data-id="${t.id}" data-status="closed">Close</button>`}
              </td>
            </tr>`}).join(``)||`<tr><td colspan="8"><div class="empty">No items match these filters.</div></td></tr>`}
        </tbody>
      </table>
    </div>
  </section>`}function ce(e,t){return e.projects.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${x(e.code)} — ${x(e.name)}</option>`).join(``)}function le(e){let t=e.projects.map(t=>({project:t,items:e.deliverables.filter(e=>e.projectId===t.id)})),n=e.deliverables.filter(e=>e.status===`submitted`),r=e.deliverables.filter(e=>e.status===`signed_off`);return`
  <div class="page-head">
    <div>
      <h1>Deliverables and sign-offs</h1>
      <p class="lede">What has been delivered, what the client has accepted, and what is still waiting for a signature.</p>
    </div>
  </div>

  <div class="grid g-3" style="margin-bottom:16px">
    <div class="card kpi"><div class="label">Awaiting sign-off</div><div class="value">${n.length}</div><div class="foot">Submitted and sitting with the client</div></div>
    <div class="card kpi"><div class="label">Signed off</div><div class="value">${r.length}</div><div class="foot">Accepted deliverables this year</div></div>
    <div class="card kpi"><div class="label">Outstanding</div><div class="value">${e.deliverables.filter(e=>e.status===`pending`||e.status===`rejected`).length}</div><div class="foot">Not yet submitted, or returned for rework</div></div>
  </div>

  ${t.map(({project:e,items:t})=>`
    <section class="card" style="margin-bottom:16px">
      <div class="card-head">
        <div>
          <div class="card-title">${x(e.name)}</div>
          <div class="card-sub">${x(e.code)} · ${x(e.client)}</div>
        </div>
        <a class="btn btn-sm" href="#/project/${e.id}">Open project</a>
      </div>
      <div style="overflow:auto">
        <table class="table">
          <thead><tr><th>Deliverable</th><th>Approver</th><th>Due</th><th>Status</th><th>Signed</th><th class="right">Action</th></tr></thead>
          <tbody>
            ${t.map(e=>`
              <tr>
                <td class="strong" style="font-size:13px">${x(e.name)}</td>
                <td class="tiny">${x(e.approver)}</td>
                <td class="tiny">${T(e.due)} <span class="muted">· ${O(e.due)}</span></td>
                <td>${j(e.status)}</td>
                <td class="tiny">${e.signedAt?T(e.signedAt):`—`}</td>
                <td class="right">
                  <div class="row" style="justify-content:flex-end;gap:6px">
                    ${e.status===`pending`||e.status===`rejected`?`<button class="btn btn-sm" data-action="deliverable-status" data-id="${e.id}" data-status="submitted">Submit</button>`:``}
                    ${e.status===`submitted`?`<button class="btn btn-sm btn-primary" data-action="deliverable-status" data-id="${e.id}" data-status="signed_off">Sign off</button>
                           <button class="btn btn-sm btn-danger" data-action="deliverable-status" data-id="${e.id}" data-status="rejected">Return</button>`:``}
                    ${e.status===`signed_off`?`<span class="tiny muted">Accepted</span>`:``}
                  </div>
                </td>
              </tr>`).join(``)||`<tr><td colspan="6"><div class="empty">No deliverables for this project yet.</div></td></tr>`}
          </tbody>
        </table>
      </div>
    </section>`).join(``)}`}var Q={green:`on track`,amber:`on watch`,red:`off track`};function ue(e){let t=V(e),n=t.openRaid.filter(e=>D(e.due)<=21).sort((e,t)=>D(e.due)-D(t.due)).slice(0,6);return`
  <div class="page-head no-print">
    <div>
      <h1>Weekly status report</h1>
      <p class="lede">The portfolio report as it would go to the steering committee. Everything below is generated from the data on this dashboard.</p>
    </div>
    <div class="row">
      <button class="btn" data-action="download-report">Download as Markdown</button>
      <button class="btn btn-primary" data-action="print">Print / PDF</button>
    </div>
  </div>

  <article class="report">
    <div class="between" style="align-items:flex-start">
      <div>
        <div class="tiny" style="text-transform:uppercase;letter-spacing:.1em;color:#64748b">Northwind PMO</div>
        <h1 style="margin-top:6px">Portfolio status report</h1>
        <p class="tiny muted" style="margin-top:4px">Week ending ${T(new Date().toISOString())} · reporting year ${e.year}</p>
      </div>
      <div class="tiny muted" style="text-align:right">
        Prepared by Mahmoud Hamdy<br />Programme management office<br />Distribution: steering committee, sponsors
      </div>
    </div>

    <h2>Executive summary</h2>
    <p>
      The portfolio holds ${e.projects.length} projects with an approved budget of ${S(t.budget)} and
      ${S(t.actual)} committed to date, ${w(t.consumedPct)} of the total. Against plan to date the portfolio is
      ${t.variance>=0?`over`:`under`} by ${S(Math.abs(t.variance))}
      (${w(Math.abs(t.variance/(t.plannedToDate||1)*100))}).
      ${t.rag.green} project${t.rag.green===1?` is`:`s are`} on track, ${t.rag.amber} on watch and ${t.rag.red} off track.
      ${t.highRaid.length} open RAID item${t.highRaid.length===1?``:`s`} score 15 or above and
      ${t.overdue.length} milestone${t.overdue.length===1?` is`:`s are`} past ${t.overdue.length===1?`its`:`their`} committed date.
    </p>

    <h2>Portfolio position</h2>
    <table>
      <thead>
        <tr><th>Project</th><th>Status</th><th>Phase</th><th>Budget</th><th>Actual</th><th>Variance</th><th>Next commitment</th></tr>
      </thead>
      <tbody>
        ${t.metrics.map(({project:e,metrics:t})=>`
          <tr>
            <td><strong>${x(e.code)}</strong> ${x(e.name)}</td>
            <td>${Q[e.rag]}</td>
            <td>${x(e.phase)}</td>
            <td>${S(t.budget)}</td>
            <td>${S(t.actual)}</td>
            <td>${t.variance>0?`+`:``}${S(t.variance)}</td>
            <td>${t.nextMilestone?`${x(t.nextMilestone.name)} — ${E(t.nextMilestone.due)}`:`All commitments met`}</td>
          </tr>`).join(``)}
      </tbody>
    </table>

    <h2>Project commentary</h2>
    ${e.projects.map(n=>{let r=t.metrics.find(e=>e.project.id===n.id)?.metrics,i=e.raid.filter(e=>e.projectId===n.id&&e.status!==`closed`).sort((e,t)=>t.probability*t.impact-e.probability*e.impact)[0];return`
        <p style="margin-top:14px"><strong>${x(n.code)} — ${x(n.name)}</strong>
          <span class="chip ${n.rag}" style="margin-left:8px">${Q[n.rag]}</span>
        </p>
        <p>${x(n.note||`No commentary recorded for this period.`)}</p>
        <ul>
          <li>Budget ${S(r?.budget??0)}, actual ${S(r?.actual??0)}, forecast at completion ${S(r?.forecast??0)}.</li>
          <li>Milestones complete: ${r?.milestoneDone??0} of ${r?.milestoneTotal??0}.${r?.nextMilestone?` Next: ${x(r.nextMilestone.name)} on ${T(r.nextMilestone.due)}.`:``}</li>
          ${i?`<li>Top open ${P[i.type].toLowerCase()}: ${x(i.title)} (score ${i.probability*i.impact}, owner ${x(i.owner)}).</li>`:``}
        </ul>`}).join(``)}

    <h2>Decisions required</h2>
    ${n.length?`<ul>${n.map(t=>`<li><strong>${x(t.title)}</strong> — ${P[t.type]} on ${x(e.projects.find(e=>e.id===t.projectId)?.code??``)}, owner ${x(t.owner)}, needed by ${T(t.due)} (${O(t.due)}).</li>`).join(``)}</ul>`:`<p>No decisions are due in the next three weeks.</p>`}

    <h2>Deliverables awaiting sign-off</h2>
    ${t.pendingSignOff.length?`<ul>${t.pendingSignOff.map(t=>`<li>${x(t.name)} — ${x(e.projects.find(e=>e.id===t.projectId)?.code??``)}, approver ${x(t.approver)}, due ${T(t.due)} (${O(t.due)}).</li>`).join(``)}</ul>`:`<p>Nothing is waiting for a signature.</p>`}

    <h2>Next report</h2>
    <p>${T(new Date(Date.now()+6048e5).toISOString())}, same format.</p>
  </article>`}function de(e){let t=V(e),n=[];n.push(`# Portfolio status report — week ending ${T(new Date().toISOString())}`),n.push(``),n.push(`## Executive summary`),n.push(``),n.push(`Approved budget ${S(t.budget)}, committed ${S(t.actual)} (${w(t.consumedPct)}). Variance to plan ${t.variance>=0?`+`:``}${S(t.variance)}. ${t.rag.green} on track, ${t.rag.amber} on watch, ${t.rag.red} off track. ${t.highRaid.length} open RAID items at score 15 or above.`),n.push(``),n.push(`## Portfolio position`),n.push(``),n.push(`| Project | Status | Phase | Budget | Actual | Variance | Next commitment |`),n.push(`| --- | --- | --- | --- | --- | --- | --- |`);for(let{project:e,metrics:r}of t.metrics)n.push(`| ${e.code} ${e.name} | ${Q[e.rag]} | ${e.phase} | ${S(r.budget)} | ${S(r.actual)} | ${r.variance>0?`+`:``}${S(r.variance)} | ${r.nextMilestone?`${r.nextMilestone.name} — ${E(r.nextMilestone.due)}`:`All met`} |`);n.push(``),n.push(`## Project commentary`);for(let r of e.projects){let e=t.metrics.find(e=>e.project.id===r.id)?.metrics;n.push(``),n.push(`### ${r.code} — ${r.name} (${Q[r.rag]})`),n.push(``),n.push(r.note||`No commentary recorded for this period.`),n.push(``),n.push(`- Budget ${S(e?.budget??0)}, actual ${S(e?.actual??0)}, forecast ${S(e?.forecast??0)}.`),n.push(`- Milestones complete: ${e?.milestoneDone??0} of ${e?.milestoneTotal??0}.`)}n.push(``),n.push(`## Decisions required`);let r=t.openRaid.filter(e=>D(e.due)<=21);return n.push(``),n.push(r.length?r.map(e=>`- ${e.title} — owner ${e.owner}, needed by ${T(e.due)}.`).join(`
`):`No decisions are due in the next three weeks.`),n.push(``),n.join(`
`)}var fe=document.querySelector(`#app`);fe.innerHTML=`
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">N</div>
        <div>
          <div class="brand-name">Northwind PMO</div>
          <div class="brand-sub">Delivery office</div>
        </div>
      </div>
      <nav class="nav">
        <div class="nav-label">Workspace</div>
        ${[{href:`#/overview`,label:`Portfolio`,icon:`▦`},{href:`#/projects`,label:`Projects`,icon:`◧`},{href:`#/raid`,label:`RAID log`,icon:`⚠`},{href:`#/deliverables`,label:`Deliverables`,icon:`✓`},{href:`#/report`,label:`Status report`,icon:`✎`}].map(e=>`<a href="${e.href}" data-nav="${e.href}"><span class="ico">${e.icon}</span>${e.label}</a>`).join(``)}
      </nav>
      <div class="sidebar-foot">
        Seeded demonstration data.<br />Changes are saved in this browser only.
      </div>
    </aside>
    <div class="main">
      <header class="topbar">
        <span class="crumb" id="crumb">Portfolio</span>
        <span class="chip blue">Demo data</span>
        <div class="spacer"></div>
        <span class="tiny muted" id="updated"></span>
        <button class="btn btn-sm" data-action="reset-demo">Reset demo data</button>
      </header>
      <div id="view"></div>
    </div>
  </div>`;function pe(){let[e,t]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(Boolean);return{name:n[0]||`overview`,param:n[1],query:new URLSearchParams(t??``)}}function $(){let{name:e,param:t,query:n}=pe(),r=document.querySelector(`#view`),i=l();r.innerHTML=e===`projects`?ie(i):e===`project`?ae(i,t??``):e===`raid`?se(i,{type:n.get(`type`)??void 0,status:n.get(`status`)??void 0,project:n.get(`project`)??void 0}):e===`deliverables`?le(i):e===`report`?ue(i):re(i);let a=e===`project`?`#/projects`:`#/${e}`;document.querySelectorAll(`[data-nav]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.nav===a)});let o={overview:`Portfolio`,projects:`Projects`,project:`Project detail`,raid:`RAID log`,deliverables:`Deliverables`,report:`Status report`};document.querySelector(`#crumb`).textContent=o[e]??`Portfolio`,document.querySelector(`#updated`).textContent=`Updated ${new Date(i.updatedAt).toLocaleTimeString(`en-GB`,{hour:`2-digit`,minute:`2-digit`})}`,window.scrollTo({top:0})}function me(){return`
    <div class="form-grid">
      <div class="field"><label>Project code</label><input class="input" name="code" required placeholder="PRJ-120" value="PRJ-${Math.floor(Math.random()*900+120)}" /></div>
      <div class="field"><label>Project name</label><input class="input" name="name" required placeholder="Warehouse automation" /></div>
      <div class="field"><label>Client</label><input class="input" name="client" required placeholder="Delta Foods" /></div>
      <div class="field"><label>Sponsor</label><input class="input" name="sponsor" placeholder="Name, role" /></div>
      <div class="field"><label>Delivery manager</label><input class="input" name="manager" value="Mahmoud Hamdy" /></div>
      <div class="field"><label>Phase</label>
        <select class="select" name="phase">
          <option>Initiation</option><option>Design</option><option>Build</option><option>UAT</option><option>Transition</option><option>Closing</option>
        </select>
      </div>
      <div class="field"><label>Status</label>
        <select class="select" name="rag"><option value="green">On track</option><option value="amber">Watch</option><option value="red">Off track</option></select>
      </div>
      <div class="field"><label>Approved budget (EGP, thousands)</label><input class="input" name="budget" type="number" min="1" step="10" value="1200" required /></div>
      <div class="field"><label>Start</label><input class="input" name="start" type="date" value="${new Date().toISOString().slice(0,10)}" required /></div>
      <div class="field"><label>Target end</label><input class="input" name="end" type="date" value="2027-06-30" required /></div>
    </div>`}function he(e){return`
    <div class="form-grid">
      <div class="field span-2"><label>Project</label><select class="select" name="projectId">${ce(l(),e)}</select></div>
      <div class="field"><label>Type</label>
        <select class="select" name="type"><option value="risk">Risk</option><option value="assumption">Assumption</option><option value="issue">Issue</option><option value="dependency">Dependency</option></select>
      </div>
      <div class="field"><label>Owner</label><input class="input" name="owner" placeholder="Who owns the action" required /></div>
      <div class="field span-2"><label>Title</label><input class="input" name="title" required placeholder="Short, specific statement" /></div>
      <div class="field span-2"><label>Detail</label><textarea class="textarea" name="detail" placeholder="Impact, mitigation, what is being done"></textarea></div>
      <div class="field"><label>Probability (1-5)</label><input class="input" name="probability" type="number" min="1" max="5" value="3" /></div>
      <div class="field"><label>Impact (1-5)</label><input class="input" name="impact" type="number" min="1" max="5" value="3" /></div>
      <div class="field"><label>Status</label>
        <select class="select" name="status"><option value="open">Open</option><option value="mitigating">Mitigating</option></select>
      </div>
      <div class="field"><label>Action due</label><input class="input" name="due" type="date" value="${new Date(Date.now()+12096e5).toISOString().slice(0,10)}" /></div>
    </div>`}function ge(){return`
    <div class="form-grid">
      <div class="field span-2"><label>Milestone</label><input class="input" name="name" required placeholder="UAT exit" /></div>
      <div class="field"><label>Due</label><input class="input" name="due" type="date" value="${new Date(Date.now()+2592e6).toISOString().slice(0,10)}" required /></div>
      <div class="field"><label>Owner</label><input class="input" name="owner" placeholder="Who is accountable" /></div>
      <div class="field span-2"><label>Status</label>
        <select class="select" name="status"><option value="planned">Planned</option><option value="in_progress">In progress</option><option value="at_risk">At risk</option></select>
      </div>
    </div>`}function _e(e){let t=l(),n=t.projects.find(t=>t.id===e);return`
    <div class="form-grid">
      <div class="field"><label>Month</label>
        <select class="select" name="month">
          ${H.map((e,r)=>`<option value="${r}" ${n&&n.actual[r]>0?`selected`:``}>${e} ${t.year}</option>`).join(``)}
        </select>
      </div>
      <div class="field"><label>Actual spend (EGP, thousands)</label><input class="input" name="amount" type="number" min="0" step="5" value="${n?Math.round(n.actual[new Date().getMonth()]||n.planned[new Date().getMonth()]):100}" /></div>
    </div>`}document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`);if(!t)return;let n=t.dataset.action;if(n===`add-project`)z({title:`New project`,body:me(),submitLabel:`Add project`,onSubmit:e=>{let t=String(e.get(`code`)||``).trim(),n=String(e.get(`name`)||``).trim();if(!t||!n){R(`A project needs a code and a name.`);return}let r=m({code:t,name:n,client:String(e.get(`client`)||`Internal`),sponsor:String(e.get(`sponsor`)||``),manager:String(e.get(`manager`)||`Mahmoud Hamdy`),phase:String(e.get(`phase`)||`Initiation`),rag:String(e.get(`rag`))||`green`,start:String(e.get(`start`)),end:String(e.get(`end`)),budget:Number(e.get(`budget`)||0)});location.hash=`#/project/${r.id}`,R(`Project added to the portfolio.`)}});else if(n===`add-risk`)z({title:`Log a RAID item`,body:he(t.dataset.project),submitLabel:`Log item`,onSubmit:e=>{let t=String(e.get(`title`)||``).trim();t?(b({projectId:String(e.get(`projectId`)),type:String(e.get(`type`))||`risk`,title:t,detail:String(e.get(`detail`)||``),owner:String(e.get(`owner`)||`Unassigned`),probability:Math.min(5,Math.max(1,Number(e.get(`probability`)||3))),impact:Math.min(5,Math.max(1,Number(e.get(`impact`)||3))),status:String(e.get(`status`))||`open`,raised:new Date().toISOString(),due:String(e.get(`due`)||new Date().toISOString().slice(0,10))}),R(`RAID item logged.`)):R(`Give the item a title.`)}});else if(n===`add-milestone`){let e=t.dataset.project;z({title:`Add milestone`,body:ge(),submitLabel:`Add milestone`,onSubmit:t=>{let n=String(t.get(`name`)||``).trim();n?(ee(e,{name:n,due:String(t.get(`due`)),owner:String(t.get(`owner`)||`M. Hamdy`),status:String(t.get(`status`))||`planned`}),R(`Milestone added.`)):R(`Give the milestone a name.`)}})}else if(n===`log-spend`){let e=t.dataset.project;z({title:`Log actual spend`,body:_e(e),submitLabel:`Save`,onSubmit:t=>{g(e,Number(t.get(`month`)),Number(t.get(`amount`))),R(`Spend updated and the burn chart recalculated.`)}})}else if(n===`save-note`)v(t.dataset.project,document.querySelector(`#project-note`)?.value??``),R(`Note saved. It now appears in the status report.`);else if(n===`raid-status`)te(t.dataset.id,t.dataset.status),R(`RAID item updated.`);else if(n===`deliverable-status`)ne(t.dataset.id,t.dataset.status),R(`Deliverable updated.`);else if(n===`reset-demo`)window.confirm(`Reset all changes and restore the seeded demonstration data?`)&&(f(),R(`Demo data restored.`));else if(n===`print`)window.print();else if(n===`download-report`){let e=new Blob([de(l())],{type:`text/markdown`}),t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`portfolio-status-${new Date().toISOString().slice(0,10)}.md`,t.click(),URL.revokeObjectURL(t.href),R(`Report downloaded.`)}}),document.addEventListener(`change`,e=>{let t=e.target.closest(`select[data-action]`);t&&(t.dataset.action===`milestone-status`&&(y(t.dataset.project,t.dataset.milestone,t.value),R(`Milestone status updated.`)),t.dataset.action===`set-rag`&&(_(t.dataset.project,t.value),R(`Project status updated.`)))}),u($),window.addEventListener(`hashchange`,$),$(),setInterval($,3e5);