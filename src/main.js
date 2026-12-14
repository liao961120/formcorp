import Vue from 'vue'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify';
import VueResource from 'vue-resource'
import VModal from 'vue-js-modal'
import VueI18n from 'vue-i18n'
// import VueCryptojs from 'vue-cryptojs'

function httpGetAudioMap()
{   
    const url = 'https://yongfu.name/formcorpFulltextAudio/map.json';
    var xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function() { 
        if (xmlHttp.readyState == 4 && xmlHttp.status == 200)
          Vue.prototype.$audioMap = JSON.parse(xmlHttp.responseText);
    }
    xmlHttp.open("GET", url, true); // true for asynchronous 
    xmlHttp.send(null);
}


// Vue.use(VueCryptojs)  // Encryption
Vue.use(VueResource)  // http requests
Vue.use(VModal)
Vue.use(VueI18n)
httpGetAudioMap();


const messages = {
  en: {
    hello: 'hello world',
    "搜尋字串": "Search",
    "語言": "Language",
    "搜尋範圍": "Target",
    "語料來源": "Source",
    "表達式": "RegEx",
    "標準": "STD",
    // Sidebar
    "關於我們": "About",
    "收錄語言": "Languages",
    "語料搜尋": "Search Corpus",
    "相關資源": "Other Resources",
    "台大語言所": "NTU GIL",
    "語料說明": "Data Info",
    "書寫系統": "Writing System",
    "標記說明": "Coding",
    "青蛙的故事": "Frog Story",
    "梨子的故事": "Pear Story",
    "故事簡介": "Stories",
    // languages/
    "故事": "Story",
    "句子": "Sentence",
    "碩士論文": "MA Thesis",
    "語法書": "Grammar Book",
    "詞類專書": "Word Class",
    "長度": "Recorded",
    "IU數": "IUs",
    "句數": "Sentences",
    "詞彙數": "words",
    // Footer
    "樂學地址": "Lesyue Building, No. 1, Sec. 4, Roosevelt Rd., Taipei City, Taiwan (R.O.C.) 10617",
    "計畫負責人": "Li-May Sung (Project PI)",
    "電子郵件：": "Email: ",
    "電話：": "Phone: ",
    "傳真：": "Fax: ",
    "臺灣大學語言學研究所": "Graduate Institute of Linguistics",
    // Text info (file table)
    "檔案": "File",
    "主題": "Topic",
    "體例": "Type",
    "發音人": "Speaker",
    "採集日期": "Collected",
    "轉寫者": "Transcribed",
  },
  tw: {
    hello: '哈囉世界',
    "搜尋字串": "搜尋字串",
    "語言": "語言",
    "搜尋範圍": "搜尋範圍",
    "語料來源": "語料來源",
    "表達式": "表達式",
    "標準": "標準",
    // Sidebar
    "關於我們": "關於我們",
    "收錄語言": "收錄語言",
    "語料搜尋": "語料搜尋",
    "相關資源": "相關資源",
    "台大語言所": "臺大語言所",
    "語料說明": "語料說明",
    "書寫系統": "書寫系統",
    "標記說明": "標記說明",
    "青蛙的故事": "青蛙的故事",
    "梨子的故事": "梨子的故事",
    "故事簡介": "故事簡介",
    // languages/
    "故事": "故事",
    "句子": "句子",
    "碩士論文": "碩士論文",
    "語法書": "語法書",
    "詞類專書": "詞類專書",
    "長度": "長度",
    "IU數": "IU數",
    "句數": "句數",
    "詞彙數": "詞彙數",
    //Footer
    "樂學地址": "106 臺北市大安區羅斯福路四段一號 樂學館",
    "計畫負責人": "計畫負責人：宋麗梅",
    "電子郵件：": "電子郵件：",
    "電話：": "電話：",
    "傳真：": "傳真：",
    "臺灣大學語言學研究所": "臺灣大學語言學研究所",
    // Text info (file table)
    "檔案": "檔案",
    "主題": "主題",
    "體例": "體例",
    "發音人": "發音人",
    "採集日期": "採集日期",
    "轉寫者": "轉寫者",
  }
}
// Create VueI18n instance with options
const i18n = new VueI18n({
  locale: localStorage.getItem('locale') || 'tw', // set locale
  messages, // set locale messages
})


Vue.config.productionTip = false

new Vue({
  router,
  vuetify,
  i18n,
  render: h => h(App)
}).$mount('#app')
