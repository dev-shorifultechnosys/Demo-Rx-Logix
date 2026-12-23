// Product-specific symbols and short, non-promotional hero examples.
// These are textual educational examples, not product UI or approved claims.
export const capabilityIcons={
 'pv-case-management':['inbox','chat','check-file'],
 'pv-triage':['inbox','flag','people'],
 'pv-gateway':['exchange','route','receipt'],
 'pv-portal':['chat','mail','check-file'],
 'pv-reports':['calendar','search','check-file'],
 'pv-central':['grid','flag','people'],
 'pv-quality':['flag','people','check-file'],
 'pv-publisher':['data','newspaper','check-file'],
 'pv-agreements':['partnership','calendar','people'],
 'pv-signal':['signal','case','check-file'],
 'pv-risk-manager':['shield','check','business'],
 'pv-analytics':['people','business','search'],
 'pv-clinical':['science','people','chat'],
 'pv-datahub':['case','science','data']
};
export const moduleIcons={
 'pv-gateway':'exchange','pv-portal':'chat','pv-triage':'triage','pv-case-management':'case',
 'pv-datahub':'data','pv-publisher':'newspaper','pv-agreements':'partnership','pv-analytics':'business',
 'pv-central':'grid','pv-quality':'check-file','pv-risk-manager':'shield'
};
// Compact headline translations avoid overlong Japanese line endings.
export const caseHeadlines={
 'pv-case-management':['Make every case review count.','一件ずつ、確実なレビュー。'],
 'pv-triage':['Put the right work first.','優先すべき業務を明確に。'],
 'pv-gateway':['Make every exchange traceable.','データ交換を追跡可能に。'],
 'pv-portal':['Close the information gap.','不足情報を解消する。']
};
export const heroExamples={
 'pv-triage':{
  title:['Two review priorities.','二つのレビュー優先度。'],
  kind:'triage',
  items:[{label:['High priority','高優先度'],value:['SYN-201 · urgent assessment','SYN-201・緊急評価'],icon:'flag'},{label:['Standard priority','標準優先度'],value:['SYN-202 · standard review','SYN-202・通常レビュー'],icon:'check-file'}]
 },
 'pv-gateway':{
  title:['From sender to receipt.','送信から受領確認まで。'],
  kind:'gateway',
  items:[{label:['Sender','送信者'],value:['Demo Organization A','架空の組織A'],icon:'exchange'},{label:['Recipient','受信者'],value:['Demo Organization B','架空の組織B'],icon:'route'},{label:['Acknowledgement','受領確認'],value:['SYN-ACK-004','SYN-ACK-004'],icon:'receipt'}]
 },
 'pv-portal':{
  title:['Close the follow-up loop.','フォローアップを完結。'],
  kind:'portal',
  items:[{label:['Requested item','確認項目'],value:['Event onset date','事象発現日'],icon:'chat'},{label:['Fictional response','架空の回答'],value:['2026-01-15','2026-01-15'],icon:'mail'},{label:['Next step','次の対応'],value:['Return to case review','ケースレビューに返却'],icon:'check-file'}]
 }
};
export const reviewHeadlines={
 'pv-case-management':['Review with<br><em>the right information.</em>','必要な情報で<br><em>レビュー。</em>'],
 'pv-triage':['Prioritize with<br><em>human oversight.</em>','人の判断で<br><em>優先度を確認。</em>'],
 'pv-gateway':['Verify receipt<br><em>before follow-up.</em>','次の対応前に<br><em>受領を確認。</em>'],
 'pv-portal':['Review the<br><em>returned information.</em>','回答内容を<br><em>レビュー。</em>']
};
