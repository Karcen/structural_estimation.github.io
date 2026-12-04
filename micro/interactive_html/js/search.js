/* Complete local, language-aware index; only result snippets are shortened. */
(function () {
  'use strict';
  var SE=window.SE,items=[];
  function text(value,lang) {
    if (value==null || typeof value==='boolean' || typeof value==='number') return '';
    if (typeof value==='string') return value;
    if (Array.isArray(value)) {
      if (value[0] === 'worked') {
        var exercise = (window.SE_EXERCISES || {}).items && window.SE_EXERCISES.items[value[1]];
        if (!exercise) return '';
        var node = document.createElement('div');
        node.innerHTML = exercise.question[lang] + ' ' + exercise.answer[lang];
        node.querySelectorAll('[data-m],[data-d]').forEach(function (math) {
          math.textContent = decodeURIComponent(math.getAttribute('data-m') || math.getAttribute('data-d'));
        });
        return exercise.id + ' ' + node.textContent;
      }
      return value.map(function(v){return text(v,lang);}).join(' ');
    }
    if (Object.prototype.hasOwnProperty.call(value,'en') || Object.prototype.hasOwnProperty.call(value,'zh')) return value[lang] || value.en || '';
    return Object.keys(value).map(function(k){return text(value[k],lang);}).join(' ');
  }
  function pair(value) { return {en:text(value,'en'),zh:text(value,'zh')}; }
  function buildIndex() {
    items=[];
    if (!window.SE_META) return;
    window.SE_META.chapters.forEach(function(c){
      var ch=(window.SE_P||{})[c.id];
      var opening=function(lang){return ch && window.SE_NARRATIVE_LEAD ? window.SE_NARRATIVE_LEAD(ch,lang) : ch ? ch.lead : [];};
      items.push({href:'#/ch/'+c.id,sn:'ch'+c.id,t:{en:c.en,zh:c.zh},ex:ch?{en:text([ch.sub,opening('en'),ch.tail],'en'),zh:text([ch.sub,opening('zh'),ch.tail],'zh')}:pair(c.ex)});
      if (ch) (ch.secs||[]).forEach(function(sec){
        var continuation=sec.localizedContinuationBlocks || {};
        items.push({href:'#/ch/'+c.id+'/s/'+sec.id,sn:'ch'+c.id+'·'+sec.id,t:pair(sec.t),ex:{en:text(continuation.en || sec.englishContinuationBlocks || sec.bl,'en'),zh:text(continuation.zh || sec.bl,'zh')}});
      });
    });
    var appendix = window.SE_UI && window.SE_UI.workflowTools;
    if (appendix) items.push({href:'#/appendix/workflow-tools',sn:{en:'Appendix C',zh:'附录 C'},t:pair(appendix.title),ex:pair(appendix.blocks)});
    var resources = window.SE_RESOURCES;
    if (resources) items.push({href:'#/resources',sn:pair(resources.title),t:pair(resources.title),ex:pair([
      resources.intro,resources.chapters,resources.proofs,resources.proofIntro,
      resources.reproduce,resources.runIntro,resources.proofLinks,resources.projectLinks
    ])});
    var credits = window.SE_CREDITS;
    if (credits) {
      var body = {};
      ['en','zh'].forEach(function(lang){
        var node = document.createElement('div'); node.innerHTML = credits.body[lang]; body[lang] = node.textContent;
      });
      items.push({href:'#/credits',sn:pair(credits.title),t:pair(credits.title),ex:body});
    }
  }
  function query(q) {
    if (!items.length) buildIndex();
    q=(q||'').toLocaleLowerCase().trim();
    if (!q) return [];
    var lang=SE.i18n.lang(),hits=[];
    items.forEach(function(row){
      var title=row.t[lang]||row.t.en,body=row.ex[lang]||row.ex.en;
      var original=title+' '+body,hay=original.toLocaleLowerCase(),i=hay.indexOf(q);
      if (i>=0) hits.push({item:{href:row.href,sn:text(row.sn,lang),t:title,ex:body},
        snip:hay.slice(Math.max(0,i-30),i+q.length+90),
        snipOrig:original.slice(Math.max(0,i-30),i+q.length+90)});
    });
    return hits.slice(0,40);
  }
  SE.search={index:buildIndex,query:query};
})();
