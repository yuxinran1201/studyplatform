(function(){
  function shuffle(list){const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  function normalizeAnswer(value){return String(value??'').trim().toUpperCase()}
  function answerLabel(question,value){if(value===''||value==null)return '未作答';const i='ABCD'.indexOf(normalizeAnswer(value));return i>=0&&question.opts&&question.opts[i]?normalizeAnswer(value)+'：'+question.opts[i]:String(value)}
  function pick(bank,count=10){return shuffle(bank).slice(0,Math.min(count,bank.length))}
  function grade(questions,answers){let correct=0;const wrong=[];questions.forEach(q=>{const your=normalizeAnswer(answers[q.id]);const right=normalizeAnswer(q.ans);if(your===right)correct++;else wrong.push({id:q.id,stem:q.stem,your:answerLabel(q,your),right:answerLabel(q,right)})});return {correct,total:questions.length,wrong}}
  window.Quiz={pick,grade,answerLabel};
})();
