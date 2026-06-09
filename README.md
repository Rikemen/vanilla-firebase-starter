# 🔥 Vanilla Firebase Starter

**Vibe Coding で作った Web アプリを、Firebase Hosting でサクッと公開するためのスターターテンプレート。**

Google ログイン認証のコードも同梱済み（デフォルトは無効、必要時にコメントアウト解除で有効化）。  
`npm` 不要。HTML + JavaScript だけで動きます。

---

## 📖 目次

1. [このリポジトリについて](#-このリポジトリについて)
2. [ファイル構成](#-ファイル構成)
3. [前提条件](#-前提条件)
4. [ツールのインストール方法（Mac）](#-ツールのインストール方法mac)
5. [Step 1 — リポジトリをクローンする](#step-1--リポジトリをクローンする)
6. [Step 2 — Firebase プロジェクトを作成する](#step-2--firebase-プロジェクトを作成する)
7. [Step 3 — ウェブアプリを登録する](#step-3--ウェブアプリを登録する)
8. [Step 4 — Firebase CLI でプロジェクトを紐づける](#step-4--firebase-cli-でプロジェクトを紐づける)
9. [Step 5 — ローカルで動作確認する](#step-5--ローカルで動作確認する)
10. [Step 6 — デプロイ（公開）する](#step-6--デプロイ公開する)
11. [自分のコードを移植する方法](#-自分のコードを移植する方法)
12. [Google ログイン認証を有効にする](#-google-ログイン認証を有効にする)
13. [よくあるエラーと対処法](#-よくあるエラーと対処法)

---

## 🎯 このリポジトリについて

| 特徴 | 内容 |
|------|------|
| **対象者** | Vibe Coding（ChatGPT / Claude 等）でWebアプリを作った初学者 |
| **できること** | Firebase Hosting での公開 + Google ログイン認証（オプション） |
| **技術スタック** | HTML / CSS / JavaScript（Vanilla）のみ。npm 不要 |
| **Firebase SDK** | CDN 版（ESM）を使用。ビルド不要 |

### リポジトリの使い方は 2 通り

| パターン | 説明 |
|----------|------|
| **A. 新規にアプリを作る** | このテンプレートをそのまま使い、`public/index.html` の `#app-content` 内にコードを書いていく |
| **B. 既存のコードを移植する** | Vibe Coding で作った HTML/CSS/JS を `public/` フォルダにコピーする（[詳細はこちら](#-自分のコードを移植する方法)） |

---

## 📁 ファイル構成

```
vanilla-firebase-starter/
├── public/                  ← Firebase Hosting で公開されるディレクトリ
│   ├── index.html           ← メインの HTML（アプリ本体 + 認証 UI ※コメントアウト済み）
│   └── app.js               ← Firebase 初期化 & Google 認証ロジック（※コメントアウト済み）
├── .gitignore               ← Git で追跡しないファイルの一覧
├── firebase.json            ← Firebase Hosting の設定
└── README.md                ← このファイル
```

> [!NOTE]
> `app.js` と `index.html` 内の認証コードはすべてコメントアウトされています。  
> 認証が不要ならそのまま使えます。必要になったら[こちらの手順](#-google-ログイン認証を有効にする)で有効化してください。

---

## ✅ 前提条件

以下がインストール済みであることを確認してください。

| ツール | 確認コマンド | インストール方法 |
|--------|-------------|-----------------|
| **Git** | `git --version` | [git-scm.com](https://git-scm.com/) |
| **Node.js**（v18以上） | `node --version` | [nodejs.org](https://nodejs.org/) |
| **Firebase CLI** | `npx -y firebase-tools@latest --version` | Node.js に同梱（npx で自動実行） |
| **Google アカウント** | — | [accounts.google.com](https://accounts.google.com/) |

> [!TIP]
> Firebase CLI は `npx -y firebase-tools@latest` 経由で実行するため、グローバルインストールは不要です。

---

## 🛠️ ツールのインストール方法（Mac）

前提ツールがまだ入っていない場合は、以下の手順でインストールしてください。

### ターミナルの開き方

`Cmd + Space` で Spotlight を開き、「ターミナル」と入力して起動してください。  
以降のコマンドはすべてこのターミナルに入力します。

### 1. Homebrew をインストールする

[Homebrew](https://brew.sh/ja/) は Mac 用のパッケージマネージャです。Git や Node.js を簡単にインストールできます。

ターミナルに以下を**まるごとコピー＆ペースト**して Enter を押してください：

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

インストール完了後、ターミナルに表示される **"Next steps"** の指示に従って `PATH` を設定してください。  
通常は以下のようなコマンドが表示されます（表示されたものをそのまま実行してください）：

```bash
echo >> ~/.zprofile
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
```

確認：

```bash
brew --version
```

`Homebrew x.x.x` のようにバージョンが表示されれば成功です。

### 2. Git をインストールする

Mac には Git がプリインストールされている場合が多いです。まず確認してみましょう：

```bash
git --version
```

バージョンが表示されればインストール済みです。表示されない場合は以下を実行してください：

```bash
brew install git
```

### 3. Node.js をインストールする

```bash
brew install node
```

確認：

```bash
node --version
```

`v18.x.x` 以上が表示されれば OK です。

> [!NOTE]
> `npm`（Node Package Manager）と `npx` は Node.js と一緒に自動でインストールされます。  
> Firebase CLI はこの `npx` 経由で実行するため、別途インストールは不要です。

### 4. インストール結果の確認（まとめ）

すべてのツールが正しくインストールされたか確認しましょう：

```bash
git --version && node --version && npx -y firebase-tools@latest --version
```

3 行ともバージョン番号が表示されれば、準備完了です 🎉

---

## Step 1 — リポジトリをクローンする

### 1-1. ターミナルを開く

- **Mac**: `Cmd + Space` → 「ターミナル」と入力して起動
- **Windows**: `Win + R` → 「cmd」と入力して起動

### 1-2. 作業ディレクトリに移動する

```bash
# 例: デスクトップに移動
cd ~/Desktop
```

### 1-3. クローンする

```bash
git clone https://github.com/Rikemen/vanilla-firebase-starter.git
```

### 1-4. ディレクトリに入る

```bash
cd vanilla-firebase-starter
```

> [!NOTE]
> GitHub の URL がわからない場合は、リポジトリのページで緑色の「**<> Code**」ボタンを押し、表示される HTTPS の URL をコピーしてください。

---

## Step 2 — Firebase プロジェクトを作成する

### 2-1. Firebase コンソールにアクセスする

ブラウザで [https://console.firebase.google.com/](https://console.firebase.google.com/) を開き、Google アカウントでログインしてください。

### 2-2. プロジェクトを作成する

1. 「**プロジェクトを作成**」をクリック
2. **プロジェクト名**を入力（例: `my-awesome-app`）
3. Google アナリティクスは**オフ**で OK（後から有効にもできます）
4. 「**プロジェクトを作成**」をクリックして待つ
5. 「**新しいプロジェクトの準備ができました**」と表示されたら「**続行**」をクリック

> [!IMPORTANT]
> プロジェクト名の下に表示される **プロジェクト ID**（例: `my-awesome-app-12345`）は後で使います。メモしておいてください。

---

## Step 3 — ウェブアプリを登録する

### 3-1. アプリを追加する

1. Firebase コンソールのプロジェクトトップページで「**アプリを追加**」をクリック
2. **ウェブ**（`</>` アイコン）を選択
3. **アプリのニックネーム**を入力（例: `my-web-app`）
4. 「**このアプリの Firebase Hosting も設定します**」に**チェックを入れる**
5. 「**アプリを登録**」をクリック
6. 残りのステップは「**コンソールに進む**」で完了

> [!NOTE]
> この時点で表示される SDK 設定値は、認証を有効にする場合に使います。認証不要なら無視して構いません。

---

## Step 4 — Firebase CLI でプロジェクトを紐づける

ターミナルで以下のコマンドを順番に実行してください。

### 4-1. Firebase にログインする

```bash
npx -y firebase-tools@latest login
```

ブラウザが開くので、Google アカウントでログインして許可してください。

### 4-2. プロジェクトを紐づける

```bash
npx -y firebase-tools@latest use --add YOUR_PROJECT_ID
```

> `YOUR_PROJECT_ID` は [Step 2](#step-2--firebase-プロジェクトを作成する) でメモしたプロジェクト ID に置き換えてください。

エイリアス名を聞かれたら `default` と入力して Enter を押してください。

---

## Step 5 — ローカルで動作確認する

```bash
npx -y firebase-tools@latest emulators:start --only hosting
```

ターミナルに表示される URL（通常 `http://localhost:5000`）をブラウザで開いてください。

「🎉 My App」の画面が表示されれば成功です！

> [!TIP]
> エミュレータを停止するには `Ctrl + C` を押してください。

---

## Step 6 — デプロイ（公開）する

```bash
npx -y firebase-tools@latest deploy --only hosting
```

成功すると以下のような URL が表示されます：

```
✔ Deploy complete!

Hosting URL: https://my-awesome-app-12345.web.app
```

🎉 **この URL にアクセスすれば、世界中から使えるアプリの完成です！**

---

## 🔄 自分のコードを移植する方法

Vibe Coding（ChatGPT / Claude 等）で作った既存の Web アプリを、このテンプレートに移植する手順です。

### パターン A: HTML が 1 ファイルにまとまっている場合

Vibe Coding で生成されるコードは、HTML / CSS / JS がすべて 1 つの HTML ファイルにまとまっていることが多いです。

#### 手順

1. **あなたの HTML ファイル**をテキストエディタで開く

2. **`<style>` タグの中身**をコピーして、`public/index.html` の `<style>` セクションに追加する（既存のスタイルは消さず、下に追加）

3. **`<body>` の中身**（アプリの HTML 部分）をコピーして、`public/index.html` の `#app-content` の中に貼り付ける：

   ```html
   <div id="app-content">
     <!-- ここにあなたの HTML を貼り付け -->
   </div>
   ```

4. **`<script>` タグの中身**（アプリのロジック部分）がある場合は、`public/` に新しいファイル（例: `my-app.js`）として保存し、`index.html` の末尾で読み込む：

   ```html
   <!-- app.js の後に追加 -->
   <script src="./my-app.js"></script>
   ```

### パターン B: HTML / CSS / JS が分かれている場合

1. **CSS ファイル** → `public/` にコピーし、`index.html` の `<head>` 内で `<link>` タグで読み込む
2. **JS ファイル** → `public/` にコピーし、`index.html` の `</body>` 前で `<script>` タグで読み込む
3. **HTML ファイル** → `<body>` の中身を `#app-content` の中に貼り付ける
4. **画像やアセット** → `public/` ディレクトリにコピーする

### 移植後のファイル構成（例）

```
public/
├── index.html       ← テンプレートの HTML + あなたの HTML
├── app.js           ← Firebase 認証（認証を使わないなら触らなくてOK）
├── my-app.js        ← あなたのアプリロジック
├── my-style.css     ← あなたのスタイル
└── images/          ← あなたの画像ファイル
    └── logo.png
```

### ⚠️ 移植時の注意点

| 注意 | 詳細 |
|------|------|
| `app.js` を上書きしない | 認証を有効にする際に必要です |
| 外部 CDN の読み込みは OK | `<script src="https://...">` や `<link href="https://...">` はそのまま使えます |
| `type="module"` の script は注意 | `app.js` が `type="module"` なので、追加の JS は通常の `<script>` で読み込んでください |

---

## 🔐 Google ログイン認証を有効にする

デフォルトでは認証は無効です。有効にしたい場合は以下の手順で行ってください。

### 1. Firebase コンソールで Google ログインを有効にする

1. **Firebase コンソール** > 左メニュー「**構築**」>「**Authentication**」をクリック
2. 「**始める**」をクリック（初回のみ）
3. 「**ログイン方法**」タブをクリック
4. 「**Google**」をクリック
5. 右上のトグルスイッチを「**有効にする**」に切り替え
6. **プロジェクトのサポートメール**にあなたのメールアドレスを選択
7. 「**保存**」をクリック

### 2. `app.js` のコメントアウトを解除する

`public/app.js` を開き、コメントアウトされている以下の全セクションを解除してください：

- **Firebase SDK の import**
- **Firebase 設定値**（値を自分のプロジェクトのものに書き換え）
- **Firebase 初期化**
- **DOM 要素の取得**
- **認証状態の監視**
- **ログインボタン**
- **ログアウトボタン**

Firebase 設定値の取得場所: **Firebase コンソール > プロジェクトの設定 > 全般 > マイアプリ >「SDK の設定と構成」**

### 3. `index.html` のコメントアウトを解除する

`public/index.html` で以下の 3 箇所を解除してください：

#### a. ログイン画面の HTML（`<!-- <div id="login-section"> ... -->`）

```html
<div id="login-section">
  <h1>🔐 ログイン</h1>
  <p style="margin-bottom: 1rem; color: #666;">Googleアカウントでログインしてください</p>
  <button id="login-button">Googleでログイン</button>
</div>
```

#### b. ユーザー情報 & ログアウトボタン（`#app-section` 内）

```html
<p id="user-email"></p>
<button id="logout-button">ログアウト</button>
```

#### c. CSS のスタイル（ログイン画面 / ログアウトボタン用）

`<style>` タグ内のコメントアウトされた CSS ブロック 2 箇所を解除してください。

### 4. `#app-section` に `display: none` を追加する

認証が有効な場合、未ログイン時はアプリ画面を非表示にする必要があります。`<style>` 内の `#app-section` を以下のように変更してください：

```css
#app-section {
  display: none;          /* ← この行を追加（認証コードが表示/非表示を制御します） */
  text-align: center;
  padding: 2rem;
}
```

> [!WARNING]
> Firebase コンソールで Google ログインを有効にしないと、ログインボタンを押した際に `auth/operation-not-allowed` エラーが発生します。

---

## ❓ よくあるエラーと対処法

### 🔴 `auth/operation-not-allowed`

**原因:** Firebase コンソールで Google ログインが有効になっていない。

**対処:** [「Google ログイン認証を有効にする」の手順 1](#1-firebase-コンソールで-google-ログインを有効にする) を確認してください。

---

### 🔴 `auth/unauthorized-domain`

**原因:** アクセスしているドメインが Firebase に登録されていない。

**対処:**
1. **Firebase コンソール** > 「**Authentication**」 > 「**設定**」タブ
2. 「**承認済みドメイン**」セクション
3. 「**ドメインを追加**」をクリックして、使用するドメインを追加

> ローカル開発時は `localhost` がデフォルトで登録されているので通常は不要です。

---

### 🔴 `Firebase: Error (auth/api-key-not-valid)`

**原因:** `app.js` の `firebaseConfig` に正しい API キーが設定されていない。

**対処:** Firebase コンソールの **プロジェクトの設定 > 全般 > マイアプリ >「SDK の設定と構成」** の値と一致しているか確認してください。

---

### 🔴 ログインポップアップが開かない / すぐ閉じる

**原因:** ブラウザのポップアップブロッカーが作動している可能性があります。

**対処:**
1. ブラウザのアドレスバーにポップアップブロックのアイコンが出ていないか確認
2. 該当サイトのポップアップを「**許可**」に設定

---

### 🔴 `firebase deploy` でエラー

**原因:** Firebase CLI にログインしていない / プロジェクトが紐づいていない。

**対処:**
```bash
# 再ログイン
npx -y firebase-tools@latest login

# プロジェクトを確認
npx -y firebase-tools@latest projects:list

# プロジェクトを紐づけ直す
npx -y firebase-tools@latest use YOUR_PROJECT_ID
```

---

## 📝 ライセンス

MIT
