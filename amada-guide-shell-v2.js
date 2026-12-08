const legalDocs = {
      privacy: {
        kicker: 'Legal',
        title: 'Privacy Policy',
        subtitle: 'How this public estate preview handles information.',
        body: `
          <h4 style="font-weight:800; margin-top:0;">1. Scope</h4>
          <p>This site accepts Permanent Residency applications. The Visitor Visa form is a preview. Neither flow issues credentials. The website does not process bank transfers.</p>

          <h4 style="font-weight:800;">2. Technical Data</h4>
          <p>When you submit a Permanent Residency application, we store the name, phone number, residence selection, and submission reference you provide or receive so the application can be reviewed and followed up. Temporary selections may be stored in your browser for the duration of your visit. The site uses external resources to display fonts and icons. Hosting and resource providers may receive technical request information such as an IP address.</p>

          <h4 style="font-weight:800;">5. Contact</h4>
          <p><a href="mailto:concierge@amadarealty.com"><strong>Concierge inquiries</strong></a></p>
        `
      },
      terms: {
        kicker: 'Legal',
        title: 'Terms & Conditions',
        subtitle: 'Website use, PR Card eligibility, confidentiality rules, and purchase-access conditions.',
        body: `
          <h4 style="font-weight:800; margin-top:0;">1. Private Estate Notice</h4>
          <p>Amada Residence is invitation-grade. Access to floorplans, tours, and purchase rights may be restricted at any time.</p>

          <h4 style="font-weight:800;">2. PR Card Requests</h4>
          <ul style="margin-left:18px; list-style:disc;">
            <li>A Permanent Residency application is a request for review, not an approval, credential, reservation, or right of access. This site does not issue Visitor Visas or process payments. The deposit instructions provided after submission are for an external bank transfer to engage application review; a deposit does not grant approval or reserve a residence.</li>
            <li>We may require proof of funds and/or references before private disclosures.</li>
          </ul>

          <h4 style="font-weight:800;">3. Confidentiality</h4>
          <p>Layouts, floorplans, internal policies, and pricing details are confidential. You agree not to distribute proprietary materials.</p>

          <h4 style="font-weight:800;">4. Availability</h4>
          <p>Plans, renderings, availability labels and pricing shown are illustrative and are not an offer or reservation.</p>
        `
      },
      bylaws: {
        kicker: 'Estate Governance',
        title: 'Estate Bylaws',
        subtitle: 'Rules that protect silence, safety, aesthetics, and resident privacy.',
        body: `
          <h4 style="font-weight:800; margin-top:0;">1. Quiet Luxury Standard</h4>
          <ul style="margin-left:18px; list-style:disc;">
            <li>Quiet Hours: <strong>22:00 – 07:00</strong></li>
            <li>Restricted outdoor noise events without approval.</li>
          </ul>

          <h4 style="font-weight:800;">2. Visitor Policy</h4>
          <ul style="margin-left:18px; list-style:disc;">
            <li>Guests must be registered by residents.</li>
            <li>Large gatherings require prior approval.</li>
          </ul>

          <h4 style="font-weight:800;">3. Aesthetics</h4>
          <p>Exterior changes require architectural review to preserve territory identity.</p>

          <h4 style="font-weight:800;">4. Security</h4>
          <p>Controlled entry, authorized access, and protected routes are enforced to preserve resident privacy.</p>
        `
      }
    };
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
function openLegal(kind){
 if(!Object.hasOwn(legalDocs,kind))return;
 const doc=legalDocs[kind];
 document.getElementById('legalKicker').textContent=doc.kicker;
 document.getElementById('legalTitle').textContent=doc.title;
 document.getElementById('legalSubtitle').textContent=doc.subtitle;
 document.getElementById('legalBody').innerHTML=doc.body;
 document.getElementById('legalBody').parentElement.scrollTop=0;
 if(activeOverlay!==legal)showOverlay(legal);
}
function closeLegal(){closeOverlay(legal)}
for(const el of [mobile,legal])el.addEventListener('click',event=>{if(event.target===el)closeOverlay(el)});
document.addEventListener('keydown',event=>{
 if(!activeOverlay)return;
 if(event.key==='Escape'){event.preventDefault();closeOverlay(activeOverlay)}
 else if(event.key==='Tab'){const items=visibleControls(activeOverlay);if(!items.length)return;
 if(event.shiftKey&&document.activeElement===items[0]){event.preventDefault();items.at(-1).focus()}
 else if(!event.shiftKey&&document.activeElement===items.at(-1)){event.preventDefault();items[0].focus()}}
});
window.lucide?.createIcons();
