/* Bilingual product evaluation context. Questions describe what to verify in
   a demo, not unapproved feature/availability claims. Public references are
   separated from synthetic examples. */
const t=(heading,ja,items,ref='')=>({heading,ja,items,ref});
export const technical={
 'pv-case-management':t('From initial report to a reviewable safety record.','初回報告からレビュー可能な安全性記録まで。',[
  ['Case intake','ケース受付','How are reports from different sources captured and reconciled?','異なる情報源からの報告をどのように記録し、照合するか。'],
  ['Follow-up and completeness','フォローアップと完全性','How are missing fields, returned information and case versions tracked?','不足項目、回答、ケースの版をどのように追跡するか。'],
  ['Coding and reporting','コーディングと報告','How are dictionary coding, review gates and ICSR export configured?','辞書によるコーディング、レビュー工程、ICSR出力をどのように設定するか。']
 ],'https://rxlogix.com/platform/pv-case-management/'),
 'pv-triage':t('Prioritize with context, not just a score.','スコアだけでなく、根拠を踏まえた優先順位付け。',[
  ['Incoming information','受信情報','How are new reports, potential duplicates and incomplete information identified?','新規報告、重複候補、不足情報をどのように特定するか。'],
  ['Priority rationale','優先順位の根拠','Which configured rules and reviewer decisions determine the next action?','設定されたルールと担当者の判断が、次の対応をどのように決定するか。'],
  ['Routing and ownership','振り分けと責任','How are assignments, changes and review responsibility recorded?','割り当て、変更、レビュー責任をどのように記録するか。']
 ],'https://rxlogix.com/platform/pv-case-management/'),
 'pv-gateway':t('Trace the message, its destination and response.','メッセージ、送信先、応答を追跡。',[
  ['Electronic exchange','電子データ交換','Which message formats, partner endpoints and certificates are supported?','対応するメッセージ形式、連携先、証明書は何か。'],
  ['Acknowledgement','受領確認','How are transport receipts and case-level acknowledgements distinguished?','通信の受領確認とケース単位の受領確認をどのように区別するか。'],
  ['Exceptions and retries','例外と再送','How are missing acknowledgements, failures and retry decisions handled?','未受領、失敗、再送の判断をどのように管理するか。']
 ],'https://rxlogix.com/platform/pv-gateway/'),
 'pv-portal':t('Close the information gap without losing the case context.','ケースの文脈を保ちながら不足情報を補う。',[
  ['Requested field','確認項目','How does a reviewer specify the missing item and the intended recipient?','レビュー担当者は不足項目と送信先をどのように指定するか。'],
  ['Response capture','回答の記録','How are permissions, response validity and data protection configured?','権限、回答の妥当性、データ保護をどのように設定するか。'],
  ['Return to review','レビューへの返却','How is returned information linked with the original record and reviewed?','回答情報を元の記録と関連付け、どのように確認するか。']
 ],'https://rxlogix.com/pv-intake-go-live-on-rxlogix-aws-cloud/'),
 'pv-reports':t('Make the reporting question and output traceable.','報告の目的と出力を追跡可能に。',[
  ['Aggregate reporting','集計報告','Which periods, populations and report templates are configurable?','期間、対象集団、報告書テンプレートはどのように設定できるか。'],
  ['Ad hoc analysis','アドホック分析','How are filters, definitions and one-off results preserved?','フィルター、定義、個別の分析結果をどのように保存するか。'],
  ['Output validation','出力の検証','How are source totals, adjustments and reviewed exports reconciled?','元データの合計、調整、確認済み出力をどのように照合するか。']
 ],'https://rxlogix.com/platform/pv-reports/'),
 'pv-central':t('Make work that needs attention visible.','対応が必要な業務を可視化。',[
  ['Workload view','業務負荷','Which queues and operational definitions can be configured?','キューと運用上の定義はどのように設定できるか。'],
  ['Exception monitoring','例外の監視','How do teams identify overdue tasks and exceptions?','期限超過タスクや例外をどのように特定するか。'],
  ['Ownership','担当管理','How do managers assign tasks and trace responsibility?','担当者の割り当てと責任をどのように追跡するか。']
 ]),
 'pv-quality':t('Connect a finding to its documented resolution.','指摘事項と記録された解決内容をつなぐ。',[
  ['Finding capture','指摘事項の記録','How are findings categorized and linked to source work?','指摘を分類し、元の業務にどのように関連付けるか。'],
  ['Review ownership','レビュー責任','How are responsible roles, due dates and escalation configured?','担当者、期限、エスカレーションをどのように設定するか。'],
  ['Closure evidence','完了根拠','How are resolution evidence and closure decisions recorded?','対応の根拠と完了判断をどのように記録するか。']
 ]),
 'pv-publisher':t('Connect structured evidence with reviewed report output.','構造化された根拠と確認済みの報告書出力をつなぐ。',[
  ['Input mapping','入力の対応付け','How do validated data tables map to report sections?','検証済みデータ表を報告書のセクションにどのように対応付けるか。'],
  ['Authoring workflow','文書作成工程','How are draft revisions and review responsibilities managed?','ドラフトの改訂とレビュー責任をどのように管理するか。'],
  ['Published output','出力','Which document formats and final review steps are supported?','対応する文書形式と最終レビュー工程は何か。']
 ]),
 'pv-agreements':t('Keep partner obligations and ownership connected.','パートナーの義務と責任をつなぐ。',[
  ['Agreement scope','契約範囲','How are partner parties, territories and obligations recorded?','契約当事者、地域、義務をどのように記録するか。'],
  ['Due dates','期限','How are recurring obligations and due dates tracked?','定期的な義務と期限をどのように追跡するか。'],
  ['Action ownership','対応責任','How are owners, completion evidence and changes recorded?','担当者、完了根拠、変更をどのように記録するか。']
 ]),
 'pv-signal':t('Connect a review question to supporting evidence.','レビューの問いと裏付けとなる根拠をつなぐ。',[
  ['Detection context','検出条件','Which data sources and analytical definitions support alert review?','アラートのレビューに用いる情報源と分析条件は何か。'],
  ['Evidence assessment','根拠の評価','How are case series, review notes and assessment decisions related?','ケース群、レビュー記録、評価判断をどのように関連付けるか。'],
  ['Disposition','対応方針','How is the scientific reviewer’s decision documented and revisited?','評価担当者の判断をどのように記録し、再評価するか。']
 ],'https://rxlogix.com/platform/pv-signal/'),
 'pv-risk-manager':t('Connect a risk, its action and follow-up measure.','リスク、対応策、フォローアップ指標をつなぐ。',[
  ['Risk identification','リスクの特定','How are safety concerns organized within the risk plan?','安全性の懸念をリスク計画の中でどのように整理するか。'],
  ['Mitigation','リスク軽減','How are action owners, planned measures and obligations documented?','対応担当者、計画した指標、義務をどのように記録するか。'],
  ['Evaluation','評価','How are follow-up results linked to the risk and reviewed?','フォローアップ結果をリスクと関連付け、どのように評価するか。']
 ],'https://rxlogix.com/platform/pv-risk-manager/'),
 'pv-analytics':t('Make the comparison definition visible.','比較条件を明確にする。',[
  ['Population','対象集団','How are inclusion criteria and observation periods defined?','組み入れ基準と観察期間をどのように定義するか。'],
  ['Comparison','比較','How are categories, denominators and filters preserved?','カテゴリー、分母、フィルターをどのように保存するか。'],
  ['Interpretation','解釈','How are analytical limitations and reviewer interpretation recorded?','分析上の限界とレビュー担当者の解釈をどのように記録するか。']
 ]),
 'pv-clinical':t('Bring study context into safety review.','試験の文脈を安全性レビューに取り込む。',[
  ['Study event','試験事象','How are study groups and safety events linked?','試験群と安全性事象をどのように関連付けるか。'],
  ['Review scope','レビュー範囲','How are access permissions and protocol context handled?','アクセス権限と試験実施計画の文脈をどのように管理するか。'],
  ['Scientific question','科学的な問い','How are review questions and conclusions documented?','レビューの問いと結論をどのように記録するか。']
 ]),
 'pv-datahub':t('Create a traceable safety data foundation.','追跡可能な安全性データ基盤を作る。',[
  ['Source ingestion','データ取込','How are source mappings and data transformations validated?','情報源の対応付けとデータ変換をどのように検証するか。'],
  ['Common data model','共通データモデル','How are case versions, lineage and reconciliation preserved?','ケースの版、データの来歴、照合をどのように保持するか。'],
  ['Downstream consumers','下流の利用先','How are reporting and signal datasets synchronized and governed?','報告・シグナル用データをどのように同期し、管理するか。']
 ],'https://rxlogix.com/platform/pv-datahub/')
};
