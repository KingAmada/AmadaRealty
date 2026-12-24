const mobile=document.getElementById('mobileMenu'),legal=document.getElementById('legal-modal'),shell=document.getElementById('guide-shell'),trigger=document.getElementById('mobileMenuBtn');
let activeOverlay=null,restoreFocus=null;
function visibleControls(el){return [...el.querySelectorAll('a[href],button:not([disabled]),[tabindex="0"]')].filter(n=>n.getClientRects().length>0)}
function hideOverlay(el){el.style.setProperty('display','none','important');el.hidden=true}
function showOverlay(el){
 if(activeOverlay!==el){if(!activeOverlay)restoreFocus=document.activeElement;else hideOverlay(activeOverlay);activeOverlay=el}
 trigger.setAttribute('aria-expanded',String(el===mobile));
 el.hidden=false;el.style.removeProperty('display');shell.inert=true;document.body.style.overflow='hidden';visibleControls(el)[0]?.focus();
}
function closeOverlay(el){
 if(activeOverlay!==el)return;
 hideOverlay(el);activeOverlay=null;shell.inert=false;document.body.style.overflow='';
 trigger.setAttribute('aria-expanded','false');
 (restoreFocus?.getClientRects()?.length?restoreFocus:trigger)?.focus();
}
trigger.addEventListener('click',()=>showOverlay(mobile));
function closeMobileMenu(){closeOverlay(mobile)}


for(const el of [mobile,legal])el.addEventListener('click',event=>{if(event.target===el)closeOverlay(el)});
document.addEventListener('keydown',event=>{
 if(!activeOverlay)return;
 if(event.key==='Escape'){event.preventDefault();closeOverlay(activeOverlay)}
 else if(event.key==='Tab'){const items=visibleControls(activeOverlay);if(!items.length)return;
 if(event.shiftKey&&document.activeElement===items[0]){event.preventDefault();items.at(-1).focus()}
 else if(!event.shiftKey&&document.activeElement===items.at(-1)){event.preventDefault();items[0].focus()}}
});
window.lucide?.createIcons();
