/* V12 content publication policy. Private preview != approval for publication.
   The register identifies candidates and review gaps; no approval is invented. */
export const current=(row,now=new Date())=>{
 if(!row||row.status!=='approved'||!row.owner||!row.reviewer||row.owner===row.reviewer||!row.source||!row.approvedUntil||!row.approvedAt)return false;
 const until=Date.parse(row.approvedUntil+'T23:59:59Z'),since=Date.parse(row.approvedAt);
 return Number.isFinite(until)&&Number.isFinite(since)&&since<=now.getTime()&&now.getTime()<=until;
};
export function resourceVisible(r,release=false,now=new Date()){
 if(['draft','unpublished','retired'].includes(r.status))return false;
 if(r.publishAt&&(!Number.isFinite(Date.parse(r.publishAt))||Date.parse(r.publishAt)>now.getTime()))return false;
 // Do not let an unapproved, expired or clearly synthetic resource leak into a release.
 if(r.status==='approved'&&!current(r,now))return false;
 return !release||r.type!=='preview'&&current(r,now);
}
export function eventState(r,now=new Date()){
 if(!r.startAt||!r.endAt||!Number.isFinite(Date.parse(r.startAt))||!Number.isFinite(Date.parse(r.endAt)))return 'archive';
 if(now.getTime()>=Date.parse(r.endAt))return 'archive';
 return now.getTime()<Date.parse(r.startAt)?'upcoming':'in-progress';
}
export const registrationAllowed=(r,now=new Date())=>eventState(r,now)==='upcoming'&&current(r,now)&&/^https:\/\//.test(r.registrationUrl||'');
export const metricsVisible=(claims,now=new Date())=>claims.filter(r=>current(r,now)&&r.value&&r.unit&&r.scope&&r.scopeJa&&r.baseline&&r.calculation&&r.period&&r.evidence&&/^https:\/\//.test(r.evidence)&&r.label&&r.labelJa);
export const credentialsVisible=(claims,now=new Date())=>claims.filter(r=>current(r,now)&&r.name&&r.scope&&r.scopeJa&&r.validFrom&&r.validUntil&&Number.isFinite(Date.parse(r.validFrom))&&Date.parse(r.validFrom)<=now&&Number.isFinite(Date.parse(r.validUntil+'T23:59:59Z'))&&Date.parse(r.validUntil+'T23:59:59Z')>=now&&r.evidence&&/^https:\/\//.test(r.evidence));
export const regulatorVisible=(claims,now=new Date())=>claims.filter(r=>current(r,now)&&r.name&&r.scope&&r.scopeJa&&r.date&&r.permission&&r.evidence&&/^https:\/\//.test(r.evidence));
export const caseVisible=(r,now=new Date())=>current(r,now)&&r.attribution&&r.attributionJa&&r.permission&&r.outcome&&r.outcomeJa&&r.period&&r.scope&&r.scopeJa&&r.baseline&&r.method&&/^https:\/\//.test(r.evidence||'');
export const filmVisible=(r,now=new Date())=>current(r,now)&&r.rights&&r.poster&&r.mp4&&r.enVtt&&r.jaVtt&&r.enTranscript&&r.jaTranscript&&r.title&&r.titleJa&&r.duration;
