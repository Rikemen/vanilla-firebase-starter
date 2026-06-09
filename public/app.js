// =============================================================================
// Firebase 初期化 & Google 認証
// =============================================================================
// このファイルは Firebase CDN（ESM）を使ってブラウザから直接読み込む構成です。
// ビルドツール（npm / Vite 等）は不要です。
//
// 【認証を有効にする手順】
//   1. 下記の「Firebase SDK の import」セクションのコメントアウトを解除
//   2. 「Firebase 設定値」セクションの値を自分のプロジェクトのものに書き換え
//   3. 「Firebase 初期化」〜「ログアウトボタン」セクションのコメントアウトを解除
//   4. index.html の認証 UI（login-section / app-section）のコメントアウトを解除
// =============================================================================

// =============================================================================
// 【認証不要の場合】ここから下はそのままで OK です
// =============================================================================

// ---------------------------------------------------------------------------
// Firebase SDK の import（認証を使う場合はコメントアウトを解除）
// ---------------------------------------------------------------------------
// import { initializeApp } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-app.js";
// import {
//   getAuth,
//   GoogleAuthProvider,
//   signInWithPopup,
//   signOut,
//   onAuthStateChanged,
// } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js";

// ---------------------------------------------------------------------------
// Firebase 設定値（認証を使う場合はコメントアウトを解除し、値を書き換え）
// ---------------------------------------------------------------------------
// ⚠️ 以下の値を自分の Firebase プロジェクトのものに書き換えてください。
//    取得場所: Firebase コンソール > プロジェクトの設定 > 全般 > マイアプリ >
//             「SDK の設定と構成」
// ---------------------------------------------------------------------------
// const firebaseConfig = {
//   apiKey:            "YOUR_API_KEY",
//   authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
//   projectId:         "YOUR_PROJECT_ID",
//   storageBucket:     "YOUR_PROJECT_ID.firebasestorage.app",
//   messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
//   appId:             "YOUR_APP_ID",
// };

// ---------------------------------------------------------------------------
// Firebase 初期化
// ---------------------------------------------------------------------------
// const app  = initializeApp(firebaseConfig);
// const auth = getAuth(app);

// ---------------------------------------------------------------------------
// DOM 要素の取得（認証 UI 用）
// ---------------------------------------------------------------------------
// const loginSection  = document.getElementById("login-section");
// const appSection    = document.getElementById("app-section");
// const loginButton   = document.getElementById("login-button");
// const logoutButton  = document.getElementById("logout-button");
// const userEmailText = document.getElementById("user-email");

// ---------------------------------------------------------------------------
// 認証状態の監視
// ---------------------------------------------------------------------------
// ページ読み込み時・ログイン/ログアウト時に自動で呼ばれるリスナー
// onAuthStateChanged(auth, (user) => {
//   if (user) {
//     // ログイン済み → アプリ画面を表示
//     loginSection.style.display = "none";
//     appSection.style.display   = "block";
//     userEmailText.textContent  = user.email;
//   } else {
//     // 未ログイン → ログイン画面を表示
//     loginSection.style.display = "block";
//     appSection.style.display   = "none";
//   }
// });

// ---------------------------------------------------------------------------
// ログインボタン
// ---------------------------------------------------------------------------
// loginButton.addEventListener("click", async () => {
//   const provider = new GoogleAuthProvider();
//   try {
//     await signInWithPopup(auth, provider);
//   } catch (error) {
//     console.error("ログインに失敗しました:", error);
//     alert("ログインに失敗しました。もう一度お試しください。");
//   }
// });

// ---------------------------------------------------------------------------
// ログアウトボタン
// ---------------------------------------------------------------------------
// logoutButton.addEventListener("click", async () => {
//   try {
//     await signOut(auth);
//   } catch (error) {
//     console.error("ログアウトに失敗しました:", error);
//   }
// });
