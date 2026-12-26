# 看得懂

給長輩用的看信 PWA。拍下信件、帳單或通知，AI 用白話說明「這是什麼、要做什麼、什麼時候以前」，並唸出來。

網址：https://kftseng2oo1.github.io/letter/

- 前端：`index.html`（ES5，iOS WebView 相容），`sw.js` 讓畫面離線也能開
- 後端：arcar Worker 的通用 AI 通道 `/v1/messages`，不需要新增路由；模型在 `index.html` 的 `MODEL`
- Worker 有來源白名單，要從 GitHub Pages 或 localhost 開啟，直接開檔案會得到 403
- 日期、金額會和信上原文比對，對不起來就標示「不太確定」
- 可疑信件會提醒，並連到 165 與[防詐查證](https://kftseng2oo1.github.io/scam/)
- App 不儲存照片和結果；照片會傳給 AI 辨識
- Icon 原稿是 `icon.svg`
