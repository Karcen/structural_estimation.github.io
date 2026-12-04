/* Compare a saved scenario with the current model; no numerical kernel changes. */
(function(){
  'use strict';
  var SE=window.SE;
  function restoreInputs(inputs,state){
    // Restore twice so a changed range bound is applied before its dependent value.
    for(var pass=0;pass<2;pass++){
      Array.prototype.forEach.call(inputs,function(n,i){n.value=state[i].value;if(n.type==='checkbox')n.checked=state[i].checked;});
      Array.prototype.forEach.call(inputs,function(n){n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}));});
    }
  }
  function bind(host){
    var inputs=Array.prototype.slice.call(host.querySelectorAll('input,select'));
    if(!inputs.length || host.dataset.scenarioTools) return;
    host.dataset.scenarioTools='true';
    var zh=SE.i18n.lang()==='zh';
    function capture(){return inputs.map(function(n){return {value:n.value,checked:n.checked};});}
    var initial=capture(),saved=null;
    function restore(state){
      restoreInputs(inputs,state);
    }
    var bar=document.createElement('div');bar.className='scenario-actions';
    var output=document.createElement('div');output.className='scenario-baseline';output.hidden=true;
    output.setAttribute('aria-live','polite');
    function button(label,action){var b=document.createElement('button');b.type='button';b.className='pg-btn';b.textContent=label;b.addEventListener('click',action);bar.appendChild(b);return b;}
    button(zh?'保存当前情景':'Save scenario',function(){
      saved=capture();output.replaceChildren();output.hidden=false;
      var h=document.createElement('strong');h.textContent=zh?'保存的情景':'Saved scenario';output.appendChild(h);
      var table=document.createElement('table');table.className='data';
      inputs.forEach(function(n,i){
        var row=document.createElement('tr'),label=document.createElement('th'),value=document.createElement('td');
        var field=n.closest('.pg-field');label.textContent=(field && field.querySelector('span')?field.querySelector('span').innerText:n.getAttribute('aria-label'))||String(i+1);
        value.textContent=n.type==='checkbox'?String(n.checked):n.value;row.append(label,value);table.appendChild(row);
      });output.appendChild(table);
      var readouts=Array.prototype.slice.call(host.querySelectorAll('.pg-readout')).map(function(n){return n.innerText;}).filter(Boolean);
      if(readouts.length){var p=document.createElement('p');p.textContent=readouts.join(' · ');output.appendChild(p);}
      load.disabled=false;
    });
    var load=button(zh?'恢复保存情景':'Restore saved scenario',function(){if(saved)restore(saved);});load.disabled=true;
    button(zh?'恢复初始值':'Reset controls',function(){restore(initial);});
    host.prepend(bar);host.appendChild(output);
    host.querySelectorAll('canvas').forEach(function(cv){cv.setAttribute('role','img');cv.setAttribute('aria-label',zh?'当前情景的模型图；参数与数值结果列在相邻控件中。':'Model plot for the current scenario; parameters and numerical readouts accompany the controls.');});
  }
  function capturePage(){
    return Array.prototype.map.call(document.querySelectorAll('[data-widget-family]'),function(host){
      return {family:host.getAttribute('data-widget-family'),inputs:Array.prototype.map.call(host.querySelectorAll('input,select'),function(n){return {value:n.value,checked:n.checked};})};
    });
  }
  function restorePage(states){
    Array.prototype.forEach.call(document.querySelectorAll('[data-widget-family]'),function(host,i){
      if(!states[i] || states[i].family!==host.getAttribute('data-widget-family'))return;
      var inputs=host.querySelectorAll('input,select');
      if(inputs.length!==states[i].inputs.length)return;
      restoreInputs(inputs,states[i].inputs);
    });
  }
  SE.scenarios={bind:bind,capturePage:capturePage,restorePage:restorePage};
})();
