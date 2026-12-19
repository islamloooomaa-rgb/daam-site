var e={awaiting:1,revision:2,resub:3,received:4,review:5,ready:6};function t(e,t){let n=t&&t.status||`awaiting`;return n===`revision`&&e.versions.length>(t&&t.ver||1)&&(n=`resub`),n}function n(e,t,n){return[...e].filter(e=>!e.deleted&&(!t||e.year===t)&&(!n||+e.sem==+n))}function r(r,i,a,o,s,c){let l=null,u=null,ee=(n,r)=>!n||e[t(r,c(r.id))]>e[t(n,c(n.id))];for(let e of n(s,a,o))e.subject===i&&(e.studentId==null?+r.section&&+e.grade==+r.grade&&+e.section==+r.section&&ee(u,e)&&(u=e):String(e.studentId)===String(r.id)&&ee(l,e)&&(l=e));return l||u}function i(e,n,i,a,o,s){let c=[...o],l={subs:a,required:a.length,uploaded:0,awaiting:0,received:0,review:0,revision:0,ready:0,remaining:0,pct:0,items:[]};for(let o of a){let a=r(e,o,n,i,c,s),u=a?t(a,s(a.id)):null;l.items.push({subject:o,exam:a,status:u}),a&&u&&(l.uploaded++,l[u===`resub`?`revision`:u]++)}return l.remaining=l.required-l.uploaded,l.pct=l.required?Math.round(l.ready/l.required*100):0,l}function a(e,t,n){return[...t].filter(t=>t.active!==!1&&(e.studentId==null?+t.grade==+e.grade&&!!+t.section&&+t.section==+e.section:String(e.studentId)===String(t.id))&&n(t.id,e.year,e.sem).includes(e.subject))}var o={"2026-2027":{s2:`2027-01-04`,s3:`2027-04-12`}};function s(e,t){let n=o[e];return n?t>=n.s3?3:t>=n.s2?2:1:0}var c=(e=Date.now())=>new Date(e+144e5).toISOString().slice(0,10);function l(){return typeof window<`u`&&`Notification`in window}async function u(){if(typeof navigator>`u`||!(`serviceWorker`in navigator))return null;try{return await navigator.serviceWorker.register(`/sw.js`)}catch{return null}}async function ee(){return l()?(await u(),Notification.requestPermission()):`unsupported`}async function te(e,t,n){if(typeof navigator<`u`&&`vibrate`in navigator&&navigator.vibrate?.([200,100,200]),!l()||Notification.permission!==`granted`)return;let r={body:t,icon:`/icon.svg`,badge:`/icon.svg`,lang:`ar`,dir:`rtl`,tag:`daam-${Date.now()}`,data:{url:n},vibrate:[200,100,200]},i=await u();i?await i.showNotification(e,r):new Notification(e,r)}var d=`https://cdnjs.cloudflare.com/ajax/libs/`,ne=d+`pdf.js/3.11.174/pdf.worker.min.js`,f={xlsx:{src:d+`xlsx/0.18.5/xlsx.full.min.js`,ready:()=>window.XLSX},pdfjs:{src:d+`pdf.js/3.11.174/pdf.min.js`,ready:()=>window.pdfjsLib},mammoth:{src:d+`mammoth/1.6.0/mammoth.browser.min.js`,ready:()=>window.mammoth},html2canvas:{src:d+`html2canvas/1.4.1/html2canvas.min.js`,ready:()=>window.html2canvas},jspdf:{src:d+`jspdf/2.5.1/jspdf.umd.min.js`,ready:()=>window.jspdf}},p={};function m(e){let t=f[e];return!t||typeof document>`u`?Promise.resolve(!1):t.ready()?Promise.resolve(!0):(p[e]||(p[e]=new Promise(n=>{let r=document.createElement(`script`);r.src=t.src,r.async=!0,r.crossOrigin=`anonymous`;let i=i=>{clearTimeout(a),i||(delete p[e],r.remove()),n(i&&!!t.ready())},a=setTimeout(()=>i(!1),3e4);r.onload=()=>i(!0),r.onerror=()=>i(!1),document.head.appendChild(r)})),p[e])}async function re(...e){return(await Promise.all(e.map(m))).every(Boolean)}function ie(){let e=()=>Object.keys(f).reduce((e,t)=>e.then(()=>m(t)),Promise.resolve());typeof window<`u`&&(window.requestIdleCallback?window.requestIdleCallback(e,{timeout:8e3}):setTimeout(e,3e3))}var h=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(h||{}),ae=[0,1],oe=[1,0],g=[2,3],_=[3,2],v={L:ae,M:oe,Q:g,H:_},y=/^\d*$/,b=/^[A-Z0-9 $%*+./:-]*$/,se=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,ce=1,le=40,x=3,ue=3,de=40,fe=10,pe=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],S=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],C=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<ce||e>le)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,h.Timing),this.setFunctionModule(e,6,e%2==0,h.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,he(r,e));this.setFunctionModule(8,7,he(r,6)),this.setFunctionModule(8,8,he(r,7)),this.setFunctionModule(7,8,he(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,he(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,he(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,he(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=he(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,h.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,h.Alignment)}setFunctionModule(e,t,n,r=h.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==Te(t,n))throw RangeError(`Invalid argument`);let r=S[n[0]][t],i=pe[n[0]][t],a=Math.floor(we(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=Ee(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=De(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(we(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=he(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?(r++,r===5?e+=x:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*de),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*de}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?(r++,r===5?e+=x:r>5&&e++):(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*de),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*de}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=ue)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*fe,e}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function me(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function he(e,t){return!!(e>>>t&1)}var w=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},ge=[1,10,12,14],_e=[2,9,11,13],ve=[4,8,16,16];function ye(e,t){return e[Math.floor((t+7)/17)+1]}function T(e){let t=[];for(let n of e)me(n,8,t);return new w(ve,e.length,t)}function E(e){if(!Se(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);me(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new w(ge,e.length,t)}function be(e){if(!D(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=se.indexOf(e.charAt(n))*45;r+=se.indexOf(e.charAt(n+1)),me(r,11,t)}return n<e.length&&me(se.indexOf(e.charAt(n)),6,t),new w(_e,e.length,t)}function xe(e){return e===``?[]:Se(e)?[E(e)]:D(e)?[be(e)]:[T(O(e))]}function Se(e){return y.test(e)}function D(e){return b.test(e)}function Ce(e,t){let n=0;for(let r of e){let e=ye(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function O(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function we(e){if(e<ce||e>le)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function Te(e,t){return Math.floor(we(e)/8)-pe[t[0]][e]*S[t[0]][e]}function Ee(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=Oe(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=Oe(n,2)}return t}function De(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=Oe(t,e))}return n}function Oe(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function ke(e,t,n=1,r=40,i=-1,a=!0){if(!(ce<=n&&n<=r&&r<=le)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=Te(o,t)*8,i=Ce(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[oe,g,_])a&&s<=Te(o,e)*8&&(t=e);let c=[];for(let t of e){me(t.mode[0],4,c),me(t.numChars,ye(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=Te(o,t)*8;me(0,Math.min(4,l-c.length),c),me(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)me(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new C(o,t,u,i)}function Ae(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?xe(e):Array.isArray(e)?[T(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=ke(c,v[n],i,a,o,r),u=k({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function k(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=h.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}var je=!1;function A(e){if(je)return;je=!0;let o=(document.getElementById(`logoimg`)||{}).src||`/logo.png`,l=!1,u=!0,d=(e,t=document)=>t.querySelector(e),f={get(e,t){try{let n=localStorage.getItem(`daam.`+e);return n==null?t:JSON.parse(n)}catch{return t}},set(e,t){try{localStorage.setItem(`daam.`+e,JSON.stringify(t))}catch{}},del(e){try{localStorage.removeItem(`daam.`+e)}catch{}}},p=f.get(`lang`,`ar`),m=(e,t)=>p===`ar`?e:t,h=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),ae=()=>new Date().toISOString(),oe=()=>p===`ar`?`ar-AE-u-nu-latn`:`en-GB`,g=e=>{if(!e)return`—`;let t=new Date(e.length===10?e+`T00:00:00`:e);return isNaN(t)?`—`:t.toLocaleDateString(oe(),{day:`numeric`,month:`short`,year:`numeric`})},_=e=>{if(!e)return`—`;let t=new Date(e);return isNaN(t)?`—`:t.toLocaleString(oe(),{day:`numeric`,month:`short`,year:`numeric`,hour:`numeric`,minute:`2-digit`})},v=e=>e>1048576?(e/1048576).toFixed(1)+` MB`:Math.max(1,Math.round(e/1024))+` KB`,y={ar:[`اللغة العربية`,`Arabic`],math:[`الرياضيات`,`Mathematics`],isl:[`التربية الإسلامية`,`Islamic Education`],soc:[`الدراسات الاجتماعية`,`Social Studies`],sci:[`العلوم`,`Science`],en:[`اللغة الإنجليزية`,`English`],bio:[`الأحياء`,`Biology`],chem:[`الكيمياء`,`Chemistry`],phys:[`الفيزياء`,`Physics`]},b=Object.keys(y),se=[`الأول`,`الثاني`,`الثالث`,`الرابع`,`الخامس`,`السادس`,`السابع`,`الثامن`,`التاسع`,`العاشر`,`الحادي عشر`,`الثاني عشر`],ce=[`الأولى`,`الثانية`,`الثالثة`,`الرابعة`,`الخامسة`,`السادسة`,`السابعة`,`الثامنة`],le=[`2024-2025`,`2025-2026`,`2026-2027`,`2027-2028`,`2028-2029`],x=e=>y[e]?m(y[e][0],y[e][1]):e||`—`,ue={العلوم:`sci`,"اللغة العربية":`ar`,الرياضيات:`math`,mathematics:`math`,"اللغة الإنجليزية":`en`,الفيزياء:`phys`,physics:`phys`,biology:`bio`,الأحياء:`bio`,chemistry:`chem`,الكيمياء:`chem`,"التربية الإسلامية":`isl`,"الدراسات الاجتماعية":`soc`,"التربية البدنية والصحية":[`التربية البدنية والصحية`,`Physical & Health Education`],المسرح:[`المسرح`,`Theatre`],"الفنون البصرية":[`الفنون البصرية`,`Visual Arts`],"العلوم الصحية":[`العلوم الصحية`,`Health Sciences`],ccdi:[`الحوسبة والتصميم الإبداعي والابتكار`,`Computing, Creative Design & Innovation`],"علوم 9 و10 + الكيمياء":[`العلوم والكيمياء`,`Science & Chemistry`],"مرشد أكاديمي":[`مرشد أكاديمي`,`Academic Advisor`],"اختصاصي مركز مصادر":[`اختصاصي مركز مصادر`,`Resource Centre Specialist`],"مجال 1":[`مجال 1`,`Domain 1`],"مجال 2":[`مجال 2`,`Domain 2`]},de=e=>{let t=String(e||``).trim().replace(/\s+/g,` `),n=ue[t.toLowerCase()];return t?n?typeof n==`string`?x(n):m(n[0],n[1]):t:``},fe=e=>String(e||``).toLowerCase().replace(/[\u064B-\u0652\u0640]/g,``).replace(/[أإآا]/g,`ا`).replace(/ة/g,`ه`).replace(/ى/g,`ي`).replace(/\s+/g,` `).trim(),pe=e=>m(`الصف `+(se[e-1]||e),`Grade `+e),S=(e,t)=>pe(+e)+` / `+(+t?m(`شعبة `+t,`Section `+t):m(`الشعبة غير محددة`,`section not set`)),C=e=>m(`الفصل الدراسي `+se[e-1],[`First`,`Second`,`Third`][e-1]+` Semester`),me=e=>m(`الحصة `+ce[e-1],`Period `+e),he={f1:[`الاختبار التكويني الأول`,`First Formative Assessment`],f2:[`الاختبار التكويني الثاني`,`Second Formative Assessment`],other:[`اختبار آخر`,`Other Exam`],final:[`اختبار نهاية الفصل`,`End-of-Semester Exam`]},w=e=>m(he[e][0],he[e][1]),ge={awaiting:[`بانتظار الاستلام`,`Awaiting Receipt`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],review:[`قيد المراجعة`,`Under Review`,`violet`],revision:[`طلب التعديل`,`Revision Required`,`red`],resub:[`أُعيد الرفع بعد التعديل`,`Re-uploaded after revision`,`orange`],ready:[`جاهز للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs Submission`,`green`]},_e={new:[`جديدة`,`New`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],done:[`تم التنفيذ`,`Completed`,`green`]},ve={exam:[`اختبار`,`Exam`,`blue`],behavioral:[`دعم سلوكي`,`Behavioural support`,`red`],academic:[`دعم أكاديمي`,`Academic support`,`green`],help:[`طلب مساعدة`,`Help request`,`amber`]},ye={new:[`جديد`,`New`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],in_progress:[`جاري التدخل`,`In progress`,`violet`],completed:[`مكتمل`,`Completed`,`green`]},T=(e,t)=>e[t]?m(e[t][0],e[t][1]):t,E=(e,t)=>`<span class="bd c-${e[t]?e[t][2]:`gray`}">${h(T(e,t))}</span>`,be=[[`راضٍ جدًا`,`Very satisfied`],[`راضٍ`,`Satisfied`],[`محايد`,`Neutral`],[`غير راضٍ`,`Dissatisfied`],[`غير راضٍ إطلاقًا`,`Very dissatisfied`]],xe=[[`ما مدى رضاك عن الخدمات التعليمية المقدمة لابنك؟`,`How satisfied are you with the educational services provided to your child?`],[`ما مدى رضاك عن مستوى التواصل بينك وبين معلم التربية الخاصة؟`,`How satisfied are you with communication between you and the special education teacher?`],[`هل تلاحظ تحسنًا في مستوى ابنك الأكاديمي؟`,`Do you notice improvement in your child’s academic level?`],[`ما مدى مناسبة الأنشطة والمواد التعليمية لاحتياجات ابنك؟`,`How well do the activities and learning materials suit your child’s needs?`],[`هل تحصل على الدعم والإرشادات اللازمة لمتابعة ابنك في المنزل؟`,`Do you receive the support and guidance you need to follow up with your child at home?`],[`ما مدى رضاك عن سرعة الاستجابة لاستفساراتك وطلباتك؟`,`How satisfied are you with how quickly your questions and requests are answered?`],[`ما مدى رضاك بشكل عام عن خدمات قسم التربية الخاصة؟`,`Overall, how satisfied are you with the Special Education Department’s services?`]],Se={home:`M3 11l9-8 9 8M5 10v10h14V10`,cal:`M4 6h16v14H4zM4 10h16M8 3v4M16 3v4`,up:`M12 16V4M7 9l5-5 5 5M4 20h16`,list:`M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01`,book:`M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11`,bell:`M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 20a2 2 0 004 0`,inbox:`M4 13l3-8h10l3 8v6H4zM4 13h5l1 2h4l1-2h5`,check:`M4 12l5 5L20 6`,users:`M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 11a3 3 0 100-6M22 20a5 5 0 00-4-5`,chart:`M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3`,arch:`M3 5h18v4H3zM5 9v10h14V9M10 13h4`,heart:`M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z`,form:`M9 4h6v3H9zM7 5H5v15h14V5h-2M9 12l2 2 4-4`,gear:`M12 9a3 3 0 100 6 3 3 0 000-6zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4`,award:`M12 14a5 5 0 100-10 5 5 0 000 10zM9 13l-1 8 4-2 4 2-1-8`,dl:`M12 4v12M7 11l5 5 5-5M4 20h16`,eye:`M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z`,trash:`M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13`,edit:`M4 20h4L19 9l-4-4L4 16zM13 7l4 4`,plus:`M12 5v14M5 12h14`,menu:`M4 6h16M4 12h16M4 18h16`,x:`M6 6l12 12M18 6L6 18`,out:`M10 4H5v16h5M15 8l4 4-4 4M9 12h10`,snd:`M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 010 6`,mute:`M4 10v4h4l5 4V6L8 10zM16 9l5 6M21 9l-5 6`,clock:`M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2`,file:`M6 3h8l4 4v14H6zM14 3v4h4`,copy:`M8 8h11v12H8zM5 16V4h11`,print:`M7 8V4h10v4M5 8h14v8h-2M7 14h10v6H7zM7 16H5V8`,hand:`M12 21a8 8 0 100-16M12 5v7M9 9l3 3 3-3`},D=e=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${Se[e]||Se.file}"/></svg>`,Ce=Object.keys({templates:`adm/v1/templates`,students:`adm/v1/students`,teachers:`adm/v1/teachers`,reqs:`adm/v1/reqs`,xrev:`adm/v1/xrev`,sstat:`adm/v1/sstat`,rstat:`adm/v1/rstat`,mrev:`adm/v1/mrev`,acts:`adm/v1/acts`,surveys:`adm/v1/surveys`,arev:`adm/v1/arev`,sopen:`adm/v1/sopen`,settings:`adm/v1/settings`,schedules:`schedules`,exams:`exams`,memos:`memos`,requests:`requests`,psub:`psub`,pans:`pans`,notifs:`notifs`,alog:`adm/v1/alog`,mreq:`adm/v1/mreq`,xtaken:`xtaken`,prompt:`adm/v1/prompt`,partners:`partners`,loans:`loans`,lbusy:`lbusy`,shelves:`adm/v1/shelves`,libhide:`adm/v1/libhide`,usage:`adm/v1/usage`,chunks:`chunks`}).filter(e=>e!==`chunks`),O={};Ce.forEach(e=>O[e]=new Map);let we={},Te=null,Ee=null,De=!0,Oe=!1,ke=!1,k=f.get(`session`,null),A={view:`home`,f:{},files:{},year:null,sem:null,tab:null,st:``,drop:!1,nav:!1},Me=f.get(`prefs`,{sound:!0,voice:!0}),Ne=()=>(O.settings.get(`main`)||{}).year||`2026-2027`,Pe=()=>+((O.settings.get(`main`)||{}).sem||1),j=()=>A.year||Ne(),M=()=>+(A.sem||Pe()),Fe=()=>[...O.students.values()].filter(e=>e.active!==!1),N=()=>[...O.students.values()].filter(e=>e.active!==!1&&(!He()||ze(e,Be()))).sort((e,t)=>e.grade-t.grade||String(e.name).localeCompare(t.name,`ar`)),Ie=()=>[...O.teachers.values()].sort((e,t)=>String(e.name).localeCompare(t.name,`ar`)),Le=e=>O.students.get(e),Re=[[`all`,`الوضع الكلي`,`Everyone`],[`islam`,`نصاب إسلام المغبون`,`Islam El-Maghboun’s students`],[`marwa`,`نصاب مروة أبو جاموس`,`Marwa Abu Jamous’s students`]],ze=(e,t)=>t===`islam`?+e.grade>=5&&e.gender===`m`:t!==`marwa`||+e.grade<=4||+e.grade>=5&&e.gender===`f`,Be=()=>{if(!A.nis){let e=$r.findIndex(e=>ei(e)===ei(k&&k.name));A.nis=e===0?`islam`:e===1?`marwa`:`all`}return A.nis},Ve=new Set([`home`,`memos`,`reqs`,`review`,`support`,`incoming`,`reports`,`platrep`]),He=()=>!!k&&k.role===`s`&&Ve.has(A.view||`home`)&&Be()!==`all`;function Ue(e){return!e||!He()||We(e,!1)}function We(e,t){let n=Be();if(n===`all`)return!0;let r=e.studentId==null?e.student:e.studentId;if(r!=null&&r!==``){let e=Le(String(r));return!!e&&ze(e,n)}return e.grade==null?t:Fe().some(t=>ze(t,n)&&+t.grade==+e.grade&&+t.section==+e.section)}let Ge=e=>m(e,e===`إسلام المغبون`?`Islam El-Maghboun`:e===`مروة أبو جاموس`?`Marwa Abu Jamous`:e),Ke=e=>k&&k.role===`t`&&e.sped?`<p class="xs mut">${m(`معلم التربية الخاصة: أ. `,`Special education teacher: `)}${h(Ge(e.sped))}</p>`:``,qe=()=>{if(!He())return``;let e=Re.find(([e])=>e===Be());return` — `+m(e[1],e[2])},Je=(e,t)=>Fe().filter(n=>+n.grade==+e&&+n.section==+t&&(!k||k.role!==`s`||ze(n,Be()))),Ye=(e,t)=>Je(e,t).map(e=>e.name).join(`، `),Xe=()=>`<div class="row"><label class="row sm"><span class="mut">${m(`عرض`,`Show`)}</span><select data-v="nis" style="width:auto">${Re.map(([e,t,n])=>on(e,m(t,n),Be())).join(``)}</select></label></div>`;function Ze(e){let t=Be();if(t===`all`)return!0;let n=e.p||{};if(n.student){let e=Le(String(n.student));return!e||ze(e,t)}return!n.grade||Fe().some(e=>ze(e,t)&&+e.grade==+n.grade&&+e.section==+n.section)}let P=e=>(Le(e)||{}).name||m(`طالب محذوف`,`Removed student`),Qe=e=>(e.studentId?P(e.studentId)+` — `:``)+S(e.grade,e.section),$e=()=>k&&k.role===`p`?l?N().filter(e=>e.parentCode&&e.parentCode===k.code):N():[];class et extends Error{}let tt={forbidden:[`لا تملك صلاحية تنفيذ هذا الإجراء.`,`You do not have permission for this action.`],invalid:[`البيانات المدخلة غير مكتملة أو غير صحيحة.`,`The data entered is incomplete or not valid.`],bad_password:[`رمز الحماية غير صحيح.`,`The security code is not correct.`],bad_tcode:[`الرمز الشخصي غير صحيح. اطلب رمزك من معلم التربية الخاصة.`,`The personal code is not correct. Ask the special education teacher for your code.`],too_many:[`محاولات دخول خاطئة كثيرة. انتظر 15 دقيقة ثم حاول مرة أخرى.`,`Too many wrong sign-in attempts. Wait 15 minutes and try again.`],bad_code:[`رمز الدخول غير صحيح. تواصل مع معلم التربية الخاصة.`,`The access code is not correct. Contact the special education teacher.`],name_required:[`اكتب اسمك ليظهر في سجل الإجراءات.`,`Type your name so it appears in the action log.`],title_required:[`اكتب عنوان الشراكة.`,`Type the partnership title.`],not_approved:[`لم يعتمد معلم التربية الخاصة هذه الشراكة بعد.`,`The special education teacher has not approved this partnership yet.`],loan_dates:[`تاريخ الاستلام من اليوم فصاعدًا، وتاريخ الإرجاع بعده.`,`The collection date must be today or later, and the return date after it.`],loan_too_long:[`أقصى مدة للاستعارة 3 أيام.`,`A loan can last at most 3 days.`],shelf_hidden:[`أحد الأرفف في طلبك حُذف من المكتبة. احذف أدواته من الطلب.`,`One of the shelves in your request was removed from the library. Remove its tools from the request.`],loan_state:[`لا يمكن تنفيذ هذا الإجراء على الطلب في حالته الحالية.`,`This cannot be done to the request in its current state.`],photos_required1:[`أضف صورة واحدة على الأقل.`,`Add at least one photo.`],photos_required3:[`مطلوب 3 صور لما نُفّذ مع الطالب.`,`3 photos of what was done with the student are required.`],already_done:[`هذه الشراكة نُفّذت بالفعل.`,`This partnership has already been carried out.`],exam_taken:[`رفع معلم آخر اختبار هذه المادة لهذا الطالب في هذا الفصل.`,`Another teacher already uploaded this subject’s exam for this student this semester.`],exam_dup:[`سبق أن رفعت اختبار هذه المادة لهذا الصف والشعبة في هذا الفصل. استخدم «إعادة رفع الاختبار» من سجل الاختبارات.`,`You already uploaded this subject’s exam for this class and semester. Use “Re-upload exam” in the exam log.`],exam_missing:[`هذا الاختبار غير موجود.`,`This exam no longer exists.`],not_revision:[`إعادة الرفع متاحة فقط بعد طلب التعديل.`,`Re-upload is only available after a revision request.`],comment_required:[`اكتب الملاحظات والتعديلات المطلوبة قبل الإرسال.`,`Write the required comments and changes before sending.`],file_type:[`نوع الملف غير مدعوم أو أن محتواه لا يطابق نوعه.`,`The file type is not supported, or its content does not match its type.`],file_large:[`حجم الملف أكبر من الحد المسموح (20 ميجابايت).`,`The file is larger than the 20 MB limit.`],file_empty:[`الملف فارغ.`,`The file is empty.`],file_missing:[`الملف غير متاح حاليًا.`,`The file is not available right now.`],file_incomplete:[`لم يكتمل رفع الملف. حاول مرة أخرى.`,`The upload did not finish. Try again.`],teacher_dup:[`هذا الاسم موجود في القائمة.`,`This name is already in the list.`],student_missing:[`الطالب غير موجود.`,`The student was not found.`],survey_done:[`سبق إرسال الاستبيان لهذا الفصل.`,`The survey was already sent for this semester.`],survey_closed:[`استبيان هذا الفصل غير متاح حاليًا.`,`This semester’s survey is not open.`],survey_incomplete:[`أجب عن جميع الأسئلة قبل الإرسال.`,`Answer every question before sending.`],already_approved:[`سبق اعتماد هذه المشاركة.`,`This submission was already approved.`],sped_not_configured:[`لم تُضبط كلمة مرور معلم التربية الخاصة على الخادم بعد (SPED_PASSWORD).`,`The special education password has not been set on the server yet (SPED_PASSWORD).`],photos_required:[`مطلوب صورتان لإرسال النشاط.`,`2 photos are required to send the activity.`],pdf_unavailable:[`تعذّر إنشاء ملف PDF على الخادم: لا يتوفر متصفح للطباعة.`,`The PDF could not be created on the server: no browser is available for printing.`],sped_pw_setup:[`اختر كلمة مرور من 6 أحرف على الأقل.`,`Choose a password of at least 6 characters.`],sped_pw_missing:[`لم تُحدَّد كلمة مرور معلمي التربية الخاصة بعد.`,`The special education password has not been set yet.`],quota_exceeded:[`امتلأت مساحة التخزين. احذف بعض البيانات أو الملفات القديمة.`,`Storage is full. Remove some old data or files.`],confirm_word:[`اكتب كلمة «حذف» أو DELETE للتأكيد.`,`Type DELETE (or «حذف») to confirm.`],read_only:[`صلاحيتك على هذه الصفحة للقراءة فقط. اطلب من مالك المنصة صلاحية «مساهم».`,`You have read-only access to this page. Ask the platform owner for Contributor access.`],unauthorized:[`انتهت الجلسة. سجّل الدخول من جديد.`,`Your session ended. Please sign in again.`]};function nt(){k=null,f.del(`session`),Rt=null,it=``,Ce.forEach(e=>O[e]=new Map),xn.length=0,X(),wn(`home`),pt()}function F(e){let t=e&&e.code,n=e instanceof et?e.message:t&&tt[t]?m(tt[t][0],tt[t][1]):m(`تعذّر الحفظ. تحقق من الاتصال وحاول مرة أخرى.`,`Could not save. Check your connection and try again.`);bn(h(n),`err`),!(e instanceof et)&&!(t&&tt[t])&&console.error(e),t===`unauthorized`&&k&&nt()}let rt=(t,n)=>e(t,n),it=``;function at(e,t){let n=JSON.stringify(e.cols);if(n===it)return!1;it=n;for(let t of Ce){let n=new Map;(e.cols[t]||[]).forEach(e=>n.set(e.id,e)),O[t]=n,we[t]=!0}return k&&k.role===`p`&&!k.name&&$e()[0]&&(k.name=m(`ولي أمر `,`Parent of `)+$e()[0].name,f.set(`session`,k)),zt(t),!0}async function ot(e){if(k)try{let t=await rt(`sync`);ke=!1,at(t,e)&&Cn()}catch(e){e&&e.code===`unauthorized`?nt():we.students||(ke=!0,$())}}async function I(e,t){let n=await rt(e,t);return await ot(),n}let st=!1,ct=!1,lt=()=>{Cn();let e=d(`#tqres`);e&&(e.innerHTML=Rn());let t=d(`#puberr`);t&&(t.innerHTML=st?Ln():``)};function ut(e){let t=new Map;(e.teachers||[]).forEach(e=>t.set(e.id,e)),O.teachers=t,we.teachers=!0,O.settings=new Map([[`main`,{id:`main`,...e.settings||{}}]])}let dt=(e,t)=>Promise.race([e,new Promise((e,n)=>setTimeout(()=>n(Object.assign(Error(`timeout`),{code:`network`})),t))]),ft=e=>new Promise(t=>setTimeout(t,e));async function pt(){if(!ct){ct=!0;try{let e=``;if(!we.teachers){let t=f.get(`pub`,null);t&&Array.isArray(t.teachers)&&(ut(t),e=JSON.stringify(t),k||lt())}for(let t=0;t<3;t++)try{let t=await dt(rt(`publicInfo`),12e3),n={teachers:t.teachers||[],settings:t.settings||{}},r=JSON.stringify(n);if(f.set(`pub`,n),st=!1,k)return;r!==e&&(ut(n),lt());return}catch{if(k)return;t<2&&await ft(1500*(t+1))}k||(st=!0,lt())}finally{ct=!1}}}function mt(){setInterval(()=>{k&&document.visibilityState!==`hidden`&&ot()},e.pollMs||5e3),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&ot()}),window.addEventListener(`focus`,()=>ot())}let ht={pdf:`application/pdf`,png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,webp:`image/webp`,docx:`application/vnd.openxmlformats-officedocument.wordprocessingml.document`,pptx:`application/vnd.openxmlformats-officedocument.presentationml.presentation`,xlsx:`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`},gt=e=>[`png`,`jpg`,`jpeg`,`webp`].includes(e.ext),_t=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(`,`)[1]),r.onerror=n,r.readAsDataURL(e)});async function vt(t,n,r){let i=(t.name.split(`.`).pop()||``).toLowerCase();if(!n.includes(i))throw new et(m(`نوع الملف غير مدعوم. الأنواع المسموحة: `,`File type not supported. Allowed types: `)+n.join(`، `).toUpperCase());if(!t.size)throw new et(m(`الملف فارغ.`,`The file is empty.`));if(t.size>20971520)throw new et(m(`حجم الملف أكبر من الحد المسموح (20 ميجابايت).`,`The file is larger than the 20 MB limit.`));if(e.storeFile)return e.storeFile(t,r);let a=await rt(`fileBegin`,{name:t.name,size:t.size,kind:r});for(let e=0;e<a.parts;e++)await rt(`fileChunk`,{id:a.id,i:e,b64:await _t(t.slice(e*a.chunk,(e+1)*a.chunk))});return a.id}async function yt(t,n){if(t.removed)throw Error(`removed`);if(e.getBlob)return e.getBlob(t);let r=[];for(let e=0;e<t.n;e++){let i=await rt(`fileGet`,{id:t.ref,i:e,...n?{dl:!0}:{}}),a=atob(i.b64),o=new Uint8Array(a.length);for(let e=0;e<a.length;e++)o[e]=a.charCodeAt(e);r.push(o)}return new Blob(r,{type:ht[t.ext]||`application/octet-stream`})}async function bt(e,t){if(Te)try{await Te.save({filename:e,data:t})}catch(e){(!e||e.code!==`declined`)&&bn(m(`تعذّر تنزيل الملف في هذا العرض.`,`The file could not be downloaded in this view.`),`err`)}else try{let n=document.createElement(`a`);n.href=URL.createObjectURL(t instanceof Blob?t:new Blob([t])),n.download=e,document.body.appendChild(n),n.click(),n.remove()}catch{bn(m(`تعذّر تنزيل الملف.`,`The file could not be downloaded.`),`err`)}}async function xt(e){if(e.removed)return q(`حُذف هذا الملف لتوفير المساحة، وبقي سجله.`,`This file was removed to save space; its record is kept.`);bn(m(`جارٍ تجهيز الملف…`,`Preparing the file…`));try{await bt(e.name,await yt(e,!0))}catch{bn(m(`الملف غير متاح حاليًا.`,`The file is not available right now.`),`err`)}}async function St(e,t){let n=e=>{let n=document.getElementById(t);return n&&(n.innerHTML=e),n};if(e.removed)n(`<p class="mut">${m(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</p>`);else{n(`<p class="mut">${m(`جارٍ تحميل الملف…`,`Loading the file…`)}</p>`);try{if(gt(e)&&e.kind===`asset`){n(`<img alt="" src="/_blob/${h(e.ref)}">`);return}let r=await yt(e);if(gt(e)){let t=n(`<img alt="">`);t&&(t.firstChild.src=`data:`+ht[e.ext]+`;base64,`+await _t(r));return}if(e.ext===`pdf`&&await re(`pdfjs`)){try{window.pdfjsLib.GlobalWorkerOptions.workerSrc=ne}catch{}let e=await window.pdfjsLib.getDocument({data:await r.arrayBuffer()}).promise,i=n(``);if(!i)return;let a=Math.min(e.numPages,40);for(let n=1;n<=a;n++){let r=await e.getPage(n),a=r.getViewport({scale:1.5}),o=document.createElement(`canvas`);if(o.width=a.width,o.height=a.height,!document.getElementById(t))return;i.appendChild(o),await r.render({canvasContext:o.getContext(`2d`),viewport:a}).promise}e.numPages>a&&i.insertAdjacentHTML(`beforeend`,`<p class="mut">${m(`عُرضت أول 40 صفحة. نزّل الملف لعرضه كاملًا.`,`First 40 pages shown. Download the file to see all of it.`)}</p>`);return}if(e.ext===`docx`&&await re(`mammoth`)){let e=await window.mammoth.extractRawText({arrayBuffer:await r.arrayBuffer()}),t=n(`<p class="mut sm">${m(`معاينة نصية لملف Word. نزّل الملف لمشاهدة التنسيق والصور.`,`Text preview of the Word file. Download it to see layout and images.`)}</p><pre></pre>`);t&&(t.querySelector(`pre`).textContent=e.value||``);return}n(`<p class="mut">${m(`المعاينة غير متاحة لهذا الملف هنا. استخدم زر التنزيل.`,`Preview is not available for this file here. Use the download button.`)}</p>`)}catch{n(`<p class="mut">${m(`تعذّر عرض الملف. جرّب تنزيله.`,`The file could not be displayed. Try downloading it.`)}</p>`)}}}function Ct(e){return new Promise(t=>{let n=new Image,r=URL.createObjectURL(e);n.onload=()=>{let i=Math.min(1,1400/Math.max(n.width,n.height)),a=document.createElement(`canvas`);a.width=Math.round(n.width*i),a.height=Math.round(n.height*i),a.getContext(`2d`).drawImage(n,0,0,a.width,a.height),URL.revokeObjectURL(r),a.toBlob(n=>t(n?new File([n],e.name.replace(/\.\w+$/,``)+`.jpg`,{type:`image/jpeg`}):e),`image/jpeg`,.82)},n.onerror=()=>{URL.revokeObjectURL(r),t(e)},n.src=r})}let wt=null;function Tt(){try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;wt||=new e,wt.state===`suspended`&&wt.resume()}catch{}}function Et(e){if(!Me.sound)return;Tt();let t=wt;if(t)for(let n=0;n<e;n++)[880,1318.5].forEach((e,r)=>{let i=t.currentTime+n*.7+r*.18,a=t.createOscillator(),o=t.createGain();a.type=`sine`,a.frequency.value=e,o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.35,i+.02),o.gain.exponentialRampToValueAtTime(1e-4,i+.45),a.connect(o).connect(t.destination),a.start(i),a.stop(i+.5)})}function Dt(e){Me.voice&&e&&(Ee?Ee.speak(e,{language:p}).catch(()=>Ot(e)):Ot(e))}function Ot(e){try{if(!(`speechSynthesis`in window))return;let t=new SpeechSynthesisUtterance(e);t.lang=p===`ar`?`ar-SA`:`en-GB`,t.rate=.95,window.speechSynthesis.cancel(),window.speechSynthesis.speak(t)}catch{}}let kt={radio:[`إذاعة مدرسية`,`School radio`,`blue`],project:[`مشروع`,`Project`,`violet`],support:[`حصة دعم`,`Support lesson`,`green`],competition:[`مسابقة (داخلية أو خارجية)`,`Competition (internal or external)`,`amber`],trip:[`رحلة`,`Trip`,`orange`],exhibition:[`معرض`,`Exhibition`,`blue`],event:[`فعالية`,`Event`,`green`],other:[`أخرى`,`Other`,`gray`]},At={new:[`بانتظار موافقة التربية الخاصة`,`Awaiting special education approval`,`amber`],approved:[`معتمدة — بانتظار التنفيذ`,`Approved — to be carried out`,`blue`],declined:[`معتذر عنها`,`Declined`,`red`],done:[`منفذة`,`Carried out`,`green`]},jt={radio:`snd`,project:`form`,support:`hand`,competition:`award`,trip:`out`,exhibition:`eye`,event:`heart`,other:`plus`},Mt=(e,t)=>e===`other`?t||T(kt,`other`):T(kt,e)+(t?` — `+t:``);function Nt(e){let t=e.p||{},n=t.subject?x(t.subject):``,r=t.sem?C(t.sem):``,i=t.grade?S(t.grade,t.section):``,a=t.teacher||e.by||``,o=t.student?P(t.student):``,s=t.pt?Mt(t.pt,t.title):``;switch(e.type){case`part_new`:return[m(`طلب شراكة جديد`,`New partnership request`),m(`${a} يطلب مشاركة ${o} في: ${s} — ${g(t.date)}`,`${a} asks for ${o} to take part in: ${s} — ${g(t.date)}`)];case`part_cancel`:return[m(`سحب طلب شراكة`,`Partnership request withdrawn`),m(`سحب ${a} طلب مشاركة ${o} في: ${s}`,`${a} withdrew the request for ${o}: ${s}`)];case`part_status`:return[m(`تحديث على طلب الشراكة`,`Update on your partnership request`),m(`${s} — ${o}: ${T(At,t.status)}${t.comment?` — `+t.comment:``}`,`${s} — ${o}: ${T(At,t.status)}${t.comment?` — `+t.comment:``}`)];case`part_done`:return k&&k.role===`p`?[m(`مشاركة جديدة لابنك`,`Your child took part`),m(`شارك ${o} في: ${s} — ${g(t.date)}. اطّلع على الصور في «مشاركات ابني».`,`${o} took part in: ${s} — ${g(t.date)}. See the photos under “My child’s participation”.`)]:[m(`تنفيذ شراكة`,`Partnership carried out`),m(`نفّذ ${a} مشاركة ${o} في: ${s} ورفع الصور`,`${a} carried out ${o}’s participation in: ${s} and uploaded the photos`)];case`loan_new`:return[m(`طلب استعارة أدوات`,`Tool loan request`),m(`${a} يطلب استعارة ${t.n} أداة من ${g(t.from)} إلى ${g(t.to)}${o?` — `+o:``}`,`${a} asks to borrow ${t.n} tool(s) from ${g(t.from)} to ${g(t.to)}${o?` — `+o:``}`)];case`loan_cancel`:return[m(`سحب طلب استعارة`,`Loan request withdrawn`),m(`سحب ${a} طلب استعارة ${t.n} أداة (${g(t.from)})`,`${a} withdrew the request for ${t.n} tool(s) (${g(t.from)})`)];case`loan_status`:return[m(`تحديث على طلب الاستعارة`,`Update on your loan request`),m(`استعارة ${t.n} أداة (${g(t.from)} — ${g(t.to)}): ${T(di,t.status)}${t.status===`approved`?`. استلم الأدوات من التربية الخاصة.`:``}${t.comment?` — `+t.comment:``}`,`Loan of ${t.n} tool(s) (${g(t.from)} — ${g(t.to)}): ${T(di,t.status)}${t.status===`approved`?`. Collect the tools from special education.`:``}${t.comment?` — `+t.comment:``}`)];case`loan_returned`:return[m(`تم تسجيل إرجاع الأدوات`,`Tool return recorded`),t.ok?m(`أُرجعت الأدوات سليمة. شكرًا لك.`,`The tools were returned in good condition. Thank you.`):m(`أُرجعت الأدوات مع ملاحظة: `,`The tools were returned with a note: `)+(t.comment||``)];case`loan_doc`:return k&&k.role===`p`?[m(`استخدم ابنك أداة تعليمية`,`Your child used a learning tool`),m(`استخدم ${o} مع ${a}: ${t.tools}. اطّلع على الصور في «مشاركات ابني».`,`${o} used with ${a}: ${t.tools}. See the photos under “My child’s participation”.`)]:[m(`توثيق استخدام أدوات`,`Tool use documented`),m(`وثّق ${a} استخدام: ${t.tools}${o?` مع `+o:``}`,`${a} documented the use of: ${t.tools}${o?` with `+o:``}`)];case`loan_late`:return k&&k.role===`t`?[m(`تأخرت في إرجاع الأدوات`,`Your borrowed tools are overdue`),m(`كان موعد إرجاع ${t.n} أداة ${g(t.to)}. أرجعها إلى التربية الخاصة في أقرب وقت.`,`${t.n} tool(s) were due back on ${g(t.to)}. Please return them to special education soon.`)]:[m(`تأخر إرجاع أدوات`,`Tools overdue`),m(`${a} لم يُرجع ${t.n} أداة، وكان موعد الإرجاع ${g(t.to)}`,`${a} has not returned ${t.n} tool(s), due ${g(t.to)}`)];case`sched_new`:return[m(`جدولة اختبار جديدة`,`New exam schedule`),m(`${a} جدول ${w(t.xt)} في ${n} — ${i} بتاريخ ${g(t.date)}`,`${a} scheduled ${w(t.xt)} in ${n} — ${i} on ${g(t.date)}`)+(Ye(t.grade,t.section)?m(` — الطلاب: `,` — Students: `)+Ye(t.grade,t.section):``)];case`sched_edit`:return[m(`تعديل على جدولة اختبار`,`Exam schedule edited`),m(`عدّل ${a} جدولة ${w(t.xt)} في ${n} — ${i}، التاريخ ${g(t.date)}`,`${a} edited the schedule for ${w(t.xt)} in ${n} — ${i}, date ${g(t.date)}`)+(Ye(t.grade,t.section)?m(` — الطلاب: `,` — Students: `)+Ye(t.grade,t.section):``)];case`sched_del`:return[m(`حذف جدولة اختبار`,`Exam schedule deleted`),m(`حذف ${a} جدولة ${w(t.xt)} في ${n} — ${i} بتاريخ ${g(t.date)}`,`${a} deleted the schedule for ${w(t.xt)} in ${n} — ${i} on ${g(t.date)}`)+(Ye(t.grade,t.section)?m(` — الطلاب: `,` — Students: `)+Ye(t.grade,t.section):``)];case`sched_status`:return[m(`تحديث على جدولتك`,`Update on your schedule`),m(`${w(t.xt)} في ${n} — ${i}: ${T(_e,t.status)}`,`${w(t.xt)} in ${n} — ${i}: ${T(_e,t.status)}`)];case`exam_new`:return[m(`اختبار نهاية فصل جديد`,`New end-of-semester exam`),m(`رفع ${a} اختبار ${n} — ${r} — ${i}`,`${a} uploaded the ${n} exam — ${r} — ${i}`)];case`exam_reup`:return[m(`نسخة معدلة من اختبار`,`Revised exam uploaded`),m(`أعاد ${a} رفع اختبار ${n} — ${r} — ${i} بعد التعديل`,`${a} re-uploaded the ${n} exam — ${r} — ${i} after revision`)];case`exam_status`:return[m(`تحديث على اختبارك`,`Update on your exam`),m(`اختبار ${n} — ${r} — ${i}: ${T(ge,t.status)}`,`${n} exam — ${r} — ${i}: ${T(ge,t.status)}`)+(t.comment?m(` — الملاحظات: `,` — Comments: `)+t.comment:``)];case`exam_deleted`:return[m(`حُذف اختبارك`,`Your exam was removed`),m(`حذف معلم التربية الخاصة اختبار ${n} — ${r} — ${i}`,`The special education teacher removed the ${n} exam — ${r} — ${i}`)];case`memo_new`:return[m(`مذكرة مراجعة جديدة`,`New review notes`),m(`رفع ${a} مذكرة ${n} للطالب ${o}${r?` — `+r:``}`,`${a} uploaded ${n} notes for ${o}${r?` — `+r:``}`)];case`memo_ok`:return[m(`مذكرة مراجعة جديدة لابنك`,`New review notes for your child`),m(`أتيحت مذكرة ${n} للطالب ${o}${r?` — `+r:``}`,`${n} notes are now available for ${o}${r?` — `+r:``}`)];case`req_new`:return[m(`طلب دعم فوري`,`Instant support request`),m(`${T(ve,t.rt)} للطالب ${o} من ${a}`,`${T(ve,t.rt)} for ${o} from ${a}`)+(t.note?` — `+t.note:``)];case`req_status`:return[m(`تحديث على طلب الدعم`,`Update on your support request`),m(`${T(ve,t.rt)} — ${o}: ${T(ye,t.status)}`,`${T(ve,t.rt)} — ${o}: ${T(ye,t.status)}`)];case`act_new`:return[m(`نشاط أسري جديد`,`New family activity`),m(`أُضيف نشاط «${t.title}» — آخر موعد ${g(t.due)}`,`Activity “${t.title}” was added — due ${g(t.due)}`)];case`survey_open`:return[m(`استبيان الرضا متاح`,`Satisfaction survey is open`),m(`استبيان ${r} متاح الآن للإجابة`,`The ${r} survey is now open`)];case`remind`:return[m(`تذكير`,`Reminder`),m(`لديك أنشطة أو استبيان لم تُستكمل بعد. نشكر تعاونكم.`,`You have activities or a survey still to complete. Thank you for your cooperation.`)];case`act_sub`:return[m(`مشاركة نشاط جديدة`,`New activity submission`),m(`أرسل ولي أمر الطالب ${o} صور نشاط «${t.title}»`,`The parent of ${o} sent photos for “${t.title}”`)];case`survey_done`:return[m(`استبيان مكتمل`,`Survey completed`),m(`أكمل ولي أمر الطالب ${o} استبيان ${r}`,`The parent of ${o} completed the ${r} survey`)];case`act_rev`:return[t.status===`approved`?m(`تم اعتماد مشاركتك`,`Your submission was approved`):m(`مطلوب استكمال النشاط`,`Activity needs completing`),m(`نشاط «${t.title}»`,`Activity “${t.title}”`)+(t.note?` — `+t.note:``)]}return[e.type,``]}let Pt=e=>!!k&&(k.role===`s`&&e.to===`sped`&&Ze(e)||k.role===`t`&&e.to===`t:`+k.name||k.role===`p`&&$e().some(t=>e.to===`p:`+t.id)),Ft=()=>[...O.notifs.values()].filter(Pt).sort((e,t)=>e.at<t.at?1:-1),It=()=>`read.`+(k?k.role+`.`+(k.name||k.code):``),Lt=()=>{let e=f.get(It(),``);return Ft().filter(t=>t.at>e).length},Rt=null;function zt(e){let t=Ft();if(e||!Rt){Rt=new Set(t.map(e=>e.id));return}let n=t.filter(e=>!Rt.has(e.id));if(n.forEach(e=>Rt.add(e.id)),!n.length)return;Et(n.some(e=>[`exam_new`,`exam_reup`,`req_new`,`memo_new`].includes(e.type))?2:1),n.slice(0,3).forEach(e=>{let[t,n]=Nt(e);bn(`<b>${h(t)}</b><br>${h(n)}`,``,()=>Bt(e.id),9e3)});let[r,i]=Nt(n[0]);Dt(r+`. `+i);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch{}Promise.resolve().then(()=>te(r,i,`/`)).catch(()=>{})}function Bt(e){let t=O.notifs.get(e);A.drop=!1,t&&t.link?(wn(t.link.view,t.link.view===`memos`&&t.p&&t.p.sem?{sem:+t.p.sem,semView:`memos`}:null),t.link.open&&R[t.link.open]&&R[t.link.open]({id:t.link.id})):$()}let Vt=e=>O.xrev.get(e);function L(e){return t(e,Vt(e.id))}let Ht=e=>e.versions[e.versions.length-1];function Ut(e,t){return n(O.exams.values(),e,t)}let Wt=(e,t,n)=>O.reqs.get(`${t}_${n}_${e}`),Gt=(e,t,n)=>(Wt(e,t,n)||{}).subjects||[];function Kt(e,t,n,i){return r(e,t,n,i,O.exams.values(),Vt)}function qt(e,t,n){return i(e,t,n,Gt(e.id,t,n),O.exams.values(),Vt)}let Jt=e=>a(e,N(),Gt),Yt=(e,t,n,r)=>((Wt(e.id,n,r)||{}).teachers||{})[t]||``,Xt=e=>(O.sstat.get(e.id)||{}).status||`new`,Zt=e=>(O.rstat.get(e.id)||{}).status||`new`,Qt=(e,t,n)=>[...O.acts.values()].filter(r=>r.active!==!1&&r.year===t&&+r.sem==+n&&(r.targets===`all`||(r.targets||[]).includes(e))).sort((e,t)=>e.at<t.at?-1:1);function $t(e,t){let n=e.id+`_`+t,r=O.psub.get(n),i=O.arev.get(n);return r?i&&i.at>r.at?i.status:`sent`:`none`}let en={none:[`لم يُرسل`,`Not sent`,`gray`],sent:[`تم الإرسال — بانتظار المراجعة`,`Sent — awaiting review`,`blue`],approved:[`معتمد`,`Approved`,`green`],more:[`مطلوب استكمال`,`Needs completing`,`red`]};function tn(e,t,n){let r=Qt(e,t,n),i=r.filter(t=>$t(t,e)===`approved`).length;return{total:r.length,ok:i,sent:r.filter(t=>$t(t,e)!==`none`).length,pct:r.length?Math.round(i/r.length*100):0}}let nn=(e,t)=>O.surveys.get(`${e}_${t}`),rn=(e,t)=>!e.targets||e.targets===`all`||e.targets.includes(String(t));function an(e,t,n){let r=nn(t,n);if(!r||!rn(r,e))return`na`;let i=r.id+`_`+e,a=O.pans.get(i),o=O.sopen.get(i);return a&&!(o&&o.at>a.at)?`done`:!r.open||r.openDate&&r.openDate>ae().slice(0,10)?`closed`:`open`}let R={},z={t:{},s:{},p:{}},B=(e,t)=>A.f[e]==null?t??``:A.f[e],on=(e,t,n)=>`<option value="${h(e)}"${String(n)===String(e)?` selected`:``}>${h(t)}</option>`;function sn(e,t,n){n||={};let r=n.val==null?B(e):n.val;return`<select data-f="${e}"${n.re?` data-re="1"`:``}>${n.ph===!1?``:`<option value="">${h(n.ph||m(`اختر…`,`Choose…`))}</option>`}${t.map(([e,t])=>on(e,t,r)).join(``)}</select>`}let V=(e,t,n)=>`<label class="f ${n||``}"><span>${h(e)}</span>${t}</label>`,cn=(e,t,n)=>`<input type="${t||`text`}" data-f="${e}" value="${h(B(e))}" placeholder="${h(n||``)}">`,ln=(e,t)=>`<textarea data-f="${e}" placeholder="${h(t||``)}">${h(B(e))}</textarea>`,H={subj:()=>b.map(e=>[e,x(e)]),grade:()=>se.map((e,t)=>[t+1,pe(t+1)]),sec:()=>[1,2,3,4].map(e=>[e,m(`شعبة `+e,`Section `+e)]),per:()=>ce.map((e,t)=>[t+1,me(t+1)]),sem:()=>[1,2,3].map(e=>[e,C(e)]),year:()=>le.map(e=>[e,e]),xt:()=>[`f1`,`f2`,`other`].map(e=>[e,w(e)]),teach:()=>Ie().map(e=>[e.name,e.name+(e.subject?` — `+de(e.subject):``)]),stu:()=>N().map(e=>[e.id,e.name])},U=(e,t,n)=>t.length?`<div class="tw"><table><thead><tr>${e.map(e=>`<th>${h(e)}</th>`).join(``)}</tr></thead><tbody>${t.map(e=>`<tr>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}</tbody></table></div>`:`<div class="empty">${h(n||m(`لا توجد بيانات بعد.`,`Nothing here yet.`))}</div>`,W=(e,t,n)=>(n||={},`<button class="btn ${n.cls||``}" data-act="${e}"${Object.entries(n.d||{}).map(([e,t])=>` data-${e}="${h(t)}"`).join(``)}${n.dis?` disabled`:``}>${n.ic?D(n.ic):``}${h(t)}</button>`),un=(e,t,n)=>`<div class="filebox"><label class="btn">${D(`up`)}${m(`اختيار ملف`,`Choose file`)}<input type="file" data-file="${e}" accept="${t}" hidden></label><span class="sm ${A.files[e]?`b`:`mut`}">${A.files[e]?h(A.files[e].name)+` (`+v(A.files[e].size)+`)`:h(n)}</span></div>`,dn=e=>`<div class="row"><label class="row sm"><span class="mut">${m(`العام الدراسي`,`Academic year`)}</span><select data-v="year" style="width:auto">${le.map(e=>on(e,e,j())).join(``)}</select></label>${e?`<label class="row sm"><span class="mut">${m(`الفصل`,`Semester`)}</span><select data-v="sem" style="width:auto">${[1,2,3].map(e=>on(e,C(e),M())).join(``)}</select></label>`:``}</div>`,fn=[`blue`,`green`,`amber`],pn=()=>A.semView===A.view,mn=(e,t)=>`${G(e[0],e[1],m(`اختر الفصل الدراسي أولاً.`,`Choose the semester first.`))}${dn()}
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:6px">${[1,2,3].map(e=>{let n=fn[e-1],r=e===Pe()&&j()===Ne();return`<button data-act="semPick" data-val="${e}" style="cursor:pointer;text-align:center;border:0;border-radius:16px;padding:26px 14px;background:var(--${n}-b);color:var(--${n});border-top:6px solid var(--${n});font:inherit;display:flex;flex-direction:column;align-items:center;gap:8px;min-height:150px;justify-content:center"><span style="font-size:2.4rem;font-weight:800;line-height:1">${e}</span><span style="font-size:1.25rem;font-weight:700">${h(C(e))}</span>${r?`<span class="bd c-${n}" style="border:1px solid currentColor">${m(`الفصل الحالي`,`Current semester`)}</span>`:``}<span class="sm" style="color:var(--ink);opacity:.75">${t}</span></button>`}).join(``)}</div>`,hn=()=>{let e=M(),t=fn[e-1];return`<div class="row sp" style="background:var(--${t}-b);color:var(--${t});border-inline-start:6px solid var(--${t});border-radius:12px;padding:10px 14px;margin-bottom:10px"><span style="font-size:1.15rem;font-weight:800">${h(C(e))} — ${h(j())}</span>${W(`semBack`,m(`تغيير الفصل الدراسي`,`Change semester`),{cls:`s`})}</div>`};R.semPick=e=>{A.sem=+e.val,A.semView=A.view,$(),window.scrollTo(0,0)},R.semBack=()=>{A.semView=null,$(),window.scrollTo(0,0)};let gn=()=>`<div class="tabs">${[1,2,3].map(e=>`<button class="tab ${M()===e?`on`:``}" data-act="setv" data-k="sem" data-val="${e}">${m(`الفصل الدراسي ${se[e-1]} | ${[`First`,`Second`,`Third`][e-1]} Semester`,`${[`First`,`Second`,`Third`][e-1]} Semester | الفصل الدراسي ${se[e-1]}`)}</button>`).join(``)}</div>`,_n=e=>`<div class="pipe">${e.map(([e,t,n,r])=>`<button class="pp ${r&&r.on?`on`:``}" style="--k:var(--${n||`line`})" data-act="${r&&r.act||`go`}"${Object.entries(r||{}).filter(([e])=>e!==`on`&&e!==`act`).map(([e,t])=>` data-${e}="${h(t)}"`).join(``)}><b>${e}</b><span>${h(t)}</span></button>`).join(``)}</div>`,vn=e=>String(e).split(` | `)[0],G=(e,t,n)=>`<div><h1>${h(vn(m(e,t)))}</h1>${n?`<p class="mut">${h(n)}</p>`:``}</div>`,yn=(e,t)=>`<span class="row sm" style="gap:6px">${D(`file`)}<span class="b">${h(e.name)}</span><span class="mut">${v(e.size)}</span>${e.removed?`<span class="bd c-gray">${m(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</span>`:``}${t||``}</span>`;function bn(e,t,n,r){let i=document.createElement(`div`);i.className=`toast `+(t||``),i.setAttribute(`role`,t===`err`?`alert`:`status`),i.innerHTML=e,i.onclick=()=>{i.remove(),n&&n()},d(`#toasts`).appendChild(i),setTimeout(()=>i.remove(),r||(t===`err`?7e3:4500))}let K=(e,t)=>bn(h(m(e,t)),`ok`),q=(e,t)=>bn(h(m(e,t)),`err`),xn=[];function J(e,t){xn.push({fn:e,wide:t}),X()}function Y(){xn.pop(),X()}function X(){let e=xn[xn.length-1],t=d(`#modal`);t.innerHTML=e?`<div class="ov" data-ov="1"><div class="md ${e.wide?`wide`:``}" role="dialog" aria-modal="true">${e.fn()}</div></div>`:``,e&&e.after&&e.after()}let Z=e=>`<div class="row sp"><h2>${h(e)}</h2><button class="btn g s" data-act="close" aria-label="${m(`إغلاق`,`Close`)}">${D(`x`)}</button></div>`;function Q(e,t,n){A.askYes=t,J(()=>`${Z(m(`تأكيد`,`Confirm`))}<p>${h(e)}</p><div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`askyes`,n||m(`تأكيد`,`Confirm`),{cls:`p`})}</div>`)}R.close=Y,R.askyes=async()=>{let e=A.askYes;if(Y(),e){try{await e()}catch(e){F(e)}$()}};let Sn=!1;function Cn(){let e=document.activeElement;e&&d(`#app`).contains(e)&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)&&e.type!==`checkbox`&&e.type!==`file`?Sn=!0:$()}function wn(e,t){A.view=e,A.f={},A.files={},A.tab=null,A.st=``,A.edit=null,A.nav=!1,A.drop=!1,A.semView=null,Object.assign(A,t||{}),$(),window.scrollTo(0,0)}function $(){Sn=!1,document.documentElement.lang=p,document.documentElement.dir=p===`ar`?`rtl`:`ltr`,document.title=m(`دعم — قسم التربية الخاصة`,`Daam — Special Education Department`),d(`#app`).innerHTML=k?kn():Vn(),Tn()}function Tn(){document.querySelectorAll(`img[data-lazy]`).forEach(async e=>{let t=A.fileReg&&A.fileReg[e.dataset.lazy];if(e.removeAttribute(`data-lazy`),t)try{e.src=`data:`+ht[t.ext]+`;base64,`+await _t(await yt(t))}catch{}})}let En=()=>`<div class="lang" role="group" aria-label="${m(`اللغة`,`Language`)}"><button type="button" lang="ar" aria-pressed="${p===`ar`}" class="${p===`ar`?`on`:``}" data-act="lang" data-l="ar">العربية</button><button type="button" lang="en" aria-pressed="${p===`en`}" class="${p===`en`?`on`:``}" data-act="lang" data-l="en">English</button></div>`;R.lang=e=>{p=e.l,f.set(`lang`,p),$(),X()};let Dn={t:[[`home`,`home`,`لوحة التحكم`,`Dashboard`],[`sched`,`cal`,`جدولة الاختبارات التكوينية`,`Formative Exam Scheduling`],[`upload`,`up`,`رفع اختبارات نهاية الفصول`,`Final Exam Upload`],[`log`,`list`,`سجل الاختبارات`,`Exam Log`],[`memos`,`book`,`رفع المذكرات`,`Upload Notes`],[`support`,`hand`,`طلبات الدعم الفوري`,`Instant Support Requests`]],s:[[`home`,`home`,`لوحة التحكم`,`Dashboard`],[`support`,`hand`,`طلبات الدعم الفوري`,`Instant Support Requests`],[`incoming`,`inbox`,`جدولة الاختبارات الواردة`,`Incoming Exam Schedules`],[`reqs`,`check`,`تحديد الاختبارات المطلوبة للطلاب`,`Student Exam Requirements`],[`review`,`eye`,`مراجعة اختبارات نهاية الفصول`,`Final Exam Review`],[`memos`,`book`,`مذكرات الطلاب`,`Student Notes`],[`reports`,`chart`,`تقارير متابعة الاختبارات`,`Exam Tracking Reports`],[`archive`,`arch`,`الأرشيف الإلكتروني`,`Electronic Archive`],[`acts`,`heart`,`أنشطة أولياء الأمور`,`Parent Activities`],[`surveys`,`form`,`استبيانات رضا أولياء الأمور`,`Parent Satisfaction Surveys`],[`students`,`users`,`الطلاب وأولياء الأمور`,`Students & Parents`],[`teachers`,`users`,`المعلمون`,`Teachers`],[`settings`,`gear`,`الإعدادات`,`Settings`]],p:[[`home`,`home`,`الرئيسية`,`Home`],[`acts`,`heart`,`أنشطة أسرتي`,`My Family Activities`],[`survey`,`form`,`استبيان رضا ولي الأمر`,`Parent Satisfaction Survey`],[`memos`,`book`,`مذكرات المراجعة`,`Review Notes`],[`cert`,`award`,`شهادة الشكر والتقدير`,`Certificate of Appreciation`]]};function On(e){if(k.role!==`s`)return 0;let t=e=>We(e,!0);return e===`support`?[...O.requests.values()].filter(t).filter(e=>Zt(e)===`new`).length:e===`partner`?[...O.partners.values()].filter(e=>e.status===`new`).length:e===`lib`?[...O.loans.values()].filter(e=>e.status===`new`||gi(e)===`late`).length:e===`incoming`?[...O.schedules.values()].filter(t).filter(e=>Xt(e)===`new`).length:e===`review`?Ut().filter(t).filter(e=>[`awaiting`,`resub`].includes(L(e))).length:e===`acts`?[...O.psub.values()].filter(e=>{let t=O.acts.get(e.actId);return t&&$t(t,e.studentId)===`sent`}).length:0}function kn(){let e=k.role,t=z[e][A.view]||z[e].home,n=Lt(),r=e===`t`?m(`معلم التعليم العام`,`General education teacher`):e===`s`?m(`معلم التربية الخاصة`,`Special education teacher`):m(`ولي الأمر`,`Parent`),i;if(!we.students||!we.settings)i=`<div class="empty">${ke?m(`تعذّر الوصول إلى البيانات حتى الآن. سيُعاد المحاولة تلقائيًا.`,`The data cannot be reached yet. Retrying automatically.`):m(`جارٍ تحميل البيانات…`,`Loading data…`)}</div>`;else try{if(i=t(),e===`s`&&A.view!==`home`&&Ve.has(A.view)&&i.startsWith(`<div><h1>`)){let e=i.indexOf(`</div>`)+6;i=i.slice(0,e)+Xe()+i.slice(e)}}catch(e){console.error(e),i=`<div class="empty">${m(`حدث خطأ في عرض هذه الصفحة.`,`This page could not be displayed.`)}</div>`}return`<div class="shell">
  <aside class="side ${A.nav?`open`:``}"><div class="brandx"><div class="bx-mark" aria-hidden="true">دعم</div><div><div class="bx-t">${m(`مجمع زايد التعليمي`,`Zayed Education Complex`)}</div><div class="bx-t2">${m(`سهيلة`,`Suhaila`)}</div><div class="bx-s">${m(`قسم التربية الخاصة`,`Special Education Department`)}</div></div></div>
  <div class="dept">${m(`منصة دعم`,`Daam Platform`)}<small>${h(r)}</small></div>
  ${Dn[e].map(([e,t,n,r])=>{let i=On(e);return`<button class="nv ${A.view===e?`on`:``}" data-act="go" data-view="${e}">${D(t)}<span>${h(m(n,r))}</span>${i?`<em>${i}</em>`:``}</button>`}).join(``)}
  <div style="margin-top:auto;padding-top:14px">${W(`logout`,m(`تسجيل الخروج`,`Sign out`),{cls:`g`,ic:`out`})}</div></aside>
  ${A.nav?`<div class="scrim" data-act="nav"></div>`:``}
  <div><header class="top"><button class="btn g s burger" data-act="nav" aria-label="${m(`القائمة`,`Menu`)}">${D(`menu`)}</button>
  <div class="grow"><div class="b" style="line-height:1.3">${h(k.name)}</div><div class="xs mut">${h(r)}${Oe?` — `+m(`وضع محلي: البيانات لا تُحفظ`,`local mode: data is not saved`):``}</div></div>
  ${En()}<button class="btn g s" data-act="sound" title="${m(`الصوت والنطق`,`Sound and voice`)}" aria-label="${m(`الصوت والنطق`,`Sound and voice`)}">${D(Me.sound?`snd`:`mute`)}</button>
  <button class="btn g s bell" data-act="drop" aria-label="${m(`الإشعارات`,`Notifications`)}">${D(`bell`)}${n?`<em>${n}</em>`:``}</button>
  ${A.drop?`<div class="drop">${An(30)||`<p class="mut" style="padding:16px">${m(`لا توجد إشعارات.`,`No notifications.`)}</p>`}</div>`:``}</header>
  <main class="main">${i}</main></div></div>`}function An(e){let t=A.readAt||f.get(It(),``);return Ft().slice(0,e).map(e=>{let[n,r]=Nt(e);return`<button class="ni ${e.at>t?`un`:``}" data-act="notif" data-id="${e.id}"><span class="b sm">${h(n)}</span><br><span class="sm">${h(r)}</span><br><span class="xs mut">${_(e.at)}</span></button>`}).join(``)}R.go=e=>wn(e.view,e.st?{st:e.st}:null),R.nav=()=>{A.nav=!A.nav,$()},R.drop=()=>{A.drop=!A.drop,A.drop&&(A.readAt=f.get(It(),``),f.set(It(),ae())),$()},R.notif=e=>Bt(e.id),R.sound=()=>{Tt(),Me.sound||Promise.resolve().then(()=>ee()).catch(()=>{}),Me.sound=!Me.sound,Me.voice=Me.sound,f.set(`prefs`,Me),Me.sound?(Et(1),K(`تم تشغيل التنبيه الصوتي والنطق.`,`Sound and voice alerts are on.`)):K(`تم إيقاف الصوت والنطق.`,`Sound and voice alerts are off.`),$()},R.setv=e=>{A[e.k]=e.val,A.edit=null,$()},R.logout=async()=>{try{await rt(`logout`)}catch{}nt()},R.dl=()=>{A.pv&&xt(A.pv)},R.viewfile=e=>{let t=A.fileReg&&A.fileReg[e.k];t&&Nn(t)};function jn(e){A.fileReg=A.fileReg||{};let t=e.ref;return A.fileReg[t]=e,t}let Mn=e=>{if(e.removed)return`<span class="bd c-gray">${m(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</span>`;let t=jn(e);return`${W(`viewfile`,m(`معاينة`,`Preview`),{cls:`s`,ic:`eye`,d:{k:t}})}${W(`dlfile`,m(`تنزيل`,`Download`),{cls:`s`,ic:`dl`,d:{k:t}})}`};R.dlfile=e=>{let t=A.fileReg&&A.fileReg[e.k];t&&xt(t)};function Nn(e){A.pv=e,J(()=>`${Z(e.name)}<div class="pv" id="pv"></div><div class="row" style="justify-content:flex-end">${W(`dl`,m(`تنزيل الملف`,`Download file`),{ic:`dl`})}</div>`,!0),St(e,`pv`)}let Pn=[[`t`,`blue`,`book`,`معلم تعليم عام`,`General teacher`,`الاختبارات والمذكرات`,`Exams and notes`],[`s`,`pri`,`heart`,`معلم تربية خاصة`,`Special education teacher`,`الطلبة والتقارير`,`Students and reports`],[`p`,`gold`,`users`,`ولي أمر`,`Parent`,`أنشطة الأسرة والاستبيان`,`Family activities and survey`]],Fn=()=>[`t`,`s`,`p`].includes(A.lrole)?A.lrole:A.lrole=f.get(`lrole`,`t`);R.lrole=e=>{A.lrole=e.r,f.set(`lrole`,e.r),$();let t=d(`.rcards [data-r="`+e.r+`"]`);t&&t.focus()};let In=()=>{let e=fe(B(`tq`));return e?Ie().filter(t=>{let n=fe(t.name);return n.split(` `).some(t=>t.startsWith(e))||n.includes(e)||fe(de(t.subject)).includes(e)||fe(t.subject).includes(e)}).slice(0,8):[]},Ln=()=>`<div class="lerr" role="alert"><p>${m(`تعذّر الاتصال بمنصة دعم الآن. تحقّق من اتصال الإنترنت ثم اضغط «إعادة المحاولة».`,`Daam cannot be reached right now. Check your internet connection, then press Try again.`)}</p>${W(`retryPublic`,m(`إعادة المحاولة`,`Try again`),{cls:`p`})}</div>`,Rn=()=>{if(!we.teachers)return st?``:B(`tq`).trim()?`<div class="skelrows" role="status" aria-label="${m(`جارٍ تحميل أسماء المعلمين`,`Loading teacher names`)}"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div>`:``;if(!B(`tq`).trim())return``;let e=In();return e.length?e.map(e=>`<button type="button" class="tres" data-act="tpick" data-n="${h(e.name)}"><span>${h(e.name)}</span>${e.subject?`<span class="chip">${h(de(e.subject))}</span>`:``}</button>`).join(``):`<p class="xs mut">${m(`لا يوجد اسم مطابق. جرّب جزءًا آخر من الاسم، أو اختر «اسمي غير موجود».`,`No matching name. Try another part of the name, or choose “My name is not listed”.`)}</p>`};R.tpick=e=>{A.f.tname=e.n,A.f.tq=``,$();let t=d(`[data-f="tcode"]`);t&&t.focus()},R.tunpick=()=>{A.f.tname=``,A.f.tname2=``,$();let e=d(`[data-f="tq"]`);e&&e.focus()},R.tother=()=>{A.f.tname=`__other`,A.f.tq=``,$();let e=d(`[data-f="tname2"]`);e&&e.focus()};function zn(){let e=B(`tname`),t=e&&e!==`__other`?Ie().find(t=>t.name===e):null;return e===`__other`?`${V(m(`اكتب اسمك الثلاثي`,`Type your full name`),cn(`tname2`))}<button type="button" class="lnk" data-act="tunpick">${m(`ابحث عن اسمي في القائمة`,`Search for my name in the list`)}</button>`:e?`<div class="f"><span>${m(`اسم المعلم`,`Teacher name`)}</span><div class="tpicked"><div><div class="b">${h(e)}</div>${t&&t.subject?`<span class="chip">${h(de(t.subject))}</span>`:``}</div>${W(`tunpick`,m(`تغيير`,`Change`),{cls:`s g`})}</div></div>`:`${V(m(`اسم المعلم`,`Teacher name`),`<input type="search" data-f="tq" autocomplete="off" value="${h(B(`tq`))}" placeholder="${h(m(`اكتب حرفين من اسمك أو مادتك`,`Type 2 letters of your name or subject`))}" aria-controls="tqres">`)}<div class="tlist" id="tqres" aria-live="polite">${Rn()}</div><button type="button" class="lnk" data-act="tother">${m(`اسمي غير موجود في القائمة`,`My name is not in the list`)}</button>`}let Bn=e=>`<button type="button" class="lnk forgot" data-act="forgot">${e}</button>`;R.forgot=()=>J(()=>`${Z(m(`نسيت الرمز؟`,`Forgot your code?`))}<div class="helpbox col"><p>${m(`لا نرسل الرمز عبر الموقع حفاظًا على الخصوصية. اطلبه ممن أعطاك إياه:`,`For privacy, codes are not sent through the site. Ask the person who gave it to you:`)}</p>
  <ul><li>${m(`رمز المعلمين: من قسم التربية الخاصة.`,`Teacher code: from the special education department.`)}</li><li>${m(`رمز ولي الأمر: اسأل معلم التربية الخاصة في المدرسة، وسيعطيك الرمز.`,`Parent code: ask the special education teacher at the school, who will give it to you.`)}</li></ul>
  
  <div class="row" style="justify-content:flex-end">${W(`close`,m(`حسنًا`,`OK`),{cls:`p`})}</div></div>`);function Vn(){let e=Fn(),t={t:`${l?`${zn()}${V(m(`رمز دخول المعلمين`,`Teacher sign-in code`),`<input type="password" inputmode="numeric" class="ltr" data-f="tcode" autocomplete="off" value="${h(B(`tcode`))}">`)}`:V(m(`رمزك الشخصي (6 أرقام من معلم التربية الخاصة)`,`Your personal code (6 digits from the special education teacher)`),`<input type="password" inputmode="numeric" maxlength="6" class="ltr" data-f="tcode" autocomplete="off" value="${h(B(`tcode`))}">`)}${Bn(m(`نسيت الرمز؟`,`Forgot your code?`))}${W(`loginT`,m(`دخول المعلم`,`Enter as teacher`),{cls:`p`})}`,s:`${De?V(m(`اسمك كما يظهر في السجلات`,`Your name as shown in records`),`<input type="text" data-f="sname" value="${h(B(`sname`,f.get(`sname`,``)))}">`)+V(m(`رمز الحماية`,`Security code`),`<input type="password" class="ltr" data-f="spw" autocomplete="off" value="${h(B(`spw`))}">`)+(l&&!u?`<p class="xs mut">${m(`لم تُحدَّد كلمة مرور بعد: أول كلمة مرور تُدخلها (6 أحرف على الأقل) تصبح كلمة مرور معلمي التربية الخاصة، ويمكن تغييرها من الإعدادات.`,`No password has been set yet: the first password you enter (at least 6 characters) becomes the special education password. You can change it in Settings.`)}</p>`:``)+W(`loginS`,m(`دخول معلم التربية الخاصة`,`Enter as special education teacher`),{cls:`p`}):`<div class="note">${m(`هذه الواجهة متاحة لمالك المنصة ومن يمنحه صلاحية «محرر» فقط.`,`This interface is open only to the platform owner and people given the Editor role.`)}</div>`}</div>`,p:`${V(m(`رمز الدخول الذي استلمته من معلم التربية الخاصة`,`Access code you received from the special education teacher`),`<input type="text" inputmode="numeric" class="ltr" data-f="pcode" value="${h(B(`pcode`))}">`)}${Bn(m(`لم يصلك الرمز أو نسيته؟`,`Did not get your code, or forgot it?`))}${W(`loginP`,m(`دخول ولي الأمر`,`Enter as parent`),{cls:`p`})}`};return`<div class="login"><div class="lbar"><div class="lbrand"><b>${m(`دعم`,`Daam`)}</b><span>| ${m(`مجمع زايد التعليمي – سهيلة`,`Zayed Education Complex – Suhaila`)}</span></div>${En()}</div>
  <div class="lhero"><h1>${m(`أهلًا بك، من أنت؟`,`Welcome. Who are you?`)}</h1><p>${m(`اختر بطاقتك ثم أدخل الرمز. خطوتان فقط.`,`Choose your card, then type your code. Just two steps.`)}</p></div>
  ${Oe?`<div class="note">${m(`قاعدة البيانات المشتركة غير متاحة في هذا العرض؛ تعمل المنصة مؤقتًا بدون حفظ.`,`The shared database is not available in this view; the platform is running without saving.`)}</div>`:``}
  <div id="puberr">${st?Ln():``}</div>
  <div class="lgrid"><div class="rcards" role="tablist" aria-label="${m(`اختر صفتك`,`Choose who you are`)}">${Pn.map(([t,n,r,i,a,o,s])=>`<button type="button" role="tab" id="lr_${t}" aria-controls="lpanel" aria-selected="${t===e}" data-act="lrole" data-r="${t}">${D(r)}<span><b>${h(m(i,a))}</b><small>${h(m(o,s))}</small></span></button>`).join(``)}</div>
  <div class="card col lform" role="tabpanel" id="lpanel" aria-labelledby="lr_${e}">${t[e]}</div></div>
  </div>`}async function Hn(e){let t=d(`#app [data-act^="login"]`),n=t&&t.innerHTML;if(t){if(t.disabled)return;t.disabled=!0,t.textContent=m(`جارٍ الدخول…`,`Signing in…`)}try{let t=await dt(rt(`login`,e),2e4);k={role:t.session.role,name:t.session.name,code:t.session.code},f.set(`session`,k),Rt=null,it=``,Tt(),k.role===`s`&&(u=!0),await ot(!0),wn(`home`),ie()}catch(e){t&&t.isConnected&&(t.disabled=!1,t.innerHTML=n),e&&(e.code===`network`||e.code===`server`)?bn(h(m(`تعذّر الوصول إلى منصة دعم. تحقّق من اتصال الإنترنت وحاول مرة أخرى.`,`Daam could not be reached. Check your internet connection and try again.`)),`err`):F(e)}}R.retryPublic=()=>{st=!1,lt(),pt()},R.loginT=()=>{if(!l){let e=String(B(`tcode`)||``).trim();return e?Hn({role:`t`,password:e}):q(`اكتب رمزك الشخصي.`,`Type your personal code.`)}let e=B(`tname`);if(e===`__other`&&(e=String(B(`tname2`)).trim().replace(/\s+/g,` `)),!e||e.length<3)return q(`اختر اسمك من القائمة أو اكتبه.`,`Choose your name from the list or type it.`);let t=String(B(`tcode`)||``).trim();return t?Hn({role:`t`,name:e,password:t}):q(`اكتب رمز دخول المعلمين.`,`Type the teacher sign-in code.`)},R.loginS=()=>{let e=String(B(`sname`)||f.get(`sname`,``)).trim();return e.length<3?q(`اكتب اسمك ليظهر في سجل الإجراءات.`,`Type your name so it appears in the action log.`):(f.set(`sname`,e),Hn({role:`s`,name:e,password:String(B(`spw`))}))},R.loginP=()=>{let e=String(B(`pcode`)).trim();return e?Hn({role:`p`,code:e}):q(`رمز الدخول غير صحيح. تواصل مع معلم التربية الخاصة.`,`The access code is not correct. Contact the special education teacher.`)};let Un=e=>[...O.schedules.values()].filter(t=>t.teacher===k.name&&(!e||t.year===e)),Wn=e=>Ut(e).filter(e=>e.teacher===k.name);z.t.home=()=>{let e=j(),t=Wn(e),n=e=>t.filter(t=>e===`revision`?[`revision`,`resub`].includes(L(t)):L(t)===e).length,r=An(6);return`${G(`لوحة التحكم`,`Dashboard`,m(`مرحبًا، `,`Welcome, `)+k.name)}${dn()}
  ${Kn()}
  ${_n([[Un(e).length,m(`اختبارات جدولتها`,`Exams scheduled`),`gold`,{view:`sched`}],[t.length,m(`اختبارات رفعتها`,`Exams uploaded`),`pri`,{view:`log`,st:`all`}],[n(`received`),m(`تم استلامها`,`Received`),`blue`,{view:`log`,st:`received`}],[n(`review`),m(`قيد المراجعة`,`Under review`),`violet`,{view:`log`,st:`review`}],[n(`revision`),m(`تحتاج إلى تعديل`,`Need revision`),`red`,{view:`log`,st:`revision`}],[n(`ready`),m(`جاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`),`green`,{view:`log`,st:`ready`}]])}
  <div class="row">${W(`go`,m(`جدولة اختبار تكويني`,`Schedule a formative exam`),{cls:`p`,ic:`cal`,d:{view:`sched`}})}${W(`go`,m(`رفع اختبار نهاية الفصل`,`Upload a final exam`),{ic:`up`,d:{view:`upload`}})}${W(`go`,m(`رفع مذكرة لطالب`,`Upload notes for a student`),{ic:`book`,d:{view:`memos`}})}</div>
  <div class="card"><h2>${m(`آخر الإشعارات والتحديثات`,`Latest notifications and updates`)}</h2>${r?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${r}</div>`:`<p class="mut">${m(`ستظهر هنا تحديثات معلم التربية الخاصة على اختباراتك وجدولاتك.`,`Updates from the special education teacher on your exams and schedules will appear here.`)}</p>`}</div>`};function Gn(){let e=Ne(),t=Pe(),n=[],r=new Date().toISOString().slice(0,10),i=new Date(Date.now()+6048e5).toISOString().slice(0,10);return Wn(e).filter(e=>L(e)===`revision`).forEach(e=>n.push({k:`orange`,ic:`edit`,t:m(`عدّل الاختبار وأعد رفعه: `,`Revise and re-upload the exam: `)+x(e.subject)+` — `+Qe(e),b:W(`reup`,m(`إعادة الرفع`,`Re-upload`),{cls:`s p`,ic:`up`,d:{id:e.id}})})),N().filter(e=>e.active!==!1).forEach(r=>Gt(r.id,e,t).forEach(i=>{Yt(r,i,e,t)!==k.name||Kt(r,i,e,t)||n.push({k:`gold`,ic:`up`,t:m(`ارفع اختبار نهاية الفصل: `,`Upload the final exam: `)+x(i)+` — `+r.name+` (`+C(t)+`)`,b:W(`todoUp`,m(`رفع`,`Upload`),{cls:`s p`,ic:`up`,d:{sid:r.id,sj:i,sem:t}})})})),N().filter(e=>e.active!==!1).forEach(r=>$n(r.id,e).forEach(i=>{Qn(r.id,e)&&er(r.id,i,e,t)===k.name&&!Zn(r.id,i,e,t)&&n.push({k:`violet`,ic:`book`,t:m(`ارفع مذكرة المراجعة: `,`Upload the review notes: `)+x(i)+` — `+r.name+` (`+C(t)+`)`,b:W(`memoOpen`,m(`رفع`,`Upload`),{cls:`s p`,ic:`up`,d:{sid:r.id,sj:i,sem:t}})})})),[...O.partners.values()].filter(e=>e.status===`approved`).sort((e,t)=>e.date<t.date?-1:1).forEach(e=>n.push({k:`green`,ic:`users`,t:m(`نفّذ الشراكة وارفع 3 صور: `,`Carry out the partnership and upload 3 photos: `)+Mt(e.type,e.title)+` — `+P(e.studentId)+` — `+g(e.date),b:W(`partDoneOpen`,m(`رفع الصور`,`Upload photos`),{cls:`s p`,ic:`up`,d:{id:e.id}})})),k.role===`t`&&[...O.loans.values()].sort((e,t)=>e.from<t.from?-1:1).forEach(e=>{let t=gi(e),r=W(`go`,m(`فتح`,`Open`),{cls:`s`,d:{view:`lib`}});t===`late`&&n.push({k:`red`,ic:`lib`,t:m(`متأخر: أرجع الأدوات المستعارة إلى التربية الخاصة (كان الموعد `,`Overdue: return the borrowed tools to special education (due `)+g(e.to)+`)`,b:r}),t===`approved`&&n.push({k:`blue`,ic:`lib`,t:m(`طلب الاستعارة معتمد: استلم الأدوات من التربية الخاصة — `,`Loan approved: collect the tools from special education — `)+g(e.from),b:r}),[`out`,`returned`].includes(e.status)&&!e.docAt&&n.push({k:`green`,ic:`up`,t:m(`وثّق استخدام الأدوات المستعارة بالصور: `,`Document the use of the borrowed tools with photos: `)+e.items.map(e=>e.name).join(`، `),b:W(`loanDocOpen`,m(`رفع الصور`,`Upload photos`),{cls:`s p`,ic:`up`,d:{id:e.id}})})}),Un(e).filter(e=>e.date>=r&&e.date<=i).sort((e,t)=>e.date<t.date?-1:1).forEach(e=>n.push({k:`blue`,ic:`cal`,t:m(`اختبار تكويني قادم: `,`Upcoming formative exam: `)+x(e.subject)+` — `+S(e.grade,e.section)+` — `+g(e.date)+` — `+T(_e,Xt(e)),b:W(`go`,m(`فتح`,`Open`),{cls:`s`,d:{view:`sched`}})})),n}function Kn(){let e=Gn();return`<div class="card"><h2>${m(`مطلوب منك الآن`,`Required from you now`)}${e.length?` <span class="bd c-amber">${e.length}</span>`:``}</h2>${e.length?`<div class="col" style="gap:8px">${e.map(e=>`<div class="row sp" style="border:1px solid var(--line);border-inline-start:4px solid var(--${e.k});border-radius:10px;padding:8px 12px"><span class="row" style="gap:8px">${D(e.ic)}<span>${h(e.t)}</span></span>${e.b}</div>`).join(``)}</div>`:`<p class="mut">${m(`لا يوجد ما يتطلب إجراءً منك الآن. ستظهر هنا الاختبارات المطلوبة منك وطلبات التعديل والاختبارات التكوينية القريبة.`,`Nothing needs your action right now. Exams assigned to you, revision requests and upcoming formative exams will appear here.`)}</p>`}</div>`}R.todoUp=e=>{wn(`upload`,{sem:+e.sem,semView:`upload`}),R.xUpOpen({sid:e.sid,sj:e.sj})},z.t.sched=()=>{let e=j(),t=M(),n=A.edit,r=Un(e).filter(e=>+e.sem===t).sort((e,t)=>e.date<t.date?1:-1).map(e=>{let t=Xt(e);return[h(w(e.type)),h(x(e.subject)),h(S(e.grade,e.section)),g(e.date),h(me(e.period)),E(_e,t),h(e.notes||`—`),`<span class="xs mut">${_(e.at)}</span>`,`<div class="row">${W(`schedEdit`,m(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{id:e.id}})}${W(`schedDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]});return`${G(`جدولة الاختبارات التكوينية | Formative Exam Scheduling`,`Formative Exam Scheduling | جدولة الاختبارات التكوينية`)}${dn()}${gn()}
  <div class="card col"><h2>${n?m(`تعديل الجدولة`,`Edit schedule`):m(`جدولة جديدة`,`New schedule`)} — ${h(C(t))}</h2><div class="fg">
  ${V(m(`نوع الاختبار`,`Exam type`),sn(`type`,H.xt()))}${V(m(`تاريخ الاختبار`,`Exam date`),cn(`date`,`date`))}${V(m(`المادة`,`Subject`),sn(`subject`,H.subj()))}
  ${V(m(`الصف`,`Grade`),sn(`grade`,H.grade(),{re:!0}))}${V(m(`الشعبة`,`Section`),sn(`section`,H.sec(),{re:!0}))}${V(m(`الحصة`,`Period`),sn(`period`,H.per()))}
  ${V(m(`ملاحظات (اختياري)`,`Notes (optional)`),ln(`notes`),`w`)}</div>
  ${B(`grade`)&&B(`section`)?(()=>{let e=Je(B(`grade`),B(`section`));return`<p class="sm ${e.length?`note`:`mut`}">${e.length?m(`طلاب التربية الخاصة في هذه الشعبة: `,`Special education students in this class: `)+e.map(e=>h(e.name)+(e.sped?` <span class="xs mut">(${m(`أ. `,``)}${h(Ge(e.sped))})</span>`:``)).join(`، `):m(`لا يوجد طلاب تربية خاصة في هذه الشعبة.`,`No special education students in this class.`)}</p>`})():``}
  <div class="row">${W(`schedSave`,n?m(`حفظ التعديل`,`Save changes`):m(`إرسال الجدولة | Submit Schedule`,`Submit Schedule | إرسال الجدولة`),{cls:`p`,ic:`check`})}${n?W(`schedCancel`,m(`إلغاء`,`Cancel`)):``}</div></div>
  <h2>${m(`جدولاتي في هذا الفصل`,`My schedules this semester`)}</h2>
  ${U([m(`نوع الاختبار`,`Exam type`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`التاريخ`,`Date`),m(`الحصة`,`Period`),m(`الحالة`,`Status`),m(`ملاحظات`,`Notes`),m(`أُرسلت`,`Sent`),m(`الإجراءات`,`Actions`)],r,m(`لم ترسل أي جدولة في هذا الفصل بعد.`,`You have not submitted any schedule this semester yet.`))}`},R.schedEdit=e=>{let t=O.schedules.get(e.id);t&&(A.edit=e.id,A.sem=t.sem,A.f={type:t.type,date:t.date,subject:t.subject,grade:t.grade,section:t.section,period:t.period,notes:t.notes},$(),window.scrollTo(0,0))},R.schedCancel=()=>{A.edit=null,A.f={},$()},R.schedDel=e=>Q(m(`حذف هذه الجدولة نهائيًا؟ سيصل إشعار لمعلم التربية الخاصة.`,`Delete this schedule permanently? The special education teacher will be notified.`),async()=>{await I(`schedDel`,{id:e.id}),A.edit===e.id&&(A.edit=null,A.f={}),K(`حُذفت الجدولة وأُشعر معلم التربية الخاصة.`,`Schedule deleted and the special education teacher was notified.`)},m(`حذف`,`Delete`)),R.schedSave=async()=>{let e=A.f,t=j(),n=M();if(!e.type||!e.date||!e.subject||!e.grade||!e.section||!e.period)return q(`أكمل جميع الحقول: النوع، التاريخ، المادة، الصف، الشعبة، الحصة.`,`Complete all fields: type, date, subject, grade, section and period.`);let r={year:t,sem:n,type:e.type,date:e.date,subject:e.subject,grade:+e.grade,section:+e.section,period:+e.period,notes:String(e.notes||``).trim()},i=Un(t).find(e=>e.id!==A.edit&&+e.sem===n&&e.type===r.type&&e.subject===r.subject&&+e.grade===r.grade&&+e.section===r.section),a=async()=>{let e=A.edit;await I(`schedSave`,e?{...r,id:e}:r),e?K(`تم حفظ تعديل الجدولة وإشعار معلم التربية الخاصة.`,`Schedule changes saved and the special education teacher was notified.`):K(`أُرسلت الجدولة إلى معلم التربية الخاصة. الحالة: جديدة.`,`Schedule sent to the special education teacher. Status: New.`),A.edit=null,A.f={},$()};if(i)return Q(m(`سبق أن أرسلت جدولة لنفس الاختبار والمادة والصف والشعبة في هذا الفصل. هل تريد إرسال جدولة أخرى؟`,`You already submitted a schedule for the same exam, subject, grade and section this semester. Submit another one?`),a,m(`إرسال على أي حال`,`Submit anyway`));try{await a()}catch(e){F(e)}};let qn=[`pdf`,`docx`,`pptx`],Jn=[`pdf`,`docx`,`png`,`jpg`,`jpeg`];function Yn(e,t,n,r){let i=Wn(n).find(n=>+n.sem===r&&n.subject===t&&String(n.studentId)===String(e.id));if(i)return{kind:`mine`,x:i,st:L(i)};let a=[...O.xtaken.values()].find(i=>i.year===n&&+i.sem===r&&i.subject===t&&String(i.studentId)===String(e.id));if(a)return{kind:`other`,x:a,st:a.status};let o=Wn(n).find(n=>+n.sem===r&&n.subject===t&&n.studentId==null&&+n.grade==+e.grade&&+n.section==+e.section)||[...O.xtaken.values()].find(i=>i.year===n&&+i.sem===r&&i.subject===t&&i.studentId==null&&+i.grade==+e.grade&&+i.section==+e.section);return o?{kind:o.status?`other`:`mine`,x:o,st:o.status||L(o),section:!0}:{kind:`none`}}z.t.upload=()=>{if(!pn())return mn([`رفع اختبارات نهاية الفصول`,`Final Exam Upload`],m(`اضغط لرفع اختبارات نهاية هذا الفصل`,`Tap to upload this semester’s final exams`));let e=j(),t=M(),n=B(`fsj`),r=B(`fgr`),i=N().filter(e=>e.active!==!1&&(!r||+e.grade==+r)).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(r=>{let i=Gt(r.id,e,t).filter(e=>!n||e===n);if(n&&!i.length)return``;let a=i.map(n=>{let i=Yn(r,n,e,t),a=i.kind===`other`?i.x.teacher:``,o=i.kind===`none`?`no`:i.st===`ready`?`ap`:`ok`,s=i.kind===`none`?m(`لم يُرفع — اضغط للرفع`,`Not uploaded — tap to upload`):(i.kind===`mine`?m(`رفعته أنت`,`Uploaded by you`):m(`رفعه: `,`Uploaded by: `)+a)+(i.section?m(` (ملف الشعبة)`,` (section file)`):``)+` — `+T(ge,i.st),c=i.kind===`none`?`xUpOpen`:i.kind===`mine`?`go`:``;return`<button class="tile ${o}"${c?` data-act="${c}"`:` disabled style="cursor:default"`} data-sid="${r.id}" data-sj="${n}" data-view="log">${D(i.kind===`none`?`up`:`check`)}<span>${h(x(n))}</span><span class="xs">${h(s)}</span></button>`}).join(``);return`<div class="card"><h3>${h(r.name)}</h3><p class="sm mut">${h(S(r.grade,r.section))}</p>${Ke(r)}<div class="tiles">${a||`<span class="sm mut" style="grid-column:1/-1">${m(`لم يحدد معلم التربية الخاصة الاختبارات المطلوبة لهذا الطالب في هذا الفصل بعد.`,`The special education teacher has not set the required exams for this student this semester yet.`)}</span>`}</div></div>`}).join(``);return`${G(`رفع اختبارات نهاية الفصول | Final Exam Upload`,`Final Exam Upload | رفع اختبارات نهاية الفصول`,m(`اختبار مستقل لكل طالب: اضغط على المادة تحت اسم الطالب الذي تدرّسه لرفع الاختبار المُعدّ له. ما رفعه معلم آخر يظهر باسمه.`,`One exam per student: tap the subject under the name of a student you teach to upload the exam prepared for them. Exams another teacher uploaded show their name.`))}${hn()}
  <div class="card"><div class="fg">${V(m(`المادة`,`Subject`),sn(`fsj`,H.subj(),{re:!0,ph:m(`كل المواد`,`All subjects`)}))}${V(m(`الصف`,`Grade`),sn(`fgr`,H.grade(),{re:!0,ph:m(`كل الصفوف`,`All grades`)}))}</div></div>
  ${i.trim()?`<div class="sgrid">${i}</div>`:`<div class="empty">${m(`لا يوجد طلاب مطابقون لهذه التصفية.`,`No students match this filter.`)}</div>`}`},R.xUpOpen=e=>{A.xup={sid:e.sid,sj:e.sj,sem:M(),year:j()},A.files.exam=null,A.f.xnotes=``,J(()=>{let e=A.xup;return`${Z(m(`رفع اختبار نهاية الفصل — `,`Upload final exam — `)+x(e.sj)+` — `+P(e.sid))}<p class="sm mut">${h(C(e.sem)+` — `+e.year)}</p>
  <div class="f w"><span>${m(`ملف الاختبار`,`Exam file`)}</span>${un(`exam`,`.pdf,.docx,.pptx`,m(`PowerPoint أو PDF أو Word حتى 20 ميجابايت`,`PowerPoint, PDF or Word up to 20 MB`))}</div>
  ${V(m(`ملاحظات (اختياري)`,`Notes (optional)`),ln(`xnotes`),`w`)}
  <div class="row" style="justify-content:flex-end">${W(`examUp`,A.busy?m(`جارٍ الرفع…`,`Uploading…`):m(`رفع الاختبار`,`Upload exam`),{cls:`p`,ic:`up`,dis:A.busy})}</div>`})},R.examUp=async()=>{let e=A.xup,t=A.files.exam;if(e){if(!t)return q(`اختر ملف الاختبار.`,`Choose the exam file.`);A.busy=!0,X();try{let n=await vt(t,qn,`exam`);await I(`examUp`,{year:e.year,sem:+e.sem,subject:e.sj,sid:+e.sid,notes:String(A.f.xnotes||``).trim(),fileId:n}),A.busy=!1,A.xup=null,Y(),K(`تم رفع الاختبار بنجاح. الحالة: بانتظار الاستلام.`,`Exam uploaded successfully. Status: Awaiting Receipt.`),$()}catch(e){A.busy=!1,X(),F(e)}}},z.t.log=()=>{let e=j(),t=A.st||`all`,n=Wn(e).filter(e=>t===`all`||(t===`revision`?[`revision`,`resub`].includes(L(e)):L(e)===t)).sort((e,t)=>e.at<t.at?1:-1).map(e=>{let t=L(e),n=O.xrev.get(e.id)||{};return[h(C(e.sem)),h(w(`final`)),h(x(e.subject)),h(Qe(e)),`—`,g(Ht(e).at),E(ge,t),h(n.comment||`—`),`<div class="row">${Mn(Ht(e).file)}${W(`examHist`,m(`السجل`,`History`),{cls:`s`,ic:`clock`,d:{id:e.id}})}${[`revision`,`resub`].includes(t)?W(`reup`,m(`إعادة رفع الاختبار بعد التعديل | Re-upload Revised Exam`,`Re-upload Revised Exam`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``}</div>`]}),r=t===`all`?Un(e).sort((e,t)=>e.date<t.date?1:-1).map(e=>[h(C(e.sem)),h(w(e.type)),h(x(e.subject)),h(S(e.grade,e.section)),g(e.date),`—`,E(_e,Xt(e)),`—`,W(`go`,m(`فتح الجدولة`,`Open scheduling`),{cls:`s`,d:{view:`sched`}})]):[],i=[[`all`,m(`الكل`,`All`)],...[`awaiting`,`received`,`review`,`revision`,`ready`].map(e=>[e,T(ge,e)])];return`${G(`سجل الاختبارات`,`Exam Log`,m(`كل ما رفعته أو جدولته، مع حالته وآخر ملاحظات معلم التربية الخاصة.`,`Everything you uploaded or scheduled, with its status and the latest review comments.`))}
  <div class="row sp">${dn()}<div class="row">${i.map(([e,n])=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${h(n)}</button>`).join(``)}</div></div>
  ${U([m(`الفصل الدراسي`,`Semester`),m(`نوع الاختبار`,`Exam type`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`تاريخ الاختبار`,`Exam date`),m(`تاريخ الرفع`,`Uploaded`),m(`الحالة`,`Status`),m(`آخر ملاحظات معلم التربية الخاصة`,`Latest review comments`),m(`الإجراءات`,`Actions`)],[...n,...r],m(`لا توجد اختبارات مطابقة.`,`No matching exams.`))}`};function Xn(e){let t=O.xrev.get(e.id)||{},n=[];return e.versions.forEach(e=>n.push({at:e.at,html:`<span class="b">${e.v===1?m(`رفع النسخة الأولى`,`First version uploaded`):m(`رفع نسخة معدلة رقم `,`Revised version uploaded, no. `)+e.v}</span> — ${h(e.by)}${e.withdrawn?` <span class="bd c-gray">${m(`سحبها المعلم`,`Withdrawn by teacher`)}</span>`:``}<div class="row" style="margin-top:4px">${yn(e.file)}${Mn(e.file)}</div>${e.notes?`<div class="sm mut">${h(e.notes)}</div>`:``}`})),(t.history||[]).forEach(e=>n.push({at:e.at,html:`${E(ge,e.status)} — ${h(e.by)} <span class="xs mut">(${m(`النسخة`,`version`)} ${e.ver})</span>${e.comment?`<div class="sm">${m(`الملاحظات: `,`Comments: `)}${h(e.comment)}</div>`:``}`})),n.sort((e,t)=>e.at<t.at?-1:1),`<ul class="tl">${n.map(e=>`<li><div class="xs mut">${_(e.at)}</div>${e.html}</li>`).join(``)}</ul>`}R.examHist=e=>{let t=O.exams.get(e.id);t&&J(()=>`${Z(m(`سجل مراجعة الاختبار`,`Exam review history`)+` — `+x(t.subject)+` — `+Qe(t))}${Xn(t)}`)},R.reup=e=>{A.reupId=e.id,A.files.re=null,A.f.renotes=``,A.f.rewd=!1,J(()=>{let e=O.exams.get(A.reupId),t=O.xrev.get(A.reupId)||{};return`${Z(m(`إعادة رفع الاختبار بعد التعديل`,`Re-upload revised exam`))}${t.comment?`<div class="note"><b>${m(`التعديلات المطلوبة: `,`Requested changes: `)}</b>${h(t.comment)}</div>`:``}<p class="sm mut">${h(x(e.subject))} — ${h(C(e.sem))} — ${h(Qe(e))}</p>${un(`re`,`.pdf,.docx,.pptx`,m(`اختر النسخة المعدلة (PowerPoint أو PDF أو Word)`,`Choose the revised version (PowerPoint, PDF or Word)`))}${V(m(`ملاحظات للمراجع (اختياري)`,`Notes for the reviewer (optional)`),ln(`renotes`))}<label class="chk ${A.f.rewd?`on`:``}"><input type="checkbox" data-f="rewd" data-re="1"${A.f.rewd?` checked`:``}>${m(`سحب النسخة السابقة من العرض (تبقى محفوظة في سجل الأرشيف)`,`Withdraw the previous version from view (it stays in the archive log)`)}</label><div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`reupSave`,m(`رفع النسخة المعدلة`,`Upload revised version`),{cls:`p`,ic:`up`})}</div>`})},R.reupSave=async(e,t)=>{let n=O.exams.get(A.reupId),r=A.files.re;if(n){if(!r)return q(`اختر ملف النسخة المعدلة.`,`Choose the revised file.`);t.disabled=!0;try{let e=await vt(r,qn,`exam`);await I(`examReup`,{id:n.id,fileId:e,notes:String(A.f.renotes||``).trim(),withdraw:!!A.f.rewd}),Y(),K(`تم رفع النسخة المعدلة وإشعار معلم التربية الخاصة.`,`Revised version uploaded and the special education teacher was notified.`),$()}catch(e){t.disabled=!1,F(e)}}};let Zn=(e,t,n,r)=>{for(let i of O.memos.values())if(String(i.studentId)===String(e)&&i.subject===t&&i.year===n&&+(i.sem||1)==+r)return i;return null},Qn=(e,t)=>O.mreq.get(t+`_`+e),$n=(e,t)=>{let n=Qn(e,t);return n?b.filter(e=>n.subjects.includes(e)):b},er=(e,t,n,r)=>{let i=Le(e);return i?Yt(i,t,n,r):``},tr=(e,t,n)=>{let r=$n(e,t);return b.filter(i=>r.includes(i)||Zn(e,i,t,n))};function nr(e){let t=j(),n=M(),r=N();return r.length?`<div class="sgrid">${r.map(r=>`<div class="card"><h3>${h(r.name)}</h3><p class="sm mut">${h(S(r.grade,r.section))}</p>${Ke(r)}<div class="tiles">${tr(r.id,t,n).map(i=>{let a=Zn(r.id,i,t,n),o=a&&(O.mrev.get(a.id)||{}).approved,s=er(r.id,i,t,n),c=k.role===`t`&&s===k.name;return`<button${c&&!a?` style="outline:2px solid var(--amber);outline-offset:-2px"`:``} class="tile ${a?o?`ap`:`ok`:`no`}" data-act="${e}" data-sid="${r.id}" data-sj="${i}">${D(a?`check`:`up`)}<span>${h(x(i))}</span><span class="xs">${a?o?m(`معتمدة ومتاحة لولي الأمر`,`Approved, shared with parent`):m(`تم الرفع`,`Uploaded`):Qn(r.id,t)?m(`مطلوبة — لم تُرفع`,`Required — not uploaded`):m(`لم تُرفع مذكرة`,`No notes uploaded`)}</span>${s?`<span class="xs" style="opacity:.8">${c?m(`مطلوبة منك`,`Required from you`):m(`المسؤول: `,`Responsible: `)+h(s)}</span>`:``}</button>`}).join(``)||`<span class="sm mut" style="grid-column:1/-1">${m(`لا توجد مذكرات مطلوبة لهذا الطالب.`,`No notes are required for this student.`)}</span>`}</div></div>`).join(``)}</div>`:`<div class="empty">${m(`لا يوجد طلاب مسجلون بعد. يضيفهم معلم التربية الخاصة من قسم «الطلاب وأولياء الأمور».`,`No students registered yet. The special education teacher adds them under “Students & Parents”.`)}</div>`}z.t.memos=()=>pn()?`${G(`رفع المذكرات`,`Upload Notes`,m(`اضغط على المادة تحت اسم الطالب لرفع مذكرته لهذا الفصل.`,`Tap a subject under a student’s name to upload that student’s notes for this semester.`))}${hn()}${nr(`memoOpen`)}`:mn([`رفع المذكرات`,`Upload Notes`],m(`اضغط لرفع مذكرات هذا الفصل`,`Tap to upload this semester’s notes`));function rr(e,t,n){let r=j(),i=A.memo&&A.memo.sem||M(),a=Zn(e,t,r,i),o=a?a.versions:[],s=a&&(O.mrev.get(a.id)||{}).approved;return`${Z(x(t)+` — `+P(e)+` — `+C(i))}
  ${a?`<div class="col" style="gap:8px">${o.slice().reverse().map((e,t)=>`<div class="card" style="padding:12px"><div class="row sp">${yn(e.file,t===0?` <span class="bd c-green">${m(`الحالية`,`Current`)}</span>`:` <span class="bd c-gray">${m(`نسخة سابقة`,`Earlier version`)}</span>`)}<div class="row">${Mn(e.file)}</div></div><div class="xs mut">${m(`رفعها: `,`Uploaded by: `)}${h(e.teacher)} — ${_(e.at)}</div></div>`).join(``)}</div>`:`<div class="empty">${m(`لم تُرفع مذكرة لهذه المادة بعد.`,`No notes uploaded for this subject yet.`)}</div>`}
  ${n?`<h3>${a?m(`رفع نسخة جديدة`,`Upload a new version`):m(`رفع المذكرة`,`Upload notes`)}</h3>${un(`memo`,`.pdf,.docx,.png,.jpg,.jpeg`,m(`PDF أو Word أو صورة`,`PDF, Word or image`))}<div class="row" style="justify-content:flex-end">${W(`memoSave`,m(`رفع المذكرة`,`Upload notes`),{cls:`p`,ic:`up`})}</div>`:a?`<div class="row sp"><span>${s?`<span class="bd c-blue">${m(`معتمدة ومتاحة لولي الأمر`,`Approved and shared with the parent`)}</span>`:`<span class="bd c-green">${m(`تم الرفع — لم تُعتمد بعد`,`Uploaded — not approved yet`)}</span>`}</span>${W(`memoApprove`,s?m(`إلغاء الاعتماد`,`Withdraw approval`):m(`اعتماد وإتاحة لولي الأمر`,`Approve and share with parent`),{cls:s?``:`p`,ic:`check`})}</div><div class="row" style="justify-content:flex-end">${W(`memoDel`,m(`حذف المذكرة نهائيًا`,`Delete these notes permanently`),{cls:`s d`,ic:`trash`})}</div>`:``}`}R.memoOpen=e=>{A.memo={sid:e.sid,sj:e.sj,sem:+(e.sem||M())},A.files.memo=null,J(()=>rr(A.memo.sid,A.memo.sj,k.role===`t`))},R.memoSave=async(e,t)=>{let{sid:n,sj:r,sem:i}=A.memo,a=A.files.memo,o=j();if(!a)return q(`اختر ملف المذكرة.`,`Choose the notes file.`);t.disabled=!0;try{await I(`memoSave`,{sid:n,sj:r,year:o,sem:i,fileId:await vt(a,Jn,`memo`)}),A.files.memo=null,K(`تم رفع المذكرة وإشعار معلم التربية الخاصة.`,`Notes uploaded and the special education teacher was notified.`),X(),$()}catch(e){t.disabled=!1,F(e)}},z.t.support=()=>{let e=[...O.requests.values()].filter(e=>e.teacher===k.name).sort((e,t)=>e.at<t.at?1:-1).slice(0,40);return`${G(`طلبات الدعم الفوري`,`Instant Support Requests`,m(`اختر نوع الطلب من بطاقة الطالب ليصل تنبيه فوري لمعلم التربية الخاصة.`,`Pick a request type on the student card to alert the special education teacher at once.`))}
  <div class="sgrid">${N().map(e=>`<div class="card"><h3>${h(e.name)}</h3><p class="sm mut">${h(S(e.grade,e.section))}</p>${Ke(e)}<div class="rq">${Object.keys(ve).map(t=>`<button class="c-${ve[t][2]}" data-act="reqNew" data-sid="${e.id}" data-rt="${t}">${h(T(ve,t))}</button>`).join(``)}</div></div>`).join(``)||`<div class="empty">${m(`لا يوجد طلاب مسجلون بعد.`,`No students registered yet.`)}</div>`}</div>
  <h2>${m(`طلباتي`,`My requests`)}</h2>${U([m(`النوع`,`Type`),m(`الطالب`,`Student`),m(`الملاحظة`,`Note`),m(`أُرسل`,`Sent`),m(`الحالة`,`Status`),m(`الإجراء والنتيجة`,`Action and outcome`)],e.map(e=>{let t=O.rstat.get(e.id)||{};return[E(ve,e.type),h(P(e.studentId)),h(e.note||`—`),_(e.at),E(ye,Zt(e)),h([t.action,t.outcome].filter(Boolean).join(` — `)||`—`)]}),m(`لم ترسل أي طلب بعد.`,`You have not sent any request yet.`))}`},R.reqNew=e=>{A.rq=e,A.f.rqnote=``,J(()=>`${Z(T(ve,A.rq.rt)+` — `+P(A.rq.sid))}${V(m(`ملاحظة (اختياري)`,`Note (optional)`),ln(`rqnote`,m(`مثال: الاختبار في الحصة الثالثة — قاعة 12`,`Example: the exam is in period 3 — room 12`)))}<div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`reqSend`,m(`إرسال الطلب`,`Send request`),{cls:`p`})}</div>`)},R.reqSend=async()=>{let{sid:e,rt:t}=A.rq,n=String(A.f.rqnote||``).trim();try{await I(`reqNew`,{sid:e,rt:t,note:n}),Y(),K(`أُرسل الطلب. ستصلك رسالة عند الاستلام.`,`Request sent. You will be notified when it is received.`),$()}catch(e){F(e)}};function ir(){let e=O.usage&&O.usage.get(`storage`);if(!e)return``;let t=e=>(e/1048576).toFixed(+(e<10485760)),n=Math.min(100,Math.round(e.bytes/e.limit*100)),r=n>=85?`red`:n>=70?`amber`:`green`,i=n>=85?m(`المساحة قاربت على الامتلاء: احفظ نسخة من ملفات الفصول المنتهية واحذفها، أو رقِّ خطة Supabase.`,`Storage is nearly full: keep a copy of finished semesters’ files and delete them, or upgrade the Supabase plan.`):n>=70?m(`تجاوزت المساحة 70%: راقبها قبل رفع ملفات فصل جديد.`,`Storage is past 70%: watch it before a new semester’s uploads.`):m(`يشمل المذكرات والاختبارات والصور والقوالب المرفوعة.`,`Includes uploaded notes, exams, photos and templates.`);return`<div class="card"><h2>${m(`مساحة الملفات (الخطة المجانية)`,`File storage (free plan)`)}</h2>
  <p><b>${t(e.bytes)}</b> ${m(`ميجابايت من`,`MB of`)} ${t(e.limit)} ${m(`ميجابايت`,`MB`)} (<b>${n}%</b>) · ${e.files} ${m(`ملف`,`files`)}</p>
  <div style="height:12px;border-radius:6px;background:var(--line);overflow:hidden"><div style="height:100%;width:${Math.max(n,1)}%;background:var(--${r})"></div></div>
  <p class="xs mut" style="margin-top:6px">${i}</p></div>`}z.s.home=()=>{let e=j(),t=M(),n=Be(),r=Fe(),i=r.filter(e=>ze(e,n)),a=new Set(i.map(e=>String(e.id))),o=new Set(i.map(e=>+e.grade+`_`+ +e.section)),c=e=>n===`all`||(e.studentId?a.has(String(e.studentId)):e.grade!=null&&o.has(+e.grade+`_`+ +e.section)),l=r.filter(e=>+e.grade>=5&&!e.gender).length,u=[...O.schedules.values()].filter(n=>n.year===e&&+n.sem===t&&c(n)),ee=Ut(e,t).filter(c),te=e=>u.filter(t=>Xt(t)===e).length,d=e=>ee.filter(t=>e===`revision`?[`revision`,`resub`].includes(L(t)):L(t)===e).length,ne=0,f=0;i.forEach(n=>{let r=qt(n,e,t);ne+=r.required,f+=r.uploaded});let p=0,re=0,ie=0;i.forEach(n=>$n(n.id,e).forEach(r=>{p++;let i=Zn(n.id,r,e,t);i&&(re++,(O.mrev.get(i.id)||{}).approved&&ie++)}));let ae=n=>!!n&&s(e,String(n).slice(0,10))===t,oe=[...O.requests.values()].filter(e=>ae(e.at)&&c(e)),g=e=>oe.filter(t=>Zt(t)===e).length,_=[...O.partners.values()].filter(n=>n.year===e&&+n.sem===t&&c(n)),v=e=>_.filter(t=>t.status===e).length,y=[...O.loans.values()].filter(n=>n.year===e&&+n.sem===t&&c(n)),b=e=>y.filter(t=>gi(t)===e).length,se=[...O.psub.values()].filter(c).filter(n=>{let r=O.acts.get(n.actId);return r&&r.year===e&&+r.sem===t&&$t(r,n.studentId)===`sent`}).length,ce=nn(e,t),le=ce?i.filter(e=>!ce.targets||ce.targets===`all`||ce.targets.includes(e.id)).length:0,x=ce?i.filter(n=>an(n.id,e,t)===`done`).length:0,ue=i.filter(e=>!+e.section).length,de=(e,n)=>({act:`goSem`,view:e,sem:t,...n||{}});return`${G(`لوحة التحكم`,`Dashboard`,m(`متابعة ما يُطلب من المعلمين وما يحتاج إجراءً منك في هذا الفصل.`,`What is asked of teachers and what needs your action this semester.`))}<div class="row">${dn(!0)}<label class="row sm"><span class="mut">${m(`عرض`,`Show`)}</span><select data-v="nis" style="width:auto">${Re.map(([e,t,r])=>on(e,m(t,r),n)).join(``)}</select></label></div>
  ${l?`<div class="note">${m(`يوجد ${l} طالب في الحلقتين الثانية والثالثة بدون تحديد «بنين / بنات»، فلا يظهرون في أي نصاب. حدّده من «الطلاب وأولياء الأمور».`,`${l} student(s) in grades 5-12 have no boys/girls set, so they are in neither workload. Set it under “Students & Parents”.`)} ${W(`go`,m(`فتح قائمة الطلاب`,`Open students`),{cls:`s`,d:{view:`students`}})}</div>`:``}
  ${ue?`<div class="note">${m(`يوجد ${ue} طالب بدون شعبة محددة. حدّد الشعبة من «الطلاب وأولياء الأمور».`,`${ue} student(s) have no section set. Set it under “Students & Parents”.`)} ${W(`go`,m(`فتح قائمة الطلاب`,`Open students`),{cls:`s`,d:{view:`students`}})}</div>`:``}
  <h2>1. ${m(`مذكرات الطلاب`,`Student notes`)} — ${h(C(t))}</h2>
  ${_n([[p,m(`مذكرات مطلوبة من المعلمين`,`Notes required of teachers`),`pri`,de(`memos`)],[re,m(`مذكرات تم رفعها`,`Notes uploaded`),`blue`,de(`memos`)],[re-ie,m(`بانتظار اعتمادك`,`Awaiting your approval`),`amber`,de(`memos`)],[ie,m(`معتمدة ومتاحة لأولياء الأمور`,`Approved, shared with parents`),`green`,de(`memos`)],[p-re,m(`لم تُرفع بعد`,`Not uploaded yet`),`red`,de(`memos`)]])}
  <h2>2. ${m(`اختبارات نهاية الفصول`,`End-of-semester exams`)} — ${h(C(t))}</h2>
  ${_n([[ne,m(`اختبارات مطلوبة من المعلمين`,`Exams required of teachers`),`pri`,{view:`reqs`}],[f,m(`اختبارات تم رفعها`,`Exams uploaded`),`blue`,{view:`review`,st:`all`}],[ne-f,m(`لم تُرفع بعد`,`Not uploaded yet`),`red`,{view:`reports`,tab:`r2`}]])}
  ${_n([[d(`awaiting`),m(`بانتظار الاستلام`,`Awaiting receipt`),`amber`,{view:`review`,st:`awaiting`}],[d(`received`),m(`تم استلامها`,`Received`),`blue`,{view:`review`,st:`received`}],[d(`review`),m(`قيد المراجعة`,`Under review`),`violet`,{view:`review`,st:`review`}],[d(`revision`),m(`تحتاج إلى تعديل`,`Need revision`),`orange`,{view:`review`,st:`revision`}],[d(`ready`),m(`جاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`),`green`,{view:`review`,st:`ready`}]])}
  <h2>3. ${m(`جدولة الاختبارات التكوينية`,`Formative exam schedules`)} — ${h(C(t))}</h2>
  ${_n([[te(`new`),m(`جدولات جديدة`,`New schedules`),`amber`,{view:`incoming`,st:`new`}],[te(`received`),m(`جدولات مستلمة`,`Received schedules`),`blue`,{view:`incoming`,st:`received`}],[te(`done`),m(`جدولات تم تنفيذها`,`Completed schedules`),`green`,{view:`incoming`,st:`done`}]])}
  <h2>4. ${m(`طلبات الدعم الفوري`,`Instant support requests`)} — ${h(C(t))}</h2>
  ${_n([[g(`new`),m(`طلبات جديدة`,`New requests`),`amber`,{view:`support`}],[g(`received`)+g(`in_progress`),m(`قيد التدخل`,`In progress`),`blue`,{view:`support`}],[g(`completed`),m(`مكتملة`,`Completed`),`green`,{view:`support`}]])}
  <h2>5. ${m(`الشراكات`,`Partnerships`)} — ${h(C(t))}</h2>
  ${_n([[v(`new`),m(`بانتظار موافقتك`,`Awaiting your approval`),`amber`,{view:`partner`,st:`new`}],[v(`approved`),m(`معتمدة بانتظار التنفيذ`,`Approved, to be carried out`),`blue`,{view:`partner`,st:`approved`}],[v(`done`),m(`منفذة`,`Carried out`),`green`,{view:`partner`,st:`done`}]])}
  <h2>6. ${m(`مكتبة الأدوات والاستعارة`,`Tool library and loans`)} — ${h(C(t))}</h2>
  ${_n([[b(`new`),m(`طلبات بانتظار موافقتك`,`Requests awaiting your approval`),`amber`,{view:`lib`,st:`new`}],[b(`approved`),m(`معتمدة بانتظار التسليم`,`Approved, to hand over`),`blue`,{view:`lib`,st:`approved`}],[b(`out`),m(`مع المعلمين الآن`,`With teachers now`),`violet`,{view:`lib`,st:`out`}],[b(`late`),m(`متأخرة عن موعد الإرجاع`,`Overdue`),`red`,{view:`lib`,st:`late`}],[b(`returned`),m(`أُرجعت`,`Returned`),`green`,{view:`lib`,st:`returned`}],[y.filter(e=>e.docAt).length,m(`موثقة بالصور`,`Documented with photos`),`pri`,{view:`lib`,st:`all`}]])}
  <h2>7. ${m(`أولياء الأمور`,`Parents`)} — ${h(C(t))}</h2>
  ${_n([[se,m(`مشاركات أنشطة بانتظار مراجعتك`,`Activity submissions to review`),`amber`,{view:`acts`,tab:`subs`}],[ce?`${x} / ${le}`:`—`,m(`أكملوا استبيان الرضا`,`Completed the satisfaction survey`),`violet`,{view:`surveys`}]])}
  ${ir()}
  <div class="card"><h2>${m(`آخر الإشعارات`,`Latest notifications`)}</h2>${An(6)?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${An(6)}</div>`:`<p class="mut">${m(`ستظهر هنا المذكرات والاختبارات والجدولات والطلبات الجديدة فور وصولها.`,`New notes, exams, schedules and requests will appear here as they arrive.`)}</p>`}</div>`},R.go=e=>wn(e.view,{...e.st?{st:e.st}:{},...e.tab?{tab:e.tab}:{}}),R.goSem=e=>wn(e.view,{sem:+e.sem,semView:e.view}),z.s.support=()=>{let e=[...O.requests.values()].filter(Ue).sort((e,t)=>e.at<t.at?1:-1).slice(0,200).map(e=>{let t=Zt(e),n=O.rstat.get(e.id)||{},r={new:[`received`,m(`استلام`,`Receive`)],received:[`in_progress`,m(`بدء التدخل`,`Start`)],in_progress:[`completed`,m(`إكمال`,`Complete`)]}[t];return[E(ve,e.type),h(P(e.studentId)),h(e.teacher),h(e.note||`—`),_(e.at),E(ye,t),h([n.action,n.outcome].filter(Boolean).join(` — `)||`—`),`<div class="row">${r?W(`reqSet`,r[1],{cls:`s p`,d:{id:e.id,st:r[0]}}):``}${W(`reqDel`,m(`حذف`,`Delete`),{cls:`s d`,d:{id:e.id}})}</div>`]});return`${G(`طلبات الدعم الفوري`,`Instant Support Requests`)}${U([m(`النوع`,`Type`),m(`الطالب`,`Student`),m(`المعلم`,`Teacher`),m(`الملاحظة`,`Note`),m(`وقت الطلب`,`Requested`),m(`الحالة`,`Status`),m(`الإجراء والنتيجة`,`Action and outcome`),m(`الإجراءات`,`Actions`)],e,m(`لا توجد طلبات دعم.`,`No support requests.`))}`};async function ar(e,t,n){await I(`reqSet`,{id:e,st:t,...n||{}}),$()}R.reqSet=e=>{if(e.st!==`completed`)return ar(e.id,e.st).catch(F);A.rqid=e.id,A.f.act=``,A.f.outc=``,J(()=>`${Z(m(`إكمال الطلب`,`Complete request`))}${V(m(`الإجراء المتخذ`,`Action taken`),ln(`act`))}${V(m(`النتيجة`,`Outcome`),ln(`outc`))}<div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`reqDone`,m(`حفظ وإكمال`,`Save and complete`),{cls:`p`})}</div>`)},R.reqDone=()=>ar(A.rqid,`completed`,{action:String(A.f.act||``).trim(),outcome:String(A.f.outc||``).trim()}).then(Y).catch(F),R.reqDel=e=>Q(m(`حذف هذا الطلب من السجل؟`,`Delete this request from the log?`),async()=>{await I(`reqDel`,{id:e.id})},m(`حذف`,`Delete`));let or={type:[`نوع الاختبار`,`Exam type`],date:[`التاريخ`,`Date`],subject:[`المادة`,`Subject`],grade:[`الصف`,`Grade`],section:[`الشعبة`,`Section`],period:[`الحصة`,`Period`],notes:[`الملاحظات`,`Notes`]},sr=(e,t)=>t==null||t===``?`—`:e===`type`?w(t):e===`date`?g(t):e===`subject`?x(t):e===`grade`?pe(+t):e===`section`?m(`شعبة `,`Section `)+t:e===`period`?me(+t):String(t);R.schedHist=e=>{let t=O.schedules.get(e.id);t&&J(()=>`${Z(m(`سجل تعديلات الجدولة`,`Schedule edit history`)+` — `+x(t.subject)+` — `+S(t.grade,t.section))}<ul class="tl">${[...t.log||[]].reverse().map(e=>`<li><div class="xs mut">${_(e.at)} — ${h(e.by)}</div>${(e.changes||[]).map(e=>typeof e==`string`?`<div class="sm">${h(e)}</div>`:`<div class="sm"><span class="b">${h(or[e.field]?m(or[e.field][0],or[e.field][1]):e.field)}:</span> ${h(sr(e.field,e.from))} ${m(`←`,`→`)} ${h(sr(e.field,e.to))}</div>`).join(``)||`<div class="sm mut">${m(`حفظ دون تغيير`,`Saved with no change`)}</div>`}</li>`).join(``)}</ul>`)},z.s.incoming=()=>{let e=j(),t=M(),n=A.st||`all`,r=[...O.schedules.values()].filter(Ue).filter(r=>r.year===e&&+r.sem===t&&(n===`all`||Xt(r)===n)).sort((e,t)=>e.date<t.date?-1:1).map(e=>{let t=Xt(e);return[h(e.teacher),h(x(e.subject)),h(S(e.grade,e.section)),Ye(e.grade,e.section)?`<span class="sm b">${h(Ye(e.grade,e.section))}</span>`:`<span class="xs mut">${m(`لا يوجد`,`None`)}</span>`,h(C(e.sem)),h(w(e.type)),g(e.date),h(me(e.period)),h(e.notes||`—`)+((e.log||[]).length?`<div style="margin-top:4px">${W(`schedHist`,m(`سجل التعديلات (${e.log.length})`,`Edit history (${e.log.length})`),{cls:`s`,ic:`clock`,d:{id:e.id}})}</div>`:``),E(_e,t),`<div class="row">${t===`new`?W(`schedSet`,m(`تم الاستلام | Received`,`Received`),{cls:`s p`,d:{id:e.id,st:`received`}}):``}${t===`done`?``:W(`schedSet`,m(`تم التنفيذ | Completed`,`Completed`),{cls:`s`,d:{id:e.id,st:`done`}})}</div>`]});return`${G(`جدولة الاختبارات الواردة | Incoming Exam Schedules`,`Incoming Exam Schedules | جدولة الاختبارات الواردة`)}
  <div class="row sp">${dn(!0)}<div class="row">${[[`all`,m(`الكل`,`All`)],...Object.keys(_e).map(e=>[e,T(_e,e)])].map(([e,t])=>`<button class="chk ${n===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${h(t)}</button>`).join(``)}</div></div>
  ${U([m(`اسم المعلم`,`Teacher`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`الطلاب المعنيون`,`Students concerned`),m(`الفصل الدراسي`,`Semester`),m(`نوع الاختبار`,`Exam type`),m(`تاريخ الاختبار`,`Exam date`),m(`الحصة`,`Period`),m(`الملاحظات`,`Notes`),m(`الحالة`,`Status`),m(`الإجراءات`,`Actions`)],r,m(`لا توجد جدولات في هذا الفصل.`,`No schedules this semester.`))}`},R.schedSet=async e=>{try{await I(`schedSet`,{id:e.id,st:e.st}),K(`تم تحديث الحالة وإشعار المعلم.`,`Status updated and the teacher was notified.`),$()}catch(e){F(e)}},z.s.reqs=()=>{let e=j(),t=M(),n=N(),r=B(`rs`),i=A.rsubs||[],a=A.rteach||{},o=0,s=n.map(n=>{let r=qt(n,e,t);return o+=r.required,[`<span class="b">${h(n.name)}</span>`,h(S(n.grade,n.section)),h(C(t)),r.subs.map(e=>h(x(e))).join(`، `)||`<span class="mut">${m(`لم تُحدد`,`Not set`)}</span>`,r.required,r.uploaded,r.received,r.review,r.revision,r.ready,r.remaining,`<div class="row">${W(`reqEdit`,m(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{sid:n.id}})}${W(`stuFiles`,m(`الاختبارات`,`Exams`),{cls:`s`,ic:`file`,d:{sid:n.id}})}${W(`reqLog`,m(`السجل`,`Log`),{cls:`s`,ic:`clock`,d:{sid:n.id}})}</div>`]});return`${G(`تحديد الاختبارات المطلوبة للطلاب | Student Exam Requirements`,`Student Exam Requirements | تحديد الاختبارات المطلوبة للطلاب`,m(`هذه القائمة هي المصدر الوحيد الذي تعتمد عليه جميع التقارير في حساب المطلوب وغير المستلم.`,`This list is the only source every report uses to count what is required and what is missing.`))}
  <div class="row sp">${dn(!0)}${W(`reqCopy`,m(`نسخ من فصل سابق`,`Copy from an earlier semester`),{ic:`copy`})}</div>
  <div class="card col"><h2>${m(`متطلبات طالب`,`Requirements for a student`)} — ${h(C(t))} ${h(e)}</h2>
  ${V(m(`الطالب`,`Student`),`<select data-f="rs" data-pick="1"><option value="">${m(`اختر الطالب…`,`Choose a student…`)}</option>${n.map(e=>on(e.id,e.name+` — `+S(e.grade,e.section),r)).join(``)}</select>`)}
  ${r?`<div class="f"><span>${m(`المواد المطلوبة`,`Required subjects`)} — ${m(`عدد الاختبارات المطلوبة`,`Required exam count`)}: <b>${i.length}</b></span><div class="row">${b.map(e=>`<label class="chk ${i.includes(e)?`on`:``}"><input type="checkbox" data-sub="${e}"${i.includes(e)?` checked`:``}>${h(x(e))}</label>`).join(``)}</div></div>
  ${i.length?`<div class="f"><span>${m(`المعلم المسؤول عن كل مادة (اختياري — يُطلب منه اختبار المادة ومذكرتها لهذا الطالب، ويظهر في تقرير غير المستلم)`,`Teacher responsible for each subject (optional — asked for this student’s exam and notes in the subject, and shown in the Not Received report)`)}</span><div class="fg">${i.map(e=>V(x(e),`<select data-rt="${e}"><option value="">${m(`غير محدد`,`Not set`)}</option>${Ie().map(t=>on(t.name,t.name,a[e]||``)).join(``)}</select>`)).join(``)}</div></div>`:``}
  <div class="row">${W(`reqSave`,m(`حفظ المتطلبات`,`Save requirements`),{cls:`p`,ic:`check`})}</div>`:``}</div>
  <div class="row sp"><h2>${m(`حالة الاختبارات لكل طالب`,`Exam status per student`)}</h2><span class="bd c-blue">${m(`إجمالي الاختبارات المطلوبة لجميع الطلاب: `,`Total exams required for all students: `)}${o}</span></div>
  ${U([m(`اسم الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`الفصل`,`Semester`),m(`المواد المطلوبة`,`Required subjects`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`المستلم`,`Received`),m(`قيد المراجعة`,`Under review`),m(`يحتاج تعديل`,`Needs revision`),m(`جاهز للتسليم`,`Ready`),m(`المتبقي`,`Remaining`),m(`الإجراءات`,`Actions`)],s,m(`أضف الطلاب أولًا من قسم «الطلاب وأولياء الأمور».`,`Add students first under “Students & Parents”.`))}`};function cr(e){let t=Wt(e,j(),M())||{};A.f.rs=e,A.rsubs=[...t.subjects||[]],A.rteach={...t.teachers||{}}}R.reqEdit=e=>{cr(e.sid),$(),window.scrollTo(0,0)};async function lr(e,t,n,r,i,a){await I(`reqsSave`,{sid:e,year:t,sem:n,subjects:r,teachers:i||{},note:a||``})}R.reqSave=async()=>{let e=B(`rs`);if(e)try{await lr(e,j(),M(),A.rsubs||[],A.rteach),K(`تم حفظ المتطلبات. عدد الاختبارات المطلوبة لهذا الطالب: ${(A.rsubs||[]).length}`,`Requirements saved. Exams required for this student: ${(A.rsubs||[]).length}`),A.f.rs=``,A.rsubs=[],A.rteach={},$()}catch(e){F(e)}},R.reqLog=e=>{let t=[...O.reqs.values()].filter(t=>t.studentId===e.sid).sort((e,t)=>e.id<t.id?1:-1);J(()=>`${Z(m(`سجل متطلبات الطالب — `,`Requirement log — `)+P(e.sid))}${t.length?t.map(e=>`<h3>${h(e.year)} — ${h(C(e.sem))}</h3><p class="sm">${e.subjects.map(x).map(h).join(`، `)||`—`}</p><ul class="tl">${(e.log||[]).map(e=>`<li><div class="xs mut">${_(e.at)} — ${h(e.by)}</div><span class="sm">${e.added.length?m(`أضيف: `,`Added: `)+e.added.map(x).map(h).join(`، `):``} ${e.removed.length?m(` حُذف: `,` Removed: `)+e.removed.map(x).map(h).join(`، `):``}${!e.added.length&&!e.removed.length?m(`حفظ دون تغيير في المواد`,`Saved with no subject change`):``} ${h(e.note||``)}</span></li>`).join(``)}</ul>`).join(``):`<div class="empty">${m(`لا يوجد سجل بعد.`,`No log yet.`)}</div>`}`)},R.reqCopy=()=>{A.cp={y:j(),sem:M()===1?3:M()-1,m:null},M()===1&&(A.cp.y=le[Math.max(0,le.indexOf(j())-1)]),ur(),J(dr,!0)};function ur(){A.cp.m={},N().forEach(e=>A.cp.m[e.id]=[...Gt(e.id,A.cp.y,A.cp.sem)])}function dr(){let e=A.cp;return`${Z(m(`نسخ المتطلبات إلى `,`Copy requirements into `)+C(M())+` `+j())}<div class="row"><label class="row sm">${m(`من العام`,`From year`)}<select data-cp="y" style="width:auto">${le.map(t=>on(t,t,e.y)).join(``)}</select></label><label class="row sm">${m(`الفصل`,`Semester`)}<select data-cp="sem" style="width:auto">${[1,2,3].map(t=>on(t,C(t),e.sem)).join(``)}</select></label></div><p class="sm mut">${m(`عدّل الاختيارات قبل الحفظ. الحفظ يستبدل متطلبات الفصل الحالي للطلاب الظاهرين.`,`Adjust the ticks before saving. Saving replaces the current semester’s requirements for the students shown.`)}</p><div class="tw"><table><thead><tr><th>${m(`الطالب`,`Student`)}</th>${b.map(e=>`<th class="n">${h(x(e))}</th>`).join(``)}</tr></thead><tbody>${N().map(t=>`<tr><td>${h(t.name)}</td>${b.map(n=>`<td class="n"><input type="checkbox" data-cps="${t.id}" data-k="${n}"${(e.m[t.id]||[]).includes(n)?` checked`:``}></td>`).join(``)}</tr>`).join(``)}</tbody></table></div><div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`copySave`,m(`حفظ في الفصل الحالي`,`Save into current semester`),{cls:`p`})}</div>`}R.copySave=async()=>{try{let e=e=>b.filter(t=>e.includes(t)).join();for(let t of N()){let n=A.cp.m[t.id]||[];e(n)!==e(Gt(t.id,j(),M()))&&await lr(t.id,j(),M(),n,(Wt(t.id,A.cp.y,A.cp.sem)||{}).teachers,m(`نسخ من ${C(A.cp.sem)} ${A.cp.y}`,`Copied from ${C(A.cp.sem)} ${A.cp.y}`))}Y(),K(`تم نسخ المتطلبات وحفظها.`,`Requirements copied and saved.`),$()}catch(e){F(e)}},R.stuFiles=e=>{A.sf=e.sid,J(()=>{let e=Le(A.sf),t=qt(e,j(),M());return`${Z(m(`اختبارات الطالب — `,`Student exams — `)+e.name+` — `+C(M()))}${U([m(`المادة`,`Subject`),m(`المعلم`,`Teacher`),m(`الملف`,`File`),m(`الحالة`,`Status`),m(`الإجراءات`,`Actions`)],t.items.map(t=>t.exam?[h(x(t.subject)),h(t.exam.teacher),h(Ht(t.exam).file.name),E(ge,t.status),`<div class="row">${Mn(Ht(t.exam).file)}${W(`examDel`,m(`حذف الاختبار`,`Delete exam`),{cls:`s d`,ic:`trash`,d:{id:t.exam.id}})}</div>`]:[h(x(t.subject)),h(Yt(e,t.subject,j(),M())||`—`),`—`,`<span class="bd c-gray">${m(`لم يُرفع`,`Not uploaded`)}</span>`,``]),m(`لم تُحدد مواد مطلوبة لهذا الطالب في هذا الفصل.`,`No required subjects set for this student this semester.`))}<p class="xs mut">${m(`حذف الاختبار يزيله من جميع القوائم والتقارير لكل الطلاب الذين يغطيهم، ويُشعر المعلم.`,`Deleting an exam removes it from every list and report for all students it covers, and notifies the teacher.`)}</p>`},!0)},R.examDel=e=>Q(m(`حذف هذا الاختبار المرفوع؟ سيُزال من القوائم والتقارير.`,`Delete this uploaded exam? It will be removed from lists and reports.`),async()=>{await I(`examDel`,{id:e.id}),K(`حُذف الاختبار.`,`Exam deleted.`),e.from===`rev`?Y():X()},m(`حذف`,`Delete`));function fr(e){let t={sem:[m(`الفصل`,`Semester`),[[``,m(`كل الفصول`,`All semesters`)],...H.sem()]],subject:[m(`المادة`,`Subject`),[[``,m(`كل المواد`,`All subjects`)],...H.subj()]],teacher:[m(`المعلم`,`Teacher`),[[``,m(`كل المعلمين`,`All teachers`)],...[...new Set([...O.exams.values(),...O.schedules.values()].map(e=>e.teacher))].sort().map(e=>[e,e])]],student:[m(`الطالب`,`Student`),[[``,m(`كل الطلاب`,`All students`)],...H.stu()]],grade:[m(`الصف`,`Grade`),[[``,m(`كل الصفوف`,`All grades`)],...H.grade()]],section:[m(`الشعبة`,`Section`),[[``,m(`كل الشعب`,`All sections`)],...H.sec()]],status:[m(`الحالة`,`Status`),[[``,m(`كل الحالات`,`All statuses`)],...[`awaiting`,`received`,`review`,`revision`,`ready`].map(e=>[e,T(ge,e)])]],year:[m(`العام الدراسي`,`Academic year`),[...e.includes(`allyears`)?[[`all`,m(`كل الأعوام`,`All years`)]]:[],...H.year()]]};return`<div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${e.filter(e=>t[e]).map(e=>V(t[e][0],`<select data-f="q_${e}" data-re="1">${t[e][1].map(([t,n])=>on(t,n,e===`year`?B(`q_year`,j()):e===`status`?B(`q_status`,A.st&&A.st!==`all`?A.st:``):B(`q_`+e))).join(``)}</select>`)).join(``)}</div></div>`}function pr(e){let t=B(`q_year`,j()),n=e||B(`q_status`,A.st&&A.st!==`all`?A.st:``),r=e=>B(`q_`+e);return Ut(t===`all`?null:t,r(`sem`)).filter(Ue).filter(e=>(!r(`subject`)||e.subject===r(`subject`))&&(!r(`teacher`)||e.teacher===r(`teacher`))&&(!r(`grade`)||+e.grade==+r(`grade`))&&(!r(`section`)||+e.section==+r(`section`))&&(!n||(n===`revision`?[`revision`,`resub`].includes(L(e)):L(e)===n))&&(!r(`student`)||Jt(e).some(e=>e.id===r(`student`)))).sort((e,t)=>e.at<t.at?1:-1)}z.s.review=()=>`${G(`مراجعة اختبارات نهاية الفصول | Final Exam Review`,`Final Exam Review | مراجعة اختبارات نهاية الفصول`)}${fr([`year`,`sem`,`subject`,`teacher`,`grade`,`section`,`status`])}
  ${U([m(`اسم المعلم`,`Teacher`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`الفصل الدراسي`,`Semester`),m(`تاريخ الرفع`,`Uploaded`),m(`اسم الملف`,`File name`),m(`الطلاب الذين ينطبق عليهم`,`Students it applies to`),m(`الحالة`,`Status`),``],pr().map(e=>{let t=Jt(e);return[h(e.teacher),h(x(e.subject)),h(Qe(e)),h(C(e.sem)),_(Ht(e).at),h(Ht(e).file.name)+(e.versions.length>1?` <span class="bd c-gray">${m(`نسخة `,`v`)}${e.versions.length}</span>`:``),t.length?t.map(e=>h(e.name)).join(`، `):`<span class="mut">${m(`لا يوجد طالب مطلوب منه هذه المادة في هذه الشعبة`,`No student in this section requires this subject`)}</span>`,E(ge,L(e)),`<div class="row">${W(`examOpen`,m(`فتح ومراجعة`,`Open and review`),{cls:`s p`,ic:`eye`,d:{id:e.id}})}${W(`examDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id,from:`tbl`}})}</div>`]}),m(`لا توجد اختبارات مطابقة.`,`No matching exams.`))}`,R.examOpen=e=>{let t=O.exams.get(e.id);if(!t||t.deleted)return q(`هذا الاختبار غير موجود.`,`This exam no longer exists.`);A.xid=e.id,A.f.xcomment=``,A.xneed=!1,A.pv=Ht(t).file,J(mr,!0),St(A.pv,`pv`)};function mr(){let e=O.exams.get(A.xid),t=L(e),n=Ht(e).file,r=Jt(e);return`${Z(x(e.subject)+` — `+C(e.sem)+` — `+Qe(e))}
  <div class="row sp"><div class="sm"><span class="b">${h(e.teacher)}</span> — ${_(Ht(e).at)} — ${m(`النسخة`,`Version`)} ${e.versions.length}<br>${yn(n)}</div><div class="row">${E(ge,t)}${W(`dl`,m(`تنزيل`,`Download`),{cls:`s`,ic:`dl`})}${W(`examDel`,m(`حذف الاختبار`,`Delete exam`),{cls:`s d`,ic:`trash`,d:{id:e.id,from:`rev`}})}</div></div>
  <p class="sm"><span class="mut">${m(`ينطبق على: `,`Applies to: `)}</span>${r.map(e=>h(e.name)).join(`، `)||m(`لا أحد وفق قائمة المتطلبات`,`nobody, per the requirements list`)}</p>
  <div class="pv" id="pv"></div>
  <div class="col" style="gap:8px"><h3>${m(`تغيير حالة المراجعة`,`Change review status`)}</h3>
  <div class="row">${W(`xset`,m(`تم الاستلام | Received`,`Received`),{d:{st:`received`}})}${W(`xset`,m(`قيد المراجعة | Under Review`,`Under Review`),{d:{st:`review`}})}${W(`xneed`,m(`طلب التعديل | Revision Required`,`Revision Required`),{cls:`d`})}${W(`xset`,m(`جاهز للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs Submission`),{cls:`p`,d:{st:`ready`}})}</div>
  <p class="xs mut">${m(`«تم الاستلام» تأكيد استلام فقط. «جاهز للتسليم» لا يعني اعتماد الشؤون الأكاديمية النهائي.`,`“Received” only confirms receipt. “Ready for submission” is not final approval by Academic Affairs.`)}</p>
  <div id="xneed" ${A.xneed?``:`hidden`}>${V(m(`الملاحظات والتعديلات المطلوبة (إلزامي)`,`Required comments and changes (mandatory)`),ln(`xcomment`))}<div class="row" style="margin-top:8px">${W(`xset`,m(`إرسال طلب التعديل للمعلم`,`Send revision request to teacher`),{cls:`p`,d:{st:`revision`}})}</div></div></div>
  <h3>${m(`سجل مراجعة الاختبار`,`Exam review history`)}</h3>${Xn(e)}`}R.xneed=()=>{A.xneed=!0;let e=d(`#xneed`);if(e){e.hidden=!1;let t=e.querySelector(`textarea`);t&&t.focus()}},R.xset=async e=>{let t=O.exams.get(A.xid),n=e.st,r=n===`revision`?String(A.f.xcomment||``).trim():``;if(n===`revision`&&r.length<3)return q(`اكتب الملاحظات والتعديلات المطلوبة قبل الإرسال.`,`Write the required comments and changes before sending.`);try{await I(`xset`,{id:t.id,st:n,comment:r}),Y(),K(`تم تحديث حالة الاختبار وإشعار المعلم.`,`Exam status updated and the teacher was notified.`),$()}catch(e){F(e)}},z.s.memos=()=>{if(!pn())return mn([`مذكرات الطلاب`,`Student Notes`],m(`اضغط لمراجعة واعتماد مذكرات هذا الفصل`,`Tap to review and approve this semester’s notes`));let e=j(),t=M(),n=0,r=0;return N().forEach(i=>$n(i.id,e).forEach(a=>{n++,Zn(i.id,a,e,t)&&r++})),`${G(`مذكرات الطلاب`,`Student Notes`,m(`المذكرات فصلية. الأخضر: تم الرفع. الأزرق: معتمدة ومتاحة لولي الأمر. اضغط المادة للمعاينة والاعتماد.`,`Notes are per semester. Green: uploaded. Blue: approved and shared with the parent. Tap a subject to preview and approve.`))}<div class="row sp">${dn()}<div class="row"><span class="bd c-green">${m(`مذكرات مرفوعة من المطلوب: `,`Required notes uploaded: `)}${r} / ${n}</span>${W(`mreqOpen`,m(`تحديد المذكرات المطلوبة لكل طالب`,`Set required notes per student`),{cls:`p`,ic:`check`})}</div></div>${hn()}${nr(`memoOpen`)}`},R.mreqOpen=()=>{let e=j();A.mq={},N().forEach(t=>A.mq[t.id]=[...$n(t.id,e)]),J(()=>`${Z(m(`المذكرات المطلوبة لكل طالب — `,`Required notes per student — `)+j())}<p class="sm mut">${m(`ضع علامة على المواد المطلوب رفع مذكرة لها لكل طالب. التحديد واحد للعام ويُطبَّق على الفصول الثلاثة: تُطلب مذكرة لكل مادة محددة في كل فصل. يظهر لمعلم التعليم العام المواد المحددة فقط.`,`Tick the subjects that need notes for each student. The choice is set once for the year and applies to all three semesters: a note is required for each ticked subject every semester. General education teachers see only the ticked subjects.`)}</p><div class="tw"><table><thead><tr><th>${m(`الطالب`,`Student`)}</th>${b.map(e=>`<th class="n">${h(x(e))}</th>`).join(``)}<th class="n">${m(`العدد`,`Count`)}</th></tr></thead><tbody>${N().map(e=>`<tr><td>${h(e.name)}<div class="xs mut">${h(S(e.grade,e.section))}</div></td>${b.map(t=>`<td class="n"><input type="checkbox" data-mq="${e.id}" data-k="${t}"${A.mq[e.id].includes(t)?` checked`:``}></td>`).join(``)}<td class="n b" id="mqc_${e.id}">${A.mq[e.id].length}</td></tr>`).join(``)}</tbody></table></div><div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`mreqSave`,m(`حفظ`,`Save`),{cls:`p`})}</div>`,!0)},R.mreqSave=async()=>{let e=j();try{let t={};for(let e of N())t[e.id]=b.filter(t=>(A.mq[e.id]||[]).includes(t));await I(`mreqSave`,{year:e,map:t}),Y(),K(`تم حفظ المذكرات المطلوبة.`,`Required notes saved.`),$()}catch(e){F(e)}},R.memoApprove=async()=>{let{sid:e,sj:t,sem:n}=A.memo,r=(Zn(e,t,j(),n)||{}).id,i=(O.mrev.get(r)||{}).approved;try{await I(`memoApprove`,{id:r,on:!i}),X(),$()}catch(e){F(e)}};let hr=()=>{let e;do e=String(Math.floor(1e5+Math.random()*9e5));while(N().some(t=>t.parentCode===e));return e};z.s.students=()=>`${G(`الطلاب وأولياء الأمور`,`Students & Parents`,m(`رمز الدخول يربط ولي الأمر بأبنائه؛ استخدم الرمز نفسه للإخوة.`,`The access code links a parent to their children; use the same code for siblings.`))}
  <div class="row">${W(`stuForm`,m(`إضافة طالب`,`Add student`),{cls:`p`,ic:`plus`})}${l?``:W(`pCardsAll`,m(`طباعة بطاقات أولياء الأمور`,`Print parent cards`),{cls:`s`,ic:`print`})+W(`sibOpen`,m(`توحيد رموز الإخوة`,`Join siblings’ codes`),{cls:`s`,ic:`users`})}</div>
  ${U([m(`اسم الطالب`,`Student`),m(`الصف`,`Grade`),m(`الشعبة`,`Section`),...l?[]:[m(`بنين / بنات`,`Boys / girls`)],m(`ولي الأمر`,`Parent`),m(`رمز دخول ولي الأمر`,`Parent access code`),m(`الإجراءات`,`Actions`)],N().map(e=>[`<span class="b">${h(e.name)}</span>`,h(pe(e.grade)),+e.section?e.section:`<span class="bd c-red">${m(`غير محددة`,`Not set`)}</span>`,...l?[]:[`<div class="row" style="flex-wrap:nowrap;gap:4px">${W(`stuG`,m(`بنين`,`Boys`),{cls:e.gender===`m`?`s p`:`s`,d:{id:e.id,g:`m`}})}${W(`stuG`,m(`بنات`,`Girls`),{cls:e.gender===`f`?`s p`:`s`,d:{id:e.id,g:`f`}})}</div>`],h(e.parentName||`—`),e.parentCode?`<span class="ltr b">${h(e.parentCode)}</span>`:e.parentCodeSet?`<span class="bd c-green">${m(`محفوظ`,`Saved`)}</span>`:`<span class="mut">${m(`لم يُصدر`,`Not issued`)}</span>`,`<div class="row">${!l&&e.parentCode?W(`pCard`,m(`طباعة البطاقة`,`Print card`),{cls:`s`,ic:`print`,d:{id:e.id}}):``}${W(`stuFiles`,m(`ملفات الطالب`,`Student files`),{cls:`s`,ic:`file`,d:{id:e.id}})}${W(`stuForm`,m(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{id:e.id}})}${W(`stuDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),m(`لا يوجد طلاب. أضف أول طالب.`,`No students. Add the first one.`))}`,R.stuForm=e=>{let t=e.id?Le(e.id):null;A.sid=e.id||null,A.f={...A.f,sn:t?t.name:``,sg:t?t.grade:``,ss:t&&t.section||``,spn:t&&t.parentName||``,spc:t&&t.parentCode||``,sgd:t&&t.gender||``,sclr:!1},J(()=>`${Z(A.sid?m(`تعديل بيانات الطالب`,`Edit student`):m(`إضافة طالب`,`Add student`))}<div class="fg">${V(m(`اسم الطالب`,`Student name`),cn(`sn`),`w`)}${V(m(`الصف`,`Grade`),sn(`sg`,H.grade()))}${V(m(`الشعبة`,`Section`),sn(`ss`,H.sec(),{ph:m(`غير محددة`,`Not set`)}))}${V(m(`بنين / بنات`,`Boys / girls`),sn(`sgd`,[[`m`,m(`بنين`,`Boys`)],[`f`,m(`بنات`,`Girls`)]],{ph:m(`غير محدد`,`Not set`)}))}${V(m(`اسم ولي الأمر`,`Parent name`),cn(`spn`))}${V(m(`رمز دخول ولي الأمر`,`Parent access code`),`<div class="row" style="flex-wrap:nowrap"><input type="text" class="ltr" data-f="spc" value="${h(B(`spc`))}">${W(`stuCode`,m(`توليد`,`Generate`),{cls:`s`})}</div>`)}</div>${(()=>{let e=A.sid?Le(A.sid):null;return l||!e||e.parentCode||!(e.parentCodeSet||A.f.sclr)?``:`<p class="xs mut">${A.f.sclr?m(`سيُلغى رمز ولي الأمر عند الحفظ.`,`The parent code will be removed when you save.`):m(`لهذا الطالب رمز محفوظ ولا يُعرض لحمايته. اترك الحقل فارغًا لإبقائه، أو اكتب رمزًا جديدًا ليحل محله.`,`This student has a saved code that is not shown, to protect it. Leave the field empty to keep it, or type a new code to replace it.`)}</p>${A.f.sclr?``:`<div class="row">${W(`stuClr`,m(`إلغاء الرمز المحفوظ`,`Remove the saved code`),{cls:`s d`})}</div>`}`})()}<div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`stuSave`,m(`حفظ`,`Save`),{cls:`p`})}</div>`)};let gr=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return e})();function _r(e){let t=4294967295;for(let n=0;n<e.length;n++)t=gr[(t^e[n])&255]^t>>>8;return(t^4294967295)>>>0}function vr(e){let t=new TextEncoder,n=new Date,r=n.getFullYear()-1980<<9|n.getMonth()+1<<5|n.getDate(),i=[],a=[],o=0;for(let n of e){let e=t.encode(n.name),s=_r(n.data),c=n.data.length,l=new DataView(new ArrayBuffer(30)),u=new DataView(new ArrayBuffer(46));l.setUint32(0,67324752,!0),l.setUint16(4,20,!0),l.setUint16(6,2048,!0),l.setUint16(12,r,!0),l.setUint32(14,s,!0),l.setUint32(18,c,!0),l.setUint32(22,c,!0),l.setUint16(26,e.length,!0),u.setUint32(0,33639248,!0),u.setUint16(4,20,!0),u.setUint16(6,20,!0),u.setUint16(8,2048,!0),u.setUint16(14,r,!0),u.setUint32(16,s,!0),u.setUint32(20,c,!0),u.setUint32(24,c,!0),u.setUint16(28,e.length,!0),u.setUint32(42,o,!0),i.push(new Uint8Array(l.buffer),e,n.data),a.push(new Uint8Array(u.buffer),e),o+=30+e.length+c}let s=a.reduce((e,t)=>e+t.length,0),c=new DataView(new ArrayBuffer(22));return c.setUint32(0,101010256,!0),c.setUint16(8,e.length,!0),c.setUint16(10,e.length,!0),c.setUint32(12,s,!0),c.setUint32(16,o,!0),new Blob([...i,...a,new Uint8Array(c.buffer)],{type:`application/zip`})}let yr=()=>+(B(`fsem`)||M());function br(e,t,n){let r=[];for(let i of O.memos.values())if(String(i.studentId)===String(e)&&i.year===t&&+(i.sem||1)===n){let e=!!(O.mrev.get(i.id)||{}).approved;r.push({kind:`memo`,sj:i.subject,f:Ht(i).file,teacher:Ht(i).teacher,ok:e,st:e?m(`معتمدة`,`Approved`):m(`بانتظار اعتمادك`,`Awaiting your approval`),ap:e,pdl:i.parentDl||``})}for(let i of Ut(t,n))if(String(i.studentId)===String(e)){let e=L(i);r.push({kind:`exam`,sj:i.subject,f:Ht(i).file,teacher:i.teacher,ok:e===`ready`,st:T(ge,e)})}return r.sort((e,t)=>e.kind===t.kind?b.indexOf(e.sj)-b.indexOf(t.sj):e.kind===`memo`?-1:1)}function xr(){let e=A.fsid,t=j(),n=yr(),r=br(e,t,n),i=r.filter(e=>!e.f.removed),a=i.filter(e=>e.ok),o=a.filter(e=>e.kind===`memo`&&!e.pdl).length,s=a.reduce((e,t)=>e+(t.f.size||0),0),c=e=>e.kind===`memo`?m(`مذكرة`,`Notes`):m(`اختبار نهاية الفصل`,`Final exam`),l=e=>e.f.removed?`<span class="bd c-gray">${m(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</span>`:e.ok?`<span class="bd c-green">${h(e.st)} — ${m(`يمكن حذف ملفه`,`file can be removed`)}</span>`:`<span class="bd c-amber">${h(e.st)} — ${m(`قيد العمل، لا يُحذف الآن`,`in progress, not removed now`)}</span>`,u=e=>e.kind===`memo`?e.ap?e.pdl?`<span class="bd c-green">${m(`نزّلها يوم `,`Downloaded on `)}${h(g(e.pdl))}</span>`:`<span class="bd c-amber">${m(`لم ينزّلها بعد`,`Not downloaded yet`)}</span>`:`<span class="xs mut">${m(`لم تُتح له بعد`,`Not shared yet`)}</span>`:`<span class="mut">—</span>`;return`${Z(m(`ملفات الطالب: `,`Student files: `)+P(e))}
  <div class="fg">${V(m(`الفصل الدراسي`,`Semester`),sn(`fsem`,H.sem(),{ph:!1,re:!0,val:n}))}<div class="f"><span>${m(`العام الدراسي`,`School year`)}</span><b>${h(t)}</b></div></div>
  ${U([m(`النوع`,`Type`),m(`المادة`,`Subject`),m(`الملف`,`File`),m(`الحالة`,`Status`),m(`ولي الأمر`,`Parent`),``],r.map(e=>[h(c(e)),h(x(e.sj)),`${h(e.f.name)}<br><span class="xs mut">${v(e.f.size||0)} — ${h(e.teacher)}</span>`,l(e),u(e),e.f.removed?``:Mn(e.f)]),m(`لا توجد مذكرات أو اختبارات مرفوعة لهذا الطالب في هذا الفصل.`,`No notes or exams uploaded for this student this semester.`))}
  ${i.length?`<div class="card col"><h3>${m(`1. احفظ نسخة عندك`,`1. Keep a copy`)}</h3><p class="sm mut">${m(`ينزّل الملفات الحالية (${i.length}) في ملف مضغوط واحد.`,`Downloads the current files (${i.length}) in one ZIP file.`)}</p><div class="row">${W(`stuZip`,A.zipBusy?m(`جارٍ تجهيز الملف…`,`Preparing…`):m(`تنزيل كل ملفات الطالب (ZIP)`,`Download all student files (ZIP)`),{cls:`p`,ic:`dl`,dis:!!A.zipBusy})}</div></div>`:``}
  ${a.length?`<div class="card col" style="border-color:var(--red)"><h3>${m(`2. حذف الملفات وإبقاء السجل`,`2. Remove the files, keep the records`)}</h3>
  <p class="sm">${m(`يحذف ${a.length} ملف (${v(s)}): المذكرات المعتمدة والاختبارات الجاهزة للتسليم فقط. يبقى السجل كاملاً في تقرير المعلم وتقاريرك، ولا تُرسل إشعارات. لا يمكن استرجاع الملفات المحذوفة.`,`Removes ${a.length} file(s) (${v(s)}): approved notes and exams ready for Academic Affairs only. Records stay complete in teacher and platform reports; no notifications are sent. Removed files cannot be recovered.`)}</p>
  ${o?`<p class="sm" style="color:var(--red)">${m(`تنبيه: ${o} مذكرة لم ينزّلها ولي الأمر بعد.`,`Warning: the parent has not downloaded ${o} note(s) yet.`)}</p>`:``}
  <div class="fg">${Ir(`fpw`)}<div class="f"><span>&nbsp;</span>${W(`stuFree`,m(`حذف الملفات وإبقاء السجل`,`Remove files, keep records`),{cls:`d`,ic:`trash`})}</div></div></div>`:``}`}R.stuFiles=e=>{A.fsid=e.id,A.f.fsem=String(M()),A.f.fpw=``,A.zipBusy=!1,J(xr,!0)};let Sr=e=>String(e).replace(/[\\/:*?"<>|]+/g,`-`).trim();R.stuZip=async()=>{let e=j(),t=yr(),n=br(A.fsid,e,t).filter(e=>!e.f.removed);if(n.length){A.zipBusy=!0,X();try{let r=new Set,i=[];for(let e of n){let t=Sr(`${e.kind===`memo`?m(`مذكرة`,`Notes`):m(`اختبار`,`Exam`)} ${x(e.sj)}`),n=t+`.`+e.f.ext,a=2;for(;r.has(n);)n=`${t} (${a++}).${e.f.ext}`;r.add(n),i.push({name:n,data:new Uint8Array(await(await yt(e.f)).arrayBuffer())})}await bt(Sr(`${P(A.fsid)} — ${C(t)} ${e}`)+`.zip`,vr(i))}catch{q(`تعذّر تجهيز الملف المضغوط. حاول مرة أخرى.`,`Could not prepare the ZIP file. Try again.`)}A.zipBusy=!1,X()}},R.stuFree=()=>{let e=String(B(`fpw`));if(!e)return q(`اكتب رمز الحماية الصحيح لتأكيد الحذف.`,`Type the correct security code to confirm.`);let t=j(),n=yr(),r=P(A.fsid);Q(m(`حذف ملفات «${r}» في ${C(n)} ${t} مع إبقاء السجل؟ تأكد أنك نزّلت نسخة منها. لا يمكن استرجاع الملفات بعد الحذف.`,`Remove the files of “${r}” for ${C(n)} ${t} and keep the records? Make sure you downloaded a copy. Removed files cannot be recovered.`),async()=>{let r=await I(`stuFilesFree`,{sid:+A.fsid,year:t,sem:n,password:e});A.f.fpw=``,X(),K(`حُذف ${r.memos+r.exams} ملف ووُفّرت ${v(r.bytes)}.`,`Removed ${r.memos+r.exams} file(s), freed ${v(r.bytes)}.`)},m(`حذف الملفات`,`Remove files`))},R.stuG=async e=>{let t=Le(e.id);if(t)try{await I(`stuGender`,{id:e.id,gender:t.gender===e.g?``:e.g}),$()}catch(e){F(e)}},R.stuCode=()=>{A.f.spc=hr(),X()},R.stuClr=()=>{A.f.sclr=!0,A.f.spc=``,X()},R.stuSave=async()=>{let e=A.f,t=String(e.sn||``).trim();if(t.length<3||!e.sg)return q(`اكتب اسم الطالب واختر الصف.`,`Type the student name and choose the grade.`);try{await I(`stuSave`,{...A.sid?{id:A.sid}:{},name:t,grade:+e.sg,section:+e.ss||0,parentName:String(e.spn||``).trim(),parentCode:String(e.spc||``).trim(),...l?{}:{gender:e.sgd===`m`||e.sgd===`f`?e.sgd:``},...e.sclr&&!String(e.spc||``).trim()?{clearCode:!0}:{}}),Y(),K(`تم حفظ بيانات الطالب.`,`Student saved.`),$()}catch(e){F(e)}},R.stuDel=e=>Q(m(`حذف الطالب «${P(e.id)}» من القوائم؟ تبقى سجلاته السابقة محفوظة في الأرشيف.`,`Remove “${P(e.id)}” from the lists? Earlier records stay in the archive.`),async()=>{await I(`stuDel`,{id:e.id}),K(`حُذف الطالب من القوائم.`,`Student removed from the lists.`)},m(`حذف`,`Delete`)),z.s.teachers=()=>`${G(`المعلمون`,`Teachers`,l?m(`تظهر هذه الأسماء في قائمة الدخول وفي قوائم المنصة.`,`These names appear in the sign-in list and across the platform.`):m(`يدخل كل معلم برمز شخصي من 6 أرقام. يظهر رمز كل معلم هنا دائمًا، ويمكنك طباعة بطاقته وحده أو بطاقات الجميع.`,`Each teacher signs in with a personal 6-digit code. Every code stays shown here; print one teacher’s card or everyone’s cards.`))}
  ${l?``:(()=>{let e=Ie(),t=e.filter(e=>!e.hasCode).length,n=e.filter(e=>e.code).length;return`<div class="card col"><h2>${m(`الرموز الشخصية للمعلمين`,`Teachers’ personal codes`)}</h2><p class="sm mut">${t?m(`${t} معلم بلا رمز بعد، ولا يستطيعون الدخول حتى يستلموا رموزهم.`,`${t} teacher(s) have no code yet and cannot sign in until they get one.`):m(`لكل المعلمين رموز. الرمز الجديد لمعلم يُلغي رمزه القديم ويخرجه من المنصة حتى يدخل بالجديد.`,`Every teacher has a code. A new code for a teacher ends their old code and signs them out until they use the new one.`)}</p><div class="row">${n?W(`tCardsAll`,m(`طباعة بطاقات الجميع (${n})`,`Print everyone’s cards (${n})`),{cls:`p`,ic:`print`}):``}${t?W(`tCodeMissing`,m(`توليد رموز لمن ليس له رمز`,`Make codes for teachers without one`),{cls:n?`s`:`p`,ic:`plus`}):``}${e.length?W(`tCodeAll`,m(`رموز جديدة للجميع`,`New codes for everyone`),{cls:`s`}):``}</div></div>`})()}
  <div class="card"><div class="fg">${V(m(`اسم المعلم`,`Teacher name`),cn(`tn`))}${V(m(`التخصص`,`Subject`),cn(`ts`))}<div class="f"><span>&nbsp;</span>${W(`tAdd`,m(`إضافة معلم`,`Add teacher`),{cls:`p`,ic:`plus`})}</div></div></div>
  ${l?U([m(`اسم المعلم`,`Teacher`),m(`التخصص`,`Subject`),``],Ie().map(e=>[h(e.name),h(de(e.subject)||`—`),W(`tDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})]),m(`لا يوجد معلمون في القائمة.`,`No teachers in the list.`)):U([m(`اسم المعلم`,`Teacher`),m(`التخصص`,`Subject`),m(`الرمز الشخصي`,`Personal code`),``],Ie().map(e=>[h(e.name),h(de(e.subject)||`—`),e.code?`<span class="ltr b" style="letter-spacing:2px">${h(e.code)}</span>`:e.hasCode?`<span class="bd">${m(`مُسلَّم — غير ظاهر`,`Issued — not shown`)}</span>`:`<span class="bd c-red">${m(`بلا رمز`,`No code`)}</span>`,`<div class="row">${e.code?W(`tCard`,m(`طباعة البطاقة`,`Print card`),{cls:`s`,ic:`print`,d:{id:e.id}}):``}${W(`tCodeOne`,e.hasCode?m(`رمز جديد`,`New code`):m(`توليد رمز`,`Make code`),{cls:`s`,d:{id:e.id}})}${W(`tDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),m(`لا يوجد معلمون في القائمة.`,`No teachers in the list.`))}`;function Cr(e){A.tcodes=e,J(()=>`${Z(m(`الرموز الجديدة`,`New codes`))}<p class="sm mut">${m(`حُفظت الرموز وتظهر دائمًا في قائمة المعلمين. اطبع البطاقات الآن أو لاحقًا، وسلّم كل معلم بطاقته وحده.`,`The codes are saved and always shown in the teacher list. Print the cards now or later, and give each teacher only their own card.`)}</p>${U([m(`اسم المعلم`,`Teacher`),m(`التخصص`,`Subject`),m(`الرمز`,`Code`)],(A.tcodes||[]).map(e=>[h(e.name),h(de(e.subject)||`—`),`<span class="ltr b">${h(e.code)}</span>`]),``)}<div class="row" style="justify-content:flex-end">${W(`tCodesCopy`,m(`نسخ القائمة`,`Copy list`),{cls:`s`})}${W(`tCodesPrint`,m(`طباعة البطاقات`,`Print cards`),{cls:`s`,ic:`print`})}${W(`close`,m(`تم`,`Done`),{cls:`p`})}</div>`,!0)}R.tCodeOne=e=>{let t=O.teachers.get(e.id)||{},n=async()=>{try{Cr((await I(`tCode`,{id:e.id})).codes)}catch(e){F(e)}};if(!t.hasCode)return n();Q(m(`رمز جديد لـ«${t.name}»؟ يتوقف رمزه القديم ويخرج من المنصة حتى يدخل بالرمز الجديد.`,`New code for “${t.name}”? Their old code stops working and they are signed out until they use the new one.`),n,m(`رمز جديد`,`New code`))},R.tCodeMissing=async()=>{try{Cr((await I(`tCode`,{missing:!0})).codes)}catch(e){F(e)}},R.tCodesCopy=async()=>{try{await navigator.clipboard.writeText((A.tcodes||[]).map(e=>`${e.name}\t${e.code}`).join(`
`)),K(`نُسخت القائمة.`,`List copied.`)}catch{q(`تعذّر النسخ؛ استخدم الطباعة.`,`Could not copy; use Print instead.`)}},R.tCodesPrint=()=>Mr(`t`,(A.tcodes||[]).map(Dr)),R.tCodeAll=()=>Q(m(`رموز جديدة لكل المعلمين (${Ie().length})؟ تتوقف كل الرموز الحالية، ويخرج المعلمون من المنصة حتى يدخلوا بالرموز الجديدة.`,`New codes for all teachers (${Ie().length})? Every current code stops working and teachers are signed out until they use the new ones.`),async()=>{try{Cr((await I(`tCode`,{})).codes)}catch(e){F(e)}},m(`رموز جديدة للجميع`,`New codes for everyone`)),R.tCard=e=>{let t=O.teachers.get(e.id);t&&t.code&&Mr(`t`,[Dr(t)])},R.tCardsAll=()=>Mr(`t`,Ie().filter(e=>e.code).map(Dr));let wr=/^https:\/\//.test(location.href)&&!l?location.origin+location.pathname.replace(/[^/]*$/,``):`https://islamloooomaa-rgb.github.io/daam-site/`,Tr=``;function Er(){if(Tr)return Tr;let e=Ae(wr,{ecc:`M`,border:2}),t=``;for(let n=0;n<e.size;n++)for(let r=0;r<e.size;r++)e.data[n][r]&&(t+=`M${r},${n}h1v1h-1z`);return Tr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e.size} ${e.size}" shape-rendering="crispEdges"><rect width="${e.size}" height="${e.size}" fill="#fff"/><path d="${t}" fill="#0f3a2e"/></svg>`}let Dr=e=>({name:e.name,sub:de(e.subject)||``,code:e.code});function Or(){let e=new Map;for(let t of N()){if(!t.parentCode)continue;let n=e.get(t.parentCode)||{code:t.parentCode,parent:``,kids:[]};!n.parent&&t.parentName&&(n.parent=t.parentName),n.kids.push(t),e.set(t.parentCode,n)}return[...e.values()]}let kr=e=>({name:e.parent,kids:e.kids.map(e=>({n:e.name,c:pe(e.grade)+(+e.section?` / `+e.section:``)})),code:e.code});R.pCard=e=>{let t=Le(e.id),n=t&&Or().find(e=>e.code===t.parentCode);n&&Mr(`p`,[kr(n)])},R.pCardsAll=()=>J(()=>`${Z(m(`طباعة بطاقات أولياء الأمور`,`Print parent cards`))}<p class="sm mut">${m(`بطاقة واحدة لكل أسرة؛ الإخوة الذين يشتركون في رمز واحد تجمعهم بطاقة واحدة.`,`One card per family; siblings who share a code are on one card.`)}</p><div class="fg">${V(m(`الصف`,`Grade`),sn(`pcg`,H.grade(),{ph:m(`كل الصفوف`,`All grades`)}))}${V(m(`الشعبة`,`Section`),sn(`pcs`,H.sec(),{ph:m(`كل الشعب`,`All sections`)}))}</div><div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`pCardsGo`,m(`طباعة`,`Print`),{cls:`p`,ic:`print`})}</div>`),R.pCardsGo=()=>{let e=+B(`pcg`)||0,t=+B(`pcs`)||0,n=Or().filter(n=>n.kids.some(n=>(!e||+n.grade===e)&&(!t||+n.section===t)));if(!n.length)return q(`لا توجد رموز لأولياء الأمور في هذا الاختيار.`,`No parent codes in this choice.`);Y(),Mr(`p`,n.map(kr))};let Ar=e=>String(e||``).trim().replace(/\s+/g,` `);function jr(){let e=new Map;for(let t of N()){let n=Ar(t.parentName);n&&t.parentCode&&(e.has(n)||e.set(n,[]),e.get(n).push(t))}return[...e.entries()].filter(([,e])=>new Set(e.map(e=>e.parentCode)).size>1).map(([e,t])=>{let n={};t.forEach(e=>{n[e.parentCode]=(n[e.parentCode]||0)+1});let r=t.reduce((e,t)=>n[t.parentCode]>n[e]?t.parentCode:e,t[0].parentCode);return{parent:e,keep:r,kids:[...t.filter(e=>e.parentCode===r),...t.filter(e=>e.parentCode!==r)]}})}R.sibOpen=()=>{let e=jr();if(!e.length)return K(`لا يوجد إخوة برموز مختلفة؛ كل الطلاب الذين لهم نفس اسم ولي الأمر يشتركون في رمز واحد.`,`No siblings with different codes; students with the same parent name already share one code.`);A.sib=e,A.sibOn=e.map(()=>!0),J(()=>{let e=A.sibOn.filter(Boolean).length;return`${Z(m(`توحيد رموز الإخوة`,`Join siblings’ codes`))}<p class="sm mut">${m(`هؤلاء طلاب لهم نفس اسم ولي الأمر ولكل منهم رمز مختلف. عند التوحيد يدخل ولي الأمر برمز واحد ويرى أبناءه كلهم، ويتنقل بينهم من اختيار «الطالب». الرمز المعتمد يبقى كما هو، وتتوقف الرموز الأخرى. أزل الاختيار عن أي أسرة لست متأكدًا أنهم إخوة فيها.`,`These students have the same parent name but different codes. Once joined, the parent signs in with one code and sees all their children, switching between them from “Student”. The kept code stays the same; the other codes stop working. Untick any family you are not sure about.`)}</p>${A.sib.map((e,t)=>`<div class="card col" style="gap:6px;${A.sibOn[t]?``:`opacity:.55`}"><div class="row sp"><b>${h(m(`ولي الأمر: `,`Parent: `)+e.parent)}</b>${W(`sibT`,A.sibOn[t]?m(`✓ سيُوحَّد`,`✓ Will be joined`):m(`لن يُوحَّد`,`Not joined`),{cls:A.sibOn[t]?`s p`:`s`,d:{i:t}})}</div>${e.kids.map(t=>`<div class="row sp sm"><span>${h(t.name)} <span class="mut">— ${h(S(t.grade,t.section))}</span></span><span><span class="ltr b">${h(t.parentCode)}</span> ${t.parentCode===e.keep?`<span class="bd c-green">${m(`المعتمد`,`Kept`)}</span>`:`<span class="mut">${m(`يصبح `,`becomes `)}<span class="ltr b">${h(e.keep)}</span></span>`}</span></div>`).join(``)}</div>`).join(``)}<div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${e?W(`sibGo`,m(`توحيد المحدد (${e})`,`Join selected (${e})`),{cls:`p`}):``}</div>`},!0)},R.sibT=e=>{A.sibOn[+e.i]=!A.sibOn[+e.i],X()},R.sibGo=async()=>{let e=A.sib.filter((e,t)=>A.sibOn[t]),t=0;try{for(let n of e)await rt(`stuJoin`,{ids:n.kids.map(e=>+e.id)}),t++}catch(e){F(e)}await ot(),Y(),t&&K(`وُحِّدت رموز ${t} أسرة. اطبع بطاقاتهم الجديدة من «طباعة البطاقة».`,`Joined the codes of ${t} famil${t===1?`y`:`ies`}. Print their new cards with “Print card”.`),$()};function Mr(e,t){if(!t.length)return q(`لا توجد رموز للطباعة.`,`No codes to print.`);let n=window.open(``,`_blank`);if(!n)return q(`اسمح بالنوافذ المنبثقة للطباعة.`,`Allow pop-ups to print.`);let r=e===`t`,i=Er(),a=wr.replace(/^https:\/\//,``).replace(/\/$/,``),s=e=>r?m(`بدعمك وتفهّمك يصل طلبتنا من أصحاب الهمم إلى أبعد مما نتوقع… شكرًا لأنك جزء من رحلة نجاحهم.`,`With your support and understanding, our students of determination go further than we imagine. Thank you for being part of their journey.`):e.kids.length>1?m(`أبناؤكم في أيدٍ أمينة؛ نتابع تقدمهم خطوة بخطوة، ونشارككم كل إنجاز يحققونه.`,`Your children are in safe hands; we follow their progress step by step and share every achievement with you.`):m(`ابنكم في أيدٍ أمينة؛ نتابع تقدمه خطوة بخطوة، ونشارككم كل إنجاز يحققه.`,`Your child is in safe hands; we follow their progress step by step and share every achievement with you.`);n.document.write(`<!doctype html><html dir="${m(`rtl`,`ltr`)}" lang="${m(`ar`,`en`)}"><head><meta charset="utf-8"><title>${r?m(`بطاقات دخول المعلمين`,`Teacher sign-in cards`):m(`بطاقات دخول أولياء الأمور`,`Parent sign-in cards`)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap"><style>
@page{size:A4;margin:9mm}*{box-sizing:border-box}
body{margin:0;font-family:"Tajawal","Segoe UI",Tahoma,sans-serif;color:#122826;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.sheet{display:grid;grid-template-columns:repeat(2,93mm);grid-auto-rows:67mm;gap:3.5mm 5mm;justify-content:center}
.cd{position:relative;overflow:hidden;break-inside:avoid;background:#fff;border:1.3px solid #1a7a5c;border-radius:4mm;padding:3.4mm 3.6mm 2.6mm;display:flex;flex-direction:column;gap:1.6mm}
.cd::before{content:"";position:absolute;inset:0 0 auto 0;height:1.8mm;background:#1a7a5c}
.top{display:flex;align-items:center;justify-content:space-between;gap:2mm;padding-bottom:1.4mm;border-bottom:1px solid #cbe4d6}
.top img{height:8.5mm;max-width:50mm;object-fit:contain}
.brand{text-align:end;line-height:1.15}.brand b{display:block;color:#125e46;font-size:12.5pt;font-weight:800}.brand span{font-size:7pt;color:#3f5a56}
.mid{display:flex;gap:3mm;align-items:center;flex:1;min-height:0}
.info{flex:1;min-width:0;display:flex;flex-direction:column;gap:.7mm}
.who{font-size:7pt;color:#3f5a56}.nm{font-size:11pt;font-weight:800;line-height:1.25}.kid{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:1.6mm;line-height:1.3}.kid b{font-size:9pt;font-weight:800}.kid span{font-size:6.8pt;color:#3f5a56;white-space:nowrap}.many .kid b{font-size:7.8pt}.many .kid{line-height:1.15}.many .codebox b{font-size:15pt}
.sub{font-size:7.8pt;color:#3f5a56;line-height:1.2}
.codebox{margin-top:.8mm;border:1.2px dashed #1a7a5c;background:#eaf6ef;border-radius:2.5mm;padding:.6mm 2.6mm;display:flex;align-items:center;justify-content:space-between;gap:2mm}
.codebox span{font-size:7pt;color:#125e46;font-weight:700}.codebox b{font-family:"Segoe UI",Tahoma,sans-serif;font-size:18pt;letter-spacing:2.4pt;font-weight:800;color:#0f3a2e}
.how{font-size:6.6pt;color:#3f5a56}
.qr{width:23mm;flex:none;text-align:center;line-height:1.1}.qr svg{width:23mm;height:23mm;display:block}.qr small{font-size:6.4pt;color:#125e46;font-weight:700}
.msg{margin:0;font-size:7.6pt;line-height:1.45;color:#125e46;background:#f3faf6;border-radius:2mm;padding:1.1mm 2.2mm;border-inline-start:2px solid #1a7a5c}
.foot{display:flex;justify-content:space-between;gap:2mm;font-size:6.2pt;color:#3f5a56}
@media screen{body{background:#eef2f1;padding:8mm 0}.sheet{width:200mm;margin:auto}}
</style></head><body><div class="sheet">${t.map(e=>`<div class="cd${!r&&e.kids.length>2?` many`:``}"><div class="top"><img src="${o}" alt=""><div class="brand"><b>${m(`منصة دعم`,`Daam`)}</b><span>${m(`قسم التربية الخاصة`,`Special Education Department`)}</span></div></div>
<div class="mid"><div class="info"><div class="who">${r?m(`المعلم/ة`,`Teacher`):m(`ولي أمر`,`Parent of`)}</div><div class="nm">${h(r?e.name:e.kids.length?``:e.name)}${r?``:e.kids.map(e=>`<div class="kid"><b>${h(e.n)}</b><span>${h(e.c)}</span></div>`).join(``)}</div>${r&&e.sub?`<div class="sub">${h(e.sub)}</div>`:``}
<div class="codebox"><span>${m(`رمز الدخول`,`Sign-in code`)}</span><b dir="ltr">${h(e.code)}</b></div><div class="how">${r?m(`افتح المنصة ← «معلم تعليم عام» ← أدخل الرمز`,`Open Daam → “General teacher” → enter the code`):m(`افتح المنصة ← «ولي أمر» ← أدخل الرمز`,`Open Daam → “Parent” → enter the code`)}</div></div>
<div class="qr">${i}<small>${m(`امسح للدخول`,`Scan to open`)}</small></div></div>
<p class="msg">${s(e)}</p><div class="foot"><span>${m(`هذا الرمز خاص بك، يُرجى عدم مشاركته.`,`This code is yours; please do not share it.`)}</span><span dir="ltr">${h(a)}</span></div></div>`).join(``)}</div></body></html>`),n.document.close();let c=()=>{n.focus(),n.print()},l=n.document.fonts&&n.document.fonts.ready;(l?Promise.race([l,new Promise(e=>setTimeout(e,2500))]):Promise.resolve()).then(()=>setTimeout(c,250)),rt(`cardsLog`,{kind:e,n:t.length}).catch(()=>{})}R.tAdd=async()=>{let e=String(B(`tn`)).trim().replace(/\s+/g,` `);if(e.length<3)return q(`اكتب اسم المعلم.`,`Type the teacher name.`);if(Ie().some(t=>t.name===e))return q(`هذا الاسم موجود في القائمة.`,`This name is already in the list.`);try{let t=await I(`tAdd`,{name:e,subject:String(B(`ts`)).trim()});A.f.tn=``,A.f.ts=``,K(t&&t.code?m(`أضيف المعلم، ورمزه: `,`Teacher added. Code: `)+t.code:m(`أضيف المعلم.`,`Teacher added.`)),$()}catch(e){F(e)}},R.tDel=e=>Q(m(`حذف «${(O.teachers.get(e.id)||{}).name}» من قائمة المعلمين؟ تبقى اختباراته السابقة محفوظة.`,`Remove “${(O.teachers.get(e.id)||{}).name}” from the teacher list? Their earlier exams stay saved.`),async()=>{await I(`tDel`,{id:e.id})},m(`حذف`,`Delete`)),z.s.settings=()=>`${G(`الإعدادات`,`Settings`)}${Ur()}${l?``:`<div class="card col"><h2>${m(`رموز دخول معلمي التعليم العام`,`General education teacher sign-in codes`)}</h2><p class="sm mut">${m(`لكل معلم رمز شخصي يُولَّد من صفحة المعلمين.`,`Each teacher has a personal code, made on the Teachers page.`)}</p><div class="row">${W(`goTeachers`,m(`فتح صفحة المعلمين`,`Open the Teachers page`),{cls:`s`})}</div></div>`}${l?`<div class="card col"><h2>${m(`كلمة مرور معلمي التربية الخاصة`,`Special education password`)}</h2><div class="fg">${V(m(`كلمة المرور الحالية`,`Current password`),`<input type="password" class="ltr" data-f="pwo" autocomplete="off" value="${h(B(`pwo`))}">`)}${V(m(`كلمة المرور الجديدة (6 أحرف على الأقل)`,`New password (at least 6 characters)`),`<input type="password" class="ltr" data-f="pwn" autocomplete="off" value="${h(B(`pwn`))}">`)}<div class="f"><span>&nbsp;</span>${W(`pwChange`,m(`تغيير كلمة المرور`,`Change password`),{cls:`p`})}</div></div></div>`:``}
  <div class="card col"><h2>${m(`العام والفصل الدراسي الحالي`,`Current academic year and semester`)}</h2><p class="sm mut">${m(`يحددان ما يظهر افتراضيًا لجميع المستخدمين، وما يراه ولي الأمر من أنشطة واستبيان.`,`These set what everyone sees by default, and which activities and survey parents see.`)}</p><div class="fg">${V(m(`العام الدراسي`,`Academic year`),sn(`cy`,H.year(),{val:B(`cy`,Ne()),ph:!1}))}${(()=>{let e=O.settings.get(`main`)||{},t=A.f.cauto==null?e.auto!==!1:A.f.cauto;return`${V(m(`الفصل الدراسي`,`Semester`),t?`<input type="text" value="${h(C(Pe())+` — `+m(`تلقائي`,`automatic`))}" disabled>`:sn(`cs`,H.sem(),{val:B(`cs`,e.manualSem||Pe()),ph:!1}))}</div>
  <label class="chk ${t?`on`:``}"><input type="checkbox" data-cauto="1"${t?` checked`:``}>${m(`تحديد الفصل الحالي تلقائيًا حسب التقويم الأكاديمي`,`Set the current semester automatically from the academic calendar`)}</label>
  <p class="xs mut">${m(`التقويم الأكاديمي 2026-2027: الفصل الأول من 24 أغسطس 2026، والثاني من 4 يناير 2027، والثالث من 12 أبريل 2027. ألغِ التحديد لاختيار الفصل يدويًا؛ يبقى اختيارك حتى تغيّره أو تعيد التحديد التلقائي.`,`Academic calendar 2026-2027: first semester from 24 August 2026, second from 4 January 2027, third from 12 April 2027. Untick to choose the semester by hand; your choice stays until you change it or turn automatic back on.`)}</p>`})()}<div class="row">${W(`setSave`,m(`حفظ`,`Save`),{cls:`p`})}</div></div>
  <div class="card col"><h2>${m(`التنبيه الصوتي والنطق`,`Sound and voice alerts`)}</h2><div class="row"><label class="chk ${Me.sound?`on`:``}"><input type="checkbox" data-pref="sound"${Me.sound?` checked`:``}>${m(`نغمة التنبيه`,`Alert chime`)}</label><label class="chk ${Me.voice?`on`:``}"><input type="checkbox" data-pref="voice"${Me.voice?` checked`:``}>${m(`النطق الصوتي للإشعار`,`Read notifications aloud`)}</label>${W(`testSnd`,m(`تجربة الصوت`,`Test sound`),{ic:`snd`})}</div><p class="xs mut">${m(`يعمل الصوت بعد أول ضغطة داخل المنصة، ويتبع إعدادات المتصفح والجهاز.`,`Sound works after your first tap in the platform and follows browser and device settings.`)}</p></div>
  <div class="card col" style="border-color:var(--red)"><h2>${m(`بدء التشغيل الفعلي: حذف بيانات التجربة`,`Going live: delete test data`)}</h2><p class="sm mut">${m(`يحذف كل ما أُدخل أثناء التجربة ويُبقي أسماء الطلاب والمعلمين ورموز أولياء الأمور والإعدادات. استخدمه مرة واحدة قبل مشاركة المنصة مع المعلمين.`,`Deletes everything entered while testing and keeps student and teacher names, parent codes and settings. Use it once before sharing the platform with teachers.`)}</p><div class="fg">${Ir(`wpw`)}<div class="f"><span>&nbsp;</span>${W(`wipe`,m(`حذف كل بيانات التجربة`,`Delete all test data`),{cls:`d`,ic:`trash`})}</div></div></div>`,R.goTeachers=()=>wn(`teachers`),R.pwChange=async()=>{try{await I(`pwChange`,{old:String(B(`pwo`)),password:String(B(`pwn`))}),A.f.pwo=``,A.f.pwn=``,K(`تم تغيير كلمة المرور.`,`The password was changed.`),$()}catch(e){F(e)}},R.setSave=async()=>{let e=O.settings.get(`main`)||{},t=A.f.cauto==null?e.auto!==!1:!!A.f.cauto;try{await I(`setSave`,{year:B(`cy`,Ne()),sem:+B(`cs`,e.manualSem||Pe()),auto:t}),A.f.cauto=null,A.year=null,A.sem=null,K(`تم حفظ الإعدادات.`,`Settings saved.`),$()}catch(e){F(e)}},R.memoDel=()=>{let{sid:e,sj:t,sem:n}=A.memo,r=(Zn(e,t,j(),n)||{}).id;Q(m(`حذف مذكرة ${x(t)} للطالب ${P(e)} بجميع نسخها نهائيًا؟`,`Permanently delete the ${x(t)} notes for ${P(e)}, with all versions?`),async()=>{await I(`memoDel`,{id:r}),K(`حُذفت المذكرة.`,`Notes deleted.`),X()},m(`حذف`,`Delete`))},R.wipe=()=>{let e=String(B(`wpw`));if(!e)return q(`اكتب رمز الحماية الصحيح لتأكيد الحذف.`,`Type the correct security code to confirm.`);Q(m(`سيُحذف نهائيًا كل ما أُدخل للتجربة: الجدولات، الاختبارات، المذكرات، طلبات الدعم، متطلبات الطلاب، الأنشطة والمشاركات، الاستبيانات، الإشعارات وسجل الإنجاز. تبقى أسماء الطلاب والمعلمين والإعدادات. لا يمكن التراجع.`,`Everything entered while testing will be permanently deleted: schedules, exams, notes, support requests, student requirements, activities and submissions, surveys, notifications and the achievement log. Student and teacher names and settings are kept. This cannot be undone.`),async()=>{bn(m(`جارٍ حذف بيانات التجربة…`,`Deleting test data…`),``,null,15e3),await I(`wipe`,{password:e}),A.f.wpw=``,Rt=new Set,K(`تم حذف جميع بيانات التجربة. المنصة جاهزة للتشغيل الفعلي.`,`All test data was deleted. The platform is ready for real use.`)},m(`حذف كل بيانات التجربة`,`Delete all test data`))},R.testSnd=()=>{Tt(),Et(2),Dt(m(`هذا اختبار للتنبيه الصوتي في منصة دعم`,`This is a test of the Daam voice alert`))};let Nr={lib:[`مكتبة الأدوات والاستعارة`,`Tool library and loans`],req:[`طلبات الدعم الفوري`,`Instant support requests`],sched:[`جدولات الاختبارات`,`Exam schedules`],exam:[`مراجعة الاختبارات`,`Exam review`],reqs:[`متطلبات الطلاب`,`Student requirements`],memo:[`مذكرات الطلاب`,`Student notes`],parent:[`أولياء الأمور`,`Parents`],admin:[`إدارة البيانات`,`Data management`]},Pr={loan_set:`lib`,loan_out:`lib`,loan_return:`lib`,loan_del:`lib`,shelf_set:`lib`,lib_hide:`lib`,req_status:`req`,req_del:`req`,sched_status:`sched`,exam_status:`exam`,exam_del:`exam`,req_save:`reqs`,req_bulk:`reqs`,memo_approve:`memo`,memo_del:`memo`,mreq_save:`memo`,act_del:`parent`,sub_del:`parent`,act_save:`parent`,act_review:`parent`,survey_save:`parent`,survey_reopen:`parent`,remind:`parent`,stu_save:`admin`,stu_del:`admin`,t_add:`admin`,t_del:`admin`,settings:`admin`,arch_del:`admin`,arch_bulk:`admin`,files_free:`admin`,wipe:`admin`,pw_set:`admin`,pw_change:`admin`,template_set:`admin`,part_set:`req`,part_del:`req`,prompt_save:`admin`,tcode:`admin`,t_code:`admin`,cards_print:`admin`,stu_join:`admin`};function Fr(e){let t=e.p||{},n=t.subject?x(t.subject):``,r=t.grade?S(t.grade,t.section):``,i=t.student?P(t.student):``,a=t.sem?C(t.sem):``;switch(e.type){case`req_status`:return m(`${T(ve,t.rt)} للطالب ${i} (طلب ${t.teacher}): ${T(ye,t.status)}`,`${T(ve,t.rt)} for ${i} (requested by ${t.teacher}): ${T(ye,t.status)}`)+(t.action?m(` — الإجراء: `,` — Action: `)+t.action:``)+(t.outcome?m(` — النتيجة: `,` — Outcome: `)+t.outcome:``);case`req_del`:return m(`حذف طلب ${T(ve,t.rt)} للطالب ${i} (طلب ${t.teacher})`,`Deleted the ${T(ve,t.rt)} request for ${i} (requested by ${t.teacher})`);case`sched_status`:return m(`جدولة ${w(t.xt)} في ${n} — ${r} (${t.teacher}): ${T(_e,t.status)}`,`Schedule for ${w(t.xt)} in ${n} — ${r} (${t.teacher}): ${T(_e,t.status)}`);case`exam_status`:return m(`اختبار ${n} — ${a} — ${r} (${t.teacher}): ${T(ge,t.status)}`,`${n} exam — ${a} — ${r} (${t.teacher}): ${T(ge,t.status)}`)+(t.comment?m(` — الملاحظات: `,` — Comments: `)+t.comment:``);case`exam_del`:return m(`حذف اختبار ${n} — ${a} — ${r} (${t.teacher})`,`Deleted the ${n} exam — ${a} — ${r} (${t.teacher})`);case`req_save`:return m(`تحديد متطلبات الطالب ${i} — ${a} ${t.year}: ${t.n} اختبارات مطلوبة`,`Set requirements for ${i} — ${a} ${t.year}: ${t.n} exams required`);case`req_bulk`:return t.what===`teachers_clear`?m(`إلغاء إسناد المعلمين من الجدول المدرسي: يرفع كل معلم اختبارات طلابه بنفسه`,`Cleared the teachers assigned from the timetable: each teacher uploads their own students’ exams`):t.what===`teachers`?m(`تحديد المعلم المسؤول عن كل اختبار مطلوب من الجدول المدرسي (الصفوف 1–10)`,`Set the responsible teacher for each required exam from the school timetable (grades 1–10)`):m(`تحديد الاختبارات المطلوبة لطلاب الصفوف 1–10 (الفصول الثلاثة) — ${t.year}: ${t.n} اختبارًا مطلوبًا`,`Set required exams for grades 1–10 (all three semesters) — ${t.year}: ${t.n} exams required`);case`memo_approve`:return t.on?m(`اعتماد مذكرة ${n} للطالب ${i} وإتاحتها لولي الأمر`,`Approved ${n} notes for ${i} and shared them with the parent`):m(`إلغاء اعتماد مذكرة ${n} للطالب ${i}`,`Withdrew approval of ${n} notes for ${i}`);case`mreq_save`:return m(`تحديد المذكرات المطلوبة للطلاب — ${t.year}: ${t.n} مذكرة مطلوبة`,`Set required notes for students — ${t.year}: ${t.n} notes required`);case`memo_del`:return m(`حذف مذكرة ${n} للطالب ${i}`,`Deleted ${n} notes for ${i}`);case`act_del`:return m(`حذف نشاط أسري: `,`Deleted family activity: `)+t.title;case`sub_del`:return m(`حذف مشاركة ولي أمر الطالب ${i} في نشاط «${t.title}»`,`Deleted the submission from the parent of ${i} for “${t.title}”`);case`act_save`:return(t.edit?m(`تعديل نشاط أسري: `,`Edited family activity: `):m(`إضافة نشاط أسري: `,`Added family activity: `))+t.title+` — `+a;case`act_review`:return(t.status===`approved`?m(`اعتماد مشاركة ولي أمر الطالب `,`Approved the submission from the parent of `):m(`طلب استكمال من ولي أمر الطالب `,`Asked for completion from the parent of `))+i+m(` في نشاط «`,` for “`)+t.title+m(`»`,`”`);case`survey_save`:return m(`إعداد أو تحديث استبيان الرضا — ${a}`,`Prepared or updated the satisfaction survey — ${a}`);case`survey_reopen`:return m(`إعادة فتح الاستبيان لولي أمر الطالب ${i}`,`Reopened the survey for the parent of ${i}`);case`remind`:return m(`إرسال تذكير لولي أمر الطالب ${i}`,`Sent a reminder to the parent of ${i}`);case`stu_save`:return m(`إضافة أو تعديل بيانات الطالب `,`Added or edited student `)+t.name;case`stu_del`:return m(`حذف الطالب من القوائم: `,`Removed student from lists: `)+t.name;case`t_add`:return m(`إضافة معلم: `,`Added teacher: `)+t.name;case`t_del`:return m(`حذف معلم من القائمة: `,`Removed teacher from the list: `)+t.name;case`arch_del`:return t.kind===`exam`?m(`حذف نهائي من الأرشيف: اختبار ${n} — ${a} — ${r} (${t.teacher}) — ${t.year}`,`Permanently deleted from the archive: ${n} exam — ${a} — ${r} (${t.teacher}) — ${t.year}`):m(`حذف نهائي من الأرشيف: جدولة ${w(t.xt)} في ${n} — ${r} (${t.teacher}) بتاريخ ${g(t.date)}`,`Permanently deleted from the archive: ${w(t.xt)} schedule in ${n} — ${r} (${t.teacher}) on ${g(t.date)}`);case`files_free`:return m(`حذف ملفات ${P(t.student)} — ${C(t.sem)} ${t.year} مع إبقاء السجل: ${t.memos} مذكرة و${t.exams} اختبار (${v(t.bytes||0)})`,`Removed the files of ${P(t.student)} — ${C(t.sem)} ${t.year}, records kept: ${t.memos} note(s) and ${t.exams} exam(s) (${v(t.bytes||0)})`);case`arch_bulk`:return m(`حذف نتائج الأرشيف المعروضة: ${t.exams} اختبار و${t.schedules} جدولة`,`Deleted the archive results shown: ${t.exams} exam(s) and ${t.schedules} schedule(s)`);case`template_set`:return m(`تحديث ${Br(t.key)}: ${t.name}`,`Updated the ${Br(t.key)}: ${t.name}`);case`pw_set`:return m(`تحديد كلمة مرور معلمي التربية الخاصة`,`Set the special education password`);case`pw_change`:return m(`تغيير كلمة مرور معلمي التربية الخاصة`,`Changed the special education password`);case`wipe`:return m(`حذف بيانات التجربة قبل التشغيل الفعلي`,`Deleted the test data before going live`);case`loan_set`:return m(`${t.status===`approved`?`اعتماد`:`اعتذار عن`} طلب استعارة ${t.n} أداة (${g(t.from)} — ${g(t.to)}) — ${t.teacher}`,`${t.status===`approved`?`Approved`:`Declined`} a loan of ${t.n} tool(s) (${g(t.from)} — ${g(t.to)}) — ${t.teacher}`);case`loan_out`:return m(`تسليم ${t.n} أداة إلى ${t.teacher} (الإرجاع ${g(t.to)})`,`Handed ${t.n} tool(s) to ${t.teacher} (due ${g(t.to)})`);case`loan_return`:return m(`استلام ${t.n} أداة من ${t.teacher}: ${t.ok?`سليمة`:`مع ملاحظة — `+(t.comment||``)}${t.late?` (بعد الموعد)`:``}`,`Received ${t.n} tool(s) back from ${t.teacher}: ${t.ok?`good condition`:`with a note — `+(t.comment||``)}${t.late?` (late)`:``}`);case`loan_del`:return m(`حذف طلب استعارة ${t.n} أداة — ${t.teacher}`,`Deleted a loan of ${t.n} tool(s) — ${t.teacher}`);case`lib_hide`:return/s/.test(t.key)?m(`${t.hidden?`حذف`:`إعادة`} ${vi(t.key)}`,`${t.hidden?`Removed`:`Restored`} ${vi(t.key)}`):m(`${t.hidden?`حذف`:`إعادة`} الدولاب ${String(t.key).slice(1)}`,`${t.hidden?`Removed`:`Restored`} cabinet ${String(t.key).slice(1)}`);case`shelf_set`:return m(`${t.restored?`استعادة الصورة الأصلية`:`تغيير صورة`} ${vi(t.key)}`,`${t.restored?`Restored the original photo of`:`Replaced the photo of`} ${vi(t.key)}`);case`part_set`:return m(`${t.status===`approved`?`اعتماد`:`اعتذار عن`} شراكة: ${Mt(t.pt,t.title)} — ${i} (طلب ${t.teacher})`,`${t.status===`approved`?`Approved`:`Declined`} partnership: ${Mt(t.pt,t.title)} — ${i} (requested by ${t.teacher})`);case`part_del`:return m(`حذف شراكة: ${Mt(t.pt,t.title)} — ${i} (${t.teacher})`,`Deleted partnership: ${Mt(t.pt,t.title)} — ${i} (${t.teacher})`);case`prompt_save`:return t.reset?m(`استعادة الأمر الأصلي لـ«أمر متطلبات منصة دعم»`,`Restored the original Daam requirements prompt`):m(`تحديث «أمر متطلبات منصة دعم» ونشره للمعلمين`,`Updated the Daam requirements prompt for teachers`);case`tcode`:return m(`تغيير رمز دخول معلمي التعليم العام`,`Changed the general education teacher sign-in code`);case`stu_join`:return m(`توحيد رمز ${t.n||0} إخوة (${t.name||``})`,`Joined the code of ${t.n||0} siblings (${t.name||``})`);case`cards_print`:return t.kind===`t`?m(`طباعة ${t.n||0} بطاقة دخول للمعلمين`,`Printed ${t.n||0} teacher sign-in card(s)`):m(`طباعة ${t.n||0} بطاقة دخول لأولياء الأمور`,`Printed ${t.n||0} parent sign-in card(s)`);case`t_code`:return m(`توليد رموز شخصية لـ ${t.n||0} معلم`,`Made personal codes for ${t.n||0} teacher(s)`);case`settings`:return t.auto?m(`تحديث العام الحالي: ${t.year} — الفصل تلقائي حسب التقويم الأكاديمي`,`Updated current year: ${t.year} — semester set automatically from the academic calendar`):m(`تحديث العام والفصل الحالي: ${t.year} — ${C(t.sem)}`,`Updated current year and semester: ${t.year} — ${C(t.sem)}`)}return e.type}let Ir=e=>V(m(`رمز الحماية للتأكيد`,`Security code to confirm`),`<input type="password" class="ltr" data-f="${e}" autocomplete="off" value="${h(B(e))}">`),Lr=()=>`<div class="row">${l?``:W(`repPrint`,m(`طباعة`,`Print`),{ic:`print`})}${W(`repXlsx`,m(`تنزيل Excel`,`Download Excel`),{ic:`dl`})}${W(`repPdf`,m(`تنزيل PDF`,`Download PDF`),{cls:`p`,ic:`dl`})}</div>`;Dn.t.push([`report`,`chart`,`تقريري`,`My Report`]);let Rr=[{key:`iep`,ic:`form`,ar:`قالب الخطة التربوية الفردية`,en:`Individual Education Plan (IEP) template`,dAr:`يكتب فيه المعلم الخطة التربوية الفردية للطالب.`,dEn:`The teacher writes the student's individual education plan in this template.`,fmt:`Word`},{key:`exam`,ic:`file`,ar:`قالب الاختبار المعتمد`,en:`Approved exam template`,dAr:`القالب الرسمي لاختبار نهاية الفصل لطلبة أصحاب الهمم؛ يُستخدم كما هو دون تغيير تصميمه.`,dEn:`The official end-of-semester exam template for Students of Determination; use it as it is, without changing its design.`,fmt:`PowerPoint`}],zr=[`docx`,`pptx`,`xlsx`,`pdf`],Br=e=>{let t=Rr.find(t=>t.key===e);return t?m(t.ar,t.en):e},Vr=e=>O.templates.get(e),Hr=e=>`<p class="xs mut">${h(e.file.name)} — ${v(e.file.size)} — ${m(`آخر تحديث: `,`Last updated: `)}${g(e.at)}${e.by?` — `+h(e.by):``}</p>`;Dn.t.push([`templates`,`file`,`القوالب المعتمدة`,`Approved Templates`]),z.t.templates=()=>`${G(`القوالب المعتمدة`,`Approved Templates`,m(`نزّل القالب وعدّل عليه في Word أو PowerPoint كما هو، دون تغيير تصميمه. يحدّث معلم التربية الخاصة هذه القوالب عند الحاجة، فنزّل أحدث نسخة في كل مرة.`,`Download the template and edit it in Word or PowerPoint as it is, without changing its design. The special education teacher updates these templates when needed, so download the latest version each time.`))}
  <div class="sgrid">${Rr.map(e=>{let t=Vr(e.key);return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${D(e.ic)} ${h(m(e.ar,e.en))}</h3><span class="bd c-blue">${e.fmt}</span></div><p class="sm">${h(m(e.dAr,e.dEn))}</p>${t?Hr(t)+`<div class="row">${W(`tplDl`,m(`تنزيل القالب`,`Download template`),{cls:`p`,ic:`dl`,d:{k:e.key}})}</div>`:`<p class="sm mut">${m(`لم يرفع معلم التربية الخاصة هذا القالب بعد.`,`The special education teacher has not uploaded this template yet.`)}</p>`}</div>`}).join(``)}</div>`,R.tplDl=async e=>{let t=Vr(e.k);if(t){bn(m(`جارٍ تجهيز الملف…`,`Preparing the file…`));try{await bt(t.file.name,await yt(t.file))}catch(e){F(e)}}};let Ur=()=>`<div class="card col"><h2>${m(`القوالب المعتمدة لمعلمي التعليم العام`,`Approved templates for general education teachers`)}</h2><p class="sm mut">${m(`ما ترفعه هنا يظهر فورًا لجميع المعلمين في «القوالب المعتمدة» ويحل محل النسخة السابقة. الصيغ المسموحة: Word وPowerPoint وExcel وPDF حتى 20 ميجابايت.`,`What you upload here appears at once for every teacher under “Approved Templates” and replaces the previous version. Allowed formats: Word, PowerPoint, Excel and PDF, up to 20 MB.`)}</p>
  ${Rr.map(e=>{let t=Vr(e.key);return`<div class="card col" style="gap:8px;padding:14px"><h3>${h(m(e.ar,e.en))}</h3>${t?Hr(t)+`<div class="row">${W(`tplDl`,m(`تنزيل النسخة الحالية`,`Download current version`),{cls:`s`,ic:`dl`,d:{k:e.key}})}</div>`:`<p class="sm mut">${m(`لم يُرفع بعد.`,`Not uploaded yet.`)}</p>`}${un(`tpl_`+e.key,`.docx,.pptx,.xlsx,.pdf`,m(`اختر ملف القالب الجديد`,`Choose the new template file`))}<div class="row">${W(`tplUp`,A.tplBusy===e.key?m(`جارٍ الرفع…`,`Uploading…`):t?m(`استبدال القالب`,`Replace template`):m(`رفع القالب`,`Upload template`),{cls:`p`,ic:`up`,d:{k:e.key},dis:!!A.tplBusy})}</div></div>`}).join(``)}</div>`;R.tplUp=async e=>{let t=A.files[`tpl_`+e.k];if(!t)return q(`اختر ملف القالب أولًا.`,`Choose the template file first.`);A.tplBusy=e.k,$();try{let n=await vt(t,zr,`template`);await I(`templateSet`,{key:e.k,fileId:n}),A.files[`tpl_`+e.k]=null,K(`تم نشر القالب للمعلمين.`,`The template is now published for teachers.`)}catch(e){F(e)}A.tplBusy=null,$()},Dn.t.push([`prompt`,`copy`,`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`]);let Wr=()=>A.plang||p,Gr=()=>O.prompt&&O.prompt.get(`prompt`)||null,Kr=e=>{let t=Gr();return t&&t[e]||(e===`ar`?`# أمر متطلبات منصة دعم
## إعداد المذكرة التعليمية واختبار نهاية الفصل الدراسي والاختبارين التكوينيين لطلبة أصحاب الهمم

أنت متخصص في التربية الخاصة، وإعداد المناهج التعليمية، وتصميم المذكرات والاختبارات المدرسية لطلبة أصحاب الهمم، وفق المناهج والموجهات المعتمدة من وزارة التربية والتعليم في دولة الإمارات العربية المتحدة.

## بيانات العام الدراسي (تُحدَّث في بداية كل عام)

- **العام الدراسي الحالي: 2026-2027.** استخدمه في كل موضع يُطلب فيه العام الدراسي.
- **الفصول المنتهية:** أي فصل بدأت اختبارات نهايته حسب جدول التقويم الأكاديمي (البند الحادي عشر). حتى الآن: **الفصل الدراسي الأول منتهٍ**.
- **تاريخ اليوم:** إذا لم تكن متأكداً من تاريخ اليوم، اسأل المعلم عنه قبل بناء الجدول الزمني أو تحديد الفصول المنتهية.
- **خطة لفصل منتهٍ:** إذا كانت الخطة المرفقة لفصل دراسي واحد وكان هذا الفصل منتهياً، فلا تبدأ العمل؛ أخبر المعلم بذلك واسأله قبل إعداد أي ملف.

سأرفق لك 3 ملفات أساسية:

1. **الخطة التربوية الفردية للطالب:** وتتضمن الأهداف والمهارات والموضوعات المطلوب تدريسها وقياسها.
2. **كتاب المادة الدراسية:** وهو المرجع العلمي الأساسي لإعداد المحتوى والأسئلة.
3. **قالب الاختبار المعتمد:** وهو قالب رسمي بصيغة PowerPoint، ويجب استخدامه كما هو دون تغيير تصميمه أو تنسيقه.

مهمتك هي دراسة الملفات الثلاثة بعناية، ثم إعداد مذكرة تعليمية واختبار نهاية الفصل الدراسي وتدريبات تحاكي الاختبار، والاختبار التكويني الأول والاختبار التكويني الثاني، مع الالتزام الكامل بالتعليمات التالية.

## حماية بيانات الطالب

- لا تكتب اسم الطالب أو رقمه أو رقم هويته أو تشخيصه أو أي بيانات شخصية عنه في أي ملف تُعدّه.
- خانات اسم الطالب ورقمه في غلاف الاختبار تبقى فارغة ليكتبها الطالب.
- إذا احتجت إلى الإشارة إليه داخل الملفات، فاكتب «الطالب» فقط.

---

# حالة خاصة: إذا كانت الخطة التربوية الفردية للعام الدراسي كاملاً

**هذا القسم لا ينطبق إلا إذا كانت الخطة المرفقة تغطي الفصول الدراسية الثلاثة.** إذا كانت الخطة لفصل دراسي واحد، فتجاهل هذا القسم كاملاً واتبع التعليمات التالية كما هي.

إذا كانت الخطة للعام كاملاً:

1. **الفصول المنتهية لا تُعدّ لها متطلبات:** لا تُعِدّ متطلبات أي فصل بدأت اختبارات نهايته (انظر «بيانات العام الدراسي» أعلاه). ابدأ من أول فصل لم تبدأ اختبارات نهايته ثم ما بعده، وأخبر المعلم في بداية ردك بالفصول التي ستُعدّها ولماذا تخطيت الفصول المنتهية. مثال: حالياً **الفصل الدراسي الأول منتهٍ**، فتبدأ من **الفصل الدراسي الثاني** ثم الثالث.
2. **كل فصل على حدة:** لكل فصل متبقٍ أعِدّ مجموعة مستقلة كاملة كما لو كانت خطة فصلية: مذكرة تعليمية خاصة بالفصل، واختبار نهاية الفصل، والاختبار التكويني الأول، والاختبار التكويني الثاني، وفي آخر كل اختبار نموذج إجابته. استخدم أهداف ذلك الفصل فقط ومواعيده في التقويم الأكاديمي، وطبّق عليه جميع التعليمات التالية كما هي.
3. **فصلاً بعد فصل:** سلّم ملفات الفصل الأول المتبقي فقط، ثم اكتب: «انتهيت من الفصل الدراسي … اكتب (أكمل) لأبدأ الفصل الدراسي التالي». لا تبدأ الفصل التالي قبل أن يكتب المعلم «أكمل».
4. **أسماء الملفات:** اجعل اسم كل ملف يدل على المادة والصف والفصل، مثل: «مذكرة الرياضيات – الصف السابع – الفصل الثاني».
5. إذا لم يكن واضحاً هل الخطة لفصل واحد أم للعام كاملاً، اسأل المعلم قبل البدء.

---

# أولاً: دراسة وتحليل المرفقات

قبل البدء في إعداد الملفات:

1. اقرأ الخطة التربوية الفردية وحدد جميع الأهداف والمهارات والموضوعات المقررة.
2. راجع كتاب المادة وحدد الدروس والمعلومات المرتبطة بكل هدف.
3. تعرف على الصف الدراسي والحلقة الدراسية والمادة من الملفات المرفقة.
4. راجع قالب الاختبار المعتمد وافهم طريقة تنظيمه وتوزيع أقسامه ودرجاته.
5. تأكد من توافق الأهداف الموجودة في الخطة مع المحتوى الموجود في الكتاب.
6. لا تضف أي أهداف أو موضوعات غير واردة في الخطة التربوية الفردية.

إذا وجدت نقصاً أو تعارضاً بين الملفات، أو تعذر تحديد الحلقة الدراسية، أو لم تتوفر لديك الموجهات الرسمية اللازمة، اطلب التوضيح قبل البدء ولا تفترض معلومات من عندك.

# ثانياً: الالتزام بالموجهات العامة لاختبارات أصحاب الهمم

يجب الالتزام بالموجهات العامة المعتمدة لاختبارات أصحاب الهمم، ومراعاة الفروق الفردية ومستويات الطلبة، مع الالتزام بالتقسيم التالي (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر):

## الحلقة الأولى: الصفوف من 1 إلى 4

- إجمالي عدد الأسئلة: 15 سؤالاً.
- الدرجة النهائية: 100 درجة.
- أنواع الأسئلة:
  1. اختيار من متعدد، ويتكون كل سؤال من 3 بدائل فقط.
  2. التوصيل.

## الحلقة الثانية: الصفوف من 5 إلى 8

- إجمالي عدد الأسئلة: 20 سؤالاً.
- الدرجة النهائية: 100 درجة.
- أنواع الأسئلة:
  1. اختيار من متعدد، ويتكون كل سؤال من 4 بدائل.
  2. التوصيل.
  3. ملء الفراغ.

## الحلقة الثالثة: الصفوف من 9 إلى 12

- إجمالي عدد الأسئلة: 20 سؤالاً.
- الدرجة النهائية: 100 درجة.
- أنواع الأسئلة:
  1. اختيار من متعدد، ويتكون كل سؤال من 4 بدائل.
  2. إجابة قصيرة.

## طريقة عدّ الأسئلة

سؤال التوصيل أو ملء الفراغ يُعدّ **سؤالاً واحداً** من إجمالي عدد الأسئلة مهما كان عدد مفرداته؛ فمثلاً سؤال توصيل من 4 مفردات يُعدّ سؤالاً واحداً. وتبقى درجة كل مفردة مكتوبة بجوارها.

## شرط نسبة الاختيار من متعدد لجميع الحلقات

يجب أن تمثل أسئلة الاختيار من متعدد نسبة 75% من إجمالي درجات الاختبار لجميع الحلقات.

بناءً على ذلك:

- 75 درجة من أصل 100 تخصص لأسئلة الاختيار من متعدد.
- 25 درجة من أصل 100 تخصص لبقية أنواع الأسئلة المقررة للحلقة.

لا يجوز استبدال أنواع الأسئلة المحددة لكل حلقة بأنواع أخرى.

يجب مراعاة أن يكون عدد الأسئلة وأنواعها متوافقاً مع الحلقة الدراسية، وأن تكون الأسئلة المتبقية موزعة بطريقة مناسبة وعادلة.

# ثالثاً: ضوابط صياغة أسئلة الاختبار

التزم بالضوابط التالية:

1. أن تكون جميع الأسئلة مرتبطة بالأهداف التعليمية الواردة في الخطة.
2. أن تكون المعلومات مستمدة من كتاب المادة.
3. أن تتناسب صياغة الأسئلة مع المستوى الفعلي للطلبة المستهدفين.
4. استخدام عبارات قصيرة وواضحة ومباشرة.
5. تجنب الصياغات المعقدة والأسئلة التي تحتمل أكثر من إجابة.
6. تجنب الأسئلة التي تتضمن أكثر من مهارة في الوقت نفسه دون ضرورة.
7. مراعاة التدرج المناسب في مستوى الصعوبة.
8. عدم استخدام معلومات خارج نطاق المحتوى المقرر.
9. تجنب تكرار السؤال نفسه بصيغ مختلفة.
10. التأكد من وجود إجابة صحيحة وواضحة لكل سؤال.
11. استخدام صور أو رموز توضيحية عند الحاجة، بشرط أن تكون مرتبطة بالهدف التعليمي ولا تكشف الإجابة.
12. مراعاة وضوح الصور وحجم الخط وسهولة قراءة الاختبار.

# رابعاً: توزيع الدرجات

جميع اختبارات نهاية الفصل في الحلقات الثلاث يجب أن تكون من 100 درجة بالضبط.

يجب توزيع الدرجات وفق النسب التالية (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر):

| نوع الأسئلة | الدرجة |
|---|---:|
| اختيار من متعدد | 75 |
| الأنواع الأخرى المقررة للحلقة | 25 |
| الإجمالي | 100 |

التعليمات الإلزامية:

1. وزع درجات كل سؤال بصورة عادلة ومنطقية حسب عدد المفردات ومستوى الصعوبة.
2. حدد درجة كل سؤال بشكل واضح.
3. في أسئلة التوصيل، حدد درجة كل مفردة على حدة، وليس درجة السؤال الإجمالية فقط.
4. في أسئلة ملء الفراغ، حدد درجة كل فراغ.
5. في أسئلة الإجابة القصيرة، حدد الدرجة المخصصة للإجابة وعناصر الإجابة التي تستحق الدرجة.
6. اجعل مجموع درجات جميع الأسئلة والمفردات يساوي 100 بالضبط.
7. لا تترك أي سؤال أو مفردة دون تحديد درجتها.
8. أظهر الدرجة بجوار السؤال أو المفردة بطريقة واضحة للطالب والمعلم.
9. المجموع النهائي يظهر في جدول الدرجات في غلاف القالب؛ لا تُضف خانة مجموع جديدة في نهاية الاختبار.
10. أجرِ مراجعة حسابية نهائية للتأكد من صحة توزيع الدرجات قبل تسليم الاختبار.

يجب ألا يكون توزيع الدرجات شكلياً، بل يجب أن يتناسب مع عدد المفردات المطلوبة للإجابة عنها.

# خامساً: استخدام الأرقام الإنجليزية

هذا شرط إلزامي في جميع الاختبارات دون استثناء.

استخدم الأرقام الإنجليزية فقط:

0, 1, 2, 3, 4, 5, 6, 7, 8, 9

يُمنع استخدام الأرقام الهندية أو العربية في الاختبار.

يشمل ذلك:

- أرقام الأسئلة.
- أرقام البدائل.
- أرقام الصفحات.
- الدرجات.
- التواريخ.
- الأعداد داخل نصوص الأسئلة.
- أي أرقام أخرى تظهر في صفحات الاختبار.

يجب أن تكون جميع الأرقام المستخدمة داخل الاختبار باللغة الإنجليزية.

# سادساً: إعداد المذكرة التعليمية

أنشئ مذكرة تعليمية متكاملة بناءً على الخطة التربوية الفردية وكتاب المادة.

يجب أن تتضمن:

1. عنوان المذكرة واسم المادة والصف والفصل الدراسي.
2. تقسيم المحتوى إلى وحدات ودروس وفق الخطة.
3. شرحاً مبسطاً لكل موضوع.
4. توضيح المفاهيم والمعلومات الأساسية.
5. أمثلة تطبيقية مناسبة.
6. تدريبات متنوعة بعد الدروس.
7. أسئلة مراجعة تساعد على تثبيت المعلومات.
8. إبراز المهارات التي سيقيسها اختبار نهاية الفصل.

ضوابط المذكرة:

- تغطي جميع الأهداف التعليمية دون إغفال أي هدف.
- تستخدم لغة واضحة ومناسبة للطلبة.
- تراعي خصائص الطلبة من أصحاب الهمم والفروق الفردية.
- لا تتضمن معلومات علمية غير صحيحة.
- لا تتضمن موضوعات خارج الخطة.
- تكون منظمة وجذابة وسهلة القراءة والطباعة.
- تستخدم صوراً ورسومات توضيحية مناسبة عند الحاجة.

## قسم إلزامي: معايير التصميم والإخراج الفني للمذكرات التعليمية

يجب التعامل مع المذكرة التعليمية باعتبارها كتابًا تعليميًا مصغرًا موجّهًا للطالب وولي الأمر، وليست مجرد ملف نصي يحتوي على معلومات وأسئلة.

**الهدف:** إنتاج مذكرة تعليمية احترافية وجذابة بصريًا، تصلح للطباعة والاستخدام المنزلي، وتساعد ولي الأمر على تدريس المحتوى للطالب بسهولة، مع مراعاة الفروق الفردية واحتياجات طلاب التربية الخاصة.

### 1. الهوية البصرية والتنسيق العام

- تصميم إطار خارجي أنيق ومتناسق لجميع صفحات المذكرة، وليس صفحة الغلاف فقط.
- اعتماد هوية بصرية موحدة لجميع صفحات المذكرة.
- استخدام ألوان هادئة ومتناسقة ومريحة للعين، مع إمكانية تخصيص لون مميز لكل وحدة أو موضوع.
- تصميم غلاف احترافي يتضمن اسم المادة، الصف الدراسي، عنوان المذكرة، والفصل الدراسي (انظر «غلاف المذكرة» أدناه).
- وضع عناوين رئيسية وفرعية واضحة ومميزة بصريًا.
- استخدام مربعات وأقسام منظمة لتمييز المعلومات المهمة والتعريفات والقواعد والأمثلة.
- إضافة ترقيم للصفحات وترويسة وتذييل منسقين عند الحاجة.

### غلاف المذكرة (إلزامي)

يتضمن غلاف كل مذكرة، بهذا الترتيب من الأعلى:

1. **مجمع زايد التعليمي – سهيلة**
2. وتحته: **قسم التربية الخاصة**
3. عنوان المذكرة، واسم المادة، والصف، والفصل الدراسي، والعام الدراسي.
4. خانات الأسماء:
   - **اسم الطالب:** خانة فارغة (..................) يكتب فيها الطالب اسمه.
   - **معلم المادة:** خانة فارغة (..................) يكتب فيها المعلم اسمه.
   - **معلم التربية الخاصة:** حسب الحلقة وجنس الطالب:
     - طالب (ذكر) في الحلقة الثانية أو الثالثة: «معلم التربية الخاصة: أ. إسلام المغبون».
     - طالب (ذكر) في الحلقة الأولى: «معلمة التربية الخاصة: أ. مروة أبو جاموس».
     - طالبة في أي حلقة: «معلمة التربية الخاصة: أ. مروة أبو جاموس».
   - **مديرة المجمع: أ. مريم الغفلي**
- الحلقة الأولى: الصفوف 1–4، والثانية: الصفوف 5–8، والثالثة: الصفوف 9–12.
- إذا لم يتضح من الخطة هل هي لطالب أم لطالبة، فلا تسأل المعلم، واترك خانة معلم التربية الخاصة فارغة: «معلم/ة التربية الخاصة: ..................».
- لا تكتب أنت اسم الطالب في الغلاف؛ تبقى خانته فارغة (انظر «حماية بيانات الطالب»).

### 2. تنسيق المحتوى التعليمي

- تقسيم المذكرة إلى وحدات ودروس مرتبة ومتسلسلة.
- تقديم كل درس بطريقة واضحة تبدأ بعنوان الدرس والهدف التعليمي.
- إبراز المفاهيم الأساسية والمعلومات المهمة داخل إطارات أو مربعات مميزة.
- تنسيق الأمثلة المحلولة بصورة منفصلة عن التدريبات.
- استخدام الجداول والرسوم التوضيحية والأيقونات التعليمية عند الحاجة.
- ترك مساحات مناسبة للإجابة والكتابة والتدريب.
- تجنب تكديس المعلومات أو وضع نصوص طويلة في صفحة واحدة.
- عدم ترك مساحات فارغة كبيرة ناتجة عن سوء توزيع المحتوى.
- عدم فصل السؤال عن خياراته أو المثال عن شرحه بين صفحتين قدر الإمكان.

### 3. مراعاة خصائص طلاب التربية الخاصة

- استخدام خطوط عربية واضحة وسهلة القراءة.
- الالتزام بحجم خط كبير ومناسب للطالب، مع تمييز العناوين بأحجام أكبر.
- توفير تباعد مناسب بين الأسطر والفقرات والأسئلة.
- تجنب الخلفيات المزدحمة والزخارف التي تشتت الانتباه.
- استخدام الصور والرموز التوضيحية المناسبة عندما تساعد على فهم المعلومة.
- مراعاة مستوى الطالب الفعلي وفق خطته التربوية الفردية.
- عدم التضحية بوضوح المحتوى من أجل الزخرفة أو التصميم.

### 4. سهولة استخدام المذكرة من قِبل ولي الأمر

- يجب أن تكون المذكرة مفهومة ومنظمة بحيث يستطيع ولي الأمر استخدامها دون الحاجة إلى شرح إضافي من المعلم.
- تقديم شرح مبسط ومباشر يناسب مستوى الطالب.
- وضع أمثلة توضيحية محلولة قبل التدريبات.
- ترتيب التدريبات من السهل إلى الأصعب وفق مستوى الطالب.
- توضيح المطلوب من الطالب في كل نشاط بصورة مباشرة.
- استخدام عبارات تشجيعية مناسبة تعزز دافعية الطالب وثقته بنفسه.

### 5. جودة الطباعة والإخراج النهائي

- اعتماد مقاس A4 لجميع صفحات المذكرة.
- ضبط الهوامش والإطارات بحيث لا يتم قص أي محتوى عند الطباعة.
- التأكد من وضوح النصوص والصور والجداول بعد الطباعة.
- مراعاة أن تكون المذكرة اقتصادية في الطباعة، مع عدم استخدام خلفيات ملونة كثيفة دون ضرورة.
- المحافظة على تناسق التصميم بين جميع الصفحات.
- التأكد من عدم وجود صفحات مشوهة أو عناوين منفصلة أو عناصر متداخلة.

### 6. إلزامية تطبيق معايير التصميم

تُطبق هذه المعايير على جميع المذكرات التعليمية دون استثناء، بغض النظر عن المادة أو الصف أو مستوى الطالب.

لا يجوز إنتاج مذكرة بتنسيق نصي تقليدي أو صفحات بيضاء غير منظمة أو مجرد عناوين وأسئلة متتابعة دون إخراج فني مناسب.

يجب إجراء مراجعة نهائية للمذكرة بعد إنشائها للتأكد من:

1. جودة التصميم والإطار الخارجي لجميع الصفحات.
2. تناسق الألوان والخطوط والعناوين.
3. وضوح المحتوى وسهولة قراءته.
4. سلامة توزيع النصوص والصور والجداول.
5. صلاحية الملف للطباعة والاستخدام المنزلي.

**معيار القبول النهائي:** يجب أن تبدو المذكرة ككتاب تعليمي مدرسي منظم وجذاب، وليس كمستند Word عادي تم تجميع النصوص والأسئلة بداخله.

**ملاحظة تنفيذية:** نفّذ الإطار الخارجي بخاصية حدود الصفحة (Page Borders) في Word حتى يظهر في جميع الصفحات دون زيادة حجم الملف، ونفّذ المربعات والأقسام الملونة بحدود وتظليل خفيف للجداول والفقرات، لا بصور. وتبقى أنواع الخطوط وأحجامها كما في البند السابع.

# سابعاً: وضوح الخط وسهولة القراءة وتقليل حجم الملفات

هذه التعليمات إلزامية ويجب تطبيقها على المذكرة التعليمية والاختبار والتدريبات وجميع الملفات الناتجة.

## 1. وضوح الخط وحجمه

يجب تصميم جميع الملفات بما يضمن سهولة القراءة لطلبة أصحاب الهمم، مع مراعاة الفروق الفردية وصعوبات التعلم وضعف البصر.

### في المذكرة التعليمية (Word):

- نوع الخط: **Arial أو Tahoma** للنص العربي، و**Arial أو Calibri** للنص الإنجليزي، مع استخدام خط واحد في المذكرة كلها.
- حجم خط المتن لا يقل عن 18 نقطة، ويفضل 20 نقطة عند ملاءمة مساحة الصفحة.
- العناوين الرئيسية بحجم 24–28 نقطة.
- العناوين الفرعية بحجم 20–22 نقطة.
- استخدام تباعد مناسب بين الأسطر والفقرات.
- ترك مساحات بيضاء كافية بين الشروحات والتدريبات.
- عدم تكديس المعلومات أو وضع نصوص كثيرة في الصفحة الواحدة.
- إبراز الكلمات والمفاهيم المهمة بطريقة واضحة.
- التأكد من وضوح النص عند الطباعة بالأبيض والأسود أيضاً.

### اتجاه النص والرموز والجداول في ملفات Word:

- اضبط المستند كاملاً من اليمين لليسار (RTL): الاتجاه الافتراضي للفقرات، واتجاه الصفحة، واتجاه جميع الجداول، ولغة النص العربية.
- في مذكرة اللغة الإنجليزية: الفقرات العربية من اليمين لليسار، والفقرات الإنجليزية من اليسار لليمين، واجعل كل لغة في سطر أو خلية مستقلة قدر الإمكان.
- تأكد من سلامة الأرقام والأقواس عند خلط اللغتين، وأن العام الدراسي يظهر 2026-2027.
- لا تستخدم رموزاً خاصة كنص مثل ✓ ✏ ★ →، لأنها قد تظهر حروفاً غريبة على بعض الأجهزة. استخدم بدلاً منها صوراً صغيرة أو النقطة العادية (•).
- اجعل محاذاة النص داخل جميع الجداول **للوسط** (أفقياً وعمودياً).

### في الاختبارات (PowerPoint):

- إعطاء الأولوية القصوى لوضوح الأسئلة أمام الطالب.
- نوع الخط: Arial أو Tahoma للنص العربي (أو Dubai إذا كان مستخدماً في القالب ومتوفراً)، وArial أو Calibri للنص الإنجليزي، مع استخدام خط واحد في الاختبار كله.
- حجم نص السؤال 24 نقطة على الورقة المطبوعة.
- حجم بدائل الاختيار من متعدد 22 نقطة على الورقة المطبوعة.
- يجب أن تكون هذه الأحجام هي الأحجام الفعلية بعد الطباعة، وليست مجرد الأحجام المكتوبة داخل PowerPoint (انظر بند «حجم الشريحة» أدناه).
- جعل الأرقام والرموز والدرجات واضحة وسهلة التمييز.
- عدم تصغير الخط بهدف احتواء عدد أكبر من الأسئلة في الشريحة.
- إذا لم تتسع الشريحة للأسئلة بالخط المناسب، أضف شرائح جديدة مع المحافظة على التصميم الأصلي للقالب.
- تجنب تداخل النصوص أو تقارب الأسطر أو ازدحام الصور والاختيارات.
- اجعل مساحة الإجابة مناسبة لحجم كتابة الطالب.
- اترك مسافات كافية بين الاختيارات حتى يستطيع الطالب قراءتها وتحديد الإجابة بسهولة.

### حجم الشريحة حتى لا يصغر الخط عند الطباعة:

عند طباعة الشريحة على ورقة A4 يكبّر PowerPoint الشريحة أو يصغّرها لتملأ الورقة، فيتغير حجم الخط الفعلي على الورق. لذلك:

1. قبل إدخال الأسئلة، افتح «تصميم ← حجم الشريحة» في القالب، وسجّل مقاس الشريحة.
2. لا تغيّر مقاس شرائح القالب، لأن ذلك يشوّه تصميمه المعتمد.
3. احسب حجم الخط داخل PowerPoint بحيث يبقى على الورق 24 نقطة للسؤال و22 نقطة للبدائل:

| مقاس شريحة القالب | السؤال داخل PowerPoint | البدائل داخل PowerPoint |
|---|---:|---:|
| A4 رأسي 21 × 29.7 سم (مقاس قالب الاختبار المعتمد للمدرسة) | 26 | 24 |
| A4 أفقي أو 4:3 (عرض الشريحة 27.5 سم أو أقل) | 24 | 22 |
| عريض 16:9 (عرض الشريحة 33.867 سم) | 29 | 26 |
| مقاس آخر | 24 ÷ نسبة التكبير، مقرّباً للأعلى | 22 ÷ نسبة التكبير، مقرّباً للأعلى |

4. **نسبة التكبير** = الأصغر من (عرض الطباعة ÷ عرض الشريحة) و(ارتفاع الطباعة ÷ ارتفاع الشريحة). مساحة الطباعة في الورقة A4 بعد هوامش الطابعة: 28.7 × 20 سم للشريحة الأفقية، و20 × 28.7 سم للشريحة الرأسية (Portrait).
5. لا تستخدم أي حجم أصغر من الجدول، وإذا لم تتسع الشريحة أضف شرائح جديدة.
6. في قالب المدرسة المعتمد: نصوص «س ( ): اكتب السؤال هنا» مكتوبة بخط Arial حجم 16، وهي أماكن للأسئلة وليست عناصر ثابتة. اكتب الأسئلة بخط Arial بالأحجام أعلاه (26 للسؤال و24 للبدائل)، ولا تُبقِ حجم 16. العناوين الثابتة في القالب (مثل «الجزء: الموضوعي» و«لكل مفردة … درجات» وبيانات الغلاف) تبقى بخطها وحجمها كما هي، مع تعديل قيمها لتطابق الاختبار.
7. القالب يتسع لثلاثة أسئلة في الشريحة بحجم 16؛ بالأحجام المطلوبة ضع سؤالاً أو سؤالين في الشريحة، وأضف شرائح بنفس التصميم حتى تكتمل الأسئلة.
8. اذكر في نهاية عملك مقاس شريحة القالب وأحجام الخط التي استخدمتها.
9. ذكّر المعلم بطباعة الاختبار بخيار «شرائح بملء الصفحة» مع تفعيل «ملاءمة للورق»، ودون طباعة عدة شرائح في الورقة الواحدة، لأن ذلك يصغّر الخط.

### ملاحظة مهمة بشأن القالب المعتمد:

إذا كان قالب PowerPoint الأصلي يحتوي على خطوط صغيرة، حافظ على الهوية والتصميم العام للقالب، مع تحسين حجم النصوص المضافة بما يسمح بقراءتها بوضوح، دون تغيير العناصر الثابتة المعتمدة.

لا تجعل الالتزام بعدد الشرائح سبباً في تصغير الخط أو التضحية بسهولة القراءة.

الأولوية هي أن يتمكن الطالب من قراءة السؤال والاختيارات بوضوح دون إجهاد بصري.

## 2. تقليل حجم الملفات دون التأثير على الجودة

يجب أن تكون الملفات النهائية صغيرة الحجم قدر الإمكان حتى يسهل على المعلمين رفعها على منصة دعم وتنزيلها ومشاركتها.

التزم بالتالي:

1. ضغط الصور والرسومات داخل ملفات Word وPowerPoint.
2. استخدام صور محسّنة الحجم والدقة دون فقدان وضوح التفاصيل المهمة.
3. تجنب الصور الضخمة أو غير الضرورية.
4. عدم إدراج الصور بصيغ أو دقة مرتفعة دون حاجة.
5. إزالة العناصر المخفية والبيانات غير الضرورية التي تزيد حجم الملف.
6. استخدام إعدادات ضغط الوسائط المناسبة داخل Office.
7. عدم تحويل الصفحات أو الشرائح بالكامل إلى صور؛ يجب أن تظل النصوص قابلة للتحديد والتعديل.
8. الحفاظ على جودة الطباعة ووضوح النصوص والصور.
9. تجنب تكرار الصور نفسها داخل الملف بأحجام غير ضرورية.
10. اختيار الصيغ المناسبة التي تحقق التوازن بين الجودة وصغر الحجم.

## 3. فحص الملفات قبل التسليم

قبل تسليم الملفات النهائية:

- تأكد من أن حجم كل ملف مناسب للرفع على منصة دعم.
- حاول تقليل حجم الملفات قدر الإمكان دون التأثير على وضوحها.
- افتح الملفات وتحقق من أن الخطوط واضحة عند العرض والطباعة.
- تأكد من أن الصور والرسومات ما زالت واضحة بعد الضغط.
- تأكد من عدم حدوث أي تشوه في التنسيق نتيجة تقليل حجم الملفات.
- تأكد من أن الملفات تفتح بصورة طبيعية على برامج Microsoft Office.

**الأولوية الأساسية: وضوح المحتوى للطالب أولاً، ثم تقليل حجم الملف دون التضحية بجودة القراءة والطباعة.**

# ثامناً: إضافة تدريب على اختبار نهاية الفصل في نهاية المذكرة

في نهاية المذكرة، أضف قسماً مستقلاً بعنوان:

**تدريب على اختبار نهاية الفصل الدراسي**

يجب أن يكون هذا القسم بمثابة محاكاة تدريبية للاختبار الفعلي.

الشروط:

1. أن يحاكي أنواع الأسئلة المقررة للحلقة الدراسية (وفي مادة اللغة الإنجليزية: قسمي Reading وWriting وأنماطهما في البند الثاني عشر).
2. أن يتضمن تدريبات على جميع المهارات التي يقيسها الاختبار.
3. أن يتناسب مع مستوى الطالب.
4. أن يحتوي على أسئلة متنوعة وليست منسوخة حرفياً من الاختبار.
5. أن تكون أسئلته مشابهة للاختبار من حيث طريقة الصياغة ومستوى الصعوبة.
6. أن يساعد الطالب على فهم طريقة الإجابة والاستعداد للاختبار الفعلي.
7. أن يتضمن تدريباً كافياً على الاختيار من متعدد والأنواع الأخرى المقررة للحلقة.

# تاسعاً: الحفاظ على قالب الاختبار المعتمد بصيغة PowerPoint

هذه من أهم التعليمات في المهمة.

قالب الاختبار الذي سأرفقه لك هو ملف PowerPoint معتمد من المدرسة.

يجب العمل على نسخة من ملف PowerPoint الأصلي نفسه، وإدراج الأسئلة والمحتوى داخله.

**ممنوع تماماً تغيير القالب أو إعادة تصميمه.**

يجب الحفاظ على جميع العناصر التالية:

- تصميم الشرائح الأصلي.
- ألوان القالب.
- الخطوط وأحجامها الأصلية للعناصر الثابتة.
- الشعارات والهوية المؤسسية.
- الترويسة والتذييل.
- الجداول والخلايا والحدود.
- الهوامش والمحاذاة.
- خلفيات الشرائح.
- ترتيب الشرائح والأقسام.
- توزيع العناصر داخل كل شريحة.
- أي تعليمات أو بيانات ثابتة موجودة بالقالب.

المطلوب هو تعبئة القالب بالأسئلة والبيانات المطلوبة فقط.

## البيانات المتغيرة في القالب التي يجب تعديلها لتطابق الاختبار

قالب المدرسة يحتوي على بيانات مكتوبة مسبقاً كمثال، ويجب تعديل قيمها (دون تغيير خطها أو حجمها أو مكانها):

1. **الفصل الدراسي في الغلاف:** اكتب الفصل الصحيح (الأول أو الثاني أو الثالث) كما هو في الخطة التربوية الفردية المرفقة. إذا لم يكن الفصل واضحاً في الملفات، اسأل المعلم قبل إعداد الاختبار ولا تُبقِ القيمة المكتوبة في القالب.
2. **العام الدراسي:** العام الدراسي الحالي المذكور في «بيانات العام الدراسي».
3. **بيانات الغلاف الأخرى:** المادة والصف، وتبقى خانات اسم الطالب ورقمه فارغة ليكتبها الطالب.
4. **جدول الدرجات في الغلاف:** الجزء الموضوعي (الاختيار من متعدد) = 75، والجزء المقالي (الأنواع الأخرى المقررة للحلقة) = 25، والمجموع = 100.
5. **عنوان الجزء في كل شريحة:** «الجزء: الموضوعي» لشرائح الاختيار من متعدد، و«الجزء: المقالي» لشرائح الأنواع الأخرى.
6. **عبارة «لكل مفردة … درجات» في كل شريحة:** اكتب الدرجة الصحيحة لأسئلة تلك الشريحة وفق توزيعك. القيمة الموجودة في القالب (5 درجات) مثال فقط، ولا تصلح دائماً؛ فمثلاً في الحلقة الأولى 15 سؤالاً × 5 = 75 فقط. إذا اختلفت درجات الأسئلة داخل الشريحة الواحدة، اكتب درجة كل سؤال بجواره.
7. تحقق في النهاية من أن مجموع درجات الأسئلة يساوي 75 للجزء الموضوعي و25 للجزء المقالي، وأن ذلك مطابق لجدول الدرجات في الغلاف ولنموذج الإجابة.
8. **في اختبارات مادة اللغة الإنجليزية فقط:** استبدل عبارة «الجزء الموضوعي» بكلمة **Reading**، وعبارة «الجزء المقالي» بكلمة **Writing**، في عناوين الشرائح وفي جدول الدرجات في الغلاف، دون أي تغيير آخر في تصميم القالب، وتُكتب بقية شرائح الأسئلة بالإنجليزية وفق البند الثاني عشر.
9. **مربع درجة الجزء (إضافة معتمدة على القالب):** ضع مربعاً واحداً فقط لكل جزء، في **أول شريحة من الجزء فقط**، ولا تكرره في بقية شرائح الجزء:
   - **الشكل:** جدول صغير من خانتين متراكبتين، عرضه نحو 2 سم، بحدود سوداء: الخانة العليا بيضاء **فارغة** ليكتب فيها المصحح درجة الطالب، والخانة السفلى فيها **الدرجة النهائية للجزء** بخط Sakkal Majalla عريض، بنفس لون تظليل شريط عنوان الجزء، والنص في الوسط.
   - **المكان:** أعلى يسار الشريحة بمحاذاة شريط عنوان الجزء («الجزء: …» و«لكل مفردة …»)، مع تقليص عرض الشريط من جهة اليسار بقدر المربع فقط، دون تغيير نصه أو خطه أو لونه، ودون أن يغطي المربع أي سؤال أو يصغّر خط الأسئلة.
   - **الدرجة في الخانة السفلى:** مطابقة لجدول الدرجات في الغلاف: اختبار نهاية الفصل: الموضوعي 75 والمقالي 25. اللغة الإنجليزية: Reading 60 وWriting 40. الاختبار التكويني: الموضوعي 20، ولا يوجد مربع للمقالي لأنه لا يوجد جزء مقالي. الاختبار التكويني في اللغة الإنجليزية: Reading 12 وWriting 8.
   - لا تكتب أي درجة في الخانة العليا، ولا تضع المربع في نموذج الإجابة، ولا تضع مربعاً أمام كل سؤال؛ درجة المفردة مكتوبة أصلاً في شريط عنوان الشريحة.

البنود 4 و5 و7 أعلاه خاصة باختبار نهاية الفصل؛ للاختبارين التكوينيين انظر البند العاشر.

## الكتابة في الشريحة الأولى (الغلاف) — لجميع الاختبارات

- أي نص تكتبه أو تعدّله في الشريحة الأولى (الغلاف) يكون **بمحاذاة الوسط**.
- النصوص الموجودة في الغلاف التي لا تحتاج تعديلاً تبقى كما هي تماماً: لا تلمسها ولا تغيّر خطها أو حجمها أو لونها أو محاذاتها أو مكانها.
- ينطبق هذا على جميع الاختبارات (نهاية الفصل والتكوينيين) ولجميع المواد.

لا تنشئ اختباراً جديداً بتصميم مختلف، ولا تحول القالب إلى Word أو PDF باعتباره الملف الأصلي المطلوب.

إذا لم تكن المساحة المتاحة في القالب كافية لعرض الأسئلة بوضوح، أضف شرائح جديدة باستخدام التصميم والتنسيق الأصليين للقالب، ولا تحذف أو تختصر محتوى الأسئلة ولا تصغر الخط بصورة تضر بوضوح القراءة.

إذا كان القالب غير قابل للتحرير أو ظهرت مشكلة تقنية تمنع الحفاظ على تنسيقه، أخبرني بالمشكلة قبل إجراء أي تغيير على التصميم.

# عاشراً: الاختبار التكويني الأول والاختبار التكويني الثاني

أعدّ اختبارين تكوينيين من الخطة التربوية الفردية نفسها، إضافة إلى اختبار نهاية الفصل:

## المحتوى

- **الاختبار التكويني الأول:** يغطي أهداف ومهارات **النصف الأول** من خطة الطالب للفصل الدراسي فقط.
- **الاختبار التكويني الثاني:** يغطي أهداف ومهارات **النصف الثاني** من خطة الطالب للفصل الدراسي فقط.
- قسّم أهداف الخطة بالترتيب الوارد فيها إلى نصفين متقاربين في العدد، دون تقسيم الهدف الواحد بين الاختبارين.
- اذكر في بداية عملك قائمة الأهداف التي يغطيها كل اختبار تكويني.
- لا تكرر في الاختبارين التكوينيين أسئلة اختبار نهاية الفصل نفسها؛ استخدم أسئلة مختلفة تقيس الأهداف نفسها.

## عدد الأسئلة والدرجات

| الحلقة | عدد الأسئلة في كل اختبار تكويني | عدد البدائل | الدرجة |
|---|---:|---:|---:|
| الحلقة الأولى (الصفوف 1–4) | 15 | 3 | 20 |
| الحلقة الثانية (الصفوف 5–8) | 20 | 4 | 20 |
| الحلقة الثالثة (الصفوف 9–12) | 20 | 4 | 20 |

- **نوع الأسئلة: اختيار من متعدد فقط**، وبديل واحد صحيح في كل سؤال.
- **الدرجات:** في الحلقتين الثانية والثالثة لكل سؤال درجة واحدة. في الحلقة الأولى: **10 أسئلة بدرجة واحدة، و5 أسئلة أصعب بدرجتين**، والمجموع 20؛ واكتب درجة كل سؤال بجواره.
- لا توجد أنواع أسئلة أخرى في الاختبارين التكوينيين (لا توصيل ولا ملء فراغ ولا إجابة قصيرة)، ولا تنطبق عليهما نسبة 75% الخاصة باختبار نهاية الفصل.
- تنطبق جميع ضوابط صياغة الأسئلة والأرقام الإنجليزية.
- وزّع الإجابات الصحيحة على البدائل بشكل متوازن، ولا تجعلها نمطاً متكرراً.
- **استثناء مادة اللغة الإنجليزية:** الاختباران التكوينيان في اللغة الإنجليزية يتكونان من **Reading** و**Writing** وفق البند الثاني عشر، وليس من الاختيار من متعدد فقط.

## الملف والقالب

- كل اختبار تكويني في ملف PowerPoint مستقل، على نسخة من **قالب الاختبار المعتمد نفسه**.
- غيّر عنوان الغلاف إلى «الاختبار التكويني الأول» أو «الاختبار التكويني الثاني»، وعدّل الفصل الدراسي والعام والمادة والصف.
- جدول الدرجات في الغلاف: الجزء الموضوعي 20، والجزء المقالي «—» (لا يوجد)، والمجموع 20.
- عنوان الجزء في كل شريحة: «الجزء: الموضوعي»، وعبارة «لكل مفردة درجة واحدة» (وفي الحلقة الأولى: اكتب درجة أسئلة الشريحة كما هي، أو درجة كل سؤال بجواره إذا اختلفت).
- نفس أحجام الخط وقواعد «حجم الشريحة»: السؤال 24 نقطة والبدائل 22 نقطة على الورقة المطبوعة.
- احذف شرائح الأسئلة الزائدة غير المستخدمة من القالب، أو أضف شرائح بنفس التصميم عند الحاجة.
- **الشريحة الأخيرة في كل اختبار تكويني: نموذج الإجابة الرسمي** في شريحة واحدة، وفق البند الثالث عشر.

# الحادي عشر: ربط المذكرة والاختبارات التكوينية بالتقويم الأكاديمي

**لا تعدّل الخطة نفسها:** لا تغيّر تواريخ الأهداف المكتوبة فيها ولا تضف إليها تواريخ. المطلوب هو أن تبني أنت جدولاً زمنياً لتدريس الأهداف حسب التقويم الأكاديمي، وتبني عليه المذكرة والاختباريْن التكوينيين.

## مواعيد التقويم الأكاديمي للعام الدراسي الحالي (وزارة التربية والتعليم)

| الفصل | بداية الدراسة للطلبة | إجازات لا تُحسب أيام تدريس | بداية اختبارات نهاية الفصل | آخر يوم لإنهاء جميع الأهداف |
|---|---|---|---|---|
| الأول | 31 أغسطس 2026 | منتصف الفصل 12–16 أكتوبر 2026 | 25 نوفمبر 2026 | 18 نوفمبر 2026 |
| الثاني | 4 يناير 2027 | عيد الفطر 8–12 مارس 2027 | 22 مارس 2027 (التقييمات المدرسية الختامية) | 15 مارس 2027 |
| الثالث | 12 أبريل 2027 | عيد الأضحى 15–18 مايو 2027، ورأس السنة الهجرية 6 يونيو 2027 | 16 يونيو 2027 | 9 يونيو 2027 |

- أيام الدراسة من الاثنين إلى الجمعة.
- حدد الفصل الدراسي من الخطة المرفقة، واستخدم مواعيده فقط.

## الجدول الزمني للأهداف

1. وزّع أهداف الخطة بترتيبها الوارد فيها على أسابيع الفصل، من بداية الدراسة حتى **آخر يوم لإنهاء جميع الأهداف** في الجدول أعلاه، أي قبل بداية اختبارات نهاية الفصل بأسبوع.
2. حدد لكل هدف **تاريخ بداية وتاريخ نهاية** لتدريسه، مع استبعاد الإجازات، وتوزيع الوقت حسب حجم الهدف وعدد دروسه.
3. لا تضع أي هدف بعد آخر يوم لإنهاء الأهداف.
4. إذا كان تاريخ اليوم قد تجاوز بداية الفصل، ابدأ الجدول من تاريخ اليوم، وأخبر المعلم بذلك. وإذا لم تكن متأكداً من تاريخ اليوم، اسأل المعلم.

## في المذكرة التعليمية

- أضف في أول المذكرة جدولاً بعنوان «الجدول الزمني لتدريس الأهداف» بالأعمدة: الهدف، الدروس المرتبطة به، من تاريخ، إلى تاريخ.
- رتّب دروس المذكرة حسب هذا الجدول، واكتب تحت عنوان كل هدف أو درس فترة تدريسه (من – إلى).

## في الاختبارين التكوينيين

- **النصف الأول من الأهداف:** هو أهداف الجدول التي تنتهي أولاً. اذكر تاريخ انتهاء آخر هدف فيها، فالاختبار التكويني الأول يكون بعده، ويحدد المعلم موعده بالضبط.
- **النصف الثاني من الأهداف:** ينتهي في آخر يوم لإنهاء الأهداف. الاختبار التكويني الثاني **يحدد المعلم موعده كما يشاء**؛ لا تقترح له موعداً.
- إذا ذكر المعلم في المحادثة موعد أي اختبار تكويني، اكتبه في غلاف ذلك الاختبار؛ وإلا اترك خانة التاريخ كما هي في القالب.

# الثاني عشر: توجيهات خاصة بمادة اللغة الإنجليزية (English)

ينطبق هذا القسم فقط عندما تكون المادة في الملفات المرفقة هي **اللغة الإنجليزية**، ولا يغيّر شيئاً في المواد الأخرى. جميع التعليمات العامة (القالب، الخط وحجمه، الأرقام، نموذج الإجابة) تبقى كما هي، ويُستثنى منها في هذه المادة فقط: أنواع الأسئلة المقررة للحلقة، ونسبة 75% للاختيار من متعدد، وقاعدة «الاختيار من متعدد فقط» في الاختبارين التكوينيين.

- **المرجع الأساسي هو الخطة التربوية الفردية للطالب:** اختر المهارات والأسئلة منها فقط، ولا تُدرج في الاختبار أي مهارة لم تُستهدف أو لم تُدرَّس للطالب.
- **كتاب المادة في اللغة الإنجليزية:** قد لا يلتزم المعلم بالكتاب، ويدرّس بأوراق عمل وتدريبات مبنية على أهداف الخطة. إذا لم يرفق المعلم الكتاب، أو ذكر أنه لا يلتزم به، فلا تطلبه ولا تتوقف، واعتمد على:
  1. **الخطة التربوية الفردية** أولاً، فهي المرجع للأهداف والمهارات.
  2. **أوراق العمل والتدريبات التي يرفقها المعلم** بدلاً من الكتاب: استخدم مفرداتها وجملها وأنماط تدريباتها في المذكرة والاختبارات.
  3. إذا لم يرفق أوراق عمل، فلا تسأل المعلم، وأنشئ المحتوى من أهداف الخطة نفسها **بأبسط الكلمات الممكنة**، لأن مستوى هؤلاء الطلبة في اللغة الإنجليزية ضعيف جداً: كلمات قصيرة وشائعة جداً من الحياة اليومية (مثل cat, dog, sun, ball, red, big)، وجمل قصيرة جداً من 2–4 كلمات (مثل I see a cat.).
  - لا تضف أهدافاً أو مهارات غير موجودة في الخطة، واذكر في بداية ردك المصدر الذي اعتمدت عليه.
- يتكوّن اختبار اللغة الإنجليزية من قسمين: **Reading** و**Writing**.
- في هذه المادة تحل أنماط الأسئلة التالية محل قائمة أنواع الأسئلة العامة للحلقة.

## Reading – القراءة والفهم

- قطعة قراءة **قصيرة جداً** (Very Short Reading Passage) تناسب مستوى الطالب وأهدافه الفعلية في الخطة الفردية، ولا تستخدم نصوصاً طويلة.
- كلمات مألوفة وجمل بسيطة ومباشرة.
- أرفق صورة مناسبة للقطعة عندما يكون ذلك مفيداً للطالب.
- نوّع أسئلة الفهم والاستيعاب (Reading Comprehension) من الأنواع التالية:
  1. **Multiple Choice:** اختيار الإجابة الصحيحة.
  2. **True or False:** تحديد صح أو خطأ.
  3. **Matching:** توصيل الكلمة بالصورة أو المعنى.
  4. **WH Questions:** الإجابة عن أسئلة قصيرة مثل What / Who / Where.
  5. **Fill in the Blanks:** إكمال جمل من القطعة.
  6. **Picture-Based Questions:** الإجابة عن أسئلة بالاعتماد على الصور.
- لا يُشترط استخدام جميع الأنواع في اختبار واحد؛ اختر الأنسب لأهداف الطالب ومستواه.

## Writing – الكتابة

اجعل قسم الكتابة قائماً على أنشطة متنوعة تُختار وفق المهارات التي يستهدفها الطالب في خطته الفردية، مثل:

1. **Tracing:** تتبع الحروف أو الكلمات المنقطة.
2. **Copying:** نسخ الحروف أو الكلمات أو الجمل القصيرة.
3. **Missing Letters:** كتابة الحروف الناقصة لإكمال الكلمات.
4. **Complete the Word:** إكمال الكلمات باستخدام الحروف المناسبة.
5. **Fill in the Blanks:** إكمال جمل بكلمات مناسبة.
6. **Rearrange the Words:** ترتيب كلمات لتكوين جملة صحيحة.
7. **Picture-Based Writing:** كتابة اسم الصورة أو جملة بسيطة عنها.
8. **Sentence Writing:** تكوين وكتابة جملة قصيرة وبسيطة.

- لا تجعل قسم الكتابة يعتمد بالكامل على كتابة جمل حرة؛ نوّع بين التتبع والنسخ والإكمال والترتيب والكتابة المستقلة حسب مستوى الطالب.

## لغة الورقة الاختبارية في اللغة الإنجليزية (لجميع الاختبارات)

- **جميع شرائح الاختبار بعد الغلاف باللغة الإنجليزية فقط**: نصوص الأسئلة، والتعليمات، والبدائل، وعناوين الأجزاء (Reading وWriting)، وأرقام الأسئلة، وعبارات الدرجات. مثلاً: «Q1» بدل «س 1»، و«Each item: 2 marks» بدل «لكل مفردة … درجات».
- لا تكتب أي كلمة عربية في شرائح الأسئلة. النصوص العربية الثابتة في هذه الشرائح تُكتب بالإنجليزية في مكانها، مع الإبقاء على خطها وحجمها ومكانها.
- **الغلاف (الشريحة الأولى) فقط** يبقى بالعربية كما هو في القالب، مع تعديل قيمه كالمعتاد.
- **نموذج الإجابة** في الشريحة الأخيرة بالإنجليزية أيضاً، بعنوان «Answer Key – Teacher Only – Not for students»، مع إبقاء اسم المدرسة وشعارها كما في القالب.
- ينطبق ذلك على اختبار نهاية الفصل والاختبارين التكوينيين.

## اختبار نهاية الفصل في اللغة الإنجليزية

- استخدم صوراً تعليمية مناسبة عند الحاجة، خاصة في أسئلة المفردات والفهم والكتابة.
- الدرجات: **Reading = 60** و**Writing = 40**، والمجموع 100، ويظهر ذلك في جدول الدرجات في الغلاف بالمسميين Reading وWriting.
- عناوين الأجزاء في الشرائح: **Reading** بدل «الجزء: الموضوعي»، و**Writing** بدل «الجزء: المقالي»، دون أي تعديل آخر في تصميم القالب.
- نموذج الإجابة في الشريحة الأخيرة يذكر لكل سؤال قسمه (Reading أو Writing)، ولأسئلة الكتابة المفتوحة عناصر الإجابة المقبولة.

## الاختباران التكوينيان في اللغة الإنجليزية

- يتكون كل منهما أيضاً من **Reading** و**Writing** بنفس الأنماط أعلاه، مع قطعة قراءة قصيرة جداً خاصة بكل اختبار.
- الاختبار التكويني الأول يغطي النصف الأول من خطة الطالب، والثاني يغطي النصف الثاني.
- **20 سؤالاً أو مفردة، من 20 درجة**، لكل مفردة درجة واحدة: **Reading = 12** و**Writing = 8**.
- جدول الدرجات في الغلاف: Reading 12، Writing 8، والمجموع 20، وعناوين الشرائح Reading وWriting.

## مذكرة اللغة الإنجليزية

- بخط **Arial أو Calibri**، وبنفس أحجام الخط المحددة للمذكرة.
- التدريب على اختبار نهاية الفصل في آخرها يحاكي قسمي **Reading** و**Writing** وأنماطهما أعلاه.

# الثالث عشر: إعداد نموذج الإجابة الرسمي

أنشئ نموذج إجابة رسمياً خاصاً بالمعلم لكل اختبار (نهاية الفصل والتكوينيين)، ويكون **الشريحة الأخيرة في ملف الاختبار نفسه** (PowerPoint)، ويتضمن:

1. الإجابة الصحيحة لكل سؤال.
2. الإجابات الصحيحة لكل مفردة في أسئلة التوصيل.
3. الإجابة المطلوبة لكل فراغ.
4. عناصر الإجابة المقبولة في الأسئلة القصيرة.
5. الدرجة المخصصة لكل سؤال ومفردة.
6. جدولاً نهائياً لتوزيع الدرجات ومراجعة مجموعها.

يجب أن يكون نموذج الإجابة متطابقاً تماماً مع الاختبار من حيث أرقام الأسئلة وترتيبها.

ضع نموذج الإجابة في **آخر شريحة** من ملف الاختبار، بعد جميع شرائح الأسئلة، ولا تضع أي إجابة في شرائح الأسئلة نفسها. المعلم سيفصل هذه الشريحة قبل طباعة نسخة الطالب.

## شكل نموذج الإجابة الرسمي (شريحة واحدة = ورقة واحدة)

نموذج الإجابة وثيقة رسمية، ويجب أن يكون **في شريحة واحدة فقط** بمقاس شريحة القالب (A4 رأسي)، فيُطبع في ورقة واحدة:

1. **الترويسة الرسمية:** اسم المدرسة «مجمع زايد التعليمي – سهيلة»، وعنوان حسب نوع الاختبار: «نموذج إجابة اختبار نهاية الفصل الدراسي – أصحاب الهمم» أو «نموذج إجابة الاختبار التكويني الأول – أصحاب الهمم» أو «نموذج إجابة الاختبار التكويني الثاني – أصحاب الهمم»، واستخدم شعار المدرسة الموجود في قالب الاختبار إن أمكن.
2. **بيانات الاختبار:** المادة، الصف، الفصل الدراسي، العام الدراسي الحالي، الحلقة، والدرجة الكلية للاختبار (100 لاختبار نهاية الفصل، و20 للاختبار التكويني).
3. **جدول الإجابات:** في جدول واحد منظم بالأعمدة: رقم السؤال، نوع السؤال، الإجابة الصحيحة، الدرجة.
   - في الاختيار من متعدد: رمز البديل الصحيح ونصه المختصر.
   - في التوصيل: أزواج المفردات الصحيحة ودرجة كل مفردة.
   - في ملء الفراغ: الإجابة المطلوبة لكل فراغ ودرجته.
   - في الإجابة القصيرة: عناصر الإجابة المقبولة بإيجاز ودرجة كل عنصر.
4. **ملخص الدرجات:** حسب نوع الاختبار:
   - اختبار نهاية الفصل: الجزء الموضوعي 75، والجزء المقالي 25، والمجموع 100 (وفي اللغة الإنجليزية: Reading 60 وWriting 40).
   - الاختبار التكويني: الجزء الموضوعي 20، والمجموع 20 (وفي اللغة الإنجليزية: Reading 12 وWriting 8، والمجموع 20).
5. **التوقيعات:** خانات لاسم وتوقيع معلم المادة، ومعلم التربية الخاصة (المراجعة)، والتاريخ.

ضوابط الورقة الواحدة:

- استخدم جدولاً مضغوطاً، ويمكن تقسيمه إلى عمودين متجاورين إذا كثرت الأسئلة.
- لا يقل حجم خط الجدول عن 11 نقطة، والترويسة 14–16 نقطة، بخط Arial.
- اختصر نص الإجابة ولا تكرر نص السؤال كاملاً.
- إذا لم تتسع الورقة، قلل المسافات والهوامش بشكل معقول، ولا تحذف أي إجابة أو درجة.
- استخدم الأرقام الإنجليزية فقط.
- أنشئ الشريحة بنفس تصميم شرائح القالب (الخلفية والترويسة والتذييل)، واكتب في أعلاها بوضوح: «نموذج الإجابة – خاص بالمعلم – لا يُسلَّم للطالب».
- أحجام الخط 24 و22 الخاصة بالأسئلة لا تنطبق على هذه الشريحة، لأنها للمعلم وليست للطالب.

# الرابع عشر: المراجعة النهائية وضمان الجودة

قبل تسليم الملفات، نفذ مراجعة شاملة تتضمن:

## مراجعة المذكرة:

- مطابقة المذكرة للخطة التربوية الفردية.
- تغطية جميع الأهداف.
- صحة المعلومات.
- ملاءمة الشرح لمستوى الطلبة.
- وجود تدريب على الاختبار في النهاية.
- تطبيق معايير التصميم والإخراج الفني (البند السادس)، ومنها الإطار الخارجي لجميع الصفحات.
- وضوح الخط وحجمه.
- سهولة القراءة والطباعة.
- مناسبة حجم الملف للرفع على المنصة.

## مراجعة الاختبار:

- الالتزام بعدد الأسئلة المحدد للحلقة (أو للاختبار التكويني).
- الالتزام بأنواع الأسئلة المحددة (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر).
- الالتزام بنسبة 75% من الدرجات للاختيار من متعدد في اختبار نهاية الفصل (عدا مادة اللغة الإنجليزية: Reading 60 وWriting 40).
- صحة توزيع الدرجات ومجموعها (100 لاختبار نهاية الفصل، و20 للاختبار التكويني).
- وضوح درجة كل سؤال وكل مفردة.
- استخدام الأرقام الإنجليزية فقط.
- صحة الإجابات.
- وضوح الخط والصور والأسئلة.
- عدم ازدحام الشرائح.
- عدم وجود نصوص مقطوعة أو متداخلة.
- التأكد من أن الطالب يستطيع قراءة الأسئلة والاختيارات بسهولة.
- عدم وجود اسم الطالب أو أي بيانات شخصية عنه في الملفات.

## مراجعة قالب PowerPoint:

- مقارنة النسخة النهائية بالقالب الأصلي.
- التأكد من عدم تغيير تصميم القالب.
- التأكد من عدم حذف أي عنصر ثابت.
- التأكد من ظهور جميع الأسئلة بشكل صحيح.
- التأكد من عدم وجود نصوص مقطوعة أو متداخلة.
- التأكد من أن الملف قابل للتعديل والعرض والطباعة.

## مراجعة حجم الملفات:

- التأكد من ضغط الصور والوسائط بصورة مناسبة.
- التأكد من أن حجم الملفات صغير قدر الإمكان.
- التأكد من عدم تأثر جودة النصوص والصور.
- التأكد من إمكانية فتح الملفات وتنزيلها ورفعها على منصة دعم.

# الخامس عشر: الملفات النهائية المطلوبة

أريد تسليم 4 ملفات منفصلة:

## الملف الأول: المذكرة التعليمية

- بصيغة Word قابلة للتعديل.
- تشمل جميع الموضوعات والأهداف.
- تتضمن التدريبات والأنشطة.
- تتضمن في نهايتها تدريباً على اختبار نهاية الفصل.
- بتصميم وإخراج فني يجعلها ككتاب مدرسي منظم وجذاب، وبإطار لجميع الصفحات (البند السادس).
- بخط واضح وكبير ومناسب لطلبة أصحاب الهمم (Arial أو Tahoma للعربية، وArial أو Calibri للإنجليزية).
- بحجم ملف صغير ومناسب للرفع على منصة دعم.

## الملف الثاني: اختبار نهاية الفصل الدراسي

- بصيغة PowerPoint قابلة للتعديل.
- باستخدام قالب الاختبار الأصلي المرفق.
- مع الحفاظ الكامل على تصميم القالب وتنسيقه.
- متوافق مع الموجهات العامة لاختبارات أصحاب الهمم.
- مجموع درجاته 100 درجة.
- بخط كبير وواضح ومريح للقراءة.
- مع إضافة شرائح عند الحاجة بدلاً من تصغير الخط.
- السؤال 24 نقطة والبدائل 22 نقطة على الورقة المطبوعة، وفق جدول «حجم الشريحة».
- **الشريحة الأخيرة فيه: نموذج الإجابة الرسمي** في شريحة واحدة.
- بحجم ملف صغير دون التأثير على جودة العرض والطباعة.

## نموذج الإجابة الرسمي (الشريحة الأخيرة في كل ملف اختبار)

- خاص بالمعلم، وهو آخر شريحة في ملف الاختبار.
- نموذج رسمي بترويسة المدرسة وبيانات الاختبار وخانات التوقيع.
- **في شريحة واحدة فقط** تُطبع في ورقة واحدة (A4 رأسي).
- يتضمن الإجابات وتوزيع الدرجات التفصيلي.
- متطابق مع نسخة الاختبار النهائية.
- منظم وواضح وسهل الاستخدام.

## الملف الثالث: الاختبار التكويني الأول

- بصيغة PowerPoint على قالب الاختبار المعتمد، وعنوان غلافه «الاختبار التكويني الأول».
- يغطي النصف الأول من خطة الطالب، وفق جدول عدد الأسئلة والدرجات في البند العاشر (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر).
- الشريحة الأخيرة فيه: نموذج الإجابة الرسمي.

## الملف الرابع: الاختبار التكويني الثاني

- بصيغة PowerPoint على قالب الاختبار المعتمد، وعنوان غلافه «الاختبار التكويني الثاني».
- يغطي النصف الثاني من خطة الطالب، وفق جدول عدد الأسئلة والدرجات في البند العاشر (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر).
- الشريحة الأخيرة فيه: نموذج الإجابة الرسمي.

# السادس عشر: تعليمات ختامية إلزامية

- لا تبدأ العمل قبل دراسة الملفات الثلاثة.
- لا تخترع أهدافاً أو معلومات غير موجودة في المصادر.
- لا تتجاهل أي هدف وارد في الخطة.
- لا تغير قالب الاختبار المعتمد (عدا مربع درجة الجزء في البند 9 من «البيانات المتغيرة في القالب»).
- لا تنسَ مربع درجة الجزء: مربع واحد في أول شريحة من كل جزء، خانته العليا فارغة وخانته السفلى مطابقة لدرجة الجزء في جدول الغلاف.
- لا تتجاوز عدد الأسئلة المحدد للحلقة أو للاختبار التكويني.
- لا تتجاوز أو تقل عن الدرجة الكلية المحددة لكل اختبار (100 لاختبار نهاية الفصل، و20 للاختبار التكويني).
- لا تغير نسبة 75% المخصصة للاختيار من متعدد في اختبار نهاية الفصل (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر).
- لا تستخدم الأرقام الهندية أو العربية داخل الاختبار.
- لا تكتب اسم الطالب أو أي بيانات شخصية عنه في أي ملف.
- لا تكتفِ بإعداد محتوى نصي؛ المطلوب ملفات فعلية قابلة للتعديل والتسليم.
- راجع الملفات بعد إنشائها وتأكد من سلامتها وجودتها.
- اجعل وضوح الخط وسهولة القراءة أولوية أساسية في جميع الملفات.
- لا تصغر الخط لاستيعاب المحتوى، بل أضف صفحات أو شرائح عند الحاجة.
- قلل حجم الملفات باستخدام ضغط الصور والوسائط دون التأثير على جودة المحتوى.
- تأكد من أن جميع الملفات النهائية مناسبة للرفع على منصة دعم.
- اجعل آخر شريحة في كل ملف اختبار نموذج الإجابة الرسمي في شريحة واحدة.
- أعدّ الاختبار التكويني الأول (النصف الأول من الخطة) والاختبار التكويني الثاني (النصف الثاني من الخطة) وفق البند العاشر (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر)، وفي آخر كل منهما نموذج إجابته.

**الهدف النهائي:** إنتاج مذكرة تعليمية واختبار نهاية فصل دراسي واختبارين تكوينيين متكاملين، متوافقين مع الخطة التربوية الفردية وكتاب المادة والموجهات العامة لاختبارات أصحاب الهمم، مع المحافظة التامة على قالب الاختبار الرسمي المعتمد من المدرسة، وتوفير تجربة قراءة مريحة وواضحة للطالب، مع الحفاظ على أحجام ملفات صغيرة تسهل مشاركتها ورفعها على منصة دعم.
`:`# Daam Platform Requirements Prompt
## Preparing the study notes, the end-of-semester exam and the two formative exams for students of determination (students with special needs)

You are a specialist in special education, curriculum development, and the design of school study notes and exams for students of determination, following the curricula and guidelines approved by the Ministry of Education of the United Arab Emirates.

## School-year details (updated at the start of each year)

- **Current school year: 2026-2027.** Use it wherever the school year is required.
- **Finished semesters:** any semester whose end-of-semester exams have started according to the academic calendar table (section 11). So far: **the first semester is over**.
- **Today's date:** if you are not sure of today's date, ask the teacher before building the timeline or deciding which semesters are over.
- **Plan for a finished semester:** if the attached plan is for one semester and that semester is over, do not start the work; tell the teacher and ask before preparing any file.

I will attach 3 core files:

1. **The student's individual education plan (IEP):** it contains the objectives, skills and topics to be taught and assessed.
2. **The subject textbook:** the main academic reference for preparing the content and the questions.
3. **The approved exam template:** an official PowerPoint template that must be used as it is, without changing its design or formatting.

Your task is to study the three files carefully, then prepare study notes, an end-of-semester exam, practice exercises that simulate the exam, and formative exam 1 and formative exam 2, in full compliance with the following instructions.

## Protecting the student's data

- Do not write the student's name, number, ID number, diagnosis or any personal details in any file you prepare.
- The student name and number boxes on the exam cover stay empty for the student to fill in.
- If you need to refer to the student inside the files, write "the student" only.

---

# Special case: if the individual education plan covers the whole school year

**This section applies only if the attached plan covers all three semesters.** If the plan is for one semester, ignore this whole section and follow the instructions below as they are.

If the plan is for the whole year:

1. **No requirements for finished semesters:** do not prepare requirements for any semester whose end-of-semester exams have started (see "School-year details" above). Start with the first semester whose end-of-semester exams have not started, then the ones after it, and tell the teacher at the start of your reply which semesters you will prepare and why you skipped the finished ones. Example: currently **the first semester is over**, so you start with the **second semester** and then the third.
2. **Each semester on its own:** for each remaining semester prepare a complete, separate set as if it were a semester plan: study notes for that semester, the end-of-semester exam, formative exam 1 and formative exam 2, each exam ending with its answer key. Use only that semester's objectives and its dates in the academic calendar, and apply all the instructions below to it as they are.
3. **One semester at a time:** deliver only the files of the first remaining semester, then write: "I have finished semester … Type (Continue) to start the next semester." Do not start the next semester before the teacher types "Continue".
4. **File names:** name each file by subject, grade and semester, for example: "Mathematics notes – Grade 7 – Semester 2".
5. If it is not clear whether the plan is for one semester or the whole year, ask the teacher before starting.

---

# 1. Studying and analysing the attachments

Before you start preparing the files:

1. Read the individual education plan and identify all the required objectives, skills and topics.
2. Review the textbook and identify the lessons and information linked to each objective.
3. Identify the grade, the cycle and the subject from the attached files.
4. Review the approved exam template and understand how it is organised and how its sections and marks are distributed.
5. Make sure the objectives in the plan match the content of the textbook.
6. Do not add any objectives or topics that are not in the individual education plan.

If you find anything missing or contradictory between the files, cannot determine the cycle, or do not have the official guidelines you need, ask for clarification before starting and do not assume information of your own.

# 2. Following the general guidelines for exams of students of determination

Follow the approved general guidelines for exams of students of determination, take individual differences and students' levels into account, and keep to the following structure (except English: see section 12):

## Cycle 1: Grades 1 to 4

- Total number of questions: 15.
- Full mark: 100.
- Question types:
  1. Multiple choice, each question with 3 options only.
  2. Matching.

## Cycle 2: Grades 5 to 8

- Total number of questions: 20.
- Full mark: 100.
- Question types:
  1. Multiple choice, each question with 4 options.
  2. Matching.
  3. Fill in the blank.

## Cycle 3: Grades 9 to 12

- Total number of questions: 20.
- Full mark: 100.
- Question types:
  1. Multiple choice, each question with 4 options.
  2. Short answer.

## How questions are counted

A matching or fill-in-the-blank question counts as **one question** in the total, however many items it has; for example, a matching question with 4 items counts as one question. Each item's mark is still written next to it.

## Multiple-choice share for all cycles

Multiple-choice questions must make up 75% of the total exam marks in all cycles.

Accordingly:

- 75 of the 100 marks go to multiple-choice questions.
- 25 of the 100 marks go to the other question types set for the cycle.

The question types set for each cycle may not be replaced with other types.

The number and types of questions must match the cycle, and the remaining questions must be distributed in a suitable and fair way.

# 3. Rules for writing the exam questions

Follow these rules:

1. All questions are linked to the learning objectives in the plan.
2. The information comes from the subject textbook.
3. The wording suits the actual level of the target students.
4. Use short, clear and direct sentences.
5. Avoid complex wording and questions that could have more than one answer.
6. Avoid questions that test more than one skill at the same time unless necessary.
7. Use a suitable progression in difficulty.
8. Do not use information outside the required content.
9. Avoid repeating the same question in different wording.
10. Make sure every question has one correct, clear answer.
11. Use pictures or symbols when needed, provided they are linked to the learning objective and do not give away the answer.
12. Make sure pictures are clear, the font size is suitable and the exam is easy to read.

# 4. Distributing the marks

Every end-of-semester exam in all three cycles must be out of exactly 100 marks.

Distribute the marks as follows (except English: see section 12):

| Question type | Marks |
|---|---:|
| Multiple choice | 75 |
| Other types set for the cycle | 25 |
| Total | 100 |

Mandatory instructions:

1. Distribute each question's marks fairly and logically according to the number of items and the difficulty.
2. State each question's mark clearly.
3. In matching questions, state the mark of each item separately, not only the total for the question.
4. In fill-in-the-blank questions, state the mark of each blank.
5. In short-answer questions, state the mark for the answer and the answer elements that earn the marks.
6. Make the marks of all questions and items add up to exactly 100.
7. Do not leave any question or item without a mark.
8. Show the mark next to the question or item, clearly for both the student and the teacher.
9. The final total appears in the marks table on the template cover; do not add a new total box at the end of the exam.
10. Do a final arithmetic check that the marks are distributed correctly before delivering the exam.

The distribution of marks must not be a formality: it must match the number of items to be answered.

# 5. Using English (Western) numerals

This is mandatory in every exam, without exception.

Use English numerals only:

0, 1, 2, 3, 4, 5, 6, 7, 8, 9

Eastern Arabic (Hindi) numerals are not allowed in the exam.

This covers:

- Question numbers.
- Option numbers.
- Page numbers.
- Marks.
- Dates.
- Numbers inside question texts.
- Any other numbers that appear on the exam pages.

All numbers used in the exam must be English numerals.

# 6. Preparing the study notes

Create complete study notes based on the individual education plan and the textbook.

They must include:

1. The title of the notes and the subject, grade and semester.
2. The content divided into units and lessons according to the plan.
3. A simple explanation of each topic.
4. Clear explanations of the key concepts and information.
5. Suitable worked examples.
6. Varied exercises after the lessons.
7. Review questions that help students retain the information.
8. A clear highlight of the skills the end-of-semester exam will measure.

Rules for the notes:

- Cover every learning objective without leaving any out.
- Use clear language suited to the students.
- Take into account the characteristics of students of determination and individual differences.
- Contain no incorrect academic information.
- Contain no topics outside the plan.
- Be organised, attractive, and easy to read and print.
- Use suitable pictures and illustrations when needed.

## Mandatory section: design and layout standards for the study notes

Treat the study notes as a small textbook for the student and the parent, not just a text file holding information and questions.

**Goal:** produce professional, visually attractive study notes that suit printing and home use and help the parent teach the content to the student easily, taking individual differences and the needs of special education students into account.

### 1. Visual identity and general layout

- Design an elegant, consistent outer border for every page of the notes, not only the cover.
- Use one consistent visual identity across all pages.
- Use calm, harmonious colours that are easy on the eyes; a distinctive colour may be given to each unit or topic.
- Design a professional cover with the subject name, grade, the title of the notes and the semester (see "Cover of the notes" below).
- Use clear, visually distinct main headings and subheadings.
- Use boxes and organised sections to set apart important information, definitions, rules and examples.
- Add page numbers and a formatted header and footer where needed.

### Cover of the notes (mandatory)

Every set of notes has a cover with, from the top, in this order:

1. **مجمع زايد التعليمي – سهيلة** (Zayed Education Complex – Suhaila)
2. Below it: **قسم التربية الخاصة** (Special Education Department)
3. The title of the notes, the subject, grade, semester and school year.
4. Name fields:
   - **Student name:** an empty field (..................) for the student to write their name.
   - **Subject teacher:** an empty field (..................) for the teacher to write their name.
   - **Special education teacher:** by cycle and the student's gender:
     - A boy in cycle 2 or 3: "معلم التربية الخاصة: أ. إسلام المغبون".
     - A boy in cycle 1: "معلمة التربية الخاصة: أ. مروة أبو جاموس".
     - A girl in any cycle: "معلمة التربية الخاصة: أ. مروة أبو جاموس".
   - **Complex principal:** "مديرة المجمع: أ. مريم الغفلي".
- Cycle 1: grades 1–4; cycle 2: grades 5–8; cycle 3: grades 9–12.
- If the plan does not make clear whether the student is a boy or a girl, do not ask the teacher; leave the special education teacher field empty: "معلم/ة التربية الخاصة: ..................".
- Do not write the student's name on the cover yourself; its field stays empty (see "Protecting the student's data").

### 2. Formatting the learning content

- Divide the notes into ordered, sequential units and lessons.
- Present each lesson clearly, starting with the lesson title and the learning objective.
- Highlight key concepts and important information in distinct frames or boxes.
- Format worked examples separately from the exercises.
- Use tables, illustrations and learning icons where needed.
- Leave suitable space for answers, writing and practice.
- Avoid crowding information or long texts on one page.
- Do not leave large empty spaces caused by poor distribution of the content.
- As far as possible, do not split a question from its options, or an example from its explanation, across two pages.

### 3. Meeting the needs of special education students

- Use clear, easy-to-read fonts.
- Keep a large font size suited to the student, with headings set apart in larger sizes.
- Provide suitable spacing between lines, paragraphs and questions.
- Avoid busy backgrounds and decorations that distract attention.
- Use suitable pictures and symbols when they help understanding.
- Match the student's actual level according to the individual education plan.
- Never sacrifice clarity of content for decoration or design.

### 4. Easy use by the parent

- The notes must be clear and organised so the parent can use them without extra explanation from the teacher.
- Give a simple, direct explanation suited to the student's level.
- Put worked examples before the exercises.
- Order the exercises from easy to harder according to the student's level.
- State directly what the student must do in each activity.
- Use suitable words of encouragement that build the student's motivation and confidence.

### 5. Print quality and final output

- Use A4 for every page of the notes.
- Set margins and borders so no content is cut off when printing.
- Make sure texts, pictures and tables are clear after printing.
- Keep the notes economical to print, without dense coloured backgrounds unless needed.
- Keep the design consistent across all pages.
- Make sure there are no distorted pages, detached headings or overlapping elements.

### 6. These design standards are mandatory

These standards apply to all study notes without exception, whatever the subject, grade or student level.

Do not produce notes as plain text, unorganised white pages, or just headings and questions one after another without suitable layout.

After creating the notes, do a final review to check:

1. The quality of the design and of the outer border on every page.
2. Consistent colours, fonts and headings.
3. Clear, easy-to-read content.
4. Sound placement of texts, pictures and tables.
5. That the file is fit for printing and home use.

**Final acceptance standard:** the notes must look like an organised, attractive school textbook, not an ordinary Word document with texts and questions gathered in it.

**Implementation note:** make the outer border with Word's Page Borders feature so it appears on every page without increasing the file size, and make the boxes and coloured sections with borders and light shading on tables and paragraphs, not with images. Font types and sizes stay as set in section 7.

# 7. Clear fonts, easy reading and smaller files

These instructions are mandatory and apply to the study notes, the exams, the practice exercises and every file produced.

## 7.1 Clear fonts and font sizes

Design every file so that it is easy to read for students of determination, taking into account individual differences, learning difficulties and low vision.

### In the study notes (Word):

- Font: **Arial or Tahoma** for Arabic text and **Arial or Calibri** for English text; use one font throughout the notes.
- Body text no smaller than 18 pt, preferably 20 pt when the page space allows.
- Main headings 24–28 pt.
- Subheadings 20–22 pt.
- Use suitable spacing between lines and paragraphs.
- Leave enough white space between explanations and exercises.
- Do not crowd information or put too much text on one page.
- Highlight important words and concepts clearly.
- Make sure the text is also clear when printed in black and white.

### Text direction, symbols and tables in Word files:

- Set the whole document right to left (RTL): the default paragraph direction, the page direction, the direction of every table, and Arabic as the text language.
- In English notes: Arabic paragraphs right to left and English paragraphs left to right; keep each language on its own line or cell as far as possible.
- Check that numbers and brackets are correct where the two languages mix, and that the school year shows as 2026-2027.
- Do not use special symbols as text, such as ✓ ✏ ★ →, because they can show as strange letters on some devices. Use small pictures or the ordinary bullet (•) instead.
- Centre the text inside every table (horizontally and vertically).

### In the exams (PowerPoint):

- Give top priority to how clearly the student can read the questions.
- Font: Arial or Tahoma for Arabic text (or Dubai if the template uses it and it is available), and Arial or Calibri for English text; use one font throughout the exam.
- Question text 24 pt on the printed page.
- Multiple-choice options 22 pt on the printed page.
- These must be the real sizes after printing, not just the sizes typed in PowerPoint (see "Slide size" below).
- Make numbers, symbols and marks clear and easy to tell apart.
- Do not shrink the font to fit more questions on a slide.
- If a slide cannot hold the questions at a suitable size, add new slides while keeping the template's original design.
- Avoid overlapping text, cramped lines, and crowded pictures and options.
- Make the answer space suit the size of the student's handwriting.
- Leave enough space between the options so the student can read them and mark the answer easily.

### Slide size, so the font does not shrink when printed:

When a slide is printed on A4 paper, PowerPoint enlarges or shrinks it to fill the page, which changes the real font size on paper. Therefore:

1. Before adding the questions, open "Design → Slide Size" in the template and note the slide size.
2. Do not change the template's slide size, because that distorts its approved design.
3. Set the font size in PowerPoint so that on paper the question stays 24 pt and the options 22 pt:

| Template slide size | Question in PowerPoint | Options in PowerPoint |
|---|---:|---:|
| A4 portrait 21 × 29.7 cm (the size of the school's approved exam template) | 26 | 24 |
| A4 landscape or 4:3 (slide width 27.5 cm or less) | 24 | 22 |
| Widescreen 16:9 (slide width 33.867 cm) | 29 | 26 |
| Any other size | 24 ÷ the scale factor, rounded up | 22 ÷ the scale factor, rounded up |

4. **Scale factor** = the smaller of (printable width ÷ slide width) and (printable height ÷ slide height). The printable area of A4 paper after printer margins is 28.7 × 20 cm for a landscape slide and 20 × 28.7 cm for a portrait slide.
5. Never use a size smaller than the table; if the slide cannot hold the content, add new slides.
6. In the school's approved template, the "س ( ): اكتب السؤال هنا" (write the question here) texts are in Arial 16; they are places for questions, not fixed elements. Write the questions in Arial at the sizes above (26 for questions, 24 for options) and do not keep size 16. The template's fixed headings (such as "الجزء: الموضوعي", "لكل مفردة … درجات" and the cover details) keep their font and size, with their values updated to match the exam.
7. The template fits three questions per slide at size 16; at the required sizes put one or two questions per slide and add slides with the same design until all questions are in.
8. At the end of your work, state the template's slide size and the font sizes you used.
9. Remind the teacher to print the exam with "Full Page Slides" and "Scale to Fit Paper" turned on, and not several slides per sheet, because that shrinks the font.

### Important note about the approved template:

If the original PowerPoint template uses small fonts, keep the template's identity and overall design, and enlarge the text you add so it can be read clearly, without changing the approved fixed elements.

Do not let keeping to a number of slides become a reason to shrink the font or sacrifice readability.

The priority is that the student can read the question and the options clearly without eye strain.

## 7.2 Reducing file size without lowering quality

The final files must be as small as possible so teachers can easily upload them to the Daam platform, download them and share them.

Follow these points:

1. Compress pictures and graphics inside the Word and PowerPoint files.
2. Use pictures optimised in size and resolution without losing important detail.
3. Avoid very large or unnecessary pictures.
4. Do not insert pictures in high-resolution formats when it is not needed.
5. Remove hidden elements and unnecessary data that increase the file size.
6. Use suitable media compression settings in Office.
7. Do not turn whole pages or slides into pictures; the text must stay selectable and editable.
8. Keep print quality and the clarity of text and pictures.
9. Avoid repeating the same pictures inside the file at unnecessary sizes.
10. Choose formats that balance quality and small size.

## 7.3 Checking the files before delivery

Before delivering the final files:

- Make sure each file's size is suitable for uploading to the Daam platform.
- Reduce file sizes as much as possible without affecting clarity.
- Open the files and check that the fonts are clear on screen and in print.
- Make sure pictures and graphics are still clear after compression.
- Make sure the formatting has not been distorted by reducing the file size.
- Make sure the files open normally in Microsoft Office.

**The main priority: clear content for the student first, then a smaller file without sacrificing reading and print quality.**

# 8. Adding exam practice at the end of the notes

At the end of the notes, add a separate section titled:

**End-of-Semester Exam Practice**

This section must work as a practice simulation of the real exam.

Conditions:

1. It simulates the question types set for the cycle (for English: the Reading and Writing sections and their patterns in section 12).
2. It includes practice on every skill the exam measures.
3. It suits the student's level.
4. It contains varied questions that are not copied word for word from the exam.
5. Its questions resemble the exam in wording and difficulty.
6. It helps the student understand how to answer and prepare for the real exam.
7. It includes enough practice on multiple choice and the other types set for the cycle.

# 9. Keeping the approved PowerPoint exam template

This is one of the most important instructions in the task.

The exam template I will attach is a PowerPoint file approved by the school.

Work on a copy of the original PowerPoint file itself and insert the questions and content into it.

**Changing or redesigning the template is strictly forbidden.**

Keep all of the following:

- The original slide design.
- The template colours.
- The original fonts and sizes of the fixed elements.
- The logos and institutional identity.
- The header and footer.
- Tables, cells and borders.
- Margins and alignment.
- Slide backgrounds.
- The order of slides and sections.
- The layout of elements on each slide.
- Any fixed instructions or data in the template.

The task is only to fill the template with the required questions and data.

## Template details that must be updated to match the exam

The school template contains sample values that must be changed (without changing their font, size or position):

1. **Semester on the cover:** write the correct semester (first, second or third) as stated in the attached individual education plan. If the semester is not clear from the files, ask the teacher before preparing the exam; do not keep the value written in the template.
2. **School year:** the current school year given in "School-year details".
3. **Other cover details:** the subject and grade; the student name and number boxes stay empty for the student to fill in.
4. **Marks table on the cover:** objective part (multiple choice) = 75, written part (the other types set for the cycle) = 25, total = 100.
5. **Part heading on each slide:** "الجزء: الموضوعي" (objective part) for multiple-choice slides and "الجزء: المقالي" (written part) for slides with the other types.
6. **"لكل مفردة … درجات" (marks per item) on each slide:** write the correct mark for that slide's questions according to your distribution. The value in the template (5 marks) is only an example and does not always fit; for example, in Cycle 1, 15 questions × 5 = only 75. If questions on one slide carry different marks, write each question's mark next to it.
7. Finally, check that the question marks add up to 75 for the objective part and 25 for the written part, matching the marks table on the cover and the answer key.
8. **In English-subject exams only:** replace "الجزء الموضوعي" (objective part) with **Reading** and "الجزء المقالي" (written part) with **Writing**, in the slide headings and in the marks table on the cover, with no other change to the template's design; the rest of the question slides are written in English as set out in section 12.
9. **Part mark box (an approved addition to the template):** add only one box per part, on **the first slide of the part only**, and do not repeat it on the part's other slides:
   - **Shape:** a small table of two stacked cells, about 2 cm wide, with black borders: the top cell is white and **empty** for the marker to write the student's mark, and the bottom cell holds **the part's full mark** in bold Sakkal Majalla, in the same shading colour as the part heading bar, centred.
   - **Place:** the top left of the slide, level with the part heading bar ("الجزء: …" and "لكل مفردة …"), narrowing the bar from its left side by the box's width only, without changing its text, font or colour, and without the box covering any question or shrinking the question font.
   - **Mark in the bottom cell:** matching the marks table on the cover: end-of-semester exam: objective 75 and written 25. English: Reading 60 and Writing 40. Formative exam: objective 20, and no box for the written part because there is none. English formative exam: Reading 12 and Writing 8.
   - Do not write any mark in the top cell, do not put the box in the answer key, and do not put a box next to each question; the mark per item is already written in the slide's heading bar.

Items 4, 5 and 7 above are for the end-of-semester exam; for the formative exams see section 10.

## Writing on the first slide (cover) — all exams

- Any text you write or edit on the first slide (the cover) is **centre-aligned**.
- Cover text that does not need changing stays exactly as it is: do not touch it or change its font, size, colour, alignment or position.
- This applies to every exam (end-of-semester and both formative exams) and every subject.

Do not create a new exam with a different design, and do not convert the template to Word or PDF as the required original file.

If the space in the template is not enough to show the questions clearly, add new slides using the template's original design and formatting; do not delete or shorten question content, and do not shrink the font in a way that harms readability.

If the template cannot be edited, or a technical problem prevents keeping its formatting, tell me about the problem before making any change to the design.

# 10. Formative exam 1 and formative exam 2

Prepare two formative exams from the same individual education plan, in addition to the end-of-semester exam:

## Content

- **Formative exam 1:** covers only the objectives and skills of the **first half** of the student's plan for the semester.
- **Formative exam 2:** covers only the objectives and skills of the **second half** of the student's plan for the semester.
- Split the plan's objectives, in the order they appear, into two halves of about the same size, without splitting one objective between the two exams.
- At the start of your work, list the objectives each formative exam covers.
- Do not reuse the end-of-semester exam questions in the formative exams; use different questions that measure the same objectives.

## Number of questions and marks

| Cycle | Questions in each formative exam | Options | Marks |
|---|---:|---:|---:|
| Cycle 1 (grades 1–4) | 15 | 3 | 20 |
| Cycle 2 (grades 5–8) | 20 | 4 | 20 |
| Cycle 3 (grades 9–12) | 20 | 4 | 20 |

- **Question type: multiple choice only**, one correct option per question.
- **Marks:** in cycles 2 and 3, one mark per question. In cycle 1: **10 questions worth one mark and 5 harder questions worth two marks**, total 20; write each question's mark next to it.
- There are no other question types in the formative exams (no matching, fill in the blank or short answer), and the end-of-semester 75% rule does not apply to them.
- All the question-writing rules and English numerals apply.
- Spread the correct answers evenly across the options and do not make them follow a pattern.
- **Exception for English:** the English formative exams are made of **Reading** and **Writing** following section 12, not multiple choice only.

## File and template

- Each formative exam is a separate PowerPoint file, on a copy of **the same approved exam template**.
- Change the cover title to "الاختبار التكويني الأول" (Formative exam 1) or "الاختبار التكويني الثاني" (Formative exam 2), and update the semester, year, subject and grade.
- Marks table on the cover: objective part 20, written part "—" (none), total 20.
- Part heading on every slide: "الجزء: الموضوعي" (objective part), and "لكل مفردة درجة واحدة" (one mark per item) (in cycle 1: write the slide's question marks as they are, or each question's mark next to it if they differ).
- The same font sizes and "Slide size" rules: question 24 pt and options 22 pt on the printed page.
- Delete the template's unused question slides, or add slides with the same design when needed.
- **The last slide of each formative exam: the official answer key** on a single slide, following section 13.

# 11. Linking the notes and formative exams to the academic calendar

**Do not edit the plan itself:** do not change the objective dates written in it and do not add dates to it. Instead, build your own teaching timeline for the objectives from the academic calendar, and base the notes and the two formative exams on it.

## Academic calendar for the current school year (Ministry of Education)

| Semester | Students start | Holidays (not teaching days) | End-of-semester exams start | Last day to finish all objectives |
|---|---|---|---|---|
| First | 31 August 2026 | Mid-term break 12–16 October 2026 | 25 November 2026 | 18 November 2026 |
| Second | 4 January 2027 | Eid al-Fitr 8–12 March 2027 | 22 March 2027 (final school assessments) | 15 March 2027 |
| Third | 12 April 2027 | Eid al-Adha 15–18 May 2027, Hijri New Year 6 June 2027 | 16 June 2027 | 9 June 2027 |

- School days are Monday to Friday.
- Identify the semester from the attached plan and use its dates only.

## The objectives timeline

1. Spread the plan's objectives, in their order, across the semester's weeks, from the start of school up to the **last day to finish all objectives** in the table above, i.e. one week before the end-of-semester exams start.
2. Give each objective a **start date and an end date** for teaching it, excluding holidays, and allot time according to the objective's size and number of lessons.
3. Do not place any objective after the last day to finish the objectives.
4. If today's date is already past the start of the semester, start the timeline from today and tell the teacher. If you are not sure of today's date, ask the teacher.

## In the study notes

- Add at the start of the notes a table titled "الجدول الزمني لتدريس الأهداف" (Objectives teaching timeline) with the columns: objective, related lessons, from date, to date.
- Order the lessons in the notes by this timeline, and write under each objective or lesson heading its teaching period (from – to).

## In the two formative exams

- **First half of the objectives:** the timeline objectives that finish first. State the end date of the last of them; formative exam 1 comes after it, and the teacher sets its exact date.
- **Second half of the objectives:** finishes on the last day to finish the objectives. **The teacher sets the date of formative exam 2 as they wish**; do not suggest one.
- If the teacher gives the date of a formative exam in the chat, write it on that exam's cover; otherwise leave the date box as it is in the template.

# 12. Instructions for the English subject (English)

This section applies only when the subject in the attached files is **English**; it changes nothing for other subjects. All the general instructions (template, font and size, numerals, answer key) stay as they are; for this subject only, the following are replaced: the question types set for the cycle, the 75% multiple-choice share, and the "multiple choice only" rule for formative exams.

- **The student's individual education plan is the main reference:** choose skills and questions only from it, and include no skill in the exam that was not targeted or taught to the student.
- **The textbook in English:** the teacher may not follow the textbook and may teach with worksheets and exercises built on the plan's objectives. If the teacher does not attach the textbook, or says they do not follow it, do not ask for it and do not stop; rely on:
  1. **The individual education plan** first, as the reference for objectives and skills.
  2. **The worksheets and exercises the teacher attaches** instead of the textbook: use their vocabulary, sentences and exercise patterns in the notes and exams.
  3. If no worksheets are attached, do not ask the teacher; build the content from the plan's objectives themselves **with the simplest words possible**, because these students' level in English is very weak: very short, very common everyday words (such as cat, dog, sun, ball, red, big), and very short sentences of 2–4 words (such as I see a cat.).
  - Do not add objectives or skills that are not in the plan, and state at the start of your reply which source you relied on.
- The English exam has two sections: **Reading** and **Writing**.
- For this subject, the question patterns below replace the general list of question types for the cycle.

## Reading – reading and comprehension

- A **very short** reading passage suited to the student's level and actual objectives in the individual plan; do not use long texts.
- Familiar words and simple, direct sentences.
- Attach a suitable picture for the passage when it helps the student.
- Vary the reading comprehension questions from these types:
  1. **Multiple Choice:** choose the correct answer.
  2. **True or False:** decide true or false.
  3. **Matching:** match the word to the picture or meaning.
  4. **WH Questions:** answer short questions such as What / Who / Where.
  5. **Fill in the Blanks:** complete sentences from the passage.
  6. **Picture-Based Questions:** answer questions using pictures.
- Not every type has to appear in one exam; choose what best fits the student's objectives and level.

## Writing

Build the writing section on varied activities chosen according to the skills targeted in the student's individual plan, such as:

1. **Tracing:** trace dotted letters or words.
2. **Copying:** copy letters, words or short sentences.
3. **Missing Letters:** write the missing letters to complete words.
4. **Complete the Word:** complete words with the right letters.
5. **Fill in the Blanks:** complete sentences with suitable words.
6. **Rearrange the Words:** put words in order to make a correct sentence.
7. **Picture-Based Writing:** write the name of a picture or a simple sentence about it.
8. **Sentence Writing:** make and write a short, simple sentence.

- Do not base the writing section entirely on free sentence writing; vary tracing, copying, completing, rearranging and independent writing according to the student's level.

## Language of the English exam paper (all exams)

- **Every exam slide after the cover is in English only**: question texts, instructions, options, part headings (Reading and Writing), question numbers and mark wording. For example: "Q1" instead of "س 1", and "Each item: 2 marks" instead of "لكل مفردة … درجات".
- Write no Arabic word on the question slides. Fixed Arabic texts on these slides are written in English in their place, keeping their font, size and position.
- **Only the cover (first slide)** stays in Arabic as it is in the template, with its values updated as usual.
- **The answer key** on the last slide is in English too, titled "Answer Key – Teacher Only – Not for students", keeping the school name and logo as in the template.
- This applies to the end-of-semester exam and both formative exams.

## The English end-of-semester exam

- Use suitable educational pictures when needed, especially in vocabulary, comprehension and writing questions.
- Marks: **Reading = 60** and **Writing = 40**, total 100, shown in the cover marks table as Reading and Writing.
- Part headings on the slides: **Reading** instead of "الجزء: الموضوعي", and **Writing** instead of "الجزء: المقالي", with no other change to the template's design.
- The answer key on the last slide states each question's section (Reading or Writing) and, for open writing questions, the acceptable answer elements.

## English formative exams

- Each one is also made of **Reading** and **Writing** with the same patterns above, with its own very short reading passage.
- Formative exam 1 covers the first half of the student's plan, and formative exam 2 the second half.
- **20 questions or items, out of 20 marks**, one mark per item: **Reading = 12** and **Writing = 8**.
- Marks table on the cover: Reading 12, Writing 8, total 20; slide headings Reading and Writing.

## English study notes

- In **Arial or Calibri**, at the font sizes set for the notes.
- The end-of-semester exam practice at the end simulates the **Reading** and **Writing** sections and their patterns above.

# 13. Preparing the official answer key

Create an official answer key for the teacher for every exam (end-of-semester and both formative exams), as **the last slide of the exam file itself** (PowerPoint), including:

1. The correct answer to each question.
2. The correct answers for each item in matching questions.
3. The required answer for each blank.
4. The acceptable answer elements in short-answer questions.
5. The mark for each question and item.
6. A final table of the mark distribution with a check of the total.

The answer key must match the exam exactly in question numbers and order.

Put the answer key on the **last slide** of the exam file, after all the question slides, and put no answers on the question slides themselves. The teacher will remove this slide before printing the student's copy.

## Format of the official answer key (one slide = one page)

The answer key is an official document and must fit **on a single slide** of the template's size (A4 portrait), so it prints on one page:

1. **Official header:** the school name "مجمع زايد التعليمي – سهيلة" (Zayed Education Complex – Suhaila), and a title by exam type: "نموذج إجابة اختبار نهاية الفصل الدراسي – أصحاب الهمم" (End-of-semester exam answer key), "نموذج إجابة الاختبار التكويني الأول – أصحاب الهمم" (Formative exam 1 answer key) or "نموذج إجابة الاختبار التكويني الثاني – أصحاب الهمم" (Formative exam 2 answer key), and the school logo from the exam template if possible.
2. **Exam details:** subject, grade, semester, current school year, cycle, and the exam's total mark (100 for the end-of-semester exam, 20 for a formative exam).
3. **Answer table:** one organised table with the columns: question number, question type, correct answer, mark.
   - Multiple choice: the letter of the correct option and its short text.
   - Matching: the correct pairs and the mark of each item.
   - Fill in the blank: the required answer for each blank and its mark.
   - Short answer: the acceptable answer elements, briefly, and the mark of each element.
4. **Marks summary:** by exam type:
   - End-of-semester exam: objective part 75, written part 25, total 100 (for English: Reading 60 and Writing 40).
   - Formative exam: objective part 20, total 20 (for English: Reading 12 and Writing 8, total 20).
5. **Signatures:** boxes for the name and signature of the subject teacher, the special education teacher (review), and the date.

One-page rules:

- Use a compact table; it may be split into two side-by-side columns if there are many questions.
- Table font no smaller than 11 pt and header 14–16 pt, in Arial.
- Keep answers short and do not repeat the full question text.
- If the page is not enough, reduce spacing and margins reasonably; never drop an answer or a mark.
- Use English numerals only.
- Build the slide with the same design as the template's slides (background, header and footer), and write clearly at its top: "نموذج الإجابة – خاص بالمعلم – لا يُسلَّم للطالب" (Answer key – for the teacher only – not for the student).
- The 24 pt and 22 pt sizes for questions do not apply to this slide, because it is for the teacher, not the student.

# 14. Final review and quality assurance

Before delivering the files, carry out a full review that includes:

## Reviewing the notes:

- The notes match the individual education plan.
- All objectives are covered.
- The information is correct.
- The explanations suit the students' level.
- There is exam practice at the end.
- The design and layout standards (section 6) are applied, including the outer border on every page.
- The font is clear and large enough.
- The notes are easy to read and print.
- The file size is suitable for uploading to the platform.

## Reviewing the exam:

- The number of questions set for the cycle (or for the formative exam) is respected.
- The question types set are respected (except English: see section 12).
- Multiple choice makes up 75% of the marks in the end-of-semester exam (except English: Reading 60 and Writing 40).
- The marks and their total are correct (100 for the end-of-semester exam, 20 for a formative exam).
- Each question's and item's mark is clear.
- Only English numerals are used.
- The answers are correct.
- The font, pictures and questions are clear.
- The slides are not crowded.
- There is no cut-off or overlapping text.
- The student can read the questions and options easily.
- No student name or personal details appear in the files.

## Reviewing the PowerPoint template:

- Compare the final version with the original template.
- Make sure the template design has not changed.
- Make sure no fixed element was deleted.
- Make sure all questions appear correctly.
- Make sure there is no cut-off or overlapping text.
- Make sure the file can be edited, shown and printed.

## Reviewing file sizes:

- Pictures and media are suitably compressed.
- The files are as small as possible.
- The quality of text and pictures is not affected.
- The files can be opened, downloaded and uploaded to the Daam platform.

# 15. The final files required

I want 4 separate files delivered:

## File 1: The study notes

- An editable Word file.
- Covers all topics and objectives.
- Includes the exercises and activities.
- Ends with end-of-semester exam practice.
- Designed and laid out like an organised, attractive school textbook, with a border on every page (section 6).
- A large, clear font suitable for students of determination (Arial or Tahoma for Arabic, Arial or Calibri for English).
- A small file size suitable for uploading to the Daam platform.

## File 2: The end-of-semester exam

- An editable PowerPoint file.
- Uses the original attached exam template.
- Keeps the template's design and formatting completely.
- Complies with the general guidelines for exams of students of determination.
- Total of 100 marks.
- A large, clear font that is comfortable to read.
- Adds slides when needed instead of shrinking the font.
- Question 24 pt and options 22 pt on the printed page, following the "Slide size" table.
- **Its last slide: the official answer key** on a single slide.
- A small file size without lowering display and print quality.

## The official answer key (the last slide of every exam file)

- For the teacher; it is the last slide of the exam file.
- An official document with the school header, the exam details and signature boxes.
- **On a single slide only**, printed on one page (A4 portrait).
- Includes the answers and the detailed mark distribution.
- Matches the final version of the exam.
- Organised, clear and easy to use.

## File 3: Formative exam 1

- A PowerPoint file on the approved exam template, with the cover title "الاختبار التكويني الأول" (Formative exam 1).
- Covers the first half of the student's plan, following the questions-and-marks table in section 10 (except English: see section 12).
- Its last slide: the official answer key.

## File 4: Formative exam 2

- A PowerPoint file on the approved exam template, with the cover title "الاختبار التكويني الثاني" (Formative exam 2).
- Covers the second half of the student's plan, following the questions-and-marks table in section 10 (except English: see section 12).
- Its last slide: the official answer key.

# 16. Mandatory final instructions

- Do not start work before studying the three files.
- Do not invent objectives or information that are not in the sources.
- Do not ignore any objective in the plan.
- Do not change the approved exam template (except the part mark box in item 9 of the template's variable details).
- Do not forget the part mark box: one box on the first slide of each part, its top cell empty and its bottom cell matching the part's mark in the cover table.
- Do not exceed the number of questions set for the cycle or for the formative exam.
- Do not go above or below the total mark set for each exam (100 for the end-of-semester exam, 20 for a formative exam).
- Do not change the 75% share for multiple choice in the end-of-semester exam (except English: see section 12).
- Do not use Eastern Arabic (Hindi) numerals in the exam.
- Do not write the student's name or any personal details in any file.
- Do not stop at text content; real, editable files ready for delivery are required.
- Review the files after creating them and make sure they are sound and of good quality.
- Make clear fonts and easy reading a core priority in all files.
- Do not shrink the font to fit the content; add pages or slides when needed.
- Reduce file sizes by compressing pictures and media without lowering content quality.
- Make sure all final files are suitable for uploading to the Daam platform.
- Make the last slide of every exam file the one-slide official answer key.
- Prepare formative exam 1 (first half of the plan) and formative exam 2 (second half of the plan) following section 10 (except English: see section 12), each ending with its answer key.

**The final goal:** to produce complete study notes, an end-of-semester exam and two formative exams that match the individual education plan, the subject textbook and the general guidelines for exams of students of determination, while fully keeping the school's official approved exam template, giving the student a comfortable and clear reading experience, and keeping file sizes small so they are easy to share and upload to the Daam platform.
`)},qr=()=>Kr(Wr()),Jr=()=>{let e=Gr();return e?`<p class="xs mut">${m(`آخر تحديث للأمر: `,`Prompt last updated: `)}${_(e.at)} — ${h(e.by)}</p>`:``},Yr=()=>`<div class="row">${W(`promptCopy`,m(`نسخ الأمر`,`Copy prompt`),{cls:`p`,ic:`copy`})}${W(`promptDl`,m(`تنزيل الأمر كملف`,`Download as a file`),{ic:`dl`})}</div>`,Xr=()=>{let e=[[`blue`,`file`,m(`الخطة التربوية الفردية`,`Individual Education Plan (IEP)`),m(`خطة الطالب للفصل الدراسي: الأهداف والمهارات المطلوب تدريسها وقياسها.`,`The student’s plan for the semester: the objectives and skills to teach and assess.`),``],[`green`,`book`,m(`كتاب المادة`,`Subject textbook`),m(`كتاب المادة للفصل الحالي، وهو المرجع لمحتوى المذكرة وأسئلة الاختبار. في اللغة الإنجليزية: إن لم تكن ملتزماً بالكتاب، أرفق أوراق العمل والتدريبات التي تدرّسها بدلاً منه.`,`The current semester’s textbook, the reference for the notes and the exam questions. In English: if you do not follow the textbook, attach the worksheets and exercises you teach with instead.`),``],[`amber`,`up`,m(`قالب الاختبار المعتمد`,`Approved exam template`),m(`ملف PowerPoint من «القوالب المعتمدة» في المنصة، يُستخدم كما هو دون تغيير تصميمه.`,`The PowerPoint file from “Approved templates” on the platform, used as it is without changing its design.`),W(`go`,m(`فتح القوالب المعتمدة`,`Open approved templates`),{cls:`s`,ic:`dl`,d:{view:`templates`}})]];return`<div class="card col" style="gap:10px"><h2>${m(`أرفق هذه الملفات الثلاثة مع الأمر في محادثة Claude`,`Attach these three files with the prompt in the Claude chat`)}</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px">${e.map(([e,t,n,r,i],a)=>`<div class="col" style="gap:6px;background:var(--${e}-b);color:var(--ink);border-radius:12px;padding:14px;border-inline-start:5px solid var(--${e})"><div class="row" style="gap:8px;color:var(--${e})"><span class="b" style="font-size:1.4rem">${a+1}</span>${D(t)}<span class="b" style="font-size:1.05rem">${n}</span></div><span class="sm">${r}</span>${i}</div>`).join(``)}</div>
  <p class="sm" style="background:var(--soft);border-radius:10px;padding:10px 12px;margin:0">${D(`print`)} <span class="b">${m(`عند طباعة الاختبار:`,`When printing the exam:`)}</span> ${m(`اختر «شرائح بملء الصفحة» وفعّل «ملاءمة للورق»، ولا تطبع أكثر من شريحة في الورقة، حتى يبقى خط السؤال 24 والبدائل 22.`,`choose “Full Page Slides” and turn on “Scale to Fit Paper”, and never print more than one slide per sheet, so questions stay 24 pt and options 22 pt.`)}</p>
  <p class="xs mut">${m(`إذا كانت الخطة التربوية الفردية للعام كاملاً، يُعدّ Claude متطلبات الفصول المتبقية فقط، فصلاً بعد فصل.`,`If the individual education plan covers the whole year, Claude prepares only the remaining semesters, one semester at a time.`)}</p>
  <p class="xs mut">${m(`لا تكتب اسم الطالب أو بياناته الشخصية داخل محادثة Claude.`,`Do not type the student’s name or personal details in the Claude chat.`)}</p></div>`};z.t.prompt=()=>{let e=Wr();return`${G(`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`,m(`انسخ الأمر والصقه في محادثة جديدة مع Claude، وأرفق معه الملفات الثلاثة التالية. سيُعدّ لك Claude المذكرة التعليمية واختبار نهاية الفصل والاختبارين التكوينيين الأول والثاني، وفي آخر كل اختبار نموذج إجابته.`,`Copy the prompt into a new chat with Claude and attach the three files below. Claude will prepare the study notes, the end-of-semester exam and formative exams 1 and 2, each exam ending with its answer key.`))}
  ${Xr()}
  <div class="row sp"><div class="row"><span class="sm mut">${m(`لغة الأمر:`,`Prompt language:`)}</span>${[[`ar`,`العربية`],[`en`,`English`]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="plang" data-val="${t}">${n}</button>`).join(``)}</div>${Yr()}</div>
  ${Jr()}<div class="card"><pre class="prompt" dir="${e===`ar`?`rtl`:`ltr`}" lang="${e}">${h(qr())}</pre></div>
  ${Yr()}`},Dn.s.push([`prompt`,`copy`,`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`]),z.s.prompt=()=>{let e=Wr();A.pe=A.pe||{},A.pe[e]??(A.pe[e]=Kr(e));let t=[`ar`,`en`].some(e=>A.pe[e]!=null&&A.pe[e]!==Kr(e));return`${G(`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`,m(`عدّل نص الأمر ثم اضغط «حفظ ونشر للمعلمين»، فيظهر الأمر الجديد فورًا في صفحة الأمر عند جميع معلمي التعليم العام.`,`Edit the prompt, then press “Save and publish to teachers”; every general education teacher sees the new prompt right away.`))}
  <div class="row sp"><div class="row"><span class="sm mut">${m(`لغة الأمر:`,`Prompt language:`)}</span>${[[`ar`,`العربية`],[`en`,`English`]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="plang" data-val="${t}">${n}</button>`).join(``)}</div>${Yr()}</div>
  ${Jr()}${Gr()?``:`<p class="xs mut">${m(`المعروض الآن هو الأمر الأصلي للمنصة.`,`This is the platform’s original prompt.`)}</p>`}
  <div class="card col"><textarea data-pe="${e}" dir="${e===`ar`?`rtl`:`ltr`}" lang="${e}" style="min-height:55vh;font-size:.9rem;line-height:1.8">${h(A.pe[e])}</textarea>
  <p class="xs mut">${m(`يُحفظ النصّان العربي والإنجليزي معًا. إذا عدّلت أحدهما فقط يبقى الآخر كما هو.`,`The Arabic and English texts are saved together; the one you did not change stays as it is.`)}</p>
  <div class="row">${W(`promptSave`,m(`حفظ ونشر للمعلمين`,`Save and publish to teachers`),{cls:`p`,ic:`check`})}${t?W(`promptUndo`,m(`تجاهل التعديلات`,`Discard changes`)):``}${Gr()?W(`promptReset`,m(`استعادة الأمر الأصلي`,`Restore the original prompt`),{cls:`s d`}):``}</div></div>`},R.promptSave=()=>{let e=A.pe||{},t=String(e.ar==null?Kr(`ar`):e.ar).trim(),n=String(e.en==null?Kr(`en`):e.en).trim();if(!t||!n)return q(`لا يمكن حفظ أمر فارغ.`,`The prompt cannot be empty.`);Q(m(`نشر هذا الأمر لجميع معلمي التعليم العام؟`,`Publish this prompt to every general education teacher?`),async()=>{await I(`promptSet`,{ar:t===`# أمر متطلبات منصة دعم
## إعداد المذكرة التعليمية واختبار نهاية الفصل الدراسي والاختبارين التكوينيين لطلبة أصحاب الهمم

أنت متخصص في التربية الخاصة، وإعداد المناهج التعليمية، وتصميم المذكرات والاختبارات المدرسية لطلبة أصحاب الهمم، وفق المناهج والموجهات المعتمدة من وزارة التربية والتعليم في دولة الإمارات العربية المتحدة.

## بيانات العام الدراسي (تُحدَّث في بداية كل عام)

- **العام الدراسي الحالي: 2026-2027.** استخدمه في كل موضع يُطلب فيه العام الدراسي.
- **الفصول المنتهية:** أي فصل بدأت اختبارات نهايته حسب جدول التقويم الأكاديمي (البند الحادي عشر). حتى الآن: **الفصل الدراسي الأول منتهٍ**.
- **تاريخ اليوم:** إذا لم تكن متأكداً من تاريخ اليوم، اسأل المعلم عنه قبل بناء الجدول الزمني أو تحديد الفصول المنتهية.
- **خطة لفصل منتهٍ:** إذا كانت الخطة المرفقة لفصل دراسي واحد وكان هذا الفصل منتهياً، فلا تبدأ العمل؛ أخبر المعلم بذلك واسأله قبل إعداد أي ملف.

سأرفق لك 3 ملفات أساسية:

1. **الخطة التربوية الفردية للطالب:** وتتضمن الأهداف والمهارات والموضوعات المطلوب تدريسها وقياسها.
2. **كتاب المادة الدراسية:** وهو المرجع العلمي الأساسي لإعداد المحتوى والأسئلة.
3. **قالب الاختبار المعتمد:** وهو قالب رسمي بصيغة PowerPoint، ويجب استخدامه كما هو دون تغيير تصميمه أو تنسيقه.

مهمتك هي دراسة الملفات الثلاثة بعناية، ثم إعداد مذكرة تعليمية واختبار نهاية الفصل الدراسي وتدريبات تحاكي الاختبار، والاختبار التكويني الأول والاختبار التكويني الثاني، مع الالتزام الكامل بالتعليمات التالية.

## حماية بيانات الطالب

- لا تكتب اسم الطالب أو رقمه أو رقم هويته أو تشخيصه أو أي بيانات شخصية عنه في أي ملف تُعدّه.
- خانات اسم الطالب ورقمه في غلاف الاختبار تبقى فارغة ليكتبها الطالب.
- إذا احتجت إلى الإشارة إليه داخل الملفات، فاكتب «الطالب» فقط.

---

# حالة خاصة: إذا كانت الخطة التربوية الفردية للعام الدراسي كاملاً

**هذا القسم لا ينطبق إلا إذا كانت الخطة المرفقة تغطي الفصول الدراسية الثلاثة.** إذا كانت الخطة لفصل دراسي واحد، فتجاهل هذا القسم كاملاً واتبع التعليمات التالية كما هي.

إذا كانت الخطة للعام كاملاً:

1. **الفصول المنتهية لا تُعدّ لها متطلبات:** لا تُعِدّ متطلبات أي فصل بدأت اختبارات نهايته (انظر «بيانات العام الدراسي» أعلاه). ابدأ من أول فصل لم تبدأ اختبارات نهايته ثم ما بعده، وأخبر المعلم في بداية ردك بالفصول التي ستُعدّها ولماذا تخطيت الفصول المنتهية. مثال: حالياً **الفصل الدراسي الأول منتهٍ**، فتبدأ من **الفصل الدراسي الثاني** ثم الثالث.
2. **كل فصل على حدة:** لكل فصل متبقٍ أعِدّ مجموعة مستقلة كاملة كما لو كانت خطة فصلية: مذكرة تعليمية خاصة بالفصل، واختبار نهاية الفصل، والاختبار التكويني الأول، والاختبار التكويني الثاني، وفي آخر كل اختبار نموذج إجابته. استخدم أهداف ذلك الفصل فقط ومواعيده في التقويم الأكاديمي، وطبّق عليه جميع التعليمات التالية كما هي.
3. **فصلاً بعد فصل:** سلّم ملفات الفصل الأول المتبقي فقط، ثم اكتب: «انتهيت من الفصل الدراسي … اكتب (أكمل) لأبدأ الفصل الدراسي التالي». لا تبدأ الفصل التالي قبل أن يكتب المعلم «أكمل».
4. **أسماء الملفات:** اجعل اسم كل ملف يدل على المادة والصف والفصل، مثل: «مذكرة الرياضيات – الصف السابع – الفصل الثاني».
5. إذا لم يكن واضحاً هل الخطة لفصل واحد أم للعام كاملاً، اسأل المعلم قبل البدء.

---

# أولاً: دراسة وتحليل المرفقات

قبل البدء في إعداد الملفات:

1. اقرأ الخطة التربوية الفردية وحدد جميع الأهداف والمهارات والموضوعات المقررة.
2. راجع كتاب المادة وحدد الدروس والمعلومات المرتبطة بكل هدف.
3. تعرف على الصف الدراسي والحلقة الدراسية والمادة من الملفات المرفقة.
4. راجع قالب الاختبار المعتمد وافهم طريقة تنظيمه وتوزيع أقسامه ودرجاته.
5. تأكد من توافق الأهداف الموجودة في الخطة مع المحتوى الموجود في الكتاب.
6. لا تضف أي أهداف أو موضوعات غير واردة في الخطة التربوية الفردية.

إذا وجدت نقصاً أو تعارضاً بين الملفات، أو تعذر تحديد الحلقة الدراسية، أو لم تتوفر لديك الموجهات الرسمية اللازمة، اطلب التوضيح قبل البدء ولا تفترض معلومات من عندك.

# ثانياً: الالتزام بالموجهات العامة لاختبارات أصحاب الهمم

يجب الالتزام بالموجهات العامة المعتمدة لاختبارات أصحاب الهمم، ومراعاة الفروق الفردية ومستويات الطلبة، مع الالتزام بالتقسيم التالي (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر):

## الحلقة الأولى: الصفوف من 1 إلى 4

- إجمالي عدد الأسئلة: 15 سؤالاً.
- الدرجة النهائية: 100 درجة.
- أنواع الأسئلة:
  1. اختيار من متعدد، ويتكون كل سؤال من 3 بدائل فقط.
  2. التوصيل.

## الحلقة الثانية: الصفوف من 5 إلى 8

- إجمالي عدد الأسئلة: 20 سؤالاً.
- الدرجة النهائية: 100 درجة.
- أنواع الأسئلة:
  1. اختيار من متعدد، ويتكون كل سؤال من 4 بدائل.
  2. التوصيل.
  3. ملء الفراغ.

## الحلقة الثالثة: الصفوف من 9 إلى 12

- إجمالي عدد الأسئلة: 20 سؤالاً.
- الدرجة النهائية: 100 درجة.
- أنواع الأسئلة:
  1. اختيار من متعدد، ويتكون كل سؤال من 4 بدائل.
  2. إجابة قصيرة.

## طريقة عدّ الأسئلة

سؤال التوصيل أو ملء الفراغ يُعدّ **سؤالاً واحداً** من إجمالي عدد الأسئلة مهما كان عدد مفرداته؛ فمثلاً سؤال توصيل من 4 مفردات يُعدّ سؤالاً واحداً. وتبقى درجة كل مفردة مكتوبة بجوارها.

## شرط نسبة الاختيار من متعدد لجميع الحلقات

يجب أن تمثل أسئلة الاختيار من متعدد نسبة 75% من إجمالي درجات الاختبار لجميع الحلقات.

بناءً على ذلك:

- 75 درجة من أصل 100 تخصص لأسئلة الاختيار من متعدد.
- 25 درجة من أصل 100 تخصص لبقية أنواع الأسئلة المقررة للحلقة.

لا يجوز استبدال أنواع الأسئلة المحددة لكل حلقة بأنواع أخرى.

يجب مراعاة أن يكون عدد الأسئلة وأنواعها متوافقاً مع الحلقة الدراسية، وأن تكون الأسئلة المتبقية موزعة بطريقة مناسبة وعادلة.

# ثالثاً: ضوابط صياغة أسئلة الاختبار

التزم بالضوابط التالية:

1. أن تكون جميع الأسئلة مرتبطة بالأهداف التعليمية الواردة في الخطة.
2. أن تكون المعلومات مستمدة من كتاب المادة.
3. أن تتناسب صياغة الأسئلة مع المستوى الفعلي للطلبة المستهدفين.
4. استخدام عبارات قصيرة وواضحة ومباشرة.
5. تجنب الصياغات المعقدة والأسئلة التي تحتمل أكثر من إجابة.
6. تجنب الأسئلة التي تتضمن أكثر من مهارة في الوقت نفسه دون ضرورة.
7. مراعاة التدرج المناسب في مستوى الصعوبة.
8. عدم استخدام معلومات خارج نطاق المحتوى المقرر.
9. تجنب تكرار السؤال نفسه بصيغ مختلفة.
10. التأكد من وجود إجابة صحيحة وواضحة لكل سؤال.
11. استخدام صور أو رموز توضيحية عند الحاجة، بشرط أن تكون مرتبطة بالهدف التعليمي ولا تكشف الإجابة.
12. مراعاة وضوح الصور وحجم الخط وسهولة قراءة الاختبار.

# رابعاً: توزيع الدرجات

جميع اختبارات نهاية الفصل في الحلقات الثلاث يجب أن تكون من 100 درجة بالضبط.

يجب توزيع الدرجات وفق النسب التالية (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر):

| نوع الأسئلة | الدرجة |
|---|---:|
| اختيار من متعدد | 75 |
| الأنواع الأخرى المقررة للحلقة | 25 |
| الإجمالي | 100 |

التعليمات الإلزامية:

1. وزع درجات كل سؤال بصورة عادلة ومنطقية حسب عدد المفردات ومستوى الصعوبة.
2. حدد درجة كل سؤال بشكل واضح.
3. في أسئلة التوصيل، حدد درجة كل مفردة على حدة، وليس درجة السؤال الإجمالية فقط.
4. في أسئلة ملء الفراغ، حدد درجة كل فراغ.
5. في أسئلة الإجابة القصيرة، حدد الدرجة المخصصة للإجابة وعناصر الإجابة التي تستحق الدرجة.
6. اجعل مجموع درجات جميع الأسئلة والمفردات يساوي 100 بالضبط.
7. لا تترك أي سؤال أو مفردة دون تحديد درجتها.
8. أظهر الدرجة بجوار السؤال أو المفردة بطريقة واضحة للطالب والمعلم.
9. المجموع النهائي يظهر في جدول الدرجات في غلاف القالب؛ لا تُضف خانة مجموع جديدة في نهاية الاختبار.
10. أجرِ مراجعة حسابية نهائية للتأكد من صحة توزيع الدرجات قبل تسليم الاختبار.

يجب ألا يكون توزيع الدرجات شكلياً، بل يجب أن يتناسب مع عدد المفردات المطلوبة للإجابة عنها.

# خامساً: استخدام الأرقام الإنجليزية

هذا شرط إلزامي في جميع الاختبارات دون استثناء.

استخدم الأرقام الإنجليزية فقط:

0, 1, 2, 3, 4, 5, 6, 7, 8, 9

يُمنع استخدام الأرقام الهندية أو العربية في الاختبار.

يشمل ذلك:

- أرقام الأسئلة.
- أرقام البدائل.
- أرقام الصفحات.
- الدرجات.
- التواريخ.
- الأعداد داخل نصوص الأسئلة.
- أي أرقام أخرى تظهر في صفحات الاختبار.

يجب أن تكون جميع الأرقام المستخدمة داخل الاختبار باللغة الإنجليزية.

# سادساً: إعداد المذكرة التعليمية

أنشئ مذكرة تعليمية متكاملة بناءً على الخطة التربوية الفردية وكتاب المادة.

يجب أن تتضمن:

1. عنوان المذكرة واسم المادة والصف والفصل الدراسي.
2. تقسيم المحتوى إلى وحدات ودروس وفق الخطة.
3. شرحاً مبسطاً لكل موضوع.
4. توضيح المفاهيم والمعلومات الأساسية.
5. أمثلة تطبيقية مناسبة.
6. تدريبات متنوعة بعد الدروس.
7. أسئلة مراجعة تساعد على تثبيت المعلومات.
8. إبراز المهارات التي سيقيسها اختبار نهاية الفصل.

ضوابط المذكرة:

- تغطي جميع الأهداف التعليمية دون إغفال أي هدف.
- تستخدم لغة واضحة ومناسبة للطلبة.
- تراعي خصائص الطلبة من أصحاب الهمم والفروق الفردية.
- لا تتضمن معلومات علمية غير صحيحة.
- لا تتضمن موضوعات خارج الخطة.
- تكون منظمة وجذابة وسهلة القراءة والطباعة.
- تستخدم صوراً ورسومات توضيحية مناسبة عند الحاجة.

## قسم إلزامي: معايير التصميم والإخراج الفني للمذكرات التعليمية

يجب التعامل مع المذكرة التعليمية باعتبارها كتابًا تعليميًا مصغرًا موجّهًا للطالب وولي الأمر، وليست مجرد ملف نصي يحتوي على معلومات وأسئلة.

**الهدف:** إنتاج مذكرة تعليمية احترافية وجذابة بصريًا، تصلح للطباعة والاستخدام المنزلي، وتساعد ولي الأمر على تدريس المحتوى للطالب بسهولة، مع مراعاة الفروق الفردية واحتياجات طلاب التربية الخاصة.

### 1. الهوية البصرية والتنسيق العام

- تصميم إطار خارجي أنيق ومتناسق لجميع صفحات المذكرة، وليس صفحة الغلاف فقط.
- اعتماد هوية بصرية موحدة لجميع صفحات المذكرة.
- استخدام ألوان هادئة ومتناسقة ومريحة للعين، مع إمكانية تخصيص لون مميز لكل وحدة أو موضوع.
- تصميم غلاف احترافي يتضمن اسم المادة، الصف الدراسي، عنوان المذكرة، والفصل الدراسي (انظر «غلاف المذكرة» أدناه).
- وضع عناوين رئيسية وفرعية واضحة ومميزة بصريًا.
- استخدام مربعات وأقسام منظمة لتمييز المعلومات المهمة والتعريفات والقواعد والأمثلة.
- إضافة ترقيم للصفحات وترويسة وتذييل منسقين عند الحاجة.

### غلاف المذكرة (إلزامي)

يتضمن غلاف كل مذكرة، بهذا الترتيب من الأعلى:

1. **مجمع زايد التعليمي – سهيلة**
2. وتحته: **قسم التربية الخاصة**
3. عنوان المذكرة، واسم المادة، والصف، والفصل الدراسي، والعام الدراسي.
4. خانات الأسماء:
   - **اسم الطالب:** خانة فارغة (..................) يكتب فيها الطالب اسمه.
   - **معلم المادة:** خانة فارغة (..................) يكتب فيها المعلم اسمه.
   - **معلم التربية الخاصة:** حسب الحلقة وجنس الطالب:
     - طالب (ذكر) في الحلقة الثانية أو الثالثة: «معلم التربية الخاصة: أ. إسلام المغبون».
     - طالب (ذكر) في الحلقة الأولى: «معلمة التربية الخاصة: أ. مروة أبو جاموس».
     - طالبة في أي حلقة: «معلمة التربية الخاصة: أ. مروة أبو جاموس».
   - **مديرة المجمع: أ. مريم الغفلي**
- الحلقة الأولى: الصفوف 1–4، والثانية: الصفوف 5–8، والثالثة: الصفوف 9–12.
- إذا لم يتضح من الخطة هل هي لطالب أم لطالبة، فلا تسأل المعلم، واترك خانة معلم التربية الخاصة فارغة: «معلم/ة التربية الخاصة: ..................».
- لا تكتب أنت اسم الطالب في الغلاف؛ تبقى خانته فارغة (انظر «حماية بيانات الطالب»).

### 2. تنسيق المحتوى التعليمي

- تقسيم المذكرة إلى وحدات ودروس مرتبة ومتسلسلة.
- تقديم كل درس بطريقة واضحة تبدأ بعنوان الدرس والهدف التعليمي.
- إبراز المفاهيم الأساسية والمعلومات المهمة داخل إطارات أو مربعات مميزة.
- تنسيق الأمثلة المحلولة بصورة منفصلة عن التدريبات.
- استخدام الجداول والرسوم التوضيحية والأيقونات التعليمية عند الحاجة.
- ترك مساحات مناسبة للإجابة والكتابة والتدريب.
- تجنب تكديس المعلومات أو وضع نصوص طويلة في صفحة واحدة.
- عدم ترك مساحات فارغة كبيرة ناتجة عن سوء توزيع المحتوى.
- عدم فصل السؤال عن خياراته أو المثال عن شرحه بين صفحتين قدر الإمكان.

### 3. مراعاة خصائص طلاب التربية الخاصة

- استخدام خطوط عربية واضحة وسهلة القراءة.
- الالتزام بحجم خط كبير ومناسب للطالب، مع تمييز العناوين بأحجام أكبر.
- توفير تباعد مناسب بين الأسطر والفقرات والأسئلة.
- تجنب الخلفيات المزدحمة والزخارف التي تشتت الانتباه.
- استخدام الصور والرموز التوضيحية المناسبة عندما تساعد على فهم المعلومة.
- مراعاة مستوى الطالب الفعلي وفق خطته التربوية الفردية.
- عدم التضحية بوضوح المحتوى من أجل الزخرفة أو التصميم.

### 4. سهولة استخدام المذكرة من قِبل ولي الأمر

- يجب أن تكون المذكرة مفهومة ومنظمة بحيث يستطيع ولي الأمر استخدامها دون الحاجة إلى شرح إضافي من المعلم.
- تقديم شرح مبسط ومباشر يناسب مستوى الطالب.
- وضع أمثلة توضيحية محلولة قبل التدريبات.
- ترتيب التدريبات من السهل إلى الأصعب وفق مستوى الطالب.
- توضيح المطلوب من الطالب في كل نشاط بصورة مباشرة.
- استخدام عبارات تشجيعية مناسبة تعزز دافعية الطالب وثقته بنفسه.

### 5. جودة الطباعة والإخراج النهائي

- اعتماد مقاس A4 لجميع صفحات المذكرة.
- ضبط الهوامش والإطارات بحيث لا يتم قص أي محتوى عند الطباعة.
- التأكد من وضوح النصوص والصور والجداول بعد الطباعة.
- مراعاة أن تكون المذكرة اقتصادية في الطباعة، مع عدم استخدام خلفيات ملونة كثيفة دون ضرورة.
- المحافظة على تناسق التصميم بين جميع الصفحات.
- التأكد من عدم وجود صفحات مشوهة أو عناوين منفصلة أو عناصر متداخلة.

### 6. إلزامية تطبيق معايير التصميم

تُطبق هذه المعايير على جميع المذكرات التعليمية دون استثناء، بغض النظر عن المادة أو الصف أو مستوى الطالب.

لا يجوز إنتاج مذكرة بتنسيق نصي تقليدي أو صفحات بيضاء غير منظمة أو مجرد عناوين وأسئلة متتابعة دون إخراج فني مناسب.

يجب إجراء مراجعة نهائية للمذكرة بعد إنشائها للتأكد من:

1. جودة التصميم والإطار الخارجي لجميع الصفحات.
2. تناسق الألوان والخطوط والعناوين.
3. وضوح المحتوى وسهولة قراءته.
4. سلامة توزيع النصوص والصور والجداول.
5. صلاحية الملف للطباعة والاستخدام المنزلي.

**معيار القبول النهائي:** يجب أن تبدو المذكرة ككتاب تعليمي مدرسي منظم وجذاب، وليس كمستند Word عادي تم تجميع النصوص والأسئلة بداخله.

**ملاحظة تنفيذية:** نفّذ الإطار الخارجي بخاصية حدود الصفحة (Page Borders) في Word حتى يظهر في جميع الصفحات دون زيادة حجم الملف، ونفّذ المربعات والأقسام الملونة بحدود وتظليل خفيف للجداول والفقرات، لا بصور. وتبقى أنواع الخطوط وأحجامها كما في البند السابع.

# سابعاً: وضوح الخط وسهولة القراءة وتقليل حجم الملفات

هذه التعليمات إلزامية ويجب تطبيقها على المذكرة التعليمية والاختبار والتدريبات وجميع الملفات الناتجة.

## 1. وضوح الخط وحجمه

يجب تصميم جميع الملفات بما يضمن سهولة القراءة لطلبة أصحاب الهمم، مع مراعاة الفروق الفردية وصعوبات التعلم وضعف البصر.

### في المذكرة التعليمية (Word):

- نوع الخط: **Arial أو Tahoma** للنص العربي، و**Arial أو Calibri** للنص الإنجليزي، مع استخدام خط واحد في المذكرة كلها.
- حجم خط المتن لا يقل عن 18 نقطة، ويفضل 20 نقطة عند ملاءمة مساحة الصفحة.
- العناوين الرئيسية بحجم 24–28 نقطة.
- العناوين الفرعية بحجم 20–22 نقطة.
- استخدام تباعد مناسب بين الأسطر والفقرات.
- ترك مساحات بيضاء كافية بين الشروحات والتدريبات.
- عدم تكديس المعلومات أو وضع نصوص كثيرة في الصفحة الواحدة.
- إبراز الكلمات والمفاهيم المهمة بطريقة واضحة.
- التأكد من وضوح النص عند الطباعة بالأبيض والأسود أيضاً.

### اتجاه النص والرموز والجداول في ملفات Word:

- اضبط المستند كاملاً من اليمين لليسار (RTL): الاتجاه الافتراضي للفقرات، واتجاه الصفحة، واتجاه جميع الجداول، ولغة النص العربية.
- في مذكرة اللغة الإنجليزية: الفقرات العربية من اليمين لليسار، والفقرات الإنجليزية من اليسار لليمين، واجعل كل لغة في سطر أو خلية مستقلة قدر الإمكان.
- تأكد من سلامة الأرقام والأقواس عند خلط اللغتين، وأن العام الدراسي يظهر 2026-2027.
- لا تستخدم رموزاً خاصة كنص مثل ✓ ✏ ★ →، لأنها قد تظهر حروفاً غريبة على بعض الأجهزة. استخدم بدلاً منها صوراً صغيرة أو النقطة العادية (•).
- اجعل محاذاة النص داخل جميع الجداول **للوسط** (أفقياً وعمودياً).

### في الاختبارات (PowerPoint):

- إعطاء الأولوية القصوى لوضوح الأسئلة أمام الطالب.
- نوع الخط: Arial أو Tahoma للنص العربي (أو Dubai إذا كان مستخدماً في القالب ومتوفراً)، وArial أو Calibri للنص الإنجليزي، مع استخدام خط واحد في الاختبار كله.
- حجم نص السؤال 24 نقطة على الورقة المطبوعة.
- حجم بدائل الاختيار من متعدد 22 نقطة على الورقة المطبوعة.
- يجب أن تكون هذه الأحجام هي الأحجام الفعلية بعد الطباعة، وليست مجرد الأحجام المكتوبة داخل PowerPoint (انظر بند «حجم الشريحة» أدناه).
- جعل الأرقام والرموز والدرجات واضحة وسهلة التمييز.
- عدم تصغير الخط بهدف احتواء عدد أكبر من الأسئلة في الشريحة.
- إذا لم تتسع الشريحة للأسئلة بالخط المناسب، أضف شرائح جديدة مع المحافظة على التصميم الأصلي للقالب.
- تجنب تداخل النصوص أو تقارب الأسطر أو ازدحام الصور والاختيارات.
- اجعل مساحة الإجابة مناسبة لحجم كتابة الطالب.
- اترك مسافات كافية بين الاختيارات حتى يستطيع الطالب قراءتها وتحديد الإجابة بسهولة.

### حجم الشريحة حتى لا يصغر الخط عند الطباعة:

عند طباعة الشريحة على ورقة A4 يكبّر PowerPoint الشريحة أو يصغّرها لتملأ الورقة، فيتغير حجم الخط الفعلي على الورق. لذلك:

1. قبل إدخال الأسئلة، افتح «تصميم ← حجم الشريحة» في القالب، وسجّل مقاس الشريحة.
2. لا تغيّر مقاس شرائح القالب، لأن ذلك يشوّه تصميمه المعتمد.
3. احسب حجم الخط داخل PowerPoint بحيث يبقى على الورق 24 نقطة للسؤال و22 نقطة للبدائل:

| مقاس شريحة القالب | السؤال داخل PowerPoint | البدائل داخل PowerPoint |
|---|---:|---:|
| A4 رأسي 21 × 29.7 سم (مقاس قالب الاختبار المعتمد للمدرسة) | 26 | 24 |
| A4 أفقي أو 4:3 (عرض الشريحة 27.5 سم أو أقل) | 24 | 22 |
| عريض 16:9 (عرض الشريحة 33.867 سم) | 29 | 26 |
| مقاس آخر | 24 ÷ نسبة التكبير، مقرّباً للأعلى | 22 ÷ نسبة التكبير، مقرّباً للأعلى |

4. **نسبة التكبير** = الأصغر من (عرض الطباعة ÷ عرض الشريحة) و(ارتفاع الطباعة ÷ ارتفاع الشريحة). مساحة الطباعة في الورقة A4 بعد هوامش الطابعة: 28.7 × 20 سم للشريحة الأفقية، و20 × 28.7 سم للشريحة الرأسية (Portrait).
5. لا تستخدم أي حجم أصغر من الجدول، وإذا لم تتسع الشريحة أضف شرائح جديدة.
6. في قالب المدرسة المعتمد: نصوص «س ( ): اكتب السؤال هنا» مكتوبة بخط Arial حجم 16، وهي أماكن للأسئلة وليست عناصر ثابتة. اكتب الأسئلة بخط Arial بالأحجام أعلاه (26 للسؤال و24 للبدائل)، ولا تُبقِ حجم 16. العناوين الثابتة في القالب (مثل «الجزء: الموضوعي» و«لكل مفردة … درجات» وبيانات الغلاف) تبقى بخطها وحجمها كما هي، مع تعديل قيمها لتطابق الاختبار.
7. القالب يتسع لثلاثة أسئلة في الشريحة بحجم 16؛ بالأحجام المطلوبة ضع سؤالاً أو سؤالين في الشريحة، وأضف شرائح بنفس التصميم حتى تكتمل الأسئلة.
8. اذكر في نهاية عملك مقاس شريحة القالب وأحجام الخط التي استخدمتها.
9. ذكّر المعلم بطباعة الاختبار بخيار «شرائح بملء الصفحة» مع تفعيل «ملاءمة للورق»، ودون طباعة عدة شرائح في الورقة الواحدة، لأن ذلك يصغّر الخط.

### ملاحظة مهمة بشأن القالب المعتمد:

إذا كان قالب PowerPoint الأصلي يحتوي على خطوط صغيرة، حافظ على الهوية والتصميم العام للقالب، مع تحسين حجم النصوص المضافة بما يسمح بقراءتها بوضوح، دون تغيير العناصر الثابتة المعتمدة.

لا تجعل الالتزام بعدد الشرائح سبباً في تصغير الخط أو التضحية بسهولة القراءة.

الأولوية هي أن يتمكن الطالب من قراءة السؤال والاختيارات بوضوح دون إجهاد بصري.

## 2. تقليل حجم الملفات دون التأثير على الجودة

يجب أن تكون الملفات النهائية صغيرة الحجم قدر الإمكان حتى يسهل على المعلمين رفعها على منصة دعم وتنزيلها ومشاركتها.

التزم بالتالي:

1. ضغط الصور والرسومات داخل ملفات Word وPowerPoint.
2. استخدام صور محسّنة الحجم والدقة دون فقدان وضوح التفاصيل المهمة.
3. تجنب الصور الضخمة أو غير الضرورية.
4. عدم إدراج الصور بصيغ أو دقة مرتفعة دون حاجة.
5. إزالة العناصر المخفية والبيانات غير الضرورية التي تزيد حجم الملف.
6. استخدام إعدادات ضغط الوسائط المناسبة داخل Office.
7. عدم تحويل الصفحات أو الشرائح بالكامل إلى صور؛ يجب أن تظل النصوص قابلة للتحديد والتعديل.
8. الحفاظ على جودة الطباعة ووضوح النصوص والصور.
9. تجنب تكرار الصور نفسها داخل الملف بأحجام غير ضرورية.
10. اختيار الصيغ المناسبة التي تحقق التوازن بين الجودة وصغر الحجم.

## 3. فحص الملفات قبل التسليم

قبل تسليم الملفات النهائية:

- تأكد من أن حجم كل ملف مناسب للرفع على منصة دعم.
- حاول تقليل حجم الملفات قدر الإمكان دون التأثير على وضوحها.
- افتح الملفات وتحقق من أن الخطوط واضحة عند العرض والطباعة.
- تأكد من أن الصور والرسومات ما زالت واضحة بعد الضغط.
- تأكد من عدم حدوث أي تشوه في التنسيق نتيجة تقليل حجم الملفات.
- تأكد من أن الملفات تفتح بصورة طبيعية على برامج Microsoft Office.

**الأولوية الأساسية: وضوح المحتوى للطالب أولاً، ثم تقليل حجم الملف دون التضحية بجودة القراءة والطباعة.**

# ثامناً: إضافة تدريب على اختبار نهاية الفصل في نهاية المذكرة

في نهاية المذكرة، أضف قسماً مستقلاً بعنوان:

**تدريب على اختبار نهاية الفصل الدراسي**

يجب أن يكون هذا القسم بمثابة محاكاة تدريبية للاختبار الفعلي.

الشروط:

1. أن يحاكي أنواع الأسئلة المقررة للحلقة الدراسية (وفي مادة اللغة الإنجليزية: قسمي Reading وWriting وأنماطهما في البند الثاني عشر).
2. أن يتضمن تدريبات على جميع المهارات التي يقيسها الاختبار.
3. أن يتناسب مع مستوى الطالب.
4. أن يحتوي على أسئلة متنوعة وليست منسوخة حرفياً من الاختبار.
5. أن تكون أسئلته مشابهة للاختبار من حيث طريقة الصياغة ومستوى الصعوبة.
6. أن يساعد الطالب على فهم طريقة الإجابة والاستعداد للاختبار الفعلي.
7. أن يتضمن تدريباً كافياً على الاختيار من متعدد والأنواع الأخرى المقررة للحلقة.

# تاسعاً: الحفاظ على قالب الاختبار المعتمد بصيغة PowerPoint

هذه من أهم التعليمات في المهمة.

قالب الاختبار الذي سأرفقه لك هو ملف PowerPoint معتمد من المدرسة.

يجب العمل على نسخة من ملف PowerPoint الأصلي نفسه، وإدراج الأسئلة والمحتوى داخله.

**ممنوع تماماً تغيير القالب أو إعادة تصميمه.**

يجب الحفاظ على جميع العناصر التالية:

- تصميم الشرائح الأصلي.
- ألوان القالب.
- الخطوط وأحجامها الأصلية للعناصر الثابتة.
- الشعارات والهوية المؤسسية.
- الترويسة والتذييل.
- الجداول والخلايا والحدود.
- الهوامش والمحاذاة.
- خلفيات الشرائح.
- ترتيب الشرائح والأقسام.
- توزيع العناصر داخل كل شريحة.
- أي تعليمات أو بيانات ثابتة موجودة بالقالب.

المطلوب هو تعبئة القالب بالأسئلة والبيانات المطلوبة فقط.

## البيانات المتغيرة في القالب التي يجب تعديلها لتطابق الاختبار

قالب المدرسة يحتوي على بيانات مكتوبة مسبقاً كمثال، ويجب تعديل قيمها (دون تغيير خطها أو حجمها أو مكانها):

1. **الفصل الدراسي في الغلاف:** اكتب الفصل الصحيح (الأول أو الثاني أو الثالث) كما هو في الخطة التربوية الفردية المرفقة. إذا لم يكن الفصل واضحاً في الملفات، اسأل المعلم قبل إعداد الاختبار ولا تُبقِ القيمة المكتوبة في القالب.
2. **العام الدراسي:** العام الدراسي الحالي المذكور في «بيانات العام الدراسي».
3. **بيانات الغلاف الأخرى:** المادة والصف، وتبقى خانات اسم الطالب ورقمه فارغة ليكتبها الطالب.
4. **جدول الدرجات في الغلاف:** الجزء الموضوعي (الاختيار من متعدد) = 75، والجزء المقالي (الأنواع الأخرى المقررة للحلقة) = 25، والمجموع = 100.
5. **عنوان الجزء في كل شريحة:** «الجزء: الموضوعي» لشرائح الاختيار من متعدد، و«الجزء: المقالي» لشرائح الأنواع الأخرى.
6. **عبارة «لكل مفردة … درجات» في كل شريحة:** اكتب الدرجة الصحيحة لأسئلة تلك الشريحة وفق توزيعك. القيمة الموجودة في القالب (5 درجات) مثال فقط، ولا تصلح دائماً؛ فمثلاً في الحلقة الأولى 15 سؤالاً × 5 = 75 فقط. إذا اختلفت درجات الأسئلة داخل الشريحة الواحدة، اكتب درجة كل سؤال بجواره.
7. تحقق في النهاية من أن مجموع درجات الأسئلة يساوي 75 للجزء الموضوعي و25 للجزء المقالي، وأن ذلك مطابق لجدول الدرجات في الغلاف ولنموذج الإجابة.
8. **في اختبارات مادة اللغة الإنجليزية فقط:** استبدل عبارة «الجزء الموضوعي» بكلمة **Reading**، وعبارة «الجزء المقالي» بكلمة **Writing**، في عناوين الشرائح وفي جدول الدرجات في الغلاف، دون أي تغيير آخر في تصميم القالب، وتُكتب بقية شرائح الأسئلة بالإنجليزية وفق البند الثاني عشر.
9. **مربع درجة الجزء (إضافة معتمدة على القالب):** ضع مربعاً واحداً فقط لكل جزء، في **أول شريحة من الجزء فقط**، ولا تكرره في بقية شرائح الجزء:
   - **الشكل:** جدول صغير من خانتين متراكبتين، عرضه نحو 2 سم، بحدود سوداء: الخانة العليا بيضاء **فارغة** ليكتب فيها المصحح درجة الطالب، والخانة السفلى فيها **الدرجة النهائية للجزء** بخط Sakkal Majalla عريض، بنفس لون تظليل شريط عنوان الجزء، والنص في الوسط.
   - **المكان:** أعلى يسار الشريحة بمحاذاة شريط عنوان الجزء («الجزء: …» و«لكل مفردة …»)، مع تقليص عرض الشريط من جهة اليسار بقدر المربع فقط، دون تغيير نصه أو خطه أو لونه، ودون أن يغطي المربع أي سؤال أو يصغّر خط الأسئلة.
   - **الدرجة في الخانة السفلى:** مطابقة لجدول الدرجات في الغلاف: اختبار نهاية الفصل: الموضوعي 75 والمقالي 25. اللغة الإنجليزية: Reading 60 وWriting 40. الاختبار التكويني: الموضوعي 20، ولا يوجد مربع للمقالي لأنه لا يوجد جزء مقالي. الاختبار التكويني في اللغة الإنجليزية: Reading 12 وWriting 8.
   - لا تكتب أي درجة في الخانة العليا، ولا تضع المربع في نموذج الإجابة، ولا تضع مربعاً أمام كل سؤال؛ درجة المفردة مكتوبة أصلاً في شريط عنوان الشريحة.

البنود 4 و5 و7 أعلاه خاصة باختبار نهاية الفصل؛ للاختبارين التكوينيين انظر البند العاشر.

## الكتابة في الشريحة الأولى (الغلاف) — لجميع الاختبارات

- أي نص تكتبه أو تعدّله في الشريحة الأولى (الغلاف) يكون **بمحاذاة الوسط**.
- النصوص الموجودة في الغلاف التي لا تحتاج تعديلاً تبقى كما هي تماماً: لا تلمسها ولا تغيّر خطها أو حجمها أو لونها أو محاذاتها أو مكانها.
- ينطبق هذا على جميع الاختبارات (نهاية الفصل والتكوينيين) ولجميع المواد.

لا تنشئ اختباراً جديداً بتصميم مختلف، ولا تحول القالب إلى Word أو PDF باعتباره الملف الأصلي المطلوب.

إذا لم تكن المساحة المتاحة في القالب كافية لعرض الأسئلة بوضوح، أضف شرائح جديدة باستخدام التصميم والتنسيق الأصليين للقالب، ولا تحذف أو تختصر محتوى الأسئلة ولا تصغر الخط بصورة تضر بوضوح القراءة.

إذا كان القالب غير قابل للتحرير أو ظهرت مشكلة تقنية تمنع الحفاظ على تنسيقه، أخبرني بالمشكلة قبل إجراء أي تغيير على التصميم.

# عاشراً: الاختبار التكويني الأول والاختبار التكويني الثاني

أعدّ اختبارين تكوينيين من الخطة التربوية الفردية نفسها، إضافة إلى اختبار نهاية الفصل:

## المحتوى

- **الاختبار التكويني الأول:** يغطي أهداف ومهارات **النصف الأول** من خطة الطالب للفصل الدراسي فقط.
- **الاختبار التكويني الثاني:** يغطي أهداف ومهارات **النصف الثاني** من خطة الطالب للفصل الدراسي فقط.
- قسّم أهداف الخطة بالترتيب الوارد فيها إلى نصفين متقاربين في العدد، دون تقسيم الهدف الواحد بين الاختبارين.
- اذكر في بداية عملك قائمة الأهداف التي يغطيها كل اختبار تكويني.
- لا تكرر في الاختبارين التكوينيين أسئلة اختبار نهاية الفصل نفسها؛ استخدم أسئلة مختلفة تقيس الأهداف نفسها.

## عدد الأسئلة والدرجات

| الحلقة | عدد الأسئلة في كل اختبار تكويني | عدد البدائل | الدرجة |
|---|---:|---:|---:|
| الحلقة الأولى (الصفوف 1–4) | 15 | 3 | 20 |
| الحلقة الثانية (الصفوف 5–8) | 20 | 4 | 20 |
| الحلقة الثالثة (الصفوف 9–12) | 20 | 4 | 20 |

- **نوع الأسئلة: اختيار من متعدد فقط**، وبديل واحد صحيح في كل سؤال.
- **الدرجات:** في الحلقتين الثانية والثالثة لكل سؤال درجة واحدة. في الحلقة الأولى: **10 أسئلة بدرجة واحدة، و5 أسئلة أصعب بدرجتين**، والمجموع 20؛ واكتب درجة كل سؤال بجواره.
- لا توجد أنواع أسئلة أخرى في الاختبارين التكوينيين (لا توصيل ولا ملء فراغ ولا إجابة قصيرة)، ولا تنطبق عليهما نسبة 75% الخاصة باختبار نهاية الفصل.
- تنطبق جميع ضوابط صياغة الأسئلة والأرقام الإنجليزية.
- وزّع الإجابات الصحيحة على البدائل بشكل متوازن، ولا تجعلها نمطاً متكرراً.
- **استثناء مادة اللغة الإنجليزية:** الاختباران التكوينيان في اللغة الإنجليزية يتكونان من **Reading** و**Writing** وفق البند الثاني عشر، وليس من الاختيار من متعدد فقط.

## الملف والقالب

- كل اختبار تكويني في ملف PowerPoint مستقل، على نسخة من **قالب الاختبار المعتمد نفسه**.
- غيّر عنوان الغلاف إلى «الاختبار التكويني الأول» أو «الاختبار التكويني الثاني»، وعدّل الفصل الدراسي والعام والمادة والصف.
- جدول الدرجات في الغلاف: الجزء الموضوعي 20، والجزء المقالي «—» (لا يوجد)، والمجموع 20.
- عنوان الجزء في كل شريحة: «الجزء: الموضوعي»، وعبارة «لكل مفردة درجة واحدة» (وفي الحلقة الأولى: اكتب درجة أسئلة الشريحة كما هي، أو درجة كل سؤال بجواره إذا اختلفت).
- نفس أحجام الخط وقواعد «حجم الشريحة»: السؤال 24 نقطة والبدائل 22 نقطة على الورقة المطبوعة.
- احذف شرائح الأسئلة الزائدة غير المستخدمة من القالب، أو أضف شرائح بنفس التصميم عند الحاجة.
- **الشريحة الأخيرة في كل اختبار تكويني: نموذج الإجابة الرسمي** في شريحة واحدة، وفق البند الثالث عشر.

# الحادي عشر: ربط المذكرة والاختبارات التكوينية بالتقويم الأكاديمي

**لا تعدّل الخطة نفسها:** لا تغيّر تواريخ الأهداف المكتوبة فيها ولا تضف إليها تواريخ. المطلوب هو أن تبني أنت جدولاً زمنياً لتدريس الأهداف حسب التقويم الأكاديمي، وتبني عليه المذكرة والاختباريْن التكوينيين.

## مواعيد التقويم الأكاديمي للعام الدراسي الحالي (وزارة التربية والتعليم)

| الفصل | بداية الدراسة للطلبة | إجازات لا تُحسب أيام تدريس | بداية اختبارات نهاية الفصل | آخر يوم لإنهاء جميع الأهداف |
|---|---|---|---|---|
| الأول | 31 أغسطس 2026 | منتصف الفصل 12–16 أكتوبر 2026 | 25 نوفمبر 2026 | 18 نوفمبر 2026 |
| الثاني | 4 يناير 2027 | عيد الفطر 8–12 مارس 2027 | 22 مارس 2027 (التقييمات المدرسية الختامية) | 15 مارس 2027 |
| الثالث | 12 أبريل 2027 | عيد الأضحى 15–18 مايو 2027، ورأس السنة الهجرية 6 يونيو 2027 | 16 يونيو 2027 | 9 يونيو 2027 |

- أيام الدراسة من الاثنين إلى الجمعة.
- حدد الفصل الدراسي من الخطة المرفقة، واستخدم مواعيده فقط.

## الجدول الزمني للأهداف

1. وزّع أهداف الخطة بترتيبها الوارد فيها على أسابيع الفصل، من بداية الدراسة حتى **آخر يوم لإنهاء جميع الأهداف** في الجدول أعلاه، أي قبل بداية اختبارات نهاية الفصل بأسبوع.
2. حدد لكل هدف **تاريخ بداية وتاريخ نهاية** لتدريسه، مع استبعاد الإجازات، وتوزيع الوقت حسب حجم الهدف وعدد دروسه.
3. لا تضع أي هدف بعد آخر يوم لإنهاء الأهداف.
4. إذا كان تاريخ اليوم قد تجاوز بداية الفصل، ابدأ الجدول من تاريخ اليوم، وأخبر المعلم بذلك. وإذا لم تكن متأكداً من تاريخ اليوم، اسأل المعلم.

## في المذكرة التعليمية

- أضف في أول المذكرة جدولاً بعنوان «الجدول الزمني لتدريس الأهداف» بالأعمدة: الهدف، الدروس المرتبطة به، من تاريخ، إلى تاريخ.
- رتّب دروس المذكرة حسب هذا الجدول، واكتب تحت عنوان كل هدف أو درس فترة تدريسه (من – إلى).

## في الاختبارين التكوينيين

- **النصف الأول من الأهداف:** هو أهداف الجدول التي تنتهي أولاً. اذكر تاريخ انتهاء آخر هدف فيها، فالاختبار التكويني الأول يكون بعده، ويحدد المعلم موعده بالضبط.
- **النصف الثاني من الأهداف:** ينتهي في آخر يوم لإنهاء الأهداف. الاختبار التكويني الثاني **يحدد المعلم موعده كما يشاء**؛ لا تقترح له موعداً.
- إذا ذكر المعلم في المحادثة موعد أي اختبار تكويني، اكتبه في غلاف ذلك الاختبار؛ وإلا اترك خانة التاريخ كما هي في القالب.

# الثاني عشر: توجيهات خاصة بمادة اللغة الإنجليزية (English)

ينطبق هذا القسم فقط عندما تكون المادة في الملفات المرفقة هي **اللغة الإنجليزية**، ولا يغيّر شيئاً في المواد الأخرى. جميع التعليمات العامة (القالب، الخط وحجمه، الأرقام، نموذج الإجابة) تبقى كما هي، ويُستثنى منها في هذه المادة فقط: أنواع الأسئلة المقررة للحلقة، ونسبة 75% للاختيار من متعدد، وقاعدة «الاختيار من متعدد فقط» في الاختبارين التكوينيين.

- **المرجع الأساسي هو الخطة التربوية الفردية للطالب:** اختر المهارات والأسئلة منها فقط، ولا تُدرج في الاختبار أي مهارة لم تُستهدف أو لم تُدرَّس للطالب.
- **كتاب المادة في اللغة الإنجليزية:** قد لا يلتزم المعلم بالكتاب، ويدرّس بأوراق عمل وتدريبات مبنية على أهداف الخطة. إذا لم يرفق المعلم الكتاب، أو ذكر أنه لا يلتزم به، فلا تطلبه ولا تتوقف، واعتمد على:
  1. **الخطة التربوية الفردية** أولاً، فهي المرجع للأهداف والمهارات.
  2. **أوراق العمل والتدريبات التي يرفقها المعلم** بدلاً من الكتاب: استخدم مفرداتها وجملها وأنماط تدريباتها في المذكرة والاختبارات.
  3. إذا لم يرفق أوراق عمل، فلا تسأل المعلم، وأنشئ المحتوى من أهداف الخطة نفسها **بأبسط الكلمات الممكنة**، لأن مستوى هؤلاء الطلبة في اللغة الإنجليزية ضعيف جداً: كلمات قصيرة وشائعة جداً من الحياة اليومية (مثل cat, dog, sun, ball, red, big)، وجمل قصيرة جداً من 2–4 كلمات (مثل I see a cat.).
  - لا تضف أهدافاً أو مهارات غير موجودة في الخطة، واذكر في بداية ردك المصدر الذي اعتمدت عليه.
- يتكوّن اختبار اللغة الإنجليزية من قسمين: **Reading** و**Writing**.
- في هذه المادة تحل أنماط الأسئلة التالية محل قائمة أنواع الأسئلة العامة للحلقة.

## Reading – القراءة والفهم

- قطعة قراءة **قصيرة جداً** (Very Short Reading Passage) تناسب مستوى الطالب وأهدافه الفعلية في الخطة الفردية، ولا تستخدم نصوصاً طويلة.
- كلمات مألوفة وجمل بسيطة ومباشرة.
- أرفق صورة مناسبة للقطعة عندما يكون ذلك مفيداً للطالب.
- نوّع أسئلة الفهم والاستيعاب (Reading Comprehension) من الأنواع التالية:
  1. **Multiple Choice:** اختيار الإجابة الصحيحة.
  2. **True or False:** تحديد صح أو خطأ.
  3. **Matching:** توصيل الكلمة بالصورة أو المعنى.
  4. **WH Questions:** الإجابة عن أسئلة قصيرة مثل What / Who / Where.
  5. **Fill in the Blanks:** إكمال جمل من القطعة.
  6. **Picture-Based Questions:** الإجابة عن أسئلة بالاعتماد على الصور.
- لا يُشترط استخدام جميع الأنواع في اختبار واحد؛ اختر الأنسب لأهداف الطالب ومستواه.

## Writing – الكتابة

اجعل قسم الكتابة قائماً على أنشطة متنوعة تُختار وفق المهارات التي يستهدفها الطالب في خطته الفردية، مثل:

1. **Tracing:** تتبع الحروف أو الكلمات المنقطة.
2. **Copying:** نسخ الحروف أو الكلمات أو الجمل القصيرة.
3. **Missing Letters:** كتابة الحروف الناقصة لإكمال الكلمات.
4. **Complete the Word:** إكمال الكلمات باستخدام الحروف المناسبة.
5. **Fill in the Blanks:** إكمال جمل بكلمات مناسبة.
6. **Rearrange the Words:** ترتيب كلمات لتكوين جملة صحيحة.
7. **Picture-Based Writing:** كتابة اسم الصورة أو جملة بسيطة عنها.
8. **Sentence Writing:** تكوين وكتابة جملة قصيرة وبسيطة.

- لا تجعل قسم الكتابة يعتمد بالكامل على كتابة جمل حرة؛ نوّع بين التتبع والنسخ والإكمال والترتيب والكتابة المستقلة حسب مستوى الطالب.

## لغة الورقة الاختبارية في اللغة الإنجليزية (لجميع الاختبارات)

- **جميع شرائح الاختبار بعد الغلاف باللغة الإنجليزية فقط**: نصوص الأسئلة، والتعليمات، والبدائل، وعناوين الأجزاء (Reading وWriting)، وأرقام الأسئلة، وعبارات الدرجات. مثلاً: «Q1» بدل «س 1»، و«Each item: 2 marks» بدل «لكل مفردة … درجات».
- لا تكتب أي كلمة عربية في شرائح الأسئلة. النصوص العربية الثابتة في هذه الشرائح تُكتب بالإنجليزية في مكانها، مع الإبقاء على خطها وحجمها ومكانها.
- **الغلاف (الشريحة الأولى) فقط** يبقى بالعربية كما هو في القالب، مع تعديل قيمه كالمعتاد.
- **نموذج الإجابة** في الشريحة الأخيرة بالإنجليزية أيضاً، بعنوان «Answer Key – Teacher Only – Not for students»، مع إبقاء اسم المدرسة وشعارها كما في القالب.
- ينطبق ذلك على اختبار نهاية الفصل والاختبارين التكوينيين.

## اختبار نهاية الفصل في اللغة الإنجليزية

- استخدم صوراً تعليمية مناسبة عند الحاجة، خاصة في أسئلة المفردات والفهم والكتابة.
- الدرجات: **Reading = 60** و**Writing = 40**، والمجموع 100، ويظهر ذلك في جدول الدرجات في الغلاف بالمسميين Reading وWriting.
- عناوين الأجزاء في الشرائح: **Reading** بدل «الجزء: الموضوعي»، و**Writing** بدل «الجزء: المقالي»، دون أي تعديل آخر في تصميم القالب.
- نموذج الإجابة في الشريحة الأخيرة يذكر لكل سؤال قسمه (Reading أو Writing)، ولأسئلة الكتابة المفتوحة عناصر الإجابة المقبولة.

## الاختباران التكوينيان في اللغة الإنجليزية

- يتكون كل منهما أيضاً من **Reading** و**Writing** بنفس الأنماط أعلاه، مع قطعة قراءة قصيرة جداً خاصة بكل اختبار.
- الاختبار التكويني الأول يغطي النصف الأول من خطة الطالب، والثاني يغطي النصف الثاني.
- **20 سؤالاً أو مفردة، من 20 درجة**، لكل مفردة درجة واحدة: **Reading = 12** و**Writing = 8**.
- جدول الدرجات في الغلاف: Reading 12، Writing 8، والمجموع 20، وعناوين الشرائح Reading وWriting.

## مذكرة اللغة الإنجليزية

- بخط **Arial أو Calibri**، وبنفس أحجام الخط المحددة للمذكرة.
- التدريب على اختبار نهاية الفصل في آخرها يحاكي قسمي **Reading** و**Writing** وأنماطهما أعلاه.

# الثالث عشر: إعداد نموذج الإجابة الرسمي

أنشئ نموذج إجابة رسمياً خاصاً بالمعلم لكل اختبار (نهاية الفصل والتكوينيين)، ويكون **الشريحة الأخيرة في ملف الاختبار نفسه** (PowerPoint)، ويتضمن:

1. الإجابة الصحيحة لكل سؤال.
2. الإجابات الصحيحة لكل مفردة في أسئلة التوصيل.
3. الإجابة المطلوبة لكل فراغ.
4. عناصر الإجابة المقبولة في الأسئلة القصيرة.
5. الدرجة المخصصة لكل سؤال ومفردة.
6. جدولاً نهائياً لتوزيع الدرجات ومراجعة مجموعها.

يجب أن يكون نموذج الإجابة متطابقاً تماماً مع الاختبار من حيث أرقام الأسئلة وترتيبها.

ضع نموذج الإجابة في **آخر شريحة** من ملف الاختبار، بعد جميع شرائح الأسئلة، ولا تضع أي إجابة في شرائح الأسئلة نفسها. المعلم سيفصل هذه الشريحة قبل طباعة نسخة الطالب.

## شكل نموذج الإجابة الرسمي (شريحة واحدة = ورقة واحدة)

نموذج الإجابة وثيقة رسمية، ويجب أن يكون **في شريحة واحدة فقط** بمقاس شريحة القالب (A4 رأسي)، فيُطبع في ورقة واحدة:

1. **الترويسة الرسمية:** اسم المدرسة «مجمع زايد التعليمي – سهيلة»، وعنوان حسب نوع الاختبار: «نموذج إجابة اختبار نهاية الفصل الدراسي – أصحاب الهمم» أو «نموذج إجابة الاختبار التكويني الأول – أصحاب الهمم» أو «نموذج إجابة الاختبار التكويني الثاني – أصحاب الهمم»، واستخدم شعار المدرسة الموجود في قالب الاختبار إن أمكن.
2. **بيانات الاختبار:** المادة، الصف، الفصل الدراسي، العام الدراسي الحالي، الحلقة، والدرجة الكلية للاختبار (100 لاختبار نهاية الفصل، و20 للاختبار التكويني).
3. **جدول الإجابات:** في جدول واحد منظم بالأعمدة: رقم السؤال، نوع السؤال، الإجابة الصحيحة، الدرجة.
   - في الاختيار من متعدد: رمز البديل الصحيح ونصه المختصر.
   - في التوصيل: أزواج المفردات الصحيحة ودرجة كل مفردة.
   - في ملء الفراغ: الإجابة المطلوبة لكل فراغ ودرجته.
   - في الإجابة القصيرة: عناصر الإجابة المقبولة بإيجاز ودرجة كل عنصر.
4. **ملخص الدرجات:** حسب نوع الاختبار:
   - اختبار نهاية الفصل: الجزء الموضوعي 75، والجزء المقالي 25، والمجموع 100 (وفي اللغة الإنجليزية: Reading 60 وWriting 40).
   - الاختبار التكويني: الجزء الموضوعي 20، والمجموع 20 (وفي اللغة الإنجليزية: Reading 12 وWriting 8، والمجموع 20).
5. **التوقيعات:** خانات لاسم وتوقيع معلم المادة، ومعلم التربية الخاصة (المراجعة)، والتاريخ.

ضوابط الورقة الواحدة:

- استخدم جدولاً مضغوطاً، ويمكن تقسيمه إلى عمودين متجاورين إذا كثرت الأسئلة.
- لا يقل حجم خط الجدول عن 11 نقطة، والترويسة 14–16 نقطة، بخط Arial.
- اختصر نص الإجابة ولا تكرر نص السؤال كاملاً.
- إذا لم تتسع الورقة، قلل المسافات والهوامش بشكل معقول، ولا تحذف أي إجابة أو درجة.
- استخدم الأرقام الإنجليزية فقط.
- أنشئ الشريحة بنفس تصميم شرائح القالب (الخلفية والترويسة والتذييل)، واكتب في أعلاها بوضوح: «نموذج الإجابة – خاص بالمعلم – لا يُسلَّم للطالب».
- أحجام الخط 24 و22 الخاصة بالأسئلة لا تنطبق على هذه الشريحة، لأنها للمعلم وليست للطالب.

# الرابع عشر: المراجعة النهائية وضمان الجودة

قبل تسليم الملفات، نفذ مراجعة شاملة تتضمن:

## مراجعة المذكرة:

- مطابقة المذكرة للخطة التربوية الفردية.
- تغطية جميع الأهداف.
- صحة المعلومات.
- ملاءمة الشرح لمستوى الطلبة.
- وجود تدريب على الاختبار في النهاية.
- تطبيق معايير التصميم والإخراج الفني (البند السادس)، ومنها الإطار الخارجي لجميع الصفحات.
- وضوح الخط وحجمه.
- سهولة القراءة والطباعة.
- مناسبة حجم الملف للرفع على المنصة.

## مراجعة الاختبار:

- الالتزام بعدد الأسئلة المحدد للحلقة (أو للاختبار التكويني).
- الالتزام بأنواع الأسئلة المحددة (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر).
- الالتزام بنسبة 75% من الدرجات للاختيار من متعدد في اختبار نهاية الفصل (عدا مادة اللغة الإنجليزية: Reading 60 وWriting 40).
- صحة توزيع الدرجات ومجموعها (100 لاختبار نهاية الفصل، و20 للاختبار التكويني).
- وضوح درجة كل سؤال وكل مفردة.
- استخدام الأرقام الإنجليزية فقط.
- صحة الإجابات.
- وضوح الخط والصور والأسئلة.
- عدم ازدحام الشرائح.
- عدم وجود نصوص مقطوعة أو متداخلة.
- التأكد من أن الطالب يستطيع قراءة الأسئلة والاختيارات بسهولة.
- عدم وجود اسم الطالب أو أي بيانات شخصية عنه في الملفات.

## مراجعة قالب PowerPoint:

- مقارنة النسخة النهائية بالقالب الأصلي.
- التأكد من عدم تغيير تصميم القالب.
- التأكد من عدم حذف أي عنصر ثابت.
- التأكد من ظهور جميع الأسئلة بشكل صحيح.
- التأكد من عدم وجود نصوص مقطوعة أو متداخلة.
- التأكد من أن الملف قابل للتعديل والعرض والطباعة.

## مراجعة حجم الملفات:

- التأكد من ضغط الصور والوسائط بصورة مناسبة.
- التأكد من أن حجم الملفات صغير قدر الإمكان.
- التأكد من عدم تأثر جودة النصوص والصور.
- التأكد من إمكانية فتح الملفات وتنزيلها ورفعها على منصة دعم.

# الخامس عشر: الملفات النهائية المطلوبة

أريد تسليم 4 ملفات منفصلة:

## الملف الأول: المذكرة التعليمية

- بصيغة Word قابلة للتعديل.
- تشمل جميع الموضوعات والأهداف.
- تتضمن التدريبات والأنشطة.
- تتضمن في نهايتها تدريباً على اختبار نهاية الفصل.
- بتصميم وإخراج فني يجعلها ككتاب مدرسي منظم وجذاب، وبإطار لجميع الصفحات (البند السادس).
- بخط واضح وكبير ومناسب لطلبة أصحاب الهمم (Arial أو Tahoma للعربية، وArial أو Calibri للإنجليزية).
- بحجم ملف صغير ومناسب للرفع على منصة دعم.

## الملف الثاني: اختبار نهاية الفصل الدراسي

- بصيغة PowerPoint قابلة للتعديل.
- باستخدام قالب الاختبار الأصلي المرفق.
- مع الحفاظ الكامل على تصميم القالب وتنسيقه.
- متوافق مع الموجهات العامة لاختبارات أصحاب الهمم.
- مجموع درجاته 100 درجة.
- بخط كبير وواضح ومريح للقراءة.
- مع إضافة شرائح عند الحاجة بدلاً من تصغير الخط.
- السؤال 24 نقطة والبدائل 22 نقطة على الورقة المطبوعة، وفق جدول «حجم الشريحة».
- **الشريحة الأخيرة فيه: نموذج الإجابة الرسمي** في شريحة واحدة.
- بحجم ملف صغير دون التأثير على جودة العرض والطباعة.

## نموذج الإجابة الرسمي (الشريحة الأخيرة في كل ملف اختبار)

- خاص بالمعلم، وهو آخر شريحة في ملف الاختبار.
- نموذج رسمي بترويسة المدرسة وبيانات الاختبار وخانات التوقيع.
- **في شريحة واحدة فقط** تُطبع في ورقة واحدة (A4 رأسي).
- يتضمن الإجابات وتوزيع الدرجات التفصيلي.
- متطابق مع نسخة الاختبار النهائية.
- منظم وواضح وسهل الاستخدام.

## الملف الثالث: الاختبار التكويني الأول

- بصيغة PowerPoint على قالب الاختبار المعتمد، وعنوان غلافه «الاختبار التكويني الأول».
- يغطي النصف الأول من خطة الطالب، وفق جدول عدد الأسئلة والدرجات في البند العاشر (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر).
- الشريحة الأخيرة فيه: نموذج الإجابة الرسمي.

## الملف الرابع: الاختبار التكويني الثاني

- بصيغة PowerPoint على قالب الاختبار المعتمد، وعنوان غلافه «الاختبار التكويني الثاني».
- يغطي النصف الثاني من خطة الطالب، وفق جدول عدد الأسئلة والدرجات في البند العاشر (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر).
- الشريحة الأخيرة فيه: نموذج الإجابة الرسمي.

# السادس عشر: تعليمات ختامية إلزامية

- لا تبدأ العمل قبل دراسة الملفات الثلاثة.
- لا تخترع أهدافاً أو معلومات غير موجودة في المصادر.
- لا تتجاهل أي هدف وارد في الخطة.
- لا تغير قالب الاختبار المعتمد (عدا مربع درجة الجزء في البند 9 من «البيانات المتغيرة في القالب»).
- لا تنسَ مربع درجة الجزء: مربع واحد في أول شريحة من كل جزء، خانته العليا فارغة وخانته السفلى مطابقة لدرجة الجزء في جدول الغلاف.
- لا تتجاوز عدد الأسئلة المحدد للحلقة أو للاختبار التكويني.
- لا تتجاوز أو تقل عن الدرجة الكلية المحددة لكل اختبار (100 لاختبار نهاية الفصل، و20 للاختبار التكويني).
- لا تغير نسبة 75% المخصصة للاختيار من متعدد في اختبار نهاية الفصل (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر).
- لا تستخدم الأرقام الهندية أو العربية داخل الاختبار.
- لا تكتب اسم الطالب أو أي بيانات شخصية عنه في أي ملف.
- لا تكتفِ بإعداد محتوى نصي؛ المطلوب ملفات فعلية قابلة للتعديل والتسليم.
- راجع الملفات بعد إنشائها وتأكد من سلامتها وجودتها.
- اجعل وضوح الخط وسهولة القراءة أولوية أساسية في جميع الملفات.
- لا تصغر الخط لاستيعاب المحتوى، بل أضف صفحات أو شرائح عند الحاجة.
- قلل حجم الملفات باستخدام ضغط الصور والوسائط دون التأثير على جودة المحتوى.
- تأكد من أن جميع الملفات النهائية مناسبة للرفع على منصة دعم.
- اجعل آخر شريحة في كل ملف اختبار نموذج الإجابة الرسمي في شريحة واحدة.
- أعدّ الاختبار التكويني الأول (النصف الأول من الخطة) والاختبار التكويني الثاني (النصف الثاني من الخطة) وفق البند العاشر (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر)، وفي آخر كل منهما نموذج إجابته.

**الهدف النهائي:** إنتاج مذكرة تعليمية واختبار نهاية فصل دراسي واختبارين تكوينيين متكاملين، متوافقين مع الخطة التربوية الفردية وكتاب المادة والموجهات العامة لاختبارات أصحاب الهمم، مع المحافظة التامة على قالب الاختبار الرسمي المعتمد من المدرسة، وتوفير تجربة قراءة مريحة وواضحة للطالب، مع الحفاظ على أحجام ملفات صغيرة تسهل مشاركتها ورفعها على منصة دعم.`?``:t,en:n===`# Daam Platform Requirements Prompt
## Preparing the study notes, the end-of-semester exam and the two formative exams for students of determination (students with special needs)

You are a specialist in special education, curriculum development, and the design of school study notes and exams for students of determination, following the curricula and guidelines approved by the Ministry of Education of the United Arab Emirates.

## School-year details (updated at the start of each year)

- **Current school year: 2026-2027.** Use it wherever the school year is required.
- **Finished semesters:** any semester whose end-of-semester exams have started according to the academic calendar table (section 11). So far: **the first semester is over**.
- **Today's date:** if you are not sure of today's date, ask the teacher before building the timeline or deciding which semesters are over.
- **Plan for a finished semester:** if the attached plan is for one semester and that semester is over, do not start the work; tell the teacher and ask before preparing any file.

I will attach 3 core files:

1. **The student's individual education plan (IEP):** it contains the objectives, skills and topics to be taught and assessed.
2. **The subject textbook:** the main academic reference for preparing the content and the questions.
3. **The approved exam template:** an official PowerPoint template that must be used as it is, without changing its design or formatting.

Your task is to study the three files carefully, then prepare study notes, an end-of-semester exam, practice exercises that simulate the exam, and formative exam 1 and formative exam 2, in full compliance with the following instructions.

## Protecting the student's data

- Do not write the student's name, number, ID number, diagnosis or any personal details in any file you prepare.
- The student name and number boxes on the exam cover stay empty for the student to fill in.
- If you need to refer to the student inside the files, write "the student" only.

---

# Special case: if the individual education plan covers the whole school year

**This section applies only if the attached plan covers all three semesters.** If the plan is for one semester, ignore this whole section and follow the instructions below as they are.

If the plan is for the whole year:

1. **No requirements for finished semesters:** do not prepare requirements for any semester whose end-of-semester exams have started (see "School-year details" above). Start with the first semester whose end-of-semester exams have not started, then the ones after it, and tell the teacher at the start of your reply which semesters you will prepare and why you skipped the finished ones. Example: currently **the first semester is over**, so you start with the **second semester** and then the third.
2. **Each semester on its own:** for each remaining semester prepare a complete, separate set as if it were a semester plan: study notes for that semester, the end-of-semester exam, formative exam 1 and formative exam 2, each exam ending with its answer key. Use only that semester's objectives and its dates in the academic calendar, and apply all the instructions below to it as they are.
3. **One semester at a time:** deliver only the files of the first remaining semester, then write: "I have finished semester … Type (Continue) to start the next semester." Do not start the next semester before the teacher types "Continue".
4. **File names:** name each file by subject, grade and semester, for example: "Mathematics notes – Grade 7 – Semester 2".
5. If it is not clear whether the plan is for one semester or the whole year, ask the teacher before starting.

---

# 1. Studying and analysing the attachments

Before you start preparing the files:

1. Read the individual education plan and identify all the required objectives, skills and topics.
2. Review the textbook and identify the lessons and information linked to each objective.
3. Identify the grade, the cycle and the subject from the attached files.
4. Review the approved exam template and understand how it is organised and how its sections and marks are distributed.
5. Make sure the objectives in the plan match the content of the textbook.
6. Do not add any objectives or topics that are not in the individual education plan.

If you find anything missing or contradictory between the files, cannot determine the cycle, or do not have the official guidelines you need, ask for clarification before starting and do not assume information of your own.

# 2. Following the general guidelines for exams of students of determination

Follow the approved general guidelines for exams of students of determination, take individual differences and students' levels into account, and keep to the following structure (except English: see section 12):

## Cycle 1: Grades 1 to 4

- Total number of questions: 15.
- Full mark: 100.
- Question types:
  1. Multiple choice, each question with 3 options only.
  2. Matching.

## Cycle 2: Grades 5 to 8

- Total number of questions: 20.
- Full mark: 100.
- Question types:
  1. Multiple choice, each question with 4 options.
  2. Matching.
  3. Fill in the blank.

## Cycle 3: Grades 9 to 12

- Total number of questions: 20.
- Full mark: 100.
- Question types:
  1. Multiple choice, each question with 4 options.
  2. Short answer.

## How questions are counted

A matching or fill-in-the-blank question counts as **one question** in the total, however many items it has; for example, a matching question with 4 items counts as one question. Each item's mark is still written next to it.

## Multiple-choice share for all cycles

Multiple-choice questions must make up 75% of the total exam marks in all cycles.

Accordingly:

- 75 of the 100 marks go to multiple-choice questions.
- 25 of the 100 marks go to the other question types set for the cycle.

The question types set for each cycle may not be replaced with other types.

The number and types of questions must match the cycle, and the remaining questions must be distributed in a suitable and fair way.

# 3. Rules for writing the exam questions

Follow these rules:

1. All questions are linked to the learning objectives in the plan.
2. The information comes from the subject textbook.
3. The wording suits the actual level of the target students.
4. Use short, clear and direct sentences.
5. Avoid complex wording and questions that could have more than one answer.
6. Avoid questions that test more than one skill at the same time unless necessary.
7. Use a suitable progression in difficulty.
8. Do not use information outside the required content.
9. Avoid repeating the same question in different wording.
10. Make sure every question has one correct, clear answer.
11. Use pictures or symbols when needed, provided they are linked to the learning objective and do not give away the answer.
12. Make sure pictures are clear, the font size is suitable and the exam is easy to read.

# 4. Distributing the marks

Every end-of-semester exam in all three cycles must be out of exactly 100 marks.

Distribute the marks as follows (except English: see section 12):

| Question type | Marks |
|---|---:|
| Multiple choice | 75 |
| Other types set for the cycle | 25 |
| Total | 100 |

Mandatory instructions:

1. Distribute each question's marks fairly and logically according to the number of items and the difficulty.
2. State each question's mark clearly.
3. In matching questions, state the mark of each item separately, not only the total for the question.
4. In fill-in-the-blank questions, state the mark of each blank.
5. In short-answer questions, state the mark for the answer and the answer elements that earn the marks.
6. Make the marks of all questions and items add up to exactly 100.
7. Do not leave any question or item without a mark.
8. Show the mark next to the question or item, clearly for both the student and the teacher.
9. The final total appears in the marks table on the template cover; do not add a new total box at the end of the exam.
10. Do a final arithmetic check that the marks are distributed correctly before delivering the exam.

The distribution of marks must not be a formality: it must match the number of items to be answered.

# 5. Using English (Western) numerals

This is mandatory in every exam, without exception.

Use English numerals only:

0, 1, 2, 3, 4, 5, 6, 7, 8, 9

Eastern Arabic (Hindi) numerals are not allowed in the exam.

This covers:

- Question numbers.
- Option numbers.
- Page numbers.
- Marks.
- Dates.
- Numbers inside question texts.
- Any other numbers that appear on the exam pages.

All numbers used in the exam must be English numerals.

# 6. Preparing the study notes

Create complete study notes based on the individual education plan and the textbook.

They must include:

1. The title of the notes and the subject, grade and semester.
2. The content divided into units and lessons according to the plan.
3. A simple explanation of each topic.
4. Clear explanations of the key concepts and information.
5. Suitable worked examples.
6. Varied exercises after the lessons.
7. Review questions that help students retain the information.
8. A clear highlight of the skills the end-of-semester exam will measure.

Rules for the notes:

- Cover every learning objective without leaving any out.
- Use clear language suited to the students.
- Take into account the characteristics of students of determination and individual differences.
- Contain no incorrect academic information.
- Contain no topics outside the plan.
- Be organised, attractive, and easy to read and print.
- Use suitable pictures and illustrations when needed.

## Mandatory section: design and layout standards for the study notes

Treat the study notes as a small textbook for the student and the parent, not just a text file holding information and questions.

**Goal:** produce professional, visually attractive study notes that suit printing and home use and help the parent teach the content to the student easily, taking individual differences and the needs of special education students into account.

### 1. Visual identity and general layout

- Design an elegant, consistent outer border for every page of the notes, not only the cover.
- Use one consistent visual identity across all pages.
- Use calm, harmonious colours that are easy on the eyes; a distinctive colour may be given to each unit or topic.
- Design a professional cover with the subject name, grade, the title of the notes and the semester (see "Cover of the notes" below).
- Use clear, visually distinct main headings and subheadings.
- Use boxes and organised sections to set apart important information, definitions, rules and examples.
- Add page numbers and a formatted header and footer where needed.

### Cover of the notes (mandatory)

Every set of notes has a cover with, from the top, in this order:

1. **مجمع زايد التعليمي – سهيلة** (Zayed Education Complex – Suhaila)
2. Below it: **قسم التربية الخاصة** (Special Education Department)
3. The title of the notes, the subject, grade, semester and school year.
4. Name fields:
   - **Student name:** an empty field (..................) for the student to write their name.
   - **Subject teacher:** an empty field (..................) for the teacher to write their name.
   - **Special education teacher:** by cycle and the student's gender:
     - A boy in cycle 2 or 3: "معلم التربية الخاصة: أ. إسلام المغبون".
     - A boy in cycle 1: "معلمة التربية الخاصة: أ. مروة أبو جاموس".
     - A girl in any cycle: "معلمة التربية الخاصة: أ. مروة أبو جاموس".
   - **Complex principal:** "مديرة المجمع: أ. مريم الغفلي".
- Cycle 1: grades 1–4; cycle 2: grades 5–8; cycle 3: grades 9–12.
- If the plan does not make clear whether the student is a boy or a girl, do not ask the teacher; leave the special education teacher field empty: "معلم/ة التربية الخاصة: ..................".
- Do not write the student's name on the cover yourself; its field stays empty (see "Protecting the student's data").

### 2. Formatting the learning content

- Divide the notes into ordered, sequential units and lessons.
- Present each lesson clearly, starting with the lesson title and the learning objective.
- Highlight key concepts and important information in distinct frames or boxes.
- Format worked examples separately from the exercises.
- Use tables, illustrations and learning icons where needed.
- Leave suitable space for answers, writing and practice.
- Avoid crowding information or long texts on one page.
- Do not leave large empty spaces caused by poor distribution of the content.
- As far as possible, do not split a question from its options, or an example from its explanation, across two pages.

### 3. Meeting the needs of special education students

- Use clear, easy-to-read fonts.
- Keep a large font size suited to the student, with headings set apart in larger sizes.
- Provide suitable spacing between lines, paragraphs and questions.
- Avoid busy backgrounds and decorations that distract attention.
- Use suitable pictures and symbols when they help understanding.
- Match the student's actual level according to the individual education plan.
- Never sacrifice clarity of content for decoration or design.

### 4. Easy use by the parent

- The notes must be clear and organised so the parent can use them without extra explanation from the teacher.
- Give a simple, direct explanation suited to the student's level.
- Put worked examples before the exercises.
- Order the exercises from easy to harder according to the student's level.
- State directly what the student must do in each activity.
- Use suitable words of encouragement that build the student's motivation and confidence.

### 5. Print quality and final output

- Use A4 for every page of the notes.
- Set margins and borders so no content is cut off when printing.
- Make sure texts, pictures and tables are clear after printing.
- Keep the notes economical to print, without dense coloured backgrounds unless needed.
- Keep the design consistent across all pages.
- Make sure there are no distorted pages, detached headings or overlapping elements.

### 6. These design standards are mandatory

These standards apply to all study notes without exception, whatever the subject, grade or student level.

Do not produce notes as plain text, unorganised white pages, or just headings and questions one after another without suitable layout.

After creating the notes, do a final review to check:

1. The quality of the design and of the outer border on every page.
2. Consistent colours, fonts and headings.
3. Clear, easy-to-read content.
4. Sound placement of texts, pictures and tables.
5. That the file is fit for printing and home use.

**Final acceptance standard:** the notes must look like an organised, attractive school textbook, not an ordinary Word document with texts and questions gathered in it.

**Implementation note:** make the outer border with Word's Page Borders feature so it appears on every page without increasing the file size, and make the boxes and coloured sections with borders and light shading on tables and paragraphs, not with images. Font types and sizes stay as set in section 7.

# 7. Clear fonts, easy reading and smaller files

These instructions are mandatory and apply to the study notes, the exams, the practice exercises and every file produced.

## 7.1 Clear fonts and font sizes

Design every file so that it is easy to read for students of determination, taking into account individual differences, learning difficulties and low vision.

### In the study notes (Word):

- Font: **Arial or Tahoma** for Arabic text and **Arial or Calibri** for English text; use one font throughout the notes.
- Body text no smaller than 18 pt, preferably 20 pt when the page space allows.
- Main headings 24–28 pt.
- Subheadings 20–22 pt.
- Use suitable spacing between lines and paragraphs.
- Leave enough white space between explanations and exercises.
- Do not crowd information or put too much text on one page.
- Highlight important words and concepts clearly.
- Make sure the text is also clear when printed in black and white.

### Text direction, symbols and tables in Word files:

- Set the whole document right to left (RTL): the default paragraph direction, the page direction, the direction of every table, and Arabic as the text language.
- In English notes: Arabic paragraphs right to left and English paragraphs left to right; keep each language on its own line or cell as far as possible.
- Check that numbers and brackets are correct where the two languages mix, and that the school year shows as 2026-2027.
- Do not use special symbols as text, such as ✓ ✏ ★ →, because they can show as strange letters on some devices. Use small pictures or the ordinary bullet (•) instead.
- Centre the text inside every table (horizontally and vertically).

### In the exams (PowerPoint):

- Give top priority to how clearly the student can read the questions.
- Font: Arial or Tahoma for Arabic text (or Dubai if the template uses it and it is available), and Arial or Calibri for English text; use one font throughout the exam.
- Question text 24 pt on the printed page.
- Multiple-choice options 22 pt on the printed page.
- These must be the real sizes after printing, not just the sizes typed in PowerPoint (see "Slide size" below).
- Make numbers, symbols and marks clear and easy to tell apart.
- Do not shrink the font to fit more questions on a slide.
- If a slide cannot hold the questions at a suitable size, add new slides while keeping the template's original design.
- Avoid overlapping text, cramped lines, and crowded pictures and options.
- Make the answer space suit the size of the student's handwriting.
- Leave enough space between the options so the student can read them and mark the answer easily.

### Slide size, so the font does not shrink when printed:

When a slide is printed on A4 paper, PowerPoint enlarges or shrinks it to fill the page, which changes the real font size on paper. Therefore:

1. Before adding the questions, open "Design → Slide Size" in the template and note the slide size.
2. Do not change the template's slide size, because that distorts its approved design.
3. Set the font size in PowerPoint so that on paper the question stays 24 pt and the options 22 pt:

| Template slide size | Question in PowerPoint | Options in PowerPoint |
|---|---:|---:|
| A4 portrait 21 × 29.7 cm (the size of the school's approved exam template) | 26 | 24 |
| A4 landscape or 4:3 (slide width 27.5 cm or less) | 24 | 22 |
| Widescreen 16:9 (slide width 33.867 cm) | 29 | 26 |
| Any other size | 24 ÷ the scale factor, rounded up | 22 ÷ the scale factor, rounded up |

4. **Scale factor** = the smaller of (printable width ÷ slide width) and (printable height ÷ slide height). The printable area of A4 paper after printer margins is 28.7 × 20 cm for a landscape slide and 20 × 28.7 cm for a portrait slide.
5. Never use a size smaller than the table; if the slide cannot hold the content, add new slides.
6. In the school's approved template, the "س ( ): اكتب السؤال هنا" (write the question here) texts are in Arial 16; they are places for questions, not fixed elements. Write the questions in Arial at the sizes above (26 for questions, 24 for options) and do not keep size 16. The template's fixed headings (such as "الجزء: الموضوعي", "لكل مفردة … درجات" and the cover details) keep their font and size, with their values updated to match the exam.
7. The template fits three questions per slide at size 16; at the required sizes put one or two questions per slide and add slides with the same design until all questions are in.
8. At the end of your work, state the template's slide size and the font sizes you used.
9. Remind the teacher to print the exam with "Full Page Slides" and "Scale to Fit Paper" turned on, and not several slides per sheet, because that shrinks the font.

### Important note about the approved template:

If the original PowerPoint template uses small fonts, keep the template's identity and overall design, and enlarge the text you add so it can be read clearly, without changing the approved fixed elements.

Do not let keeping to a number of slides become a reason to shrink the font or sacrifice readability.

The priority is that the student can read the question and the options clearly without eye strain.

## 7.2 Reducing file size without lowering quality

The final files must be as small as possible so teachers can easily upload them to the Daam platform, download them and share them.

Follow these points:

1. Compress pictures and graphics inside the Word and PowerPoint files.
2. Use pictures optimised in size and resolution without losing important detail.
3. Avoid very large or unnecessary pictures.
4. Do not insert pictures in high-resolution formats when it is not needed.
5. Remove hidden elements and unnecessary data that increase the file size.
6. Use suitable media compression settings in Office.
7. Do not turn whole pages or slides into pictures; the text must stay selectable and editable.
8. Keep print quality and the clarity of text and pictures.
9. Avoid repeating the same pictures inside the file at unnecessary sizes.
10. Choose formats that balance quality and small size.

## 7.3 Checking the files before delivery

Before delivering the final files:

- Make sure each file's size is suitable for uploading to the Daam platform.
- Reduce file sizes as much as possible without affecting clarity.
- Open the files and check that the fonts are clear on screen and in print.
- Make sure pictures and graphics are still clear after compression.
- Make sure the formatting has not been distorted by reducing the file size.
- Make sure the files open normally in Microsoft Office.

**The main priority: clear content for the student first, then a smaller file without sacrificing reading and print quality.**

# 8. Adding exam practice at the end of the notes

At the end of the notes, add a separate section titled:

**End-of-Semester Exam Practice**

This section must work as a practice simulation of the real exam.

Conditions:

1. It simulates the question types set for the cycle (for English: the Reading and Writing sections and their patterns in section 12).
2. It includes practice on every skill the exam measures.
3. It suits the student's level.
4. It contains varied questions that are not copied word for word from the exam.
5. Its questions resemble the exam in wording and difficulty.
6. It helps the student understand how to answer and prepare for the real exam.
7. It includes enough practice on multiple choice and the other types set for the cycle.

# 9. Keeping the approved PowerPoint exam template

This is one of the most important instructions in the task.

The exam template I will attach is a PowerPoint file approved by the school.

Work on a copy of the original PowerPoint file itself and insert the questions and content into it.

**Changing or redesigning the template is strictly forbidden.**

Keep all of the following:

- The original slide design.
- The template colours.
- The original fonts and sizes of the fixed elements.
- The logos and institutional identity.
- The header and footer.
- Tables, cells and borders.
- Margins and alignment.
- Slide backgrounds.
- The order of slides and sections.
- The layout of elements on each slide.
- Any fixed instructions or data in the template.

The task is only to fill the template with the required questions and data.

## Template details that must be updated to match the exam

The school template contains sample values that must be changed (without changing their font, size or position):

1. **Semester on the cover:** write the correct semester (first, second or third) as stated in the attached individual education plan. If the semester is not clear from the files, ask the teacher before preparing the exam; do not keep the value written in the template.
2. **School year:** the current school year given in "School-year details".
3. **Other cover details:** the subject and grade; the student name and number boxes stay empty for the student to fill in.
4. **Marks table on the cover:** objective part (multiple choice) = 75, written part (the other types set for the cycle) = 25, total = 100.
5. **Part heading on each slide:** "الجزء: الموضوعي" (objective part) for multiple-choice slides and "الجزء: المقالي" (written part) for slides with the other types.
6. **"لكل مفردة … درجات" (marks per item) on each slide:** write the correct mark for that slide's questions according to your distribution. The value in the template (5 marks) is only an example and does not always fit; for example, in Cycle 1, 15 questions × 5 = only 75. If questions on one slide carry different marks, write each question's mark next to it.
7. Finally, check that the question marks add up to 75 for the objective part and 25 for the written part, matching the marks table on the cover and the answer key.
8. **In English-subject exams only:** replace "الجزء الموضوعي" (objective part) with **Reading** and "الجزء المقالي" (written part) with **Writing**, in the slide headings and in the marks table on the cover, with no other change to the template's design; the rest of the question slides are written in English as set out in section 12.
9. **Part mark box (an approved addition to the template):** add only one box per part, on **the first slide of the part only**, and do not repeat it on the part's other slides:
   - **Shape:** a small table of two stacked cells, about 2 cm wide, with black borders: the top cell is white and **empty** for the marker to write the student's mark, and the bottom cell holds **the part's full mark** in bold Sakkal Majalla, in the same shading colour as the part heading bar, centred.
   - **Place:** the top left of the slide, level with the part heading bar ("الجزء: …" and "لكل مفردة …"), narrowing the bar from its left side by the box's width only, without changing its text, font or colour, and without the box covering any question or shrinking the question font.
   - **Mark in the bottom cell:** matching the marks table on the cover: end-of-semester exam: objective 75 and written 25. English: Reading 60 and Writing 40. Formative exam: objective 20, and no box for the written part because there is none. English formative exam: Reading 12 and Writing 8.
   - Do not write any mark in the top cell, do not put the box in the answer key, and do not put a box next to each question; the mark per item is already written in the slide's heading bar.

Items 4, 5 and 7 above are for the end-of-semester exam; for the formative exams see section 10.

## Writing on the first slide (cover) — all exams

- Any text you write or edit on the first slide (the cover) is **centre-aligned**.
- Cover text that does not need changing stays exactly as it is: do not touch it or change its font, size, colour, alignment or position.
- This applies to every exam (end-of-semester and both formative exams) and every subject.

Do not create a new exam with a different design, and do not convert the template to Word or PDF as the required original file.

If the space in the template is not enough to show the questions clearly, add new slides using the template's original design and formatting; do not delete or shorten question content, and do not shrink the font in a way that harms readability.

If the template cannot be edited, or a technical problem prevents keeping its formatting, tell me about the problem before making any change to the design.

# 10. Formative exam 1 and formative exam 2

Prepare two formative exams from the same individual education plan, in addition to the end-of-semester exam:

## Content

- **Formative exam 1:** covers only the objectives and skills of the **first half** of the student's plan for the semester.
- **Formative exam 2:** covers only the objectives and skills of the **second half** of the student's plan for the semester.
- Split the plan's objectives, in the order they appear, into two halves of about the same size, without splitting one objective between the two exams.
- At the start of your work, list the objectives each formative exam covers.
- Do not reuse the end-of-semester exam questions in the formative exams; use different questions that measure the same objectives.

## Number of questions and marks

| Cycle | Questions in each formative exam | Options | Marks |
|---|---:|---:|---:|
| Cycle 1 (grades 1–4) | 15 | 3 | 20 |
| Cycle 2 (grades 5–8) | 20 | 4 | 20 |
| Cycle 3 (grades 9–12) | 20 | 4 | 20 |

- **Question type: multiple choice only**, one correct option per question.
- **Marks:** in cycles 2 and 3, one mark per question. In cycle 1: **10 questions worth one mark and 5 harder questions worth two marks**, total 20; write each question's mark next to it.
- There are no other question types in the formative exams (no matching, fill in the blank or short answer), and the end-of-semester 75% rule does not apply to them.
- All the question-writing rules and English numerals apply.
- Spread the correct answers evenly across the options and do not make them follow a pattern.
- **Exception for English:** the English formative exams are made of **Reading** and **Writing** following section 12, not multiple choice only.

## File and template

- Each formative exam is a separate PowerPoint file, on a copy of **the same approved exam template**.
- Change the cover title to "الاختبار التكويني الأول" (Formative exam 1) or "الاختبار التكويني الثاني" (Formative exam 2), and update the semester, year, subject and grade.
- Marks table on the cover: objective part 20, written part "—" (none), total 20.
- Part heading on every slide: "الجزء: الموضوعي" (objective part), and "لكل مفردة درجة واحدة" (one mark per item) (in cycle 1: write the slide's question marks as they are, or each question's mark next to it if they differ).
- The same font sizes and "Slide size" rules: question 24 pt and options 22 pt on the printed page.
- Delete the template's unused question slides, or add slides with the same design when needed.
- **The last slide of each formative exam: the official answer key** on a single slide, following section 13.

# 11. Linking the notes and formative exams to the academic calendar

**Do not edit the plan itself:** do not change the objective dates written in it and do not add dates to it. Instead, build your own teaching timeline for the objectives from the academic calendar, and base the notes and the two formative exams on it.

## Academic calendar for the current school year (Ministry of Education)

| Semester | Students start | Holidays (not teaching days) | End-of-semester exams start | Last day to finish all objectives |
|---|---|---|---|---|
| First | 31 August 2026 | Mid-term break 12–16 October 2026 | 25 November 2026 | 18 November 2026 |
| Second | 4 January 2027 | Eid al-Fitr 8–12 March 2027 | 22 March 2027 (final school assessments) | 15 March 2027 |
| Third | 12 April 2027 | Eid al-Adha 15–18 May 2027, Hijri New Year 6 June 2027 | 16 June 2027 | 9 June 2027 |

- School days are Monday to Friday.
- Identify the semester from the attached plan and use its dates only.

## The objectives timeline

1. Spread the plan's objectives, in their order, across the semester's weeks, from the start of school up to the **last day to finish all objectives** in the table above, i.e. one week before the end-of-semester exams start.
2. Give each objective a **start date and an end date** for teaching it, excluding holidays, and allot time according to the objective's size and number of lessons.
3. Do not place any objective after the last day to finish the objectives.
4. If today's date is already past the start of the semester, start the timeline from today and tell the teacher. If you are not sure of today's date, ask the teacher.

## In the study notes

- Add at the start of the notes a table titled "الجدول الزمني لتدريس الأهداف" (Objectives teaching timeline) with the columns: objective, related lessons, from date, to date.
- Order the lessons in the notes by this timeline, and write under each objective or lesson heading its teaching period (from – to).

## In the two formative exams

- **First half of the objectives:** the timeline objectives that finish first. State the end date of the last of them; formative exam 1 comes after it, and the teacher sets its exact date.
- **Second half of the objectives:** finishes on the last day to finish the objectives. **The teacher sets the date of formative exam 2 as they wish**; do not suggest one.
- If the teacher gives the date of a formative exam in the chat, write it on that exam's cover; otherwise leave the date box as it is in the template.

# 12. Instructions for the English subject (English)

This section applies only when the subject in the attached files is **English**; it changes nothing for other subjects. All the general instructions (template, font and size, numerals, answer key) stay as they are; for this subject only, the following are replaced: the question types set for the cycle, the 75% multiple-choice share, and the "multiple choice only" rule for formative exams.

- **The student's individual education plan is the main reference:** choose skills and questions only from it, and include no skill in the exam that was not targeted or taught to the student.
- **The textbook in English:** the teacher may not follow the textbook and may teach with worksheets and exercises built on the plan's objectives. If the teacher does not attach the textbook, or says they do not follow it, do not ask for it and do not stop; rely on:
  1. **The individual education plan** first, as the reference for objectives and skills.
  2. **The worksheets and exercises the teacher attaches** instead of the textbook: use their vocabulary, sentences and exercise patterns in the notes and exams.
  3. If no worksheets are attached, do not ask the teacher; build the content from the plan's objectives themselves **with the simplest words possible**, because these students' level in English is very weak: very short, very common everyday words (such as cat, dog, sun, ball, red, big), and very short sentences of 2–4 words (such as I see a cat.).
  - Do not add objectives or skills that are not in the plan, and state at the start of your reply which source you relied on.
- The English exam has two sections: **Reading** and **Writing**.
- For this subject, the question patterns below replace the general list of question types for the cycle.

## Reading – reading and comprehension

- A **very short** reading passage suited to the student's level and actual objectives in the individual plan; do not use long texts.
- Familiar words and simple, direct sentences.
- Attach a suitable picture for the passage when it helps the student.
- Vary the reading comprehension questions from these types:
  1. **Multiple Choice:** choose the correct answer.
  2. **True or False:** decide true or false.
  3. **Matching:** match the word to the picture or meaning.
  4. **WH Questions:** answer short questions such as What / Who / Where.
  5. **Fill in the Blanks:** complete sentences from the passage.
  6. **Picture-Based Questions:** answer questions using pictures.
- Not every type has to appear in one exam; choose what best fits the student's objectives and level.

## Writing

Build the writing section on varied activities chosen according to the skills targeted in the student's individual plan, such as:

1. **Tracing:** trace dotted letters or words.
2. **Copying:** copy letters, words or short sentences.
3. **Missing Letters:** write the missing letters to complete words.
4. **Complete the Word:** complete words with the right letters.
5. **Fill in the Blanks:** complete sentences with suitable words.
6. **Rearrange the Words:** put words in order to make a correct sentence.
7. **Picture-Based Writing:** write the name of a picture or a simple sentence about it.
8. **Sentence Writing:** make and write a short, simple sentence.

- Do not base the writing section entirely on free sentence writing; vary tracing, copying, completing, rearranging and independent writing according to the student's level.

## Language of the English exam paper (all exams)

- **Every exam slide after the cover is in English only**: question texts, instructions, options, part headings (Reading and Writing), question numbers and mark wording. For example: "Q1" instead of "س 1", and "Each item: 2 marks" instead of "لكل مفردة … درجات".
- Write no Arabic word on the question slides. Fixed Arabic texts on these slides are written in English in their place, keeping their font, size and position.
- **Only the cover (first slide)** stays in Arabic as it is in the template, with its values updated as usual.
- **The answer key** on the last slide is in English too, titled "Answer Key – Teacher Only – Not for students", keeping the school name and logo as in the template.
- This applies to the end-of-semester exam and both formative exams.

## The English end-of-semester exam

- Use suitable educational pictures when needed, especially in vocabulary, comprehension and writing questions.
- Marks: **Reading = 60** and **Writing = 40**, total 100, shown in the cover marks table as Reading and Writing.
- Part headings on the slides: **Reading** instead of "الجزء: الموضوعي", and **Writing** instead of "الجزء: المقالي", with no other change to the template's design.
- The answer key on the last slide states each question's section (Reading or Writing) and, for open writing questions, the acceptable answer elements.

## English formative exams

- Each one is also made of **Reading** and **Writing** with the same patterns above, with its own very short reading passage.
- Formative exam 1 covers the first half of the student's plan, and formative exam 2 the second half.
- **20 questions or items, out of 20 marks**, one mark per item: **Reading = 12** and **Writing = 8**.
- Marks table on the cover: Reading 12, Writing 8, total 20; slide headings Reading and Writing.

## English study notes

- In **Arial or Calibri**, at the font sizes set for the notes.
- The end-of-semester exam practice at the end simulates the **Reading** and **Writing** sections and their patterns above.

# 13. Preparing the official answer key

Create an official answer key for the teacher for every exam (end-of-semester and both formative exams), as **the last slide of the exam file itself** (PowerPoint), including:

1. The correct answer to each question.
2. The correct answers for each item in matching questions.
3. The required answer for each blank.
4. The acceptable answer elements in short-answer questions.
5. The mark for each question and item.
6. A final table of the mark distribution with a check of the total.

The answer key must match the exam exactly in question numbers and order.

Put the answer key on the **last slide** of the exam file, after all the question slides, and put no answers on the question slides themselves. The teacher will remove this slide before printing the student's copy.

## Format of the official answer key (one slide = one page)

The answer key is an official document and must fit **on a single slide** of the template's size (A4 portrait), so it prints on one page:

1. **Official header:** the school name "مجمع زايد التعليمي – سهيلة" (Zayed Education Complex – Suhaila), and a title by exam type: "نموذج إجابة اختبار نهاية الفصل الدراسي – أصحاب الهمم" (End-of-semester exam answer key), "نموذج إجابة الاختبار التكويني الأول – أصحاب الهمم" (Formative exam 1 answer key) or "نموذج إجابة الاختبار التكويني الثاني – أصحاب الهمم" (Formative exam 2 answer key), and the school logo from the exam template if possible.
2. **Exam details:** subject, grade, semester, current school year, cycle, and the exam's total mark (100 for the end-of-semester exam, 20 for a formative exam).
3. **Answer table:** one organised table with the columns: question number, question type, correct answer, mark.
   - Multiple choice: the letter of the correct option and its short text.
   - Matching: the correct pairs and the mark of each item.
   - Fill in the blank: the required answer for each blank and its mark.
   - Short answer: the acceptable answer elements, briefly, and the mark of each element.
4. **Marks summary:** by exam type:
   - End-of-semester exam: objective part 75, written part 25, total 100 (for English: Reading 60 and Writing 40).
   - Formative exam: objective part 20, total 20 (for English: Reading 12 and Writing 8, total 20).
5. **Signatures:** boxes for the name and signature of the subject teacher, the special education teacher (review), and the date.

One-page rules:

- Use a compact table; it may be split into two side-by-side columns if there are many questions.
- Table font no smaller than 11 pt and header 14–16 pt, in Arial.
- Keep answers short and do not repeat the full question text.
- If the page is not enough, reduce spacing and margins reasonably; never drop an answer or a mark.
- Use English numerals only.
- Build the slide with the same design as the template's slides (background, header and footer), and write clearly at its top: "نموذج الإجابة – خاص بالمعلم – لا يُسلَّم للطالب" (Answer key – for the teacher only – not for the student).
- The 24 pt and 22 pt sizes for questions do not apply to this slide, because it is for the teacher, not the student.

# 14. Final review and quality assurance

Before delivering the files, carry out a full review that includes:

## Reviewing the notes:

- The notes match the individual education plan.
- All objectives are covered.
- The information is correct.
- The explanations suit the students' level.
- There is exam practice at the end.
- The design and layout standards (section 6) are applied, including the outer border on every page.
- The font is clear and large enough.
- The notes are easy to read and print.
- The file size is suitable for uploading to the platform.

## Reviewing the exam:

- The number of questions set for the cycle (or for the formative exam) is respected.
- The question types set are respected (except English: see section 12).
- Multiple choice makes up 75% of the marks in the end-of-semester exam (except English: Reading 60 and Writing 40).
- The marks and their total are correct (100 for the end-of-semester exam, 20 for a formative exam).
- Each question's and item's mark is clear.
- Only English numerals are used.
- The answers are correct.
- The font, pictures and questions are clear.
- The slides are not crowded.
- There is no cut-off or overlapping text.
- The student can read the questions and options easily.
- No student name or personal details appear in the files.

## Reviewing the PowerPoint template:

- Compare the final version with the original template.
- Make sure the template design has not changed.
- Make sure no fixed element was deleted.
- Make sure all questions appear correctly.
- Make sure there is no cut-off or overlapping text.
- Make sure the file can be edited, shown and printed.

## Reviewing file sizes:

- Pictures and media are suitably compressed.
- The files are as small as possible.
- The quality of text and pictures is not affected.
- The files can be opened, downloaded and uploaded to the Daam platform.

# 15. The final files required

I want 4 separate files delivered:

## File 1: The study notes

- An editable Word file.
- Covers all topics and objectives.
- Includes the exercises and activities.
- Ends with end-of-semester exam practice.
- Designed and laid out like an organised, attractive school textbook, with a border on every page (section 6).
- A large, clear font suitable for students of determination (Arial or Tahoma for Arabic, Arial or Calibri for English).
- A small file size suitable for uploading to the Daam platform.

## File 2: The end-of-semester exam

- An editable PowerPoint file.
- Uses the original attached exam template.
- Keeps the template's design and formatting completely.
- Complies with the general guidelines for exams of students of determination.
- Total of 100 marks.
- A large, clear font that is comfortable to read.
- Adds slides when needed instead of shrinking the font.
- Question 24 pt and options 22 pt on the printed page, following the "Slide size" table.
- **Its last slide: the official answer key** on a single slide.
- A small file size without lowering display and print quality.

## The official answer key (the last slide of every exam file)

- For the teacher; it is the last slide of the exam file.
- An official document with the school header, the exam details and signature boxes.
- **On a single slide only**, printed on one page (A4 portrait).
- Includes the answers and the detailed mark distribution.
- Matches the final version of the exam.
- Organised, clear and easy to use.

## File 3: Formative exam 1

- A PowerPoint file on the approved exam template, with the cover title "الاختبار التكويني الأول" (Formative exam 1).
- Covers the first half of the student's plan, following the questions-and-marks table in section 10 (except English: see section 12).
- Its last slide: the official answer key.

## File 4: Formative exam 2

- A PowerPoint file on the approved exam template, with the cover title "الاختبار التكويني الثاني" (Formative exam 2).
- Covers the second half of the student's plan, following the questions-and-marks table in section 10 (except English: see section 12).
- Its last slide: the official answer key.

# 16. Mandatory final instructions

- Do not start work before studying the three files.
- Do not invent objectives or information that are not in the sources.
- Do not ignore any objective in the plan.
- Do not change the approved exam template (except the part mark box in item 9 of the template's variable details).
- Do not forget the part mark box: one box on the first slide of each part, its top cell empty and its bottom cell matching the part's mark in the cover table.
- Do not exceed the number of questions set for the cycle or for the formative exam.
- Do not go above or below the total mark set for each exam (100 for the end-of-semester exam, 20 for a formative exam).
- Do not change the 75% share for multiple choice in the end-of-semester exam (except English: see section 12).
- Do not use Eastern Arabic (Hindi) numerals in the exam.
- Do not write the student's name or any personal details in any file.
- Do not stop at text content; real, editable files ready for delivery are required.
- Review the files after creating them and make sure they are sound and of good quality.
- Make clear fonts and easy reading a core priority in all files.
- Do not shrink the font to fit the content; add pages or slides when needed.
- Reduce file sizes by compressing pictures and media without lowering content quality.
- Make sure all final files are suitable for uploading to the Daam platform.
- Make the last slide of every exam file the one-slide official answer key.
- Prepare formative exam 1 (first half of the plan) and formative exam 2 (second half of the plan) following section 10 (except English: see section 12), each ending with its answer key.

**The final goal:** to produce complete study notes, an end-of-semester exam and two formative exams that match the individual education plan, the subject textbook and the general guidelines for exams of students of determination, while fully keeping the school's official approved exam template, giving the student a comfortable and clear reading experience, and keeping file sizes small so they are easy to share and upload to the Daam platform.`?``:n}),A.pe={},K(`تم حفظ الأمر، ويظهر الآن للمعلمين.`,`Prompt saved; teachers now see it.`),$()},m(`نشر`,`Publish`))},R.promptUndo=()=>{A.pe={},$()},R.promptReset=()=>Q(m(`استعادة الأمر الأصلي للمنصة وحذف التعديلات المحفوظة؟ سيظهر الأمر الأصلي للمعلمين.`,`Restore the platform’s original prompt and remove the saved changes? Teachers will see the original prompt.`),async()=>{await I(`promptSet`,{ar:``,en:``}),A.pe={},K(`تمت استعادة الأمر الأصلي.`,`The original prompt was restored.`),$()},m(`استعادة`,`Restore`)),R.promptCopy=async()=>{let e=qr(),t=()=>K(`تم نسخ الأمر. الصقه في محادثة جديدة مع Claude وأرفق الملفات الثلاثة.`,`Prompt copied. Paste it into a new chat with Claude and attach the three files.`);try{return await navigator.clipboard.writeText(e),t()}catch{}let n=document.createElement(`textarea`);n.value=e,n.setAttribute(`readonly`,``),n.style.cssText=`position:fixed;top:0;opacity:0`,document.body.appendChild(n),n.select();let r=!1;try{r=document.execCommand(`copy`)}catch{r=!1}n.remove(),r?t():q(`تعذّر النسخ تلقائيًا. حدّد النص وانسخه يدويًا.`,`Could not copy automatically. Select the text and copy it manually.`)},R.promptDl=()=>bt(Wr()===`ar`?`أمر-متطلبات-منصة-دعم.md`:`daam-requirements-prompt.md`,new Blob([`﻿`+qr()],{type:`text/markdown;charset=utf-8`}));let Zr=[`home`,`memos`,`upload`,`log`,`sched`,`support`,`partner`,`lib`,`templates`,`prompt`,`report`];Dn.t.sort((e,t)=>Zr.indexOf(e[0])-Zr.indexOf(t[0])),z.t.report=()=>{let e=j(),t=t=>t>=e.slice(0,4)+`-08-01`&&t<e.slice(5)+`-08-01`,n=[...O.requests.values()].filter(e=>e.teacher===k.name&&t(e.at)),r=Wn(e),i=Un(e),a=[];[...O.memos.values()].filter(t=>t.year===e).forEach(e=>e.versions.forEach(t=>{t.teacher===k.name&&a.push({m:e,v:t})}));let o=[...O.partners.values()].filter(t=>t.year===e),s=[...O.loans.values()].filter(t=>t.year===e),c={ln:m(`استعارة أدوات`,`Tool loan`),pt:m(`شراكة`,`Partnership`),rq:m(`طلب دعم فوري`,`Instant support request`),ex:m(`اختبار نهاية فصل مرفوع`,`Final exam uploaded`),sc:m(`جدولة اختبار تكويني`,`Formative exam schedule`),mm:m(`مذكرة مراجعة مرفوعة`,`Review notes uploaded`)},l=[...s.map(e=>[e.from,[c.ln,e.items.map(e=>e.name).join(`، `)+(e.studentId?` — `+P(e.studentId):``),g(e.from),T(di,gi(e))+(e.docAt?m(` — موثقة بالصور`,` — documented with photos`):``)]]),...o.map(e=>[e.date,[c.pt,`${Mt(e.type,e.title)} — ${P(e.studentId)}`,g(e.date),T(At,e.status)]]),...n.map(e=>[e.at,[c.rq,`${T(ve,e.type)} — ${P(e.studentId)}`,g(e.at),T(ye,Zt(e))]]),...r.map(e=>[e.at,[c.ex,`${x(e.subject)} — ${C(e.sem)} — ${Qe(e)}`,g(e.at),T(ge,L(e))]]),...i.map(e=>[e.at,[c.sc,`${w(e.type)} — ${x(e.subject)} — ${C(e.sem)} — ${S(e.grade,e.section)} — ${g(e.date)}`,g(e.at),T(_e,Xt(e))]]),...a.map(({m:e,v:t})=>[t.at,[c.mm,`${x(e.subject)} — ${C(e.sem||1)} — ${P(e.studentId)}`,g(t.at),(O.mrev.get(e.id)||{}).approved?m(`معتمدة`,`Approved`):m(`تم الرفع`,`Uploaded`)]])].sort((e,t)=>e[0]<t[0]?1:-1).map(e=>e[1]);return A.rep={title:m(`تقرير المعلم: `,`Teacher report: `)+k.name+` — `+e,sum:[[m(`طلبات الدعم الفوري`,`Instant support requests`),n.length],[m(`اختبارات رفعتها`,`Exams uploaded`),r.length],[m(`اختبارات جدولتها`,`Exams scheduled`),i.length],[m(`مذكرات رفعتها`,`Notes uploaded`),a.length],[m(`شراكات منفذة`,`Partnerships carried out`),o.filter(e=>e.status===`done`).length],[m(`استعارات أدوات`,`Tool loans`),s.filter(e=>![`new`,`declined`].includes(e.status)).length],[m(`استعارات موثقة بالصور`,`Loans documented with photos`),s.filter(e=>e.docAt).length]],head:[m(`النوع`,`Type`),m(`التفاصيل`,`Details`),m(`التاريخ`,`Date`),m(`الحالة`,`Status`)],rows:l},`${G(`تقريري`,`My Report`,m(`ملخص ما قدمته على المنصة خلال العام الدراسي، جاهز للتنزيل والطباعة.`,`A summary of what you did on the platform this academic year, ready to download and print.`))}${dn()}${Lr()}${ri(A.rep)}`},Dn.s.splice(7,0,[`myrep`,`award`,`تقرير إنجازي`,`My Achievement Report`]);let Qr=`إعداد المنصة`,$r=[`إسلام المغبون`,`مروة أبو جاموس`],ei=e=>String(e||``).replace(/[أإآ]/g,`ا`).replace(/ة/g,`ه`).replace(/ى/g,`ي`).replace(/\s+/g,` `).trim();z.s.myrep=()=>{let e=[Qr,...$r],t=$r.find(e=>ei(e)===ei(k.name)),n=[...O.alog.values()],r=B(`q_who`,t||$r[0]),i=B(`q_from`),a=B(`q_to`),o=B(`q_cat`),s=n.filter(e=>ei(e.by)===ei(r)&&(!i||e.at.slice(0,10)>=i)&&(!a||e.at.slice(0,10)<=a)&&(!o||Pr[e.type]===o)).sort((e,t)=>e.at<t.at?1:-1),c=e=>s.filter(t=>Pr[t.type]===e).length;return A.rep={title:m(`تقرير إنجاز معلم التربية الخاصة: `,`Special education teacher achievement report: `)+(r===Qr?m(`إعداد المنصة`,`Platform setup`):r)+(i||a?` (${i?g(i):`…`} — ${a?g(a):`…`})`:``),sum:[[m(`إجمالي الإجراءات`,`Total actions`),s.length],...Object.keys(Nr).map(e=>[m(Nr[e][0],Nr[e][1]),c(e)]).filter(e=>e[1]||!o)],head:[m(`التاريخ والوقت`,`Date and time`),m(`المعلم`,`Teacher`),m(`المجال`,`Area`),m(`الإجراء`,`Action`)],rows:s.map(e=>[_(e.at),e.by,m(Nr[Pr[e.type]][0],Nr[Pr[e.type]][1]),Fr(e)])},`${G(`تقرير إنجازي`,`My Achievement Report`,m(`كل إجراء يُسجَّل باسم من قام به، فتقرير كل معلم مستقل عن الآخر. يبدأ التسجيل من تاريخ إضافة هذه الخاصية.`,`Every action is recorded under the name of the person who did it, so each teacher’s report is separate. Recording starts from the date this feature was added.`))}
  <div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">${V(m(`المعلم`,`Teacher`),`<select data-f="q_who" data-re="1">${e.map(e=>on(e,e===Qr?m(`إعداد المنصة`,`Platform setup`):e===t?e+m(` (أنا)`,` (me)`):e,r)).join(``)}</select>`)}${V(m(`من تاريخ`,`From`),`<input type="date" data-f="q_from" data-re="1" value="${h(i)}">`)}${V(m(`إلى تاريخ`,`To`),`<input type="date" data-f="q_to" data-re="1" value="${h(a)}">`)}${V(m(`المجال`,`Area`),sn(`q_cat`,Object.keys(Nr).map(e=>[e,m(Nr[e][0],Nr[e][1])]),{ph:m(`كل المجالات`,`All areas`),re:1}))}</div></div>
  ${Lr()}${ri(A.rep)}`};let ti=[[`r1`,`الاختبارات المستلمة`,`Received exams`],[`r2`,`الاختبارات غير المستلمة`,`Not received`],[`r3`,`الاختبارات قيد التعديل`,`Under revision`],[`r4`,`الجاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`],[`r5`,`ملخص متطلبات كل طالب`,`Requirements per student`]];function ni(e){let t=B(`q_year`,j()),n=e=>B(`q_`+e),r=n(`sem`)?[+n(`sem`)]:[1,2,3],i=N().filter(e=>(!n(`student`)||e.id===n(`student`))&&(!n(`grade`)||+e.grade==+n(`grade`))&&(!n(`section`)||+e.section==+n(`section`))),a=e=>Jt(e).map(e=>e.name).join(`، `)||`—`,o={t:m(`المعلم`,`Teacher`),st:m(`الطلاب المرتبطون`,`Linked students`),sj:m(`المادة`,`Subject`),cl:m(`الصف والشعبة`,`Class`),sm:m(`الفصل الدراسي`,`Semester`),s:m(`الحالة`,`Status`)};if(e===`r1`){let e=pr(),t=0;return e.forEach(e=>t+=Jt(e).length),{title:m(`تقرير الاختبارات المستلمة`,`Received exams report`),sum:[[m(`ملفات اختبارات مستلمة`,`Exam files received`),e.length],[m(`متطلبات طلاب استوفيت`,`Student requirements met`),t],[m(`معلمون سلّموا`,`Teachers who submitted`),new Set(e.map(e=>e.teacher)).size]],head:[o.t,m(`الطلاب الذين استوفيت متطلباتهم`,`Students whose requirement is met`),o.sj,o.cl,o.sm,m(`تاريخ الرفع`,`Uploaded`),o.s],rows:e.map(e=>[e.teacher,a(e),x(e.subject),Qe(e),C(e.sem),g(Ht(e).at),T(ge,L(e))])}}if(e===`r2`){let e=[],a=new Set;return r.forEach(r=>i.forEach(i=>qt(i,t,r).items.forEach(o=>{let s=Yt(i,o.subject,t,r);!o.exam&&(!n(`subject`)||o.subject===n(`subject`))&&(!n(`teacher`)||s===n(`teacher`))&&(a.add(i.id),e.push([i.name,S(i.grade,i.section),x(o.subject),s||m(`غير محدد`,`Not set`),C(r)]))}))),{title:m(`تقرير الاختبارات غير المستلمة`,`Not received exams report`),sum:[[m(`اختبارات مطلوبة لم تُستلم`,`Required exams not received`),e.length],[m(`طلاب لديهم اختبارات غير مستلمة`,`Students with exams outstanding`),a.size]],head:[m(`الطالب`,`Student`),o.cl,m(`المادة التي لم يُرفع اختبارها`,`Subject with no exam uploaded`),m(`المعلم المسؤول عن التسليم`,`Teacher responsible`),o.sm],rows:e}}if(e===`r3`){let e=pr(`revision`);return{title:m(`تقرير الاختبارات قيد التعديل`,`Exams under revision report`),sum:[[m(`اختبارات تحتاج إلى تعديل`,`Exams needing revision`),e.length],[m(`أُعيد رفعها`,`Re-uploaded`),e.filter(e=>L(e)===`resub`).length]],head:[o.t,o.st,o.sj,o.cl,m(`ملاحظات التعديل المطلوبة`,`Requested changes`),m(`تاريخ طلب التعديل`,`Revision requested`),m(`هل أعاد المعلم الرفع؟`,`Re-uploaded by teacher?`)],rows:e.map(e=>{let t=O.xrev.get(e.id)||{};return[e.teacher,a(e),x(e.subject),Qe(e),t.comment||`—`,g(t.revAt||t.at),L(e)===`resub`?m(`نعم`,`Yes`):m(`لا`,`No`)]})}}if(e===`r4`){let e=pr(`ready`);return{title:m(`تقرير الاختبارات الجاهزة للتسليم للشؤون الأكاديمية`,`Exams ready for Academic Affairs report`),sum:[[m(`اختبارات جاهزة`,`Exams ready`),e.length]],head:[o.t,o.st,o.sj,o.cl,o.sm,m(`تاريخ انتهاء المراجعة`,`Review completed`)],rows:e.map(e=>[e.teacher,a(e),x(e.subject),Qe(e),C(e.sem),g((O.xrev.get(e.id)||{}).readyAt)])}}let s=[],c=0,l=0,u=0;return r.forEach(e=>i.forEach(r=>{let i=qt(r,t,e);(i.required||n(`sem`)!==``)&&(c+=i.required,l+=i.ready,u+=i.uploaded,s.push([r.name,S(r.grade,r.section),C(e),i.subs.map(x).join(`، `)||`—`,i.required,i.uploaded,i.awaiting+i.received,i.review,i.revision,i.ready,i.remaining,i.pct+`%`]))})),{title:m(`ملخص متطلبات الاختبارات لكل طالب`,`Exam requirements summary per student`),sum:[[m(`إجمالي المطلوب`,`Total required`),c],[m(`المرفوع`,`Uploaded`),u],[m(`الجاهز للتسليم`,`Ready`),l],[m(`نسبة الإنجاز (الجاهز ÷ المطلوب)`,`Completion (ready ÷ required)`),(c?Math.round(l/c*100):0)+`%`]],head:[m(`الطالب`,`Student`),o.cl,o.sm,m(`المواد المطلوبة`,`Required subjects`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`المستلم`,`Received`),m(`قيد المراجعة`,`Under review`),m(`يحتاج تعديل`,`Needs revision`),m(`جاهز للتسليم`,`Ready`),m(`غير المستلم`,`Not received`),m(`نسبة الإنجاز`,`Completion`)],rows:s}}z.s.reports=()=>{let e=A.tab||`r1`,t=ni(e);return t.title+=qe(),A.rep=t,`${G(`تقارير متابعة الاختبارات | Exam Tracking Reports`,`Exam Tracking Reports | تقارير متابعة الاختبارات`,m(`المطلوب يُحسب من قائمة متطلبات الطلاب، والمستلم من الملفات المرفوعة فعليًا. الملف الواحد يُعد مرة واحدة ولو غطى عدة طلاب.`,`Required counts come from the student requirements list; received counts come from files actually uploaded. One file is counted once even when it covers several students.`))}
  <div class="tabs">${ti.map(([t,n,r])=>`<button class="tab ${e===t?`on`:``}" data-act="setv" data-k="tab" data-val="${t}">${h(m(n,r))}</button>`).join(``)}</div>
  ${fr([`year`,`sem`,`subject`,`teacher`,`student`,`grade`,`section`,...e===`r1`?[`status`]:[]])}
  <div class="row">${l?``:W(`repPrint`,m(`طباعة`,`Print`),{ic:`print`})}${W(`repXlsx`,m(`تصدير Excel`,`Export to Excel`),{ic:`dl`})}${W(`repPdf`,m(`تصدير PDF`,`Export to PDF`),{ic:`dl`})}</div>
  ${ri(t)}`};let ri=e=>`<div class="paper col" id="paper"><div class="row sp"><div><h2>${h(e.title)}</h2><p class="sm mut">${m(`مجمع زايد التعليمي – سهيلة | قسم التربية الخاصة`,`Zayed Education Complex – Suhaila | Special Education Department`)} — ${_(ae())}</p></div></div><div class="kv">${e.sum.map(([e,t])=>`<div><b>${h(t)}</b><span class="sm mut">${h(e)}</span></div>`).join(``)}</div>${U(e.head,e.rows.map(e=>e.map(h)),m(`لا توجد بيانات مطابقة لهذه التصفية.`,`No data matches these filters.`))}</div>`;async function ii(e,t){let n=[[t.title],...t.sum.map(([e,t])=>[e,t]),[],t.head,...t.rows];if(await re(`xlsx`)){let r=window.XLSX,i=r.utils.aoa_to_sheet(n),a=r.utils.book_new();i[`!cols`]=t.head.map(()=>({wch:24})),p===`ar`&&(a.Workbook={Views:[{RTL:!0}]}),r.utils.book_append_sheet(a,i,`Report`),await bt(e+`.xlsx`,new Blob([r.write(a,{type:`array`,bookType:`xlsx`})]))}else await bt(e+`.csv`,new Blob([`﻿`+n.map(e=>e.map(e=>`"`+String(e??``).replace(/"/g,`""`)+`"`).join(`,`)).join(`
`)]))}R.repXlsx=()=>ii(`daam-report`,A.rep),R.repPrint=()=>{try{window.print()}catch{q(`الطباعة غير متاحة في هذا العرض. استخدم تصدير PDF.`,`Printing is not available in this view. Use Export to PDF.`)}},R.repPdf=async()=>{let e=d(`#paper`);if(!e||!await re(`html2canvas`,`jspdf`))return q(`تصدير PDF غير متاح الآن. جرّب الطباعة أو تصدير Excel.`,`PDF export is not available right now. Try Print or Export to Excel.`);bn(m(`جارٍ تجهيز ملف PDF…`,`Preparing the PDF…`));try{let t=await window.html2canvas(e,{scale:2,backgroundColor:`#ffffff`}),n=new window.jspdf.jsPDF({orientation:`l`,unit:`pt`,format:`a4`}),r=n.internal.pageSize.getWidth()-40,i=n.internal.pageSize.getHeight()-40,a=r/t.width,o=Math.floor(i/a);for(let e=0;e<t.height;e+=o){let i=document.createElement(`canvas`);i.width=t.width,i.height=Math.min(o,t.height-e);let s=i.getContext(`2d`);s.fillStyle=`#fff`,s.fillRect(0,0,i.width,i.height),s.drawImage(t,0,-e),e&&n.addPage(),n.addImage(i.toDataURL(`image/jpeg`,.9),`JPEG`,20,20,r,i.height*a)}await bt(`daam-report.pdf`,n.output(`blob`))}catch{q(`تعذّر إنشاء ملف PDF.`,`The PDF could not be created.`)}};function ai(){let e=B(`q_year`,`all`),t=e=>B(`q_`+e),n=t(`type`),r=String(t(`text`)||``).trim().toLowerCase(),i=t(`status`),a=n=>(e===`all`||n.year===e)&&(!t(`sem`)||+n.sem==+t(`sem`))&&(!t(`subject`)||n.subject===t(`subject`))&&(!t(`teacher`)||n.teacher===t(`teacher`))&&(!t(`grade`)||+n.grade==+t(`grade`))&&(!t(`section`)||+n.section==+t(`section`));return{ex:n===`formative`?[]:[...O.exams.values()].filter(e=>a(e)&&(!i||(i===`revision`?[`revision`,`resub`].includes(L(e)):L(e)===i))&&(!t(`student`)||N().some(n=>n.id===t(`student`)&&+n.grade==+e.grade&&+n.section==+e.section&&Gt(n.id,e.year,e.sem).includes(e.subject)))&&(!r||(e.teacher+` `+e.versions.map(e=>e.file.name).join(` `)).toLowerCase().includes(r))),sc:n===`final`||i||t(`student`)?[]:[...O.schedules.values()].filter(e=>a(e)&&(!r||e.teacher.toLowerCase().includes(r)))}}z.s.archive=()=>{let e=B(`q_year`,`all`),t=e=>B(`q_`+e),{ex:n,sc:r}=ai(),i=[...n.map(e=>[e.at,[h(e.year),h(C(e.sem)),h(w(`final`)),h(x(e.subject)),h(Qe(e)),h(e.teacher),g(e.at),e.deleted?`<span class="bd c-gray">${m(`محذوف`,`Deleted`)}</span>`:E(ge,L(e)),`${e.versions.length} ${m(`نسخة`,`version(s)`)}`,`<div class="row">${W(`examHist`,m(`النسخ والسجل`,`Versions and history`),{cls:`s`,ic:`clock`,d:{id:e.id}})}${W(`archDel`,m(`حذف نهائي`,`Delete permanently`),{cls:`s d`,ic:`trash`,d:{kind:`exam`,id:e.id}})}</div>`]]),...r.map(e=>[e.at,[h(e.year),h(C(e.sem)),h(w(e.type)),h(x(e.subject)),h(S(e.grade,e.section)),h(e.teacher),g(e.date),E(_e,Xt(e)),`—`,W(`archDel`,m(`حذف نهائي`,`Delete permanently`),{cls:`s d`,ic:`trash`,d:{kind:`sched`,id:e.id}})]])].sort((e,t)=>e[0]<t[0]?1:-1).map(e=>e[1]),a=n.length+r.length?`<div class="card col" style="border-color:var(--red)"><h2>${m(`حذف نتائج الأرشيف المعروضة`,`Delete the archive results shown`)}</h2><p class="sm mut">${m(`يحذف نهائيًا كل ما يطابق التصفية الحالية: ${n.length} اختبار و${r.length} جدولة، مع كل النسخ والملفات وسجل المراجعة. لا تُرسل إشعارات للمعلمين. لا يمكن التراجع.`,`Permanently deletes everything matching the current filters: ${n.length} exam(s) and ${r.length} schedule(s), with every version, file and review history. Teachers are not notified. This cannot be undone.`)}</p><div class="fg">${Ir(`apw`)}<div class="f"><span>&nbsp;</span>${W(`archBulk`,m(`حذف النتائج المعروضة`,`Delete the results shown`),{cls:`d`,ic:`trash`})}</div></div></div>`:``;return`${G(`الأرشيف الإلكتروني`,`Electronic Archive`,m(`كل الاختبارات والجدولات والنسخ السابقة لجميع الأعوام. لا يُحذف شيء عند بدء عام جديد.`,`Every exam, schedule and earlier version across all years. Nothing is removed when a new year starts.`))}
  <div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${V(m(`العام الدراسي`,`Academic year`),`<select data-f="q_year" data-re="1">${on(`all`,m(`كل الأعوام`,`All years`),e)}${le.map(t=>on(t,t,e)).join(``)}</select>`)}${V(m(`نوع الاختبار`,`Exam type`),sn(`q_type`,[[`final`,m(`اختبارات نهاية الفصل`,`End-of-semester exams`)],[`formative`,m(`الاختبارات التكوينية (جدولة)`,`Formative assessments (schedules)`)]],{ph:m(`كل الأنواع`,`All types`),re:1}))}${V(m(`بحث باسم المعلم أو الملف`,`Search teacher or file name`),`<input type="search" data-f="q_text" data-re="1" value="${h(t(`text`))}">`)}</div></div>
  ${fr([`sem`,`subject`,`teacher`,`student`,`grade`,`section`,`status`])}
  ${t(`student`)?`<div class="row">${W(`reqLog`,m(`سجل متطلبات هذا الطالب في كل الفصول`,`This student’s requirement log across semesters`),{ic:`clock`,d:{sid:t(`student`)}})}</div>`:``}
  ${U([m(`العام`,`Year`),m(`الفصل`,`Semester`),m(`النوع`,`Type`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`المعلم`,`Teacher`),m(`التاريخ`,`Date`),m(`الحالة`,`Status`),m(`النسخ`,`Versions`),``],i,m(`لا توجد نتائج مطابقة.`,`No matching results.`))}
  ${a}`},R.archDel=e=>{let t=e.kind===`exam`?O.exams.get(e.id):O.schedules.get(e.id);if(!t)return;let n=e.kind===`exam`?m(`اختبار ${x(t.subject)} — ${C(t.sem)} — ${Qe(t)} (${t.teacher}) — ${t.year}`,`the ${x(t.subject)} exam — ${C(t.sem)} — ${Qe(t)} (${t.teacher}) — ${t.year}`):m(`جدولة ${w(t.type)} في ${x(t.subject)} — ${Qe(t)} (${t.teacher}) بتاريخ ${g(t.date)}`,`the ${w(t.type)} schedule in ${x(t.subject)} — ${Qe(t)} (${t.teacher}) on ${g(t.date)}`);Q(m(`حذف ${n} نهائيًا؟ `,`Permanently delete ${n}? `)+(e.kind===`exam`?m(`ستُحذف كل النسخ والملفات وسجل المراجعة. لا يمكن التراجع.`,`Every version, file and the review history will be removed. This cannot be undone.`):m(`ستُحذف الجدولة وحالتها. لا يمكن التراجع.`,`The schedule and its status will be removed. This cannot be undone.`)),async()=>{await I(`archDel`,{kind:e.kind,id:e.id}),K(`حُذف نهائيًا من الأرشيف.`,`Permanently deleted from the archive.`)},m(`حذف نهائي`,`Delete permanently`))},R.archBulk=()=>{let{ex:e,sc:t}=ai(),n=String(B(`apw`));if(!n)return q(`اكتب رمز الحماية لتأكيد الحذف.`,`Type the security code to confirm.`);Q(m(`سيُحذف نهائيًا ${e.length} اختبار و${t.length} جدولة مطابقة للتصفية الحالية، مع كل النسخ والملفات وسجل المراجعة. لن تُرسل إشعارات. لا يمكن التراجع.`,`${e.length} exam(s) and ${t.length} schedule(s) matching the current filters will be permanently deleted, with every version, file and review history. No notifications are sent. This cannot be undone.`),async()=>{let r=await I(`archBulk`,{examIds:e.map(e=>e.id),schedIds:t.map(e=>e.id),password:n});A.f.apw=``,K(`حُذف ${r.exams} اختبار و${r.schedules} جدولة.`,`Deleted ${r.exams} exam(s) and ${r.schedules} schedule(s).`)},m(`حذف نهائي`,`Delete permanently`))},z.s.acts=()=>{let e=j(),t=M(),n=A.tab||`def`,r=[...O.acts.values()].filter(n=>n.year===e&&+n.sem===t).sort((e,t)=>e.at<t.at?-1:1),i=[...O.psub.values()].filter(e=>r.some(t=>t.id===e.actId)).sort((e,t)=>e.at<t.at?1:-1),a;if(n===`def`){let e=A.atg||`all`;a=`<div class="card col"><h2>${A.edit?m(`تعديل النشاط`,`Edit activity`):m(`نشاط جديد`,`New activity`)} — ${h(C(t))}</h2><p class="sm mut">${m(`المطلوب نشاطان إلى ثلاثة في كل فصل. المحدد حاليًا: ${r.filter(e=>e.active!==!1).length}`,`Two to three activities are expected each semester. Currently set: ${r.filter(e=>e.active!==!1).length}`)}</p>
    <div class="fg">${V(m(`عنوان النشاط`,`Activity title`),cn(`at`),`w`)}${V(m(`وصف مختصر يوضح المطلوب من ولي الأمر`,`Short description of what the parent should do`),ln(`ad`),`w`)}${V(m(`تاريخ بدء النشاط`,`Start date`),cn(`as`,`date`))}${V(m(`آخر موعد للتنفيذ`,`Due date`),cn(`ae`,`date`))}</div>
    <div class="f"><span>${m(`الطلاب المستهدفون`,`Target students`)}</span><div class="row"><label class="chk ${e===`all`?`on`:``}"><input type="checkbox" data-tg="all"${e===`all`?` checked`:``}>${m(`جميع الطلاب`,`All students`)}</label>${e===`all`?``:N().map(t=>`<label class="chk ${e.includes(t.id)?`on`:``}"><input type="checkbox" data-tg="${t.id}"${e.includes(t.id)?` checked`:``}>${h(t.name)}</label>`).join(``)}</div></div>
    <div class="row">${W(`actSave`,A.edit?m(`حفظ التعديل`,`Save changes`):m(`إضافة النشاط وإشعار أولياء الأمور`,`Add activity and notify parents`),{cls:`p`})}${A.edit?W(`actCancel`,m(`إلغاء`,`Cancel`)):``}</div></div>
    ${U([m(`النشاط`,`Activity`),m(`البدء`,`Start`),m(`آخر موعد`,`Due`),m(`المستهدفون`,`Targets`),m(`الحالة`,`Status`),``],r.map(e=>[`<span class="b">${h(e.title)}</span><div class="sm mut">${h(e.desc)}</div>`,g(e.start),g(e.due),e.targets===`all`?m(`جميع الطلاب`,`All students`):(e.targets||[]).map(e=>h(P(e))).join(`، `),e.active===!1?`<span class="bd c-gray">${m(`موقوف`,`Stopped`)}</span>`:`<span class="bd c-green">${m(`فعّال`,`Active`)}</span>`,`<div class="row">${W(`actEdit`,m(`تعديل`,`Edit`),{cls:`s`,d:{id:e.id}})}${W(`actToggle`,e.active===!1?m(`تفعيل`,`Activate`):m(`إيقاف`,`Stop`),{cls:`s`,d:{id:e.id}})}${W(`actDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),m(`لم تُحدد أنشطة لهذا الفصل بعد.`,`No activities set for this semester yet.`))}`}else if(n===`subs`)a=i.length?`<div class="sgrid">${i.map(e=>{let t=O.acts.get(e.actId),n=$t(t,e.studentId),r=O.arev.get(e.id)||{};return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${h(t.title)}</h3>${E(en,n)}</div><p class="sm">${h(P(e.studentId))} — <span class="mut">${h(e.parent||``)} — ${_(e.at)}</span></p><div class="thumbs">${e.photos.map(e=>`<figure><img alt="" loading="lazy" ${e.kind===`asset`?`src="/_blob/${h(e.ref)}"`:`data-lazy="${jn(e)}"`} data-act="viewfile" data-k="${jn(e)}" style="cursor:pointer"></figure>`).join(``)}</div>${r.note&&n===`more`?`<p class="sm note">${h(r.note)}</p>`:``}<div class="row">${n===`approved`?``:W(`actRev`,m(`اعتماد المشاركة`,`Approve submission`),{cls:`s p`,ic:`check`,d:{id:e.id,st:`approved`}})}${W(`actMore`,m(`طلب استكمال`,`Ask to complete`),{cls:`s`,d:{id:e.id}})}${W(`subDel`,m(`حذف المشاركة`,`Delete submission`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div></div>`}).join(``)}</div>`:`<div class="empty">${m(`لم تصل مشاركات من أولياء الأمور في هذا الفصل بعد.`,`No parent submissions this semester yet.`)}</div>`;else{let n=r.filter(e=>e.active!==!1),o=N(),s=o.map(n=>{let r=tn(n.id,e,t);return[n.name,S(n.grade,n.section),r.total,r.sent,r.ok,r.pct+`%`]}),c=o.filter(n=>tn(n.id,e,t).sent>0).length,l=i.filter(e=>$t(O.acts.get(e.actId),e.studentId)===`approved`).length,u=0,ee=0;o.forEach(n=>{let r=tn(n.id,e,t);u+=r.total,ee+=r.sent}),A.rep={title:m(`متابعة أنشطة أولياء الأمور — `,`Parent activities follow-up — `)+C(t)+` `+e,sum:[[m(`أنشطة محددة`,`Activities set`),n.length],[m(`أولياء أمور أرسلوا`,`Parents who sent`),c],[m(`مشاركات معتمدة`,`Approved submissions`),l],[m(`مشاركات لم تُرسل`,`Not sent yet`),u-ee]],head:[m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`الأنشطة`,`Activities`),m(`أُرسلت`,`Sent`),m(`معتمدة`,`Approved`),m(`نسبة الإنجاز`,`Completion`)],rows:s},a=`${_n(A.rep.sum.map(([e,t],n)=>[t,e,[`pri`,`blue`,`green`,`red`][n],{act:`noop`}]))}<div class="row">${W(`repXlsx`,m(`تصدير Excel`,`Export to Excel`),{ic:`dl`})}${W(`actPdf`,A.pdfBusy?m(`جارٍ إنشاء الملف…`,`Creating the file…`):m(`تصدير PDF للتوثيق (بالصور)`,`Export PDF with photos`),{cls:`p`,ic:`print`,dis:A.pdfBusy})}<span class="xs mut">${m(`يشمل الفصول الثلاثة للعام ${e}`,`Covers all three semesters of ${e}`)}</span></div>${U([...A.rep.head,``],o.map((n,r)=>{let i=tn(n.id,e,t);return[...s[r].map(h),`<div class="row">${i.total&&i.ok===i.total?W(`cert`,m(`شهادة الشكر`,`Certificate`),{cls:`s p`,ic:`award`,d:{sid:n.id,sem:t}}):``}${i.total&&i.sent<i.total?W(`remind`,m(`تذكير ولي الأمر`,`Remind parent`),{cls:`s`,ic:`bell`,d:{sid:n.id}}):``}</div>`]}))}`}return`${G(`أنشطة أولياء الأمور`,`Parent Activities`)}${dn()}${gn()}<div class="row">${[[`def`,m(`تحديد الأنشطة`,`Set activities`)],[`subs`,m(`مراجعة المشاركات`,`Review submissions`)+(i.filter(e=>$t(O.acts.get(e.actId),e.studentId)===`sent`).length?` (${i.filter(e=>$t(O.acts.get(e.actId),e.studentId)===`sent`).length})`:``)],[`follow`,m(`لوحة المتابعة`,`Follow-up`)]].map(([e,t])=>`<button class="chk ${n===e?`on`:``}" data-act="setv" data-k="tab" data-val="${e}">${h(t)}</button>`).join(``)}</div>${a}`},R.noop=()=>{},R.actPdf=async()=>{A.pdfBusy=!0,$(),bn(m(`جارٍ تجهيز ملف PDF بالصور… قد يستغرق ذلك دقيقة.`,`Preparing the PDF with photos… this can take a minute.`),``,null,9e3);try{if(e.pdfInPage)await bt(`parent-activities-${j()}.pdf`,await e.pdfInPage({get:(e,t)=>O[e].get(String(t)),all:e=>[...O[e].values()],getBlob:yt,name:k.name},j(),p));else{let e=await rt(`actPdf`,{year:j(),lang:p});await bt(e.file.name,await yt(e.file))}K(`تم إنشاء ملف PDF.`,`The PDF was created.`)}catch(e){F(e)}A.pdfBusy=!1,$()},R.actDel=e=>{let t=O.acts.get(e.id);Q(m(`حذف نشاط «${t.title}» نهائيًا مع جميع مشاركات أولياء الأمور وصورهم فيه؟`,`Permanently delete “${t.title}” with all parent submissions and photos for it?`),async()=>{await I(`actDel`,{id:e.id}),A.edit===e.id&&(A.edit=null,A.f={}),K(`حُذف النشاط.`,`Activity deleted.`)},m(`حذف`,`Delete`))},R.subDel=e=>{let t=O.psub.get(e.id);Q(m(`حذف مشاركة ولي أمر الطالب ${P(t.studentId)} وصورها نهائيًا؟`,`Permanently delete the submission and photos from the parent of ${P(t.studentId)}?`),async()=>{await I(`subDel`,{id:e.id}),K(`حُذفت المشاركة.`,`Submission deleted.`)},m(`حذف`,`Delete`))},R.actEdit=e=>{let t=O.acts.get(e.id);A.edit=e.id,A.tab=`def`,A.f={at:t.title,ad:t.desc,as:t.start,ae:t.due},A.atg=t.targets===`all`?`all`:[...t.targets],$(),window.scrollTo(0,0)},R.actCancel=()=>{A.edit=null,A.f={},A.atg=`all`,$()},R.actToggle=e=>I(`actToggle`,{id:e.id}).then($).catch(F),R.actSave=async()=>{let e=A.f,t=String(e.at||``).trim(),n=A.atg||`all`;if(t.length<3||!e.ae)return q(`اكتب عنوان النشاط وحدد آخر موعد للتنفيذ.`,`Type the activity title and set the due date.`);if(n!==`all`&&!n.length)return q(`اختر طالبًا واحدًا على الأقل.`,`Choose at least one student.`);try{await I(`actSave`,{...A.edit?{id:A.edit}:{},title:t,desc:String(e.ad||``).trim(),start:e.as||``,due:e.ae,targets:n,year:j(),sem:M()}),A.edit=null,A.f={},A.atg=`all`,K(`تم حفظ النشاط.`,`Activity saved.`),$()}catch(e){F(e)}};async function oi(e,t,n){await I(`actReview`,{id:e,st:t,note:n||``}),$()}R.actRev=e=>oi(e.id,e.st).then(()=>K(`تم اعتماد المشاركة.`,`Submission approved.`)).catch(F),R.actMore=e=>{A.amid=e.id,A.f.amnote=``,J(()=>`${Z(m(`طلب استكمال النشاط`,`Ask to complete the activity`))}${V(m(`وضّح الملاحظات لولي الأمر`,`Explain what is needed`),ln(`amnote`))}<div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`actMoreSend`,m(`إرسال`,`Send`),{cls:`p`})}</div>`)},R.actMoreSend=()=>{let e=String(A.f.amnote||``).trim();if(e.length<3)return q(`اكتب الملاحظات.`,`Write the comments.`);oi(A.amid,`more`,e).then(Y).catch(F)},R.remind=e=>I(`remind`,{sid:e.sid}).then(()=>K(`أُرسل التذكير لولي الأمر.`,`Reminder sent to the parent.`)).catch(F);let si=e=>[...O.pans.values()].filter(t=>t.surveyId===e.id&&Le(t.studentId));z.s.surveys=()=>{let e=j(),t=M(),n=nn(e,t),r=e+`_`+t;(A.svKey!==r||n&&!A.sv||!n&&A.sv)&&(A.svKey=r,A.sv=n?JSON.parse(JSON.stringify(n)):null);let i=`${G(`استبيان رضا ولي الأمر عن الخدمات المقدمة`,`Parent Satisfaction Survey`)}${dn()}${gn()}`;if(!n)return`${i}<div class="empty">${m(`لم يُعد استبيان لهذا الفصل بعد.`,`No survey has been prepared for this semester yet.`)}<div style="margin-top:10px">${W(`svNew`,m(`إعداد استبيان هذا الفصل`,`Prepare this semester’s survey`),{cls:`p`,ic:`plus`})}</div></div>`;let a=A.sv,o=si(n),s=N().filter(e=>e.active!==!1&&rn(n,e.id)),c=s.filter(n=>an(n.id,e,t)===`done`),l=[];o.forEach(e=>e.answers.forEach(e=>l.push(e.v)));let u=l.length?l.reduce((e,t)=>e+t,0)/l.length:0,ee={};o.forEach(e=>e.answers.forEach(e=>{let t=e.q.ar;(ee[t]=ee[t]||{q:e.q,c:[0,0,0,0,0]}).c[5-e.v]++}));let te=[`green`,`blue`,`gray`,`orange`,`red`];return A.rep={title:m(`نتائج استبيان رضا أولياء الأمور — `,`Parent satisfaction survey results — `)+C(t)+` `+e,sum:[[m(`أولياء أمور مستهدفون`,`Parents targeted`),s.length],[m(`استبيانات مكتملة`,`Completed`),c.length],[m(`لم تُستكمل`,`Not completed`),s.length-c.length],[m(`نسبة المشاركة`,`Participation`),(s.length?Math.round(c.length/s.length*100):0)+`%`],[m(`متوسط الرضا من 5`,`Average satisfaction out of 5`),u.toFixed(2)]],head:[m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`ولي الأمر`,`Parent`),m(`التاريخ`,`Date`),...n.questions.map(e=>m(e.ar,e.en||e.ar)),m(`الملاحظات والمقترحات`,`Comments and suggestions`)],rows:o.map(e=>{let t=Le(e.studentId);return[t.name,S(t.grade,t.section),e.parent||``,g(e.at),...n.questions.map(t=>{let n=e.answers.find(e=>e.q.ar===t.ar);return n?m(be[5-n.v][0],be[5-n.v][1]):``}),e.comment||``]})},`${i}
  <div class="card col"><h2>${m(`إعداد الاستبيان`,`Survey setup`)}</h2><div class="row"><label class="chk ${a.open?`on`:``}"><input type="checkbox" data-svo="1"${a.open?` checked`:``}>${m(`متاح لأولياء الأمور`,`Open to parents`)}</label><label class="row sm">${m(`تاريخ الإتاحة`,`Opens on`)}<input type="date" data-svd="1" value="${h(a.openDate||``)}" style="width:auto"></label></div>
  ${(()=>{let e=a.targets||`all`;return`<div class="f"><span>${m(`أولياء الأمور المستهدفون (حسب الطالب)`,`Parents who get the survey (by student)`)}</span><div class="row"><label class="chk ${e===`all`?`on`:``}"><input type="checkbox" data-svtg="all"${e===`all`?` checked`:``}>${m(`جميع أولياء الأمور`,`All parents`)}</label>${e===`all`?``:N().filter(e=>e.active!==!1).map(t=>`<label class="chk ${e.includes(t.id)?`on`:``}"><input type="checkbox" data-svtg="${t.id}"${e.includes(t.id)?` checked`:``}>${h(t.name)}</label>`).join(``)}</div></div>`})()}
  <div class="col" style="gap:8px">${a.questions.map((e,t)=>`<div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span class="b" style="padding-top:9px">${t+1}</span><div class="grow col" style="gap:5px"><input type="text" data-sq="${t}" data-l="ar" value="${h(e.ar)}" placeholder="${m(`نص السؤال بالعربية`,`Question in Arabic`)}"><input type="text" class="ltr" data-sq="${t}" data-l="en" value="${h(e.en||``)}" placeholder="${m(`نص السؤال بالإنجليزية (اختياري)`,`Question in English (optional)`)}"></div>${W(`svQdel`,``,{cls:`s d`,ic:`trash`,d:{i:t}})}</div>`).join(``)}</div>
  <div class="row">${W(`svQadd`,m(`إضافة سؤال`,`Add question`),{ic:`plus`})}${W(`svSave`,m(`حفظ الاستبيان`,`Save survey`),{cls:`p`})}</div><p class="xs mut">${m(`تعديل الأسئلة لا يغيّر الإجابات المحفوظة سابقًا؛ كل إجابة تُحفظ مع نص سؤالها.`,`Editing questions does not change answers already saved; each answer is stored with its question text.`)}</p></div>
  <h2>${m(`متابعة الاستبيان`,`Survey follow-up`)}</h2>${_n(A.rep.sum.map(([e,t],n)=>[t,e,[`pri`,`green`,`red`,`blue`,`gold`][n],{act:`noop`}]))}
  <div class="row">${W(`repXlsx`,m(`تصدير النتائج إلى Excel`,`Export results to Excel`),{ic:`dl`})}</div>
  <div class="card col"><h2>${m(`تحليل نتائج كل سؤال`,`Results per question`)}</h2>${Object.values(ee).length?Object.values(ee).map(e=>{let t=e.c.reduce((e,t)=>e+t,0),n=e.c.reduce((e,t,n)=>e+t*(5-n),0)/t;return`<div><div class="row sp sm"><span class="b">${h(m(e.q.ar,e.q.en||e.q.ar))}</span><span>${n.toFixed(2)} / 5</span></div><div class="dist">${e.c.map((e,n)=>`<i class="c-${te[n]}" style="width:${e/t*100}%;background:var(--${te[n]})" title="${h(m(be[n][0],be[n][1]))}: ${e}"></i>`).join(``)}</div><div class="xs mut">${e.c.map((e,t)=>`${h(m(be[t][0],be[t][1]))}: ${e}`).join(` | `)}</div></div>`}).join(``):`<p class="mut">${m(`لا توجد إجابات بعد.`,`No answers yet.`)}</p>`}</div>
  <div class="card col"><h2>${m(`ملاحظات ومقترحات أولياء الأمور`,`Parent comments and suggestions`)}</h2>${o.filter(e=>e.comment).map(e=>`<p class="sm"><span class="b">${h(P(e.studentId))}:</span> ${h(e.comment)}</p>`).join(``)||`<p class="mut">${m(`لا توجد ملاحظات مكتوبة.`,`No written comments.`)}</p>`}</div>
  ${U([m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`حالة الاستبيان`,`Survey status`),``],s.map(n=>{let r=an(n.id,e,t);return[h(n.name),h(S(n.grade,n.section)),r===`done`?`<span class="bd c-green">${m(`تم الاستكمال`,`Completed`)}</span>`:`<span class="bd c-gray">${m(`لم يُستكمل`,`Not completed`)}</span>`,r===`done`?W(`svReopen`,m(`إعادة فتح الاستبيان له`,`Reopen for this parent`),{cls:`s`,d:{sid:n.id}}):W(`remind`,m(`تذكير ولي الأمر`,`Remind parent`),{cls:`s`,ic:`bell`,d:{sid:n.id}})]}))}`},R.svNew=async()=>{try{await I(`svNew`,{year:j(),sem:M(),questions:xe.map(([e,t])=>({ar:e,en:t}))}),A.sv=null,$()}catch(e){F(e)}},R.svQadd=()=>{A.sv.questions.push({ar:``,en:``}),$()},R.svQdel=e=>{A.sv.questions.splice(+e.i,1),$()},R.svSave=async()=>{let e=A.sv,t=e.questions.map(e=>({ar:String(e.ar||``).trim(),en:String(e.en||``).trim()})).filter(e=>e.ar);if(!t.length)return q(`أضف سؤالًا واحدًا على الأقل.`,`Add at least one question.`);let n=e.targets||`all`;if(n!==`all`&&!n.length)return q(`اختر ولي أمر طالب واحد على الأقل.`,`Choose at least one student’s parent.`);try{await I(`svSave`,{id:e.id,open:!!e.open,openDate:e.openDate||``,questions:t,targets:n}),A.sv=null,K(`تم حفظ الاستبيان.`,`Survey saved.`),$()}catch(e){F(e)}},R.svReopen=e=>{I(`svReopen`,{surveyId:nn(j(),M()).id,sid:e.sid}).then(()=>{K(`أُعيد فتح الاستبيان لولي الأمر.`,`Survey reopened for this parent.`),$()}).catch(F)},Dn.t.push([`partner`,`users`,`شراكة`,`Partnership`]),Dn.t.sort((e,t)=>Zr.indexOf(e[0])-Zr.indexOf(t[0])),Dn.s.splice(Dn.s.findIndex(e=>e[0]===`support`)+1,0,[`partner`,`users`,`الشراكات`,`Partnerships`]),Dn.p.splice(Dn.p.findIndex(e=>e[0]===`memos`)+1,0,[`partner`,`users`,`مشاركات ابني`,`My Child’s Participation`]);let ci=e=>`<div class="thumbs">${(e.photos||[]).map(e=>`<figure><img alt="" loading="lazy" data-lazy="${jn(e)}" data-act="viewfile" data-k="${jn(e)}" style="cursor:pointer"></figure>`).join(``)}</div>`,li=(e,t)=>`<div class="card col" style="gap:8px"><div class="row sp"><h3>${h(Mt(e.type,e.title))}</h3>${E(At,e.status)}</div>
  <p class="sm">${E(kt,e.type)} <span class="b">${h(P(e.studentId))}</span> — ${g(e.date)}${k.role===`t`?``:` — `+h(e.teacher)}</p>
  ${e.details?`<p class="sm">${h(e.details)}</p>`:``}${e.decisionNote?`<p class="sm note">${m(`ملاحظة التربية الخاصة: `,`Special education note: `)}${h(e.decisionNote)}</p>`:``}
  ${e.status===`done`?`${ci(e)}${e.doneNote?`<p class="sm">${h(e.doneNote)}</p>`:``}`:``}${t?`<div class="row">${t}</div>`:``}</div>`;z.t.partner=()=>{let e=[...O.partners.values()].sort((e,t)=>e.date<t.date?1:-1),t=A.f,n=N().filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(e=>[e.id,e.name+` — `+S(e.grade,e.section)]);return`${G(`شراكة`,`Partnership`,m(`اطلب مشاركة طالب من طلاب التربية الخاصة في نشاط مدرسي. يعتمدها معلم التربية الخاصة، وبعد التنفيذ ترفع 3 صور فيصل الخبر لولي الأمر.`,`Ask for a special education student to take part in a school activity. The special education teacher approves it; after it is done you upload 3 photos and the parent is told.`))}
  <div class="card col"><h2>${m(`طلب شراكة جديد`,`New partnership request`)}</h2><p class="sm mut">${m(`اختر نوع الشراكة:`,`Choose the partnership type:`)}</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${Object.keys(kt).map(e=>{let n=kt[e][2],r=t.ptype===e;return`<button data-act="ptPick" data-val="${e}" aria-pressed="${r}" style="cursor:pointer;font:inherit;border-radius:14px;padding:16px 10px;min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:var(--${n}-b);color:var(--${n});border:${r?`3px solid var(--`+n+`)`:`3px solid transparent`};${r?`box-shadow:0 0 0 3px var(--card) inset`:``}"><span style="transform:scale(1.5)">${D(jt[e])}</span><span style="font-weight:700;text-align:center;line-height:1.3">${h(T(kt,e))}</span>${r?`<span class="xs">✓ ${m(`تم الاختيار`,`Selected`)}</span>`:``}</button>`}).join(``)}</div>
  ${t.ptype?`<div class="fg" style="margin-top:12px">
  ${V(m(`ابحث عن الطالب`,`Search for the student`),`<input type="search" data-f="pq" data-re="1" value="${h(B(`pq`))}" placeholder="${m(`اكتب جزءًا من الاسم`,`Type part of the name`)}">`)}${V(m(`الطالب`,`Student`),sn(`psid`,n.filter(([,e])=>!B(`pq`)||e.includes(String(B(`pq`)).trim()))))}
  ${V(t.ptype===`other`?m(`عنوان الشراكة`,`Partnership title`):m(`عنوان مختصر (اختياري)`,`Short title (optional)`),cn(`ptitle`))}${V(m(`التاريخ المقترح`,`Planned date`),cn(`pdate`,`date`))}
  ${V(m(`تفاصيل (اختياري)`,`Details (optional)`),ln(`pdet`),`w`)}</div>
  <div class="row">${W(`partNew`,m(`إرسال الطلب لمعلم التربية الخاصة`,`Send to the special education teacher`),{cls:`p`,ic:`check`})}</div>`:``}</div>
  <h2>${m(`طلباتي`,`My requests`)}</h2>
  ${e.length?`<div class="sgrid">${e.map(e=>li(e,[e.status===`approved`?W(`partDoneOpen`,m(`رفع صور التنفيذ (3 صور)`,`Upload photos (3)`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``,e.status===`done`?``:W(`partCancel`,m(`سحب الطلب`,`Withdraw`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))).join(``)}</div>`:`<div class="empty">${m(`لم ترسل أي طلب شراكة بعد.`,`You have not sent any partnership request yet.`)}</div>`}`},R.ptPick=e=>{A.f.ptype=e.val,$()},R.partNew=async()=>{let e=A.f,t=String(e.ptitle||``).trim();if(!e.psid||!e.ptype||!e.pdate)return q(`اختر الطالب ونوع الشراكة والتاريخ.`,`Choose the student, the partnership type and the date.`);if(e.ptype===`other`&&t.length<3)return q(`اكتب عنوان الشراكة.`,`Type the partnership title.`);try{await I(`partNew`,{sid:+e.psid,type:e.ptype,title:t,date:e.pdate,details:String(e.pdet||``).trim()}),A.f={},K(`أُرسل الطلب إلى معلم التربية الخاصة. الحالة: بانتظار الموافقة.`,`Request sent to the special education teacher. Status: awaiting approval.`),$()}catch(e){F(e)}},R.partCancel=e=>Q(m(`سحب طلب الشراكة؟`,`Withdraw this partnership request?`),async()=>{await I(`partCancel`,{id:e.id}),K(`سُحب الطلب.`,`Request withdrawn.`)},m(`سحب`,`Withdraw`)),R.partDoneOpen=e=>{A.ptid=e.id,A.pph=[null,null,null],A.f.pnote=``,J(()=>{let e=O.partners.get(A.ptid),t=A.pph.filter(Boolean).length;return`${Z(m(`رفع صور التنفيذ — `,`Upload photos — `)+Mt(e.type,e.title)+` — `+P(e.studentId))}
  <div class="row sp sm"><span>${m(`مطلوب 3 صور لما نفّذته مع الطالب`,`3 photos of what you did with the student are required`)}</span><span class="b">${t} / 3</span></div>
  <div class="slots">${A.pph.map((e,t)=>e?`<figure class="slot on"><img alt="" src="${e.url}"><button data-act="pphDel" data-i="${t}" aria-label="${m(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-pph="${t}" hidden><b>+</b><span>${m(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></label>`).join(``)}</div>
  ${V(m(`ملاحظة عن مشاركة الطالب (اختياري) — تصل لولي الأمر`,`Note about the student’s participation (optional) — the parent sees it`),ln(`pnote`))}
  <div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`partDoneSend`,A.sending?m(`جارٍ الإرسال…`,`Sending…`):m(`إرسال وإبلاغ ولي الأمر`,`Send and tell the parent`),{cls:`p`,ic:`up`,dis:t<3||A.sending})}</div>`})},R.pphDel=e=>{A.pph[+e.i]=null,X()},R.partDoneSend=async()=>{if(A.pph.some(e=>!e))return F({code:`photos_required3`});A.sending=!0,X();try{let e=[];for(let t of A.pph)e.push(await vt(t.file,[`jpg`,`jpeg`,`png`,`webp`],`partner`));await I(`partDone`,{id:A.ptid,fileIds:e,note:String(A.f.pnote||``).trim()}),A.sending=!1,Y(),K(`تم رفع الصور، وأُبلغ معلم التربية الخاصة وولي الأمر.`,`Photos uploaded; the special education teacher and the parent were told.`),$()}catch(e){A.sending=!1,X(),F(e)}},z.s.partner=()=>{let e=A.st||`new`,t=[...O.partners.values()],n=t.filter(t=>e===`all`||t.status===e).sort((t,n)=>t.date<n.date?e===`new`?-1:1:e===`new`?1:-1),r=[[`new`,T(At,`new`)],[`approved`,T(At,`approved`)],[`done`,T(At,`done`)],[`declined`,T(At,`declined`)],[`all`,m(`الكل`,`All`)]];return`${G(`الشراكات`,`Partnerships`,m(`طلبات معلمي التعليم العام لمشاركة طلاب التربية الخاصة في الأنشطة المدرسية. اعتمد الطلب أو اعتذر عنه مع ذكر السبب.`,`Requests from general education teachers to include special education students in school activities. Approve or decline with a reason.`))}
  <div class="row">${r.map(([n,r])=>`<button class="chk ${e===n?`on`:``}" data-act="setv" data-k="st" data-val="${n}">${h(r)} (${n===`all`?t.length:t.filter(e=>e.status===n).length})</button>`).join(``)}</div>
  ${n.length?`<div class="sgrid">${n.map(e=>li(e,[e.status===`new`||e.status===`declined`?W(`partApprove`,m(`اعتماد`,`Approve`),{cls:`s p`,ic:`check`,d:{id:e.id}}):``,e.status===`new`||e.status===`approved`?W(`partDecline`,m(`اعتذار`,`Decline`),{cls:`s`,d:{id:e.id}}):``,W(`partDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))).join(``)}</div>`:`<div class="empty">${m(`لا توجد شراكات في هذه القائمة.`,`No partnerships in this list.`)}</div>`}`},R.partApprove=e=>I(`partSet`,{id:e.id,st:`approved`,note:``}).then(()=>{K(`اعتُمدت الشراكة وأُبلغ المعلم.`,`Partnership approved; the teacher was told.`),$()}).catch(F),R.partDecline=e=>{A.ptid=e.id,A.f.pdn=``,J(()=>`${Z(m(`الاعتذار عن الشراكة`,`Decline the partnership`))}${V(m(`سبب الاعتذار (يصل للمعلم)`,`Reason (sent to the teacher)`),ln(`pdn`))}<div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`partDeclineSend`,m(`إرسال`,`Send`),{cls:`p`})}</div>`)},R.partDeclineSend=()=>{let e=String(A.f.pdn||``).trim();if(e.length<3)return q(`اكتب سبب الاعتذار.`,`Write the reason.`);I(`partSet`,{id:A.ptid,st:`declined`,note:e}).then(()=>{Y(),K(`أُرسل الاعتذار للمعلم.`,`The teacher was told.`),$()}).catch(F)},R.partDel=e=>Q(m(`حذف هذه الشراكة وصورها نهائيًا؟`,`Delete this partnership and its photos for good?`),async()=>{await I(`partDel`,{id:e.id}),K(`حُذفت الشراكة.`,`Partnership deleted.`)},m(`حذف`,`Delete`)),z.p.partner=()=>{let e=wi();if(!e)return Ei();let t=[...O.partners.values()].filter(t=>t.studentId===e.id).sort((e,t)=>e.date<t.date?1:-1),n=[...O.loans.values()].filter(t=>t.studentId===e.id).sort((e,t)=>e.from<t.from?1:-1);return`${G(`مشاركات ابني`,`My Child’s Participation`,e.name)}${Ti()}${t.length?`<div class="sgrid">${t.map(e=>li(e)).join(``)}</div>`:`<div class="empty">${m(`ستظهر هنا مشاركات ابنك في الأنشطة المدرسية مع صورها.`,`Your child’s participation in school activities will appear here with photos.`)}</div>`}
  ${n.length?`<h2>${m(`أدوات تعليمية استخدمها ابنك`,`Learning tools your child used`)}</h2><div class="sgrid">${n.map(e=>bi(e)).join(``)}</div>`:``}`},Se.lib=`M4 3v18M20 3v18M4 9h16M4 15h16M4 21h16`;let ui={c1s1:new URL(new URL(`c1s1-VPFoy_Hz.jpg`,import.meta.url).href,``+import.meta.url).href,c1s2:new URL(new URL(`c1s2-zcEC05GS.jpg`,import.meta.url).href,``+import.meta.url).href,c1s3:new URL(new URL(`c1s3-DzDtQSoH.jpg`,import.meta.url).href,``+import.meta.url).href,c1s4:new URL(new URL(`c1s4-Bkt6pJ1T.jpg`,import.meta.url).href,``+import.meta.url).href,c1s5:new URL(new URL(`c1s5-NmSINXrg.jpg`,import.meta.url).href,``+import.meta.url).href,c2s1:new URL(new URL(`c2s1-_AI2yRFm.jpg`,import.meta.url).href,``+import.meta.url).href,c2s2:new URL(new URL(`c2s2-DGD17DvI.jpg`,import.meta.url).href,``+import.meta.url).href,c2s3:new URL(new URL(`c2s3-qmeC3caG.jpg`,import.meta.url).href,``+import.meta.url).href,c2s4:new URL(new URL(`c2s4-BiYpnpbH.jpg`,import.meta.url).href,``+import.meta.url).href,c2s5:new URL(new URL(`c2s5-C5sIU0c9.jpg`,import.meta.url).href,``+import.meta.url).href,c3s1:new URL(new URL(`c3s1-ZfwIAtyz.jpg`,import.meta.url).href,``+import.meta.url).href,c3s2:new URL(new URL(`c3s2-DrrCsRZL.jpg`,import.meta.url).href,``+import.meta.url).href,c3s3:new URL(new URL(`c3s3-BK-gbmxk.jpg`,import.meta.url).href,``+import.meta.url).href,c3s4:new URL(new URL(`c3s4-B3fNx-HE.jpg`,import.meta.url).href,``+import.meta.url).href,c3s5:new URL(new URL(`c3s5-wO2LKJlB.jpg`,import.meta.url).href,``+import.meta.url).href},di={new:[`بانتظار موافقة التربية الخاصة`,`Awaiting special education approval`,`amber`],approved:[`معتمد — جاهز للاستلام`,`Approved — ready to collect`,`blue`],declined:[`معتذر عنه`,`Declined`,`red`],out:[`مستعار`,`On loan`,`violet`],late:[`متأخر عن موعد الإرجاع`,`Overdue`,`red`],returned:[`تم الإرجاع`,`Returned`,`green`]},fi=()=>c(),pi=(e,t)=>new Date(Date.parse(e+`T00:00:00Z`)+t*864e5).toISOString().slice(0,10),mi=(e,t)=>O.libhide.has(`c`+e)||t!=null&&O.libhide.has(`c${e}s${t}`),hi=()=>[1,2,3].filter(e=>!mi(e)),gi=e=>e.status===`out`&&e.to<fi()?`late`:e.status,_i=(e,t)=>m(`الدولاب ${e} — الرف ${t}`,`Cabinet ${e} — Shelf ${t}`),vi=e=>{let t=/^c(\d)s(\d)$/.exec(e||``);return t?_i(t[1],t[2]):e};function yi(e){let t=O.shelves.get(e),n=`width:100%;border-radius:10px;cursor:zoom-in;display:block;background:var(--line)`;return t&&t.file?`<img alt="${h(vi(e))}" loading="lazy" data-lazy="${jn(t.file)}" data-act="viewfile" data-k="${jn(t.file)}" style="${n};min-height:120px">`:`<img alt="${h(vi(e))}" loading="lazy" src="${ui[e]}" data-act="shelfZoom" data-k="${e}" style="${n}">`}R.shelfZoom=e=>J(()=>`${Z(vi(e.k))}<img alt="" src="${ui[e.k]}" style="width:100%;border-radius:10px">`,!0);let bi=(e,t)=>{let n=k.role===`p`?``:gi(e),r=[`out`,`returned`].includes(e.status)||k.role===`p`;return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${m(`استعارة`,`Loan`)}: ${g(e.from)} — ${g(e.to)}</h3>${n?E(di,n):``}</div>
  <p class="sm">${k.role===`t`?``:`<span class="b">${h(e.teacher)}</span> — `}${e.studentId?m(`الطالب: `,`Student: `)+`<span class="b">${h(P(e.studentId))}</span>`:m(`دون ربط بطالب`,`No student linked`)}</p>
  <ul class="sm" style="margin:0;padding-inline-start:20px">${e.items.map(e=>`<li><span class="b">${h(e.name)}</span> — ${h(_i(e.c,e.s))}</li>`).join(``)}</ul>
  ${e.purpose&&k.role!==`p`?`<p class="sm">${m(`الغرض: `,`Purpose: `)}${h(e.purpose)}</p>`:``}
  ${k.role===`p`?``:`<p class="xs mut">${D(`check`)} ${m(`تعهّد المعلم بإرجاع الأدوات سليمة في الموعد المحدد.`,`The teacher promised to return the tools in good condition on time.`)}</p>`}
  ${e.decisionNote?`<p class="sm note">${m(`ملاحظة التربية الخاصة: `,`Special education note: `)}${h(e.decisionNote)}</p>`:``}
  ${e.status===`returned`?`<p class="sm ${e.returnOk===!1?`note`:``}">${e.returnOk===!1?m(`أُرجعت مع ملاحظة: `,`Returned with a note: `)+h(e.returnNote):m(`أُرجعت الأدوات سليمة`,`The tools came back in good condition`)} — ${g(e.returnedAt)}</p>`:``}
  ${e.docAt?`${ci(e)}${e.docNote?`<p class="sm">${h(e.docNote)}</p>`:``}`:r?`<p class="xs mut">${m(`لم يُوثَّق استخدام الأدوات بالصور بعد.`,`The use of the tools has not been documented with photos yet.`)}</p>`:``}
  ${t?`<div class="row">${t}</div>`:``}</div>`};Dn.t.push([`lib`,`lib`,`مكتبة أدوات التربية الخاصة`,`Special Education Tool Library`]),Dn.t.sort((e,t)=>Zr.indexOf(e[0])-Zr.indexOf(t[0])),z.t.lib=()=>{let e=hi(),t=e.includes(+A.cab)?+A.cab:e[0],n=A.f,r=A.cart||=[],i=fi(),a=B(`lfrom`)||``,o=[...O.loans.values()].sort((e,t)=>e.at<t.at?1:-1),s=[...O.lbusy.values(),...o.filter(e=>[`approved`,`out`].includes(e.status))].flatMap(e=>e.items.map(t=>({...t,from:e.from,to:e.to}))).sort((e,t)=>e.c-t.c||e.s-t.s),c=N().filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(e=>[e.id,e.name+` — `+S(e.grade,e.section)]);return`${G(`مكتبة أدوات التربية الخاصة`,`Special Education Tool Library`,m(`استعرض الأدوات التعليمية واطلب استعارتها بسهولة.`,`Browse the learning tools and ask to borrow them easily.`))}
  <div class="note sm">${m(`اختر الدولاب، واضغط على صورة الرف لتكبيرها، ثم اكتب اسم الأداة كما يظهر في الصورة واضغط «أضف للطلب». يمكنك جمع أدوات من أكثر من رف في طلب واحد. أقصى مدة للاستعارة 3 أيام، وبعد استخدام الأداة ترفع من صورة إلى 3 صور توثّق استخدامها.`,`Choose a cabinet and tap a shelf photo to enlarge it, then type the tool name as shown and press “Add to request”. One request can hold tools from several shelves. A loan lasts at most 3 days; after using the tools you upload 1 to 3 photos of them in use.`)}</div>
  ${r.length?`<div class="card col" style="border:2px solid var(--pri);gap:10px"><h2>${m(`طلب الاستعارة`,`Loan request`)} <span class="bd c-blue">${r.length}</span></h2>
  <div class="col" style="gap:6px">${r.map((e,t)=>`<div class="row sp" style="border:1px solid var(--line);border-radius:10px;padding:6px 10px"><span><span class="b">${h(e.name)}</span> — <span class="sm mut">${h(_i(e.c,e.s))}</span></span>${W(`cartDel`,m(`حذف`,`Remove`),{cls:`s d`,ic:`trash`,d:{i:t}})}</div>`).join(``)}</div>
  <div class="fg">${V(m(`تاريخ الاستلام`,`Collection date`),`<input type="date" data-f="lfrom" data-re="1" min="${i}" value="${h(a)}">`)}${V(m(`تاريخ الإرجاع (حتى 3 أيام)`,`Return date (up to 3 days)`),`<input type="date" data-f="lto" min="${h(a||i)}" max="${a?pi(a,3):``}" value="${h(B(`lto`))}">`)}
  ${V(m(`الطالب (اختياري)`,`Student (optional)`),sn(`lsid`,c,{ph:m(`دون ربط بطالب`,`No student`)}))}${V(m(`الغرض من الاستعارة (اختياري)`,`Purpose (optional)`),cn(`lpur`))}</div>
  <p class="xs mut">${m(`عند ربط الطلب بطالب تصل صور توثيق الاستخدام لولي أمره في «مشاركات ابني». احرص أن تُظهر الصور هذا الطالب فقط.`,`When a student is linked, the photos of the tools in use reach their parent under “My child’s participation”. Make sure the photos show only this student.`)}</p>
  <label class="row sm" style="gap:8px;cursor:pointer"><input type="checkbox" data-f="lpledge" data-re="1" ${n.lpledge?`checked`:``} style="width:auto"> <span class="b">${m(`أتعهد بإرجاع الأدوات سليمة في الموعد المحدد.`,`I promise to return the tools in good condition on time.`)}</span></label>
  <div class="row">${W(`loanNew`,m(`إرسال الطلب لمعلم التربية الخاصة`,`Send to the special education teacher`),{cls:`p`,ic:`check`,dis:!n.lpledge})}${W(`cartClear`,m(`إفراغ الطلب`,`Clear the request`),{cls:`s`})}</div></div>`:``}
  ${s.length?`<div class="card"><h2>${m(`أدوات مستعارة حاليًا`,`Tools on loan now`)}</h2><ul class="sm" style="margin:0;padding-inline-start:20px">${s.map(e=>`<li><span class="b">${h(e.name)}</span> — ${h(_i(e.c,e.s))} — ${m(`حتى `,`until `)}${g(e.to)}</li>`).join(``)}</ul></div>`:``}
  ${t?`<div class="row">${e.map(e=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="cab" data-val="${e}">${D(`lib`)} ${m(`الدولاب `,`Cabinet `)}${e}</button>`).join(``)}</div>
  <div class="sgrid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,440px),1fr))">${[1,2,3,4,5].filter(e=>!mi(t,e)).map(e=>{let n=`c${t}s${e}`;return`<div class="card col" style="gap:8px"><h3>${h(_i(t,e))}</h3>${yi(n)}
    <div class="row" style="flex-wrap:nowrap;gap:8px"><input type="text" data-f="tn_${n}" value="${h(B(`tn_`+n))}" placeholder="${h(m(`اسم الأداة كما يظهر في الصورة`,`Tool name as shown in the photo`))}" style="flex:1;min-width:0">${W(`cartAdd`,m(`أضف للطلب`,`Add to request`),{cls:`s p`,ic:`plus`,d:{k:n}})}</div></div>`}).join(``)||`<div class="empty">${m(`لا توجد أرفف في هذا الدولاب حاليًا.`,`This cabinet has no shelves right now.`)}</div>`}</div>`:`<div class="empty">${m(`لا توجد أدوات متاحة في المكتبة حاليًا.`,`No tools are available in the library right now.`)}</div>`}
  <h2>${m(`طلباتي`,`My requests`)}</h2>
  ${o.length?`<div class="sgrid">${o.map(e=>bi(e,[[`out`,`returned`].includes(e.status)&&!e.docAt?W(`loanDocOpen`,m(`توثيق الاستخدام بالصور`,`Document the use with photos`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``,[`new`,`approved`].includes(e.status)?W(`loanCancel`,m(`سحب الطلب`,`Withdraw`),{cls:`s d`,ic:`trash`,d:{id:e.id}}):``,e.status===`declined`?W(`loanCancel`,m(`حذف الطلب`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}}):``].join(``))).join(``)}</div>`:`<div class="empty">${m(`لم ترسل أي طلب استعارة بعد.`,`You have not sent any loan request yet.`)}</div>`}`},R.cartAdd=e=>{let t=String(A.f[`tn_`+e.k]||``).trim(),n=/^c(\d)s(\d)$/.exec(e.k);if(t.length<2)return q(`اكتب اسم الأداة كما يظهر في صورة الرف.`,`Type the tool name as shown in the shelf photo.`);(A.cart=A.cart||[]).push({c:+n[1],s:+n[2],name:t}),A.f[`tn_`+e.k]=``,K(`أُضيفت الأداة إلى طلب الاستعارة أعلى الصفحة.`,`The tool was added to the loan request at the top of the page.`),$()},R.cartDel=e=>{A.cart.splice(+e.i,1),$()},R.cartClear=()=>{A.cart=[],$()},R.loanNew=async()=>{let e=A.f,t=String(e.lfrom||``),n=String(e.lto||``),r=fi();if(!A.cart||!A.cart.length)return q(`أضف أداة واحدة على الأقل.`,`Add at least one tool.`);if(!t||!n)return q(`حدّد تاريخ الاستلام وتاريخ الإرجاع.`,`Choose the collection and return dates.`);if(t<r||n<t)return F({code:`loan_dates`});if(n>pi(t,3))return F({code:`loan_too_long`});if(!e.lpledge)return q(`ضع علامة على التعهد بإرجاع الأدوات سليمة.`,`Tick the promise to return the tools in good condition.`);try{await I(`loanNew`,{items:A.cart,from:t,to:n,purpose:String(e.lpur||``).trim(),sid:e.lsid?+e.lsid:null,pledge:!0}),A.cart=[],[`lfrom`,`lto`,`lpur`,`lsid`,`lpledge`].forEach(e=>delete A.f[e]),K(`أُرسل الطلب إلى معلم التربية الخاصة. الحالة: بانتظار الموافقة.`,`Request sent to the special education teacher. Status: awaiting approval.`),$()}catch(e){F(e)}},R.loanCancel=e=>Q(m(`سحب طلب الاستعارة؟`,`Withdraw this loan request?`),async()=>{await I(`loanCancel`,{id:e.id}),K(`سُحب الطلب.`,`Request withdrawn.`)},m(`سحب`,`Withdraw`)),R.loanDocOpen=e=>{A.lnid=e.id,A.pph=[null,null,null],A.f.lnote=``,J(()=>{let e=O.loans.get(A.lnid),t=A.pph.filter(Boolean).length;return e?`${Z(m(`توثيق استخدام الأدوات`,`Document the use of the tools`))}
  <p class="sm">${h(e.items.map(e=>e.name).join(`، `))}${e.studentId?` — `+h(P(e.studentId)):``}</p>
  <div class="row sp sm"><span>${m(`أضف من صورة إلى 3 صور لاستخدام الأدوات`,`Add 1 to 3 photos of the tools in use`)}</span><span class="b">${t} / 3</span></div>
  <div class="slots">${A.pph.map((e,t)=>e?`<figure class="slot on"><img alt="" src="${e.url}"><button data-act="pphDel" data-i="${t}" aria-label="${m(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-pph="${t}" hidden><b>+</b><span>${m(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></label>`).join(``)}</div>
  ${e.studentId?`<p class="xs mut">${m(`تصل الصور والملاحظة لولي أمر الطالب. احرص أن تُظهر الصور هذا الطالب فقط.`,`The photos and note reach the student’s parent. Make sure they show only this student.`)}</p>`:``}
  ${V(m(`ملاحظة عن استخدام الأداة (اختياري)`,`Note about how the tool was used (optional)`),ln(`lnote`))}
  <div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`loanDocSend`,A.sending?m(`جارٍ الإرسال…`,`Sending…`):m(`إرسال التوثيق`,`Send`),{cls:`p`,ic:`up`,dis:t<1||A.sending})}</div>`:``})},R.loanDocSend=async()=>{let e=A.pph.filter(Boolean);if(!e.length)return F({code:`photos_required1`});A.sending=!0,X();try{let t=[];for(let n of e)t.push(await vt(n.file,[`jpg`,`jpeg`,`png`,`webp`],`loan`));await I(`loanDoc`,{id:A.lnid,fileIds:t,note:String(A.f.lnote||``).trim()}),A.sending=!1,Y(),K(`تم توثيق استخدام الأدوات، وأُبلغ معلم التربية الخاصة.`,`The use of the tools was documented and special education was told.`),$()}catch(e){A.sending=!1,X(),F(e)}},Dn.s.splice(Dn.s.findIndex(e=>e[0]===`partner`)+1,0,[`lib`,`lib`,`مكتبة الأدوات والاستعارة`,`Tool Library & Loans`]),z.s.lib=()=>{let e=A.ltab||`req`,t=`<div class="row">${[[`req`,m(`طلبات الاستعارة`,`Loan requests`)],[`shelves`,m(`صور الأرفف`,`Shelf photos`)]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="ltab" data-val="${t}">${h(n)}</button>`).join(``)}</div>`,n=G(`مكتبة الأدوات والاستعارة`,`Tool Library & Loans`,m(`طلبات معلمي التعليم العام لاستعارة أدوات التربية الخاصة: وافق على الطلب، ثم سجّل التسليم والإرجاع وحالة الأدوات. ومن «صور الأرفف» تغيّر صورة أي رف عند تغيير ترتيبه.`,`General education teachers’ requests to borrow special education tools: approve, then record hand-over, return and condition. Under “Shelf photos” you can replace the photo of any shelf.`));if(e===`shelves`)return`${n}${t}<p class="sm mut">${m(`حذف رف أو دولاب يخفيه عن المعلمين فقط، وتبقى طلبات الاستعارة السابقة وتقاريرها كما هي، ويمكنك إعادته في أي وقت.`,`Removing a shelf or cabinet only hides it from teachers; earlier loans and reports stay as they are, and you can bring it back at any time.`)}</p>${[1,2,3].map(e=>{let t=mi(e);return`<div class="row sp" style="margin-top:14px"><h2>${m(`الدولاب `,`Cabinet `)}${e}${t?` <span class="bd c-red">${m(`محذوف — لا يراه المعلمون`,`Removed — hidden from teachers`)}</span>`:``}</h2>${W(`libHide`,t?m(`إعادة الدولاب`,`Restore the cabinet`):m(`حذف الدولاب`,`Remove the cabinet`),{cls:t?`s p`:`s d`,ic:t?`check`:`trash`,d:{k:`c`+e,h:t?``:`1`}})}</div><div class="sgrid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,380px),1fr));${t?`opacity:.5`:``}">${[1,2,3,4,5].map(t=>{let n=`c${e}s${t}`,r=O.shelves.get(n),i=O.libhide.has(n);return`<div class="card col" style="gap:8px;${i?`opacity:.55`:``}"><div class="row sp"><h3>${h(_i(e,t))}</h3>${i?`<span class="bd c-red">${m(`محذوف`,`Removed`)}</span>`:``}</div>${yi(n)}<div class="row">${W(`libHide`,i?m(`إعادة الرف`,`Restore the shelf`):m(`حذف الرف`,`Remove the shelf`),{cls:i?`s p`:`s d`,ic:i?`check`:`trash`,d:{k:n,h:i?``:`1`}})}<label class="btn s">${D(`up`)}${m(`تغيير الصورة`,`Replace photo`)}<input type="file" accept="image/*" data-shelf="${n}" hidden></label>${r?W(`shelfReset`,m(`استعادة الصورة الأصلية`,`Restore the original photo`),{cls:`s`,d:{k:n}}):``}</div>${r?`<p class="xs mut">${m(`غُيّرت في `,`Replaced on `)}${g(r.at)} — ${h(r.by)}</p>`:``}</div>`}).join(``)}</div>`}).join(``)}`;let r=A.st||`new`,i=[...O.loans.values()],a=e=>e===`all`?i.length:i.filter(t=>gi(t)===e).length,o=i.filter(e=>r===`all`||gi(e)===r).sort((e,t)=>e.from<t.from?r===`new`?-1:1:r===`new`?1:-1);return`${n}${t}
  <div class="row">${[`new`,`approved`,`out`,`late`,`returned`,`declined`].map(e=>[e,T(di,e)]).concat([[`all`,m(`الكل`,`All`)]]).map(([e,t])=>`<button class="chk ${r===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${h(t)} (${a(e)})</button>`).join(``)}</div>
  ${o.length?`<div class="sgrid">${o.map(e=>{let t=gi(e);return bi(e,[t===`new`||t===`declined`?W(`loanApprove`,m(`موافقة`,`Approve`),{cls:`s p`,ic:`check`,d:{id:e.id}}):``,t===`new`||t===`approved`?W(`loanDecline`,m(`اعتذار`,`Decline`),{cls:`s`,d:{id:e.id}}):``,t===`approved`?W(`loanOut`,m(`تم التسليم`,`Handed over`),{cls:`s p`,ic:`out`,d:{id:e.id}}):``,t===`out`||t===`late`?W(`loanRetOpen`,m(`تم الإرجاع`,`Returned`),{cls:`s p`,ic:`check`,d:{id:e.id}}):``,W(`loanDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))}).join(``)}</div>`:`<div class="empty">${m(`لا توجد طلبات في هذه القائمة.`,`No requests in this list.`)}</div>`}`},R.libHide=e=>{let t=!!e.h,n=/s/.test(e.k)?vi(e.k):m(`الدولاب `,`cabinet `)+e.k.slice(1),r=async()=>{await I(`libHide`,{key:e.k,hidden:t}),K(t?`تم الحذف، ولم يعد يظهر للمعلمين.`:`تمت الإعادة، وصار يظهر للمعلمين.`,t?`Removed; teachers no longer see it.`:`Restored; teachers can see it again.`)};if(!t)return r().catch(F);Q(m(`حذف ${n} من المكتبة؟ لن يظهر للمعلمين، وتبقى الطلبات السابقة، ويمكنك إعادته لاحقًا.`,`Remove ${n} from the library? Teachers will not see it; earlier loans stay, and you can bring it back later.`),r,m(`حذف`,`Remove`))},R.shelfReset=e=>Q(m(`استعادة الصورة الأصلية لهذا الرف؟`,`Restore the original photo of this shelf?`),async()=>{await I(`shelfSet`,{key:e.k,fileId:null}),K(`استُعيدت الصورة الأصلية.`,`The original photo is back.`)},m(`استعادة`,`Restore`)),R.loanApprove=e=>I(`loanSet`,{id:e.id,st:`approved`,note:``}).then(()=>{K(`تمت الموافقة وأُبلغ المعلم ليستلم الأدوات.`,`Approved; the teacher was told to collect the tools.`),$()}).catch(F),R.loanDecline=e=>{A.lnid=e.id,A.f.ldn=``,J(()=>`${Z(m(`الاعتذار عن طلب الاستعارة`,`Decline the loan request`))}${V(m(`سبب الاعتذار (يصل للمعلم)`,`Reason (sent to the teacher)`),ln(`ldn`))}<div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`loanDeclineSend`,m(`إرسال`,`Send`),{cls:`p`})}</div>`)},R.loanDeclineSend=()=>{let e=String(A.f.ldn||``).trim();if(e.length<3)return q(`اكتب سبب الاعتذار.`,`Write the reason.`);I(`loanSet`,{id:A.lnid,st:`declined`,note:e}).then(()=>{Y(),K(`أُرسل الاعتذار للمعلم.`,`The teacher was told.`),$()}).catch(F)},R.loanOut=e=>I(`loanOut`,{id:e.id}).then(()=>{K(`سُجّل تسليم الأدوات للمعلم.`,`Hand-over recorded.`),$()}).catch(F),R.loanRetOpen=e=>{A.lnid=e.id,A.f.lrn=``,J(()=>{let e=O.loans.get(A.lnid);return e?`${Z(m(`تسجيل إرجاع الأدوات`,`Record the return`))}<p class="sm">${h(e.teacher)} — ${h(e.items.map(e=>e.name).join(`، `))}</p>${V(m(`ملاحظة عن حالة الأدوات (مطلوبة إذا لم تكن سليمة، وتصل للمعلم)`,`Note on the condition (required if not in good condition; sent to the teacher)`),ln(`lrn`))}<div class="row" style="justify-content:flex-end">${W(`close`,m(`إلغاء`,`Cancel`))}${W(`loanRetBad`,m(`أُرجعت مع ملاحظة`,`Returned with a note`),{cls:`s`})}${W(`loanRetOk`,m(`أُرجعت سليمة`,`Returned in good condition`),{cls:`p`,ic:`check`})}</div>`:``})};let xi=e=>{let t=String(A.f.lrn||``).trim();if(!e&&t.length<3)return q(`اكتب ملاحظة عن حالة الأدوات.`,`Write a note on the condition of the tools.`);I(`loanReturn`,{id:A.lnid,ok:e,note:t}).then(()=>{Y(),K(`سُجّل إرجاع الأدوات وأُبلغ المعلم.`,`Return recorded; the teacher was told.`),$()}).catch(F)};R.loanRetOk=()=>xi(!0),R.loanRetBad=()=>xi(!1),R.loanDel=e=>Q(m(`حذف طلب الاستعارة وصوره نهائيًا؟`,`Delete this loan request and its photos for good?`),async()=>{await I(`loanDel`,{id:e.id}),K(`حُذف الطلب.`,`Request deleted.`)},m(`حذف`,`Delete`)),Dn.s.splice(Dn.s.findIndex(e=>e[0]===`reports`)+1,0,[`platrep`,`chart`,`تقرير المنصة`,`Platform Report`]);let Si=(e,t)=>t?Math.round(e/t*100)+`%`:`—`;function Ci(){let e=j(),t=A.psem||`all`,n=t===`all`?[1,2,3]:[+t],r=t=>!!t&&t>=e.slice(0,4)+`-08-01`&&t<e.slice(5)+`-08-01`,i=t=>s(e,String(t).slice(0,10))||0,a=e=>t===`all`||i(e)===+t,o=N().filter(e=>e.active!==!1),c=n.map(t=>{let n=0,r=0,i=0,a=0;return o.forEach(o=>{let s=qt(o,e,t);n+=s.required,r+=s.uploaded,i+=s.ready,a+=s.revision}),[C(t),n,r,n-r,a,i,Si(i,n)]}),l=n.map(t=>{let n=0,r=0,i=0;return o.forEach(a=>$n(a.id,e).forEach(o=>{n++;let s=Zn(a.id,o,e,t);s&&(r++,(O.mrev.get(s.id)||{}).approved&&i++)})),[C(t),n,r,i,Si(r,n)]}),u=[...O.schedules.values()].filter(Ue).filter(t=>t.year===e&&n.includes(+t.sem)),ee=[`f1`,`f2`,`other`].map(e=>{let t=u.filter(t=>t.type===e);return[w(e),t.length,t.filter(e=>Xt(e)!==`new`).length,t.filter(e=>Xt(e)===`done`).length]}),te=[...O.requests.values()].filter(Ue).filter(e=>r(e.at)&&a(e.at)),d=Object.keys(ve).map(e=>{let t=te.filter(t=>t.type===e);return[T(ve,e),t.length,t.filter(e=>Zt(e)===`completed`).length]}),ne=[...O.partners.values()].filter(Ue).filter(n=>n.year===e&&(t===`all`||+n.sem==+t)),f=Object.keys(kt).map(e=>{let t=ne.filter(t=>t.type===e);return[T(kt,e),t.length,t.filter(e=>e.status===`approved`).length,t.filter(e=>e.status===`done`).length,t.filter(e=>e.status===`declined`).length]}).filter(e=>e[1]),p=n.map(t=>{let n=0,r=0,i=0,a=0;o.forEach(o=>{let s=tn(o.id,e,t);n+=s.total,r+=s.sent,i+=s.ok,s.total&&s.ok===s.total&&a++});let s=nn(e,t),c=s?o.filter(e=>!s.targets||s.targets===`all`||s.targets.includes(e.id)):[],l=s?si(s):[],u=[];return l.forEach(e=>e.answers.forEach(e=>u.push(e.v))),[C(t),[...O.acts.values()].filter(n=>n.year===e&&+n.sem===t).length,n,r,i,a,s?c.length:`—`,s?l.length:`—`,u.length?(u.reduce((e,t)=>e+t,0)/u.length).toFixed(2):`—`]}),re=[...O.loans.values()].filter(Ue).filter(n=>n.year===e&&(t===`all`||+n.sem==+t)),ie=re.filter(e=>[`out`,`returned`].includes(e.status)),h=[1,2,3].map(e=>{let t=t=>t.reduce((t,n)=>t+n.items.filter(t=>+t.c===e).length,0);return[m(`الدولاب `,`Cabinet `)+e,t(re),t(ie),t(re.filter(e=>e.status===`returned`)),t(re.filter(e=>e.docAt))]}),ae={};ie.forEach(e=>e.items.forEach(e=>{let t=e.name.trim()+` — `+_i(e.c,e.s);ae[t]=(ae[t]||0)+1}));let oe=Object.entries(ae).sort((e,t)=>t[1]-e[1]).slice(0,10),g={},_=(e,t)=>{e&&(g[e]=g[e]||{ex:0,me:0,sc:0,rq:0,pt:0,ln:0})[t]++};Ut(e).filter(Ue).filter(e=>n.includes(+e.sem)).forEach(e=>_(e.teacher,`ex`)),[...O.memos.values()].filter(Ue).filter(t=>t.year===e&&n.includes(+(t.sem||1))).forEach(e=>[...new Set(e.versions.map(e=>e.teacher))].forEach(e=>_(e,`me`))),u.forEach(e=>_(e.teacher,`sc`)),te.forEach(e=>_(e.teacher,`rq`)),ne.filter(e=>e.status===`done`).forEach(e=>_(e.teacher,`pt`)),ie.forEach(e=>_(e.teacher,`ln`));let v=Object.entries(g).map(([e,t])=>[e,t.ex,t.me,t.sc,t.rq,t.pt,t.ln,t.ex+t.me+t.sc+t.rq+t.pt+t.ln]).sort((e,t)=>t[7]-e[7]),y=o.map(t=>{let r=0,i=0,a=0,o=0;return n.forEach(n=>{let s=qt(t,e,n);r+=s.required,i+=s.uploaded,$n(t.id,e).forEach(r=>{a++,Zn(t.id,r,e,n)&&o++})}),[t.name,S(t.grade,t.section),`${i} / ${r}`,`${o} / ${a}`,ne.filter(e=>e.studentId===t.id&&e.status===`done`).length,re.filter(e=>e.studentId===t.id&&e.docAt).length,te.filter(e=>e.studentId===t.id).length]}),b=(e,t)=>e.reduce((e,n)=>e+(+n[t]||0),0),se=[[m(`طلاب التربية الخاصة`,`Special education students`),o.length],[m(`معلمون شاركوا على المنصة`,`Teachers who took part`),v.length],[m(`اختبارات نهاية فصل مرفوعة`,`Final exams uploaded`),b(c,2)+` / `+b(c,1)],[m(`اختبارات جاهزة للتسليم`,`Exams ready to hand in`),b(c,5)],[m(`مذكرات مرفوعة`,`Notes uploaded`),b(l,2)+` / `+b(l,1)],[m(`مذكرات معتمدة لأولياء الأمور`,`Notes approved for parents`),b(l,3)],[m(`اختبارات تكوينية مجدولة`,`Formative exams scheduled`),u.length],[m(`طلبات دعم فوري`,`Instant support requests`),te.length],[m(`شراكات منفذة`,`Partnerships carried out`),ne.filter(e=>e.status===`done`).length],[m(`مشاركات أولياء أمور معتمدة`,`Approved parent submissions`),b(p,4)],[m(`استعارات أدوات (الموثقة بالصور)`,`Tool loans (documented with photos)`),`${ie.length} (${re.filter(e=>e.docAt).length})`]],ce=[{t:m(`اختبارات نهاية الفصل`,`End-of-semester exams`),h:[m(`الفصل`,`Semester`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`غير المستلم`,`Not received`),m(`قيد التعديل`,`Under revision`),m(`الجاهز`,`Ready`),m(`نسبة الإنجاز`,`Completion`)],r:c},{t:m(`مذكرات المراجعة`,`Review notes`),h:[m(`الفصل`,`Semester`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`المعتمد`,`Approved`),m(`نسبة الرفع`,`Upload rate`)],r:l},{t:m(`الاختبارات التكوينية المجدولة`,`Scheduled formative exams`),h:[m(`النوع`,`Type`),m(`المجدول`,`Scheduled`),m(`تم الاستلام`,`Received`),m(`تم التنفيذ`,`Carried out`)],r:ee},{t:m(`طلبات الدعم الفوري`,`Instant support requests`),h:[m(`النوع`,`Type`),m(`الطلبات`,`Requests`),m(`المكتملة`,`Completed`)],r:d},{t:m(`الشراكات (دمج الطلاب في الأنشطة المدرسية)`,`Partnerships (including students in school activities)`),h:[m(`النوع`,`Type`),m(`الطلبات`,`Requests`),m(`معتمدة`,`Approved`),m(`منفذة`,`Carried out`),m(`معتذر عنها`,`Declined`)],r:f},{t:m(`مكتبة أدوات التربية الخاصة: الأدوات المستعارة`,`Special education tool library: tools borrowed`),h:[m(`الدولاب`,`Cabinet`),m(`أدوات طُلبت`,`Tools requested`),m(`أدوات سُلّمت`,`Tools handed over`),m(`أدوات أُرجعت`,`Tools returned`),m(`أدوات موثق استخدامها`,`Tools with documented use`)],r:h},{t:m(`أكثر الأدوات استعارة`,`Most borrowed tools`),h:[m(`الأداة ومكانها`,`Tool and place`),m(`مرات الاستعارة`,`Times borrowed`)],r:oe},{t:m(`أولياء الأمور: الأنشطة والشهادات والاستبيان`,`Parents: activities, certificates and survey`),h:[m(`الفصل`,`Semester`),m(`الأنشطة`,`Activities`),m(`المشاركات المتوقعة`,`Expected submissions`),m(`المرسلة`,`Sent`),m(`المعتمدة`,`Approved`),m(`شهادات مستحقة`,`Certificates earned`),m(`مستهدفو الاستبيان`,`Survey targets`),m(`أكملوا الاستبيان`,`Completed survey`),m(`متوسط الرضا من 5`,`Average satisfaction / 5`)],r:p},{t:m(`مشاركة المعلمين`,`Teacher participation`),h:[m(`المعلم`,`Teacher`),m(`اختبارات`,`Exams`),m(`مذكرات`,`Notes`),m(`جدولات`,`Schedules`),m(`طلبات دعم`,`Support requests`),m(`شراكات منفذة`,`Partnerships done`),m(`استعارات أدوات`,`Tool loans`),m(`الإجمالي`,`Total`)],r:v},{t:m(`ملخص كل طالب`,`Per-student summary`),h:[m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`الاختبارات (المرفوع / المطلوب)`,`Exams (uploaded / required)`),m(`المذكرات (المرفوع / المطلوب)`,`Notes (uploaded / required)`),m(`شراكات منفذة`,`Partnerships done`),m(`أدوات استُخدمت معه`,`Tools used with them`),m(`طلبات دعم`,`Support requests`)],r:y}];return{title:m(`تقرير منصة دعم — قسم التربية الخاصة`,`Daam Platform Report — Special Education Department`)+` — `+e+` — `+(t===`all`?m(`الفصول الثلاثة`,`All three semesters`):C(+t))+qe(),kpis:se,secs:ce}}z.s.platrep=()=>{let e=Ci(),t=A.psem||`all`;return`${G(`تقرير المنصة`,`Platform Report`,m(`شاهد شامل على ما أُنجز على منصة دعم: الاختبارات والمذكرات والاختبارات التكوينية والدعم الفوري والشراكات ومكتبة الأدوات وأولياء الأمور ومشاركة المعلمين وكل طالب. جاهز للطباعة وتنزيل PDF وExcel.`,`A complete record of what was done on the Daam platform: exams, notes, formative exams, instant support, partnerships, parents, teacher participation and every student. Ready to print and download as PDF or Excel.`))}
  <div class="row sp">${dn()}<div class="row">${[[`all`,m(`الفصول الثلاثة`,`All semesters`)],[`1`,C(1)],[`2`,C(2)],[`3`,C(3)]].map(([e,n])=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="psem" data-val="${e}">${h(n)}</button>`).join(``)}</div></div>
  <div class="row">${l?``:W(`repPrint`,m(`طباعة`,`Print`),{ic:`print`})}${W(`platXlsx`,m(`تنزيل Excel`,`Download Excel`),{ic:`dl`})}${W(`repPdf`,m(`تنزيل PDF`,`Download PDF`),{cls:`p`,ic:`dl`})}</div>
  <div class="paper col" id="paper"><div><h2>${h(e.title)}</h2><p class="sm mut">${m(`مجمع زايد التعليمي – سهيلة | قسم التربية الخاصة`,`Zayed Education Complex – Suhaila | Special Education Department`)} — ${_(ae())}</p></div>
  <div class="kv">${e.kpis.map(([e,t])=>`<div><b>${h(t)}</b><span class="sm mut">${h(e)}</span></div>`).join(``)}</div>
  ${e.secs.map((e,t)=>`<h3 style="margin:14px 0 6px">${t+1}. ${h(e.t)}</h3>${U(e.h,e.r.map(e=>e.map(e=>h(e))),m(`لا توجد بيانات بعد.`,`No data yet.`))}`).join(``)}</div>`},R.platXlsx=async()=>{let e=Ci();if(!await re(`xlsx`))return q(`تصدير Excel غير متاح الآن.`,`Excel export is not available right now.`);let t=window.XLSX,n=t.utils.book_new(),r=(e,r,i)=>{let a=t.utils.aoa_to_sheet(r);a[`!cols`]=Array(i).fill({wch:22}),t.utils.book_append_sheet(n,a,e.slice(0,31))};p===`ar`&&(n.Workbook={Views:[{RTL:!0}]}),r(m(`الملخص`,`Summary`),[[e.title],[],...e.kpis],2),e.secs.forEach((e,t)=>r(`${t+1} ${e.t}`.replace(/[\\/?*:[\]]/g,` `),[[e.t],e.h,...e.r],e.h.length)),await bt(`daam-platform-report.xlsx`,new Blob([t.write(n,{type:`array`,bookType:`xlsx`})]))};let wi=()=>{let e=$e();return e.find(e=>e.id===A.kid)||e[0]},Ti=()=>{let e=$e();return e.length>1?`<label class="row sm"><span class="mut">${m(`الطالب`,`Student`)}</span><select data-v="kid" style="width:auto">${e.map(e=>on(e.id,e.name,wi().id)).join(``)}</select></label>`:``},Ei=()=>`<div class="empty">${m(`لا يوجد طالب مرتبط بهذا الرمز حاليًا. تواصل مع معلم التربية الخاصة.`,`No student is linked to this code right now. Contact the special education teacher.`)}</div>`;z.p.home=()=>{let e=wi();if(!e)return Ei();let t=Ne(),n=Pe(),r=tn(e.id,t,n),i=an(e.id,t,n),a=Qt(e.id,t,n).filter(t=>[`none`,`more`].includes($t(t,e.id)));return`${G(`مرحبًا بك`,`Welcome`,k.name)}${Ti()}
  <div class="card col"><div class="row sp"><div><h2>${h(e.name)}</h2><p class="mut sm">${h(S(e.grade,e.section))} — ${h(C(n))} ${h(t)}</p>${e.sped?`<p class="sm">${D(`heart`)} ${m(`معلم التربية الخاصة المسؤول: `,`Special education teacher: `)}<b>${h(m(`أ. `,``)+Ge(e.sped))}</b></p>`:``}</div></div>
  <div><div class="row sp sm"><span>${m(`إنجاز الأنشطة الفصلية`,`Semester activities completed`)}</span><span class="b">${r.ok} / ${r.total} — ${r.pct}%</span></div><div class="bar"><i style="width:${r.pct}%"></i></div></div>
  <div class="row sp sm"><span>${m(`الاستبيان الفصلي`,`Semester survey`)}</span>${i===`done`?`<span class="bd c-green">${m(`تم الاستكمال`,`Completed`)}</span>`:i===`open`?`<span class="bd c-amber">${m(`متاح — لم يُستكمل`,`Open — not completed`)}</span>`:`<span class="bd c-gray">${m(`غير متاح حاليًا`,`Not open yet`)}</span>`}</div></div>
  <div class="card col"><h2>${m(`المطلوب منك الآن`,`What needs your attention`)}</h2>${a.map(e=>`<div class="row sp"><span>${D(`heart`)} ${h(e.title)} <span class="xs mut">${m(`آخر موعد`,`due`)} ${g(e.due)}</span></span>${W(`pAct`,m(`إضافة صور النشاط`,`Add activity photos`),{cls:`s p`,d:{id:e.id}})}</div>`).join(``)}${i===`open`?`<div class="row sp"><span>${D(`form`)} ${m(`استبيان رضا ولي الأمر`,`Parent satisfaction survey`)}</span>${W(`go`,m(`الإجابة عن الاستبيان`,`Answer the survey`),{cls:`s p`,d:{view:`survey`}})}</div>`:``}${!a.length&&i!==`open`?`<p class="mut">${m(`لا توجد مهام مطلوبة الآن. شكرًا لتعاونكم.`,`Nothing is needed right now. Thank you for your cooperation.`)}</p>`:``}</div>
  <div class="card"><h2>${m(`الإشعارات`,`Notifications`)}</h2>${An(5)?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${An(5)}</div>`:`<p class="mut">${m(`لا توجد إشعارات جديدة.`,`No new notifications.`)}</p>`}</div>`};let Di=()=>[,,].fill(null),Oi=e=>(A.slots=A.slots||{})[e]||(A.slots[e]=Di()),ki=(e,t)=>{let n=$t(e,t.id),r=O.arev.get(e.id+`_`+t.id)||{},i=O.psub.get(e.id+`_`+t.id),a=n===`none`||A.resend&&A.resend[e.id]&&n!==`approved`,o=Oi(e.id),s=o.filter(Boolean).length,c=a?o.map((t,n)=>t?`<figure class="slot on"><img alt="" src="${t.url}"><button data-act="slotDel" data-id="${e.id}" data-i="${n}" aria-label="${m(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${m(`صورة `,`Photo `)}${n+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-slot="${e.id}" data-i="${n}" hidden><b>+</b><span>${m(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${m(`صورة `,`Photo `)}${n+1}</figcaption></label>`).join(``):(i?i.photos:[]).map((e,t)=>`<figure class="slot on"><img alt="" data-lazy="${jn(e)}" data-act="viewfile" data-k="${jn(e)}" style="cursor:pointer"><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></figure>`).join(``);return`<div class="card col" style="gap:8px" id="act_${e.id}"><div class="row sp"><h3>${h(e.title)}</h3>${E(en,n)}</div><p class="sm">${h(e.desc)}</p><p class="xs mut">${h(C(e.sem))} — ${m(`آخر موعد للتنفيذ: `,`Due: `)}${g(e.due)}</p>${n===`more`&&r.note?`<p class="note">${h(r.note)}</p>`:``}
  <div class="row sp sm"><span>${m(`مطلوب صورتان لهذا النشاط`,`2 photos are required for this activity`)}</span><span class="b">${a?s:i?i.photos.length:0} / ${a||!i?2:Math.max(2,i.photos.length)}</span></div>
  <div class="slots">${c}</div>
  ${a?`<div class="row">${W(`slotSend`,A.sending===e.id?m(`جارٍ الإرسال…`,`Sending…`):m(`إرسال النشاط`,`Send activity`),{cls:`p`,ic:`up`,d:{id:e.id},dis:s<2||A.sending===e.id})}${n===`none`?``:W(`slotCancel`,m(`إلغاء`,`Cancel`),{d:{id:e.id}})}</div>${s<2?`<p class="xs mut">${m(`يُفعَّل الإرسال بعد إضافة الصورتين`,`Sending is enabled once both photos are added`)}</p>`:``}`:n===`approved`?``:`<div class="row">${W(`slotResend`,m(`تعديل الصور وإعادة الإرسال`,`Change photos and resend`),{cls:n===`more`?`p`:``,ic:`edit`,d:{id:e.id}})}</div>`}</div>`};z.p.acts=()=>{let e=wi();if(!e)return Ei();let t=Ne(),n=M(),r=Qt(e.id,t,n);return`${G(`أنشطة أسرتي`,`My Family Activities`,e.name)}${Ti()}${gn()}${r.length?`<div class="sgrid">${r.map(t=>ki(t,e)).join(``)}</div>`:`<div class="empty">${m(`لا توجد أنشطة محددة في هذا الفصل بعد.`,`No activities set for this semester yet.`)}</div>`}`},R.pAct=e=>{let t=O.acts.get(e.id);wn(`acts`,t?{sem:t.sem}:null),setTimeout(()=>{let t=document.getElementById(`act_`+e.id);t&&t.scrollIntoView({block:`start`,behavior:`smooth`})},50)},R.slotDel=e=>{Oi(e.id)[+e.i]=null,$()},R.slotResend=e=>{A.resend=A.resend||{},A.resend[e.id]=!0,A.slots[e.id]=Di(),$()},R.slotCancel=e=>{A.resend&&(A.resend[e.id]=!1),A.slots&&(A.slots[e.id]=Di()),$()},R.slotSend=async e=>{let t=wi(),n=Oi(e.id);if(n.some(e=>!e))return F({code:`photos_required`});A.sending=e.id,$();try{let r=[];for(let e of n)r.push(await vt(e.file,[`jpg`,`jpeg`,`png`,`webp`],`photo`));await I(`pActSend`,{actId:e.id,sid:t.id,fileIds:r}),A.slots[e.id]=Di(),A.resend&&(A.resend[e.id]=!1),A.sending=null,$(),J(()=>`${Z(m(`شكرًا لكم`,`Thank you`))}<p>${m(`تم إرسال النشاط بنجاح. نشكر لكم مشاركتكم وتعاونكم مع قسم التربية الخاصة.`,`The activity was sent. Thank you for taking part and working with the Special Education Department.`)}</p><div class="row" style="justify-content:flex-end">${W(`close`,m(`إغلاق`,`Close`),{cls:`p`})}</div>`)}catch(e){A.sending=null,$(),F(e)}},z.p.survey=()=>{let e=wi();if(!e)return Ei();let t=Ne(),n=Pe(),r=nn(t,n),i=an(e.id,t,n),a=`${G(`استبيان رضا ولي الأمر عن الخدمات المقدمة`,`Parent Satisfaction Survey`,e.name+` — `+C(n))}${Ti()}`;if(i===`done`)return`${a}<div class="card col" style="text-align:center"><span class="bd c-green" style="align-self:center">${m(`تم الاستكمال`,`Completed`)}</span><p>${m(`شكرًا وتقديرًا لمشاركتكم؛ رأيكم يساعدنا على تحسين الخدمات المقدمة لابنكم.`,`Thank you. Your view helps us improve the services your child receives.`)}</p></div>`;if(i!==`open`)return`${a}<div class="empty">${m(`استبيان هذا الفصل غير متاح حاليًا. سيصلك إشعار عند فتحه.`,`This semester’s survey is not open yet. You will be notified when it opens.`)}</div>`;let o=A.ans||{};return`${a}<div class="card col">${r.questions.map((e,t)=>`<div class="col" style="gap:6px"><span class="b">${t+1}. ${h(m(e.ar,e.en||e.ar))}</span><div class="likert">${be.map((e,n)=>`<label class="${o[t]===5-n?`on`:``}"><input type="radio" name="q${t}" data-ans="${t}" value="${5-n}"${o[t]===5-n?` checked`:``}>${h(m(e[0],e[1]))}</label>`).join(``)}</div></div>`).join(``)}
  ${V(m(`ما مقترحاتك أو ملاحظاتك لتحسين الخدمات المقدمة لابنك؟ (اختياري)`,`What suggestions or comments do you have to improve your child’s services? (optional)`),ln(`svc`))}<div class="row">${W(`pSurveySend`,m(`إرسال الاستبيان`,`Send survey`),{cls:`p`})}</div></div>`},R.pSurveySend=async()=>{let e=wi(),t=nn(Ne(),Pe()),n=A.ans||{};if(t.questions.some((e,t)=>!n[t]))return q(`أجب عن جميع الأسئلة قبل الإرسال.`,`Answer every question before sending.`);try{await I(`pSurveySend`,{sid:e.id,answers:t.questions.map((e,t)=>n[t]),comment:String(A.f.svc||``).trim()}),A.ans={},A.f={},K(`شكرًا لكم. تم إرسال الاستبيان.`,`Thank you. The survey was sent.`),$()}catch(e){F(e)}},z.p.memos=()=>{let e=wi();if(!e)return Ei();let t=[...O.memos.values()].filter(t=>t.studentId===e.id&&(O.mrev.get(t.id)||{}).approved).sort((e,t)=>(e.year<t.year?1:e.year>t.year?-1:(t.sem||1)-(e.sem||1))||b.indexOf(e.subject)-b.indexOf(t.subject));return`${G(`مذكرات المراجعة`,`Review Notes`,e.name)}${Ti()}${U([m(`المادة`,`Subject`),m(`الفصل الدراسي`,`Semester`),m(`العام`,`Year`),m(`الملف`,`File`),m(`التاريخ`,`Date`),``],t.map(e=>{let t=e.versions[e.versions.length-1];return[h(x(e.subject)),h(C(e.sem||1)),h(e.year),h(t.file.name),g(t.at),`<div class="row">${Mn(t.file)}</div>`]}),m(`لا توجد مذكرات متاحة بعد.`,`No notes available yet.`))}`},z.p.cert=()=>{let e=wi();if(!e)return Ei();let t=Ne();return`${G(`شهادة الشكر والتقدير`,`Certificate of Appreciation`,e.name)}${Ti()}<div class="sgrid">${[1,2,3].map(n=>{let r=tn(e.id,t,n),i=r.total&&r.ok===r.total;return`<div class="card col" style="gap:8px"><h3>${h(C(n))}</h3><div class="bar"><i style="width:${r.pct}%"></i></div><p class="sm mut">${r.total?m(`اعتُمد ${r.ok} من ${r.total} أنشطة`,`${r.ok} of ${r.total} activities approved`):m(`لا توجد أنشطة في هذا الفصل`,`No activities this semester`)}</p>${i?W(`cert`,m(`عرض الشهادة وتنزيلها`,`View and download certificate`),{cls:`p`,ic:`award`,d:{sid:e.id,sem:n}}):`<p class="xs mut">${m(`تصدر الشهادة بعد اعتماد جميع أنشطة الفصل.`,`The certificate is issued once all semester activities are approved.`)}</p>`}</div>`}).join(``)}</div>`};function Ai(e,t,n,r,i,a){let o=String(t).split(` `),s=``;for(let t of o){let o=s?s+` `+t:t;e.measureText(o).width>i&&s?(e.fillText(s,n,r),r+=a,s=t):s=o}return s&&e.fillText(s,n,r),r+a}function ji(e,t,n){let r=e.width=1600,i=e.height=1130,a=e.getContext(`2d`),o=k.role===`p`?Ne():j(),s=p===`ar`;a.fillStyle=`#fff`,a.fillRect(0,0,r,i),a.strokeStyle=`#1f7f74`,a.lineWidth=14,a.strokeRect(30,30,r-60,i-60),a.strokeStyle=`#b98a2f`,a.lineWidth=3,a.strokeRect(54,54,r-108,i-108);let c=d(`#logoimg`);try{if(c&&c.complete){let e=760*c.naturalHeight/c.naturalWidth;a.drawImage(c,(r-760)/2,90,760,e)}}catch{}a.direction=s?`rtl`:`ltr`,a.textAlign=`center`,a.fillStyle=`#1f7f74`,a.font=`700 84px "Readex Pro","IBM Plex Sans Arabic",sans-serif`,a.fillText(s?`شهادة شكر وتقدير`:`Certificate of Appreciation`,r/2,330),a.fillStyle=`#17302e`,a.font=`400 34px "IBM Plex Sans Arabic",sans-serif`;let l=Ai(a,s?`يتقدم قسم التربية الخاصة في مجمع زايد التعليمي – سهيلة بخالص الشكر والتقدير إلى`:`The Special Education Department at Zayed Education Complex – Suhaila extends its sincere thanks and appreciation to`,r/2,420,1250,52);a.fillStyle=`#b98a2f`,a.font=`700 62px "Readex Pro","IBM Plex Sans Arabic",sans-serif`,a.fillText(t.parentName||(s?`ولي الأمر الكريم`:`the parent`),r/2,l+50),a.fillStyle=`#17302e`,a.font=`600 40px "IBM Plex Sans Arabic",sans-serif`,a.fillText((s?`ولي أمر الطالب: `:`Parent of: `)+t.name,r/2,l+130),a.font=`400 34px "IBM Plex Sans Arabic",sans-serif`,Ai(a,s?`تقديرًا لمشاركة الأسرة وتعاونها في تنفيذ الأنشطة الأسرية خلال ${C(n)} من العام الدراسي ${o}، مع تمنياتنا لكم ولابنكم بدوام التوفيق والنجاح.`:`in recognition of the family’s participation and cooperation in completing the family activities during the ${C(n)} of academic year ${o}, with our best wishes for continued success.`,r/2,l+215,1250,54),a.font=`600 32px "IBM Plex Sans Arabic",sans-serif`,a.fillStyle=`#1f7f74`,a.fillText(s?`مجمع زايد التعليمي – سهيلة`:`Zayed Education Complex – Suhaila`,r*(s?.74:.26),i-150),a.fillText(s?`قسم التربية الخاصة`:`Special Education Department`,r*(s?.26:.74),i-150),a.fillStyle=`#5a716e`,a.font=`400 26px "IBM Plex Sans Arabic",sans-serif`,a.fillText(g(ae()),r/2,i-100)}R.cert=e=>{A.cert={sid:e.sid,sem:+e.sem},J(()=>`${Z(m(`شهادة شكر وتقدير`,`Certificate of Appreciation`))}<canvas id="certcv" style="width:100%;height:auto;border:1px solid var(--line);border-radius:8px"></canvas><div class="row" style="justify-content:flex-end">${W(`certDl`,m(`تنزيل صورة`,`Download image`),{ic:`dl`,d:{t:`png`}})}${W(`certDl`,m(`تنزيل PDF للطباعة`,`Download PDF to print`),{cls:`p`,ic:`print`,d:{t:`pdf`}})}</div>`,!0);let t=()=>{let e=d(`#certcv`);e&&ji(e,Le(A.cert.sid),A.cert.sem)};t(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t)},R.certDl=async e=>{let t=d(`#certcv`);if(t){if(e.t===`pdf`&&await re(`jspdf`)){let e=new window.jspdf.jsPDF({orientation:`l`,unit:`pt`,format:`a4`}),n=e.internal.pageSize.getWidth(),r=e.internal.pageSize.getHeight();e.addImage(t.toDataURL(`image/jpeg`,.95),`JPEG`,0,0,n,r),bt(`certificate.pdf`,e.output(`blob`))}else t.toBlob(e=>bt(`certificate.png`,e),`image/png`)}},document.addEventListener(`click`,e=>{Tt();let t=e.target.closest(`[data-act]`);if(t){if(t.disabled)return;let n=R[t.dataset.act];if(n)try{let r=n(t.dataset,t,e);r&&r.catch&&r.catch(F)}catch(e){F(e)}}else A.drop&&!e.target.closest(`.drop`)&&(A.drop=!1,$())}),document.addEventListener(`input`,e=>{let t=e.target,n=t.dataset;if(n.f&&(t.tagName===`TEXTAREA`||[`text`,`search`,`password`].includes(t.type))){if(A.f[n.f]=t.value,n.f===`tq`){let e=d(`#tqres`);e&&(e.innerHTML=Rn())}n.re&&t.type===`search`&&(clearTimeout(A.tm),A.tm=setTimeout(()=>{$();let e=d(`[data-f="`+n.f+`"]`);e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},500))}else n.sq!=null&&A.sv?A.sv.questions[+n.sq][n.l]=t.value:n.pe&&(A.pe=A.pe||{},A.pe[n.pe]=t.value)}),document.addEventListener(`change`,async e=>{let t=e.target,n=t.dataset,r=!!t.closest(`#modal`),i=()=>r?X():$();if(n.f){if(t.type===`checkbox`?A.f[n.f]=t.checked:(t.tagName===`SELECT`||t.type===`date`)&&(A.f[n.f]=t.value),n.pick)return cr(t.value),$();n.re&&t.type!==`search`&&i()}else{if(n.v)return A[n.v]=t.value,A.edit=null,A.view===`reqs`&&A.f.rs&&cr(A.f.rs),$();if(n.file)return A.files[n.file]=t.files[0]||null,i();if(n.sub)return A.rsubs=A.rsubs||[],A.rsubs=t.checked?[...A.rsubs,n.sub]:A.rsubs.filter(e=>e!==n.sub),$();if(n.rt)A.rteach=A.rteach||{},A.rteach[n.rt]=t.value;else{if(n.cp)return A.cp[n.cp]=n.cp===`sem`?+t.value:t.value,ur(),X();if(n.mq){let e=A.mq;e[n.mq]=t.checked?[...e[n.mq]||[],n.k]:(e[n.mq]||[]).filter(e=>e!==n.k);let r=document.getElementById(`mqc_`+n.mq);r&&(r.textContent=e[n.mq].length)}else if(n.cps){let e=A.cp.m;e[n.cps]=t.checked?[...e[n.cps]||[],n.k]:(e[n.cps]||[]).filter(e=>e!==n.k)}else{if(n.pref)return Me[n.pref]=t.checked,f.set(`prefs`,Me),$();if(n.tg){if(n.tg===`all`)A.atg=t.checked?`all`:[];else{let e=A.atg===`all`?[]:A.atg||[];A.atg=t.checked?[...e,n.tg]:e.filter(e=>e!==n.tg)}return $()}if(n.svtg){let e=A.sv.targets||`all`;if(n.svtg===`all`)A.sv.targets=t.checked?`all`:[];else{let r=e===`all`?[]:e;A.sv.targets=t.checked?[...r,n.svtg]:r.filter(e=>e!==n.svtg)}return $()}if(n.cauto)return A.f.cauto=t.checked,$();if(n.svo)return A.sv.open=t.checked,$();if(n.pe)A.pe=A.pe||{},A.pe[n.pe]=t.value;else if(n.svd)A.sv.openDate=t.value;else{if(n.ans!=null)return A.ans=A.ans||{},A.ans[+n.ans]=+t.value,$();if(n.shelf){let e=t.files[0];if(t.value=``,!e||!/^image\//.test(e.type))return;try{bn(m(`جارٍ رفع الصورة…`,`Uploading the photo…`));let t=await Ct(e),r=await vt(new File([t],n.shelf+`.jpg`,{type:`image/jpeg`}),[`jpg`,`jpeg`,`png`,`webp`],`shelf`);await I(`shelfSet`,{key:n.shelf,fileId:r}),K(`تم تغيير صورة الرف.`,`The shelf photo was replaced.`),$()}catch(e){F(e)}}else if(n.pph!=null){let e=t.files[0];if(!e||!/^image\//.test(e.type))return;let r=await Ct(e);A.pph[+n.pph]={file:r,url:`data:image/jpeg;base64,`+await _t(r)},X(),Tn()}else{if(n.slot){let e=t.files[0];if(!e||!/^image\//.test(e.type))return;let r=await Ct(e);return Oi(n.slot)[+n.i]={file:r,url:`data:image/jpeg;base64,`+await _t(r)},$()}if(n.photo){for(let e of[...t.files].slice(0,3-A.photos.length))/^image\//.test(e.type)&&A.photos.push({file:e,url:`data:`+e.type+`;base64,`+await _t(e)});return X()}}}}}}}),document.addEventListener(`focusout`,()=>{Sn&&setTimeout(()=>{Sn&&Cn()},150)}),document.addEventListener(`keydown`,e=>{let t=e.target&&e.target.dataset&&e.target.dataset.f;if(e.key===`Enter`&&!k&&t===`tq`){let t=In();t.length&&(e.preventDefault(),R.tpick({n:t[0].name}))}else if(e.target&&e.target.closest&&e.target.closest(`.rtabs`)&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)){let t=Pn.map(e=>e[0]),n=t.indexOf(Fn()),r=e.key===`ArrowLeft`==(p===`ar`);e.preventDefault(),R.lrole({r:t[(n+(r?1:-1)+3)%3]})}else{if(e.key===`Enter`&&!k&&t){let e={pcode:`loginP`,tname2:`loginT`,tcode:`loginT`,sname:`loginS`,spw:`loginS`}[t];e&&R[e]()}e.key===`Escape`&&(xn.length?Y():A.drop&&(A.drop=!1,$()))}}),(async function(){if($(),e.init){let t=await e.init();l=!0,De=t.canAdmin,u=t.pwSet!==!1,Te=t.downloads,Ee=t.tts,Oe=!t.db,$()}e.onChange&&e.onChange(()=>{k?ot():pt()}),mt(),k&&(await ot(!0),k&&($(),ie())),k||pt()})()}var Me={png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,webp:`image/webp`},Ne=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(`,`)[1]),r.onerror=n,r.readAsDataURL(e)}),Pe=(e,t)=>e&&t&&e.at>t.at,j=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);async function M(e,t,n){let{get:r,all:i,getBlob:a,name:o}=e,s=()=>i(`students`).filter(e=>e.active!==!1);if(!await re(`html2canvas`,`jspdf`))throw Object.assign(Error(`pdf_unavailable`),{code:`pdf_unavailable`});let c=(e,t)=>n===`ar`?e:t,l=n===`ar`?`ar-AE-u-nu-latn`:`en-GB`,u=e=>{if(!e)return`—`;let t=new Date(e.length===10?e+`T00:00:00`:e);return isNaN(+t)?`—`:t.toLocaleDateString(l,{day:`numeric`,month:`short`,year:`numeric`})},ee=[`الأول`,`الثاني`,`الثالث`],te=[`الأول`,`الثاني`,`الثالث`,`الرابع`,`الخامس`,`السادس`,`السابع`,`الثامن`,`التاسع`,`العاشر`,`الحادي عشر`,`الثاني عشر`],d=e=>c(`الفصل الدراسي `+ee[e-1],[`First`,`Second`,`Third`][e-1]+` Semester`),ne=(e,t)=>c(`الصف `+(te[e-1]||e),`Grade `+e)+` / `+(+t?c(`شعبة `+t,`Section `+t):c(`الشعبة غير محددة`,`section not set`)),f={sent:c(`تم الإرسال — بانتظار المراجعة`,`Sent — awaiting review`),approved:c(`معتمد`,`Approved`),more:c(`مطلوب استكمال`,`Needs completing`)},p=e=>{let t=r(`arev`,e.id);return Pe(t,e)?t.status===`approved`?`approved`:`more`:`sent`},m=e=>r(`students`,e),ie=i(`acts`).filter(e=>e.year===t),h=i(`psub`),ae=1123,oe=document.createElement(`div`);oe.style.cssText=`position:fixed;left:-20000px;top:0;width:794px`,oe.innerHTML=`<style>
  .ap{width:794px;height:${ae}px;background:#fff;color:#17302e;position:relative;box-sizing:border-box;padding:46px 46px 70px;font:13px/1.6 "IBM Plex Sans Arabic","Segoe UI",Tahoma,sans-serif;direction:${n===`ar`?`rtl`:`ltr`};overflow:hidden}
  .ap *{box-sizing:border-box}.ap h1,.ap h2,.ap h3{font-family:"Readex Pro","IBM Plex Sans Arabic",Tahoma,sans-serif;margin:0}
  .ap-b{height:1007px;overflow:hidden}.ap-f{position:absolute;bottom:26px;left:0;right:0;text-align:center;font-size:10px;color:#5a716e}
  .ap-cover{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px}
  .ap-cover img{width:430px;margin-bottom:60px}.ap-cover h1{font-size:34px;color:#1f7f74}.ap-cover .d{font-size:20px;color:#b98a2f;font-weight:600}.ap-cover p{margin:0;font-size:16px}
  .ap h2{font-size:20px;color:#1f7f74;border-bottom:2px solid #b98a2f;padding-bottom:4px;margin-bottom:12px}
  .ap table{width:100%;border-collapse:collapse}.ap th,.ap td{border:1px solid #d8e3e1;padding:7px 9px;text-align:center}.ap th{background:#e3f1ee}.ap tr.t td{font-weight:700;background:#f2f6f5}
  .ap-a{border:1px solid #d8e3e1;border-radius:10px;padding:10px 12px;margin:0 0 6px}.ap-a h3{font-size:16px}.ap-a p{margin:3px 0}
  .ap .m{color:#5a716e;font-size:12px}.ap .bg{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.ap .bg span{background:#e2edfa;color:#1c5a9e;border-radius:99px;padding:1px 10px;font-size:12px;font-weight:600}.ap .bg span.ok{background:#dff2e6;color:#1a7241}
  .ap-s{border-top:1px solid #d8e3e1;padding:8px 2px;margin:0 0 4px}.ap-s .w{display:flex;gap:12px;flex-wrap:wrap;align-items:center;font-size:12px;margin-bottom:6px}
  .ap .st{border-radius:99px;padding:0 8px;font-weight:600}.ap .st-approved{background:#dff2e6;color:#1a7241}.ap .st-sent{background:#e2edfa;color:#1c5a9e}.ap .st-more{background:#fae5e2;color:#ab3027}
  .ap .ph{display:flex;gap:8px}.ap .ph img,.ap .ph div{width:224px;height:168px;object-fit:cover;border-radius:6px;border:1px solid #d8e3e1;background:#f2f6f5}
  .ap .e{border:1.5px dashed #d8e3e1;border-radius:10px;padding:16px;text-align:center;color:#5a716e}</style>`,document.body.appendChild(oe);let g=[],_=e=>j(c(`منصة دعم — قسم التربية الخاصة — مجمع زايد التعليمي – سهيلة — صفحة `,`Daam Platform — Special Education Department — Zayed Education Complex – Suhaila — Page `)+e),v=()=>{let e=document.createElement(`div`);return e.className=`ap`,e.innerHTML=`<div class="ap-b"></div><div class="ap-f">${_(g.length+1)}</div>`,oe.appendChild(e),g.push(e),e.firstChild},y=null,b=async e=>{y||=v();let t=document.createElement(`div`);t.innerHTML=e;let n=t.firstElementChild;y.appendChild(n),await Promise.all([...n.querySelectorAll(`img`)].map(e=>e.complete?null:e.decode().catch(()=>null))),y.scrollHeight>y.clientHeight&&y.children.length>1&&(y.removeChild(n),y=v(),y.appendChild(n))},se=async e=>{try{return`data:`+(Me[e.ext]||`image/jpeg`)+`;base64,`+await Ne(await a(e))}catch{return``}};try{let e=(document.getElementById(`logoimg`)||{}).src||``;y=v(),await b(`<div class="ap-cover"><img src="${e}" alt=""><h1>${j(c(`تقرير أنشطة أولياء الأمور`,`Parent Activities Report`))}</h1><div class="d">${j(c(`قسم التربية الخاصة`,`Special Education Department`))}</div><p>${j(c(`العام الدراسي `,`Academic year `)+t)}</p><p>${j(c(`إعداد: `,`Prepared by: `)+o)}</p><p class="m">${j(u(new Date().toISOString()))}</p></div>`);let n=[1,2,3].map(e=>{let t=ie.filter(t=>+t.sem===e),n=h.filter(e=>t.some(t=>t.id===e.actId));return[t.length,new Set(n.map(e=>e.studentId)).size,n.length,n.filter(e=>p(e)===`approved`).length]}),r=[0,1,2,3].map(e=>n.reduce((t,n)=>t+n[e],0));y=v(),await b(`<div><h2>${j(c(`ملخص العام الدراسي`,`Year summary`))}</h2><table><thead><tr>${[c(`الفصل الدراسي`,`Semester`),c(`أنشطة محددة`,`Activities set`),c(`أولياء أمور مشاركون`,`Parents taking part`),c(`مشاركات مرسلة`,`Submissions sent`),c(`مشاركات معتمدة`,`Submissions approved`)].map(e=>`<th>${j(e)}</th>`).join(``)}</tr></thead><tbody>${n.map((e,t)=>`<tr><td>${j(d(t+1))}</td>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}<tr class="t"><td>${j(c(`الإجمالي`,`Total`))}</td>${r.map(e=>`<td>${e}</td>`).join(``)}</tr></tbody></table></div>`);let i=s().length;for(let e of[1,2,3]){y=v(),await b(`<h2>${j(d(e))}</h2>`);let t=ie.filter(t=>+t.sem===e).sort((e,t)=>e.at<t.at?-1:1);t.length||await b(`<p class="e">${j(c(`لا توجد أنشطة محددة في هذا الفصل`,`No activities were set this semester`))}</p>`);for(let e of t){let t=h.filter(t=>t.actId===e.id&&m(t.studentId)).sort((e,t)=>m(e.studentId).name.localeCompare(m(t.studentId).name,`ar`)),n=e.targets===`all`?i:(e.targets||[]).length;await b(`<div class="ap-a"><h3>${j(e.title)}${e.active===!1?` <span class="m">(${j(c(`موقوف`,`Stopped`))})</span>`:``}</h3>${e.desc?`<p>${j(e.desc)}</p>`:``}<p class="m">${j(c(`الفترة: `,`Period: `)+u(e.start)+` — `+u(e.due))}</p><div class="bg"><span>${j(c(`المستهدفون`,`Targeted`))}: ${n}</span><span>${j(c(`شاركوا`,`Took part`))}: ${t.length}</span><span class="ok">${j(c(`معتمدة`,`Approved`))}: ${t.filter(e=>p(e)===`approved`).length}</span></div></div>`),t.length||await b(`<p class="m">${j(c(`لم تصل مشاركات في هذا النشاط.`,`No submissions for this activity.`))}</p>`);for(let e of t){let t=m(e.studentId),n=p(e),r=await Promise.all((e.photos||[]).map(se));await b(`<div class="ap-s"><div class="w"><b>${j(t.name)}</b><span>${j(ne(t.grade,t.section))}</span><span class="st st-${n}">${j(f[n])}</span><span>${j(u(e.at))}</span></div><div class="ph">${r.map(e=>e?`<img src="${e}" alt="">`:`<div></div>`).join(``)}</div></div>`)}}}document.fonts&&document.fonts.ready&&await document.fonts.ready;let a=new window.jspdf.jsPDF({orientation:`p`,unit:`pt`,format:`a4`}),l=a.internal.pageSize.getWidth(),ee=a.internal.pageSize.getHeight();for(let e=0;e<g.length;e++){let t=await window.html2canvas(g[e],{scale:2,backgroundColor:`#ffffff`,width:794,height:ae});e&&a.addPage(),a.addImage(t.toDataURL(`image/jpeg`,.9),`JPEG`,0,0,l,ee)}return a.output(`blob`)}finally{oe.remove()}}var Fe=`https://fmghricxauhjtsgicutv.supabase.co/functions/v1/daam?forceFunctionRegion=ap-northeast-1`,N=`daam.staffToken`,Ie={get(){try{return localStorage.getItem(N)}catch{return null}},set(e){try{e?localStorage.setItem(N,e):localStorage.removeItem(N)}catch{}}},Le=e=>Object.assign(Error(e),{code:e}),Re=new Set([`sync`,`publicInfo`,`login`,`logout`,`fileBegin`,`fileChunk`,`fileGet`]),ze=null;async function Be(e,t){if(e===`sync`&&ze&&Date.now()-ze.at<3e3){let e=ze.snap;return ze=null,e}let n=Ie.get(),r=!!n&&!Re.has(e),i;try{i=await fetch(Fe,{method:`POST`,headers:{"content-type":`application/json`,...n?{"x-daam-staff":n}:{}},body:JSON.stringify({op:e,data:t??{},...r?{withSync:!0}:{}})})}catch{throw Le(`network`)}let a;try{a=await i.json()}catch{throw Le(`server`)}if(!a||!a.ok)throw Le(a&&a.code||`server`);return ze=a.snap?{snap:a.snap,at:Date.now()}:null,e===`login`&&Ie.set(a.result.token),e===`logout`&&Ie.set(null),a.result}Be.pollMs=2e4,Be.pdfInPage=M,A(Be);