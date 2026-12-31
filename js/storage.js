(function(){
  const KEY='accounts';
  function getAccounts(){try{const value=JSON.parse(localStorage.getItem(KEY));return Array.isArray(value)?value:[]}catch(e){return []}}
  function saveAccounts(accounts){localStorage.setItem(KEY,JSON.stringify(accounts))}
  function ensureDefaultTeacher(){if(!localStorage.getItem(KEY))saveAccounts([{username:'admin',password:'123456',role:'teacher'}])}
  function getQuestionBank(){try{const value=JSON.parse(localStorage.getItem('questionBank'));return Array.isArray(value)?value:null}catch(e){return null}}
  function saveQuestionBank(bank){localStorage.setItem('questionBank',JSON.stringify(bank))}
  function clearQuestionBank(){localStorage.removeItem('questionBank')}
  window.StorageAPI={getAccounts,saveAccounts,ensureDefaultTeacher,getQuestionBank,saveQuestionBank,clearQuestionBank};
})();
