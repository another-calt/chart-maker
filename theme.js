'use strict';
(()=>{const root=document.documentElement,button=document.getElementById('theme-toggle'),system=window.matchMedia('(prefers-color-scheme: dark)');
function isDark(){return root.dataset.theme?root.dataset.theme==='dark':system.matches}
function sync(){const action=isDark()?'Switch to light mode':'Switch to dark mode';button.setAttribute('aria-label',action);button.title=action;}
button.addEventListener('click',()=>{root.dataset.theme=isDark()?'light':'dark';try{localStorage.setItem('chart-maker-theme',root.dataset.theme)}catch(e){}sync()});
if(system.addEventListener)system.addEventListener('change',sync);else if(system.addListener)system.addListener(sync);sync();})();