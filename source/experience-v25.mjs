// V25: editorial labels and scoped evaluation questions.
// Technical terms are discussion points, not claims of certification or availability.
export const reviewContext={
 'pv-case-management':['Case completion and review','ケースの完全性とレビュー','Ask how intake, follow-up history, duplicate checks and reviewer decisions stay connected.','受付、フォローアップ履歴、重複確認、担当者の判断がどのように連携するか確認します。'],
 'pv-triage':['Priority and routing','優先度と振り分け','Ask how routing rules, report seriousness, duplicate candidates and reviewer overrides are recorded.','振り分けルール、報告の重篤性、重複候補、担当者による変更の記録方法を確認します。'],
 'pv-gateway':['Electronic exchange','電子データ交換','The public Gateway page describes electronic regulatory exchange, including ICSRs and periodic reports. Confirm configured protocols, acknowledgement types and retry handling.','公開Gateway製品ページではICSRと定期報告書を含む電子規制当局提出を紹介しています。対応プロトコル、受領確認の種類、再送処理を確認します。'],
 'pv-portal':['Follow-up and data protection','フォローアップとデータ保護','Confirm how the recipient, requested field, response validation and return to the original case are handled.','受信者、確認項目、回答の妥当性、元のケースへの返却方法を確認します。'],
 'pv-reports':['Scope and reproducibility','範囲と再現性','Confirm reporting populations, date rules, query parameters and reviewed output reconciliation.','報告対象集団、日付ルール、照会条件、レビュー済み出力の照合を確認します。'],
 'pv-central':['Operational monitoring','業務モニタリング','The public product page describes workload oversight and deadline alerts. Confirm the relevant task sources, role permissions and alert configuration.','公開製品ページでは業務監視と期限アラートを紹介しています。タスクの情報源、権限、アラート設定を確認します。'],
 'pv-quality':['Finding to resolution','指摘から解決まで','The public Quality page describes issue management and CAPA tracking. Confirm finding, assigned role, corrective action and closure evidence.','公開Quality製品ページでは課題管理とCAPA追跡を紹介しています。指摘、担当者、是正対応、解決根拠を確認します。'],
 'pv-publisher':['Traceable report output','追跡可能な報告書出力','The public Publisher page describes regulatory document authoring. Confirm source tables, document versions, review controls and output formats such as PBRER or DSUR.','公開Publisher製品ページでは規制文書作成を紹介しています。参照表、文書の版、レビュー管理、PBRERやDSURなどの出力形式を確認します。'],
 'pv-agreements':['Agreement accountability','合意事項の責任管理','Confirm partner scope, obligation dates, responsible roles and change history.','パートナーの範囲、義務の期限、担当者、変更履歴を確認します。'],
 'pv-signal':['Scientific assessment','科学的評価','Confirm signal inputs, supporting case traceability, assessment scope and disposition recording.','シグナルの入力、関連ケースの追跡性、評価範囲、判断結果の記録を確認します。'],
 'pv-risk-manager':['Risk and mitigation','リスクと軽減策','The public product page describes risk-management-plan workflows. Confirm the intended RMP or REMS scope, action ownership and follow-up evidence; no compliance guarantee is implied.','公開製品ページではリスク管理計画のワークフローを紹介しています。RMPまたはREMSの対応範囲、担当者、フォローアップの根拠を確認します。準拠を保証するものではありません。'],
 'pv-analytics':['Scientific comparison','科学的な比較','Confirm population, observation period, denominators and review of the resulting analysis.','対象集団、観察期間、分母、分析結果のレビュー方法を確認します。'],
 'pv-clinical':['Study safety context','試験の安全性情報','Confirm study-group definitions, source event fields, masking requirements and review ownership.','試験群の定義、事象の情報項目、マスキング要件、担当者を確認します。'],
 'pv-datahub':['Shared data foundation','共通データ基盤','The public DataHub page describes a shared PV data warehouse and ICH E2B(R3) data model. Confirm mappings, lineage, access and supported outputs for the deployment.','公開DataHub製品ページでは共通PVデータウェアハウスとICH E2B(R3)データモデルを紹介しています。導入時のマッピング、データ来歴、アクセス権、出力範囲を確認します。']
};
export const workflowVariants={
 'pv-case-management':'case-sequence','pv-triage':'priority-compare','pv-gateway':'exchange-sequence','pv-portal':'followup-sequence',
 'pv-reports':'report-compare','pv-central':'workload','pv-quality':'resolution','pv-publisher':'document-sequence','pv-agreements':'obligations',
 'pv-signal':'assessment','pv-risk-manager':'mitigation','pv-analytics':'comparison','pv-clinical':'study-review','pv-datahub':'foundation'
};
export const moduleStatusTones={
 'pv-case-management':['pending','progress','complete'],'pv-triage':['pending','neutral'],'pv-gateway':['progress','progress','complete'],'pv-portal':['pending','progress','progress'],
 'pv-reports':['neutral','neutral','progress'],'pv-central':['neutral','pending','progress'],'pv-quality':['pending','progress','complete'],
 'pv-publisher':['progress','neutral','progress'],'pv-agreements':['neutral','pending','progress'],'pv-signal':['pending','progress','complete'],
 'pv-risk-manager':['neutral','progress','neutral'],'pv-analytics':['neutral','neutral','complete'],'pv-clinical':['neutral','neutral','pending'],'pv-datahub':['progress','progress','neutral']
};
