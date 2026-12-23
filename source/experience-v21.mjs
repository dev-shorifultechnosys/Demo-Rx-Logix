// V21 content: fictional scenarios, not product screenshots or released AI claims.
export const caseExperience={
 'pv-case-management':{
  hero:['Keep the original case and follow-up connected.','元のケースとフォローアップを関連付ける。'],
  steps:[
   ['SYN-104 arrives with the onset date missing.','SYN-104を受領。事象発現日が未記入です。'],
   ['The follow-up returns the fictional date 2026-01-15.','フォローアップで架空の日付2026-01-15を受領します。'],
   ['The case reviewer checks completeness before the next action.','ケースレビュー担当者が次の対応前に完全性を確認します。']],
  decision:['The reviewer approves the follow-up question, checks the returned date and records the review.','担当者がフォローアップ質問を承認し、回答日付を確認してレビューを記録します。']
 },
 'pv-triage':{
  hero:['Distinguish urgent assessment from routine review.','緊急評価と通常レビューを区別する。'],
  steps:[
   ['Two fictional reports enter the intake queue.','二つの架空の報告が受付キューに入ります。'],
   ['The seriousness flag leads to high priority; the other report remains standard.','重篤性フラグにより高優先度とし、もう一方は標準とします。'],
   ['The reviewer routes each report based on the reason and priority.','担当者が理由と優先度に基づいて各報告を振り分けます。']],
  decision:['The reviewer checks the flag and confirms the high-priority route for SYN-201.','担当者がフラグを確認し、SYN-201の高優先度の振り分けを確定します。']
 },
 'pv-gateway':{
  hero:['Follow the exchange from sender to acknowledgement.','送信者から受領確認まで交換を追跡する。'],
  steps:[
   ['Demo Organization A prepares the fictional exchange.','架空の組織Aが交換データを準備します。'],
   ['Demo Organization B receives the message.','架空の組織Bがメッセージを受領します。'],
   ['SYN-ACK-004 confirms receipt, not regulatory approval.','SYN-ACK-004は受領確認であり、規制当局の承認ではありません。']],
  input:['ACK SYN-ACK-004 · Acknowledged','ACK SYN-ACK-004・確認済み'],
  suggestion:['Suggest checking the acknowledgement against the sent message.','受領確認と送信メッセージの照合を提案します。'],
  decision:['The coordinator confirms receipt against the exchange; no regulatory approval is inferred.','担当者が交換内容と受領を照合します。規制当局の承認を意味しません。']
 },
 'pv-portal':{
  hero:['Return missing information to the originating review.','不足情報を元のケースレビューに戻す。'],
  steps:[
   ['The fictional request identifies the event onset date as missing.','架空の確認依頼で不足している事象発現日を特定します。'],
   ['The recipient provides the fictional date 2026-01-15.','回答者が架空の日付2026-01-15を提供します。'],
   ['The reviewer attaches the response to the original case.','担当者が回答を元のケースに添付します。']],
  decision:['The reviewer checks the requested field, approves the question and attaches the returned response.','担当者が依頼項目を確認し、質問を承認して受領した回答を添付します。']
 }
};
export const triageExamples=[
 [['SYN-201','Seriousness flag','High','Urgent assessment'],['SYN-201','重篤性フラグ','高','緊急評価']],
 [['SYN-202','Non-urgent information','Standard','Standard review'],['SYN-202','緊急性なし','標準','通常レビュー']]
];
