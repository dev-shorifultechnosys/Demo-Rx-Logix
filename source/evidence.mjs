/* Source-linked candidates; do not promote to approved without client review.
   Numeric claims and named references only appear on rendered pages via policy.
   Date/scope/method/rights fields must be completed by the independent reviewer. */
const congress='https://rxlogix.com/world-drug-safety-congress-americas-2025/';
const hosting='https://rxlogix.com/cloud-operations/hosting/';
const ema='https://rxlogix.com/rxlogix-successfully-expands-the-european-medicines-agency-ema-pv-platform-seamlessly-onboarding-31-national-competent-authorities/';
const candidate={status:'proposed',owner:'Marketing',reviewer:null,approvedAt:null,approvedUntil:null};
export const metricClaims=[
 {...candidate,id:'metric-cases',value:'10M+',unit:'cases / year',label:'Cases processed annually',labelJa:'年間処理ケース数',source:congress,evidence:congress,scope:'',scopeJa:'',period:'annual (reference published 2025)',baseline:'',calculation:''},
 {...candidate,id:'metric-reports',value:'55K+',unit:'reports / month',label:'Reports per month',labelJa:'月間報告件数',source:congress,evidence:congress,scope:'',scopeJa:'',period:'monthly (reference published 2025)',baseline:'',calculation:''},
 {...candidate,id:'metric-efficiency',value:'80%',unit:'relative change',label:'Faster reporting',labelJa:'報告の迅速化',source:congress,evidence:congress,scope:'',scopeJa:'',period:'',baseline:'',calculation:''},
 {...candidate,id:'metric-cost',value:'40%',unit:'relative cost reduction',label:'Cost reduction',labelJa:'費用削減',source:congress,evidence:congress,scope:'',scopeJa:'',period:'',baseline:'',calculation:''},
 {...candidate,id:'metric-productivity',value:'60–80%',unit:'relative reduction',label:'Fewer manual touchpoints',labelJa:'手作業の削減',source:congress,evidence:congress,scope:'',scopeJa:'',period:'',baseline:'',calculation:''},
 {...candidate,id:'metric-roi',value:'',unit:'%',label:'Return on investment',labelJa:'投資対効果',source:congress,evidence:congress,scope:'',scopeJa:'',period:'',baseline:'',calculation:''}
];
export const credentials=['SOC 2 Type II','ISO/IEC 27001','EU–US Data Privacy Framework'].map((name,i)=>({...candidate,id:'hosting-cert-'+(i+1),name,owner:'IT',source:hosting,evidence:hosting,scope:'',scopeJa:'',validFrom:null,validUntil:null}));
export const regulators=[{...candidate,id:'regulatory-expansion',name:'European Medicines Agency',date:'2026-07-28',source:ema,evidence:ema,permission:null,scope:'',scopeJa:''}];
export const approvedCase={...candidate,id:'connected-safety-case',source:ema,evidence:ema,attribution:null,attributionJa:null,permission:null,outcome:'',outcomeJa:'',scope:'',scopeJa:'',period:'',baseline:'',method:''};
// Replace with approved local film files and verified captions/transcripts. Do not substitute unrelated third-party footage.
export const filmCandidate={...candidate,id:'brand-film',source:'',rights:null,title:'',titleJa:'',duration:'',poster:'',mp4:'',webm:'',enVtt:'',jaVtt:'',enTranscript:'',jaTranscript:''};
export const conceptFilm={title:'A connected safety future',titleJa:'つながる安全性の未来',duration:'20 seconds',durationJa:'20秒',poster:'images/film-context.webp',mp4:'media/brand.mp4',webm:'media/brand-fallback.webm',enVtt:'media/brand-en.vtt',jaVtt:'media/brand-ja.vtt',enTranscript:'Soft instrumental music. You discover medicines. We power drug safety. Three core products. Fourteen connected modules. Eight domains. One intelligence layer. One connected safety lifecycle. Explore the RxLogix platform.',jaTranscript:'穏やかな音楽。医薬品の発見を。安全性を支える私たち。3つのコア製品、14の連携モジュール、8つの領域、一つのインテリジェンス層。一つにつながる安全性ライフサイクル。RxLogixプラットフォームをご覧ください。'};
