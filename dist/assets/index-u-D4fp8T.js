(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),(function(){function e(){let e=document.getElementById(`announcementBar`),t=document.getElementById(`annDismiss`);e&&t&&(localStorage.getItem(`genz_ann_dismissed`)===`true`?e.style.display=`none`:t.addEventListener(`click`,function(){e.style.display=`none`,localStorage.setItem(`genz_ann_dismissed`,`true`)}));let n=document.getElementById(`siteHeader`);window.addEventListener(`scroll`,function(){if(n&&(window.scrollY>40?n.classList.add(`scrolled`):n.classList.remove(`scrolled`),window.innerWidth<=768)){let e=document.querySelector(`.floating-wa`);e&&e.classList.toggle(`scrolled-visible`,window.scrollY>380)}},{passive:!0});let r=document.getElementById(`hamburgerBtn`),i=document.getElementById(`navMenu`),a=document.getElementById(`siteHeader`);function o(){i&&i.classList.remove(`active`),a&&a.classList.remove(`menu-open`),r&&(r.setAttribute(`aria-expanded`,`false`),r.innerHTML=`<i class="fas fa-bars"></i>`),document.body.style.overflow=``}window.closeMobileNav=o,r&&i&&(r.addEventListener(`click`,function(e){e.stopPropagation();let t=i.classList.toggle(`active`);a&&a.classList.toggle(`menu-open`,t),r.setAttribute(`aria-expanded`,t?`true`:`false`),r.innerHTML=t?`<i class="fas fa-times"></i>`:`<i class="fas fa-bars"></i>`,document.body.style.overflow=t?`hidden`:``}),i.querySelectorAll(`a`).forEach(function(e){e.addEventListener(`click`,o)}),document.addEventListener(`keydown`,function(e){e.key===`Escape`&&i.classList.contains(`active`)&&o()}));let s=document.querySelectorAll(`.faq-item`);s.forEach(function(e){let t=e.querySelector(`.faq-header`)||e.querySelector(`.faq-header-btn`)||e.querySelector(`.faq-question`);t&&t.addEventListener(`click`,function(){let t=e.classList.contains(`active`);s.forEach(function(e){e.classList.remove(`active`)}),t||e.classList.add(`active`)})});let c=document.getElementById(`bookingForm`);c&&c.addEventListener(`submit`,function(e){e.preventDefault();let t=document.getElementById(`bookingName`)||document.getElementById(`name`),n=document.getElementById(`bookingPhone`)||document.getElementById(`phone`),r=document.getElementById(`bookingAddress`)||document.getElementById(`address`),i=document.getElementById(`bookingService`)||document.getElementById(`service`),a=document.getElementById(`bookingDate`),o=document.getElementById(`bookingConsent`),s=t?t.value.trim():``,l=n?n.value.trim():``,u=r?r.value.trim():``,d=i?i.value:``,f=a?a.value:``;if(!s){alert(`Please enter your full name.`),t&&t.focus();return}if(!l||!/^[6-9]\d{9}$/.test(l)){alert(`Please enter a valid 10-digit Indian phone number.`),n&&n.focus();return}if(!u){alert(`Please enter your hotel, hostel or doorstep pickup address in Jodhpur.`),r&&r.focus();return}if(!d){alert(`Please select a service.`),i&&i.focus();return}if(o&&!o.checked){alert(`Please agree to the Privacy Policy and Service Terms to continue.`),o.focus();return}let p=`Hi Gen-Z Laundry Team! 👕✨\n\nI want to book a laundry pickup in Jodhpur:\n\n👤 Name: ${s}\n📞 Phone: ${l}\n📍 Address: ${u}\n🧺 Service: ${{"wash-fold":`Wash & Fold`,"wash-iron":`Wash & Iron`,"dry-cleaning":`Dry Cleaning`,express:`Express 6-Hour Service`,"shoe-cleaning":`Shoe Cleaning`,"sofa-cleaning":`Sofa Cleaning`,"steam-iron":`Steam Ironing`}[d]||d}`;f&&(p+=`\n📅 Preferred Date/Time: ${f}`),p+=`

Please confirm my pickup. Thank you!`;let m=`https://wa.me/918233853727?text=${encodeURIComponent(p)}`,h=c.querySelector(`button[type="submit"]`);if(h){let e=h.innerHTML;h.innerHTML=`<i class="fas fa-check-circle"></i> Opening WhatsApp...`,h.style.background=`#15803D`,setTimeout(function(){h.innerHTML=e,h.style.background=``,c.reset()},3e3)}window.open(m,`_blank`)});let l=document.querySelectorAll(`.svc-card-btn-wa[data-service]`),u={"Wash & Fold":`wash-fold`,"Wash & Steam Iron":`wash-iron`,"Delicate Dry Clean":`dry-cleaning`,"6-Hour Express":`express`,"Shoe Cleaning":`shoe-cleaning`,"Sofa Cleaning":`sofa-cleaning`};l.forEach(function(e){e.addEventListener(`click`,function(t){let n=e.getAttribute(`data-service`),r=u[n]||``,i=document.getElementById(`bookingService`);i&&r&&(i.value=r)})});let d=document.getElementById(`habCheckBtn`);d&&d.addEventListener(`click`,function(){let e=(document.getElementById(`habLocation`)||{}).value||``,t=(document.getElementById(`habService`)||{}).value||``,n=document.getElementById(`bookingAddress`),r=document.getElementById(`bookingService`);e&&n&&!n.value&&(n.value=e),t&&r&&(r.value=t.includes(`Fold`)?`wash-fold`:t.includes(`Dry Clean`)?`dry-cleaning`:t.includes(`Press`)||t.includes(`Iron`)?`wash-iron`:`wash-fold`)});let f=document.getElementById(`reviewsContainer`);f&&fetch(`data/reviews.json`).then(function(e){return e.json()}).then(function(e){e&&e.reviews&&e.reviews.length>0&&(f.innerHTML=e.reviews.map(function(e){return`
                <div class="review-card">
                  <div class="review-stars">★★★★★</div>
                  <p class="review-text">"${e.text}"</p>
                  <div class="review-author">
                    <div class="review-avatar" style="background:${e.avatarColor||`#2563EB`}">
                      ${e.avatarText||e.author.substring(0,2).toUpperCase()}
                    </div>
                    <div class="review-meta">
                      <strong>${e.author}</strong>
                      <span>${e.source} · ✓ Verified Customer</span>
                    </div>
                  </div>
                </div>
              `}).join(``))}).catch(function(e){console.log(`Using static review fallback:`,e)});let p=document.getElementById(`processVideoTrack`),m=document.getElementById(`processPrevBtn`),h=document.getElementById(`processNextBtn`),g=document.querySelectorAll(`.video-step-card`),_=document.querySelectorAll(`.step-nav-pill`),v=document.getElementById(`videoLightboxModal`),y=document.getElementById(`lightboxBackdrop`),b=document.getElementById(`lightboxCloseBtn`),x=document.getElementById(`lightboxVideoPlayer`),S=document.getElementById(`lightboxStepBadge`),C=document.getElementById(`lightboxTitle`),w=document.getElementById(`lightboxDesc`),T=document.getElementById(`modalPrevStepBtn`),E=document.getElementById(`modalNextStepBtn`),D=document.getElementById(`heroVideoActionBtn`)||document.getElementById(`heroVideoTeaserBtn`),O=1,k=g.length||10;function A(e){let t=document.querySelector(`.video-step-card[data-step="${e}"]`);return t?{step:e,video:t.getAttribute(`data-video`),title:t.getAttribute(`data-title`),desc:t.getAttribute(`data-desc`)}:null}function j(e){let t=parseInt(e,10)||1,n=A(t);if(n&&v&&x){O=t,S&&(S.textContent=`STEP ${String(t).padStart(2,`0`)} OF ${String(k).padStart(2,`0`)}`),C&&(C.textContent=n.title),w&&(w.textContent=n.desc);try{x.pause(),x.innerHTML=`
          <source src="${n.video}" type="video/mp4">
          <source src="public/${n.video}" type="video/mp4">
        `,x.load(),x.currentTime=0,x.muted=!0,x.volume=0}catch(e){console.warn(`Modal video source load:`,e)}v.classList.add(`active`),v.setAttribute(`aria-hidden`,`false`),document.body.style.overflow=`hidden`;try{let e=x.play();e!==void 0&&e.catch(function(){x.muted=!0,x.play().catch(function(){})})}catch{}}}function M(){if(v){if(v.classList.remove(`active`),v.setAttribute(`aria-hidden`,`true`),x)try{x.pause(),x.muted=!0}catch{}document.body.style.overflow=``}}if(window.openProcessLightbox=j,window.closeProcessLightbox=M,window.scrollToProcessStep=function(e){let t=String(e),n=document.querySelector(`.video-step-card[data-step="${t}"]`);if(n&&p){_.forEach(function(e){let n=e.getAttribute(`data-step`)===t;e.classList.toggle(`active`,n),e.setAttribute(`aria-selected`,n?`true`:`false`)});let e=n.offsetLeft-p.offsetLeft-10;p.scrollTo({left:e,behavior:`smooth`})}},b&&b.addEventListener(`click`,M),y&&y.addEventListener(`click`,M),document.addEventListener(`keydown`,function(e){e.key===`Escape`&&v&&v.classList.contains(`active`)&&M()}),T&&T.addEventListener(`click`,function(){j(O>1?O-1:k)}),E&&E.addEventListener(`click`,function(){j(O<k?O+1:1)}),g.forEach(function(e){let t=parseInt(e.getAttribute(`data-step`),10);e.addEventListener(`click`,function(){j(t)});let n=e.querySelector(`.btn-card-expand`);n&&n.addEventListener(`click`,function(e){e.stopPropagation(),j(t)});let r=e.querySelector(`.video-play-overlay`);r&&r.addEventListener(`click`,function(e){e.stopPropagation(),j(t)})}),D&&D.addEventListener(`click`,function(e){let t=document.getElementById(`process`);t&&(e.preventDefault(),t.scrollIntoView({behavior:`smooth`}),setTimeout(function(){j(1)},600))}),_.forEach(function(e){e.addEventListener(`click`,function(t){t.preventDefault();let n=e.getAttribute(`data-step`);window.scrollToProcessStep(n)})}),m&&p&&m.addEventListener(`click`,function(e){e.preventDefault(),p.scrollBy({left:-320,behavior:`smooth`})}),h&&p&&h.addEventListener(`click`,function(e){e.preventDefault(),p.scrollBy({left:320,behavior:`smooth`})}),p&&`IntersectionObserver`in window){let e=new IntersectionObserver(function(e){e.forEach(function(e){let t=e.target.querySelector(`video`);if(e.isIntersecting){if(t&&t.paused){let e=t.play();e!==void 0&&e.catch(function(){})}let n=e.target.getAttribute(`data-step`),r=document.getElementById(`processStepNav`);_.forEach(function(e){e.getAttribute(`data-step`)===n?(e.classList.add(`active`),e.setAttribute(`aria-selected`,`true`),r&&r.scrollTo({left:e.offsetLeft-r.offsetLeft-16,behavior:`smooth`})):(e.classList.remove(`active`),e.setAttribute(`aria-selected`,`false`))})}else t&&!t.paused&&t.pause()})},{root:p,threshold:.6});g.forEach(function(t){e.observe(t)})}let N=document.getElementById(`calculator-root`);if(N){let e={categories:[{id:`tops-basics`,name:`Tops & Basics`,icon:`👕`,items:[{id:`tshirt`,name:`T-Shirt (Wash & Iron)`,price:50},{id:`vest`,name:`Vest / Banyan`,price:40},{id:`formal_shirt`,name:`Formal Shirt (Wash & Iron)`,price:50},{id:`casual_shirt`,name:`Casual Shirt (Wash & Iron)`,price:50},{id:`white_shirt`,name:`White Shirt (Wash & Iron)`,price:60},{id:`kurti`,name:`Kurti (Wash & Iron)`,price:60},{id:`womens_top`,name:`Women's Casual Top`,price:50},{id:`undergarment`,name:`Undergarment (Wash & Fold)`,price:30}]},{id:`bottoms`,name:`Bottoms & Pants`,icon:`👖`,items:[{id:`jeans`,name:`Jeans (Wash & Iron)`,price:50},{id:`trousers`,name:`Trousers (Wash & Iron)`,price:50},{id:`chinos`,name:`Chinos (Wash & Iron)`,price:50},{id:`track_pants`,name:`Track Pants (Wash & Iron)`,price:60},{id:`joggers`,name:`Joggers (Wash & Iron)`,price:50},{id:`shorts`,name:`Shorts (Wash & Iron)`,price:40},{id:`pyjama`,name:`Pyjama (Wash & Iron)`,price:40},{id:`leggings`,name:`Leggings (Wash & Iron)`,price:50}]},{id:`winter`,name:`Winter Wear`,icon:`❄️`,items:[{id:`woolen_sweater`,name:`Woolen Sweater (Dry Clean)`,price:200},{id:`pullover`,name:`Pullover (Dry Clean)`,price:180},{id:`hoodie`,name:`Hoodie (Dry Clean)`,price:150},{id:`sweatshirt`,name:`Sweatshirt (Dry Clean)`,price:100},{id:`wool_shawl`,name:`Pure Wool Shawl (Dry Clean)`,price:220},{id:`wool_stole`,name:`Pure Wool Stole (Dry Clean)`,price:80},{id:`heavy_jacket`,name:`Heavy Winter Jacket (Dry Clean)`,price:380},{id:`parka`,name:`Parka (Dry Clean)`,price:420}]},{id:`suits`,name:`Suits & Blazers`,icon:`👔`,items:[{id:`suit_2pc`,name:`2-Piece Suit (Dry Clean)`,price:400},{id:`suit_3pc`,name:`3-Piece Suit (Dry Clean)`,price:500},{id:`blazer`,name:`Blazer (Dry Clean)`,price:250},{id:`nehru_jacket`,name:`Nehru Jacket (Dry Clean)`,price:150}]},{id:`ethnic`,name:`Ethnic & Wedding`,icon:`👘`,items:[{id:`kurta_pajama`,name:`Kurta Pajama (Cotton Dry Clean)`,price:200},{id:`salwar_kurti_2pc`,name:`Salwar Kurti 2pc (Dry Clean)`,price:150},{id:`silk_saree`,name:`Silk Saree (Dry Clean)`,price:300},{id:`chiffon_saree`,name:`Chiffon Saree (Dry Clean)`,price:250},{id:`banarasi_saree`,name:`Banarasi Saree (Dry Clean)`,price:280},{id:`bridal_lehenga`,name:`Bridal Heavy Lehenga (Dry Clean)`,price:500},{id:`royal_sherwani`,name:`Royal Groom Sherwani (Dry Clean)`,price:550},{id:`royal_achkan`,name:`Royal Groom Achkan (Dry Clean)`,price:600},{id:`dupatta`,name:`Dupatta (Wash & Iron)`,price:50},{id:`stole`,name:`Stole (Dry Clean)`,price:60}]},{id:`bedding`,name:`Bedding & Linens`,icon:`🛏️`,items:[{id:`single_bedsheet`,name:`Single Bedsheet (Wash & Iron)`,price:50},{id:`double_bedsheet`,name:`Double Bedsheet (Wash & Iron)`,price:80},{id:`king_bedsheet`,name:`King Size Bedsheet (Wash & Iron)`,price:100},{id:`blanket_single`,name:`Single Bed Blanket (Dry Clean)`,price:200},{id:`blanket_double`,name:`Double Bed Blanket (Dry Clean)`,price:300},{id:`heavy_razai`,name:`Double Bed Heavy Razai (Dry Clean)`,price:400},{id:`curtain`,name:`Curtains per panel (Wash & Iron)`,price:80},{id:`pillow_cover`,name:`Pillow Cover (Wash & Fold)`,price:20},{id:`sofa_cover`,name:`Sofa Cover (Wash & Fold)`,price:80}]},{id:`specialized`,name:`Specialized Care`,icon:`✨`,items:[{id:`shoes_spa`,name:`Shoes Deep Spa (Per Pair)`,price:250},{id:`sofa_seat`,name:`Sofa Home Service (Per Seat)`,price:250},{id:`carpet_clean`,name:`Carpet Deep Clean`,price:600}]}]},t={};e.categories.forEach(function(e){e.items.forEach(function(e){t[e.id]=e.price})}),N.innerHTML=`
        <div class="order-calc-card">
          <div class="calc-header">
            <span class="calc-badge"><i class="fas fa-calculator"></i> INSTANT ORDER ESTIMATOR</span>
            <h2 class="calc-title">Interactive Order Price Calculator</h2>
            <p class="calc-sub">Transparent pricing with no hidden charges &mdash; calculate your order cost instantly</p>
          </div>

          <div class="calc-student-note">
            <i class="fas fa-user-graduate"></i>
            <span>Prices shown are student friendly &amp; regular rates. Professional luxury care pricing may vary.</span>
          </div>
        
        <div class="calc-express-notice">
          <div class="express-notice-left">
            <i class="fas fa-bolt express-notice-icon"></i>
            <div>
              <span class="express-notice-title">⚡ Express 4-Hour Delivery Available</span>
              <span class="express-notice-desc">Need it fast? Express delivery available across all Jodhpur locations.</span>
            </div>
          </div>
          <a href="https://wa.me/918233853727?text=Hi%20Gen-Z%20Laundry!%20I%20want%20to%20know%20about%20Express%204-Hour%20service%20pricing." target="_blank" rel="noopener noreferrer" class="express-notice-btn">
            <i class="fab fa-whatsapp"></i> Ask Price
          </a>
        </div>

        <div class="calc-toolbar">
          <div class="calc-search-wrap">
            <i class="fas fa-search"></i>
            <input type="text" class="calc-search" id="calcSearchInput" placeholder="Search garment (e.g. Jeans, Shirt, Hoodie)..." aria-label="Search items">
          </div>
          <div class="calc-actions">
            <button type="button" class="calc-btn-aux" id="calcResetBtn" title="Reset all counts">
              <i class="fas fa-undo-alt"></i> Reset
            </button>
            <span class="calc-item-count" id="calcItemCountBadge" title="Total pieces">0 pieces</span>
          </div>
        </div>

        <div class="calc-category-tabs" role="tablist">
          ${e.categories.map(function(e,t){return`
              <button type="button" class="calc-tab ${t===0?`active`:``}" data-cat="${e.id}">
                <span>${e.icon}</span> <span>${e.name}</span>
              </button>
            `}).join(``)}
        </div>

        <div class="calc-panels">
          ${e.categories.map(function(e,t){return`
              <div class="calc-panel ${t===0?`active`:``}" id="panel-${e.id}">
                <div class="calc-grid">
                  ${e.items.map(function(e){return`
                      <div class="calc-item" data-item-id="${e.id}" data-item-name="${e.name.toLowerCase()}">
                        <div>
                          <label for="qty-${e.id}">${e.name}</label>
                          <span class="calc-item-price">₹${e.price}/pc</span>
                        </div>
                        <div class="quantity-control">
                          <button type="button" class="qty-btn" data-act="dec" data-id="${e.id}">−</button>
                          <input type="text" id="qty-${e.id}" class="qty-input" value="0" readonly>
                          <button type="button" class="qty-btn" data-act="inc" data-id="${e.id}">+</button>
                        </div>
                      </div>
                    `}).join(``)}
                </div>
              </div>
            `}).join(``)}
        </div>

        <div class="calc-summary-bar">
          <div class="calc-total-box">
            <span class="calc-total-label">Estimated Total:</span>
            <span class="calc-total-val" id="calcTotalVal">₹0</span>
          </div>
          <div class="calc-summary-actions">
            <button type="button" class="calc-copy-btn" id="calcCopyBtn">
              <i class="fas fa-copy"></i> Copy Estimate
            </button>
            <a href="https://wa.me/918233853727?text=Hi%20Gen-Z%20Laundry!%20I%20want%20to%20book%20a%20pickup." target="_blank" rel="noopener noreferrer" class="calc-whatsapp-btn" id="calcWhatsAppBtn">
              <i class="fab fa-whatsapp"></i> Book via WhatsApp
            </a>
          </div>
        </div>
      </div>
    `;function n(){let n=0,r=0,i=[];Object.keys(t).forEach(function(a){let o=document.getElementById(`qty-`+a),s=o&&parseInt(o.value,10)||0;if(s>0){r+=s;let o=s*t[a];n+=o;let c=a;e.categories.forEach(function(e){e.items.forEach(function(e){e.id===a&&(c=e.name)})}),i.push(`${c} x ${s} (₹${o})`)}});let a=document.getElementById(`calcTotalVal`);a&&(a.textContent=`₹`+n);let o=document.getElementById(`calcItemCountBadge`);o&&(o.textContent=r+` `+(r===1?`piece`:`pieces`));let s=document.getElementById(`calcWhatsAppBtn`);if(s){if(i.length>0){let e=`Hi Gen-Z Laundry! 🧺

I calculated my order on your website:
`+i.map(function(e){return`• `+e}).join(`
`)+`\n\nEstimated Total: ₹${n}\n\nPlease schedule my doorstep pickup!`;s.href=`https://wa.me/918233853727?text=${encodeURIComponent(e)}`}else s.href=`https://wa.me/918233853727?text=Hi%20Gen-Z%20Laundry!%20I%20want%20to%20book%20a%20pickup.`}}N.addEventListener(`click`,function(e){let t=e.target.closest(`.qty-btn`);if(!t)return;let r=t.getAttribute(`data-id`),i=t.getAttribute(`data-act`),a=document.getElementById(`qty-`+r);if(!a)return;let o=parseInt(a.value,10)||0;i===`inc`&&o++,i===`dec`&&o>0&&o--,a.value=o,n()});let r=N.querySelectorAll(`.calc-tab`);r.forEach(function(e){e.addEventListener(`click`,function(){r.forEach(function(e){e.classList.remove(`active`)}),e.classList.add(`active`);let t=e.getAttribute(`data-cat`);N.querySelectorAll(`.calc-panel`).forEach(function(e){e.classList.remove(`active`),e.id===`panel-`+t&&e.classList.add(`active`)})})});let i=document.getElementById(`calcSearchInput`);i&&i.addEventListener(`input`,function(e){let t=e.target.value.toLowerCase().trim();N.querySelectorAll(`.calc-item`).forEach(function(e){let n=e.getAttribute(`data-item-name`)||``;e.style.display=n.indexOf(t)!==-1||t===``?`flex`:`none`})});let a=document.getElementById(`calcResetBtn`);a&&a.addEventListener(`click`,function(){Object.keys(t).forEach(function(e){let t=document.getElementById(`qty-`+e);t&&(t.value=`0`)}),i&&(i.value=``,N.querySelectorAll(`.calc-item`).forEach(function(e){e.style.display=`flex`})),n()});let o=document.getElementById(`calcCopyBtn`);o&&o.addEventListener(`click`,function(){let n=0,r=[`🧺 Gen-Z Laundry — Price Estimate:`];Object.keys(t).forEach(function(i){let a=document.getElementById(`qty-`+i),o=a&&parseInt(a.value,10)||0;if(o>0){let a=o*t[i];n+=a;let s=i;e.categories.forEach(function(e){e.items.forEach(function(e){e.id===i&&(s=e.name)})}),r.push(`• ${s} x ${o} = ₹${a}`)}}),r.push(`Total: ₹${n}`),r.push(`Book at: https://genzlaundry.com/ or call +91 82338 53727`),navigator.clipboard.writeText(r.join(`
`)).then(function(){let e=o.innerHTML;o.innerHTML=`<i class="fas fa-check"></i> Copied!`,setTimeout(function(){o.innerHTML=e},2e3)}).catch(function(){})})}console.log(`🏰 Gen-Z Laundry Blue City Theme & 10-Step Video Showcase initialized.`)}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,e):e()})();