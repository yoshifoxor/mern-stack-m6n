# MERN Stack Application

MERN（MongoDB、Express、React、Node.js）スタックを使用した、ユーザー認証とアイテム管理機能を備えた Full Stack ウェブアプリケーションです。

## 機能

### ユーザー管理
- **ユーザー登録** - 新規アカウント作成
- **ログイン** - JWT ベースの認証
- **認証管理** - JSON Web Token による安全なセッション管理

### アイテム管理
- **アイテム作成** - 新しいアイテムの追加
- **アイテム一覧表示** - すべてのアイテムを取得
- **アイテム詳細表示** - 単一アイテムの情報取得
- **アイテム更新** - 既存アイテムの編集
- **アイテム削除** - アイテムの削除
- **画像アップロード** - アイテムに画像を添付

## プロジェクト構成

```
mern-stack-m6n/
├── backend/                 # Node.js/Express バックエンド
│   ├── index.js            # メインサーバーファイル
│   ├── package.json
│   └── utils/
│       ├── auth.js         # 認証関連ユーティリティ
│       ├── database.js     # データベース接続
│       └── schemaModels.js # MongoDB スキーマ定義
├── frontend/               # React フロントエンド
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   ├── components/
│   │   │   ├── header.js    # ヘッダーコンポーネント
│   │   │   ├── footer.js    # フッターコンポーネント
│   │   │   └── imgInput.js  # 画像入力コンポーネント
│   │   ├── pages/
│   │   │   ├── user/
│   │   │   │   ├── login.js     # ログインページ
│   │   │   │   └── register.js  # 登録ページ
│   │   │   └── item/
│   │   │       ├── create.js    # アイテム作成ページ
│   │   │       ├── readAll.js   # アイテム一覧ページ
│   │   │       ├── readSingle.js # アイテム詳細ページ
│   │   │       ├── update.js    # アイテム更新ページ
│   │   │       └── delete.js    # アイテム削除
│   │   └── utils/
│   │       └── useAuth.js  # 認証カスタムフック
│   └── package.json
└── package.json
```

## 技術スタック

### バックエンド
- **Node.js** - JavaScript ランタイム
- **Express** - Web フレームワーク
- **MongoDB** - NoSQL データベース
- **Mongoose** - MongoDB ODM
- **bcrypt** - パスワード暗号化
- **jsonwebtoken** - JWT 認証
- **CORS** - クロスオリジンリソース共有

### フロントエンド
- **React** - UI ライブラリ
- **React Router DOM** - クライアント側ルーティング
- **JWT Decode** - トークンデコード
- **CSS** - スタイリング

## セットアップ手順

### 前提条件
- Node.js (v14 以上)
- MongoDB

### インストール

1. リポジトリをクローン
```bash
git clone <repository-url>
cd mern-stack-m6n
```

2. バックエンド依存関係をインストール
```bash
cd backend
npm install
```

3. フロントエンド依存関係をインストール
```bash
cd ../frontend
npm install
```

### 環境変数の設定

バックエンド用に `.env` ファイルをプロジェクトルートに作成：

```env
MONGODB_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret>
PORT=5050
```

## 実行方法

### バックエンドの起動（開発モード）
```bash
cd backend
npm run dev
```

サーバーはデフォルトで `http://localhost:5050` で起動します。

### バックエンドの起動（本番モード）
```bash
cd backend
npm start
```

### フロントエンドの起動
```bash
cd frontend
npm start
```

アプリケーションはデフォルトで `http://localhost:3000` で起動します。

## API エンドポイント

### ユーザー認証
- `POST /api/auth/register` - ユーザー登録
- `POST /api/auth/login` - ログイン
- `GET /api/auth/profile` - プロフィール取得（認証必須）

### アイテム管理
- `POST /api/items` - アイテム作成（認証必須）
- `GET /api/items` - すべてのアイテム取得
- `GET /api/items/:id` - アイテム詳細取得
- `PUT /api/items/:id` - アイテム更新（認証必須）
- `DELETE /api/items/:id` - アイテム削除（認証必須）
