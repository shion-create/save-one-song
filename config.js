/* 「みんなの集計」用の Firebase 設定
   Firebase コンソール →（歯車）プロジェクトの設定 → マイアプリ → 「SDK の設定と構成」→「構成」
   に表示される firebaseConfig の中身を、下の null と置き換えて貼り付けてください。

   例:
   window.FIREBASE_CONFIG = {
     apiKey: "AIza....",
     authDomain: "xxxx.firebaseapp.com",
     projectId: "xxxx",
     storageBucket: "xxxx.appspot.com",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abcdef"
   };

   ※ この値は公開されても問題ない種類のものです（安全性は Firestore のルールで守ります）。
   null のままだと、集計なしで動きます。 */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDVYwc35tfJaoWGM7e871okvLaFuKM-g3A",
  authDomain: "save-one-song.firebaseapp.com",
  projectId: "save-one-song",
  storageBucket: "save-one-song.firebasestorage.app",
  messagingSenderId: "990154459202",
  appId: "1:990154459202:web:0d8e130cb466a015f945db",
  measurementId: "G-RE1LK1B5PW"
};
