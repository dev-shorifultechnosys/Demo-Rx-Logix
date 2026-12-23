// Public, historical RxLogix campaign resources. These are not certified module walkthroughs.
const cm={id:'Dj0wnwzd1PI',url:'https://rxlogix.com/request-a-demo/pv-case-management-2/',title:['PV Case Management video','PV Case Management 動画'],scope:['Case management campaign covering intake, triage and processing.','受付、トリアージ、処理を扱うケース管理の紹介動画。']};
const qc={id:'9P9q82bASag',url:'https://rxlogix.com/request-a-demo/pv-central-pv-quality/',title:['PV Central & PV Quality video','PV Central・PV Quality 動画'],scope:['Joint operations and quality campaign.','業務運用と品質管理を紹介する共同動画。']};
const sa={id:'jWsDUoMbDcg',url:'https://rxlogix.com/request-a-demo/pv-signal-analytics/',title:['PV Signal & Analytics video','PV Signal・Analytics 動画'],scope:['Joint signal and analytics campaign.','シグナル評価と分析を紹介する共同動画。']};
export const videos={'pv-case-management':cm,'pv-triage':{...cm,scope:['Related Case Management video; not a dedicated PV Triage demonstration.','関連するケース管理の動画です。PV Triage 専用デモではありません。']},'pv-central':qc,'pv-quality':qc,'pv-signal':sa,'pv-analytics':sa};
export const sourceLabels={
 'pv-case-management':['PV Case Management product information','PV Case Management 製品情報'],
 'pv-triage':['Related PV Case Management information','関連する PV Case Management 製品情報'],
 'pv-gateway':['PV Gateway product information','PV Gateway 製品情報'],
 'pv-portal':['Historical PV Intake article (related product)','旧 PV Intake の記事（関連製品）'],
 'pv-reports':['PV Reports product information','PV Reports 製品情報'],
 'pv-central':['PV Central product information','PV Central 製品情報'],
 'pv-quality':['PV Quality product information','PV Quality 製品情報'],
 'pv-publisher':['PV Publisher product information','PV Publisher 製品情報'],
 'pv-agreements':['Related PV Publisher information','関連する PV Publisher 製品情報'],
 'pv-signal':['PV Signal product information','PV Signal 製品情報'],
 'pv-risk-manager':['PV Risk Manager product information','PV Risk Manager 製品情報'],
 'pv-analytics':['Joint Signal & Analytics campaign','Signal・Analytics 共同紹介資料'],
 'pv-clinical':['Historical PV Clinical article','PV Clinical の過去の記事'],
 'pv-datahub':['PV DataHub product information','PV DataHub 製品情報']
};
export const decisions={
 'pv-case-management':['Confirm the question against the record, then approve or edit it.','記録と照合し、質問を承認または修正する。'],
 'pv-triage':['Review the underlying information; confirm or override priority with a reason.','元情報を確認し、理由とともに優先度を確定または変更する。'],
 'pv-gateway':['Check the message and receipt status before choosing follow-up.','メッセージと受領状況を確認し、次の対応を判断する。'],
 'pv-portal':['Check the missing field and approve or revise the question before sending.','不足項目を確認し、送信前に質問を承認または修正する。'],
 'pv-reports':['Verify the population, period and totals before signing off on the output.','対象集団、期間、合計を検証してから結果を承認する。'],
 'pv-central':['Confirm the due date, assign the owner and record the next action.','期限を確認し、担当者と次の対応を記録する。'],
 'pv-quality':['Verify the finding and decide the appropriate corrective action.','指摘内容を検証し、適切な是正措置を判断する。'],
 'pv-publisher':['Compare the draft with the source table and approve or correct it.','ドラフトと参照表を照合し、承認または修正する。'],
 'pv-agreements':['Verify the agreement and deadline before authorizing a reminder.','合意事項と期限を確認してから通知を承認する。'],
 'pv-signal':['Assess the supporting records and document the scientific disposition.','関連記録を評価し、科学的な判断を記録する。'],
 'pv-risk-manager':['Verify the risk and mitigation plan, then set the follow-up measure.','リスクと軽減策を検証し、フォローアップ指標を設定する。'],
 'pv-analytics':['Validate the comparison scope and record the interpretation.','比較範囲を確認し、解釈を記録する。'],
 'pv-clinical':['Review clinical context and decide whether additional assessment is needed.','臨床的背景を確認し、追加評価の要否を判断する。'],
 'pv-datahub':['Inspect the source mapping and approve or reject the proposed correction.','ソースの対応関係を確認し、修正案を承認または却下する。']
};
