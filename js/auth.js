(function(){
  function getSession(){try{return JSON.parse(sessionStorage.getItem('currentUser'))}catch(e){return null}}
  function setSession(user){sessionStorage.setItem('currentUser',JSON.stringify({username:user.username,role:user.role}))}
  function logout(){sessionStorage.removeItem('currentUser')}
  function requireRole(role){const user=getSession();if(!user||user.role!==role){location.href='index.html';return null}return user}
  function login(username,password,role){const account=StorageAPI.getAccounts().find(a=>a.username===username&&a.password===password&&a.role===role);if(account){setSession(account);return true}return false}
  window.Auth={getSession,setSession,logout,requireRole,login};
})();
