/**
 * 町コン申込フォーム → Googleスプレッドシート 受信スクリプト
 *
 * 使い方
 * 1. Googleスプレッドシートを新規作成し、「拡張機能 > Apps Script」を開く
 * 2. このコードを貼り付けて保存
 * 3. 「デプロイ > 新しいデプロイ > 種類: ウェブアプリ」
 *    実行ユーザー: 自分 ／ アクセスできるユーザー: 全員
 * 4. 発行された URL を index.html の CONFIG.endpoint に貼り付ける
 */
const HEADERS = ['受付日時','お名前','フリガナ','性別','生年月日','当日年齢','電話','メール','友だちと参加','友だちの名前','きっかけ','連絡事項','既婚でない','交際相手なし','規約同意','キャンセル規定同意','個人情報同意','撮影確認'];
const KEYS    = ['submitted_at','name','kana','gender','birth','birth_age','tel','email','withFriend','friend','source','msg','c_single','c_partner','c_terms','c_cancel','c_privacy','c_photo'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    const d = JSON.parse(e.postData.contents);
    sheet.appendRow(KEYS.map(k => d[k] == null ? '' : String(d[k])));

    // 申込者へ受付メールを送る場合は以下のコメントを外す
    // MailApp.sendEmail(d.email, '【ののいち冬の町コン】お申込みを受け付けました',
    //   d.name + ' 様\n\nお申込みありがとうございます。\n開催日時：2027年1月16日（土）17:30〜20:00（受付17:00〜）\n会場：野々市市交遊舎\n\n当日は本人確認書類をお持ちください。');

    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
