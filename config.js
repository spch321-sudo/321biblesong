/* 321 聖經詩歌靈修：全域設定
   audioBase：音檔網址前綴。目前音檔放在本站的 audio/ 資料夾，所以留空。
   日後音檔搬到 Cloudflare R2 等外部空間時，只要改成例如 'https://audio.example.com/biblesong/'，
   （結尾要有 /），App 就會改從那裡播放，其餘程式不用動。 */
window.BSD=window.BSD||{};
BSD.CFG={
  audioBase:'',
  books:[{id:'gen',name:'創世記',data:'data/gen.js',en:'data/gen_en.js'}]
};
