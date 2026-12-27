const projects = {
  remo: {title:'Remo 車行管理系統', description:'2023 年起參與汽機車行營運管理系統，從前端建置逐步延伸至後端與長期維運。', list:['從零建置前端並參與兩次改版','開發 API、改善效能與維護資料庫','協助審查報表自動化及 OWASP 資安檢測'], url:'https://remo.tw/'},
  fans: {title:'MyFans 亞洲美粉', description:'接手內容訂閱平台主站及管理後台，配合營運需求持續更新功能。', list:['維護前端介面與後端 API','升級影音發布功能','建置與維護公司及創作人帳務系統']},
  ott: {title:'愛爾達 OTT', description:'2016 年參與體育線上串流網站前端開發。', list:['建置全站頁面與響應式版面','與設計及影音播放、直播服務後端工程師協作'], url:'https://eltaott.tv/'}
};
const dialog = document.querySelector('#project-dialog');
let lastTrigger;
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const project = projects[button.dataset.project];
  lastTrigger = button;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-description').textContent = project.description;
  const list = document.querySelector('#dialog-list');
  list.replaceChildren(...project.list.map(text => {const item = document.createElement('li'); item.textContent = text; return item;}));
  const link = document.querySelector('#dialog-link');
  link.hidden = !project.url;
  link.style.display = project.url ? 'inline-flex' : 'none';
  if(project.url) link.href = project.url;
  dialog.showModal();
}));
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => lastTrigger?.focus());
dialog.addEventListener('click', event => {if(event.target === dialog) dialog.close();});
