var e={awaiting:1,revision:2,resub:3,received:4,review:5,ready:6};function t(e,t){let n=t&&t.status||`awaiting`;return n===`revision`&&e.versions.length>(t&&t.ver||1)&&(n=`resub`),n}function n(e,t,n){return[...e].filter(e=>!e.deleted&&(!t||e.year===t)&&(!n||+e.sem==+n))}function r(r,i,a,o,s,c){let l=null,u=null,ee=(n,r)=>!n||e[t(r,c(r.id))]>e[t(n,c(n.id))];for(let e of n(s,a,o))e.subject===i&&(e.studentId==null?+r.section&&+e.grade==+r.grade&&+e.section==+r.section&&ee(u,e)&&(u=e):String(e.studentId)===String(r.id)&&ee(l,e)&&(l=e));return l||u}function i(e,n,i,a,o,s){let c=[...o],l={subs:a,required:a.length,uploaded:0,awaiting:0,received:0,review:0,revision:0,ready:0,remaining:0,pct:0,items:[]};for(let o of a){let a=r(e,o,n,i,c,s),u=a?t(a,s(a.id)):null;l.items.push({subject:o,exam:a,status:u}),a&&u&&(l.uploaded++,l[u===`resub`?`revision`:u]++)}return l.remaining=l.required-l.uploaded,l.pct=l.required?Math.round(l.ready/l.required*100):0,l}function a(e,t,n){return[...t].filter(t=>t.active!==!1&&(e.studentId==null?+t.grade==+e.grade&&!!+t.section&&+t.section==+e.section:String(e.studentId)===String(t.id))&&n(t.id,e.year,e.sem).includes(e.subject))}function o(){return typeof window<`u`&&`Notification`in window}async function s(){if(typeof navigator>`u`||!(`serviceWorker`in navigator))return null;try{return await navigator.serviceWorker.register(`/sw.js`)}catch{return null}}async function c(){return o()?(await s(),Notification.requestPermission()):`unsupported`}async function l(e,t,n){if(typeof navigator<`u`&&`vibrate`in navigator&&navigator.vibrate?.([200,100,200]),!o()||Notification.permission!==`granted`)return;let r={body:t,icon:`/icon.svg`,badge:`/icon.svg`,lang:`ar`,dir:`rtl`,tag:`daam-${Date.now()}`,data:{url:n},vibrate:[200,100,200]},i=await s();i?await i.showNotification(e,r):new Notification(e,r)}var u=!1;function ee(e){if(u)return;u=!0;let o=(document.getElementById(`logoimg`)||{}).src||`/logo.png`,s=!1,ee=!0,te=(e,t=document)=>t.querySelector(e),d={get(e,t){try{let n=localStorage.getItem(`daam.`+e);return n==null?t:JSON.parse(n)}catch{return t}},set(e,t){try{localStorage.setItem(`daam.`+e,JSON.stringify(t))}catch{}},del(e){try{localStorage.removeItem(`daam.`+e)}catch{}}},f=d.get(`lang`,`ar`),p=(e,t)=>f===`ar`?e:t,m=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),ne=()=>new Date().toISOString(),re=()=>f===`ar`?`ar-AE-u-nu-latn`:`en-GB`,h=e=>{if(!e)return`—`;let t=new Date(e.length===10?e+`T00:00:00`:e);return isNaN(t)?`—`:t.toLocaleDateString(re(),{day:`numeric`,month:`short`,year:`numeric`})},g=e=>{if(!e)return`—`;let t=new Date(e);return isNaN(t)?`—`:t.toLocaleString(re(),{day:`numeric`,month:`short`,year:`numeric`,hour:`numeric`,minute:`2-digit`})},ie=e=>e>1048576?(e/1048576).toFixed(1)+` MB`:Math.max(1,Math.round(e/1024))+` KB`,ae={ar:[`اللغة العربية`,`Arabic`],math:[`الرياضيات`,`Mathematics`],isl:[`التربية الإسلامية`,`Islamic Education`],soc:[`الدراسات الاجتماعية`,`Social Studies`],sci:[`العلوم`,`Science`],en:[`اللغة الإنجليزية`,`English`],bio:[`الأحياء`,`Biology`],chem:[`الكيمياء`,`Chemistry`],phys:[`الفيزياء`,`Physics`]},_=Object.keys(ae),oe=[`الأول`,`الثاني`,`الثالث`,`الرابع`,`الخامس`,`السادس`,`السابع`,`الثامن`,`التاسع`,`العاشر`,`الحادي عشر`,`الثاني عشر`],se=[`الأولى`,`الثانية`,`الثالثة`,`الرابعة`,`الخامسة`,`السادسة`,`السابعة`,`الثامنة`],ce=[`2024-2025`,`2025-2026`,`2026-2027`,`2027-2028`,`2028-2029`],v=e=>ae[e]?p(ae[e][0],ae[e][1]):e||`—`,le=e=>p(`الصف `+(oe[e-1]||e),`Grade `+e),y=(e,t)=>le(+e)+` / `+(+t?p(`شعبة `+t,`Section `+t):p(`الشعبة غير محددة`,`section not set`)),b=e=>p(`الفصل الدراسي `+oe[e-1],[`First`,`Second`,`Third`][e-1]+` Semester`),ue=e=>p(`الحصة `+se[e-1],`Period `+e),de={f1:[`الاختبار التكويني الأول`,`First Formative Assessment`],f2:[`الاختبار التكويني الثاني`,`Second Formative Assessment`],other:[`اختبار آخر`,`Other Exam`],final:[`اختبار نهاية الفصل`,`End-of-Semester Exam`]},x=e=>p(de[e][0],de[e][1]),S={awaiting:[`بانتظار الاستلام`,`Awaiting Receipt`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],review:[`قيد المراجعة`,`Under Review`,`violet`],revision:[`طلب التعديل`,`Revision Required`,`red`],resub:[`أُعيد الرفع بعد التعديل`,`Re-uploaded after revision`,`orange`],ready:[`جاهز للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs Submission`,`green`]},fe={new:[`جديدة`,`New`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],done:[`تم التنفيذ`,`Completed`,`green`]},pe={exam:[`اختبار`,`Exam`,`blue`],behavioral:[`دعم سلوكي`,`Behavioural support`,`red`],academic:[`دعم أكاديمي`,`Academic support`,`green`],help:[`طلب مساعدة`,`Help request`,`amber`]},me={new:[`جديد`,`New`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],in_progress:[`جاري التدخل`,`In progress`,`violet`],completed:[`مكتمل`,`Completed`,`green`]},C=(e,t)=>e[t]?p(e[t][0],e[t][1]):t,w=(e,t)=>`<span class="bd c-${e[t]?e[t][2]:`gray`}">${m(C(e,t))}</span>`,he=[[`راضٍ جدًا`,`Very satisfied`],[`راضٍ`,`Satisfied`],[`محايد`,`Neutral`],[`غير راضٍ`,`Dissatisfied`],[`غير راضٍ إطلاقًا`,`Very dissatisfied`]],ge=[[`ما مدى رضاك عن الخدمات التعليمية المقدمة لابنك؟`,`How satisfied are you with the educational services provided to your child?`],[`ما مدى رضاك عن مستوى التواصل بينك وبين معلم التربية الخاصة؟`,`How satisfied are you with communication between you and the special education teacher?`],[`هل تلاحظ تحسنًا في مستوى ابنك الأكاديمي؟`,`Do you notice improvement in your child’s academic level?`],[`ما مدى مناسبة الأنشطة والمواد التعليمية لاحتياجات ابنك؟`,`How well do the activities and learning materials suit your child’s needs?`],[`هل تحصل على الدعم والإرشادات اللازمة لمتابعة ابنك في المنزل؟`,`Do you receive the support and guidance you need to follow up with your child at home?`],[`ما مدى رضاك عن سرعة الاستجابة لاستفساراتك وطلباتك؟`,`How satisfied are you with how quickly your questions and requests are answered?`],[`ما مدى رضاك بشكل عام عن خدمات قسم التربية الخاصة؟`,`Overall, how satisfied are you with the Special Education Department’s services?`]],_e={home:`M3 11l9-8 9 8M5 10v10h14V10`,cal:`M4 6h16v14H4zM4 10h16M8 3v4M16 3v4`,up:`M12 16V4M7 9l5-5 5 5M4 20h16`,list:`M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01`,book:`M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11`,bell:`M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 20a2 2 0 004 0`,inbox:`M4 13l3-8h10l3 8v6H4zM4 13h5l1 2h4l1-2h5`,check:`M4 12l5 5L20 6`,users:`M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 11a3 3 0 100-6M22 20a5 5 0 00-4-5`,chart:`M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3`,arch:`M3 5h18v4H3zM5 9v10h14V9M10 13h4`,heart:`M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z`,form:`M9 4h6v3H9zM7 5H5v15h14V5h-2M9 12l2 2 4-4`,gear:`M12 9a3 3 0 100 6 3 3 0 000-6zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4`,award:`M12 14a5 5 0 100-10 5 5 0 000 10zM9 13l-1 8 4-2 4 2-1-8`,dl:`M12 4v12M7 11l5 5 5-5M4 20h16`,eye:`M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z`,trash:`M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13`,edit:`M4 20h4L19 9l-4-4L4 16zM13 7l4 4`,plus:`M12 5v14M5 12h14`,menu:`M4 6h16M4 12h16M4 18h16`,x:`M6 6l12 12M18 6L6 18`,out:`M10 4H5v16h5M15 8l4 4-4 4M9 12h10`,snd:`M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 010 6`,mute:`M4 10v4h4l5 4V6L8 10zM16 9l5 6M21 9l-5 6`,clock:`M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2`,file:`M6 3h8l4 4v14H6zM14 3v4h4`,copy:`M8 8h11v12H8zM5 16V4h11`,print:`M7 8V4h10v4M5 8h14v8h-2M7 14h10v6H7zM7 16H5V8`,hand:`M12 21a8 8 0 100-16M12 5v7M9 9l3 3 3-3`},T=e=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${_e[e]||_e.file}"/></svg>`,ve=Object.keys({templates:`adm/v1/templates`,students:`adm/v1/students`,teachers:`adm/v1/teachers`,reqs:`adm/v1/reqs`,xrev:`adm/v1/xrev`,sstat:`adm/v1/sstat`,rstat:`adm/v1/rstat`,mrev:`adm/v1/mrev`,acts:`adm/v1/acts`,surveys:`adm/v1/surveys`,arev:`adm/v1/arev`,sopen:`adm/v1/sopen`,settings:`adm/v1/settings`,schedules:`schedules`,exams:`exams`,memos:`memos`,requests:`requests`,psub:`psub`,pans:`pans`,notifs:`notifs`,alog:`adm/v1/alog`,mreq:`adm/v1/mreq`,xtaken:`xtaken`,prompt:`adm/v1/prompt`,partners:`partners`,chunks:`chunks`}).filter(e=>e!==`chunks`),E={};ve.forEach(e=>E[e]=new Map);let ye={},be=null,xe=null,Se=!0,Ce=!1,we=!1,D=d.get(`session`,null),O={view:`home`,f:{},files:{},year:null,sem:null,tab:null,st:``,drop:!1,nav:!1},k=d.get(`prefs`,{sound:!0,voice:!0}),Te=()=>(E.settings.get(`main`)||{}).year||`2026-2027`,Ee=()=>+((E.settings.get(`main`)||{}).sem||1),A=()=>O.year||Te(),j=()=>+(O.sem||Ee()),M=()=>[...E.students.values()].filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||String(e.name).localeCompare(t.name,`ar`)),De=()=>[...E.teachers.values()].sort((e,t)=>String(e.name).localeCompare(t.name,`ar`)),Oe=e=>E.students.get(e),N=e=>(Oe(e)||{}).name||p(`طالب محذوف`,`Removed student`),P=e=>(e.studentId?N(e.studentId)+` — `:``)+y(e.grade,e.section),ke=()=>D&&D.role===`p`?M().filter(e=>e.parentCode&&e.parentCode===D.code):[];class Ae extends Error{}let je={forbidden:[`لا تملك صلاحية تنفيذ هذا الإجراء.`,`You do not have permission for this action.`],invalid:[`البيانات المدخلة غير مكتملة أو غير صحيحة.`,`The data entered is incomplete or not valid.`],bad_password:[`رمز الحماية غير صحيح.`,`The security code is not correct.`],bad_tcode:[`رمز دخول المعلمين غير صحيح. اطلبه من معلم التربية الخاصة.`,`The teacher sign-in code is not correct. Ask the special education teacher for it.`],too_many:[`محاولات دخول خاطئة كثيرة. انتظر 15 دقيقة ثم حاول مرة أخرى.`,`Too many wrong sign-in attempts. Wait 15 minutes and try again.`],bad_code:[`رمز الدخول غير صحيح. تواصل مع معلم التربية الخاصة.`,`The access code is not correct. Contact the special education teacher.`],name_required:[`اكتب اسمك ليظهر في سجل الإجراءات.`,`Type your name so it appears in the action log.`],title_required:[`اكتب عنوان الشراكة.`,`Type the partnership title.`],not_approved:[`لم يعتمد معلم التربية الخاصة هذه الشراكة بعد.`,`The special education teacher has not approved this partnership yet.`],photos_required3:[`مطلوب 3 صور لما نُفّذ مع الطالب.`,`3 photos of what was done with the student are required.`],already_done:[`هذه الشراكة نُفّذت بالفعل.`,`This partnership has already been carried out.`],exam_taken:[`رفع معلم آخر اختبار هذه المادة لهذا الطالب في هذا الفصل.`,`Another teacher already uploaded this subject’s exam for this student this semester.`],exam_dup:[`سبق أن رفعت اختبار هذه المادة لهذا الصف والشعبة في هذا الفصل. استخدم «إعادة رفع الاختبار» من سجل الاختبارات.`,`You already uploaded this subject’s exam for this class and semester. Use “Re-upload exam” in the exam log.`],exam_missing:[`هذا الاختبار غير موجود.`,`This exam no longer exists.`],not_revision:[`إعادة الرفع متاحة فقط بعد طلب التعديل.`,`Re-upload is only available after a revision request.`],comment_required:[`اكتب الملاحظات والتعديلات المطلوبة قبل الإرسال.`,`Write the required comments and changes before sending.`],file_type:[`نوع الملف غير مدعوم أو أن محتواه لا يطابق نوعه.`,`The file type is not supported, or its content does not match its type.`],file_large:[`حجم الملف أكبر من الحد المسموح (20 ميجابايت).`,`The file is larger than the 20 MB limit.`],file_empty:[`الملف فارغ.`,`The file is empty.`],file_missing:[`الملف غير متاح حاليًا.`,`The file is not available right now.`],file_incomplete:[`لم يكتمل رفع الملف. حاول مرة أخرى.`,`The upload did not finish. Try again.`],teacher_dup:[`هذا الاسم موجود في القائمة.`,`This name is already in the list.`],student_missing:[`الطالب غير موجود.`,`The student was not found.`],survey_done:[`سبق إرسال الاستبيان لهذا الفصل.`,`The survey was already sent for this semester.`],survey_closed:[`استبيان هذا الفصل غير متاح حاليًا.`,`This semester’s survey is not open.`],survey_incomplete:[`أجب عن جميع الأسئلة قبل الإرسال.`,`Answer every question before sending.`],already_approved:[`سبق اعتماد هذه المشاركة.`,`This submission was already approved.`],sped_not_configured:[`لم تُضبط كلمة مرور معلم التربية الخاصة على الخادم بعد (SPED_PASSWORD).`,`The special education password has not been set on the server yet (SPED_PASSWORD).`],photos_required:[`مطلوب صورتان لإرسال النشاط.`,`2 photos are required to send the activity.`],pdf_unavailable:[`تعذّر إنشاء ملف PDF على الخادم: لا يتوفر متصفح للطباعة.`,`The PDF could not be created on the server: no browser is available for printing.`],sped_pw_setup:[`اختر كلمة مرور من 6 أحرف على الأقل.`,`Choose a password of at least 6 characters.`],sped_pw_missing:[`لم تُحدَّد كلمة مرور معلمي التربية الخاصة بعد.`,`The special education password has not been set yet.`],quota_exceeded:[`امتلأت مساحة التخزين. احذف بعض البيانات أو الملفات القديمة.`,`Storage is full. Remove some old data or files.`],confirm_word:[`اكتب كلمة «حذف» أو DELETE للتأكيد.`,`Type DELETE (or «حذف») to confirm.`],read_only:[`صلاحيتك على هذه الصفحة للقراءة فقط. اطلب من مالك المنصة صلاحية «مساهم».`,`You have read-only access to this page. Ask the platform owner for Contributor access.`],unauthorized:[`انتهت الجلسة. سجّل الدخول من جديد.`,`Your session ended. Please sign in again.`]};function Me(){D=null,d.del(`session`),ct=null,Pe=``,ve.forEach(e=>E[e]=new Map),Wt.length=0,X(),qt(`home`),Le()}function F(e){let t=e&&e.code,n=e instanceof Ae?e.message:t&&je[t]?p(je[t][0],je[t][1]):p(`تعذّر الحفظ. تحقق من الاتصال وحاول مرة أخرى.`,`Could not save. Check your connection and try again.`);Ut(m(n),`err`),!(e instanceof Ae)&&!(t&&je[t])&&console.error(e),t===`unauthorized`&&D&&Me()}let Ne=(t,n)=>e(t,n),Pe=``;function Fe(e,t){let n=JSON.stringify(e.cols);if(n===Pe)return!1;Pe=n;for(let t of ve){let n=new Map;(e.cols[t]||[]).forEach(e=>n.set(e.id,e)),E[t]=n,ye[t]=!0}return D&&D.role===`p`&&!D.name&&ke()[0]&&(D.name=p(`ولي أمر `,`Parent of `)+ke()[0].name,d.set(`session`,D)),lt(t),!0}async function Ie(e){if(D)try{let t=await Ne(`sync`);we=!1,Fe(t,e)&&Kt()}catch(e){e&&e.code===`unauthorized`?Me():ye.students||(we=!0,$())}}async function I(e,t){let n=await Ne(e,t);return await Ie(),n}async function Le(){try{let e=await Ne(`publicInfo`);if(D)return;let t=new Map;e.teachers.forEach(e=>t.set(e.id,e)),E.teachers=t,ye.teachers=!0,E.settings=new Map([[`main`,{id:`main`,...e.settings}]]),$()}catch{}}function Re(){setInterval(()=>{D&&document.visibilityState!==`hidden`&&Ie()},e.pollMs||5e3),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&Ie()}),window.addEventListener(`focus`,()=>Ie())}let ze={pdf:`application/pdf`,png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,webp:`image/webp`,docx:`application/vnd.openxmlformats-officedocument.wordprocessingml.document`,pptx:`application/vnd.openxmlformats-officedocument.presentationml.presentation`,xlsx:`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`},Be=e=>[`png`,`jpg`,`jpeg`,`webp`].includes(e.ext),Ve=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(`,`)[1]),r.onerror=n,r.readAsDataURL(e)});async function He(t,n,r){let i=(t.name.split(`.`).pop()||``).toLowerCase();if(!n.includes(i))throw new Ae(p(`نوع الملف غير مدعوم. الأنواع المسموحة: `,`File type not supported. Allowed types: `)+n.join(`، `).toUpperCase());if(!t.size)throw new Ae(p(`الملف فارغ.`,`The file is empty.`));if(t.size>20971520)throw new Ae(p(`حجم الملف أكبر من الحد المسموح (20 ميجابايت).`,`The file is larger than the 20 MB limit.`));if(e.storeFile)return e.storeFile(t,r);let a=await Ne(`fileBegin`,{name:t.name,size:t.size,kind:r});for(let e=0;e<a.parts;e++)await Ne(`fileChunk`,{id:a.id,i:e,b64:await Ve(t.slice(e*a.chunk,(e+1)*a.chunk))});return a.id}async function Ue(t){if(e.getBlob)return e.getBlob(t);let n=[];for(let e=0;e<t.n;e++){let r=await Ne(`fileGet`,{id:t.ref,i:e}),i=atob(r.b64),a=new Uint8Array(i.length);for(let e=0;e<i.length;e++)a[e]=i.charCodeAt(e);n.push(a)}return new Blob(n,{type:ze[t.ext]||`application/octet-stream`})}async function We(e,t){if(be)try{await be.save({filename:e,data:t})}catch(e){(!e||e.code!==`declined`)&&Ut(p(`تعذّر تنزيل الملف في هذا العرض.`,`The file could not be downloaded in this view.`),`err`)}else try{let n=document.createElement(`a`);n.href=URL.createObjectURL(t instanceof Blob?t:new Blob([t])),n.download=e,document.body.appendChild(n),n.click(),n.remove()}catch{Ut(p(`تعذّر تنزيل الملف.`,`The file could not be downloaded.`),`err`)}}async function Ge(e){Ut(p(`جارٍ تجهيز الملف…`,`Preparing the file…`));try{await We(e.name,await Ue(e))}catch{Ut(p(`الملف غير متاح حاليًا.`,`The file is not available right now.`),`err`)}}async function Ke(e,t){let n=e=>{let n=document.getElementById(t);return n&&(n.innerHTML=e),n};n(`<p class="mut">${p(`جارٍ تحميل الملف…`,`Loading the file…`)}</p>`);try{if(Be(e)&&e.kind===`asset`){n(`<img alt="" src="/_blob/${m(e.ref)}">`);return}let r=await Ue(e);if(Be(e)){let t=n(`<img alt="">`);t&&(t.firstChild.src=`data:`+ze[e.ext]+`;base64,`+await Ve(r));return}if(e.ext===`pdf`&&window.pdfjsLib){try{window.pdfjsLib.GlobalWorkerOptions.workerSrc=`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`}catch{}let e=await window.pdfjsLib.getDocument({data:await r.arrayBuffer()}).promise,i=n(``);if(!i)return;let a=Math.min(e.numPages,40);for(let n=1;n<=a;n++){let r=await e.getPage(n),a=r.getViewport({scale:1.5}),o=document.createElement(`canvas`);if(o.width=a.width,o.height=a.height,!document.getElementById(t))return;i.appendChild(o),await r.render({canvasContext:o.getContext(`2d`),viewport:a}).promise}e.numPages>a&&i.insertAdjacentHTML(`beforeend`,`<p class="mut">${p(`عُرضت أول 40 صفحة. نزّل الملف لعرضه كاملًا.`,`First 40 pages shown. Download the file to see all of it.`)}</p>`);return}if(e.ext===`docx`&&window.mammoth){let e=await window.mammoth.extractRawText({arrayBuffer:await r.arrayBuffer()}),t=n(`<p class="mut sm">${p(`معاينة نصية لملف Word. نزّل الملف لمشاهدة التنسيق والصور.`,`Text preview of the Word file. Download it to see layout and images.`)}</p><pre></pre>`);t&&(t.querySelector(`pre`).textContent=e.value||``);return}n(`<p class="mut">${p(`المعاينة غير متاحة لهذا الملف هنا. استخدم زر التنزيل.`,`Preview is not available for this file here. Use the download button.`)}</p>`)}catch{n(`<p class="mut">${p(`تعذّر عرض الملف. جرّب تنزيله.`,`The file could not be displayed. Try downloading it.`)}</p>`)}}function qe(e){return new Promise(t=>{let n=new Image,r=URL.createObjectURL(e);n.onload=()=>{let i=Math.min(1,1400/Math.max(n.width,n.height)),a=document.createElement(`canvas`);a.width=Math.round(n.width*i),a.height=Math.round(n.height*i),a.getContext(`2d`).drawImage(n,0,0,a.width,a.height),URL.revokeObjectURL(r),a.toBlob(n=>t(n?new File([n],e.name.replace(/\.\w+$/,``)+`.jpg`,{type:`image/jpeg`}):e),`image/jpeg`,.82)},n.onerror=()=>{URL.revokeObjectURL(r),t(e)},n.src=r})}let Je=null;function Ye(){try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Je||=new e,Je.state===`suspended`&&Je.resume()}catch{}}function Xe(e){if(!k.sound)return;Ye();let t=Je;if(t)for(let n=0;n<e;n++)[880,1318.5].forEach((e,r)=>{let i=t.currentTime+n*.7+r*.18,a=t.createOscillator(),o=t.createGain();a.type=`sine`,a.frequency.value=e,o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.35,i+.02),o.gain.exponentialRampToValueAtTime(1e-4,i+.45),a.connect(o).connect(t.destination),a.start(i),a.stop(i+.5)})}function Ze(e){k.voice&&e&&(xe?xe.speak(e,{language:f}).catch(()=>Qe(e)):Qe(e))}function Qe(e){try{if(!(`speechSynthesis`in window))return;let t=new SpeechSynthesisUtterance(e);t.lang=f===`ar`?`ar-SA`:`en-GB`,t.rate=.95,window.speechSynthesis.cancel(),window.speechSynthesis.speak(t)}catch{}}let $e={radio:[`إذاعة مدرسية`,`School radio`,`blue`],project:[`مشروع`,`Project`,`violet`],support:[`حصة دعم`,`Support lesson`,`green`],competition:[`مسابقة (داخلية أو خارجية)`,`Competition (internal or external)`,`amber`],trip:[`رحلة`,`Trip`,`orange`],exhibition:[`معرض`,`Exhibition`,`blue`],event:[`فعالية`,`Event`,`green`],other:[`أخرى`,`Other`,`gray`]},et={new:[`بانتظار موافقة التربية الخاصة`,`Awaiting special education approval`,`amber`],approved:[`معتمدة — بانتظار التنفيذ`,`Approved — to be carried out`,`blue`],declined:[`معتذر عنها`,`Declined`,`red`],done:[`منفذة`,`Carried out`,`green`]},tt={radio:`snd`,project:`form`,support:`hand`,competition:`award`,trip:`out`,exhibition:`eye`,event:`heart`,other:`plus`},nt=(e,t)=>e===`other`?t||C($e,`other`):C($e,e)+(t?` — `+t:``);function rt(e){let t=e.p||{},n=t.subject?v(t.subject):``,r=t.sem?b(t.sem):``,i=t.grade?y(t.grade,t.section):``,a=t.teacher||e.by||``,o=t.student?N(t.student):``,s=t.pt?nt(t.pt,t.title):``;switch(e.type){case`part_new`:return[p(`طلب شراكة جديد`,`New partnership request`),p(`${a} يطلب مشاركة ${o} في: ${s} — ${h(t.date)}`,`${a} asks for ${o} to take part in: ${s} — ${h(t.date)}`)];case`part_cancel`:return[p(`سحب طلب شراكة`,`Partnership request withdrawn`),p(`سحب ${a} طلب مشاركة ${o} في: ${s}`,`${a} withdrew the request for ${o}: ${s}`)];case`part_status`:return[p(`تحديث على طلب الشراكة`,`Update on your partnership request`),p(`${s} — ${o}: ${C(et,t.status)}${t.comment?` — `+t.comment:``}`,`${s} — ${o}: ${C(et,t.status)}${t.comment?` — `+t.comment:``}`)];case`part_done`:return D&&D.role===`p`?[p(`مشاركة جديدة لابنك`,`Your child took part`),p(`شارك ${o} في: ${s} — ${h(t.date)}. اطّلع على الصور في «مشاركات ابني».`,`${o} took part in: ${s} — ${h(t.date)}. See the photos under “My child’s participation”.`)]:[p(`تنفيذ شراكة`,`Partnership carried out`),p(`نفّذ ${a} مشاركة ${o} في: ${s} ورفع الصور`,`${a} carried out ${o}’s participation in: ${s} and uploaded the photos`)];case`sched_new`:return[p(`جدولة اختبار جديدة`,`New exam schedule`),p(`${a} جدول ${x(t.xt)} في ${n} — ${i} بتاريخ ${h(t.date)}`,`${a} scheduled ${x(t.xt)} in ${n} — ${i} on ${h(t.date)}`)];case`sched_edit`:return[p(`تعديل على جدولة اختبار`,`Exam schedule edited`),p(`عدّل ${a} جدولة ${x(t.xt)} في ${n} — ${i}، التاريخ ${h(t.date)}`,`${a} edited the schedule for ${x(t.xt)} in ${n} — ${i}, date ${h(t.date)}`)];case`sched_del`:return[p(`حذف جدولة اختبار`,`Exam schedule deleted`),p(`حذف ${a} جدولة ${x(t.xt)} في ${n} — ${i} بتاريخ ${h(t.date)}`,`${a} deleted the schedule for ${x(t.xt)} in ${n} — ${i} on ${h(t.date)}`)];case`sched_status`:return[p(`تحديث على جدولتك`,`Update on your schedule`),p(`${x(t.xt)} في ${n} — ${i}: ${C(fe,t.status)}`,`${x(t.xt)} in ${n} — ${i}: ${C(fe,t.status)}`)];case`exam_new`:return[p(`اختبار نهاية فصل جديد`,`New end-of-semester exam`),p(`رفع ${a} اختبار ${n} — ${r} — ${i}`,`${a} uploaded the ${n} exam — ${r} — ${i}`)];case`exam_reup`:return[p(`نسخة معدلة من اختبار`,`Revised exam uploaded`),p(`أعاد ${a} رفع اختبار ${n} — ${r} — ${i} بعد التعديل`,`${a} re-uploaded the ${n} exam — ${r} — ${i} after revision`)];case`exam_status`:return[p(`تحديث على اختبارك`,`Update on your exam`),p(`اختبار ${n} — ${r} — ${i}: ${C(S,t.status)}`,`${n} exam — ${r} — ${i}: ${C(S,t.status)}`)+(t.comment?p(` — الملاحظات: `,` — Comments: `)+t.comment:``)];case`exam_deleted`:return[p(`حُذف اختبارك`,`Your exam was removed`),p(`حذف معلم التربية الخاصة اختبار ${n} — ${r} — ${i}`,`The special education teacher removed the ${n} exam — ${r} — ${i}`)];case`memo_new`:return[p(`مذكرة مراجعة جديدة`,`New review notes`),p(`رفع ${a} مذكرة ${n} للطالب ${o}${r?` — `+r:``}`,`${a} uploaded ${n} notes for ${o}${r?` — `+r:``}`)];case`memo_ok`:return[p(`مذكرة مراجعة جديدة لابنك`,`New review notes for your child`),p(`أتيحت مذكرة ${n} للطالب ${o}${r?` — `+r:``}`,`${n} notes are now available for ${o}${r?` — `+r:``}`)];case`req_new`:return[p(`طلب دعم فوري`,`Instant support request`),p(`${C(pe,t.rt)} للطالب ${o} من ${a}`,`${C(pe,t.rt)} for ${o} from ${a}`)+(t.note?` — `+t.note:``)];case`req_status`:return[p(`تحديث على طلب الدعم`,`Update on your support request`),p(`${C(pe,t.rt)} — ${o}: ${C(me,t.status)}`,`${C(pe,t.rt)} — ${o}: ${C(me,t.status)}`)];case`act_new`:return[p(`نشاط أسري جديد`,`New family activity`),p(`أُضيف نشاط «${t.title}» — آخر موعد ${h(t.due)}`,`Activity “${t.title}” was added — due ${h(t.due)}`)];case`survey_open`:return[p(`استبيان الرضا متاح`,`Satisfaction survey is open`),p(`استبيان ${r} متاح الآن للإجابة`,`The ${r} survey is now open`)];case`remind`:return[p(`تذكير`,`Reminder`),p(`لديك أنشطة أو استبيان لم تُستكمل بعد. نشكر تعاونكم.`,`You have activities or a survey still to complete. Thank you for your cooperation.`)];case`act_sub`:return[p(`مشاركة نشاط جديدة`,`New activity submission`),p(`أرسل ولي أمر الطالب ${o} صور نشاط «${t.title}»`,`The parent of ${o} sent photos for “${t.title}”`)];case`survey_done`:return[p(`استبيان مكتمل`,`Survey completed`),p(`أكمل ولي أمر الطالب ${o} استبيان ${r}`,`The parent of ${o} completed the ${r} survey`)];case`act_rev`:return[t.status===`approved`?p(`تم اعتماد مشاركتك`,`Your submission was approved`):p(`مطلوب استكمال النشاط`,`Activity needs completing`),p(`نشاط «${t.title}»`,`Activity “${t.title}”`)+(t.note?` — `+t.note:``)]}return[e.type,``]}let it=e=>!!D&&(D.role===`s`&&e.to===`sped`||D.role===`t`&&e.to===`t:`+D.name||D.role===`p`&&ke().some(t=>e.to===`p:`+t.id)),at=()=>[...E.notifs.values()].filter(it).sort((e,t)=>e.at<t.at?1:-1),ot=()=>`read.`+(D?D.role+`.`+(D.name||D.code):``),st=()=>{let e=d.get(ot(),``);return at().filter(t=>t.at>e).length},ct=null;function lt(e){let t=at();if(e||!ct){ct=new Set(t.map(e=>e.id));return}let n=t.filter(e=>!ct.has(e.id));if(n.forEach(e=>ct.add(e.id)),!n.length)return;Xe(n.some(e=>[`exam_new`,`exam_reup`,`req_new`,`memo_new`].includes(e.type))?2:1),n.slice(0,3).forEach(e=>{let[t,n]=rt(e);Ut(`<b>${m(t)}</b><br>${m(n)}`,``,()=>ut(e.id),9e3)});let[r,i]=rt(n[0]);Ze(r+`. `+i);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch{}Promise.resolve().then(()=>l(r,i,`/`)).catch(()=>{})}function ut(e){let t=E.notifs.get(e);O.drop=!1,t&&t.link?(qt(t.link.view,t.link.view===`memos`&&t.p&&t.p.sem?{sem:+t.p.sem,semView:`memos`}:null),t.link.open&&R[t.link.open]&&R[t.link.open]({id:t.link.id})):$()}let dt=e=>E.xrev.get(e);function L(e){return t(e,dt(e.id))}let ft=e=>e.versions[e.versions.length-1];function pt(e,t){return n(E.exams.values(),e,t)}let mt=(e,t,n)=>E.reqs.get(`${t}_${n}_${e}`),ht=(e,t,n)=>(mt(e,t,n)||{}).subjects||[];function gt(e,t,n,i){return r(e,t,n,i,E.exams.values(),dt)}function _t(e,t,n){return i(e,t,n,ht(e.id,t,n),E.exams.values(),dt)}let vt=e=>a(e,M(),ht),yt=(e,t,n,r)=>((mt(e.id,n,r)||{}).teachers||{})[t]||``,bt=e=>(E.sstat.get(e.id)||{}).status||`new`,xt=e=>(E.rstat.get(e.id)||{}).status||`new`,St=(e,t,n)=>[...E.acts.values()].filter(r=>r.active!==!1&&r.year===t&&+r.sem==+n&&(r.targets===`all`||(r.targets||[]).includes(e))).sort((e,t)=>e.at<t.at?-1:1);function Ct(e,t){let n=e.id+`_`+t,r=E.psub.get(n),i=E.arev.get(n);return r?i&&i.at>r.at?i.status:`sent`:`none`}let wt={none:[`لم يُرسل`,`Not sent`,`gray`],sent:[`تم الإرسال — بانتظار المراجعة`,`Sent — awaiting review`,`blue`],approved:[`معتمد`,`Approved`,`green`],more:[`مطلوب استكمال`,`Needs completing`,`red`]};function Tt(e,t,n){let r=St(e,t,n),i=r.filter(t=>Ct(t,e)===`approved`).length;return{total:r.length,ok:i,sent:r.filter(t=>Ct(t,e)!==`none`).length,pct:r.length?Math.round(i/r.length*100):0}}let Et=(e,t)=>E.surveys.get(`${e}_${t}`),Dt=(e,t)=>!e.targets||e.targets===`all`||e.targets.includes(String(t));function Ot(e,t,n){let r=Et(t,n);if(!r||!Dt(r,e))return`na`;let i=r.id+`_`+e,a=E.pans.get(i),o=E.sopen.get(i);return a&&!(o&&o.at>a.at)?`done`:!r.open||r.openDate&&r.openDate>ne().slice(0,10)?`closed`:`open`}let R={},z={t:{},s:{},p:{}},B=(e,t)=>O.f[e]==null?t??``:O.f[e],kt=(e,t,n)=>`<option value="${m(e)}"${String(n)===String(e)?` selected`:``}>${m(t)}</option>`;function At(e,t,n){n||={};let r=n.val==null?B(e):n.val;return`<select data-f="${e}"${n.re?` data-re="1"`:``}>${n.ph===!1?``:`<option value="">${m(n.ph||p(`اختر…`,`Choose…`))}</option>`}${t.map(([e,t])=>kt(e,t,r)).join(``)}</select>`}let V=(e,t,n)=>`<label class="f ${n||``}"><span>${m(e)}</span>${t}</label>`,jt=(e,t,n)=>`<input type="${t||`text`}" data-f="${e}" value="${m(B(e))}" placeholder="${m(n||``)}">`,Mt=(e,t)=>`<textarea data-f="${e}" placeholder="${m(t||``)}">${m(B(e))}</textarea>`,H={subj:()=>_.map(e=>[e,v(e)]),grade:()=>oe.map((e,t)=>[t+1,le(t+1)]),sec:()=>[1,2,3,4].map(e=>[e,p(`شعبة `+e,`Section `+e)]),per:()=>se.map((e,t)=>[t+1,ue(t+1)]),sem:()=>[1,2,3].map(e=>[e,b(e)]),year:()=>ce.map(e=>[e,e]),xt:()=>[`f1`,`f2`,`other`].map(e=>[e,x(e)]),teach:()=>De().map(e=>[e.name,e.name+(e.subject?` — `+e.subject:``)]),stu:()=>M().map(e=>[e.id,e.name])},U=(e,t,n)=>t.length?`<div class="tw"><table><thead><tr>${e.map(e=>`<th>${m(e)}</th>`).join(``)}</tr></thead><tbody>${t.map(e=>`<tr>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}</tbody></table></div>`:`<div class="empty">${m(n||p(`لا توجد بيانات بعد.`,`Nothing here yet.`))}</div>`,W=(e,t,n)=>(n||={},`<button class="btn ${n.cls||``}" data-act="${e}"${Object.entries(n.d||{}).map(([e,t])=>` data-${e}="${m(t)}"`).join(``)}${n.dis?` disabled`:``}>${n.ic?T(n.ic):``}${m(t)}</button>`),Nt=(e,t,n)=>`<div class="filebox"><label class="btn">${T(`up`)}${p(`اختيار ملف`,`Choose file`)}<input type="file" data-file="${e}" accept="${t}" hidden></label><span class="sm ${O.files[e]?`b`:`mut`}">${O.files[e]?m(O.files[e].name)+` (`+ie(O.files[e].size)+`)`:m(n)}</span></div>`,Pt=e=>`<div class="row"><label class="row sm"><span class="mut">${p(`العام الدراسي`,`Academic year`)}</span><select data-v="year" style="width:auto">${ce.map(e=>kt(e,e,A())).join(``)}</select></label>${e?`<label class="row sm"><span class="mut">${p(`الفصل`,`Semester`)}</span><select data-v="sem" style="width:auto">${[1,2,3].map(e=>kt(e,b(e),j())).join(``)}</select></label>`:``}</div>`,Ft=[`blue`,`green`,`amber`],It=()=>O.semView===O.view,Lt=(e,t)=>`${G(e[0],e[1],p(`اختر الفصل الدراسي أولاً.`,`Choose the semester first.`))}${Pt()}
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:6px">${[1,2,3].map(e=>{let n=Ft[e-1],r=e===Ee()&&A()===Te();return`<button data-act="semPick" data-val="${e}" style="cursor:pointer;text-align:center;border:0;border-radius:16px;padding:26px 14px;background:var(--${n}-b);color:var(--${n});border-top:6px solid var(--${n});font:inherit;display:flex;flex-direction:column;align-items:center;gap:8px;min-height:150px;justify-content:center"><span style="font-size:2.4rem;font-weight:800;line-height:1">${e}</span><span style="font-size:1.25rem;font-weight:700">${m(b(e))}</span>${r?`<span class="bd c-${n}" style="border:1px solid currentColor">${p(`الفصل الحالي`,`Current semester`)}</span>`:``}<span class="sm" style="color:var(--ink);opacity:.75">${t}</span></button>`}).join(``)}</div>`,Rt=()=>{let e=j(),t=Ft[e-1];return`<div class="row sp" style="background:var(--${t}-b);color:var(--${t});border-inline-start:6px solid var(--${t});border-radius:12px;padding:10px 14px;margin-bottom:10px"><span style="font-size:1.15rem;font-weight:800">${m(b(e))} — ${m(A())}</span>${W(`semBack`,p(`تغيير الفصل الدراسي`,`Change semester`),{cls:`s`})}</div>`};R.semPick=e=>{O.sem=+e.val,O.semView=O.view,$(),window.scrollTo(0,0)},R.semBack=()=>{O.semView=null,$(),window.scrollTo(0,0)};let zt=()=>`<div class="tabs">${[1,2,3].map(e=>`<button class="tab ${j()===e?`on`:``}" data-act="setv" data-k="sem" data-val="${e}">${p(`الفصل الدراسي ${oe[e-1]} | ${[`First`,`Second`,`Third`][e-1]} Semester`,`${[`First`,`Second`,`Third`][e-1]} Semester | الفصل الدراسي ${oe[e-1]}`)}</button>`).join(``)}</div>`,Bt=e=>`<div class="pipe">${e.map(([e,t,n,r])=>`<button class="pp ${r&&r.on?`on`:``}" style="--k:var(--${n||`line`})" data-act="${r&&r.act||`go`}"${Object.entries(r||{}).filter(([e])=>e!==`on`&&e!==`act`).map(([e,t])=>` data-${e}="${m(t)}"`).join(``)}><b>${e}</b><span>${m(t)}</span></button>`).join(``)}</div>`,Vt=e=>String(e).split(` | `)[0],G=(e,t,n)=>`<div><h1>${m(Vt(p(e,t)))}</h1>${n?`<p class="mut">${m(n)}</p>`:``}</div>`,Ht=(e,t)=>`<span class="row sm" style="gap:6px">${T(`file`)}<span class="b">${m(e.name)}</span><span class="mut">${ie(e.size)}</span>${t||``}</span>`;function Ut(e,t,n,r){let i=document.createElement(`div`);i.className=`toast `+(t||``),i.setAttribute(`role`,`status`),i.innerHTML=e,i.onclick=()=>{i.remove(),n&&n()},te(`#toasts`).appendChild(i),setTimeout(()=>i.remove(),r||(t===`err`?7e3:4500))}let K=(e,t)=>Ut(m(p(e,t)),`ok`),q=(e,t)=>Ut(m(p(e,t)),`err`),Wt=[];function J(e,t){Wt.push({fn:e,wide:t}),X()}function Y(){Wt.pop(),X()}function X(){let e=Wt[Wt.length-1],t=te(`#modal`);t.innerHTML=e?`<div class="ov" data-ov="1"><div class="md ${e.wide?`wide`:``}" role="dialog" aria-modal="true">${e.fn()}</div></div>`:``,e&&e.after&&e.after()}let Z=e=>`<div class="row sp"><h2>${m(e)}</h2><button class="btn g s" data-act="close" aria-label="${p(`إغلاق`,`Close`)}">${T(`x`)}</button></div>`;function Q(e,t,n){O.askYes=t,J(()=>`${Z(p(`تأكيد`,`Confirm`))}<p>${m(e)}</p><div class="row" style="justify-content:flex-end">${W(`close`,p(`إلغاء`,`Cancel`))}${W(`askyes`,n||p(`تأكيد`,`Confirm`),{cls:`p`})}</div>`)}R.close=Y,R.askyes=async()=>{let e=O.askYes;if(Y(),e){try{await e()}catch(e){F(e)}$()}};let Gt=!1;function Kt(){let e=document.activeElement;e&&te(`#app`).contains(e)&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)&&e.type!==`checkbox`&&e.type!==`file`?Gt=!0:$()}function qt(e,t){O.view=e,O.f={},O.files={},O.tab=null,O.st=``,O.edit=null,O.nav=!1,O.drop=!1,O.semView=null,Object.assign(O,t||{}),$(),window.scrollTo(0,0)}function $(){Gt=!1,document.documentElement.lang=f,document.documentElement.dir=f===`ar`?`rtl`:`ltr`,document.title=p(`دعم — قسم التربية الخاصة`,`Daam — Special Education Department`),te(`#app`).innerHTML=D?Qt():rn(),Jt()}function Jt(){document.querySelectorAll(`img[data-lazy]`).forEach(async e=>{let t=O.fileReg&&O.fileReg[e.dataset.lazy];if(e.removeAttribute(`data-lazy`),t)try{e.src=`data:`+ze[t.ext]+`;base64,`+await Ve(await Ue(t))}catch{}})}let Yt=()=>`<div class="lang" role="group" aria-label="Language"><button class="${f===`ar`?`on`:``}" data-act="lang" data-l="ar">AR</button><button class="${f===`en`?`on`:``}" data-act="lang" data-l="en">EN</button></div>`;R.lang=e=>{f=e.l,d.set(`lang`,f),$(),X()};let Xt={t:[[`home`,`home`,`لوحة التحكم`,`Dashboard`],[`sched`,`cal`,`جدولة الاختبارات التكوينية`,`Formative Exam Scheduling`],[`upload`,`up`,`رفع اختبارات نهاية الفصول`,`Final Exam Upload`],[`log`,`list`,`سجل الاختبارات`,`Exam Log`],[`memos`,`book`,`رفع المذكرات`,`Upload Notes`],[`support`,`hand`,`طلبات الدعم الفوري`,`Instant Support Requests`]],s:[[`home`,`home`,`لوحة التحكم`,`Dashboard`],[`support`,`hand`,`طلبات الدعم الفوري`,`Instant Support Requests`],[`incoming`,`inbox`,`جدولة الاختبارات الواردة`,`Incoming Exam Schedules`],[`reqs`,`check`,`تحديد الاختبارات المطلوبة للطلاب`,`Student Exam Requirements`],[`review`,`eye`,`مراجعة اختبارات نهاية الفصول`,`Final Exam Review`],[`memos`,`book`,`مذكرات الطلاب`,`Student Notes`],[`reports`,`chart`,`تقارير متابعة الاختبارات`,`Exam Tracking Reports`],[`archive`,`arch`,`الأرشيف الإلكتروني`,`Electronic Archive`],[`acts`,`heart`,`أنشطة أولياء الأمور`,`Parent Activities`],[`surveys`,`form`,`استبيانات رضا أولياء الأمور`,`Parent Satisfaction Surveys`],[`students`,`users`,`الطلاب وأولياء الأمور`,`Students & Parents`],[`teachers`,`users`,`المعلمون`,`Teachers`],[`settings`,`gear`,`الإعدادات`,`Settings`]],p:[[`home`,`home`,`الرئيسية`,`Home`],[`acts`,`heart`,`أنشطة أسرتي`,`My Family Activities`],[`survey`,`form`,`استبيان رضا ولي الأمر`,`Parent Satisfaction Survey`],[`memos`,`book`,`مذكرات المراجعة`,`Review Notes`],[`cert`,`award`,`شهادة الشكر والتقدير`,`Certificate of Appreciation`]]};function Zt(e){return D.role===`s`?e===`support`?[...E.requests.values()].filter(e=>xt(e)===`new`).length:e===`partner`?[...E.partners.values()].filter(e=>e.status===`new`).length:e===`incoming`?[...E.schedules.values()].filter(e=>bt(e)===`new`).length:e===`review`?pt().filter(e=>[`awaiting`,`resub`].includes(L(e))).length:e===`acts`?[...E.psub.values()].filter(e=>{let t=E.acts.get(e.actId);return t&&Ct(t,e.studentId)===`sent`}).length:0:0}function Qt(){let e=D.role,t=z[e][O.view]||z[e].home,n=st(),r=e===`t`?p(`معلم التعليم العام`,`General education teacher`):e===`s`?p(`معلم التربية الخاصة`,`Special education teacher`):p(`ولي الأمر`,`Parent`),i;if(!ye.students||!ye.settings)i=`<div class="empty">${we?p(`تعذّر الوصول إلى البيانات حتى الآن. سيُعاد المحاولة تلقائيًا.`,`The data cannot be reached yet. Retrying automatically.`):p(`جارٍ تحميل البيانات…`,`Loading data…`)}</div>`;else try{i=t()}catch(e){console.error(e),i=`<div class="empty">${p(`حدث خطأ في عرض هذه الصفحة.`,`This page could not be displayed.`)}</div>`}return`<div class="shell">
  <aside class="side ${O.nav?`open`:``}"><div class="brandx"><div class="bx-mark" aria-hidden="true">دعم</div><div><div class="bx-t">${p(`مجمع زايد التعليمي`,`Zayed Education Complex`)}</div><div class="bx-t2">${p(`سهيلة`,`Suhaila`)}</div><div class="bx-s">${p(`قسم التربية الخاصة`,`Special Education Department`)}</div></div></div>
  <div class="dept">${p(`منصة دعم`,`Daam Platform`)}<small>${m(r)}</small></div>
  ${Xt[e].map(([e,t,n,r])=>{let i=Zt(e);return`<button class="nv ${O.view===e?`on`:``}" data-act="go" data-view="${e}">${T(t)}<span>${m(p(n,r))}</span>${i?`<em>${i}</em>`:``}</button>`}).join(``)}
  <div style="margin-top:auto;padding-top:14px">${W(`logout`,p(`تسجيل الخروج`,`Sign out`),{cls:`g`,ic:`out`})}</div></aside>
  ${O.nav?`<div class="scrim" data-act="nav"></div>`:``}
  <div><header class="top"><button class="btn g s burger" data-act="nav" aria-label="${p(`القائمة`,`Menu`)}">${T(`menu`)}</button>
  <div class="grow"><div class="b" style="line-height:1.3">${m(D.name)}</div><div class="xs mut">${m(r)}${Ce?` — `+p(`وضع محلي: البيانات لا تُحفظ`,`local mode: data is not saved`):``}</div></div>
  ${Yt()}<button class="btn g s" data-act="sound" title="${p(`الصوت والنطق`,`Sound and voice`)}" aria-label="${p(`الصوت والنطق`,`Sound and voice`)}">${T(k.sound?`snd`:`mute`)}</button>
  <button class="btn g s bell" data-act="drop" aria-label="${p(`الإشعارات`,`Notifications`)}">${T(`bell`)}${n?`<em>${n}</em>`:``}</button>
  ${O.drop?`<div class="drop">${$t(30)||`<p class="mut" style="padding:16px">${p(`لا توجد إشعارات.`,`No notifications.`)}</p>`}</div>`:``}</header>
  <main class="main">${i}</main></div></div>`}function $t(e){let t=O.readAt||d.get(ot(),``);return at().slice(0,e).map(e=>{let[n,r]=rt(e);return`<button class="ni ${e.at>t?`un`:``}" data-act="notif" data-id="${e.id}"><span class="b sm">${m(n)}</span><br><span class="sm">${m(r)}</span><br><span class="xs mut">${g(e.at)}</span></button>`}).join(``)}R.go=e=>qt(e.view,e.st?{st:e.st}:null),R.nav=()=>{O.nav=!O.nav,$()},R.drop=()=>{O.drop=!O.drop,O.drop&&(O.readAt=d.get(ot(),``),d.set(ot(),ne())),$()},R.notif=e=>ut(e.id),R.sound=()=>{Ye(),k.sound||Promise.resolve().then(()=>c()).catch(()=>{}),k.sound=!k.sound,k.voice=k.sound,d.set(`prefs`,k),k.sound?(Xe(1),K(`تم تشغيل التنبيه الصوتي والنطق.`,`Sound and voice alerts are on.`)):K(`تم إيقاف الصوت والنطق.`,`Sound and voice alerts are off.`),$()},R.setv=e=>{O[e.k]=e.val,O.edit=null,$()},R.logout=async()=>{try{await Ne(`logout`)}catch{}Me()},R.dl=()=>{O.pv&&Ge(O.pv)},R.viewfile=e=>{let t=O.fileReg&&O.fileReg[e.k];t&&nn(t)};function en(e){O.fileReg=O.fileReg||{};let t=e.ref;return O.fileReg[t]=e,t}let tn=e=>{let t=en(e);return`${W(`viewfile`,p(`معاينة`,`Preview`),{cls:`s`,ic:`eye`,d:{k:t}})}${W(`dlfile`,p(`تنزيل`,`Download`),{cls:`s`,ic:`dl`,d:{k:t}})}`};R.dlfile=e=>{let t=O.fileReg&&O.fileReg[e.k];t&&Ge(t)};function nn(e){O.pv=e,J(()=>`${Z(e.name)}<div class="pv" id="pv"></div><div class="row" style="justify-content:flex-end">${W(`dl`,p(`تنزيل الملف`,`Download file`),{ic:`dl`})}</div>`,!0),Ke(e,`pv`)}function rn(){let e=B(`tname`)===`__other`;return`<div class="login"><div class="row sp"><span></span>${Yt()}</div>
  <div class="lhead"><img src="${o}" alt="${p(`مجمع زايد التعليمي – سهيلة`,`Zayed Education Complex – Suhaila`)}"></div>
  <div style="text-align:center"><div class="bigname">${p(`دعم`,`Daam`)}</div><h2>${p(`قسم التربية الخاصة`,`Special Education Department`)}</h2>
  <p class="mut">${p(`منصة موحدة تربط معلمي التعليم العام ومعلم التربية الخاصة وأولياء الأمور.`,`One platform connecting general education teachers, the special education teacher and parents.`)}</p></div>
  ${Ce?`<div class="note">${p(`قاعدة البيانات المشتركة غير متاحة في هذا العرض؛ تعمل المنصة مؤقتًا بدون حفظ.`,`The shared database is not available in this view; the platform is running without saving.`)}</div>`:``}
  <div class="roles">
  <div class="card role col" style="--k:var(--blue)"><h2>${p(`معلم التعليم العام`,`General education teacher`)}</h2><p class="mut sm">${p(`جدولة الاختبارات، رفع اختبارات نهاية الفصل والمذكرات، ومتابعة حالتها.`,`Schedule exams, upload final exams and notes, and follow their status.`)}</p>
  ${V(p(`اسم المعلم`,`Teacher name`),`<select data-f="tname" data-re="1"><option value="">${ye.teachers?p(`اختر اسمك…`,`Choose your name…`):p(`جارٍ التحميل…`,`Loading…`)}</option>${De().map(e=>kt(e.name,e.name+(e.subject?` — `+e.subject:``),B(`tname`))).join(``)}${kt(`__other`,p(`اسمي غير موجود في القائمة`,`My name is not in the list`),B(`tname`))}</select>`)}
  ${e?V(p(`اكتب اسمك الثلاثي`,`Type your full name`),jt(`tname2`)):``}${V(p(`رمز دخول المعلمين`,`Teacher sign-in code`),`<input type="password" inputmode="numeric" class="ltr" data-f="tcode" autocomplete="off" value="${m(B(`tcode`))}">`)}${W(`loginT`,p(`دخول المعلم`,`Enter as teacher`),{cls:`p`})}</div>
  <div class="card role col" style="--k:var(--pri)"><h2>${p(`معلم التربية الخاصة`,`Special education teacher`)}</h2><p class="mut sm">${p(`إدارة الطلاب ومتطلباتهم، مراجعة الاختبارات، التقارير، وأنشطة أولياء الأمور.`,`Manage students and requirements, review exams, reports and parent activities.`)}</p>
  ${Se?V(p(`اسمك كما يظهر في السجلات`,`Your name as shown in records`),`<input type="text" data-f="sname" value="${m(B(`sname`,d.get(`sname`,``)))}">`)+V(p(`رمز الحماية`,`Security code`),`<input type="password" class="ltr" data-f="spw" autocomplete="off" value="${m(B(`spw`))}">`)+(s&&!ee?`<p class="xs mut">${p(`لم تُحدَّد كلمة مرور بعد: أول كلمة مرور تُدخلها (6 أحرف على الأقل) تصبح كلمة مرور معلمي التربية الخاصة، ويمكن تغييرها من الإعدادات.`,`No password has been set yet: the first password you enter (at least 6 characters) becomes the special education password. You can change it in Settings.`)}</p>`:``)+W(`loginS`,p(`دخول معلم التربية الخاصة`,`Enter as special education teacher`),{cls:`p`}):`<div class="note">${p(`هذه الواجهة متاحة لمالك المنصة ومن يمنحه صلاحية «محرر» فقط.`,`This interface is open only to the platform owner and people given the Editor role.`)}</div>`}</div>
  <div class="card role col" style="--k:var(--gold)"><h2>${p(`ولي الأمر`,`Parent`)}</h2><p class="mut sm">${p(`أنشطة الأسرة، استبيان الرضا، ومذكرات المراجعة الخاصة بأبنائك.`,`Family activities, the satisfaction survey and your children’s review notes.`)}</p>
  ${V(p(`رمز الدخول الذي استلمته من معلم التربية الخاصة`,`Access code you received from the special education teacher`),`<input type="text" inputmode="numeric" class="ltr" data-f="pcode" value="${m(B(`pcode`))}">`)}${W(`loginP`,p(`دخول ولي الأمر`,`Enter as parent`),{cls:`p`})}</div>
  </div></div>`}async function an(e){try{let t=await Ne(`login`,e);D={role:t.session.role,name:t.session.name,code:t.session.code},d.set(`session`,D),ct=null,Pe=``,Ye(),D.role===`s`&&(ee=!0),await Ie(!0),qt(`home`)}catch(e){F(e)}}R.loginT=()=>{let e=B(`tname`);if(e===`__other`&&(e=String(B(`tname2`)).trim().replace(/\s+/g,` `)),!e||e.length<3)return q(`اختر اسمك من القائمة أو اكتبه.`,`Choose your name from the list or type it.`);let t=String(B(`tcode`)||``).trim();return t?an({role:`t`,name:e,password:t}):q(`اكتب رمز دخول المعلمين.`,`Type the teacher sign-in code.`)},R.loginS=()=>{let e=String(B(`sname`)||d.get(`sname`,``)).trim();return e.length<3?q(`اكتب اسمك ليظهر في سجل الإجراءات.`,`Type your name so it appears in the action log.`):(d.set(`sname`,e),an({role:`s`,name:e,password:String(B(`spw`))}))},R.loginP=()=>{let e=String(B(`pcode`)).trim();return e?an({role:`p`,code:e}):q(`رمز الدخول غير صحيح. تواصل مع معلم التربية الخاصة.`,`The access code is not correct. Contact the special education teacher.`)};let on=e=>[...E.schedules.values()].filter(t=>t.teacher===D.name&&(!e||t.year===e)),sn=e=>pt(e).filter(e=>e.teacher===D.name);z.t.home=()=>{let e=A(),t=sn(e),n=e=>t.filter(t=>e===`revision`?[`revision`,`resub`].includes(L(t)):L(t)===e).length,r=$t(6);return`${G(`لوحة التحكم`,`Dashboard`,p(`مرحبًا، `,`Welcome, `)+D.name)}${Pt()}
  ${ln()}
  ${Bt([[on(e).length,p(`اختبارات جدولتها`,`Exams scheduled`),`gold`,{view:`sched`}],[t.length,p(`اختبارات رفعتها`,`Exams uploaded`),`pri`,{view:`log`,st:`all`}],[n(`received`),p(`تم استلامها`,`Received`),`blue`,{view:`log`,st:`received`}],[n(`review`),p(`قيد المراجعة`,`Under review`),`violet`,{view:`log`,st:`review`}],[n(`revision`),p(`تحتاج إلى تعديل`,`Need revision`),`red`,{view:`log`,st:`revision`}],[n(`ready`),p(`جاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`),`green`,{view:`log`,st:`ready`}]])}
  <div class="row">${W(`go`,p(`جدولة اختبار تكويني`,`Schedule a formative exam`),{cls:`p`,ic:`cal`,d:{view:`sched`}})}${W(`go`,p(`رفع اختبار نهاية الفصل`,`Upload a final exam`),{ic:`up`,d:{view:`upload`}})}${W(`go`,p(`رفع مذكرة لطالب`,`Upload notes for a student`),{ic:`book`,d:{view:`memos`}})}</div>
  <div class="card"><h2>${p(`آخر الإشعارات والتحديثات`,`Latest notifications and updates`)}</h2>${r?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${r}</div>`:`<p class="mut">${p(`ستظهر هنا تحديثات معلم التربية الخاصة على اختباراتك وجدولاتك.`,`Updates from the special education teacher on your exams and schedules will appear here.`)}</p>`}</div>`};function cn(){let e=Te(),t=Ee(),n=[],r=new Date().toISOString().slice(0,10),i=new Date(Date.now()+6048e5).toISOString().slice(0,10);return sn(e).filter(e=>L(e)===`revision`).forEach(e=>n.push({k:`orange`,ic:`edit`,t:p(`عدّل الاختبار وأعد رفعه: `,`Revise and re-upload the exam: `)+v(e.subject)+` — `+P(e),b:W(`reup`,p(`إعادة الرفع`,`Re-upload`),{cls:`s p`,ic:`up`,d:{id:e.id}})})),M().filter(e=>e.active!==!1).forEach(r=>ht(r.id,e,t).forEach(i=>{yt(r,i,e,t)!==D.name||gt(r,i,e,t)||n.push({k:`gold`,ic:`up`,t:p(`ارفع اختبار نهاية الفصل: `,`Upload the final exam: `)+v(i)+` — `+r.name+` (`+b(t)+`)`,b:W(`todoUp`,p(`رفع`,`Upload`),{cls:`s p`,ic:`up`,d:{sid:r.id,sj:i,sem:t}})})})),M().filter(e=>e.active!==!1).forEach(r=>gn(r.id,e).forEach(i=>{hn(r.id,e)&&_n(r.id,i,e,t)===D.name&&!mn(r.id,i,e,t)&&n.push({k:`violet`,ic:`book`,t:p(`ارفع مذكرة المراجعة: `,`Upload the review notes: `)+v(i)+` — `+r.name+` (`+b(t)+`)`,b:W(`memoOpen`,p(`رفع`,`Upload`),{cls:`s p`,ic:`up`,d:{sid:r.id,sj:i,sem:t}})})})),[...E.partners.values()].filter(e=>e.status===`approved`).sort((e,t)=>e.date<t.date?-1:1).forEach(e=>n.push({k:`green`,ic:`users`,t:p(`نفّذ الشراكة وارفع 3 صور: `,`Carry out the partnership and upload 3 photos: `)+nt(e.type,e.title)+` — `+N(e.studentId)+` — `+h(e.date),b:W(`partDoneOpen`,p(`رفع الصور`,`Upload photos`),{cls:`s p`,ic:`up`,d:{id:e.id}})})),on(e).filter(e=>e.date>=r&&e.date<=i).sort((e,t)=>e.date<t.date?-1:1).forEach(e=>n.push({k:`blue`,ic:`cal`,t:p(`اختبار تكويني قادم: `,`Upcoming formative exam: `)+v(e.subject)+` — `+y(e.grade,e.section)+` — `+h(e.date)+` — `+C(fe,bt(e)),b:W(`go`,p(`فتح`,`Open`),{cls:`s`,d:{view:`sched`}})})),n}function ln(){let e=cn();return`<div class="card"><h2>${p(`مطلوب منك الآن`,`Required from you now`)}${e.length?` <span class="bd c-amber">${e.length}</span>`:``}</h2>${e.length?`<div class="col" style="gap:8px">${e.map(e=>`<div class="row sp" style="border:1px solid var(--line);border-inline-start:4px solid var(--${e.k});border-radius:10px;padding:8px 12px"><span class="row" style="gap:8px">${T(e.ic)}<span>${m(e.t)}</span></span>${e.b}</div>`).join(``)}</div>`:`<p class="mut">${p(`لا يوجد ما يتطلب إجراءً منك الآن. ستظهر هنا الاختبارات المطلوبة منك وطلبات التعديل والاختبارات التكوينية القريبة.`,`Nothing needs your action right now. Exams assigned to you, revision requests and upcoming formative exams will appear here.`)}</p>`}</div>`}R.todoUp=e=>{qt(`upload`,{sem:+e.sem,semView:`upload`}),R.xUpOpen({sid:e.sid,sj:e.sj})},z.t.sched=()=>{let e=A(),t=j(),n=O.edit,r=on(e).filter(e=>+e.sem===t).sort((e,t)=>e.date<t.date?1:-1).map(e=>{let t=bt(e);return[m(x(e.type)),m(v(e.subject)),m(y(e.grade,e.section)),h(e.date),m(ue(e.period)),w(fe,t),m(e.notes||`—`),`<span class="xs mut">${g(e.at)}</span>`,`<div class="row">${W(`schedEdit`,p(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{id:e.id}})}${W(`schedDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]});return`${G(`جدولة الاختبارات التكوينية | Formative Exam Scheduling`,`Formative Exam Scheduling | جدولة الاختبارات التكوينية`)}${Pt()}${zt()}
  <div class="card col"><h2>${n?p(`تعديل الجدولة`,`Edit schedule`):p(`جدولة جديدة`,`New schedule`)} — ${m(b(t))}</h2><div class="fg">
  ${V(p(`نوع الاختبار`,`Exam type`),At(`type`,H.xt()))}${V(p(`تاريخ الاختبار`,`Exam date`),jt(`date`,`date`))}${V(p(`المادة`,`Subject`),At(`subject`,H.subj()))}
  ${V(p(`الصف`,`Grade`),At(`grade`,H.grade()))}${V(p(`الشعبة`,`Section`),At(`section`,H.sec()))}${V(p(`الحصة`,`Period`),At(`period`,H.per()))}
  ${V(p(`ملاحظات (اختياري)`,`Notes (optional)`),Mt(`notes`),`w`)}</div>
  <div class="row">${W(`schedSave`,n?p(`حفظ التعديل`,`Save changes`):p(`إرسال الجدولة | Submit Schedule`,`Submit Schedule | إرسال الجدولة`),{cls:`p`,ic:`check`})}${n?W(`schedCancel`,p(`إلغاء`,`Cancel`)):``}</div></div>
  <h2>${p(`جدولاتي في هذا الفصل`,`My schedules this semester`)}</h2>
  ${U([p(`نوع الاختبار`,`Exam type`),p(`المادة`,`Subject`),p(`الصف والشعبة`,`Class`),p(`التاريخ`,`Date`),p(`الحصة`,`Period`),p(`الحالة`,`Status`),p(`ملاحظات`,`Notes`),p(`أُرسلت`,`Sent`),p(`الإجراءات`,`Actions`)],r,p(`لم ترسل أي جدولة في هذا الفصل بعد.`,`You have not submitted any schedule this semester yet.`))}`},R.schedEdit=e=>{let t=E.schedules.get(e.id);t&&(O.edit=e.id,O.sem=t.sem,O.f={type:t.type,date:t.date,subject:t.subject,grade:t.grade,section:t.section,period:t.period,notes:t.notes},$(),window.scrollTo(0,0))},R.schedCancel=()=>{O.edit=null,O.f={},$()},R.schedDel=e=>Q(p(`حذف هذه الجدولة نهائيًا؟ سيصل إشعار لمعلم التربية الخاصة.`,`Delete this schedule permanently? The special education teacher will be notified.`),async()=>{await I(`schedDel`,{id:e.id}),O.edit===e.id&&(O.edit=null,O.f={}),K(`حُذفت الجدولة وأُشعر معلم التربية الخاصة.`,`Schedule deleted and the special education teacher was notified.`)},p(`حذف`,`Delete`)),R.schedSave=async()=>{let e=O.f,t=A(),n=j();if(!e.type||!e.date||!e.subject||!e.grade||!e.section||!e.period)return q(`أكمل جميع الحقول: النوع، التاريخ، المادة، الصف، الشعبة، الحصة.`,`Complete all fields: type, date, subject, grade, section and period.`);let r={year:t,sem:n,type:e.type,date:e.date,subject:e.subject,grade:+e.grade,section:+e.section,period:+e.period,notes:String(e.notes||``).trim()},i=on(t).find(e=>e.id!==O.edit&&+e.sem===n&&e.type===r.type&&e.subject===r.subject&&+e.grade===r.grade&&+e.section===r.section),a=async()=>{let e=O.edit;await I(`schedSave`,e?{...r,id:e}:r),e?K(`تم حفظ تعديل الجدولة وإشعار معلم التربية الخاصة.`,`Schedule changes saved and the special education teacher was notified.`):K(`أُرسلت الجدولة إلى معلم التربية الخاصة. الحالة: جديدة.`,`Schedule sent to the special education teacher. Status: New.`),O.edit=null,O.f={},$()};if(i)return Q(p(`سبق أن أرسلت جدولة لنفس الاختبار والمادة والصف والشعبة في هذا الفصل. هل تريد إرسال جدولة أخرى؟`,`You already submitted a schedule for the same exam, subject, grade and section this semester. Submit another one?`),a,p(`إرسال على أي حال`,`Submit anyway`));try{await a()}catch(e){F(e)}};let un=[`pdf`,`docx`,`pptx`],dn=[`pdf`,`docx`,`png`,`jpg`,`jpeg`];function fn(e,t,n,r){let i=sn(n).find(n=>+n.sem===r&&n.subject===t&&String(n.studentId)===String(e.id));if(i)return{kind:`mine`,x:i,st:L(i)};let a=[...E.xtaken.values()].find(i=>i.year===n&&+i.sem===r&&i.subject===t&&String(i.studentId)===String(e.id));if(a)return{kind:`other`,x:a,st:a.status};let o=sn(n).find(n=>+n.sem===r&&n.subject===t&&n.studentId==null&&+n.grade==+e.grade&&+n.section==+e.section)||[...E.xtaken.values()].find(i=>i.year===n&&+i.sem===r&&i.subject===t&&i.studentId==null&&+i.grade==+e.grade&&+i.section==+e.section);return o?{kind:o.status?`other`:`mine`,x:o,st:o.status||L(o),section:!0}:{kind:`none`}}z.t.upload=()=>{if(!It())return Lt([`رفع اختبارات نهاية الفصول`,`Final Exam Upload`],p(`اضغط لرفع اختبارات نهاية هذا الفصل`,`Tap to upload this semester’s final exams`));let e=A(),t=j(),n=B(`fsj`),r=B(`fgr`),i=M().filter(e=>e.active!==!1&&(!r||+e.grade==+r)).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(r=>{let i=ht(r.id,e,t).filter(e=>!n||e===n);if(n&&!i.length)return``;let a=i.map(n=>{let i=fn(r,n,e,t),a=i.kind===`other`?i.x.teacher:``,o=i.kind===`none`?`no`:i.st===`ready`?`ap`:`ok`,s=i.kind===`none`?p(`لم يُرفع — اضغط للرفع`,`Not uploaded — tap to upload`):(i.kind===`mine`?p(`رفعته أنت`,`Uploaded by you`):p(`رفعه: `,`Uploaded by: `)+a)+(i.section?p(` (ملف الشعبة)`,` (section file)`):``)+` — `+C(S,i.st),c=i.kind===`none`?`xUpOpen`:i.kind===`mine`?`go`:``;return`<button class="tile ${o}"${c?` data-act="${c}"`:` disabled style="cursor:default"`} data-sid="${r.id}" data-sj="${n}" data-view="log">${T(i.kind===`none`?`up`:`check`)}<span>${m(v(n))}</span><span class="xs">${m(s)}</span></button>`}).join(``);return`<div class="card"><h3>${m(r.name)}</h3><p class="sm mut">${m(y(r.grade,r.section))}</p><div class="tiles">${a||`<span class="sm mut" style="grid-column:1/-1">${p(`لم يحدد معلم التربية الخاصة الاختبارات المطلوبة لهذا الطالب في هذا الفصل بعد.`,`The special education teacher has not set the required exams for this student this semester yet.`)}</span>`}</div></div>`}).join(``);return`${G(`رفع اختبارات نهاية الفصول | Final Exam Upload`,`Final Exam Upload | رفع اختبارات نهاية الفصول`,p(`اختبار مستقل لكل طالب: اضغط على المادة تحت اسم الطالب الذي تدرّسه لرفع الاختبار المُعدّ له. ما رفعه معلم آخر يظهر باسمه.`,`One exam per student: tap the subject under the name of a student you teach to upload the exam prepared for them. Exams another teacher uploaded show their name.`))}${Rt()}
  <div class="card"><div class="fg">${V(p(`المادة`,`Subject`),At(`fsj`,H.subj(),{re:!0,ph:p(`كل المواد`,`All subjects`)}))}${V(p(`الصف`,`Grade`),At(`fgr`,H.grade(),{re:!0,ph:p(`كل الصفوف`,`All grades`)}))}</div></div>
  ${i.trim()?`<div class="sgrid">${i}</div>`:`<div class="empty">${p(`لا يوجد طلاب مطابقون لهذه التصفية.`,`No students match this filter.`)}</div>`}`},R.xUpOpen=e=>{O.xup={sid:e.sid,sj:e.sj,sem:j(),year:A()},O.files.exam=null,O.f.xnotes=``,J(()=>{let e=O.xup;return`${Z(p(`رفع اختبار نهاية الفصل — `,`Upload final exam — `)+v(e.sj)+` — `+N(e.sid))}<p class="sm mut">${m(b(e.sem)+` — `+e.year)}</p>
  <div class="f w"><span>${p(`ملف الاختبار`,`Exam file`)}</span>${Nt(`exam`,`.pdf,.docx,.pptx`,p(`PowerPoint أو PDF أو Word حتى 20 ميجابايت`,`PowerPoint, PDF or Word up to 20 MB`))}</div>
  ${V(p(`ملاحظات (اختياري)`,`Notes (optional)`),Mt(`xnotes`),`w`)}
  <div class="row" style="justify-content:flex-end">${W(`examUp`,O.busy?p(`جارٍ الرفع…`,`Uploading…`):p(`رفع الاختبار`,`Upload exam`),{cls:`p`,ic:`up`,dis:O.busy})}</div>`})},R.examUp=async()=>{let e=O.xup,t=O.files.exam;if(e){if(!t)return q(`اختر ملف الاختبار.`,`Choose the exam file.`);O.busy=!0,X();try{let n=await He(t,un,`exam`);await I(`examUp`,{year:e.year,sem:+e.sem,subject:e.sj,sid:+e.sid,notes:String(O.f.xnotes||``).trim(),fileId:n}),O.busy=!1,O.xup=null,Y(),K(`تم رفع الاختبار بنجاح. الحالة: بانتظار الاستلام.`,`Exam uploaded successfully. Status: Awaiting Receipt.`),$()}catch(e){O.busy=!1,X(),F(e)}}},z.t.log=()=>{let e=A(),t=O.st||`all`,n=sn(e).filter(e=>t===`all`||(t===`revision`?[`revision`,`resub`].includes(L(e)):L(e)===t)).sort((e,t)=>e.at<t.at?1:-1).map(e=>{let t=L(e),n=E.xrev.get(e.id)||{};return[m(b(e.sem)),m(x(`final`)),m(v(e.subject)),m(P(e)),`—`,h(ft(e).at),w(S,t),m(n.comment||`—`),`<div class="row">${tn(ft(e).file)}${W(`examHist`,p(`السجل`,`History`),{cls:`s`,ic:`clock`,d:{id:e.id}})}${[`revision`,`resub`].includes(t)?W(`reup`,p(`إعادة رفع الاختبار بعد التعديل | Re-upload Revised Exam`,`Re-upload Revised Exam`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``}</div>`]}),r=t===`all`?on(e).sort((e,t)=>e.date<t.date?1:-1).map(e=>[m(b(e.sem)),m(x(e.type)),m(v(e.subject)),m(y(e.grade,e.section)),h(e.date),`—`,w(fe,bt(e)),`—`,W(`go`,p(`فتح الجدولة`,`Open scheduling`),{cls:`s`,d:{view:`sched`}})]):[],i=[[`all`,p(`الكل`,`All`)],...[`awaiting`,`received`,`review`,`revision`,`ready`].map(e=>[e,C(S,e)])];return`${G(`سجل الاختبارات`,`Exam Log`,p(`كل ما رفعته أو جدولته، مع حالته وآخر ملاحظات معلم التربية الخاصة.`,`Everything you uploaded or scheduled, with its status and the latest review comments.`))}
  <div class="row sp">${Pt()}<div class="row">${i.map(([e,n])=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${m(n)}</button>`).join(``)}</div></div>
  ${U([p(`الفصل الدراسي`,`Semester`),p(`نوع الاختبار`,`Exam type`),p(`المادة`,`Subject`),p(`الصف والشعبة`,`Class`),p(`تاريخ الاختبار`,`Exam date`),p(`تاريخ الرفع`,`Uploaded`),p(`الحالة`,`Status`),p(`آخر ملاحظات معلم التربية الخاصة`,`Latest review comments`),p(`الإجراءات`,`Actions`)],[...n,...r],p(`لا توجد اختبارات مطابقة.`,`No matching exams.`))}`};function pn(e){let t=E.xrev.get(e.id)||{},n=[];return e.versions.forEach(e=>n.push({at:e.at,html:`<span class="b">${e.v===1?p(`رفع النسخة الأولى`,`First version uploaded`):p(`رفع نسخة معدلة رقم `,`Revised version uploaded, no. `)+e.v}</span> — ${m(e.by)}${e.withdrawn?` <span class="bd c-gray">${p(`سحبها المعلم`,`Withdrawn by teacher`)}</span>`:``}<div class="row" style="margin-top:4px">${Ht(e.file)}${tn(e.file)}</div>${e.notes?`<div class="sm mut">${m(e.notes)}</div>`:``}`})),(t.history||[]).forEach(e=>n.push({at:e.at,html:`${w(S,e.status)} — ${m(e.by)} <span class="xs mut">(${p(`النسخة`,`version`)} ${e.ver})</span>${e.comment?`<div class="sm">${p(`الملاحظات: `,`Comments: `)}${m(e.comment)}</div>`:``}`})),n.sort((e,t)=>e.at<t.at?-1:1),`<ul class="tl">${n.map(e=>`<li><div class="xs mut">${g(e.at)}</div>${e.html}</li>`).join(``)}</ul>`}R.examHist=e=>{let t=E.exams.get(e.id);t&&J(()=>`${Z(p(`سجل مراجعة الاختبار`,`Exam review history`)+` — `+v(t.subject)+` — `+P(t))}${pn(t)}`)},R.reup=e=>{O.reupId=e.id,O.files.re=null,O.f.renotes=``,O.f.rewd=!1,J(()=>{let e=E.exams.get(O.reupId),t=E.xrev.get(O.reupId)||{};return`${Z(p(`إعادة رفع الاختبار بعد التعديل`,`Re-upload revised exam`))}${t.comment?`<div class="note"><b>${p(`التعديلات المطلوبة: `,`Requested changes: `)}</b>${m(t.comment)}</div>`:``}<p class="sm mut">${m(v(e.subject))} — ${m(b(e.sem))} — ${m(P(e))}</p>${Nt(`re`,`.pdf,.docx,.pptx`,p(`اختر النسخة المعدلة (PowerPoint أو PDF أو Word)`,`Choose the revised version (PowerPoint, PDF or Word)`))}${V(p(`ملاحظات للمراجع (اختياري)`,`Notes for the reviewer (optional)`),Mt(`renotes`))}<label class="chk ${O.f.rewd?`on`:``}"><input type="checkbox" data-f="rewd" data-re="1"${O.f.rewd?` checked`:``}>${p(`سحب النسخة السابقة من العرض (تبقى محفوظة في سجل الأرشيف)`,`Withdraw the previous version from view (it stays in the archive log)`)}</label><div class="row" style="justify-content:flex-end">${W(`close`,p(`إلغاء`,`Cancel`))}${W(`reupSave`,p(`رفع النسخة المعدلة`,`Upload revised version`),{cls:`p`,ic:`up`})}</div>`})},R.reupSave=async(e,t)=>{let n=E.exams.get(O.reupId),r=O.files.re;if(n){if(!r)return q(`اختر ملف النسخة المعدلة.`,`Choose the revised file.`);t.disabled=!0;try{let e=await He(r,un,`exam`);await I(`examReup`,{id:n.id,fileId:e,notes:String(O.f.renotes||``).trim(),withdraw:!!O.f.rewd}),Y(),K(`تم رفع النسخة المعدلة وإشعار معلم التربية الخاصة.`,`Revised version uploaded and the special education teacher was notified.`),$()}catch(e){t.disabled=!1,F(e)}}};let mn=(e,t,n,r)=>{for(let i of E.memos.values())if(String(i.studentId)===String(e)&&i.subject===t&&i.year===n&&+(i.sem||1)==+r)return i;return null},hn=(e,t)=>E.mreq.get(t+`_`+e),gn=(e,t)=>{let n=hn(e,t);return n?_.filter(e=>n.subjects.includes(e)):_},_n=(e,t,n,r)=>{let i=Oe(e);return i?yt(i,t,n,r):``},vn=(e,t,n)=>{let r=gn(e,t);return _.filter(i=>r.includes(i)||mn(e,i,t,n))};function yn(e){let t=A(),n=j(),r=M();return r.length?`<div class="sgrid">${r.map(r=>`<div class="card"><h3>${m(r.name)}</h3><p class="sm mut">${m(y(r.grade,r.section))}</p><div class="tiles">${vn(r.id,t,n).map(i=>{let a=mn(r.id,i,t,n),o=a&&(E.mrev.get(a.id)||{}).approved,s=_n(r.id,i,t,n),c=D.role===`t`&&s===D.name;return`<button${c&&!a?` style="outline:2px solid var(--amber);outline-offset:-2px"`:``} class="tile ${a?o?`ap`:`ok`:`no`}" data-act="${e}" data-sid="${r.id}" data-sj="${i}">${T(a?`check`:`up`)}<span>${m(v(i))}</span><span class="xs">${a?o?p(`معتمدة ومتاحة لولي الأمر`,`Approved, shared with parent`):p(`تم الرفع`,`Uploaded`):hn(r.id,t)?p(`مطلوبة — لم تُرفع`,`Required — not uploaded`):p(`لم تُرفع مذكرة`,`No notes uploaded`)}</span>${s?`<span class="xs" style="opacity:.8">${c?p(`مطلوبة منك`,`Required from you`):p(`المسؤول: `,`Responsible: `)+m(s)}</span>`:``}</button>`}).join(``)||`<span class="sm mut" style="grid-column:1/-1">${p(`لا توجد مذكرات مطلوبة لهذا الطالب.`,`No notes are required for this student.`)}</span>`}</div></div>`).join(``)}</div>`:`<div class="empty">${p(`لا يوجد طلاب مسجلون بعد. يضيفهم معلم التربية الخاصة من قسم «الطلاب وأولياء الأمور».`,`No students registered yet. The special education teacher adds them under “Students & Parents”.`)}</div>`}z.t.memos=()=>It()?`${G(`رفع المذكرات`,`Upload Notes`,p(`اضغط على المادة تحت اسم الطالب لرفع مذكرته لهذا الفصل.`,`Tap a subject under a student’s name to upload that student’s notes for this semester.`))}${Rt()}${yn(`memoOpen`)}`:Lt([`رفع المذكرات`,`Upload Notes`],p(`اضغط لرفع مذكرات هذا الفصل`,`Tap to upload this semester’s notes`));function bn(e,t,n){let r=A(),i=O.memo&&O.memo.sem||j(),a=mn(e,t,r,i),o=a?a.versions:[],s=a&&(E.mrev.get(a.id)||{}).approved;return`${Z(v(t)+` — `+N(e)+` — `+b(i))}
  ${a?`<div class="col" style="gap:8px">${o.slice().reverse().map((e,t)=>`<div class="card" style="padding:12px"><div class="row sp">${Ht(e.file,t===0?` <span class="bd c-green">${p(`الحالية`,`Current`)}</span>`:` <span class="bd c-gray">${p(`نسخة سابقة`,`Earlier version`)}</span>`)}<div class="row">${tn(e.file)}</div></div><div class="xs mut">${p(`رفعها: `,`Uploaded by: `)}${m(e.teacher)} — ${g(e.at)}</div></div>`).join(``)}</div>`:`<div class="empty">${p(`لم تُرفع مذكرة لهذه المادة بعد.`,`No notes uploaded for this subject yet.`)}</div>`}
  ${n?`<h3>${a?p(`رفع نسخة جديدة`,`Upload a new version`):p(`رفع المذكرة`,`Upload notes`)}</h3>${Nt(`memo`,`.pdf,.docx,.png,.jpg,.jpeg`,p(`PDF أو Word أو صورة`,`PDF, Word or image`))}<div class="row" style="justify-content:flex-end">${W(`memoSave`,p(`رفع المذكرة`,`Upload notes`),{cls:`p`,ic:`up`})}</div>`:a?`<div class="row sp"><span>${s?`<span class="bd c-blue">${p(`معتمدة ومتاحة لولي الأمر`,`Approved and shared with the parent`)}</span>`:`<span class="bd c-green">${p(`تم الرفع — لم تُعتمد بعد`,`Uploaded — not approved yet`)}</span>`}</span>${W(`memoApprove`,s?p(`إلغاء الاعتماد`,`Withdraw approval`):p(`اعتماد وإتاحة لولي الأمر`,`Approve and share with parent`),{cls:s?``:`p`,ic:`check`})}</div><div class="row" style="justify-content:flex-end">${W(`memoDel`,p(`حذف المذكرة نهائيًا`,`Delete these notes permanently`),{cls:`s d`,ic:`trash`})}</div>`:``}`}R.memoOpen=e=>{O.memo={sid:e.sid,sj:e.sj,sem:+(e.sem||j())},O.files.memo=null,J(()=>bn(O.memo.sid,O.memo.sj,D.role===`t`))},R.memoSave=async(e,t)=>{let{sid:n,sj:r,sem:i}=O.memo,a=O.files.memo,o=A();if(!a)return q(`اختر ملف المذكرة.`,`Choose the notes file.`);t.disabled=!0;try{await I(`memoSave`,{sid:n,sj:r,year:o,sem:i,fileId:await He(a,dn,`memo`)}),O.files.memo=null,K(`تم رفع المذكرة وإشعار معلم التربية الخاصة.`,`Notes uploaded and the special education teacher was notified.`),X(),$()}catch(e){t.disabled=!1,F(e)}},z.t.support=()=>{let e=[...E.requests.values()].filter(e=>e.teacher===D.name).sort((e,t)=>e.at<t.at?1:-1).slice(0,40);return`${G(`طلبات الدعم الفوري`,`Instant Support Requests`,p(`اختر نوع الطلب من بطاقة الطالب ليصل تنبيه فوري لمعلم التربية الخاصة.`,`Pick a request type on the student card to alert the special education teacher at once.`))}
  <div class="sgrid">${M().map(e=>`<div class="card"><h3>${m(e.name)}</h3><p class="sm mut">${m(y(e.grade,e.section))}</p><div class="rq">${Object.keys(pe).map(t=>`<button class="c-${pe[t][2]}" data-act="reqNew" data-sid="${e.id}" data-rt="${t}">${m(C(pe,t))}</button>`).join(``)}</div></div>`).join(``)||`<div class="empty">${p(`لا يوجد طلاب مسجلون بعد.`,`No students registered yet.`)}</div>`}</div>
  <h2>${p(`طلباتي`,`My requests`)}</h2>${U([p(`النوع`,`Type`),p(`الطالب`,`Student`),p(`الملاحظة`,`Note`),p(`أُرسل`,`Sent`),p(`الحالة`,`Status`),p(`الإجراء والنتيجة`,`Action and outcome`)],e.map(e=>{let t=E.rstat.get(e.id)||{};return[w(pe,e.type),m(N(e.studentId)),m(e.note||`—`),g(e.at),w(me,xt(e)),m([t.action,t.outcome].filter(Boolean).join(` — `)||`—`)]}),p(`لم ترسل أي طلب بعد.`,`You have not sent any request yet.`))}`},R.reqNew=e=>{O.rq=e,O.f.rqnote=``,J(()=>`${Z(C(pe,O.rq.rt)+` — `+N(O.rq.sid))}${V(p(`ملاحظة (اختياري)`,`Note (optional)`),Mt(`rqnote`,p(`مثال: الاختبار في الحصة الثالثة — قاعة 12`,`Example: the exam is in period 3 — room 12`)))}<div class="row" style="justify-content:flex-end">${W(`close`,p(`إلغاء`,`Cancel`))}${W(`reqSend`,p(`إرسال الطلب`,`Send request`),{cls:`p`})}</div>`)},R.reqSend=async()=>{let{sid:e,rt:t}=O.rq,n=String(O.f.rqnote||``).trim();try{await I(`reqNew`,{sid:e,rt:t,note:n}),Y(),K(`أُرسل الطلب. ستصلك رسالة عند الاستلام.`,`Request sent. You will be notified when it is received.`),$()}catch(e){F(e)}},z.s.home=()=>{let e=A(),t=j(),n=[...E.schedules.values()].filter(n=>n.year===e&&+n.sem===t),r=pt(e,t),i=e=>n.filter(t=>bt(t)===e).length,a=e=>r.filter(t=>e===`revision`?[`revision`,`resub`].includes(L(t)):L(t)===e).length,o=0,s=0;M().forEach(n=>{let r=_t(n,e,t);o+=r.required,s+=r.uploaded});let c=M().filter(e=>!+e.section).length;return`${G(`لوحة التحكم`,`Dashboard`,p(`مركز إدارة الجدولة ومراجعة الاختبارات`,`Scheduling and exam review centre`))}${Pt(!0)}
  ${c?`<div class="note">${p(`يوجد ${c} طالب بدون شعبة محددة. حدّد الشعبة من «الطلاب وأولياء الأمور» حتى تُربط اختباراتهم بدقة.`,`${c} student(s) have no section set. Set it under “Students & Parents” so their exams are matched correctly.`)} ${W(`go`,p(`فتح قائمة الطلاب`,`Open students`),{cls:`s`,d:{view:`students`}})}</div>`:``}
  <h2>${p(`جدولة الاختبارات التكوينية`,`Formative exam schedules`)}</h2>
  ${Bt([[i(`new`),p(`جدولات جديدة`,`New schedules`),`amber`,{view:`incoming`,st:`new`}],[i(`received`),p(`جدولات مستلمة`,`Received schedules`),`blue`,{view:`incoming`,st:`received`}],[i(`done`),p(`جدولات تم تنفيذها`,`Completed schedules`),`green`,{view:`incoming`,st:`done`}]])}
  <h2>${p(`اختبارات نهاية الفصل (عدد الملفات)`,`End-of-semester exams (number of files)`)}</h2>
  ${Bt([[a(`awaiting`),p(`اختبارات جديدة بانتظار الاستلام`,`New, awaiting receipt`),`amber`,{view:`review`,st:`awaiting`}],[a(`received`),p(`تم استلامها`,`Received`),`blue`,{view:`review`,st:`received`}],[a(`review`),p(`قيد المراجعة`,`Under review`),`violet`,{view:`review`,st:`review`}],[a(`revision`),p(`تحتاج إلى تعديل`,`Need revision`),`red`,{view:`review`,st:`revision`}],[a(`ready`),p(`جاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`),`green`,{view:`review`,st:`ready`}]])}
  <h2>${p(`متطلبات الطلاب`,`Student requirements`)}</h2>
  ${Bt([[o,p(`اختبارات مطلوبة من الطلاب`,`Exams required of students`),`pri`,{view:`reqs`}],[s,p(`متطلبات استوفيت برفع اختبار`,`Requirements met by an upload`),`green`,{view:`reqs`}],[o-s,p(`متطلبات لم يُرفع اختبارها`,`Requirements with no upload`),`red`,{view:`reports`,tab:`r2`}]])}
  <div class="card"><h2>${p(`آخر الإشعارات`,`Latest notifications`)}</h2>${$t(6)?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${$t(6)}</div>`:`<p class="mut">${p(`ستظهر هنا الجدولات والاختبارات والمذكرات الجديدة فور وصولها.`,`New schedules, exams and notes will appear here as they arrive.`)}</p>`}</div>`},R.go=e=>qt(e.view,{...e.st?{st:e.st}:{},...e.tab?{tab:e.tab}:{}}),z.s.support=()=>{let e=[...E.requests.values()].sort((e,t)=>e.at<t.at?1:-1).slice(0,200).map(e=>{let t=xt(e),n=E.rstat.get(e.id)||{},r={new:[`received`,p(`استلام`,`Receive`)],received:[`in_progress`,p(`بدء التدخل`,`Start`)],in_progress:[`completed`,p(`إكمال`,`Complete`)]}[t];return[w(pe,e.type),m(N(e.studentId)),m(e.teacher),m(e.note||`—`),g(e.at),w(me,t),m([n.action,n.outcome].filter(Boolean).join(` — `)||`—`),`<div class="row">${r?W(`reqSet`,r[1],{cls:`s p`,d:{id:e.id,st:r[0]}}):``}${W(`reqDel`,p(`حذف`,`Delete`),{cls:`s d`,d:{id:e.id}})}</div>`]});return`${G(`طلبات الدعم الفوري`,`Instant Support Requests`)}${U([p(`النوع`,`Type`),p(`الطالب`,`Student`),p(`المعلم`,`Teacher`),p(`الملاحظة`,`Note`),p(`وقت الطلب`,`Requested`),p(`الحالة`,`Status`),p(`الإجراء والنتيجة`,`Action and outcome`),p(`الإجراءات`,`Actions`)],e,p(`لا توجد طلبات دعم.`,`No support requests.`))}`};async function xn(e,t,n){await I(`reqSet`,{id:e,st:t,...n||{}}),$()}R.reqSet=e=>{if(e.st!==`completed`)return xn(e.id,e.st).catch(F);O.rqid=e.id,O.f.act=``,O.f.outc=``,J(()=>`${Z(p(`إكمال الطلب`,`Complete request`))}${V(p(`الإجراء المتخذ`,`Action taken`),Mt(`act`))}${V(p(`النتيجة`,`Outcome`),Mt(`outc`))}<div class="row" style="justify-content:flex-end">${W(`close`,p(`إلغاء`,`Cancel`))}${W(`reqDone`,p(`حفظ وإكمال`,`Save and complete`),{cls:`p`})}</div>`)},R.reqDone=()=>xn(O.rqid,`completed`,{action:String(O.f.act||``).trim(),outcome:String(O.f.outc||``).trim()}).then(Y).catch(F),R.reqDel=e=>Q(p(`حذف هذا الطلب من السجل؟`,`Delete this request from the log?`),async()=>{await I(`reqDel`,{id:e.id})},p(`حذف`,`Delete`));let Sn={type:[`نوع الاختبار`,`Exam type`],date:[`التاريخ`,`Date`],subject:[`المادة`,`Subject`],grade:[`الصف`,`Grade`],section:[`الشعبة`,`Section`],period:[`الحصة`,`Period`],notes:[`الملاحظات`,`Notes`]},Cn=(e,t)=>t==null||t===``?`—`:e===`type`?x(t):e===`date`?h(t):e===`subject`?v(t):e===`grade`?le(+t):e===`section`?p(`شعبة `,`Section `)+t:e===`period`?ue(+t):String(t);R.schedHist=e=>{let t=E.schedules.get(e.id);t&&J(()=>`${Z(p(`سجل تعديلات الجدولة`,`Schedule edit history`)+` — `+v(t.subject)+` — `+y(t.grade,t.section))}<ul class="tl">${[...t.log||[]].reverse().map(e=>`<li><div class="xs mut">${g(e.at)} — ${m(e.by)}</div>${(e.changes||[]).map(e=>typeof e==`string`?`<div class="sm">${m(e)}</div>`:`<div class="sm"><span class="b">${m(Sn[e.field]?p(Sn[e.field][0],Sn[e.field][1]):e.field)}:</span> ${m(Cn(e.field,e.from))} ${p(`←`,`→`)} ${m(Cn(e.field,e.to))}</div>`).join(``)||`<div class="sm mut">${p(`حفظ دون تغيير`,`Saved with no change`)}</div>`}</li>`).join(``)}</ul>`)},z.s.incoming=()=>{let e=A(),t=j(),n=O.st||`all`,r=[...E.schedules.values()].filter(r=>r.year===e&&+r.sem===t&&(n===`all`||bt(r)===n)).sort((e,t)=>e.date<t.date?-1:1).map(e=>{let t=bt(e);return[m(e.teacher),m(v(e.subject)),m(y(e.grade,e.section)),m(b(e.sem)),m(x(e.type)),h(e.date),m(ue(e.period)),m(e.notes||`—`)+((e.log||[]).length?`<div style="margin-top:4px">${W(`schedHist`,p(`سجل التعديلات (${e.log.length})`,`Edit history (${e.log.length})`),{cls:`s`,ic:`clock`,d:{id:e.id}})}</div>`:``),w(fe,t),`<div class="row">${t===`new`?W(`schedSet`,p(`تم الاستلام | Received`,`Received`),{cls:`s p`,d:{id:e.id,st:`received`}}):``}${t===`done`?``:W(`schedSet`,p(`تم التنفيذ | Completed`,`Completed`),{cls:`s`,d:{id:e.id,st:`done`}})}</div>`]});return`${G(`جدولة الاختبارات الواردة | Incoming Exam Schedules`,`Incoming Exam Schedules | جدولة الاختبارات الواردة`)}
  <div class="row sp">${Pt(!0)}<div class="row">${[[`all`,p(`الكل`,`All`)],...Object.keys(fe).map(e=>[e,C(fe,e)])].map(([e,t])=>`<button class="chk ${n===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${m(t)}</button>`).join(``)}</div></div>
  ${U([p(`اسم المعلم`,`Teacher`),p(`المادة`,`Subject`),p(`الصف والشعبة`,`Class`),p(`الفصل الدراسي`,`Semester`),p(`نوع الاختبار`,`Exam type`),p(`تاريخ الاختبار`,`Exam date`),p(`الحصة`,`Period`),p(`الملاحظات`,`Notes`),p(`الحالة`,`Status`),p(`الإجراءات`,`Actions`)],r,p(`لا توجد جدولات في هذا الفصل.`,`No schedules this semester.`))}`},R.schedSet=async e=>{try{await I(`schedSet`,{id:e.id,st:e.st}),K(`تم تحديث الحالة وإشعار المعلم.`,`Status updated and the teacher was notified.`),$()}catch(e){F(e)}},z.s.reqs=()=>{let e=A(),t=j(),n=M(),r=B(`rs`),i=O.rsubs||[],a=O.rteach||{},o=0,s=n.map(n=>{let r=_t(n,e,t);return o+=r.required,[`<span class="b">${m(n.name)}</span>`,m(y(n.grade,n.section)),m(b(t)),r.subs.map(e=>m(v(e))).join(`، `)||`<span class="mut">${p(`لم تُحدد`,`Not set`)}</span>`,r.required,r.uploaded,r.received,r.review,r.revision,r.ready,r.remaining,`<div class="row">${W(`reqEdit`,p(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{sid:n.id}})}${W(`stuFiles`,p(`الاختبارات`,`Exams`),{cls:`s`,ic:`file`,d:{sid:n.id}})}${W(`reqLog`,p(`السجل`,`Log`),{cls:`s`,ic:`clock`,d:{sid:n.id}})}</div>`]});return`${G(`تحديد الاختبارات المطلوبة للطلاب | Student Exam Requirements`,`Student Exam Requirements | تحديد الاختبارات المطلوبة للطلاب`,p(`هذه القائمة هي المصدر الوحيد الذي تعتمد عليه جميع التقارير في حساب المطلوب وغير المستلم.`,`This list is the only source every report uses to count what is required and what is missing.`))}
  <div class="row sp">${Pt(!0)}${W(`reqCopy`,p(`نسخ من فصل سابق`,`Copy from an earlier semester`),{ic:`copy`})}</div>
  <div class="card col"><h2>${p(`متطلبات طالب`,`Requirements for a student`)} — ${m(b(t))} ${m(e)}</h2>
  ${V(p(`الطالب`,`Student`),`<select data-f="rs" data-pick="1"><option value="">${p(`اختر الطالب…`,`Choose a student…`)}</option>${n.map(e=>kt(e.id,e.name+` — `+y(e.grade,e.section),r)).join(``)}</select>`)}
  ${r?`<div class="f"><span>${p(`المواد المطلوبة`,`Required subjects`)} — ${p(`عدد الاختبارات المطلوبة`,`Required exam count`)}: <b>${i.length}</b></span><div class="row">${_.map(e=>`<label class="chk ${i.includes(e)?`on`:``}"><input type="checkbox" data-sub="${e}"${i.includes(e)?` checked`:``}>${m(v(e))}</label>`).join(``)}</div></div>
  ${i.length?`<div class="f"><span>${p(`المعلم المسؤول عن كل مادة (اختياري — يُطلب منه اختبار المادة ومذكرتها لهذا الطالب، ويظهر في تقرير غير المستلم)`,`Teacher responsible for each subject (optional — asked for this student’s exam and notes in the subject, and shown in the Not Received report)`)}</span><div class="fg">${i.map(e=>V(v(e),`<select data-rt="${e}"><option value="">${p(`غير محدد`,`Not set`)}</option>${De().map(t=>kt(t.name,t.name,a[e]||``)).join(``)}</select>`)).join(``)}</div></div>`:``}
  <div class="row">${W(`reqSave`,p(`حفظ المتطلبات`,`Save requirements`),{cls:`p`,ic:`check`})}</div>`:``}</div>
  <div class="row sp"><h2>${p(`حالة الاختبارات لكل طالب`,`Exam status per student`)}</h2><span class="bd c-blue">${p(`إجمالي الاختبارات المطلوبة لجميع الطلاب: `,`Total exams required for all students: `)}${o}</span></div>
  ${U([p(`اسم الطالب`,`Student`),p(`الصف والشعبة`,`Class`),p(`الفصل`,`Semester`),p(`المواد المطلوبة`,`Required subjects`),p(`المطلوب`,`Required`),p(`المرفوع`,`Uploaded`),p(`المستلم`,`Received`),p(`قيد المراجعة`,`Under review`),p(`يحتاج تعديل`,`Needs revision`),p(`جاهز للتسليم`,`Ready`),p(`المتبقي`,`Remaining`),p(`الإجراءات`,`Actions`)],s,p(`أضف الطلاب أولًا من قسم «الطلاب وأولياء الأمور».`,`Add students first under “Students & Parents”.`))}`};function wn(e){let t=mt(e,A(),j())||{};O.f.rs=e,O.rsubs=[...t.subjects||[]],O.rteach={...t.teachers||{}}}R.reqEdit=e=>{wn(e.sid),$(),window.scrollTo(0,0)};async function Tn(e,t,n,r,i,a){await I(`reqsSave`,{sid:e,year:t,sem:n,subjects:r,teachers:i||{},note:a||``})}R.reqSave=async()=>{let e=B(`rs`);if(e)try{await Tn(e,A(),j(),O.rsubs||[],O.rteach),K(`تم حفظ المتطلبات. عدد الاختبارات المطلوبة لهذا الطالب: ${(O.rsubs||[]).length}`,`Requirements saved. Exams required for this student: ${(O.rsubs||[]).length}`),O.f.rs=``,O.rsubs=[],O.rteach={},$()}catch(e){F(e)}},R.reqLog=e=>{let t=[...E.reqs.values()].filter(t=>t.studentId===e.sid).sort((e,t)=>e.id<t.id?1:-1);J(()=>`${Z(p(`سجل متطلبات الطالب — `,`Requirement log — `)+N(e.sid))}${t.length?t.map(e=>`<h3>${m(e.year)} — ${m(b(e.sem))}</h3><p class="sm">${e.subjects.map(v).map(m).join(`، `)||`—`}</p><ul class="tl">${(e.log||[]).map(e=>`<li><div class="xs mut">${g(e.at)} — ${m(e.by)}</div><span class="sm">${e.added.length?p(`أضيف: `,`Added: `)+e.added.map(v).map(m).join(`، `):``} ${e.removed.length?p(` حُذف: `,` Removed: `)+e.removed.map(v).map(m).join(`، `):``}${!e.added.length&&!e.removed.length?p(`حفظ دون تغيير في المواد`,`Saved with no subject change`):``} ${m(e.note||``)}</span></li>`).join(``)}</ul>`).join(``):`<div class="empty">${p(`لا يوجد سجل بعد.`,`No log yet.`)}</div>`}`)},R.reqCopy=()=>{O.cp={y:A(),sem:j()===1?3:j()-1,m:null},j()===1&&(O.cp.y=ce[Math.max(0,ce.indexOf(A())-1)]),En(),J(Dn,!0)};function En(){O.cp.m={},M().forEach(e=>O.cp.m[e.id]=[...ht(e.id,O.cp.y,O.cp.sem)])}function Dn(){let e=O.cp;return`${Z(p(`نسخ المتطلبات إلى `,`Copy requirements into `)+b(j())+` `+A())}<div class="row"><label class="row sm">${p(`من العام`,`From year`)}<select data-cp="y" style="width:auto">${ce.map(t=>kt(t,t,e.y)).join(``)}</select></label><label class="row sm">${p(`الفصل`,`Semester`)}<select data-cp="sem" style="width:auto">${[1,2,3].map(t=>kt(t,b(t),e.sem)).join(``)}</select></label></div><p class="sm mut">${p(`عدّل الاختيارات قبل الحفظ. الحفظ يستبدل متطلبات الفصل الحالي للطلاب الظاهرين.`,`Adjust the ticks before saving. Saving replaces the current semester’s requirements for the students shown.`)}</p><div class="tw"><table><thead><tr><th>${p(`الطالب`,`Student`)}</th>${_.map(e=>`<th class="n">${m(v(e))}</th>`).join(``)}</tr></thead><tbody>${M().map(t=>`<tr><td>${m(t.name)}</td>${_.map(n=>`<td class="n"><input type="checkbox" data-cps="${t.id}" data-k="${n}"${(e.m[t.id]||[]).includes(n)?` checked`:``}></td>`).join(``)}</tr>`).join(``)}</tbody></table></div><div class="row" style="justify-content:flex-end">${W(`close`,p(`إلغاء`,`Cancel`))}${W(`copySave`,p(`حفظ في الفصل الحالي`,`Save into current semester`),{cls:`p`})}</div>`}R.copySave=async()=>{try{let e=e=>_.filter(t=>e.includes(t)).join();for(let t of M()){let n=O.cp.m[t.id]||[];e(n)!==e(ht(t.id,A(),j()))&&await Tn(t.id,A(),j(),n,(mt(t.id,O.cp.y,O.cp.sem)||{}).teachers,p(`نسخ من ${b(O.cp.sem)} ${O.cp.y}`,`Copied from ${b(O.cp.sem)} ${O.cp.y}`))}Y(),K(`تم نسخ المتطلبات وحفظها.`,`Requirements copied and saved.`),$()}catch(e){F(e)}},R.stuFiles=e=>{O.sf=e.sid,J(()=>{let e=Oe(O.sf),t=_t(e,A(),j());return`${Z(p(`اختبارات الطالب — `,`Student exams — `)+e.name+` — `+b(j()))}${U([p(`المادة`,`Subject`),p(`المعلم`,`Teacher`),p(`الملف`,`File`),p(`الحالة`,`Status`),p(`الإجراءات`,`Actions`)],t.items.map(t=>t.exam?[m(v(t.subject)),m(t.exam.teacher),m(ft(t.exam).file.name),w(S,t.status),`<div class="row">${tn(ft(t.exam).file)}${W(`examDel`,p(`حذف الاختبار`,`Delete exam`),{cls:`s d`,ic:`trash`,d:{id:t.exam.id}})}</div>`]:[m(v(t.subject)),m(yt(e,t.subject,A(),j())||`—`),`—`,`<span class="bd c-gray">${p(`لم يُرفع`,`Not uploaded`)}</span>`,``]),p(`لم تُحدد مواد مطلوبة لهذا الطالب في هذا الفصل.`,`No required subjects set for this student this semester.`))}<p class="xs mut">${p(`حذف الاختبار يزيله من جميع القوائم والتقارير لكل الطلاب الذين يغطيهم، ويُشعر المعلم.`,`Deleting an exam removes it from every list and report for all students it covers, and notifies the teacher.`)}</p>`},!0)},R.examDel=e=>Q(p(`حذف هذا الاختبار المرفوع؟ سيُزال من القوائم والتقارير.`,`Delete this uploaded exam? It will be removed from lists and reports.`),async()=>{await I(`examDel`,{id:e.id}),K(`حُذف الاختبار.`,`Exam deleted.`),e.from===`rev`?Y():X()},p(`حذف`,`Delete`));function On(e){let t={sem:[p(`الفصل`,`Semester`),[[``,p(`كل الفصول`,`All semesters`)],...H.sem()]],subject:[p(`المادة`,`Subject`),[[``,p(`كل المواد`,`All subjects`)],...H.subj()]],teacher:[p(`المعلم`,`Teacher`),[[``,p(`كل المعلمين`,`All teachers`)],...[...new Set([...E.exams.values(),...E.schedules.values()].map(e=>e.teacher))].sort().map(e=>[e,e])]],student:[p(`الطالب`,`Student`),[[``,p(`كل الطلاب`,`All students`)],...H.stu()]],grade:[p(`الصف`,`Grade`),[[``,p(`كل الصفوف`,`All grades`)],...H.grade()]],section:[p(`الشعبة`,`Section`),[[``,p(`كل الشعب`,`All sections`)],...H.sec()]],status:[p(`الحالة`,`Status`),[[``,p(`كل الحالات`,`All statuses`)],...[`awaiting`,`received`,`review`,`revision`,`ready`].map(e=>[e,C(S,e)])]],year:[p(`العام الدراسي`,`Academic year`),[...e.includes(`allyears`)?[[`all`,p(`كل الأعوام`,`All years`)]]:[],...H.year()]]};return`<div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${e.filter(e=>t[e]).map(e=>V(t[e][0],`<select data-f="q_${e}" data-re="1">${t[e][1].map(([t,n])=>kt(t,n,e===`year`?B(`q_year`,A()):e===`status`?B(`q_status`,O.st&&O.st!==`all`?O.st:``):B(`q_`+e))).join(``)}</select>`)).join(``)}</div></div>`}function kn(e){let t=B(`q_year`,A()),n=e||B(`q_status`,O.st&&O.st!==`all`?O.st:``),r=e=>B(`q_`+e);return pt(t===`all`?null:t,r(`sem`)).filter(e=>(!r(`subject`)||e.subject===r(`subject`))&&(!r(`teacher`)||e.teacher===r(`teacher`))&&(!r(`grade`)||+e.grade==+r(`grade`))&&(!r(`section`)||+e.section==+r(`section`))&&(!n||(n===`revision`?[`revision`,`resub`].includes(L(e)):L(e)===n))&&(!r(`student`)||vt(e).some(e=>e.id===r(`student`)))).sort((e,t)=>e.at<t.at?1:-1)}z.s.review=()=>`${G(`مراجعة اختبارات نهاية الفصول | Final Exam Review`,`Final Exam Review | مراجعة اختبارات نهاية الفصول`)}${On([`year`,`sem`,`subject`,`teacher`,`grade`,`section`,`status`])}
  ${U([p(`اسم المعلم`,`Teacher`),p(`المادة`,`Subject`),p(`الصف والشعبة`,`Class`),p(`الفصل الدراسي`,`Semester`),p(`تاريخ الرفع`,`Uploaded`),p(`اسم الملف`,`File name`),p(`الطلاب الذين ينطبق عليهم`,`Students it applies to`),p(`الحالة`,`Status`),``],kn().map(e=>{let t=vt(e);return[m(e.teacher),m(v(e.subject)),m(P(e)),m(b(e.sem)),g(ft(e).at),m(ft(e).file.name)+(e.versions.length>1?` <span class="bd c-gray">${p(`نسخة `,`v`)}${e.versions.length}</span>`:``),t.length?t.map(e=>m(e.name)).join(`، `):`<span class="mut">${p(`لا يوجد طالب مطلوب منه هذه المادة في هذه الشعبة`,`No student in this section requires this subject`)}</span>`,w(S,L(e)),`<div class="row">${W(`examOpen`,p(`فتح ومراجعة`,`Open and review`),{cls:`s p`,ic:`eye`,d:{id:e.id}})}${W(`examDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id,from:`tbl`}})}</div>`]}),p(`لا توجد اختبارات مطابقة.`,`No matching exams.`))}`,R.examOpen=e=>{let t=E.exams.get(e.id);if(!t||t.deleted)return q(`هذا الاختبار غير موجود.`,`This exam no longer exists.`);O.xid=e.id,O.f.xcomment=``,O.xneed=!1,O.pv=ft(t).file,J(An,!0),Ke(O.pv,`pv`)};function An(){let e=E.exams.get(O.xid),t=L(e),n=ft(e).file,r=vt(e);return`${Z(v(e.subject)+` — `+b(e.sem)+` — `+P(e))}
  <div class="row sp"><div class="sm"><span class="b">${m(e.teacher)}</span> — ${g(ft(e).at)} — ${p(`النسخة`,`Version`)} ${e.versions.length}<br>${Ht(n)}</div><div class="row">${w(S,t)}${W(`dl`,p(`تنزيل`,`Download`),{cls:`s`,ic:`dl`})}${W(`examDel`,p(`حذف الاختبار`,`Delete exam`),{cls:`s d`,ic:`trash`,d:{id:e.id,from:`rev`}})}</div></div>
  <p class="sm"><span class="mut">${p(`ينطبق على: `,`Applies to: `)}</span>${r.map(e=>m(e.name)).join(`، `)||p(`لا أحد وفق قائمة المتطلبات`,`nobody, per the requirements list`)}</p>
  <div class="pv" id="pv"></div>
  <div class="col" style="gap:8px"><h3>${p(`تغيير حالة المراجعة`,`Change review status`)}</h3>
  <div class="row">${W(`xset`,p(`تم الاستلام | Received`,`Received`),{d:{st:`received`}})}${W(`xset`,p(`قيد المراجعة | Under Review`,`Under Review`),{d:{st:`review`}})}${W(`xneed`,p(`طلب التعديل | Revision Required`,`Revision Required`),{cls:`d`})}${W(`xset`,p(`جاهز للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs Submission`),{cls:`p`,d:{st:`ready`}})}</div>
  <p class="xs mut">${p(`«تم الاستلام» تأكيد استلام فقط. «جاهز للتسليم» لا يعني اعتماد الشؤون الأكاديمية النهائي.`,`“Received” only confirms receipt. “Ready for submission” is not final approval by Academic Affairs.`)}</p>
  <div id="xneed" ${O.xneed?``:`hidden`}>${V(p(`الملاحظات والتعديلات المطلوبة (إلزامي)`,`Required comments and changes (mandatory)`),Mt(`xcomment`))}<div class="row" style="margin-top:8px">${W(`xset`,p(`إرسال طلب التعديل للمعلم`,`Send revision request to teacher`),{cls:`p`,d:{st:`revision`}})}</div></div></div>
  <h3>${p(`سجل مراجعة الاختبار`,`Exam review history`)}</h3>${pn(e)}`}R.xneed=()=>{O.xneed=!0;let e=te(`#xneed`);if(e){e.hidden=!1;let t=e.querySelector(`textarea`);t&&t.focus()}},R.xset=async e=>{let t=E.exams.get(O.xid),n=e.st,r=n===`revision`?String(O.f.xcomment||``).trim():``;if(n===`revision`&&r.length<3)return q(`اكتب الملاحظات والتعديلات المطلوبة قبل الإرسال.`,`Write the required comments and changes before sending.`);try{await I(`xset`,{id:t.id,st:n,comment:r}),Y(),K(`تم تحديث حالة الاختبار وإشعار المعلم.`,`Exam status updated and the teacher was notified.`),$()}catch(e){F(e)}},z.s.memos=()=>{if(!It())return Lt([`مذكرات الطلاب`,`Student Notes`],p(`اضغط لمراجعة واعتماد مذكرات هذا الفصل`,`Tap to review and approve this semester’s notes`));let e=A(),t=j(),n=0,r=0;return M().forEach(i=>gn(i.id,e).forEach(a=>{n++,mn(i.id,a,e,t)&&r++})),`${G(`مذكرات الطلاب`,`Student Notes`,p(`المذكرات فصلية. الأخضر: تم الرفع. الأزرق: معتمدة ومتاحة لولي الأمر. اضغط المادة للمعاينة والاعتماد.`,`Notes are per semester. Green: uploaded. Blue: approved and shared with the parent. Tap a subject to preview and approve.`))}<div class="row sp">${Pt()}<div class="row"><span class="bd c-green">${p(`مذكرات مرفوعة من المطلوب: `,`Required notes uploaded: `)}${r} / ${n}</span>${W(`mreqOpen`,p(`تحديد المذكرات المطلوبة لكل طالب`,`Set required notes per student`),{cls:`p`,ic:`check`})}</div></div>${Rt()}${yn(`memoOpen`)}`},R.mreqOpen=()=>{let e=A();O.mq={},M().forEach(t=>O.mq[t.id]=[...gn(t.id,e)]),J(()=>`${Z(p(`المذكرات المطلوبة لكل طالب — `,`Required notes per student — `)+A())}<p class="sm mut">${p(`ضع علامة على المواد المطلوب رفع مذكرة لها لكل طالب. التحديد واحد للعام ويُطبَّق على الفصول الثلاثة: تُطلب مذكرة لكل مادة محددة في كل فصل. يظهر لمعلم التعليم العام المواد المحددة فقط.`,`Tick the subjects that need notes for each student. The choice is set once for the year and applies to all three semesters: a note is required for each ticked subject every semester. General education teachers see only the ticked subjects.`)}</p><div class="tw"><table><thead><tr><th>${p(`الطالب`,`Student`)}</th>${_.map(e=>`<th class="n">${m(v(e))}</th>`).join(``)}<th class="n">${p(`العدد`,`Count`)}</th></tr></thead><tbody>${M().map(e=>`<tr><td>${m(e.name)}<div class="xs mut">${m(y(e.grade,e.section))}</div></td>${_.map(t=>`<td class="n"><input type="checkbox" data-mq="${e.id}" data-k="${t}"${O.mq[e.id].includes(t)?` checked`:``}></td>`).join(``)}<td class="n b" id="mqc_${e.id}">${O.mq[e.id].length}</td></tr>`).join(``)}</tbody></table></div><div class="row" style="justify-content:flex-end">${W(`close`,p(`إلغاء`,`Cancel`))}${W(`mreqSave`,p(`حفظ`,`Save`),{cls:`p`})}</div>`,!0)},R.mreqSave=async()=>{let e=A();try{let t={};for(let e of M())t[e.id]=_.filter(t=>(O.mq[e.id]||[]).includes(t));await I(`mreqSave`,{year:e,map:t}),Y(),K(`تم حفظ المذكرات المطلوبة.`,`Required notes saved.`),$()}catch(e){F(e)}},R.memoApprove=async()=>{let{sid:e,sj:t,sem:n}=O.memo,r=(mn(e,t,A(),n)||{}).id,i=(E.mrev.get(r)||{}).approved;try{await I(`memoApprove`,{id:r,on:!i}),X(),$()}catch(e){F(e)}};let jn=()=>{let e;do e=String(Math.floor(1e5+Math.random()*9e5));while(M().some(t=>t.parentCode===e));return e};z.s.students=()=>`${G(`الطلاب وأولياء الأمور`,`Students & Parents`,p(`رمز الدخول يربط ولي الأمر بأبنائه؛ استخدم الرمز نفسه للإخوة.`,`The access code links a parent to their children; use the same code for siblings.`))}
  <div class="row">${W(`stuForm`,p(`إضافة طالب`,`Add student`),{cls:`p`,ic:`plus`})}</div>
  ${U([p(`اسم الطالب`,`Student`),p(`الصف`,`Grade`),p(`الشعبة`,`Section`),p(`ولي الأمر`,`Parent`),p(`رمز دخول ولي الأمر`,`Parent access code`),p(`الإجراءات`,`Actions`)],M().map(e=>[`<span class="b">${m(e.name)}</span>`,m(le(e.grade)),+e.section?e.section:`<span class="bd c-red">${p(`غير محددة`,`Not set`)}</span>`,m(e.parentName||`—`),e.parentCode?`<span class="ltr b">${m(e.parentCode)}</span>`:`<span class="mut">${p(`لم يُصدر`,`Not issued`)}</span>`,`<div class="row">${W(`stuForm`,p(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{id:e.id}})}${W(`stuDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),p(`لا يوجد طلاب. أضف أول طالب.`,`No students. Add the first one.`))}`,R.stuForm=e=>{let t=e.id?Oe(e.id):null;O.sid=e.id||null,O.f={...O.f,sn:t?t.name:``,sg:t?t.grade:``,ss:t&&t.section||``,spn:t&&t.parentName||``,spc:t&&t.parentCode||``},J(()=>`${Z(O.sid?p(`تعديل بيانات الطالب`,`Edit student`):p(`إضافة طالب`,`Add student`))}<div class="fg">${V(p(`اسم الطالب`,`Student name`),jt(`sn`),`w`)}${V(p(`الصف`,`Grade`),At(`sg`,H.grade()))}${V(p(`الشعبة`,`Section`),At(`ss`,H.sec(),{ph:p(`غير محددة`,`Not set`)}))}${V(p(`اسم ولي الأمر`,`Parent name`),jt(`spn`))}${V(p(`رمز دخول ولي الأمر`,`Parent access code`),`<div class="row" style="flex-wrap:nowrap"><input type="text" class="ltr" data-f="spc" value="${m(B(`spc`))}">${W(`stuCode`,p(`توليد`,`Generate`),{cls:`s`})}</div>`)}</div><div class="row" style="justify-content:flex-end">${W(`close`,p(`إلغاء`,`Cancel`))}${W(`stuSave`,p(`حفظ`,`Save`),{cls:`p`})}</div>`)},R.stuCode=()=>{O.f.spc=jn(),X()},R.stuSave=async()=>{let e=O.f,t=String(e.sn||``).trim();if(t.length<3||!e.sg)return q(`اكتب اسم الطالب واختر الصف.`,`Type the student name and choose the grade.`);try{await I(`stuSave`,{...O.sid?{id:O.sid}:{},name:t,grade:+e.sg,section:+e.ss||0,parentName:String(e.spn||``).trim(),parentCode:String(e.spc||``).trim()}),Y(),K(`تم حفظ بيانات الطالب.`,`Student saved.`),$()}catch(e){F(e)}},R.stuDel=e=>Q(p(`حذف الطالب «${N(e.id)}» من القوائم؟ تبقى سجلاته السابقة محفوظة في الأرشيف.`,`Remove “${N(e.id)}” from the lists? Earlier records stay in the archive.`),async()=>{await I(`stuDel`,{id:e.id}),K(`حُذف الطالب من القوائم.`,`Student removed from the lists.`)},p(`حذف`,`Delete`)),z.s.teachers=()=>`${G(`المعلمون`,`Teachers`,p(`تظهر هذه الأسماء في قائمة الدخول وفي قوائم المنصة.`,`These names appear in the sign-in list and across the platform.`))}
  <div class="card"><div class="fg">${V(p(`اسم المعلم`,`Teacher name`),jt(`tn`))}${V(p(`التخصص`,`Subject`),jt(`ts`))}<div class="f"><span>&nbsp;</span>${W(`tAdd`,p(`إضافة معلم`,`Add teacher`),{cls:`p`,ic:`plus`})}</div></div></div>
  ${U([p(`اسم المعلم`,`Teacher`),p(`التخصص`,`Subject`),``],De().map(e=>[m(e.name),m(e.subject||`—`),W(`tDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})]),p(`لا يوجد معلمون في القائمة.`,`No teachers in the list.`))}`,R.tAdd=async()=>{let e=String(B(`tn`)).trim().replace(/\s+/g,` `);if(e.length<3)return q(`اكتب اسم المعلم.`,`Type the teacher name.`);if(De().some(t=>t.name===e))return q(`هذا الاسم موجود في القائمة.`,`This name is already in the list.`);try{await I(`tAdd`,{name:e,subject:String(B(`ts`)).trim()}),O.f.tn=``,O.f.ts=``,K(`أضيف المعلم.`,`Teacher added.`),$()}catch(e){F(e)}},R.tDel=e=>Q(p(`حذف «${(E.teachers.get(e.id)||{}).name}» من قائمة المعلمين؟ تبقى اختباراته السابقة محفوظة.`,`Remove “${(E.teachers.get(e.id)||{}).name}” from the teacher list? Their earlier exams stay saved.`),async()=>{await I(`tDel`,{id:e.id})},p(`حذف`,`Delete`)),z.s.settings=()=>`${G(`الإعدادات`,`Settings`)}${Hn()}${s?``:`<div class="card col"><h2>${p(`رمز دخول معلمي التعليم العام`,`General education teacher sign-in code`)}</h2><p class="sm mut">${p(`رمز موحد يكتبه كل معلم مع اسمه عند الدخول. عند تغييره يُطلب من جميع المعلمين الدخول من جديد بالرمز الجديد.`,`One shared code every teacher types with their name to sign in. Changing it signs every teacher out until they use the new code.`)}</p><div class="fg">${V(p(`الرمز الجديد (4 إلى 12 رقمًا)`,`New code (4 to 12 digits)`),`<input type="text" inputmode="numeric" class="ltr" data-f="tcn" autocomplete="off" value="${m(B(`tcn`))}">`)}<div class="f"><span>&nbsp;</span>${W(`tcodeSet`,p(`حفظ الرمز`,`Save code`),{cls:`p`,ic:`check`})}</div></div></div>`}${s?`<div class="card col"><h2>${p(`كلمة مرور معلمي التربية الخاصة`,`Special education password`)}</h2><div class="fg">${V(p(`كلمة المرور الحالية`,`Current password`),`<input type="password" class="ltr" data-f="pwo" autocomplete="off" value="${m(B(`pwo`))}">`)}${V(p(`كلمة المرور الجديدة (6 أحرف على الأقل)`,`New password (at least 6 characters)`),`<input type="password" class="ltr" data-f="pwn" autocomplete="off" value="${m(B(`pwn`))}">`)}<div class="f"><span>&nbsp;</span>${W(`pwChange`,p(`تغيير كلمة المرور`,`Change password`),{cls:`p`})}</div></div></div>`:``}
  <div class="card col"><h2>${p(`العام والفصل الدراسي الحالي`,`Current academic year and semester`)}</h2><p class="sm mut">${p(`يحددان ما يظهر افتراضيًا لجميع المستخدمين، وما يراه ولي الأمر من أنشطة واستبيان.`,`These set what everyone sees by default, and which activities and survey parents see.`)}</p><div class="fg">${V(p(`العام الدراسي`,`Academic year`),At(`cy`,H.year(),{val:B(`cy`,Te()),ph:!1}))}${(()=>{let e=E.settings.get(`main`)||{},t=O.f.cauto==null?e.auto!==!1:O.f.cauto;return`${V(p(`الفصل الدراسي`,`Semester`),t?`<input type="text" value="${m(b(Ee())+` — `+p(`تلقائي`,`automatic`))}" disabled>`:At(`cs`,H.sem(),{val:B(`cs`,e.manualSem||Ee()),ph:!1}))}</div>
  <label class="chk ${t?`on`:``}"><input type="checkbox" data-cauto="1"${t?` checked`:``}>${p(`تحديد الفصل الحالي تلقائيًا حسب التقويم الأكاديمي`,`Set the current semester automatically from the academic calendar`)}</label>
  <p class="xs mut">${p(`التقويم الأكاديمي 2026-2027: الفصل الأول من 24 أغسطس 2026، والثاني من 4 يناير 2027، والثالث من 12 أبريل 2027. ألغِ التحديد لاختيار الفصل يدويًا؛ يبقى اختيارك حتى تغيّره أو تعيد التحديد التلقائي.`,`Academic calendar 2026-2027: first semester from 24 August 2026, second from 4 January 2027, third from 12 April 2027. Untick to choose the semester by hand; your choice stays until you change it or turn automatic back on.`)}</p>`})()}<div class="row">${W(`setSave`,p(`حفظ`,`Save`),{cls:`p`})}</div></div>
  <div class="card col"><h2>${p(`التنبيه الصوتي والنطق`,`Sound and voice alerts`)}</h2><div class="row"><label class="chk ${k.sound?`on`:``}"><input type="checkbox" data-pref="sound"${k.sound?` checked`:``}>${p(`نغمة التنبيه`,`Alert chime`)}</label><label class="chk ${k.voice?`on`:``}"><input type="checkbox" data-pref="voice"${k.voice?` checked`:``}>${p(`النطق الصوتي للإشعار`,`Read notifications aloud`)}</label>${W(`testSnd`,p(`تجربة الصوت`,`Test sound`),{ic:`snd`})}</div><p class="xs mut">${p(`يعمل الصوت بعد أول ضغطة داخل المنصة، ويتبع إعدادات المتصفح والجهاز.`,`Sound works after your first tap in the platform and follows browser and device settings.`)}</p></div>
  <div class="card col" style="border-color:var(--red)"><h2>${p(`بدء التشغيل الفعلي: حذف بيانات التجربة`,`Going live: delete test data`)}</h2><p class="sm mut">${p(`يحذف كل ما أُدخل أثناء التجربة ويُبقي أسماء الطلاب والمعلمين ورموز أولياء الأمور والإعدادات. استخدمه مرة واحدة قبل مشاركة المنصة مع المعلمين.`,`Deletes everything entered while testing and keeps student and teacher names, parent codes and settings. Use it once before sharing the platform with teachers.`)}</p><div class="fg">${Fn(`wpw`)}<div class="f"><span>&nbsp;</span>${W(`wipe`,p(`حذف كل بيانات التجربة`,`Delete all test data`),{cls:`d`,ic:`trash`})}</div></div></div>`,R.tcodeSet=()=>{let e=String(B(`tcn`)||``).trim();if(!/^\d{4,12}$/.test(e))return q(`الرمز من 4 إلى 12 رقمًا.`,`The code must be 4 to 12 digits.`);Q(p(`تغيير رمز دخول المعلمين؟ سيُطلب من جميع المعلمين الدخول من جديد بالرمز الجديد.`,`Change the teacher sign-in code? Every teacher will need to sign in again with the new code.`),async()=>{await I(`tcodeSet`,{code:e}),O.f.tcn=``,K(`تم تغيير رمز دخول المعلمين.`,`The teacher sign-in code was changed.`),$()},p(`تغيير`,`Change`))},R.pwChange=async()=>{try{await I(`pwChange`,{old:String(B(`pwo`)),password:String(B(`pwn`))}),O.f.pwo=``,O.f.pwn=``,K(`تم تغيير كلمة المرور.`,`The password was changed.`),$()}catch(e){F(e)}},R.setSave=async()=>{let e=E.settings.get(`main`)||{},t=O.f.cauto==null?e.auto!==!1:!!O.f.cauto;try{await I(`setSave`,{year:B(`cy`,Te()),sem:+B(`cs`,e.manualSem||Ee()),auto:t}),O.f.cauto=null,O.year=null,O.sem=null,K(`تم حفظ الإعدادات.`,`Settings saved.`),$()}catch(e){F(e)}},R.memoDel=()=>{let{sid:e,sj:t,sem:n}=O.memo,r=(mn(e,t,A(),n)||{}).id;Q(p(`حذف مذكرة ${v(t)} للطالب ${N(e)} بجميع نسخها نهائيًا؟`,`Permanently delete the ${v(t)} notes for ${N(e)}, with all versions?`),async()=>{await I(`memoDel`,{id:r}),K(`حُذفت المذكرة.`,`Notes deleted.`),X()},p(`حذف`,`Delete`))},R.wipe=()=>{let e=String(B(`wpw`));if(!e)return q(`اكتب رمز الحماية الصحيح لتأكيد الحذف.`,`Type the correct security code to confirm.`);Q(p(`سيُحذف نهائيًا كل ما أُدخل للتجربة: الجدولات، الاختبارات، المذكرات، طلبات الدعم، متطلبات الطلاب، الأنشطة والمشاركات، الاستبيانات، الإشعارات وسجل الإنجاز. تبقى أسماء الطلاب والمعلمين والإعدادات. لا يمكن التراجع.`,`Everything entered while testing will be permanently deleted: schedules, exams, notes, support requests, student requirements, activities and submissions, surveys, notifications and the achievement log. Student and teacher names and settings are kept. This cannot be undone.`),async()=>{Ut(p(`جارٍ حذف بيانات التجربة…`,`Deleting test data…`),``,null,15e3),await I(`wipe`,{password:e}),O.f.wpw=``,ct=new Set,K(`تم حذف جميع بيانات التجربة. المنصة جاهزة للتشغيل الفعلي.`,`All test data was deleted. The platform is ready for real use.`)},p(`حذف كل بيانات التجربة`,`Delete all test data`))},R.testSnd=()=>{Ye(),Xe(2),Ze(p(`هذا اختبار للتنبيه الصوتي في منصة دعم`,`This is a test of the Daam voice alert`))};let Mn={req:[`طلبات الدعم الفوري`,`Instant support requests`],sched:[`جدولات الاختبارات`,`Exam schedules`],exam:[`مراجعة الاختبارات`,`Exam review`],reqs:[`متطلبات الطلاب`,`Student requirements`],memo:[`مذكرات الطلاب`,`Student notes`],parent:[`أولياء الأمور`,`Parents`],admin:[`إدارة البيانات`,`Data management`]},Nn={req_status:`req`,req_del:`req`,sched_status:`sched`,exam_status:`exam`,exam_del:`exam`,req_save:`reqs`,req_bulk:`reqs`,memo_approve:`memo`,memo_del:`memo`,mreq_save:`memo`,act_del:`parent`,sub_del:`parent`,act_save:`parent`,act_review:`parent`,survey_save:`parent`,survey_reopen:`parent`,remind:`parent`,stu_save:`admin`,stu_del:`admin`,t_add:`admin`,t_del:`admin`,settings:`admin`,arch_del:`admin`,arch_bulk:`admin`,wipe:`admin`,pw_set:`admin`,pw_change:`admin`,template_set:`admin`,part_set:`req`,part_del:`req`,prompt_save:`admin`,tcode:`admin`};function Pn(e){let t=e.p||{},n=t.subject?v(t.subject):``,r=t.grade?y(t.grade,t.section):``,i=t.student?N(t.student):``,a=t.sem?b(t.sem):``;switch(e.type){case`req_status`:return p(`${C(pe,t.rt)} للطالب ${i} (طلب ${t.teacher}): ${C(me,t.status)}`,`${C(pe,t.rt)} for ${i} (requested by ${t.teacher}): ${C(me,t.status)}`)+(t.action?p(` — الإجراء: `,` — Action: `)+t.action:``)+(t.outcome?p(` — النتيجة: `,` — Outcome: `)+t.outcome:``);case`req_del`:return p(`حذف طلب ${C(pe,t.rt)} للطالب ${i} (طلب ${t.teacher})`,`Deleted the ${C(pe,t.rt)} request for ${i} (requested by ${t.teacher})`);case`sched_status`:return p(`جدولة ${x(t.xt)} في ${n} — ${r} (${t.teacher}): ${C(fe,t.status)}`,`Schedule for ${x(t.xt)} in ${n} — ${r} (${t.teacher}): ${C(fe,t.status)}`);case`exam_status`:return p(`اختبار ${n} — ${a} — ${r} (${t.teacher}): ${C(S,t.status)}`,`${n} exam — ${a} — ${r} (${t.teacher}): ${C(S,t.status)}`)+(t.comment?p(` — الملاحظات: `,` — Comments: `)+t.comment:``);case`exam_del`:return p(`حذف اختبار ${n} — ${a} — ${r} (${t.teacher})`,`Deleted the ${n} exam — ${a} — ${r} (${t.teacher})`);case`req_save`:return p(`تحديد متطلبات الطالب ${i} — ${a} ${t.year}: ${t.n} اختبارات مطلوبة`,`Set requirements for ${i} — ${a} ${t.year}: ${t.n} exams required`);case`req_bulk`:return t.what===`teachers_clear`?p(`إلغاء إسناد المعلمين من الجدول المدرسي: يرفع كل معلم اختبارات طلابه بنفسه`,`Cleared the teachers assigned from the timetable: each teacher uploads their own students’ exams`):t.what===`teachers`?p(`تحديد المعلم المسؤول عن كل اختبار مطلوب من الجدول المدرسي (الصفوف 1–10)`,`Set the responsible teacher for each required exam from the school timetable (grades 1–10)`):p(`تحديد الاختبارات المطلوبة لطلاب الصفوف 1–10 (الفصول الثلاثة) — ${t.year}: ${t.n} اختبارًا مطلوبًا`,`Set required exams for grades 1–10 (all three semesters) — ${t.year}: ${t.n} exams required`);case`memo_approve`:return t.on?p(`اعتماد مذكرة ${n} للطالب ${i} وإتاحتها لولي الأمر`,`Approved ${n} notes for ${i} and shared them with the parent`):p(`إلغاء اعتماد مذكرة ${n} للطالب ${i}`,`Withdrew approval of ${n} notes for ${i}`);case`mreq_save`:return p(`تحديد المذكرات المطلوبة للطلاب — ${t.year}: ${t.n} مذكرة مطلوبة`,`Set required notes for students — ${t.year}: ${t.n} notes required`);case`memo_del`:return p(`حذف مذكرة ${n} للطالب ${i}`,`Deleted ${n} notes for ${i}`);case`act_del`:return p(`حذف نشاط أسري: `,`Deleted family activity: `)+t.title;case`sub_del`:return p(`حذف مشاركة ولي أمر الطالب ${i} في نشاط «${t.title}»`,`Deleted the submission from the parent of ${i} for “${t.title}”`);case`act_save`:return(t.edit?p(`تعديل نشاط أسري: `,`Edited family activity: `):p(`إضافة نشاط أسري: `,`Added family activity: `))+t.title+` — `+a;case`act_review`:return(t.status===`approved`?p(`اعتماد مشاركة ولي أمر الطالب `,`Approved the submission from the parent of `):p(`طلب استكمال من ولي أمر الطالب `,`Asked for completion from the parent of `))+i+p(` في نشاط «`,` for “`)+t.title+p(`»`,`”`);case`survey_save`:return p(`إعداد أو تحديث استبيان الرضا — ${a}`,`Prepared or updated the satisfaction survey — ${a}`);case`survey_reopen`:return p(`إعادة فتح الاستبيان لولي أمر الطالب ${i}`,`Reopened the survey for the parent of ${i}`);case`remind`:return p(`إرسال تذكير لولي أمر الطالب ${i}`,`Sent a reminder to the parent of ${i}`);case`stu_save`:return p(`إضافة أو تعديل بيانات الطالب `,`Added or edited student `)+t.name;case`stu_del`:return p(`حذف الطالب من القوائم: `,`Removed student from lists: `)+t.name;case`t_add`:return p(`إضافة معلم: `,`Added teacher: `)+t.name;case`t_del`:return p(`حذف معلم من القائمة: `,`Removed teacher from the list: `)+t.name;case`arch_del`:return t.kind===`exam`?p(`حذف نهائي من الأرشيف: اختبار ${n} — ${a} — ${r} (${t.teacher}) — ${t.year}`,`Permanently deleted from the archive: ${n} exam — ${a} — ${r} (${t.teacher}) — ${t.year}`):p(`حذف نهائي من الأرشيف: جدولة ${x(t.xt)} في ${n} — ${r} (${t.teacher}) بتاريخ ${h(t.date)}`,`Permanently deleted from the archive: ${x(t.xt)} schedule in ${n} — ${r} (${t.teacher}) on ${h(t.date)}`);case`arch_bulk`:return p(`حذف نتائج الأرشيف المعروضة: ${t.exams} اختبار و${t.schedules} جدولة`,`Deleted the archive results shown: ${t.exams} exam(s) and ${t.schedules} schedule(s)`);case`template_set`:return p(`تحديث ${zn(t.key)}: ${t.name}`,`Updated the ${zn(t.key)}: ${t.name}`);case`pw_set`:return p(`تحديد كلمة مرور معلمي التربية الخاصة`,`Set the special education password`);case`pw_change`:return p(`تغيير كلمة مرور معلمي التربية الخاصة`,`Changed the special education password`);case`wipe`:return p(`حذف بيانات التجربة قبل التشغيل الفعلي`,`Deleted the test data before going live`);case`part_set`:return p(`${t.status===`approved`?`اعتماد`:`اعتذار عن`} شراكة: ${nt(t.pt,t.title)} — ${i} (طلب ${t.teacher})`,`${t.status===`approved`?`Approved`:`Declined`} partnership: ${nt(t.pt,t.title)} — ${i} (requested by ${t.teacher})`);case`part_del`:return p(`حذف شراكة: ${nt(t.pt,t.title)} — ${i} (${t.teacher})`,`Deleted partnership: ${nt(t.pt,t.title)} — ${i} (${t.teacher})`);case`prompt_save`:return t.reset?p(`استعادة الأمر الأصلي لـ«أمر متطلبات منصة دعم»`,`Restored the original Daam requirements prompt`):p(`تحديث «أمر متطلبات منصة دعم» ونشره للمعلمين`,`Updated the Daam requirements prompt for teachers`);case`tcode`:return p(`تغيير رمز دخول معلمي التعليم العام`,`Changed the general education teacher sign-in code`);case`settings`:return t.auto?p(`تحديث العام الحالي: ${t.year} — الفصل تلقائي حسب التقويم الأكاديمي`,`Updated current year: ${t.year} — semester set automatically from the academic calendar`):p(`تحديث العام والفصل الحالي: ${t.year} — ${b(t.sem)}`,`Updated current year and semester: ${t.year} — ${b(t.sem)}`)}return e.type}let Fn=e=>V(p(`رمز الحماية للتأكيد`,`Security code to confirm`),`<input type="password" class="ltr" data-f="${e}" autocomplete="off" value="${m(B(e))}">`),In=()=>`<div class="row">${s?``:W(`repPrint`,p(`طباعة`,`Print`),{ic:`print`})}${W(`repXlsx`,p(`تنزيل Excel`,`Download Excel`),{ic:`dl`})}${W(`repPdf`,p(`تنزيل PDF`,`Download PDF`),{cls:`p`,ic:`dl`})}</div>`;Xt.t.push([`report`,`chart`,`تقريري`,`My Report`]);let Ln=[{key:`iep`,ic:`form`,ar:`قالب الخطة التربوية الفردية`,en:`Individual Education Plan (IEP) template`,dAr:`يكتب فيه المعلم الخطة التربوية الفردية للطالب.`,dEn:`The teacher writes the student's individual education plan in this template.`,fmt:`Word`},{key:`exam`,ic:`file`,ar:`قالب الاختبار المعتمد`,en:`Approved exam template`,dAr:`القالب الرسمي لاختبار نهاية الفصل لطلبة أصحاب الهمم؛ يُستخدم كما هو دون تغيير تصميمه.`,dEn:`The official end-of-semester exam template for Students of Determination; use it as it is, without changing its design.`,fmt:`PowerPoint`}],Rn=[`docx`,`pptx`,`xlsx`,`pdf`],zn=e=>{let t=Ln.find(t=>t.key===e);return t?p(t.ar,t.en):e},Bn=e=>E.templates.get(e),Vn=e=>`<p class="xs mut">${m(e.file.name)} — ${ie(e.file.size)} — ${p(`آخر تحديث: `,`Last updated: `)}${h(e.at)}${e.by?` — `+m(e.by):``}</p>`;Xt.t.push([`templates`,`file`,`القوالب المعتمدة`,`Approved Templates`]),z.t.templates=()=>`${G(`القوالب المعتمدة`,`Approved Templates`,p(`نزّل القالب وعدّل عليه في Word أو PowerPoint كما هو، دون تغيير تصميمه. يحدّث معلم التربية الخاصة هذه القوالب عند الحاجة، فنزّل أحدث نسخة في كل مرة.`,`Download the template and edit it in Word or PowerPoint as it is, without changing its design. The special education teacher updates these templates when needed, so download the latest version each time.`))}
  <div class="sgrid">${Ln.map(e=>{let t=Bn(e.key);return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${T(e.ic)} ${m(p(e.ar,e.en))}</h3><span class="bd c-blue">${e.fmt}</span></div><p class="sm">${m(p(e.dAr,e.dEn))}</p>${t?Vn(t)+`<div class="row">${W(`tplDl`,p(`تنزيل القالب`,`Download template`),{cls:`p`,ic:`dl`,d:{k:e.key}})}</div>`:`<p class="sm mut">${p(`لم يرفع معلم التربية الخاصة هذا القالب بعد.`,`The special education teacher has not uploaded this template yet.`)}</p>`}</div>`}).join(``)}</div>`,R.tplDl=async e=>{let t=Bn(e.k);if(t){Ut(p(`جارٍ تجهيز الملف…`,`Preparing the file…`));try{await We(t.file.name,await Ue(t.file))}catch(e){F(e)}}};let Hn=()=>`<div class="card col"><h2>${p(`القوالب المعتمدة لمعلمي التعليم العام`,`Approved templates for general education teachers`)}</h2><p class="sm mut">${p(`ما ترفعه هنا يظهر فورًا لجميع المعلمين في «القوالب المعتمدة» ويحل محل النسخة السابقة. الصيغ المسموحة: Word وPowerPoint وExcel وPDF حتى 20 ميجابايت.`,`What you upload here appears at once for every teacher under “Approved Templates” and replaces the previous version. Allowed formats: Word, PowerPoint, Excel and PDF, up to 20 MB.`)}</p>
  ${Ln.map(e=>{let t=Bn(e.key);return`<div class="card col" style="gap:8px;padding:14px"><h3>${m(p(e.ar,e.en))}</h3>${t?Vn(t)+`<div class="row">${W(`tplDl`,p(`تنزيل النسخة الحالية`,`Download current version`),{cls:`s`,ic:`dl`,d:{k:e.key}})}</div>`:`<p class="sm mut">${p(`لم يُرفع بعد.`,`Not uploaded yet.`)}</p>`}${Nt(`tpl_`+e.key,`.docx,.pptx,.xlsx,.pdf`,p(`اختر ملف القالب الجديد`,`Choose the new template file`))}<div class="row">${W(`tplUp`,O.tplBusy===e.key?p(`جارٍ الرفع…`,`Uploading…`):t?p(`استبدال القالب`,`Replace template`):p(`رفع القالب`,`Upload template`),{cls:`p`,ic:`up`,d:{k:e.key},dis:!!O.tplBusy})}</div></div>`}).join(``)}</div>`;R.tplUp=async e=>{let t=O.files[`tpl_`+e.k];if(!t)return q(`اختر ملف القالب أولًا.`,`Choose the template file first.`);O.tplBusy=e.k,$();try{let n=await He(t,Rn,`template`);await I(`templateSet`,{key:e.k,fileId:n}),O.files[`tpl_`+e.k]=null,K(`تم نشر القالب للمعلمين.`,`The template is now published for teachers.`)}catch(e){F(e)}O.tplBusy=null,$()},Xt.t.push([`prompt`,`copy`,`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`]);let Un=()=>O.plang||f,Wn=()=>E.prompt&&E.prompt.get(`prompt`)||null,Gn=e=>{let t=Wn();return t&&t[e]||(e===`ar`?`# أمر متطلبات منصة دعم
## إعداد المذكرة التعليمية واختبار نهاية الفصل الدراسي لطلبة أصحاب الهمم

أنت متخصص في التربية الخاصة، وإعداد المناهج التعليمية، وتصميم المذكرات والاختبارات المدرسية لطلبة أصحاب الهمم، وفق المناهج والموجهات المعتمدة من وزارة التربية والتعليم في دولة الإمارات العربية المتحدة.

سأرفق لك 3 ملفات أساسية:

1. **الخطة التعليمية للفصل الدراسي:** وتتضمن الأهداف والمهارات والموضوعات المطلوب تدريسها وقياسها.
2. **كتاب المادة الدراسية:** وهو المرجع العلمي الأساسي لإعداد المحتوى والأسئلة.
3. **قالب الاختبار المعتمد:** وهو قالب رسمي بصيغة PowerPoint، ويجب استخدامه كما هو دون تغيير تصميمه أو تنسيقه.

مهمتك هي دراسة الملفات الثلاثة بعناية، ثم إعداد مذكرة تعليمية واختبار نهاية الفصل الدراسي وتدريبات تحاكي الاختبار، والاختبار التكويني الأول والاختبار التكويني الثاني، مع الالتزام الكامل بالتعليمات التالية.

---

# أولاً: دراسة وتحليل المرفقات

قبل البدء في إعداد الملفات:

1. اقرأ الخطة التعليمية وحدد جميع الأهداف والمهارات والموضوعات المقررة.
2. راجع كتاب المادة وحدد الدروس والمعلومات المرتبطة بكل هدف.
3. تعرف على الصف الدراسي والحلقة الدراسية والمادة من الملفات المرفقة.
4. راجع قالب الاختبار المعتمد وافهم طريقة تنظيمه وتوزيع أقسامه ودرجاته.
5. تأكد من توافق الأهداف الموجودة في الخطة مع المحتوى الموجود في الكتاب.
6. لا تضف أي أهداف أو موضوعات غير واردة في الخطة التعليمية.

إذا وجدت نقصاً أو تعارضاً بين الملفات، أو تعذر تحديد الحلقة الدراسية، أو لم تتوفر لديك الموجهات الرسمية اللازمة، اطلب التوضيح قبل البدء ولا تفترض معلومات من عندك.

# ثانياً: الالتزام بالموجهات العامة لاختبارات أصحاب الهمم

يجب الالتزام بالموجهات العامة المعتمدة لاختبارات أصحاب الهمم، ومراعاة الفروق الفردية ومستويات الطلبة، مع الالتزام بالتقسيم التالي:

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

جميع الاختبارات في الحلقات الثلاث يجب أن تكون من 100 درجة بالضبط.

يجب توزيع الدرجات وفق النسب التالية:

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
9. أضف في نهاية الاختبار خانة واضحة للمجموع النهائي: 100 درجة.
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

أنشئ مذكرة تعليمية متكاملة بناءً على الخطة التعليمية وكتاب المادة.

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

# سادساً مكرر: وضوح الخط وسهولة القراءة وتقليل حجم الملفات

هذه التعليمات إلزامية ويجب تطبيقها على المذكرة التعليمية والاختبار والتدريبات وجميع الملفات الناتجة.

## أولاً: وضوح الخط وحجمه

يجب تصميم جميع الملفات بما يضمن سهولة القراءة لطلبة أصحاب الهمم، مع مراعاة الفروق الفردية وصعوبات التعلم وضعف البصر.

### في المذكرة التعليمية (Word):

- استخدام خط عربي واضح وسهل القراءة.
- حجم خط المتن لا يقل عن 18 نقطة، ويفضل 20 نقطة عند ملاءمة مساحة الصفحة.
- العناوين الرئيسية بحجم 24–28 نقطة.
- العناوين الفرعية بحجم 20–22 نقطة.
- استخدام تباعد مناسب بين الأسطر والفقرات.
- ترك مساحات بيضاء كافية بين الشروحات والتدريبات.
- عدم تكديس المعلومات أو وضع نصوص كثيرة في الصفحة الواحدة.
- إبراز الكلمات والمفاهيم المهمة بطريقة واضحة.
- التأكد من وضوح النص عند الطباعة بالأبيض والأسود أيضاً.

### في اختبار نهاية الفصل (PowerPoint):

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
| A4 رأسي 21 × 29.7 سم (مقاس قالب الاختبار المعتمد للمدرسة) | 25 | 23 |
| A4 أفقي أو 4:3 (عرض الشريحة 27.5 سم أو أقل) | 24 | 22 |
| عريض 16:9 (عرض الشريحة 33.867 سم) | 29 | 26 |
| مقاس آخر | 24 ÷ (عرض الطباعة 28.7 سم ÷ عرض الشريحة)، مقرّباً للأعلى | 22 ÷ (عرض الطباعة 28.7 سم ÷ عرض الشريحة)، مقرّباً للأعلى |

4. إذا كانت الشريحة رأسية (Portrait)، استخدم عرض الطباعة 20 سم بدل 28.7 سم في الحساب (الورقة A4 بعد هوامش الطابعة).
5. لا تستخدم أي حجم أصغر من الجدول، وإذا لم تتسع الشريحة أضف شرائح جديدة.
6. في قالب المدرسة المعتمد: نصوص «س ( ): اكتب السؤال هنا» مكتوبة بخط Arial حجم 16، وهي أماكن للأسئلة وليست عناصر ثابتة. اكتب الأسئلة بخط Arial بالأحجام أعلاه (25 للسؤال و23 للبدائل)، ولا تُبقِ حجم 16. العناوين الثابتة في القالب (مثل «الجزء: الموضوعي» و«لكل مفردة … درجات» وبيانات الغلاف) تبقى بخطها وحجمها كما هي، مع تعديل قيمها لتطابق الاختبار.
7. القالب يتسع لثلاثة أسئلة في الشريحة بحجم 16؛ بالأحجام المطلوبة ضع سؤالاً أو سؤالين في الشريحة، وأضف شرائح بنفس التصميم حتى تكتمل الأسئلة.
8. اذكر في نهاية عملك مقاس شريحة القالب وأحجام الخط التي استخدمتها.
9. ذكّر المعلم بطباعة الاختبار بخيار «شرائح بملء الصفحة» مع تفعيل «ملاءمة للورق»، ودون طباعة عدة شرائح في الورقة الواحدة، لأن ذلك يصغّر الخط.

### ملاحظة مهمة بشأن القالب المعتمد:

إذا كان قالب PowerPoint الأصلي يحتوي على خطوط صغيرة، حافظ على الهوية والتصميم العام للقالب، مع تحسين حجم النصوص المضافة بما يسمح بقراءتها بوضوح، دون تغيير العناصر الثابتة المعتمدة.

لا تجعل الالتزام بعدد الشرائح سبباً في تصغير الخط أو التضحية بسهولة القراءة.

الأولوية هي أن يتمكن الطالب من قراءة السؤال والاختيارات بوضوح دون إجهاد بصري.

## ثانياً: تقليل حجم الملفات دون التأثير على الجودة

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

## ثالثاً: فحص الملفات قبل التسليم

قبل تسليم الملفات النهائية:

- تأكد من أن حجم كل ملف مناسب للرفع على منصة دعم.
- حاول تقليل حجم الملفات قدر الإمكان دون التأثير على وضوحها.
- افتح الملفات وتحقق من أن الخطوط واضحة عند العرض والطباعة.
- تأكد من أن الصور والرسومات ما زالت واضحة بعد الضغط.
- تأكد من عدم حدوث أي تشوه في التنسيق نتيجة تقليل حجم الملفات.
- تأكد من أن الملفات تفتح بصورة طبيعية على برامج Microsoft Office.

**الأولوية الأساسية: وضوح المحتوى للطالب أولاً، ثم تقليل حجم الملف دون التضحية بجودة القراءة والطباعة.**

# سابعاً: إضافة تدريب على اختبار نهاية الفصل في نهاية المذكرة

في نهاية المذكرة، أضف قسماً مستقلاً بعنوان:

**تدريب على اختبار نهاية الفصل الدراسي**

يجب أن يكون هذا القسم بمثابة محاكاة تدريبية للاختبار الفعلي.

الشروط:

1. أن يحاكي أنواع الأسئلة المقررة للحلقة الدراسية.
2. أن يتضمن تدريبات على جميع المهارات التي يقيسها الاختبار.
3. أن يتناسب مع مستوى الطالب.
4. أن يحتوي على أسئلة متنوعة وليست منسوخة حرفياً من الاختبار.
5. أن تكون أسئلته مشابهة للاختبار من حيث طريقة الصياغة ومستوى الصعوبة.
6. أن يساعد الطالب على فهم طريقة الإجابة والاستعداد للاختبار الفعلي.
7. أن يتضمن تدريباً كافياً على الاختيار من متعدد والأنواع الأخرى المقررة للحلقة.

# ثامناً: الحفاظ على قالب الاختبار المعتمد بصيغة PowerPoint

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

1. **الفصل الدراسي في الغلاف:** اكتب الفصل الصحيح (الأول أو الثاني أو الثالث) كما هو في الخطة التعليمية المرفقة. إذا لم يكن الفصل واضحاً في الملفات، اسأل المعلم قبل إعداد الاختبار ولا تُبقِ القيمة المكتوبة في القالب.
2. **العام الدراسي:** 2026-2027.
3. **بيانات الغلاف الأخرى:** المادة والصف، وتبقى خانات اسم الطالب ورقمه فارغة ليكتبها الطالب.
4. **جدول الدرجات في الغلاف:** الجزء الموضوعي (الاختيار من متعدد) = 75، والجزء المقالي (الأنواع الأخرى المقررة للحلقة) = 25، والمجموع = 100.
5. **عنوان الجزء في كل شريحة:** «الجزء: الموضوعي» لشرائح الاختيار من متعدد، و«الجزء: المقالي» لشرائح الأنواع الأخرى.
6. **عبارة «لكل مفردة … درجات» في كل شريحة:** اكتب الدرجة الصحيحة لأسئلة تلك الشريحة وفق توزيعك. القيمة الموجودة في القالب (5 درجات) مثال فقط، ولا تصلح دائماً؛ فمثلاً في الحلقة الأولى 15 سؤالاً × 5 = 75 فقط. إذا اختلفت درجات الأسئلة داخل الشريحة الواحدة، اكتب درجة كل سؤال بجواره.
7. تحقق في النهاية من أن مجموع درجات الأسئلة يساوي 75 للجزء الموضوعي و25 للجزء المقالي، وأن ذلك مطابق لجدول الدرجات في الغلاف ولنموذج الإجابة.
8. **في اختبارات مادة اللغة الإنجليزية فقط:** استبدل عبارة «الجزء الموضوعي» بكلمة **Reading**، وعبارة «الجزء المقالي» بكلمة **Writing**، في عناوين الشرائح وفي جدول الدرجات في الغلاف، دون أي تغيير آخر في القالب.

## الكتابة في الشريحة الأولى (الغلاف) — لجميع الاختبارات

- أي نص تكتبه أو تعدّله في الشريحة الأولى (الغلاف) يكون **بمحاذاة الوسط**.
- النصوص الموجودة في الغلاف التي لا تحتاج تعديلاً تبقى كما هي تماماً: لا تلمسها ولا تغيّر خطها أو حجمها أو لونها أو محاذاتها أو مكانها.
- ينطبق هذا على جميع الاختبارات (نهاية الفصل والتكوينيين) ولجميع المواد.

لا تنشئ اختباراً جديداً بتصميم مختلف، ولا تحول القالب إلى Word أو PDF باعتباره الملف الأصلي المطلوب.

إذا لم تكن المساحة المتاحة في القالب كافية لعرض الأسئلة بوضوح، أضف شرائح جديدة باستخدام التصميم والتنسيق الأصليين للقالب، ولا تحذف أو تختصر محتوى الأسئلة ولا تصغر الخط بصورة تضر بوضوح القراءة.

إذا كان القالب غير قابل للتحرير أو ظهرت مشكلة تقنية تمنع الحفاظ على تنسيقه، أخبرني بالمشكلة قبل إجراء أي تغيير على التصميم.

# ثامناً مكرر: الاختبار التكويني الأول والاختبار التكويني الثاني

أعدّ اختبارين تكوينيين من خطة الطالب نفسها، إضافة إلى اختبار نهاية الفصل:

## المحتوى

- **الاختبار التكويني الأول:** يغطي أهداف ومهارات **النصف الأول** من خطة الطالب للفصل الدراسي فقط.
- **الاختبار التكويني الثاني:** يغطي أهداف ومهارات **النصف الثاني** من خطة الطالب للفصل الدراسي فقط.
- قسّم أهداف الخطة بالترتيب الوارد فيها إلى نصفين متقاربين في العدد، دون تقسيم الهدف الواحد بين الاختبارين.
- اذكر في بداية عملك قائمة الأهداف التي يغطيها كل اختبار تكويني.
- لا تكرر في الاختبارين التكوينيين أسئلة اختبار نهاية الفصل نفسها؛ استخدم أسئلة مختلفة تقيس الأهداف نفسها.

## عدد الأسئلة والدرجات

لجميع الحلقات (الصفوف 1–12):

- **عدد الأسئلة: 20 سؤالاً** في كل اختبار تكويني.
- **نوع الأسئلة: اختيار من متعدد فقط، ولكل سؤال 4 بدائل**، بديل واحد منها صحيح.
- **الدرجة: 20 درجة**، لكل سؤال درجة واحدة.
- لا توجد أنواع أسئلة أخرى في الاختبارين التكوينيين (لا توصيل ولا ملء فراغ ولا إجابة قصيرة)، ولا تنطبق عليهما نسبة 75% الخاصة باختبار نهاية الفصل.
- تنطبق جميع ضوابط صياغة الأسئلة والأرقام الإنجليزية.
- وزّع الإجابات الصحيحة على البدائل الأربعة بشكل متوازن، ولا تجعلها نمطاً متكرراً.
- **استثناء مادة اللغة الإنجليزية:** الاختباران التكوينيان في اللغة الإنجليزية يتكونان من **Reading** و**Writing** وفق قسم «توجيهات خاصة باختبارات مادة اللغة الإنجليزية» أدناه، وليس من الاختيار من متعدد فقط (التفاصيل في ذلك القسم).

## الملف والقالب

- كل اختبار تكويني في ملف PowerPoint مستقل، على نسخة من **قالب الاختبار المعتمد نفسه**.
- غيّر عنوان الغلاف إلى «الاختبار التكويني الأول» أو «الاختبار التكويني الثاني»، وعدّل الفصل الدراسي والعام والمادة والصف.
- جدول الدرجات في الغلاف: الجزء الموضوعي 20، والجزء المقالي «—» (لا يوجد)، والمجموع 20.
- عنوان الجزء في كل شريحة: «الجزء: الموضوعي»، وعبارة «لكل مفردة درجة واحدة».
- نفس أحجام الخط وقواعد «حجم الشريحة»: السؤال 24 نقطة والبدائل 22 نقطة على الورقة المطبوعة.
- احذف شرائح الأسئلة الزائدة غير المستخدمة من القالب، أو أضف شرائح بنفس التصميم عند الحاجة.
- **الشريحة الأخيرة في كل اختبار تكويني: نموذج الإجابة الرسمي** في شريحة واحدة، بنفس مواصفات نموذج إجابة اختبار نهاية الفصل (البند التاسع)، مع كتابة الدرجة الكلية 20.

# ثامناً مكرر (1): ربط المذكرة والاختبارات التكوينية بالتقويم الأكاديمي

**لا تعدّل الخطة نفسها:** لا تغيّر تواريخ الأهداف المكتوبة فيها ولا تضف إليها تواريخ. المطلوب هو أن تبني أنت جدولاً زمنياً لتدريس الأهداف حسب التقويم الأكاديمي، وتبني عليه المذكرة والاختباريْن التكوينيين.

## مواعيد التقويم الأكاديمي 2026-2027 (وزارة التربية والتعليم)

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
4. إذا كان تاريخ اليوم قد تجاوز بداية الفصل، ابدأ الجدول من تاريخ اليوم، وأخبر المعلم بذلك.

## في المذكرة التعليمية

- أضف في أول المذكرة جدولاً بعنوان «الجدول الزمني لتدريس الأهداف» بالأعمدة: الهدف، الدروس المرتبطة به، من تاريخ، إلى تاريخ.
- رتّب دروس المذكرة حسب هذا الجدول، واكتب تحت عنوان كل هدف أو درس فترة تدريسه (من – إلى).

## في الاختبارين التكوينيين

- **النصف الأول من الأهداف:** هو أهداف الجدول التي تنتهي أولاً. اذكر تاريخ انتهاء آخر هدف فيها، فالاختبار التكويني الأول يكون بعده، ويحدد المعلم موعده بالضبط.
- **النصف الثاني من الأهداف:** ينتهي في آخر يوم لإنهاء الأهداف. الاختبار التكويني الثاني **يحدد المعلم موعده كما يشاء**؛ لا تقترح له موعداً.
- إذا ذكر المعلم في المحادثة موعد أي اختبار تكويني، اكتبه في غلاف ذلك الاختبار؛ وإلا اترك خانة التاريخ كما هي في القالب.

# ثامناً مكرر (2): توجيهات خاصة باختبارات مادة اللغة الإنجليزية (English Exams)

ينطبق هذا القسم فقط عندما تكون المادة في الملفات المرفقة هي **اللغة الإنجليزية**، ولا يغيّر شيئاً في اختبارات المواد الأخرى. جميع التعليمات العامة السابقة (القالب، الخط وحجمه، الأرقام، الدرجات من 100، نموذج الإجابة) تبقى كما هي.

- **المرجع الأساسي هو الخطة التربوية الفردية للطالب:** اختر المهارات والأسئلة منها فقط، ولا تُدرج في الاختبار أي مهارة لم تُستهدف أو لم تُدرَّس للطالب.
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

## عام لاختبار اللغة الإنجليزية

- استخدم صوراً تعليمية مناسبة عند الحاجة، خاصة في أسئلة المفردات والفهم والكتابة.
- الدرجات: **Reading = 75** و**Writing = 25**، والمجموع 100، ويظهر ذلك في جدول الدرجات في الغلاف بالمسميين Reading وWriting.
- عناوين الأجزاء في الشرائح: **Reading** بدل «الجزء: الموضوعي»، و**Writing** بدل «الجزء: المقالي»، دون أي تعديل آخر في القالب.
- نموذج الإجابة في الشريحة الأخيرة يذكر لكل سؤال قسمه (Reading أو Writing)، ولأسئلة الكتابة المفتوحة عناصر الإجابة المقبولة.

## الاختباران التكوينيان في اللغة الإنجليزية

- يتكون كل منهما أيضاً من **Reading** و**Writing** بنفس الأنماط أعلاه، مع قطعة قراءة قصيرة جداً خاصة بكل اختبار.
- الاختبار التكويني الأول يغطي النصف الأول من خطة الطالب، والثاني يغطي النصف الثاني.
- **20 سؤالاً أو مفردة، من 20 درجة**، لكل مفردة درجة واحدة: **Reading = 15** و**Writing = 5**.
- جدول الدرجات في الغلاف: Reading 15، Writing 5، والمجموع 20، وعناوين الشرائح Reading وWriting.
- قاعدة «20 سؤال اختيار من متعدد بأربعة بدائل» الخاصة بالاختبارين التكوينيين لا تنطبق على اللغة الإنجليزية.

# تاسعاً: إعداد نموذج الإجابة الرسمي

أنشئ نموذج إجابة رسمياً خاصاً بالمعلم، ويكون **الشريحة الأخيرة في ملف الاختبار نفسه** (PowerPoint)، ويتضمن:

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

1. **الترويسة الرسمية:** اسم المدرسة «مجمع زايد التعليمي – سهيلة»، وعبارة «نموذج إجابة اختبار نهاية الفصل الدراسي – أصحاب الهمم»، واستخدم شعار المدرسة الموجود في قالب الاختبار إن أمكن.
2. **بيانات الاختبار:** المادة، الصف، الفصل الدراسي، العام الدراسي 2026-2027، الحلقة، الدرجة الكلية 100.
3. **جدول الإجابات:** في جدول واحد منظم بالأعمدة: رقم السؤال، نوع السؤال، الإجابة الصحيحة، الدرجة.
   - في الاختيار من متعدد: رمز البديل الصحيح ونصه المختصر.
   - في التوصيل: أزواج المفردات الصحيحة ودرجة كل مفردة.
   - في ملء الفراغ: الإجابة المطلوبة لكل فراغ ودرجته.
   - في الإجابة القصيرة: عناصر الإجابة المقبولة بإيجاز ودرجة كل عنصر.
4. **ملخص الدرجات:** الجزء الموضوعي 75، والجزء المقالي 25، والمجموع 100.
5. **التوقيعات:** خانات لاسم وتوقيع معلم المادة، ومعلم التربية الخاصة (المراجعة)، والتاريخ.

ضوابط الورقة الواحدة:

- استخدم جدولاً مضغوطاً، ويمكن تقسيمه إلى عمودين متجاورين إذا كثرت الأسئلة.
- لا يقل حجم خط الجدول عن 11 نقطة، والترويسة 14–16 نقطة، بخط Arial.
- اختصر نص الإجابة ولا تكرر نص السؤال كاملاً.
- إذا لم تتسع الورقة، قلل المسافات والهوامش بشكل معقول، ولا تحذف أي إجابة أو درجة.
- استخدم الأرقام الإنجليزية فقط.
- أنشئ الشريحة بنفس تصميم شرائح القالب (الخلفية والترويسة والتذييل)، واكتب في أعلاها بوضوح: «نموذج الإجابة – خاص بالمعلم – لا يُسلَّم للطالب».
- أحجام الخط 24 و22 الخاصة بالأسئلة لا تنطبق على هذه الشريحة، لأنها للمعلم وليست للطالب.

# عاشراً: المراجعة النهائية وضمان الجودة

قبل تسليم الملفات، نفذ مراجعة شاملة تتضمن:

## مراجعة المذكرة:

- مطابقة المذكرة للخطة التعليمية.
- تغطية جميع الأهداف.
- صحة المعلومات.
- ملاءمة الشرح لمستوى الطلبة.
- وجود تدريب على الاختبار في النهاية.
- وضوح الخط وحجمه.
- سهولة القراءة والطباعة.
- مناسبة حجم الملف للرفع على المنصة.

## مراجعة الاختبار:

- الالتزام بعدد الأسئلة المحدد للحلقة.
- الالتزام بأنواع الأسئلة المحددة.
- الالتزام بنسبة 75% من الدرجات للاختيار من متعدد.
- صحة توزيع الدرجات من أصل 100.
- وضوح درجة كل سؤال وكل مفردة.
- استخدام الأرقام الإنجليزية فقط.
- صحة الإجابات.
- وضوح الخط والصور والأسئلة.
- عدم ازدحام الشرائح.
- عدم وجود نصوص مقطوعة أو متداخلة.
- التأكد من أن الطالب يستطيع قراءة الأسئلة والاختيارات بسهولة.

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

# الحادي عشر: الملفات النهائية المطلوبة

أريد تسليم 4 ملفات منفصلة:

## الملف الأول: المذكرة التعليمية

- بصيغة Word قابلة للتعديل.
- تشمل جميع الموضوعات والأهداف.
- تتضمن التدريبات والأنشطة.
- تتضمن في نهايتها تدريباً على اختبار نهاية الفصل.
- بخط عربي واضح وكبير ومناسب لطلبة أصحاب الهمم.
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

## نموذج الإجابة الرسمي (الشريحة الأخيرة في ملف الاختبار)

- خاص بالمعلم، وهو آخر شريحة في ملف الاختبار.
- نموذج رسمي بترويسة المدرسة وبيانات الاختبار وخانات التوقيع.
- **في شريحة واحدة فقط** تُطبع في ورقة واحدة (A4 رأسي).
- يتضمن الإجابات وتوزيع الدرجات التفصيلي.
- متطابق مع نسخة الاختبار النهائية.
- منظم وواضح وسهل الاستخدام.

## الملف الثالث: الاختبار التكويني الأول

- بصيغة PowerPoint على قالب الاختبار المعتمد، وعنوان غلافه «الاختبار التكويني الأول».
- يغطي النصف الأول من خطة الطالب: 20 سؤال اختيار من متعدد بأربعة بدائل، من 20 درجة.
- الشريحة الأخيرة فيه: نموذج الإجابة الرسمي.

## الملف الرابع: الاختبار التكويني الثاني

- بصيغة PowerPoint على قالب الاختبار المعتمد، وعنوان غلافه «الاختبار التكويني الثاني».
- يغطي النصف الثاني من خطة الطالب: 20 سؤال اختيار من متعدد بأربعة بدائل، من 20 درجة.
- الشريحة الأخيرة فيه: نموذج الإجابة الرسمي.

# الثاني عشر: تعليمات ختامية إلزامية

- لا تبدأ العمل قبل دراسة الملفات الثلاثة.
- لا تخترع أهدافاً أو معلومات غير موجودة في المصادر.
- لا تتجاهل أي هدف وارد في الخطة.
- لا تغير قالب الاختبار المعتمد.
- لا تتجاوز عدد الأسئلة المحدد للحلقة.
- لا تتجاوز أو تقل عن مجموع 100 درجة.
- لا تغير نسبة 75% المخصصة للاختيار من متعدد.
- لا تستخدم الأرقام الهندية أو العربية داخل الاختبار.
- لا تكتفِ بإعداد محتوى نصي؛ المطلوب ملفات فعلية قابلة للتعديل والتسليم.
- راجع الملفات بعد إنشائها وتأكد من سلامتها وجودتها.
- اجعل وضوح الخط وسهولة القراءة أولوية أساسية في جميع الملفات.
- لا تصغر الخط لاستيعاب المحتوى، بل أضف صفحات أو شرائح عند الحاجة.
- قلل حجم الملفات باستخدام ضغط الصور والوسائط دون التأثير على جودة المحتوى.
- تأكد من أن جميع الملفات النهائية مناسبة للرفع على منصة دعم.
- اجعل آخر شريحة في ملف الاختبار نموذج الإجابة الرسمي في شريحة واحدة.
- أعدّ الاختبار التكويني الأول (النصف الأول من الخطة) والاختبار التكويني الثاني (النصف الثاني من الخطة)، كلٌّ منهما 20 سؤال اختيار من متعدد بأربعة بدائل ومن 20 درجة، وفي آخر كل منهما نموذج إجابته.

**الهدف النهائي:** إنتاج مذكرة تعليمية واختبار نهاية فصل دراسي واختبارين تكوينيين متكاملين، متوافقين مع الخطة التعليمية وكتاب المادة والموجهات العامة لاختبارات أصحاب الهمم، مع المحافظة التامة على قالب الاختبار الرسمي المعتمد من المدرسة، وتوفير تجربة قراءة مريحة وواضحة للطالب، مع الحفاظ على أحجام ملفات صغيرة تسهل مشاركتها ورفعها على منصة دعم.
`:`# Daam Platform Requirements Prompt
## Preparing the study notes and the end-of-semester exam for students of determination (students with special needs)

You are a specialist in special education, curriculum development, and the design of school study notes and exams for students of determination, following the curricula and guidelines approved by the Ministry of Education of the United Arab Emirates.

I will attach 3 core files:

1. **The semester teaching plan:** it contains the objectives, skills and topics to be taught and assessed.
2. **The subject textbook:** the main academic reference for preparing the content and the questions.
3. **The approved exam template:** an official PowerPoint template that must be used as it is, without changing its design or formatting.

Your task is to study the three files carefully, then prepare study notes, an end-of-semester exam, practice exercises that simulate the exam, and formative exam 1 and formative exam 2, in full compliance with the following instructions.

---

# 1. Studying and analysing the attachments

Before you start preparing the files:

1. Read the teaching plan and identify all the required objectives, skills and topics.
2. Review the textbook and identify the lessons and information linked to each objective.
3. Identify the grade, the cycle and the subject from the attached files.
4. Review the approved exam template and understand how it is organised and how its sections and marks are distributed.
5. Make sure the objectives in the plan match the content of the textbook.
6. Do not add any objectives or topics that are not in the teaching plan.

If you find anything missing or contradictory between the files, cannot determine the cycle, or do not have the official guidelines you need, ask for clarification before starting and do not assume information of your own.

# 2. Following the general guidelines for exams of students of determination

Follow the approved general guidelines for exams of students of determination, take individual differences and students' levels into account, and keep to the following structure:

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

Every exam in all three cycles must be out of exactly 100 marks.

Distribute the marks as follows:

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
9. Add a clear total box at the end of the exam: 100 marks.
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

Create complete study notes based on the teaching plan and the textbook.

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

# 6 (continued). Clear fonts, easy reading and smaller files

These instructions are mandatory and apply to the study notes, the exam, the practice exercises and every file produced.

## A. Clear fonts and font sizes

Design every file so that it is easy to read for students of determination, taking into account individual differences, learning difficulties and low vision.

### In the study notes (Word):

- Use a clear, easy-to-read Arabic font.
- Body text no smaller than 18 pt, preferably 20 pt when the page space allows.
- Main headings 24–28 pt.
- Subheadings 20–22 pt.
- Use suitable spacing between lines and paragraphs.
- Leave enough white space between explanations and exercises.
- Do not crowd information or put too much text on one page.
- Highlight important words and concepts clearly.
- Make sure the text is also clear when printed in black and white.

### In the end-of-semester exam (PowerPoint):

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
| A4 portrait 21 × 29.7 cm (the size of the school's approved exam template) | 25 | 23 |
| A4 landscape or 4:3 (slide width 27.5 cm or less) | 24 | 22 |
| Widescreen 16:9 (slide width 33.867 cm) | 29 | 26 |
| Any other size | 24 ÷ (printable width 28.7 cm ÷ slide width), rounded up | 22 ÷ (printable width 28.7 cm ÷ slide width), rounded up |

4. If the slide is portrait, use a printable width of 20 cm instead of 28.7 cm in the calculation (A4 paper after printer margins).
5. Never use a size smaller than the table; if the slide cannot hold the content, add new slides.
6. In the school's approved template, the "س ( ): اكتب السؤال هنا" (write the question here) texts are in Arial 16; they are places for questions, not fixed elements. Write the questions in Arial at the sizes above (25 for questions, 23 for options) and do not keep size 16. The template's fixed headings (such as "الجزء: الموضوعي", "لكل مفردة … درجات" and the cover details) keep their font and size, with their values updated to match the exam.
7. The template fits three questions per slide at size 16; at the required sizes put one or two questions per slide and add slides with the same design until all questions are in.
8. At the end of your work, state the template's slide size and the font sizes you used.
9. Remind the teacher to print the exam with "Full Page Slides" and "Scale to Fit Paper" turned on, and not several slides per sheet, because that shrinks the font.

### Important note about the approved template:

If the original PowerPoint template uses small fonts, keep the template's identity and overall design, and enlarge the text you add so it can be read clearly, without changing the approved fixed elements.

Do not let keeping to a number of slides become a reason to shrink the font or sacrifice readability.

The priority is that the student can read the question and the options clearly without eye strain.

## B. Reducing file size without lowering quality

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

## C. Checking the files before delivery

Before delivering the final files:

- Make sure each file's size is suitable for uploading to the Daam platform.
- Reduce file sizes as much as possible without affecting clarity.
- Open the files and check that the fonts are clear on screen and in print.
- Make sure pictures and graphics are still clear after compression.
- Make sure the formatting has not been distorted by reducing the file size.
- Make sure the files open normally in Microsoft Office.

**The main priority: clear content for the student first, then a smaller file without sacrificing reading and print quality.**

# 7. Adding exam practice at the end of the notes

At the end of the notes, add a separate section titled:

**End-of-Semester Exam Practice**

This section must work as a practice simulation of the real exam.

Conditions:

1. It simulates the question types set for the cycle.
2. It includes practice on every skill the exam measures.
3. It suits the student's level.
4. It contains varied questions that are not copied word for word from the exam.
5. Its questions resemble the exam in wording and difficulty.
6. It helps the student understand how to answer and prepare for the real exam.
7. It includes enough practice on multiple choice and the other types set for the cycle.

# 8. Keeping the approved PowerPoint exam template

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

1. **Semester on the cover:** write the correct semester (first, second or third) as stated in the attached teaching plan. If the semester is not clear from the files, ask the teacher before preparing the exam; do not keep the value written in the template.
2. **Academic year:** 2026-2027.
3. **Other cover details:** the subject and grade; the student name and number boxes stay empty for the student to fill in.
4. **Marks table on the cover:** objective part (multiple choice) = 75, written part (the other types set for the cycle) = 25, total = 100.
5. **Part heading on each slide:** "الجزء: الموضوعي" (objective part) for multiple-choice slides and "الجزء: المقالي" (written part) for slides with the other types.
6. **"لكل مفردة … درجات" (marks per item) on each slide:** write the correct mark for that slide's questions according to your distribution. The value in the template (5 marks) is only an example and does not always fit; for example, in Cycle 1, 15 questions × 5 = only 75. If questions on one slide carry different marks, write each question's mark next to it.
7. Finally, check that the question marks add up to 75 for the objective part and 25 for the written part, matching the marks table on the cover and the answer key.
8. **In English-subject exams only:** replace "الجزء الموضوعي" (objective part) with **Reading** and "الجزء المقالي" (written part) with **Writing**, in the slide headings and in the marks table on the cover, with no other change to the template.

## Writing on the first slide (cover) — all exams

- Any text you write or edit on the first slide (the cover) is **centre-aligned**.
- Cover text that does not need changing stays exactly as it is: do not touch it or change its font, size, colour, alignment or position.
- This applies to every exam (end-of-semester and both formative exams) and every subject.

Do not create a new exam with a different design, and do not convert the template to Word or PDF as the required original file.

If the space in the template is not enough to show the questions clearly, add new slides using the template's original design and formatting; do not delete or shorten question content, and do not shrink the font in a way that harms readability.

If the template cannot be edited, or a technical problem prevents keeping its formatting, tell me about the problem before making any change to the design.

# 8 (continued). Formative exam 1 and formative exam 2

Prepare two formative exams from the same student plan, in addition to the end-of-semester exam:

## Content

- **Formative exam 1:** covers only the objectives and skills of the **first half** of the student's plan for the semester.
- **Formative exam 2:** covers only the objectives and skills of the **second half** of the student's plan for the semester.
- Split the plan's objectives, in the order they appear, into two halves of about the same size, without splitting one objective between the two exams.
- At the start of your work, list the objectives each formative exam covers.
- Do not reuse the end-of-semester exam questions in the formative exams; use different questions that measure the same objectives.

## Number of questions and marks

For all cycles (grades 1–12):

- **Number of questions: 20** in each formative exam.
- **Question type: multiple choice only, with 4 options per question**, one of them correct.
- **Marks: 20**, one mark per question.
- There are no other question types in the formative exams (no matching, fill in the blank or short answer), and the end-of-semester 75% rule does not apply to them.
- All the question-writing rules and English numerals apply.
- Spread the correct answers evenly across the four options and do not make them follow a pattern.
- **Exception for English:** the English formative exams are made of **Reading** and **Writing** following the "Instructions for English-subject exams" section below, not multiple choice only (details in that section).

## File and template

- Each formative exam is a separate PowerPoint file, on a copy of **the same approved exam template**.
- Change the cover title to "الاختبار التكويني الأول" (Formative exam 1) or "الاختبار التكويني الثاني" (Formative exam 2), and update the semester, year, subject and grade.
- Marks table on the cover: objective part 20, written part "—" (none), total 20.
- Part heading on every slide: "الجزء: الموضوعي" (objective part), and "لكل مفردة درجة واحدة" (one mark per item).
- The same font sizes and "Slide size" rules: question 24 pt and options 22 pt on the printed page.
- Delete the template's unused question slides, or add slides with the same design when needed.
- **The last slide of each formative exam: the official answer key** on a single slide, with the same specifications as the end-of-semester answer key (section 9), showing a total of 20.

# 8 (continued, 1). Linking the notes and formative exams to the academic calendar

**Do not edit the plan itself:** do not change the objective dates written in it and do not add dates to it. Instead, build your own teaching timeline for the objectives from the academic calendar, and base the notes and the two formative exams on it.

## Academic calendar 2026-2027 (Ministry of Education)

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
4. If today's date is already past the start of the semester, start the timeline from today and tell the teacher.

## In the study notes

- Add at the start of the notes a table titled "الجدول الزمني لتدريس الأهداف" (Objectives teaching timeline) with the columns: objective, related lessons, from date, to date.
- Order the lessons in the notes by this timeline, and write under each objective or lesson heading its teaching period (from – to).

## In the two formative exams

- **First half of the objectives:** the timeline objectives that finish first. State the end date of the last of them; formative exam 1 comes after it, and the teacher sets its exact date.
- **Second half of the objectives:** finishes on the last day to finish the objectives. **The teacher sets the date of formative exam 2 as they wish**; do not suggest one.
- If the teacher gives the date of a formative exam in the chat, write it on that exam's cover; otherwise leave the date box as it is in the template.

# 8 (continued, 2). Instructions for English-subject exams (English Exams)

This section applies only when the subject in the attached files is **English**; it changes nothing in exams for other subjects. All the general instructions above (template, font and size, numerals, marks out of 100, answer key) stay as they are.

- **The student's individual education plan is the main reference:** choose skills and questions only from it, and include no skill in the exam that was not targeted or taught to the student.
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

## General for the English exam

- Use suitable educational pictures when needed, especially in vocabulary, comprehension and writing questions.
- Marks: **Reading = 75** and **Writing = 25**, total 100, shown in the cover marks table as Reading and Writing.
- Part headings on the slides: **Reading** instead of "الجزء: الموضوعي", and **Writing** instead of "الجزء: المقالي", with no other change to the template.
- The answer key on the last slide states each question's section (Reading or Writing) and, for open writing questions, the acceptable answer elements.

## English formative exams

- Each one is also made of **Reading** and **Writing** with the same patterns above, with its own very short reading passage.
- Formative exam 1 covers the first half of the student's plan, and formative exam 2 the second half.
- **20 questions or items, out of 20 marks**, one mark per item: **Reading = 15** and **Writing = 5**.
- Marks table on the cover: Reading 15, Writing 5, total 20; slide headings Reading and Writing.
- The "20 multiple-choice questions with four options" rule for formative exams does not apply to English.

# 9. Preparing the official answer key

Create an official answer key for the teacher as **the last slide of the exam file itself** (PowerPoint), including:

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

1. **Official header:** the school name "مجمع زايد التعليمي – سهيلة" (Zayed Education Complex – Suhaila), the title "نموذج إجابة اختبار نهاية الفصل الدراسي – أصحاب الهمم" (End-of-semester exam answer key – students of determination), and the school logo from the exam template if possible.
2. **Exam details:** subject, grade, semester, academic year 2026-2027, cycle, total mark 100.
3. **Answer table:** one organised table with the columns: question number, question type, correct answer, mark.
   - Multiple choice: the letter of the correct option and its short text.
   - Matching: the correct pairs and the mark of each item.
   - Fill in the blank: the required answer for each blank and its mark.
   - Short answer: the acceptable answer elements, briefly, and the mark of each element.
4. **Marks summary:** objective part 75, written part 25, total 100.
5. **Signatures:** boxes for the name and signature of the subject teacher, the special education teacher (review), and the date.

One-page rules:

- Use a compact table; it may be split into two side-by-side columns if there are many questions.
- Table font no smaller than 11 pt and header 14–16 pt, in Arial.
- Keep answers short and do not repeat the full question text.
- If the page is not enough, reduce spacing and margins reasonably; never drop an answer or a mark.
- Use English numerals only.
- Build the slide with the same design as the template's slides (background, header and footer), and write clearly at its top: "نموذج الإجابة – خاص بالمعلم – لا يُسلَّم للطالب" (Answer key – for the teacher only – not for the student).
- The 24 pt and 22 pt sizes for questions do not apply to this slide, because it is for the teacher, not the student.

# 10. Final review and quality assurance

Before delivering the files, carry out a full review that includes:

## Reviewing the notes:

- The notes match the teaching plan.
- All objectives are covered.
- The information is correct.
- The explanations suit the students' level.
- There is exam practice at the end.
- The font is clear and large enough.
- The notes are easy to read and print.
- The file size is suitable for uploading to the platform.

## Reviewing the exam:

- The number of questions set for the cycle is respected.
- The question types set for the cycle are respected.
- Multiple choice makes up 75% of the marks.
- The marks are correctly distributed out of 100.
- Each question's and item's mark is clear.
- Only English numerals are used.
- The answers are correct.
- The font, pictures and questions are clear.
- The slides are not crowded.
- There is no cut-off or overlapping text.
- The student can read the questions and options easily.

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

# 11. The final files required

I want 4 separate files delivered:

## File 1: The study notes

- An editable Word file.
- Covers all topics and objectives.
- Includes the exercises and activities.
- Ends with end-of-semester exam practice.
- Uses a large, clear Arabic font suitable for students of determination.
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

## The official answer key (the last slide of the exam file)

- For the teacher; it is the last slide of the exam file.
- An official document with the school header, the exam details and signature boxes.
- **On a single slide only**, printed on one page (A4 portrait).
- Includes the answers and the detailed mark distribution.
- Matches the final version of the exam.
- Organised, clear and easy to use.

## File 3: Formative exam 1

- A PowerPoint file on the approved exam template, with the cover title "الاختبار التكويني الأول" (Formative exam 1).
- Covers the first half of the student's plan: 20 multiple-choice questions with four options, out of 20 marks.
- Its last slide: the official answer key.

## File 4: Formative exam 2

- A PowerPoint file on the approved exam template, with the cover title "الاختبار التكويني الثاني" (Formative exam 2).
- Covers the second half of the student's plan: 20 multiple-choice questions with four options, out of 20 marks.
- Its last slide: the official answer key.

# 12. Mandatory final instructions

- Do not start work before studying the three files.
- Do not invent objectives or information that are not in the sources.
- Do not ignore any objective in the plan.
- Do not change the approved exam template.
- Do not exceed the number of questions set for the cycle.
- Do not go above or below a total of 100 marks.
- Do not change the 75% share for multiple choice.
- Do not use Eastern Arabic (Hindi) numerals in the exam.
- Do not stop at text content; real, editable files ready for delivery are required.
- Review the files after creating them and make sure they are sound and of good quality.
- Make clear fonts and easy reading a core priority in all files.
- Do not shrink the font to fit the content; add pages or slides when needed.
- Reduce file sizes by compressing pictures and media without lowering content quality.
- Make sure all final files are suitable for uploading to the Daam platform.
- Make the last slide of the exam file the one-slide official answer key.
- Prepare formative exam 1 (first half of the plan) and formative exam 2 (second half of the plan), each with 20 multiple-choice questions of four options, out of 20 marks, each ending with its answer key.

**The final goal:** to produce complete study notes, an end-of-semester exam and two formative exams that match the teaching plan, the subject textbook and the general guidelines for exams of students of determination, while fully keeping the school's official approved exam template, giving the student a comfortable and clear reading experience, and keeping file sizes small so they are easy to share and upload to the Daam platform.
`)},Kn=()=>Gn(Un()),qn=()=>{let e=Wn();return e?`<p class="xs mut">${p(`آخر تحديث للأمر: `,`Prompt last updated: `)}${g(e.at)} — ${m(e.by)}</p>`:``},Jn=()=>`<div class="row">${W(`promptCopy`,p(`نسخ الأمر`,`Copy prompt`),{cls:`p`,ic:`copy`})}${W(`promptDl`,p(`تنزيل الأمر كملف`,`Download as a file`),{ic:`dl`})}</div>`,Yn=()=>{let e=[[`blue`,`file`,p(`الخطة التربوية الفردية`,`Individual Education Plan (IEP)`),p(`خطة الطالب للفصل الدراسي: الأهداف والمهارات المطلوب تدريسها وقياسها.`,`The student’s plan for the semester: the objectives and skills to teach and assess.`),``],[`green`,`book`,p(`كتاب المادة`,`Subject textbook`),p(`كتاب المادة للفصل الحالي، وهو المرجع لمحتوى المذكرة وأسئلة الاختبار.`,`The current semester’s textbook, the reference for the notes and the exam questions.`),``],[`amber`,`up`,p(`قالب الاختبار المعتمد`,`Approved exam template`),p(`ملف PowerPoint من «القوالب المعتمدة» في المنصة، يُستخدم كما هو دون تغيير تصميمه.`,`The PowerPoint file from “Approved templates” on the platform, used as it is without changing its design.`),W(`go`,p(`فتح القوالب المعتمدة`,`Open approved templates`),{cls:`s`,ic:`dl`,d:{view:`templates`}})]];return`<div class="card col" style="gap:10px"><h2>${p(`أرفق هذه الملفات الثلاثة مع الأمر في محادثة Claude`,`Attach these three files with the prompt in the Claude chat`)}</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px">${e.map(([e,t,n,r,i],a)=>`<div class="col" style="gap:6px;background:var(--${e}-b);color:var(--ink);border-radius:12px;padding:14px;border-inline-start:5px solid var(--${e})"><div class="row" style="gap:8px;color:var(--${e})"><span class="b" style="font-size:1.4rem">${a+1}</span>${T(t)}<span class="b" style="font-size:1.05rem">${n}</span></div><span class="sm">${r}</span>${i}</div>`).join(``)}</div>
  <p class="sm" style="background:var(--soft);border-radius:10px;padding:10px 12px;margin:0">${T(`print`)} <span class="b">${p(`عند طباعة الاختبار:`,`When printing the exam:`)}</span> ${p(`اختر «شرائح بملء الصفحة» وفعّل «ملاءمة للورق»، ولا تطبع أكثر من شريحة في الورقة، حتى يبقى خط السؤال 24 والبدائل 22.`,`choose “Full Page Slides” and turn on “Scale to Fit Paper”, and never print more than one slide per sheet, so questions stay 24 pt and options 22 pt.`)}</p>
  <p class="xs mut">${p(`لا تكتب اسم الطالب أو بياناته الشخصية داخل محادثة Claude.`,`Do not type the student’s name or personal details in the Claude chat.`)}</p></div>`};z.t.prompt=()=>{let e=Un();return`${G(`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`,p(`انسخ الأمر والصقه في محادثة جديدة مع Claude، وأرفق معه الملفات الثلاثة التالية. سيُعدّ لك Claude المذكرة التعليمية واختبار نهاية الفصل والاختبارين التكوينيين الأول والثاني، وفي آخر كل اختبار نموذج إجابته.`,`Copy the prompt into a new chat with Claude and attach the three files below. Claude will prepare the study notes, the end-of-semester exam and formative exams 1 and 2, each exam ending with its answer key.`))}
  ${Yn()}
  <div class="row sp"><div class="row"><span class="sm mut">${p(`لغة الأمر:`,`Prompt language:`)}</span>${[[`ar`,`العربية`],[`en`,`English`]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="plang" data-val="${t}">${n}</button>`).join(``)}</div>${Jn()}</div>
  ${qn()}<div class="card"><pre class="prompt" dir="${e===`ar`?`rtl`:`ltr`}" lang="${e}">${m(Kn())}</pre></div>
  ${Jn()}`},Xt.s.push([`prompt`,`copy`,`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`]),z.s.prompt=()=>{let e=Un();O.pe=O.pe||{},O.pe[e]??(O.pe[e]=Gn(e));let t=[`ar`,`en`].some(e=>O.pe[e]!=null&&O.pe[e]!==Gn(e));return`${G(`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`,p(`عدّل نص الأمر ثم اضغط «حفظ ونشر للمعلمين»، فيظهر الأمر الجديد فورًا في صفحة الأمر عند جميع معلمي التعليم العام.`,`Edit the prompt, then press “Save and publish to teachers”; every general education teacher sees the new prompt right away.`))}
  <div class="row sp"><div class="row"><span class="sm mut">${p(`لغة الأمر:`,`Prompt language:`)}</span>${[[`ar`,`العربية`],[`en`,`English`]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="plang" data-val="${t}">${n}</button>`).join(``)}</div>${Jn()}</div>
  ${qn()}${Wn()?``:`<p class="xs mut">${p(`المعروض الآن هو الأمر الأصلي للمنصة.`,`This is the platform’s original prompt.`)}</p>`}
  <div class="card col"><textarea data-pe="${e}" dir="${e===`ar`?`rtl`:`ltr`}" lang="${e}" style="min-height:55vh;font-size:.9rem;line-height:1.8">${m(O.pe[e])}</textarea>
  <p class="xs mut">${p(`يُحفظ النصّان العربي والإنجليزي معًا. إذا عدّلت أحدهما فقط يبقى الآخر كما هو.`,`The Arabic and English texts are saved together; the one you did not change stays as it is.`)}</p>
  <div class="row">${W(`promptSave`,p(`حفظ ونشر للمعلمين`,`Save and publish to teachers`),{cls:`p`,ic:`check`})}${t?W(`promptUndo`,p(`تجاهل التعديلات`,`Discard changes`)):``}${Wn()?W(`promptReset`,p(`استعادة الأمر الأصلي`,`Restore the original prompt`),{cls:`s d`}):``}</div></div>`},R.promptSave=()=>{let e=O.pe||{},t=String(e.ar==null?Gn(`ar`):e.ar).trim(),n=String(e.en==null?Gn(`en`):e.en).trim();if(!t||!n)return q(`لا يمكن حفظ أمر فارغ.`,`The prompt cannot be empty.`);Q(p(`نشر هذا الأمر لجميع معلمي التعليم العام؟`,`Publish this prompt to every general education teacher?`),async()=>{await I(`promptSet`,{ar:t===`# أمر متطلبات منصة دعم
## إعداد المذكرة التعليمية واختبار نهاية الفصل الدراسي لطلبة أصحاب الهمم

أنت متخصص في التربية الخاصة، وإعداد المناهج التعليمية، وتصميم المذكرات والاختبارات المدرسية لطلبة أصحاب الهمم، وفق المناهج والموجهات المعتمدة من وزارة التربية والتعليم في دولة الإمارات العربية المتحدة.

سأرفق لك 3 ملفات أساسية:

1. **الخطة التعليمية للفصل الدراسي:** وتتضمن الأهداف والمهارات والموضوعات المطلوب تدريسها وقياسها.
2. **كتاب المادة الدراسية:** وهو المرجع العلمي الأساسي لإعداد المحتوى والأسئلة.
3. **قالب الاختبار المعتمد:** وهو قالب رسمي بصيغة PowerPoint، ويجب استخدامه كما هو دون تغيير تصميمه أو تنسيقه.

مهمتك هي دراسة الملفات الثلاثة بعناية، ثم إعداد مذكرة تعليمية واختبار نهاية الفصل الدراسي وتدريبات تحاكي الاختبار، والاختبار التكويني الأول والاختبار التكويني الثاني، مع الالتزام الكامل بالتعليمات التالية.

---

# أولاً: دراسة وتحليل المرفقات

قبل البدء في إعداد الملفات:

1. اقرأ الخطة التعليمية وحدد جميع الأهداف والمهارات والموضوعات المقررة.
2. راجع كتاب المادة وحدد الدروس والمعلومات المرتبطة بكل هدف.
3. تعرف على الصف الدراسي والحلقة الدراسية والمادة من الملفات المرفقة.
4. راجع قالب الاختبار المعتمد وافهم طريقة تنظيمه وتوزيع أقسامه ودرجاته.
5. تأكد من توافق الأهداف الموجودة في الخطة مع المحتوى الموجود في الكتاب.
6. لا تضف أي أهداف أو موضوعات غير واردة في الخطة التعليمية.

إذا وجدت نقصاً أو تعارضاً بين الملفات، أو تعذر تحديد الحلقة الدراسية، أو لم تتوفر لديك الموجهات الرسمية اللازمة، اطلب التوضيح قبل البدء ولا تفترض معلومات من عندك.

# ثانياً: الالتزام بالموجهات العامة لاختبارات أصحاب الهمم

يجب الالتزام بالموجهات العامة المعتمدة لاختبارات أصحاب الهمم، ومراعاة الفروق الفردية ومستويات الطلبة، مع الالتزام بالتقسيم التالي:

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

جميع الاختبارات في الحلقات الثلاث يجب أن تكون من 100 درجة بالضبط.

يجب توزيع الدرجات وفق النسب التالية:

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
9. أضف في نهاية الاختبار خانة واضحة للمجموع النهائي: 100 درجة.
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

أنشئ مذكرة تعليمية متكاملة بناءً على الخطة التعليمية وكتاب المادة.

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

# سادساً مكرر: وضوح الخط وسهولة القراءة وتقليل حجم الملفات

هذه التعليمات إلزامية ويجب تطبيقها على المذكرة التعليمية والاختبار والتدريبات وجميع الملفات الناتجة.

## أولاً: وضوح الخط وحجمه

يجب تصميم جميع الملفات بما يضمن سهولة القراءة لطلبة أصحاب الهمم، مع مراعاة الفروق الفردية وصعوبات التعلم وضعف البصر.

### في المذكرة التعليمية (Word):

- استخدام خط عربي واضح وسهل القراءة.
- حجم خط المتن لا يقل عن 18 نقطة، ويفضل 20 نقطة عند ملاءمة مساحة الصفحة.
- العناوين الرئيسية بحجم 24–28 نقطة.
- العناوين الفرعية بحجم 20–22 نقطة.
- استخدام تباعد مناسب بين الأسطر والفقرات.
- ترك مساحات بيضاء كافية بين الشروحات والتدريبات.
- عدم تكديس المعلومات أو وضع نصوص كثيرة في الصفحة الواحدة.
- إبراز الكلمات والمفاهيم المهمة بطريقة واضحة.
- التأكد من وضوح النص عند الطباعة بالأبيض والأسود أيضاً.

### في اختبار نهاية الفصل (PowerPoint):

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
| A4 رأسي 21 × 29.7 سم (مقاس قالب الاختبار المعتمد للمدرسة) | 25 | 23 |
| A4 أفقي أو 4:3 (عرض الشريحة 27.5 سم أو أقل) | 24 | 22 |
| عريض 16:9 (عرض الشريحة 33.867 سم) | 29 | 26 |
| مقاس آخر | 24 ÷ (عرض الطباعة 28.7 سم ÷ عرض الشريحة)، مقرّباً للأعلى | 22 ÷ (عرض الطباعة 28.7 سم ÷ عرض الشريحة)، مقرّباً للأعلى |

4. إذا كانت الشريحة رأسية (Portrait)، استخدم عرض الطباعة 20 سم بدل 28.7 سم في الحساب (الورقة A4 بعد هوامش الطابعة).
5. لا تستخدم أي حجم أصغر من الجدول، وإذا لم تتسع الشريحة أضف شرائح جديدة.
6. في قالب المدرسة المعتمد: نصوص «س ( ): اكتب السؤال هنا» مكتوبة بخط Arial حجم 16، وهي أماكن للأسئلة وليست عناصر ثابتة. اكتب الأسئلة بخط Arial بالأحجام أعلاه (25 للسؤال و23 للبدائل)، ولا تُبقِ حجم 16. العناوين الثابتة في القالب (مثل «الجزء: الموضوعي» و«لكل مفردة … درجات» وبيانات الغلاف) تبقى بخطها وحجمها كما هي، مع تعديل قيمها لتطابق الاختبار.
7. القالب يتسع لثلاثة أسئلة في الشريحة بحجم 16؛ بالأحجام المطلوبة ضع سؤالاً أو سؤالين في الشريحة، وأضف شرائح بنفس التصميم حتى تكتمل الأسئلة.
8. اذكر في نهاية عملك مقاس شريحة القالب وأحجام الخط التي استخدمتها.
9. ذكّر المعلم بطباعة الاختبار بخيار «شرائح بملء الصفحة» مع تفعيل «ملاءمة للورق»، ودون طباعة عدة شرائح في الورقة الواحدة، لأن ذلك يصغّر الخط.

### ملاحظة مهمة بشأن القالب المعتمد:

إذا كان قالب PowerPoint الأصلي يحتوي على خطوط صغيرة، حافظ على الهوية والتصميم العام للقالب، مع تحسين حجم النصوص المضافة بما يسمح بقراءتها بوضوح، دون تغيير العناصر الثابتة المعتمدة.

لا تجعل الالتزام بعدد الشرائح سبباً في تصغير الخط أو التضحية بسهولة القراءة.

الأولوية هي أن يتمكن الطالب من قراءة السؤال والاختيارات بوضوح دون إجهاد بصري.

## ثانياً: تقليل حجم الملفات دون التأثير على الجودة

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

## ثالثاً: فحص الملفات قبل التسليم

قبل تسليم الملفات النهائية:

- تأكد من أن حجم كل ملف مناسب للرفع على منصة دعم.
- حاول تقليل حجم الملفات قدر الإمكان دون التأثير على وضوحها.
- افتح الملفات وتحقق من أن الخطوط واضحة عند العرض والطباعة.
- تأكد من أن الصور والرسومات ما زالت واضحة بعد الضغط.
- تأكد من عدم حدوث أي تشوه في التنسيق نتيجة تقليل حجم الملفات.
- تأكد من أن الملفات تفتح بصورة طبيعية على برامج Microsoft Office.

**الأولوية الأساسية: وضوح المحتوى للطالب أولاً، ثم تقليل حجم الملف دون التضحية بجودة القراءة والطباعة.**

# سابعاً: إضافة تدريب على اختبار نهاية الفصل في نهاية المذكرة

في نهاية المذكرة، أضف قسماً مستقلاً بعنوان:

**تدريب على اختبار نهاية الفصل الدراسي**

يجب أن يكون هذا القسم بمثابة محاكاة تدريبية للاختبار الفعلي.

الشروط:

1. أن يحاكي أنواع الأسئلة المقررة للحلقة الدراسية.
2. أن يتضمن تدريبات على جميع المهارات التي يقيسها الاختبار.
3. أن يتناسب مع مستوى الطالب.
4. أن يحتوي على أسئلة متنوعة وليست منسوخة حرفياً من الاختبار.
5. أن تكون أسئلته مشابهة للاختبار من حيث طريقة الصياغة ومستوى الصعوبة.
6. أن يساعد الطالب على فهم طريقة الإجابة والاستعداد للاختبار الفعلي.
7. أن يتضمن تدريباً كافياً على الاختيار من متعدد والأنواع الأخرى المقررة للحلقة.

# ثامناً: الحفاظ على قالب الاختبار المعتمد بصيغة PowerPoint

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

1. **الفصل الدراسي في الغلاف:** اكتب الفصل الصحيح (الأول أو الثاني أو الثالث) كما هو في الخطة التعليمية المرفقة. إذا لم يكن الفصل واضحاً في الملفات، اسأل المعلم قبل إعداد الاختبار ولا تُبقِ القيمة المكتوبة في القالب.
2. **العام الدراسي:** 2026-2027.
3. **بيانات الغلاف الأخرى:** المادة والصف، وتبقى خانات اسم الطالب ورقمه فارغة ليكتبها الطالب.
4. **جدول الدرجات في الغلاف:** الجزء الموضوعي (الاختيار من متعدد) = 75، والجزء المقالي (الأنواع الأخرى المقررة للحلقة) = 25، والمجموع = 100.
5. **عنوان الجزء في كل شريحة:** «الجزء: الموضوعي» لشرائح الاختيار من متعدد، و«الجزء: المقالي» لشرائح الأنواع الأخرى.
6. **عبارة «لكل مفردة … درجات» في كل شريحة:** اكتب الدرجة الصحيحة لأسئلة تلك الشريحة وفق توزيعك. القيمة الموجودة في القالب (5 درجات) مثال فقط، ولا تصلح دائماً؛ فمثلاً في الحلقة الأولى 15 سؤالاً × 5 = 75 فقط. إذا اختلفت درجات الأسئلة داخل الشريحة الواحدة، اكتب درجة كل سؤال بجواره.
7. تحقق في النهاية من أن مجموع درجات الأسئلة يساوي 75 للجزء الموضوعي و25 للجزء المقالي، وأن ذلك مطابق لجدول الدرجات في الغلاف ولنموذج الإجابة.
8. **في اختبارات مادة اللغة الإنجليزية فقط:** استبدل عبارة «الجزء الموضوعي» بكلمة **Reading**، وعبارة «الجزء المقالي» بكلمة **Writing**، في عناوين الشرائح وفي جدول الدرجات في الغلاف، دون أي تغيير آخر في القالب.

## الكتابة في الشريحة الأولى (الغلاف) — لجميع الاختبارات

- أي نص تكتبه أو تعدّله في الشريحة الأولى (الغلاف) يكون **بمحاذاة الوسط**.
- النصوص الموجودة في الغلاف التي لا تحتاج تعديلاً تبقى كما هي تماماً: لا تلمسها ولا تغيّر خطها أو حجمها أو لونها أو محاذاتها أو مكانها.
- ينطبق هذا على جميع الاختبارات (نهاية الفصل والتكوينيين) ولجميع المواد.

لا تنشئ اختباراً جديداً بتصميم مختلف، ولا تحول القالب إلى Word أو PDF باعتباره الملف الأصلي المطلوب.

إذا لم تكن المساحة المتاحة في القالب كافية لعرض الأسئلة بوضوح، أضف شرائح جديدة باستخدام التصميم والتنسيق الأصليين للقالب، ولا تحذف أو تختصر محتوى الأسئلة ولا تصغر الخط بصورة تضر بوضوح القراءة.

إذا كان القالب غير قابل للتحرير أو ظهرت مشكلة تقنية تمنع الحفاظ على تنسيقه، أخبرني بالمشكلة قبل إجراء أي تغيير على التصميم.

# ثامناً مكرر: الاختبار التكويني الأول والاختبار التكويني الثاني

أعدّ اختبارين تكوينيين من خطة الطالب نفسها، إضافة إلى اختبار نهاية الفصل:

## المحتوى

- **الاختبار التكويني الأول:** يغطي أهداف ومهارات **النصف الأول** من خطة الطالب للفصل الدراسي فقط.
- **الاختبار التكويني الثاني:** يغطي أهداف ومهارات **النصف الثاني** من خطة الطالب للفصل الدراسي فقط.
- قسّم أهداف الخطة بالترتيب الوارد فيها إلى نصفين متقاربين في العدد، دون تقسيم الهدف الواحد بين الاختبارين.
- اذكر في بداية عملك قائمة الأهداف التي يغطيها كل اختبار تكويني.
- لا تكرر في الاختبارين التكوينيين أسئلة اختبار نهاية الفصل نفسها؛ استخدم أسئلة مختلفة تقيس الأهداف نفسها.

## عدد الأسئلة والدرجات

لجميع الحلقات (الصفوف 1–12):

- **عدد الأسئلة: 20 سؤالاً** في كل اختبار تكويني.
- **نوع الأسئلة: اختيار من متعدد فقط، ولكل سؤال 4 بدائل**، بديل واحد منها صحيح.
- **الدرجة: 20 درجة**، لكل سؤال درجة واحدة.
- لا توجد أنواع أسئلة أخرى في الاختبارين التكوينيين (لا توصيل ولا ملء فراغ ولا إجابة قصيرة)، ولا تنطبق عليهما نسبة 75% الخاصة باختبار نهاية الفصل.
- تنطبق جميع ضوابط صياغة الأسئلة والأرقام الإنجليزية.
- وزّع الإجابات الصحيحة على البدائل الأربعة بشكل متوازن، ولا تجعلها نمطاً متكرراً.
- **استثناء مادة اللغة الإنجليزية:** الاختباران التكوينيان في اللغة الإنجليزية يتكونان من **Reading** و**Writing** وفق قسم «توجيهات خاصة باختبارات مادة اللغة الإنجليزية» أدناه، وليس من الاختيار من متعدد فقط (التفاصيل في ذلك القسم).

## الملف والقالب

- كل اختبار تكويني في ملف PowerPoint مستقل، على نسخة من **قالب الاختبار المعتمد نفسه**.
- غيّر عنوان الغلاف إلى «الاختبار التكويني الأول» أو «الاختبار التكويني الثاني»، وعدّل الفصل الدراسي والعام والمادة والصف.
- جدول الدرجات في الغلاف: الجزء الموضوعي 20، والجزء المقالي «—» (لا يوجد)، والمجموع 20.
- عنوان الجزء في كل شريحة: «الجزء: الموضوعي»، وعبارة «لكل مفردة درجة واحدة».
- نفس أحجام الخط وقواعد «حجم الشريحة»: السؤال 24 نقطة والبدائل 22 نقطة على الورقة المطبوعة.
- احذف شرائح الأسئلة الزائدة غير المستخدمة من القالب، أو أضف شرائح بنفس التصميم عند الحاجة.
- **الشريحة الأخيرة في كل اختبار تكويني: نموذج الإجابة الرسمي** في شريحة واحدة، بنفس مواصفات نموذج إجابة اختبار نهاية الفصل (البند التاسع)، مع كتابة الدرجة الكلية 20.

# ثامناً مكرر (1): ربط المذكرة والاختبارات التكوينية بالتقويم الأكاديمي

**لا تعدّل الخطة نفسها:** لا تغيّر تواريخ الأهداف المكتوبة فيها ولا تضف إليها تواريخ. المطلوب هو أن تبني أنت جدولاً زمنياً لتدريس الأهداف حسب التقويم الأكاديمي، وتبني عليه المذكرة والاختباريْن التكوينيين.

## مواعيد التقويم الأكاديمي 2026-2027 (وزارة التربية والتعليم)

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
4. إذا كان تاريخ اليوم قد تجاوز بداية الفصل، ابدأ الجدول من تاريخ اليوم، وأخبر المعلم بذلك.

## في المذكرة التعليمية

- أضف في أول المذكرة جدولاً بعنوان «الجدول الزمني لتدريس الأهداف» بالأعمدة: الهدف، الدروس المرتبطة به، من تاريخ، إلى تاريخ.
- رتّب دروس المذكرة حسب هذا الجدول، واكتب تحت عنوان كل هدف أو درس فترة تدريسه (من – إلى).

## في الاختبارين التكوينيين

- **النصف الأول من الأهداف:** هو أهداف الجدول التي تنتهي أولاً. اذكر تاريخ انتهاء آخر هدف فيها، فالاختبار التكويني الأول يكون بعده، ويحدد المعلم موعده بالضبط.
- **النصف الثاني من الأهداف:** ينتهي في آخر يوم لإنهاء الأهداف. الاختبار التكويني الثاني **يحدد المعلم موعده كما يشاء**؛ لا تقترح له موعداً.
- إذا ذكر المعلم في المحادثة موعد أي اختبار تكويني، اكتبه في غلاف ذلك الاختبار؛ وإلا اترك خانة التاريخ كما هي في القالب.

# ثامناً مكرر (2): توجيهات خاصة باختبارات مادة اللغة الإنجليزية (English Exams)

ينطبق هذا القسم فقط عندما تكون المادة في الملفات المرفقة هي **اللغة الإنجليزية**، ولا يغيّر شيئاً في اختبارات المواد الأخرى. جميع التعليمات العامة السابقة (القالب، الخط وحجمه، الأرقام، الدرجات من 100، نموذج الإجابة) تبقى كما هي.

- **المرجع الأساسي هو الخطة التربوية الفردية للطالب:** اختر المهارات والأسئلة منها فقط، ولا تُدرج في الاختبار أي مهارة لم تُستهدف أو لم تُدرَّس للطالب.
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

## عام لاختبار اللغة الإنجليزية

- استخدم صوراً تعليمية مناسبة عند الحاجة، خاصة في أسئلة المفردات والفهم والكتابة.
- الدرجات: **Reading = 75** و**Writing = 25**، والمجموع 100، ويظهر ذلك في جدول الدرجات في الغلاف بالمسميين Reading وWriting.
- عناوين الأجزاء في الشرائح: **Reading** بدل «الجزء: الموضوعي»، و**Writing** بدل «الجزء: المقالي»، دون أي تعديل آخر في القالب.
- نموذج الإجابة في الشريحة الأخيرة يذكر لكل سؤال قسمه (Reading أو Writing)، ولأسئلة الكتابة المفتوحة عناصر الإجابة المقبولة.

## الاختباران التكوينيان في اللغة الإنجليزية

- يتكون كل منهما أيضاً من **Reading** و**Writing** بنفس الأنماط أعلاه، مع قطعة قراءة قصيرة جداً خاصة بكل اختبار.
- الاختبار التكويني الأول يغطي النصف الأول من خطة الطالب، والثاني يغطي النصف الثاني.
- **20 سؤالاً أو مفردة، من 20 درجة**، لكل مفردة درجة واحدة: **Reading = 15** و**Writing = 5**.
- جدول الدرجات في الغلاف: Reading 15، Writing 5، والمجموع 20، وعناوين الشرائح Reading وWriting.
- قاعدة «20 سؤال اختيار من متعدد بأربعة بدائل» الخاصة بالاختبارين التكوينيين لا تنطبق على اللغة الإنجليزية.

# تاسعاً: إعداد نموذج الإجابة الرسمي

أنشئ نموذج إجابة رسمياً خاصاً بالمعلم، ويكون **الشريحة الأخيرة في ملف الاختبار نفسه** (PowerPoint)، ويتضمن:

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

1. **الترويسة الرسمية:** اسم المدرسة «مجمع زايد التعليمي – سهيلة»، وعبارة «نموذج إجابة اختبار نهاية الفصل الدراسي – أصحاب الهمم»، واستخدم شعار المدرسة الموجود في قالب الاختبار إن أمكن.
2. **بيانات الاختبار:** المادة، الصف، الفصل الدراسي، العام الدراسي 2026-2027، الحلقة، الدرجة الكلية 100.
3. **جدول الإجابات:** في جدول واحد منظم بالأعمدة: رقم السؤال، نوع السؤال، الإجابة الصحيحة، الدرجة.
   - في الاختيار من متعدد: رمز البديل الصحيح ونصه المختصر.
   - في التوصيل: أزواج المفردات الصحيحة ودرجة كل مفردة.
   - في ملء الفراغ: الإجابة المطلوبة لكل فراغ ودرجته.
   - في الإجابة القصيرة: عناصر الإجابة المقبولة بإيجاز ودرجة كل عنصر.
4. **ملخص الدرجات:** الجزء الموضوعي 75، والجزء المقالي 25، والمجموع 100.
5. **التوقيعات:** خانات لاسم وتوقيع معلم المادة، ومعلم التربية الخاصة (المراجعة)، والتاريخ.

ضوابط الورقة الواحدة:

- استخدم جدولاً مضغوطاً، ويمكن تقسيمه إلى عمودين متجاورين إذا كثرت الأسئلة.
- لا يقل حجم خط الجدول عن 11 نقطة، والترويسة 14–16 نقطة، بخط Arial.
- اختصر نص الإجابة ولا تكرر نص السؤال كاملاً.
- إذا لم تتسع الورقة، قلل المسافات والهوامش بشكل معقول، ولا تحذف أي إجابة أو درجة.
- استخدم الأرقام الإنجليزية فقط.
- أنشئ الشريحة بنفس تصميم شرائح القالب (الخلفية والترويسة والتذييل)، واكتب في أعلاها بوضوح: «نموذج الإجابة – خاص بالمعلم – لا يُسلَّم للطالب».
- أحجام الخط 24 و22 الخاصة بالأسئلة لا تنطبق على هذه الشريحة، لأنها للمعلم وليست للطالب.

# عاشراً: المراجعة النهائية وضمان الجودة

قبل تسليم الملفات، نفذ مراجعة شاملة تتضمن:

## مراجعة المذكرة:

- مطابقة المذكرة للخطة التعليمية.
- تغطية جميع الأهداف.
- صحة المعلومات.
- ملاءمة الشرح لمستوى الطلبة.
- وجود تدريب على الاختبار في النهاية.
- وضوح الخط وحجمه.
- سهولة القراءة والطباعة.
- مناسبة حجم الملف للرفع على المنصة.

## مراجعة الاختبار:

- الالتزام بعدد الأسئلة المحدد للحلقة.
- الالتزام بأنواع الأسئلة المحددة.
- الالتزام بنسبة 75% من الدرجات للاختيار من متعدد.
- صحة توزيع الدرجات من أصل 100.
- وضوح درجة كل سؤال وكل مفردة.
- استخدام الأرقام الإنجليزية فقط.
- صحة الإجابات.
- وضوح الخط والصور والأسئلة.
- عدم ازدحام الشرائح.
- عدم وجود نصوص مقطوعة أو متداخلة.
- التأكد من أن الطالب يستطيع قراءة الأسئلة والاختيارات بسهولة.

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

# الحادي عشر: الملفات النهائية المطلوبة

أريد تسليم 4 ملفات منفصلة:

## الملف الأول: المذكرة التعليمية

- بصيغة Word قابلة للتعديل.
- تشمل جميع الموضوعات والأهداف.
- تتضمن التدريبات والأنشطة.
- تتضمن في نهايتها تدريباً على اختبار نهاية الفصل.
- بخط عربي واضح وكبير ومناسب لطلبة أصحاب الهمم.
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

## نموذج الإجابة الرسمي (الشريحة الأخيرة في ملف الاختبار)

- خاص بالمعلم، وهو آخر شريحة في ملف الاختبار.
- نموذج رسمي بترويسة المدرسة وبيانات الاختبار وخانات التوقيع.
- **في شريحة واحدة فقط** تُطبع في ورقة واحدة (A4 رأسي).
- يتضمن الإجابات وتوزيع الدرجات التفصيلي.
- متطابق مع نسخة الاختبار النهائية.
- منظم وواضح وسهل الاستخدام.

## الملف الثالث: الاختبار التكويني الأول

- بصيغة PowerPoint على قالب الاختبار المعتمد، وعنوان غلافه «الاختبار التكويني الأول».
- يغطي النصف الأول من خطة الطالب: 20 سؤال اختيار من متعدد بأربعة بدائل، من 20 درجة.
- الشريحة الأخيرة فيه: نموذج الإجابة الرسمي.

## الملف الرابع: الاختبار التكويني الثاني

- بصيغة PowerPoint على قالب الاختبار المعتمد، وعنوان غلافه «الاختبار التكويني الثاني».
- يغطي النصف الثاني من خطة الطالب: 20 سؤال اختيار من متعدد بأربعة بدائل، من 20 درجة.
- الشريحة الأخيرة فيه: نموذج الإجابة الرسمي.

# الثاني عشر: تعليمات ختامية إلزامية

- لا تبدأ العمل قبل دراسة الملفات الثلاثة.
- لا تخترع أهدافاً أو معلومات غير موجودة في المصادر.
- لا تتجاهل أي هدف وارد في الخطة.
- لا تغير قالب الاختبار المعتمد.
- لا تتجاوز عدد الأسئلة المحدد للحلقة.
- لا تتجاوز أو تقل عن مجموع 100 درجة.
- لا تغير نسبة 75% المخصصة للاختيار من متعدد.
- لا تستخدم الأرقام الهندية أو العربية داخل الاختبار.
- لا تكتفِ بإعداد محتوى نصي؛ المطلوب ملفات فعلية قابلة للتعديل والتسليم.
- راجع الملفات بعد إنشائها وتأكد من سلامتها وجودتها.
- اجعل وضوح الخط وسهولة القراءة أولوية أساسية في جميع الملفات.
- لا تصغر الخط لاستيعاب المحتوى، بل أضف صفحات أو شرائح عند الحاجة.
- قلل حجم الملفات باستخدام ضغط الصور والوسائط دون التأثير على جودة المحتوى.
- تأكد من أن جميع الملفات النهائية مناسبة للرفع على منصة دعم.
- اجعل آخر شريحة في ملف الاختبار نموذج الإجابة الرسمي في شريحة واحدة.
- أعدّ الاختبار التكويني الأول (النصف الأول من الخطة) والاختبار التكويني الثاني (النصف الثاني من الخطة)، كلٌّ منهما 20 سؤال اختيار من متعدد بأربعة بدائل ومن 20 درجة، وفي آخر كل منهما نموذج إجابته.

**الهدف النهائي:** إنتاج مذكرة تعليمية واختبار نهاية فصل دراسي واختبارين تكوينيين متكاملين، متوافقين مع الخطة التعليمية وكتاب المادة والموجهات العامة لاختبارات أصحاب الهمم، مع المحافظة التامة على قالب الاختبار الرسمي المعتمد من المدرسة، وتوفير تجربة قراءة مريحة وواضحة للطالب، مع الحفاظ على أحجام ملفات صغيرة تسهل مشاركتها ورفعها على منصة دعم.`?``:t,en:n===`# Daam Platform Requirements Prompt
## Preparing the study notes and the end-of-semester exam for students of determination (students with special needs)

You are a specialist in special education, curriculum development, and the design of school study notes and exams for students of determination, following the curricula and guidelines approved by the Ministry of Education of the United Arab Emirates.

I will attach 3 core files:

1. **The semester teaching plan:** it contains the objectives, skills and topics to be taught and assessed.
2. **The subject textbook:** the main academic reference for preparing the content and the questions.
3. **The approved exam template:** an official PowerPoint template that must be used as it is, without changing its design or formatting.

Your task is to study the three files carefully, then prepare study notes, an end-of-semester exam, practice exercises that simulate the exam, and formative exam 1 and formative exam 2, in full compliance with the following instructions.

---

# 1. Studying and analysing the attachments

Before you start preparing the files:

1. Read the teaching plan and identify all the required objectives, skills and topics.
2. Review the textbook and identify the lessons and information linked to each objective.
3. Identify the grade, the cycle and the subject from the attached files.
4. Review the approved exam template and understand how it is organised and how its sections and marks are distributed.
5. Make sure the objectives in the plan match the content of the textbook.
6. Do not add any objectives or topics that are not in the teaching plan.

If you find anything missing or contradictory between the files, cannot determine the cycle, or do not have the official guidelines you need, ask for clarification before starting and do not assume information of your own.

# 2. Following the general guidelines for exams of students of determination

Follow the approved general guidelines for exams of students of determination, take individual differences and students' levels into account, and keep to the following structure:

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

Every exam in all three cycles must be out of exactly 100 marks.

Distribute the marks as follows:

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
9. Add a clear total box at the end of the exam: 100 marks.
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

Create complete study notes based on the teaching plan and the textbook.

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

# 6 (continued). Clear fonts, easy reading and smaller files

These instructions are mandatory and apply to the study notes, the exam, the practice exercises and every file produced.

## A. Clear fonts and font sizes

Design every file so that it is easy to read for students of determination, taking into account individual differences, learning difficulties and low vision.

### In the study notes (Word):

- Use a clear, easy-to-read Arabic font.
- Body text no smaller than 18 pt, preferably 20 pt when the page space allows.
- Main headings 24–28 pt.
- Subheadings 20–22 pt.
- Use suitable spacing between lines and paragraphs.
- Leave enough white space between explanations and exercises.
- Do not crowd information or put too much text on one page.
- Highlight important words and concepts clearly.
- Make sure the text is also clear when printed in black and white.

### In the end-of-semester exam (PowerPoint):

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
| A4 portrait 21 × 29.7 cm (the size of the school's approved exam template) | 25 | 23 |
| A4 landscape or 4:3 (slide width 27.5 cm or less) | 24 | 22 |
| Widescreen 16:9 (slide width 33.867 cm) | 29 | 26 |
| Any other size | 24 ÷ (printable width 28.7 cm ÷ slide width), rounded up | 22 ÷ (printable width 28.7 cm ÷ slide width), rounded up |

4. If the slide is portrait, use a printable width of 20 cm instead of 28.7 cm in the calculation (A4 paper after printer margins).
5. Never use a size smaller than the table; if the slide cannot hold the content, add new slides.
6. In the school's approved template, the "س ( ): اكتب السؤال هنا" (write the question here) texts are in Arial 16; they are places for questions, not fixed elements. Write the questions in Arial at the sizes above (25 for questions, 23 for options) and do not keep size 16. The template's fixed headings (such as "الجزء: الموضوعي", "لكل مفردة … درجات" and the cover details) keep their font and size, with their values updated to match the exam.
7. The template fits three questions per slide at size 16; at the required sizes put one or two questions per slide and add slides with the same design until all questions are in.
8. At the end of your work, state the template's slide size and the font sizes you used.
9. Remind the teacher to print the exam with "Full Page Slides" and "Scale to Fit Paper" turned on, and not several slides per sheet, because that shrinks the font.

### Important note about the approved template:

If the original PowerPoint template uses small fonts, keep the template's identity and overall design, and enlarge the text you add so it can be read clearly, without changing the approved fixed elements.

Do not let keeping to a number of slides become a reason to shrink the font or sacrifice readability.

The priority is that the student can read the question and the options clearly without eye strain.

## B. Reducing file size without lowering quality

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

## C. Checking the files before delivery

Before delivering the final files:

- Make sure each file's size is suitable for uploading to the Daam platform.
- Reduce file sizes as much as possible without affecting clarity.
- Open the files and check that the fonts are clear on screen and in print.
- Make sure pictures and graphics are still clear after compression.
- Make sure the formatting has not been distorted by reducing the file size.
- Make sure the files open normally in Microsoft Office.

**The main priority: clear content for the student first, then a smaller file without sacrificing reading and print quality.**

# 7. Adding exam practice at the end of the notes

At the end of the notes, add a separate section titled:

**End-of-Semester Exam Practice**

This section must work as a practice simulation of the real exam.

Conditions:

1. It simulates the question types set for the cycle.
2. It includes practice on every skill the exam measures.
3. It suits the student's level.
4. It contains varied questions that are not copied word for word from the exam.
5. Its questions resemble the exam in wording and difficulty.
6. It helps the student understand how to answer and prepare for the real exam.
7. It includes enough practice on multiple choice and the other types set for the cycle.

# 8. Keeping the approved PowerPoint exam template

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

1. **Semester on the cover:** write the correct semester (first, second or third) as stated in the attached teaching plan. If the semester is not clear from the files, ask the teacher before preparing the exam; do not keep the value written in the template.
2. **Academic year:** 2026-2027.
3. **Other cover details:** the subject and grade; the student name and number boxes stay empty for the student to fill in.
4. **Marks table on the cover:** objective part (multiple choice) = 75, written part (the other types set for the cycle) = 25, total = 100.
5. **Part heading on each slide:** "الجزء: الموضوعي" (objective part) for multiple-choice slides and "الجزء: المقالي" (written part) for slides with the other types.
6. **"لكل مفردة … درجات" (marks per item) on each slide:** write the correct mark for that slide's questions according to your distribution. The value in the template (5 marks) is only an example and does not always fit; for example, in Cycle 1, 15 questions × 5 = only 75. If questions on one slide carry different marks, write each question's mark next to it.
7. Finally, check that the question marks add up to 75 for the objective part and 25 for the written part, matching the marks table on the cover and the answer key.
8. **In English-subject exams only:** replace "الجزء الموضوعي" (objective part) with **Reading** and "الجزء المقالي" (written part) with **Writing**, in the slide headings and in the marks table on the cover, with no other change to the template.

## Writing on the first slide (cover) — all exams

- Any text you write or edit on the first slide (the cover) is **centre-aligned**.
- Cover text that does not need changing stays exactly as it is: do not touch it or change its font, size, colour, alignment or position.
- This applies to every exam (end-of-semester and both formative exams) and every subject.

Do not create a new exam with a different design, and do not convert the template to Word or PDF as the required original file.

If the space in the template is not enough to show the questions clearly, add new slides using the template's original design and formatting; do not delete or shorten question content, and do not shrink the font in a way that harms readability.

If the template cannot be edited, or a technical problem prevents keeping its formatting, tell me about the problem before making any change to the design.

# 8 (continued). Formative exam 1 and formative exam 2

Prepare two formative exams from the same student plan, in addition to the end-of-semester exam:

## Content

- **Formative exam 1:** covers only the objectives and skills of the **first half** of the student's plan for the semester.
- **Formative exam 2:** covers only the objectives and skills of the **second half** of the student's plan for the semester.
- Split the plan's objectives, in the order they appear, into two halves of about the same size, without splitting one objective between the two exams.
- At the start of your work, list the objectives each formative exam covers.
- Do not reuse the end-of-semester exam questions in the formative exams; use different questions that measure the same objectives.

## Number of questions and marks

For all cycles (grades 1–12):

- **Number of questions: 20** in each formative exam.
- **Question type: multiple choice only, with 4 options per question**, one of them correct.
- **Marks: 20**, one mark per question.
- There are no other question types in the formative exams (no matching, fill in the blank or short answer), and the end-of-semester 75% rule does not apply to them.
- All the question-writing rules and English numerals apply.
- Spread the correct answers evenly across the four options and do not make them follow a pattern.
- **Exception for English:** the English formative exams are made of **Reading** and **Writing** following the "Instructions for English-subject exams" section below, not multiple choice only (details in that section).

## File and template

- Each formative exam is a separate PowerPoint file, on a copy of **the same approved exam template**.
- Change the cover title to "الاختبار التكويني الأول" (Formative exam 1) or "الاختبار التكويني الثاني" (Formative exam 2), and update the semester, year, subject and grade.
- Marks table on the cover: objective part 20, written part "—" (none), total 20.
- Part heading on every slide: "الجزء: الموضوعي" (objective part), and "لكل مفردة درجة واحدة" (one mark per item).
- The same font sizes and "Slide size" rules: question 24 pt and options 22 pt on the printed page.
- Delete the template's unused question slides, or add slides with the same design when needed.
- **The last slide of each formative exam: the official answer key** on a single slide, with the same specifications as the end-of-semester answer key (section 9), showing a total of 20.

# 8 (continued, 1). Linking the notes and formative exams to the academic calendar

**Do not edit the plan itself:** do not change the objective dates written in it and do not add dates to it. Instead, build your own teaching timeline for the objectives from the academic calendar, and base the notes and the two formative exams on it.

## Academic calendar 2026-2027 (Ministry of Education)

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
4. If today's date is already past the start of the semester, start the timeline from today and tell the teacher.

## In the study notes

- Add at the start of the notes a table titled "الجدول الزمني لتدريس الأهداف" (Objectives teaching timeline) with the columns: objective, related lessons, from date, to date.
- Order the lessons in the notes by this timeline, and write under each objective or lesson heading its teaching period (from – to).

## In the two formative exams

- **First half of the objectives:** the timeline objectives that finish first. State the end date of the last of them; formative exam 1 comes after it, and the teacher sets its exact date.
- **Second half of the objectives:** finishes on the last day to finish the objectives. **The teacher sets the date of formative exam 2 as they wish**; do not suggest one.
- If the teacher gives the date of a formative exam in the chat, write it on that exam's cover; otherwise leave the date box as it is in the template.

# 8 (continued, 2). Instructions for English-subject exams (English Exams)

This section applies only when the subject in the attached files is **English**; it changes nothing in exams for other subjects. All the general instructions above (template, font and size, numerals, marks out of 100, answer key) stay as they are.

- **The student's individual education plan is the main reference:** choose skills and questions only from it, and include no skill in the exam that was not targeted or taught to the student.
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

## General for the English exam

- Use suitable educational pictures when needed, especially in vocabulary, comprehension and writing questions.
- Marks: **Reading = 75** and **Writing = 25**, total 100, shown in the cover marks table as Reading and Writing.
- Part headings on the slides: **Reading** instead of "الجزء: الموضوعي", and **Writing** instead of "الجزء: المقالي", with no other change to the template.
- The answer key on the last slide states each question's section (Reading or Writing) and, for open writing questions, the acceptable answer elements.

## English formative exams

- Each one is also made of **Reading** and **Writing** with the same patterns above, with its own very short reading passage.
- Formative exam 1 covers the first half of the student's plan, and formative exam 2 the second half.
- **20 questions or items, out of 20 marks**, one mark per item: **Reading = 15** and **Writing = 5**.
- Marks table on the cover: Reading 15, Writing 5, total 20; slide headings Reading and Writing.
- The "20 multiple-choice questions with four options" rule for formative exams does not apply to English.

# 9. Preparing the official answer key

Create an official answer key for the teacher as **the last slide of the exam file itself** (PowerPoint), including:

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

1. **Official header:** the school name "مجمع زايد التعليمي – سهيلة" (Zayed Education Complex – Suhaila), the title "نموذج إجابة اختبار نهاية الفصل الدراسي – أصحاب الهمم" (End-of-semester exam answer key – students of determination), and the school logo from the exam template if possible.
2. **Exam details:** subject, grade, semester, academic year 2026-2027, cycle, total mark 100.
3. **Answer table:** one organised table with the columns: question number, question type, correct answer, mark.
   - Multiple choice: the letter of the correct option and its short text.
   - Matching: the correct pairs and the mark of each item.
   - Fill in the blank: the required answer for each blank and its mark.
   - Short answer: the acceptable answer elements, briefly, and the mark of each element.
4. **Marks summary:** objective part 75, written part 25, total 100.
5. **Signatures:** boxes for the name and signature of the subject teacher, the special education teacher (review), and the date.

One-page rules:

- Use a compact table; it may be split into two side-by-side columns if there are many questions.
- Table font no smaller than 11 pt and header 14–16 pt, in Arial.
- Keep answers short and do not repeat the full question text.
- If the page is not enough, reduce spacing and margins reasonably; never drop an answer or a mark.
- Use English numerals only.
- Build the slide with the same design as the template's slides (background, header and footer), and write clearly at its top: "نموذج الإجابة – خاص بالمعلم – لا يُسلَّم للطالب" (Answer key – for the teacher only – not for the student).
- The 24 pt and 22 pt sizes for questions do not apply to this slide, because it is for the teacher, not the student.

# 10. Final review and quality assurance

Before delivering the files, carry out a full review that includes:

## Reviewing the notes:

- The notes match the teaching plan.
- All objectives are covered.
- The information is correct.
- The explanations suit the students' level.
- There is exam practice at the end.
- The font is clear and large enough.
- The notes are easy to read and print.
- The file size is suitable for uploading to the platform.

## Reviewing the exam:

- The number of questions set for the cycle is respected.
- The question types set for the cycle are respected.
- Multiple choice makes up 75% of the marks.
- The marks are correctly distributed out of 100.
- Each question's and item's mark is clear.
- Only English numerals are used.
- The answers are correct.
- The font, pictures and questions are clear.
- The slides are not crowded.
- There is no cut-off or overlapping text.
- The student can read the questions and options easily.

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

# 11. The final files required

I want 4 separate files delivered:

## File 1: The study notes

- An editable Word file.
- Covers all topics and objectives.
- Includes the exercises and activities.
- Ends with end-of-semester exam practice.
- Uses a large, clear Arabic font suitable for students of determination.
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

## The official answer key (the last slide of the exam file)

- For the teacher; it is the last slide of the exam file.
- An official document with the school header, the exam details and signature boxes.
- **On a single slide only**, printed on one page (A4 portrait).
- Includes the answers and the detailed mark distribution.
- Matches the final version of the exam.
- Organised, clear and easy to use.

## File 3: Formative exam 1

- A PowerPoint file on the approved exam template, with the cover title "الاختبار التكويني الأول" (Formative exam 1).
- Covers the first half of the student's plan: 20 multiple-choice questions with four options, out of 20 marks.
- Its last slide: the official answer key.

## File 4: Formative exam 2

- A PowerPoint file on the approved exam template, with the cover title "الاختبار التكويني الثاني" (Formative exam 2).
- Covers the second half of the student's plan: 20 multiple-choice questions with four options, out of 20 marks.
- Its last slide: the official answer key.

# 12. Mandatory final instructions

- Do not start work before studying the three files.
- Do not invent objectives or information that are not in the sources.
- Do not ignore any objective in the plan.
- Do not change the approved exam template.
- Do not exceed the number of questions set for the cycle.
- Do not go above or below a total of 100 marks.
- Do not change the 75% share for multiple choice.
- Do not use Eastern Arabic (Hindi) numerals in the exam.
- Do not stop at text content; real, editable files ready for delivery are required.
- Review the files after creating them and make sure they are sound and of good quality.
- Make clear fonts and easy reading a core priority in all files.
- Do not shrink the font to fit the content; add pages or slides when needed.
- Reduce file sizes by compressing pictures and media without lowering content quality.
- Make sure all final files are suitable for uploading to the Daam platform.
- Make the last slide of the exam file the one-slide official answer key.
- Prepare formative exam 1 (first half of the plan) and formative exam 2 (second half of the plan), each with 20 multiple-choice questions of four options, out of 20 marks, each ending with its answer key.

**The final goal:** to produce complete study notes, an end-of-semester exam and two formative exams that match the teaching plan, the subject textbook and the general guidelines for exams of students of determination, while fully keeping the school's official approved exam template, giving the student a comfortable and clear reading experience, and keeping file sizes small so they are easy to share and upload to the Daam platform.`?``:n}),O.pe={},K(`تم حفظ الأمر، ويظهر الآن للمعلمين.`,`Prompt saved; teachers now see it.`),$()},p(`نشر`,`Publish`))},R.promptUndo=()=>{O.pe={},$()},R.promptReset=()=>Q(p(`استعادة الأمر الأصلي للمنصة وحذف التعديلات المحفوظة؟ سيظهر الأمر الأصلي للمعلمين.`,`Restore the platform’s original prompt and remove the saved changes? Teachers will see the original prompt.`),async()=>{await I(`promptSet`,{ar:``,en:``}),O.pe={},K(`تمت استعادة الأمر الأصلي.`,`The original prompt was restored.`),$()},p(`استعادة`,`Restore`)),R.promptCopy=async()=>{let e=Kn(),t=()=>K(`تم نسخ الأمر. الصقه في محادثة جديدة مع Claude وأرفق الملفات الثلاثة.`,`Prompt copied. Paste it into a new chat with Claude and attach the three files.`);try{return await navigator.clipboard.writeText(e),t()}catch{}let n=document.createElement(`textarea`);n.value=e,n.setAttribute(`readonly`,``),n.style.cssText=`position:fixed;top:0;opacity:0`,document.body.appendChild(n),n.select();let r=!1;try{r=document.execCommand(`copy`)}catch{r=!1}n.remove(),r?t():q(`تعذّر النسخ تلقائيًا. حدّد النص وانسخه يدويًا.`,`Could not copy automatically. Select the text and copy it manually.`)},R.promptDl=()=>We(Un()===`ar`?`أمر-متطلبات-منصة-دعم.md`:`daam-requirements-prompt.md`,new Blob([`﻿`+Kn()],{type:`text/markdown;charset=utf-8`}));let Xn=[`home`,`memos`,`upload`,`log`,`sched`,`support`,`partner`,`templates`,`prompt`,`report`];Xt.t.sort((e,t)=>Xn.indexOf(e[0])-Xn.indexOf(t[0])),z.t.report=()=>{let e=A(),t=t=>t>=e.slice(0,4)+`-08-01`&&t<e.slice(5)+`-08-01`,n=[...E.requests.values()].filter(e=>e.teacher===D.name&&t(e.at)),r=sn(e),i=on(e),a=[];[...E.memos.values()].filter(t=>t.year===e).forEach(e=>e.versions.forEach(t=>{t.teacher===D.name&&a.push({m:e,v:t})}));let o=[...E.partners.values()].filter(t=>t.year===e),s={pt:p(`شراكة`,`Partnership`),rq:p(`طلب دعم فوري`,`Instant support request`),ex:p(`اختبار نهاية فصل مرفوع`,`Final exam uploaded`),sc:p(`جدولة اختبار تكويني`,`Formative exam schedule`),mm:p(`مذكرة مراجعة مرفوعة`,`Review notes uploaded`)},c=[...o.map(e=>[e.date,[s.pt,`${nt(e.type,e.title)} — ${N(e.studentId)}`,h(e.date),C(et,e.status)]]),...n.map(e=>[e.at,[s.rq,`${C(pe,e.type)} — ${N(e.studentId)}`,h(e.at),C(me,xt(e))]]),...r.map(e=>[e.at,[s.ex,`${v(e.subject)} — ${b(e.sem)} — ${P(e)}`,h(e.at),C(S,L(e))]]),...i.map(e=>[e.at,[s.sc,`${x(e.type)} — ${v(e.subject)} — ${b(e.sem)} — ${y(e.grade,e.section)} — ${h(e.date)}`,h(e.at),C(fe,bt(e))]]),...a.map(({m:e,v:t})=>[t.at,[s.mm,`${v(e.subject)} — ${b(e.sem||1)} — ${N(e.studentId)}`,h(t.at),(E.mrev.get(e.id)||{}).approved?p(`معتمدة`,`Approved`):p(`تم الرفع`,`Uploaded`)]])].sort((e,t)=>e[0]<t[0]?1:-1).map(e=>e[1]);return O.rep={title:p(`تقرير المعلم: `,`Teacher report: `)+D.name+` — `+e,sum:[[p(`طلبات الدعم الفوري`,`Instant support requests`),n.length],[p(`اختبارات رفعتها`,`Exams uploaded`),r.length],[p(`اختبارات جدولتها`,`Exams scheduled`),i.length],[p(`مذكرات رفعتها`,`Notes uploaded`),a.length],[p(`شراكات منفذة`,`Partnerships carried out`),o.filter(e=>e.status===`done`).length]],head:[p(`النوع`,`Type`),p(`التفاصيل`,`Details`),p(`التاريخ`,`Date`),p(`الحالة`,`Status`)],rows:c},`${G(`تقريري`,`My Report`,p(`ملخص ما قدمته على المنصة خلال العام الدراسي، جاهز للتنزيل والطباعة.`,`A summary of what you did on the platform this academic year, ready to download and print.`))}${Pt()}${In()}${$n(O.rep)}`},Xt.s.splice(7,0,[`myrep`,`award`,`تقرير إنجازي`,`My Achievement Report`]),z.s.myrep=()=>{let e=[...E.alog.values()],t=[...new Set([D.name,...e.map(e=>e.by)])].sort(),n=B(`q_who`,D.name),r=B(`q_from`),i=B(`q_to`),a=B(`q_cat`),o=e.filter(e=>(n===`all`||e.by===n)&&(!r||e.at.slice(0,10)>=r)&&(!i||e.at.slice(0,10)<=i)&&(!a||Nn[e.type]===a)).sort((e,t)=>e.at<t.at?1:-1),s=e=>o.filter(t=>Nn[t.type]===e).length;return O.rep={title:p(`تقرير إنجاز معلم التربية الخاصة: `,`Special education teacher achievement report: `)+(n===`all`?p(`جميع المعلمين`,`All teachers`):n)+(r||i?` (${r?h(r):`…`} — ${i?h(i):`…`})`:``),sum:[[p(`إجمالي الإجراءات`,`Total actions`),o.length],...Object.keys(Mn).map(e=>[p(Mn[e][0],Mn[e][1]),s(e)]).filter(e=>e[1]||!a)],head:[p(`التاريخ والوقت`,`Date and time`),p(`المعلم`,`Teacher`),p(`المجال`,`Area`),p(`الإجراء`,`Action`)],rows:o.map(e=>[g(e.at),e.by,p(Mn[Nn[e.type]][0],Mn[Nn[e.type]][1]),Pn(e)])},`${G(`تقرير إنجازي`,`My Achievement Report`,p(`كل إجراء يُسجَّل باسم من قام به، فتقرير كل معلم مستقل عن الآخر. يبدأ التسجيل من تاريخ إضافة هذه الخاصية.`,`Every action is recorded under the name of the person who did it, so each teacher’s report is separate. Recording starts from the date this feature was added.`))}
  <div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">${V(p(`المعلم`,`Teacher`),`<select data-f="q_who" data-re="1">${t.map(e=>kt(e,e===D.name?e+p(` (أنا)`,` (me)`):e,n)).join(``)}${kt(`all`,p(`جميع معلمي التربية الخاصة`,`All special education teachers`),n)}</select>`)}${V(p(`من تاريخ`,`From`),`<input type="date" data-f="q_from" data-re="1" value="${m(r)}">`)}${V(p(`إلى تاريخ`,`To`),`<input type="date" data-f="q_to" data-re="1" value="${m(i)}">`)}${V(p(`المجال`,`Area`),At(`q_cat`,Object.keys(Mn).map(e=>[e,p(Mn[e][0],Mn[e][1])]),{ph:p(`كل المجالات`,`All areas`),re:1}))}</div></div>
  ${In()}${$n(O.rep)}`};let Zn=[[`r1`,`الاختبارات المستلمة`,`Received exams`],[`r2`,`الاختبارات غير المستلمة`,`Not received`],[`r3`,`الاختبارات قيد التعديل`,`Under revision`],[`r4`,`الجاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`],[`r5`,`ملخص متطلبات كل طالب`,`Requirements per student`]];function Qn(e){let t=B(`q_year`,A()),n=e=>B(`q_`+e),r=n(`sem`)?[+n(`sem`)]:[1,2,3],i=M().filter(e=>(!n(`student`)||e.id===n(`student`))&&(!n(`grade`)||+e.grade==+n(`grade`))&&(!n(`section`)||+e.section==+n(`section`))),a=e=>vt(e).map(e=>e.name).join(`، `)||`—`,o={t:p(`المعلم`,`Teacher`),st:p(`الطلاب المرتبطون`,`Linked students`),sj:p(`المادة`,`Subject`),cl:p(`الصف والشعبة`,`Class`),sm:p(`الفصل الدراسي`,`Semester`),s:p(`الحالة`,`Status`)};if(e===`r1`){let e=kn(),t=0;return e.forEach(e=>t+=vt(e).length),{title:p(`تقرير الاختبارات المستلمة`,`Received exams report`),sum:[[p(`ملفات اختبارات مستلمة`,`Exam files received`),e.length],[p(`متطلبات طلاب استوفيت`,`Student requirements met`),t],[p(`معلمون سلّموا`,`Teachers who submitted`),new Set(e.map(e=>e.teacher)).size]],head:[o.t,p(`الطلاب الذين استوفيت متطلباتهم`,`Students whose requirement is met`),o.sj,o.cl,o.sm,p(`تاريخ الرفع`,`Uploaded`),o.s],rows:e.map(e=>[e.teacher,a(e),v(e.subject),P(e),b(e.sem),h(ft(e).at),C(S,L(e))])}}if(e===`r2`){let e=[],a=new Set;return r.forEach(r=>i.forEach(i=>_t(i,t,r).items.forEach(o=>{let s=yt(i,o.subject,t,r);!o.exam&&(!n(`subject`)||o.subject===n(`subject`))&&(!n(`teacher`)||s===n(`teacher`))&&(a.add(i.id),e.push([i.name,y(i.grade,i.section),v(o.subject),s||p(`غير محدد`,`Not set`),b(r)]))}))),{title:p(`تقرير الاختبارات غير المستلمة`,`Not received exams report`),sum:[[p(`اختبارات مطلوبة لم تُستلم`,`Required exams not received`),e.length],[p(`طلاب لديهم اختبارات غير مستلمة`,`Students with exams outstanding`),a.size]],head:[p(`الطالب`,`Student`),o.cl,p(`المادة التي لم يُرفع اختبارها`,`Subject with no exam uploaded`),p(`المعلم المسؤول عن التسليم`,`Teacher responsible`),o.sm],rows:e}}if(e===`r3`){let e=kn(`revision`);return{title:p(`تقرير الاختبارات قيد التعديل`,`Exams under revision report`),sum:[[p(`اختبارات تحتاج إلى تعديل`,`Exams needing revision`),e.length],[p(`أُعيد رفعها`,`Re-uploaded`),e.filter(e=>L(e)===`resub`).length]],head:[o.t,o.st,o.sj,o.cl,p(`ملاحظات التعديل المطلوبة`,`Requested changes`),p(`تاريخ طلب التعديل`,`Revision requested`),p(`هل أعاد المعلم الرفع؟`,`Re-uploaded by teacher?`)],rows:e.map(e=>{let t=E.xrev.get(e.id)||{};return[e.teacher,a(e),v(e.subject),P(e),t.comment||`—`,h(t.revAt||t.at),L(e)===`resub`?p(`نعم`,`Yes`):p(`لا`,`No`)]})}}if(e===`r4`){let e=kn(`ready`);return{title:p(`تقرير الاختبارات الجاهزة للتسليم للشؤون الأكاديمية`,`Exams ready for Academic Affairs report`),sum:[[p(`اختبارات جاهزة`,`Exams ready`),e.length]],head:[o.t,o.st,o.sj,o.cl,o.sm,p(`تاريخ انتهاء المراجعة`,`Review completed`)],rows:e.map(e=>[e.teacher,a(e),v(e.subject),P(e),b(e.sem),h((E.xrev.get(e.id)||{}).readyAt)])}}let s=[],c=0,l=0,u=0;return r.forEach(e=>i.forEach(r=>{let i=_t(r,t,e);(i.required||n(`sem`)!==``)&&(c+=i.required,l+=i.ready,u+=i.uploaded,s.push([r.name,y(r.grade,r.section),b(e),i.subs.map(v).join(`، `)||`—`,i.required,i.uploaded,i.awaiting+i.received,i.review,i.revision,i.ready,i.remaining,i.pct+`%`]))})),{title:p(`ملخص متطلبات الاختبارات لكل طالب`,`Exam requirements summary per student`),sum:[[p(`إجمالي المطلوب`,`Total required`),c],[p(`المرفوع`,`Uploaded`),u],[p(`الجاهز للتسليم`,`Ready`),l],[p(`نسبة الإنجاز (الجاهز ÷ المطلوب)`,`Completion (ready ÷ required)`),(c?Math.round(l/c*100):0)+`%`]],head:[p(`الطالب`,`Student`),o.cl,o.sm,p(`المواد المطلوبة`,`Required subjects`),p(`المطلوب`,`Required`),p(`المرفوع`,`Uploaded`),p(`المستلم`,`Received`),p(`قيد المراجعة`,`Under review`),p(`يحتاج تعديل`,`Needs revision`),p(`جاهز للتسليم`,`Ready`),p(`غير المستلم`,`Not received`),p(`نسبة الإنجاز`,`Completion`)],rows:s}}z.s.reports=()=>{let e=O.tab||`r1`,t=Qn(e);return O.rep=t,`${G(`تقارير متابعة الاختبارات | Exam Tracking Reports`,`Exam Tracking Reports | تقارير متابعة الاختبارات`,p(`المطلوب يُحسب من قائمة متطلبات الطلاب، والمستلم من الملفات المرفوعة فعليًا. الملف الواحد يُعد مرة واحدة ولو غطى عدة طلاب.`,`Required counts come from the student requirements list; received counts come from files actually uploaded. One file is counted once even when it covers several students.`))}
  <div class="tabs">${Zn.map(([t,n,r])=>`<button class="tab ${e===t?`on`:``}" data-act="setv" data-k="tab" data-val="${t}">${m(p(n,r))}</button>`).join(``)}</div>
  ${On([`year`,`sem`,`subject`,`teacher`,`student`,`grade`,`section`,...e===`r1`?[`status`]:[]])}
  <div class="row">${s?``:W(`repPrint`,p(`طباعة`,`Print`),{ic:`print`})}${W(`repXlsx`,p(`تصدير Excel`,`Export to Excel`),{ic:`dl`})}${W(`repPdf`,p(`تصدير PDF`,`Export to PDF`),{ic:`dl`})}</div>
  ${$n(t)}`};let $n=e=>`<div class="paper col" id="paper"><div class="row sp"><div><h2>${m(e.title)}</h2><p class="sm mut">${p(`مجمع زايد التعليمي – سهيلة | قسم التربية الخاصة`,`Zayed Education Complex – Suhaila | Special Education Department`)} — ${g(ne())}</p></div></div><div class="kv">${e.sum.map(([e,t])=>`<div><b>${m(t)}</b><span class="sm mut">${m(e)}</span></div>`).join(``)}</div>${U(e.head,e.rows.map(e=>e.map(m)),p(`لا توجد بيانات مطابقة لهذه التصفية.`,`No data matches these filters.`))}</div>`;async function er(e,t){let n=[[t.title],...t.sum.map(([e,t])=>[e,t]),[],t.head,...t.rows];if(window.XLSX){let r=window.XLSX,i=r.utils.aoa_to_sheet(n),a=r.utils.book_new();i[`!cols`]=t.head.map(()=>({wch:24})),f===`ar`&&(a.Workbook={Views:[{RTL:!0}]}),r.utils.book_append_sheet(a,i,`Report`),await We(e+`.xlsx`,new Blob([r.write(a,{type:`array`,bookType:`xlsx`})]))}else await We(e+`.csv`,new Blob([`﻿`+n.map(e=>e.map(e=>`"`+String(e??``).replace(/"/g,`""`)+`"`).join(`,`)).join(`
`)]))}R.repXlsx=()=>er(`daam-report`,O.rep),R.repPrint=()=>{try{window.print()}catch{q(`الطباعة غير متاحة في هذا العرض. استخدم تصدير PDF.`,`Printing is not available in this view. Use Export to PDF.`)}},R.repPdf=async()=>{let e=te(`#paper`);if(!window.html2canvas||!window.jspdf||!e)return q(`تصدير PDF غير متاح الآن. جرّب الطباعة أو تصدير Excel.`,`PDF export is not available right now. Try Print or Export to Excel.`);Ut(p(`جارٍ تجهيز ملف PDF…`,`Preparing the PDF…`));try{let t=await window.html2canvas(e,{scale:2,backgroundColor:`#ffffff`}),n=new window.jspdf.jsPDF({orientation:`l`,unit:`pt`,format:`a4`}),r=n.internal.pageSize.getWidth()-40,i=n.internal.pageSize.getHeight()-40,a=r/t.width,o=Math.floor(i/a);for(let e=0;e<t.height;e+=o){let i=document.createElement(`canvas`);i.width=t.width,i.height=Math.min(o,t.height-e);let s=i.getContext(`2d`);s.fillStyle=`#fff`,s.fillRect(0,0,i.width,i.height),s.drawImage(t,0,-e),e&&n.addPage(),n.addImage(i.toDataURL(`image/jpeg`,.9),`JPEG`,20,20,r,i.height*a)}await We(`daam-report.pdf`,n.output(`blob`))}catch{q(`تعذّر إنشاء ملف PDF.`,`The PDF could not be created.`)}};function tr(){let e=B(`q_year`,`all`),t=e=>B(`q_`+e),n=t(`type`),r=String(t(`text`)||``).trim().toLowerCase(),i=t(`status`),a=n=>(e===`all`||n.year===e)&&(!t(`sem`)||+n.sem==+t(`sem`))&&(!t(`subject`)||n.subject===t(`subject`))&&(!t(`teacher`)||n.teacher===t(`teacher`))&&(!t(`grade`)||+n.grade==+t(`grade`))&&(!t(`section`)||+n.section==+t(`section`));return{ex:n===`formative`?[]:[...E.exams.values()].filter(e=>a(e)&&(!i||(i===`revision`?[`revision`,`resub`].includes(L(e)):L(e)===i))&&(!t(`student`)||M().some(n=>n.id===t(`student`)&&+n.grade==+e.grade&&+n.section==+e.section&&ht(n.id,e.year,e.sem).includes(e.subject)))&&(!r||(e.teacher+` `+e.versions.map(e=>e.file.name).join(` `)).toLowerCase().includes(r))),sc:n===`final`||i||t(`student`)?[]:[...E.schedules.values()].filter(e=>a(e)&&(!r||e.teacher.toLowerCase().includes(r)))}}z.s.archive=()=>{let e=B(`q_year`,`all`),t=e=>B(`q_`+e),{ex:n,sc:r}=tr(),i=[...n.map(e=>[e.at,[m(e.year),m(b(e.sem)),m(x(`final`)),m(v(e.subject)),m(P(e)),m(e.teacher),h(e.at),e.deleted?`<span class="bd c-gray">${p(`محذوف`,`Deleted`)}</span>`:w(S,L(e)),`${e.versions.length} ${p(`نسخة`,`version(s)`)}`,`<div class="row">${W(`examHist`,p(`النسخ والسجل`,`Versions and history`),{cls:`s`,ic:`clock`,d:{id:e.id}})}${W(`archDel`,p(`حذف نهائي`,`Delete permanently`),{cls:`s d`,ic:`trash`,d:{kind:`exam`,id:e.id}})}</div>`]]),...r.map(e=>[e.at,[m(e.year),m(b(e.sem)),m(x(e.type)),m(v(e.subject)),m(y(e.grade,e.section)),m(e.teacher),h(e.date),w(fe,bt(e)),`—`,W(`archDel`,p(`حذف نهائي`,`Delete permanently`),{cls:`s d`,ic:`trash`,d:{kind:`sched`,id:e.id}})]])].sort((e,t)=>e[0]<t[0]?1:-1).map(e=>e[1]),a=n.length+r.length?`<div class="card col" style="border-color:var(--red)"><h2>${p(`حذف نتائج الأرشيف المعروضة`,`Delete the archive results shown`)}</h2><p class="sm mut">${p(`يحذف نهائيًا كل ما يطابق التصفية الحالية: ${n.length} اختبار و${r.length} جدولة، مع كل النسخ والملفات وسجل المراجعة. لا تُرسل إشعارات للمعلمين. لا يمكن التراجع.`,`Permanently deletes everything matching the current filters: ${n.length} exam(s) and ${r.length} schedule(s), with every version, file and review history. Teachers are not notified. This cannot be undone.`)}</p><div class="fg">${Fn(`apw`)}<div class="f"><span>&nbsp;</span>${W(`archBulk`,p(`حذف النتائج المعروضة`,`Delete the results shown`),{cls:`d`,ic:`trash`})}</div></div></div>`:``;return`${G(`الأرشيف الإلكتروني`,`Electronic Archive`,p(`كل الاختبارات والجدولات والنسخ السابقة لجميع الأعوام. لا يُحذف شيء عند بدء عام جديد.`,`Every exam, schedule and earlier version across all years. Nothing is removed when a new year starts.`))}
  <div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${V(p(`العام الدراسي`,`Academic year`),`<select data-f="q_year" data-re="1">${kt(`all`,p(`كل الأعوام`,`All years`),e)}${ce.map(t=>kt(t,t,e)).join(``)}</select>`)}${V(p(`نوع الاختبار`,`Exam type`),At(`q_type`,[[`final`,p(`اختبارات نهاية الفصل`,`End-of-semester exams`)],[`formative`,p(`الاختبارات التكوينية (جدولة)`,`Formative assessments (schedules)`)]],{ph:p(`كل الأنواع`,`All types`),re:1}))}${V(p(`بحث باسم المعلم أو الملف`,`Search teacher or file name`),`<input type="search" data-f="q_text" data-re="1" value="${m(t(`text`))}">`)}</div></div>
  ${On([`sem`,`subject`,`teacher`,`student`,`grade`,`section`,`status`])}
  ${t(`student`)?`<div class="row">${W(`reqLog`,p(`سجل متطلبات هذا الطالب في كل الفصول`,`This student’s requirement log across semesters`),{ic:`clock`,d:{sid:t(`student`)}})}</div>`:``}
  ${U([p(`العام`,`Year`),p(`الفصل`,`Semester`),p(`النوع`,`Type`),p(`المادة`,`Subject`),p(`الصف والشعبة`,`Class`),p(`المعلم`,`Teacher`),p(`التاريخ`,`Date`),p(`الحالة`,`Status`),p(`النسخ`,`Versions`),``],i,p(`لا توجد نتائج مطابقة.`,`No matching results.`))}
  ${a}`},R.archDel=e=>{let t=e.kind===`exam`?E.exams.get(e.id):E.schedules.get(e.id);if(!t)return;let n=e.kind===`exam`?p(`اختبار ${v(t.subject)} — ${b(t.sem)} — ${P(t)} (${t.teacher}) — ${t.year}`,`the ${v(t.subject)} exam — ${b(t.sem)} — ${P(t)} (${t.teacher}) — ${t.year}`):p(`جدولة ${x(t.type)} في ${v(t.subject)} — ${P(t)} (${t.teacher}) بتاريخ ${h(t.date)}`,`the ${x(t.type)} schedule in ${v(t.subject)} — ${P(t)} (${t.teacher}) on ${h(t.date)}`);Q(p(`حذف ${n} نهائيًا؟ `,`Permanently delete ${n}? `)+(e.kind===`exam`?p(`ستُحذف كل النسخ والملفات وسجل المراجعة. لا يمكن التراجع.`,`Every version, file and the review history will be removed. This cannot be undone.`):p(`ستُحذف الجدولة وحالتها. لا يمكن التراجع.`,`The schedule and its status will be removed. This cannot be undone.`)),async()=>{await I(`archDel`,{kind:e.kind,id:e.id}),K(`حُذف نهائيًا من الأرشيف.`,`Permanently deleted from the archive.`)},p(`حذف نهائي`,`Delete permanently`))},R.archBulk=()=>{let{ex:e,sc:t}=tr(),n=String(B(`apw`));if(!n)return q(`اكتب رمز الحماية لتأكيد الحذف.`,`Type the security code to confirm.`);Q(p(`سيُحذف نهائيًا ${e.length} اختبار و${t.length} جدولة مطابقة للتصفية الحالية، مع كل النسخ والملفات وسجل المراجعة. لن تُرسل إشعارات. لا يمكن التراجع.`,`${e.length} exam(s) and ${t.length} schedule(s) matching the current filters will be permanently deleted, with every version, file and review history. No notifications are sent. This cannot be undone.`),async()=>{let r=await I(`archBulk`,{examIds:e.map(e=>e.id),schedIds:t.map(e=>e.id),password:n});O.f.apw=``,K(`حُذف ${r.exams} اختبار و${r.schedules} جدولة.`,`Deleted ${r.exams} exam(s) and ${r.schedules} schedule(s).`)},p(`حذف نهائي`,`Delete permanently`))},z.s.acts=()=>{let e=A(),t=j(),n=O.tab||`def`,r=[...E.acts.values()].filter(n=>n.year===e&&+n.sem===t).sort((e,t)=>e.at<t.at?-1:1),i=[...E.psub.values()].filter(e=>r.some(t=>t.id===e.actId)).sort((e,t)=>e.at<t.at?1:-1),a;if(n===`def`){let e=O.atg||`all`;a=`<div class="card col"><h2>${O.edit?p(`تعديل النشاط`,`Edit activity`):p(`نشاط جديد`,`New activity`)} — ${m(b(t))}</h2><p class="sm mut">${p(`المطلوب نشاطان إلى ثلاثة في كل فصل. المحدد حاليًا: ${r.filter(e=>e.active!==!1).length}`,`Two to three activities are expected each semester. Currently set: ${r.filter(e=>e.active!==!1).length}`)}</p>
    <div class="fg">${V(p(`عنوان النشاط`,`Activity title`),jt(`at`),`w`)}${V(p(`وصف مختصر يوضح المطلوب من ولي الأمر`,`Short description of what the parent should do`),Mt(`ad`),`w`)}${V(p(`تاريخ بدء النشاط`,`Start date`),jt(`as`,`date`))}${V(p(`آخر موعد للتنفيذ`,`Due date`),jt(`ae`,`date`))}</div>
    <div class="f"><span>${p(`الطلاب المستهدفون`,`Target students`)}</span><div class="row"><label class="chk ${e===`all`?`on`:``}"><input type="checkbox" data-tg="all"${e===`all`?` checked`:``}>${p(`جميع الطلاب`,`All students`)}</label>${e===`all`?``:M().map(t=>`<label class="chk ${e.includes(t.id)?`on`:``}"><input type="checkbox" data-tg="${t.id}"${e.includes(t.id)?` checked`:``}>${m(t.name)}</label>`).join(``)}</div></div>
    <div class="row">${W(`actSave`,O.edit?p(`حفظ التعديل`,`Save changes`):p(`إضافة النشاط وإشعار أولياء الأمور`,`Add activity and notify parents`),{cls:`p`})}${O.edit?W(`actCancel`,p(`إلغاء`,`Cancel`)):``}</div></div>
    ${U([p(`النشاط`,`Activity`),p(`البدء`,`Start`),p(`آخر موعد`,`Due`),p(`المستهدفون`,`Targets`),p(`الحالة`,`Status`),``],r.map(e=>[`<span class="b">${m(e.title)}</span><div class="sm mut">${m(e.desc)}</div>`,h(e.start),h(e.due),e.targets===`all`?p(`جميع الطلاب`,`All students`):(e.targets||[]).map(e=>m(N(e))).join(`، `),e.active===!1?`<span class="bd c-gray">${p(`موقوف`,`Stopped`)}</span>`:`<span class="bd c-green">${p(`فعّال`,`Active`)}</span>`,`<div class="row">${W(`actEdit`,p(`تعديل`,`Edit`),{cls:`s`,d:{id:e.id}})}${W(`actToggle`,e.active===!1?p(`تفعيل`,`Activate`):p(`إيقاف`,`Stop`),{cls:`s`,d:{id:e.id}})}${W(`actDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),p(`لم تُحدد أنشطة لهذا الفصل بعد.`,`No activities set for this semester yet.`))}`}else if(n===`subs`)a=i.length?`<div class="sgrid">${i.map(e=>{let t=E.acts.get(e.actId),n=Ct(t,e.studentId),r=E.arev.get(e.id)||{};return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${m(t.title)}</h3>${w(wt,n)}</div><p class="sm">${m(N(e.studentId))} — <span class="mut">${m(e.parent||``)} — ${g(e.at)}</span></p><div class="thumbs">${e.photos.map(e=>`<figure><img alt="" loading="lazy" ${e.kind===`asset`?`src="/_blob/${m(e.ref)}"`:`data-lazy="${en(e)}"`} data-act="viewfile" data-k="${en(e)}" style="cursor:pointer"></figure>`).join(``)}</div>${r.note&&n===`more`?`<p class="sm note">${m(r.note)}</p>`:``}<div class="row">${n===`approved`?``:W(`actRev`,p(`اعتماد المشاركة`,`Approve submission`),{cls:`s p`,ic:`check`,d:{id:e.id,st:`approved`}})}${W(`actMore`,p(`طلب استكمال`,`Ask to complete`),{cls:`s`,d:{id:e.id}})}${W(`subDel`,p(`حذف المشاركة`,`Delete submission`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div></div>`}).join(``)}</div>`:`<div class="empty">${p(`لم تصل مشاركات من أولياء الأمور في هذا الفصل بعد.`,`No parent submissions this semester yet.`)}</div>`;else{let n=r.filter(e=>e.active!==!1),o=M(),s=o.map(n=>{let r=Tt(n.id,e,t);return[n.name,y(n.grade,n.section),r.total,r.sent,r.ok,r.pct+`%`]}),c=o.filter(n=>Tt(n.id,e,t).sent>0).length,l=i.filter(e=>Ct(E.acts.get(e.actId),e.studentId)===`approved`).length,u=0,ee=0;o.forEach(n=>{let r=Tt(n.id,e,t);u+=r.total,ee+=r.sent}),O.rep={title:p(`متابعة أنشطة أولياء الأمور — `,`Parent activities follow-up — `)+b(t)+` `+e,sum:[[p(`أنشطة محددة`,`Activities set`),n.length],[p(`أولياء أمور أرسلوا`,`Parents who sent`),c],[p(`مشاركات معتمدة`,`Approved submissions`),l],[p(`مشاركات لم تُرسل`,`Not sent yet`),u-ee]],head:[p(`الطالب`,`Student`),p(`الصف والشعبة`,`Class`),p(`الأنشطة`,`Activities`),p(`أُرسلت`,`Sent`),p(`معتمدة`,`Approved`),p(`نسبة الإنجاز`,`Completion`)],rows:s},a=`${Bt(O.rep.sum.map(([e,t],n)=>[t,e,[`pri`,`blue`,`green`,`red`][n],{act:`noop`}]))}<div class="row">${W(`repXlsx`,p(`تصدير Excel`,`Export to Excel`),{ic:`dl`})}${W(`actPdf`,O.pdfBusy?p(`جارٍ إنشاء الملف…`,`Creating the file…`):p(`تصدير PDF للتوثيق (بالصور)`,`Export PDF with photos`),{cls:`p`,ic:`print`,dis:O.pdfBusy})}<span class="xs mut">${p(`يشمل الفصول الثلاثة للعام ${e}`,`Covers all three semesters of ${e}`)}</span></div>${U([...O.rep.head,``],o.map((n,r)=>{let i=Tt(n.id,e,t);return[...s[r].map(m),`<div class="row">${i.total&&i.ok===i.total?W(`cert`,p(`شهادة الشكر`,`Certificate`),{cls:`s p`,ic:`award`,d:{sid:n.id,sem:t}}):``}${i.total&&i.sent<i.total?W(`remind`,p(`تذكير ولي الأمر`,`Remind parent`),{cls:`s`,ic:`bell`,d:{sid:n.id}}):``}</div>`]}))}`}return`${G(`أنشطة أولياء الأمور`,`Parent Activities`)}${Pt()}${zt()}<div class="row">${[[`def`,p(`تحديد الأنشطة`,`Set activities`)],[`subs`,p(`مراجعة المشاركات`,`Review submissions`)+(i.filter(e=>Ct(E.acts.get(e.actId),e.studentId)===`sent`).length?` (${i.filter(e=>Ct(E.acts.get(e.actId),e.studentId)===`sent`).length})`:``)],[`follow`,p(`لوحة المتابعة`,`Follow-up`)]].map(([e,t])=>`<button class="chk ${n===e?`on`:``}" data-act="setv" data-k="tab" data-val="${e}">${m(t)}</button>`).join(``)}</div>${a}`},R.noop=()=>{},R.actPdf=async()=>{O.pdfBusy=!0,$(),Ut(p(`جارٍ تجهيز ملف PDF بالصور… قد يستغرق ذلك دقيقة.`,`Preparing the PDF with photos… this can take a minute.`),``,null,9e3);try{if(e.pdfInPage)await We(`parent-activities-${A()}.pdf`,await e.pdfInPage({get:(e,t)=>E[e].get(String(t)),all:e=>[...E[e].values()],getBlob:Ue,name:D.name},A(),f));else{let e=await Ne(`actPdf`,{year:A(),lang:f});await We(e.file.name,await Ue(e.file))}K(`تم إنشاء ملف PDF.`,`The PDF was created.`)}catch(e){F(e)}O.pdfBusy=!1,$()},R.actDel=e=>{let t=E.acts.get(e.id);Q(p(`حذف نشاط «${t.title}» نهائيًا مع جميع مشاركات أولياء الأمور وصورهم فيه؟`,`Permanently delete “${t.title}” with all parent submissions and photos for it?`),async()=>{await I(`actDel`,{id:e.id}),O.edit===e.id&&(O.edit=null,O.f={}),K(`حُذف النشاط.`,`Activity deleted.`)},p(`حذف`,`Delete`))},R.subDel=e=>{let t=E.psub.get(e.id);Q(p(`حذف مشاركة ولي أمر الطالب ${N(t.studentId)} وصورها نهائيًا؟`,`Permanently delete the submission and photos from the parent of ${N(t.studentId)}?`),async()=>{await I(`subDel`,{id:e.id}),K(`حُذفت المشاركة.`,`Submission deleted.`)},p(`حذف`,`Delete`))},R.actEdit=e=>{let t=E.acts.get(e.id);O.edit=e.id,O.tab=`def`,O.f={at:t.title,ad:t.desc,as:t.start,ae:t.due},O.atg=t.targets===`all`?`all`:[...t.targets],$(),window.scrollTo(0,0)},R.actCancel=()=>{O.edit=null,O.f={},O.atg=`all`,$()},R.actToggle=e=>I(`actToggle`,{id:e.id}).then($).catch(F),R.actSave=async()=>{let e=O.f,t=String(e.at||``).trim(),n=O.atg||`all`;if(t.length<3||!e.ae)return q(`اكتب عنوان النشاط وحدد آخر موعد للتنفيذ.`,`Type the activity title and set the due date.`);if(n!==`all`&&!n.length)return q(`اختر طالبًا واحدًا على الأقل.`,`Choose at least one student.`);try{await I(`actSave`,{...O.edit?{id:O.edit}:{},title:t,desc:String(e.ad||``).trim(),start:e.as||``,due:e.ae,targets:n,year:A(),sem:j()}),O.edit=null,O.f={},O.atg=`all`,K(`تم حفظ النشاط.`,`Activity saved.`),$()}catch(e){F(e)}};async function nr(e,t,n){await I(`actReview`,{id:e,st:t,note:n||``}),$()}R.actRev=e=>nr(e.id,e.st).then(()=>K(`تم اعتماد المشاركة.`,`Submission approved.`)).catch(F),R.actMore=e=>{O.amid=e.id,O.f.amnote=``,J(()=>`${Z(p(`طلب استكمال النشاط`,`Ask to complete the activity`))}${V(p(`وضّح الملاحظات لولي الأمر`,`Explain what is needed`),Mt(`amnote`))}<div class="row" style="justify-content:flex-end">${W(`close`,p(`إلغاء`,`Cancel`))}${W(`actMoreSend`,p(`إرسال`,`Send`),{cls:`p`})}</div>`)},R.actMoreSend=()=>{let e=String(O.f.amnote||``).trim();if(e.length<3)return q(`اكتب الملاحظات.`,`Write the comments.`);nr(O.amid,`more`,e).then(Y).catch(F)},R.remind=e=>I(`remind`,{sid:e.sid}).then(()=>K(`أُرسل التذكير لولي الأمر.`,`Reminder sent to the parent.`)).catch(F);let rr=e=>[...E.pans.values()].filter(t=>t.surveyId===e.id&&Oe(t.studentId));z.s.surveys=()=>{let e=A(),t=j(),n=Et(e,t),r=e+`_`+t;(O.svKey!==r||n&&!O.sv||!n&&O.sv)&&(O.svKey=r,O.sv=n?JSON.parse(JSON.stringify(n)):null);let i=`${G(`استبيان رضا ولي الأمر عن الخدمات المقدمة`,`Parent Satisfaction Survey`)}${Pt()}${zt()}`;if(!n)return`${i}<div class="empty">${p(`لم يُعد استبيان لهذا الفصل بعد.`,`No survey has been prepared for this semester yet.`)}<div style="margin-top:10px">${W(`svNew`,p(`إعداد استبيان هذا الفصل`,`Prepare this semester’s survey`),{cls:`p`,ic:`plus`})}</div></div>`;let a=O.sv,o=rr(n),s=M().filter(e=>e.active!==!1&&Dt(n,e.id)),c=s.filter(n=>Ot(n.id,e,t)===`done`),l=[];o.forEach(e=>e.answers.forEach(e=>l.push(e.v)));let u=l.length?l.reduce((e,t)=>e+t,0)/l.length:0,ee={};o.forEach(e=>e.answers.forEach(e=>{let t=e.q.ar;(ee[t]=ee[t]||{q:e.q,c:[0,0,0,0,0]}).c[5-e.v]++}));let te=[`green`,`blue`,`gray`,`orange`,`red`];return O.rep={title:p(`نتائج استبيان رضا أولياء الأمور — `,`Parent satisfaction survey results — `)+b(t)+` `+e,sum:[[p(`أولياء أمور مستهدفون`,`Parents targeted`),s.length],[p(`استبيانات مكتملة`,`Completed`),c.length],[p(`لم تُستكمل`,`Not completed`),s.length-c.length],[p(`نسبة المشاركة`,`Participation`),(s.length?Math.round(c.length/s.length*100):0)+`%`],[p(`متوسط الرضا من 5`,`Average satisfaction out of 5`),u.toFixed(2)]],head:[p(`الطالب`,`Student`),p(`الصف والشعبة`,`Class`),p(`ولي الأمر`,`Parent`),p(`التاريخ`,`Date`),...n.questions.map(e=>p(e.ar,e.en||e.ar)),p(`الملاحظات والمقترحات`,`Comments and suggestions`)],rows:o.map(e=>{let t=Oe(e.studentId);return[t.name,y(t.grade,t.section),e.parent||``,h(e.at),...n.questions.map(t=>{let n=e.answers.find(e=>e.q.ar===t.ar);return n?p(he[5-n.v][0],he[5-n.v][1]):``}),e.comment||``]})},`${i}
  <div class="card col"><h2>${p(`إعداد الاستبيان`,`Survey setup`)}</h2><div class="row"><label class="chk ${a.open?`on`:``}"><input type="checkbox" data-svo="1"${a.open?` checked`:``}>${p(`متاح لأولياء الأمور`,`Open to parents`)}</label><label class="row sm">${p(`تاريخ الإتاحة`,`Opens on`)}<input type="date" data-svd="1" value="${m(a.openDate||``)}" style="width:auto"></label></div>
  ${(()=>{let e=a.targets||`all`;return`<div class="f"><span>${p(`أولياء الأمور المستهدفون (حسب الطالب)`,`Parents who get the survey (by student)`)}</span><div class="row"><label class="chk ${e===`all`?`on`:``}"><input type="checkbox" data-svtg="all"${e===`all`?` checked`:``}>${p(`جميع أولياء الأمور`,`All parents`)}</label>${e===`all`?``:M().filter(e=>e.active!==!1).map(t=>`<label class="chk ${e.includes(t.id)?`on`:``}"><input type="checkbox" data-svtg="${t.id}"${e.includes(t.id)?` checked`:``}>${m(t.name)}</label>`).join(``)}</div></div>`})()}
  <div class="col" style="gap:8px">${a.questions.map((e,t)=>`<div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span class="b" style="padding-top:9px">${t+1}</span><div class="grow col" style="gap:5px"><input type="text" data-sq="${t}" data-l="ar" value="${m(e.ar)}" placeholder="${p(`نص السؤال بالعربية`,`Question in Arabic`)}"><input type="text" class="ltr" data-sq="${t}" data-l="en" value="${m(e.en||``)}" placeholder="${p(`نص السؤال بالإنجليزية (اختياري)`,`Question in English (optional)`)}"></div>${W(`svQdel`,``,{cls:`s d`,ic:`trash`,d:{i:t}})}</div>`).join(``)}</div>
  <div class="row">${W(`svQadd`,p(`إضافة سؤال`,`Add question`),{ic:`plus`})}${W(`svSave`,p(`حفظ الاستبيان`,`Save survey`),{cls:`p`})}</div><p class="xs mut">${p(`تعديل الأسئلة لا يغيّر الإجابات المحفوظة سابقًا؛ كل إجابة تُحفظ مع نص سؤالها.`,`Editing questions does not change answers already saved; each answer is stored with its question text.`)}</p></div>
  <h2>${p(`متابعة الاستبيان`,`Survey follow-up`)}</h2>${Bt(O.rep.sum.map(([e,t],n)=>[t,e,[`pri`,`green`,`red`,`blue`,`gold`][n],{act:`noop`}]))}
  <div class="row">${W(`repXlsx`,p(`تصدير النتائج إلى Excel`,`Export results to Excel`),{ic:`dl`})}</div>
  <div class="card col"><h2>${p(`تحليل نتائج كل سؤال`,`Results per question`)}</h2>${Object.values(ee).length?Object.values(ee).map(e=>{let t=e.c.reduce((e,t)=>e+t,0),n=e.c.reduce((e,t,n)=>e+t*(5-n),0)/t;return`<div><div class="row sp sm"><span class="b">${m(p(e.q.ar,e.q.en||e.q.ar))}</span><span>${n.toFixed(2)} / 5</span></div><div class="dist">${e.c.map((e,n)=>`<i class="c-${te[n]}" style="width:${e/t*100}%;background:var(--${te[n]})" title="${m(p(he[n][0],he[n][1]))}: ${e}"></i>`).join(``)}</div><div class="xs mut">${e.c.map((e,t)=>`${m(p(he[t][0],he[t][1]))}: ${e}`).join(` | `)}</div></div>`}).join(``):`<p class="mut">${p(`لا توجد إجابات بعد.`,`No answers yet.`)}</p>`}</div>
  <div class="card col"><h2>${p(`ملاحظات ومقترحات أولياء الأمور`,`Parent comments and suggestions`)}</h2>${o.filter(e=>e.comment).map(e=>`<p class="sm"><span class="b">${m(N(e.studentId))}:</span> ${m(e.comment)}</p>`).join(``)||`<p class="mut">${p(`لا توجد ملاحظات مكتوبة.`,`No written comments.`)}</p>`}</div>
  ${U([p(`الطالب`,`Student`),p(`الصف والشعبة`,`Class`),p(`حالة الاستبيان`,`Survey status`),``],s.map(n=>{let r=Ot(n.id,e,t);return[m(n.name),m(y(n.grade,n.section)),r===`done`?`<span class="bd c-green">${p(`تم الاستكمال`,`Completed`)}</span>`:`<span class="bd c-gray">${p(`لم يُستكمل`,`Not completed`)}</span>`,r===`done`?W(`svReopen`,p(`إعادة فتح الاستبيان له`,`Reopen for this parent`),{cls:`s`,d:{sid:n.id}}):W(`remind`,p(`تذكير ولي الأمر`,`Remind parent`),{cls:`s`,ic:`bell`,d:{sid:n.id}})]}))}`},R.svNew=async()=>{try{await I(`svNew`,{year:A(),sem:j(),questions:ge.map(([e,t])=>({ar:e,en:t}))}),O.sv=null,$()}catch(e){F(e)}},R.svQadd=()=>{O.sv.questions.push({ar:``,en:``}),$()},R.svQdel=e=>{O.sv.questions.splice(+e.i,1),$()},R.svSave=async()=>{let e=O.sv,t=e.questions.map(e=>({ar:String(e.ar||``).trim(),en:String(e.en||``).trim()})).filter(e=>e.ar);if(!t.length)return q(`أضف سؤالًا واحدًا على الأقل.`,`Add at least one question.`);let n=e.targets||`all`;if(n!==`all`&&!n.length)return q(`اختر ولي أمر طالب واحد على الأقل.`,`Choose at least one student’s parent.`);try{await I(`svSave`,{id:e.id,open:!!e.open,openDate:e.openDate||``,questions:t,targets:n}),O.sv=null,K(`تم حفظ الاستبيان.`,`Survey saved.`),$()}catch(e){F(e)}},R.svReopen=e=>{I(`svReopen`,{surveyId:Et(A(),j()).id,sid:e.sid}).then(()=>{K(`أُعيد فتح الاستبيان لولي الأمر.`,`Survey reopened for this parent.`),$()}).catch(F)},Xt.t.push([`partner`,`users`,`شراكة`,`Partnership`]),Xt.t.sort((e,t)=>Xn.indexOf(e[0])-Xn.indexOf(t[0])),Xt.s.splice(Xt.s.findIndex(e=>e[0]===`support`)+1,0,[`partner`,`users`,`الشراكات`,`Partnerships`]),Xt.p.splice(Xt.p.findIndex(e=>e[0]===`memos`)+1,0,[`partner`,`users`,`مشاركات ابني`,`My Child’s Participation`]);let ir=e=>`<div class="thumbs">${(e.photos||[]).map(e=>`<figure><img alt="" loading="lazy" data-lazy="${en(e)}" data-act="viewfile" data-k="${en(e)}" style="cursor:pointer"></figure>`).join(``)}</div>`,ar=(e,t)=>`<div class="card col" style="gap:8px"><div class="row sp"><h3>${m(nt(e.type,e.title))}</h3>${w(et,e.status)}</div>
  <p class="sm">${w($e,e.type)} <span class="b">${m(N(e.studentId))}</span> — ${h(e.date)}${D.role===`t`?``:` — `+m(e.teacher)}</p>
  ${e.details?`<p class="sm">${m(e.details)}</p>`:``}${e.decisionNote?`<p class="sm note">${p(`ملاحظة التربية الخاصة: `,`Special education note: `)}${m(e.decisionNote)}</p>`:``}
  ${e.status===`done`?`${ir(e)}${e.doneNote?`<p class="sm">${m(e.doneNote)}</p>`:``}`:``}${t?`<div class="row">${t}</div>`:``}</div>`;z.t.partner=()=>{let e=[...E.partners.values()].sort((e,t)=>e.date<t.date?1:-1),t=O.f,n=M().filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(e=>[e.id,e.name+` — `+y(e.grade,e.section)]);return`${G(`شراكة`,`Partnership`,p(`اطلب مشاركة طالب من طلاب التربية الخاصة في نشاط مدرسي. يعتمدها معلم التربية الخاصة، وبعد التنفيذ ترفع 3 صور فيصل الخبر لولي الأمر.`,`Ask for a special education student to take part in a school activity. The special education teacher approves it; after it is done you upload 3 photos and the parent is told.`))}
  <div class="card col"><h2>${p(`طلب شراكة جديد`,`New partnership request`)}</h2><p class="sm mut">${p(`اختر نوع الشراكة:`,`Choose the partnership type:`)}</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${Object.keys($e).map(e=>{let n=$e[e][2],r=t.ptype===e;return`<button data-act="ptPick" data-val="${e}" aria-pressed="${r}" style="cursor:pointer;font:inherit;border-radius:14px;padding:16px 10px;min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:var(--${n}-b);color:var(--${n});border:${r?`3px solid var(--`+n+`)`:`3px solid transparent`};${r?`box-shadow:0 0 0 3px var(--card) inset`:``}"><span style="transform:scale(1.5)">${T(tt[e])}</span><span style="font-weight:700;text-align:center;line-height:1.3">${m(C($e,e))}</span>${r?`<span class="xs">✓ ${p(`تم الاختيار`,`Selected`)}</span>`:``}</button>`}).join(``)}</div>
  ${t.ptype?`<div class="fg" style="margin-top:12px">
  ${V(p(`ابحث عن الطالب`,`Search for the student`),`<input type="search" data-f="pq" data-re="1" value="${m(B(`pq`))}" placeholder="${p(`اكتب جزءًا من الاسم`,`Type part of the name`)}">`)}${V(p(`الطالب`,`Student`),At(`psid`,n.filter(([,e])=>!B(`pq`)||e.includes(String(B(`pq`)).trim()))))}
  ${V(t.ptype===`other`?p(`عنوان الشراكة`,`Partnership title`):p(`عنوان مختصر (اختياري)`,`Short title (optional)`),jt(`ptitle`))}${V(p(`التاريخ المقترح`,`Planned date`),jt(`pdate`,`date`))}
  ${V(p(`تفاصيل (اختياري)`,`Details (optional)`),Mt(`pdet`),`w`)}</div>
  <div class="row">${W(`partNew`,p(`إرسال الطلب لمعلم التربية الخاصة`,`Send to the special education teacher`),{cls:`p`,ic:`check`})}</div>`:``}</div>
  <h2>${p(`طلباتي`,`My requests`)}</h2>
  ${e.length?`<div class="sgrid">${e.map(e=>ar(e,[e.status===`approved`?W(`partDoneOpen`,p(`رفع صور التنفيذ (3 صور)`,`Upload photos (3)`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``,e.status===`done`?``:W(`partCancel`,p(`سحب الطلب`,`Withdraw`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))).join(``)}</div>`:`<div class="empty">${p(`لم ترسل أي طلب شراكة بعد.`,`You have not sent any partnership request yet.`)}</div>`}`},R.ptPick=e=>{O.f.ptype=e.val,$()},R.partNew=async()=>{let e=O.f,t=String(e.ptitle||``).trim();if(!e.psid||!e.ptype||!e.pdate)return q(`اختر الطالب ونوع الشراكة والتاريخ.`,`Choose the student, the partnership type and the date.`);if(e.ptype===`other`&&t.length<3)return q(`اكتب عنوان الشراكة.`,`Type the partnership title.`);try{await I(`partNew`,{sid:+e.psid,type:e.ptype,title:t,date:e.pdate,details:String(e.pdet||``).trim()}),O.f={},K(`أُرسل الطلب إلى معلم التربية الخاصة. الحالة: بانتظار الموافقة.`,`Request sent to the special education teacher. Status: awaiting approval.`),$()}catch(e){F(e)}},R.partCancel=e=>Q(p(`سحب طلب الشراكة؟`,`Withdraw this partnership request?`),async()=>{await I(`partCancel`,{id:e.id}),K(`سُحب الطلب.`,`Request withdrawn.`)},p(`سحب`,`Withdraw`)),R.partDoneOpen=e=>{O.ptid=e.id,O.pph=[null,null,null],O.f.pnote=``,J(()=>{let e=E.partners.get(O.ptid),t=O.pph.filter(Boolean).length;return`${Z(p(`رفع صور التنفيذ — `,`Upload photos — `)+nt(e.type,e.title)+` — `+N(e.studentId))}
  <div class="row sp sm"><span>${p(`مطلوب 3 صور لما نفّذته مع الطالب`,`3 photos of what you did with the student are required`)}</span><span class="b">${t} / 3</span></div>
  <div class="slots">${O.pph.map((e,t)=>e?`<figure class="slot on"><img alt="" src="${e.url}"><button data-act="pphDel" data-i="${t}" aria-label="${p(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${p(`صورة `,`Photo `)}${t+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-pph="${t}" hidden><b>+</b><span>${p(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${p(`صورة `,`Photo `)}${t+1}</figcaption></label>`).join(``)}</div>
  ${V(p(`ملاحظة عن مشاركة الطالب (اختياري) — تصل لولي الأمر`,`Note about the student’s participation (optional) — the parent sees it`),Mt(`pnote`))}
  <div class="row" style="justify-content:flex-end">${W(`close`,p(`إلغاء`,`Cancel`))}${W(`partDoneSend`,O.sending?p(`جارٍ الإرسال…`,`Sending…`):p(`إرسال وإبلاغ ولي الأمر`,`Send and tell the parent`),{cls:`p`,ic:`up`,dis:t<3||O.sending})}</div>`})},R.pphDel=e=>{O.pph[+e.i]=null,X()},R.partDoneSend=async()=>{if(O.pph.some(e=>!e))return F({code:`photos_required3`});O.sending=!0,X();try{let e=[];for(let t of O.pph)e.push(await He(t.file,[`jpg`,`jpeg`,`png`,`webp`],`partner`));await I(`partDone`,{id:O.ptid,fileIds:e,note:String(O.f.pnote||``).trim()}),O.sending=!1,Y(),K(`تم رفع الصور، وأُبلغ معلم التربية الخاصة وولي الأمر.`,`Photos uploaded; the special education teacher and the parent were told.`),$()}catch(e){O.sending=!1,X(),F(e)}},z.s.partner=()=>{let e=O.st||`new`,t=[...E.partners.values()],n=t.filter(t=>e===`all`||t.status===e).sort((t,n)=>t.date<n.date?e===`new`?-1:1:e===`new`?1:-1),r=[[`new`,C(et,`new`)],[`approved`,C(et,`approved`)],[`done`,C(et,`done`)],[`declined`,C(et,`declined`)],[`all`,p(`الكل`,`All`)]];return`${G(`الشراكات`,`Partnerships`,p(`طلبات معلمي التعليم العام لمشاركة طلاب التربية الخاصة في الأنشطة المدرسية. اعتمد الطلب أو اعتذر عنه مع ذكر السبب.`,`Requests from general education teachers to include special education students in school activities. Approve or decline with a reason.`))}
  <div class="row">${r.map(([n,r])=>`<button class="chk ${e===n?`on`:``}" data-act="setv" data-k="st" data-val="${n}">${m(r)} (${n===`all`?t.length:t.filter(e=>e.status===n).length})</button>`).join(``)}</div>
  ${n.length?`<div class="sgrid">${n.map(e=>ar(e,[e.status===`new`||e.status===`declined`?W(`partApprove`,p(`اعتماد`,`Approve`),{cls:`s p`,ic:`check`,d:{id:e.id}}):``,e.status===`new`||e.status===`approved`?W(`partDecline`,p(`اعتذار`,`Decline`),{cls:`s`,d:{id:e.id}}):``,W(`partDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))).join(``)}</div>`:`<div class="empty">${p(`لا توجد شراكات في هذه القائمة.`,`No partnerships in this list.`)}</div>`}`},R.partApprove=e=>I(`partSet`,{id:e.id,st:`approved`,note:``}).then(()=>{K(`اعتُمدت الشراكة وأُبلغ المعلم.`,`Partnership approved; the teacher was told.`),$()}).catch(F),R.partDecline=e=>{O.ptid=e.id,O.f.pdn=``,J(()=>`${Z(p(`الاعتذار عن الشراكة`,`Decline the partnership`))}${V(p(`سبب الاعتذار (يصل للمعلم)`,`Reason (sent to the teacher)`),Mt(`pdn`))}<div class="row" style="justify-content:flex-end">${W(`close`,p(`إلغاء`,`Cancel`))}${W(`partDeclineSend`,p(`إرسال`,`Send`),{cls:`p`})}</div>`)},R.partDeclineSend=()=>{let e=String(O.f.pdn||``).trim();if(e.length<3)return q(`اكتب سبب الاعتذار.`,`Write the reason.`);I(`partSet`,{id:O.ptid,st:`declined`,note:e}).then(()=>{Y(),K(`أُرسل الاعتذار للمعلم.`,`The teacher was told.`),$()}).catch(F)},R.partDel=e=>Q(p(`حذف هذه الشراكة وصورها نهائيًا؟`,`Delete this partnership and its photos for good?`),async()=>{await I(`partDel`,{id:e.id}),K(`حُذفت الشراكة.`,`Partnership deleted.`)},p(`حذف`,`Delete`)),z.p.partner=()=>{let e=or();if(!e)return cr();let t=[...E.partners.values()].filter(t=>t.studentId===e.id).sort((e,t)=>e.date<t.date?1:-1);return`${G(`مشاركات ابني`,`My Child’s Participation`,e.name)}${sr()}${t.length?`<div class="sgrid">${t.map(e=>ar(e)).join(``)}</div>`:`<div class="empty">${p(`ستظهر هنا مشاركات ابنك في الأنشطة المدرسية مع صورها.`,`Your child’s participation in school activities will appear here with photos.`)}</div>`}`};let or=()=>{let e=ke();return e.find(e=>e.id===O.kid)||e[0]},sr=()=>{let e=ke();return e.length>1?`<label class="row sm"><span class="mut">${p(`الطالب`,`Student`)}</span><select data-v="kid" style="width:auto">${e.map(e=>kt(e.id,e.name,or().id)).join(``)}</select></label>`:``},cr=()=>`<div class="empty">${p(`لا يوجد طالب مرتبط بهذا الرمز حاليًا. تواصل مع معلم التربية الخاصة.`,`No student is linked to this code right now. Contact the special education teacher.`)}</div>`;z.p.home=()=>{let e=or();if(!e)return cr();let t=Te(),n=Ee(),r=Tt(e.id,t,n),i=Ot(e.id,t,n),a=St(e.id,t,n).filter(t=>[`none`,`more`].includes(Ct(t,e.id)));return`${G(`مرحبًا بك`,`Welcome`,D.name)}${sr()}
  <div class="card col"><div class="row sp"><div><h2>${m(e.name)}</h2><p class="mut sm">${m(y(e.grade,e.section))} — ${m(b(n))} ${m(t)}</p></div></div>
  <div><div class="row sp sm"><span>${p(`إنجاز الأنشطة الفصلية`,`Semester activities completed`)}</span><span class="b">${r.ok} / ${r.total} — ${r.pct}%</span></div><div class="bar"><i style="width:${r.pct}%"></i></div></div>
  <div class="row sp sm"><span>${p(`الاستبيان الفصلي`,`Semester survey`)}</span>${i===`done`?`<span class="bd c-green">${p(`تم الاستكمال`,`Completed`)}</span>`:i===`open`?`<span class="bd c-amber">${p(`متاح — لم يُستكمل`,`Open — not completed`)}</span>`:`<span class="bd c-gray">${p(`غير متاح حاليًا`,`Not open yet`)}</span>`}</div></div>
  <div class="card col"><h2>${p(`المطلوب منك الآن`,`What needs your attention`)}</h2>${a.map(e=>`<div class="row sp"><span>${T(`heart`)} ${m(e.title)} <span class="xs mut">${p(`آخر موعد`,`due`)} ${h(e.due)}</span></span>${W(`pAct`,p(`إضافة صور النشاط`,`Add activity photos`),{cls:`s p`,d:{id:e.id}})}</div>`).join(``)}${i===`open`?`<div class="row sp"><span>${T(`form`)} ${p(`استبيان رضا ولي الأمر`,`Parent satisfaction survey`)}</span>${W(`go`,p(`الإجابة عن الاستبيان`,`Answer the survey`),{cls:`s p`,d:{view:`survey`}})}</div>`:``}${!a.length&&i!==`open`?`<p class="mut">${p(`لا توجد مهام مطلوبة الآن. شكرًا لتعاونكم.`,`Nothing is needed right now. Thank you for your cooperation.`)}</p>`:``}</div>
  <div class="card"><h2>${p(`الإشعارات`,`Notifications`)}</h2>${$t(5)?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${$t(5)}</div>`:`<p class="mut">${p(`لا توجد إشعارات جديدة.`,`No new notifications.`)}</p>`}</div>`};let lr=()=>[,,].fill(null),ur=e=>(O.slots=O.slots||{})[e]||(O.slots[e]=lr()),dr=(e,t)=>{let n=Ct(e,t.id),r=E.arev.get(e.id+`_`+t.id)||{},i=E.psub.get(e.id+`_`+t.id),a=n===`none`||O.resend&&O.resend[e.id]&&n!==`approved`,o=ur(e.id),s=o.filter(Boolean).length,c=a?o.map((t,n)=>t?`<figure class="slot on"><img alt="" src="${t.url}"><button data-act="slotDel" data-id="${e.id}" data-i="${n}" aria-label="${p(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${p(`صورة `,`Photo `)}${n+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-slot="${e.id}" data-i="${n}" hidden><b>+</b><span>${p(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${p(`صورة `,`Photo `)}${n+1}</figcaption></label>`).join(``):(i?i.photos:[]).map((e,t)=>`<figure class="slot on"><img alt="" data-lazy="${en(e)}" data-act="viewfile" data-k="${en(e)}" style="cursor:pointer"><figcaption>${p(`صورة `,`Photo `)}${t+1}</figcaption></figure>`).join(``);return`<div class="card col" style="gap:8px" id="act_${e.id}"><div class="row sp"><h3>${m(e.title)}</h3>${w(wt,n)}</div><p class="sm">${m(e.desc)}</p><p class="xs mut">${m(b(e.sem))} — ${p(`آخر موعد للتنفيذ: `,`Due: `)}${h(e.due)}</p>${n===`more`&&r.note?`<p class="note">${m(r.note)}</p>`:``}
  <div class="row sp sm"><span>${p(`مطلوب صورتان لهذا النشاط`,`2 photos are required for this activity`)}</span><span class="b">${a?s:i?i.photos.length:0} / ${a||!i?2:Math.max(2,i.photos.length)}</span></div>
  <div class="slots">${c}</div>
  ${a?`<div class="row">${W(`slotSend`,O.sending===e.id?p(`جارٍ الإرسال…`,`Sending…`):p(`إرسال النشاط`,`Send activity`),{cls:`p`,ic:`up`,d:{id:e.id},dis:s<2||O.sending===e.id})}${n===`none`?``:W(`slotCancel`,p(`إلغاء`,`Cancel`),{d:{id:e.id}})}</div>${s<2?`<p class="xs mut">${p(`يُفعَّل الإرسال بعد إضافة الصورتين`,`Sending is enabled once both photos are added`)}</p>`:``}`:n===`approved`?``:`<div class="row">${W(`slotResend`,p(`تعديل الصور وإعادة الإرسال`,`Change photos and resend`),{cls:n===`more`?`p`:``,ic:`edit`,d:{id:e.id}})}</div>`}</div>`};z.p.acts=()=>{let e=or();if(!e)return cr();let t=Te(),n=j(),r=St(e.id,t,n);return`${G(`أنشطة أسرتي`,`My Family Activities`,e.name)}${sr()}${zt()}${r.length?`<div class="sgrid">${r.map(t=>dr(t,e)).join(``)}</div>`:`<div class="empty">${p(`لا توجد أنشطة محددة في هذا الفصل بعد.`,`No activities set for this semester yet.`)}</div>`}`},R.pAct=e=>{let t=E.acts.get(e.id);qt(`acts`,t?{sem:t.sem}:null),setTimeout(()=>{let t=document.getElementById(`act_`+e.id);t&&t.scrollIntoView({block:`start`,behavior:`smooth`})},50)},R.slotDel=e=>{ur(e.id)[+e.i]=null,$()},R.slotResend=e=>{O.resend=O.resend||{},O.resend[e.id]=!0,O.slots[e.id]=lr(),$()},R.slotCancel=e=>{O.resend&&(O.resend[e.id]=!1),O.slots&&(O.slots[e.id]=lr()),$()},R.slotSend=async e=>{let t=or(),n=ur(e.id);if(n.some(e=>!e))return F({code:`photos_required`});O.sending=e.id,$();try{let r=[];for(let e of n)r.push(await He(e.file,[`jpg`,`jpeg`,`png`,`webp`],`photo`));await I(`pActSend`,{actId:e.id,sid:t.id,fileIds:r}),O.slots[e.id]=lr(),O.resend&&(O.resend[e.id]=!1),O.sending=null,$(),J(()=>`${Z(p(`شكرًا لكم`,`Thank you`))}<p>${p(`تم إرسال النشاط بنجاح. نشكر لكم مشاركتكم وتعاونكم مع قسم التربية الخاصة.`,`The activity was sent. Thank you for taking part and working with the Special Education Department.`)}</p><div class="row" style="justify-content:flex-end">${W(`close`,p(`إغلاق`,`Close`),{cls:`p`})}</div>`)}catch(e){O.sending=null,$(),F(e)}},z.p.survey=()=>{let e=or();if(!e)return cr();let t=Te(),n=Ee(),r=Et(t,n),i=Ot(e.id,t,n),a=`${G(`استبيان رضا ولي الأمر عن الخدمات المقدمة`,`Parent Satisfaction Survey`,e.name+` — `+b(n))}${sr()}`;if(i===`done`)return`${a}<div class="card col" style="text-align:center"><span class="bd c-green" style="align-self:center">${p(`تم الاستكمال`,`Completed`)}</span><p>${p(`شكرًا وتقديرًا لمشاركتكم؛ رأيكم يساعدنا على تحسين الخدمات المقدمة لابنكم.`,`Thank you. Your view helps us improve the services your child receives.`)}</p></div>`;if(i!==`open`)return`${a}<div class="empty">${p(`استبيان هذا الفصل غير متاح حاليًا. سيصلك إشعار عند فتحه.`,`This semester’s survey is not open yet. You will be notified when it opens.`)}</div>`;let o=O.ans||{};return`${a}<div class="card col">${r.questions.map((e,t)=>`<div class="col" style="gap:6px"><span class="b">${t+1}. ${m(p(e.ar,e.en||e.ar))}</span><div class="likert">${he.map((e,n)=>`<label class="${o[t]===5-n?`on`:``}"><input type="radio" name="q${t}" data-ans="${t}" value="${5-n}"${o[t]===5-n?` checked`:``}>${m(p(e[0],e[1]))}</label>`).join(``)}</div></div>`).join(``)}
  ${V(p(`ما مقترحاتك أو ملاحظاتك لتحسين الخدمات المقدمة لابنك؟ (اختياري)`,`What suggestions or comments do you have to improve your child’s services? (optional)`),Mt(`svc`))}<div class="row">${W(`pSurveySend`,p(`إرسال الاستبيان`,`Send survey`),{cls:`p`})}</div></div>`},R.pSurveySend=async()=>{let e=or(),t=Et(Te(),Ee()),n=O.ans||{};if(t.questions.some((e,t)=>!n[t]))return q(`أجب عن جميع الأسئلة قبل الإرسال.`,`Answer every question before sending.`);try{await I(`pSurveySend`,{sid:e.id,answers:t.questions.map((e,t)=>n[t]),comment:String(O.f.svc||``).trim()}),O.ans={},O.f={},K(`شكرًا لكم. تم إرسال الاستبيان.`,`Thank you. The survey was sent.`),$()}catch(e){F(e)}},z.p.memos=()=>{let e=or();if(!e)return cr();let t=[...E.memos.values()].filter(t=>t.studentId===e.id&&(E.mrev.get(t.id)||{}).approved).sort((e,t)=>(e.year<t.year?1:e.year>t.year?-1:(t.sem||1)-(e.sem||1))||_.indexOf(e.subject)-_.indexOf(t.subject));return`${G(`مذكرات المراجعة`,`Review Notes`,e.name)}${sr()}${U([p(`المادة`,`Subject`),p(`الفصل الدراسي`,`Semester`),p(`العام`,`Year`),p(`الملف`,`File`),p(`التاريخ`,`Date`),``],t.map(e=>{let t=e.versions[e.versions.length-1];return[m(v(e.subject)),m(b(e.sem||1)),m(e.year),m(t.file.name),h(t.at),`<div class="row">${tn(t.file)}</div>`]}),p(`لا توجد مذكرات متاحة بعد.`,`No notes available yet.`))}`},z.p.cert=()=>{let e=or();if(!e)return cr();let t=Te();return`${G(`شهادة الشكر والتقدير`,`Certificate of Appreciation`,e.name)}${sr()}<div class="sgrid">${[1,2,3].map(n=>{let r=Tt(e.id,t,n),i=r.total&&r.ok===r.total;return`<div class="card col" style="gap:8px"><h3>${m(b(n))}</h3><div class="bar"><i style="width:${r.pct}%"></i></div><p class="sm mut">${r.total?p(`اعتُمد ${r.ok} من ${r.total} أنشطة`,`${r.ok} of ${r.total} activities approved`):p(`لا توجد أنشطة في هذا الفصل`,`No activities this semester`)}</p>${i?W(`cert`,p(`عرض الشهادة وتنزيلها`,`View and download certificate`),{cls:`p`,ic:`award`,d:{sid:e.id,sem:n}}):`<p class="xs mut">${p(`تصدر الشهادة بعد اعتماد جميع أنشطة الفصل.`,`The certificate is issued once all semester activities are approved.`)}</p>`}</div>`}).join(``)}</div>`};function fr(e,t,n,r,i,a){let o=String(t).split(` `),s=``;for(let t of o){let o=s?s+` `+t:t;e.measureText(o).width>i&&s?(e.fillText(s,n,r),r+=a,s=t):s=o}return s&&e.fillText(s,n,r),r+a}function pr(e,t,n){let r=e.width=1600,i=e.height=1130,a=e.getContext(`2d`),o=D.role===`p`?Te():A(),s=f===`ar`;a.fillStyle=`#fff`,a.fillRect(0,0,r,i),a.strokeStyle=`#1f7f74`,a.lineWidth=14,a.strokeRect(30,30,r-60,i-60),a.strokeStyle=`#b98a2f`,a.lineWidth=3,a.strokeRect(54,54,r-108,i-108);let c=te(`#logoimg`);try{if(c&&c.complete){let e=760*c.naturalHeight/c.naturalWidth;a.drawImage(c,(r-760)/2,90,760,e)}}catch{}a.direction=s?`rtl`:`ltr`,a.textAlign=`center`,a.fillStyle=`#1f7f74`,a.font=`700 84px "Readex Pro","IBM Plex Sans Arabic",sans-serif`,a.fillText(s?`شهادة شكر وتقدير`:`Certificate of Appreciation`,r/2,330),a.fillStyle=`#17302e`,a.font=`400 34px "IBM Plex Sans Arabic",sans-serif`;let l=fr(a,s?`يتقدم قسم التربية الخاصة في مجمع زايد التعليمي – سهيلة بخالص الشكر والتقدير إلى`:`The Special Education Department at Zayed Education Complex – Suhaila extends its sincere thanks and appreciation to`,r/2,420,1250,52);a.fillStyle=`#b98a2f`,a.font=`700 62px "Readex Pro","IBM Plex Sans Arabic",sans-serif`,a.fillText(t.parentName||(s?`ولي الأمر الكريم`:`the parent`),r/2,l+50),a.fillStyle=`#17302e`,a.font=`600 40px "IBM Plex Sans Arabic",sans-serif`,a.fillText((s?`ولي أمر الطالب: `:`Parent of: `)+t.name,r/2,l+130),a.font=`400 34px "IBM Plex Sans Arabic",sans-serif`,fr(a,s?`تقديرًا لمشاركة الأسرة وتعاونها في تنفيذ الأنشطة الأسرية خلال ${b(n)} من العام الدراسي ${o}، مع تمنياتنا لكم ولابنكم بدوام التوفيق والنجاح.`:`in recognition of the family’s participation and cooperation in completing the family activities during the ${b(n)} of academic year ${o}, with our best wishes for continued success.`,r/2,l+215,1250,54),a.font=`600 32px "IBM Plex Sans Arabic",sans-serif`,a.fillStyle=`#1f7f74`,a.fillText(s?`مجمع زايد التعليمي – سهيلة`:`Zayed Education Complex – Suhaila`,r*(s?.74:.26),i-150),a.fillText(s?`قسم التربية الخاصة`:`Special Education Department`,r*(s?.26:.74),i-150),a.fillStyle=`#5a716e`,a.font=`400 26px "IBM Plex Sans Arabic",sans-serif`,a.fillText(h(ne()),r/2,i-100)}R.cert=e=>{O.cert={sid:e.sid,sem:+e.sem},J(()=>`${Z(p(`شهادة شكر وتقدير`,`Certificate of Appreciation`))}<canvas id="certcv" style="width:100%;height:auto;border:1px solid var(--line);border-radius:8px"></canvas><div class="row" style="justify-content:flex-end">${W(`certDl`,p(`تنزيل صورة`,`Download image`),{ic:`dl`,d:{t:`png`}})}${W(`certDl`,p(`تنزيل PDF للطباعة`,`Download PDF to print`),{cls:`p`,ic:`print`,d:{t:`pdf`}})}</div>`,!0);let t=()=>{let e=te(`#certcv`);e&&pr(e,Oe(O.cert.sid),O.cert.sem)};t(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t)},R.certDl=e=>{let t=te(`#certcv`);if(t){if(e.t===`pdf`&&window.jspdf){let e=new window.jspdf.jsPDF({orientation:`l`,unit:`pt`,format:`a4`}),n=e.internal.pageSize.getWidth(),r=e.internal.pageSize.getHeight();e.addImage(t.toDataURL(`image/jpeg`,.95),`JPEG`,0,0,n,r),We(`certificate.pdf`,e.output(`blob`))}else t.toBlob(e=>We(`certificate.png`,e),`image/png`)}},document.addEventListener(`click`,e=>{Ye();let t=e.target.closest(`[data-act]`);if(t){if(t.disabled)return;let n=R[t.dataset.act];if(n)try{let r=n(t.dataset,t,e);r&&r.catch&&r.catch(F)}catch(e){F(e)}}else O.drop&&!e.target.closest(`.drop`)&&(O.drop=!1,$())}),document.addEventListener(`input`,e=>{let t=e.target,n=t.dataset;n.f&&(t.tagName===`TEXTAREA`||[`text`,`search`,`password`].includes(t.type))?(O.f[n.f]=t.value,n.re&&t.type===`search`&&(clearTimeout(O.tm),O.tm=setTimeout(()=>{$();let e=te(`[data-f="`+n.f+`"]`);e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},500))):n.sq!=null&&O.sv?O.sv.questions[+n.sq][n.l]=t.value:n.pe&&(O.pe=O.pe||{},O.pe[n.pe]=t.value)}),document.addEventListener(`change`,async e=>{let t=e.target,n=t.dataset,r=!!t.closest(`#modal`),i=()=>r?X():$();if(n.f){if(t.type===`checkbox`?O.f[n.f]=t.checked:(t.tagName===`SELECT`||t.type===`date`)&&(O.f[n.f]=t.value),n.pick)return wn(t.value),$();n.re&&t.type!==`search`&&i()}else{if(n.v)return O[n.v]=t.value,O.edit=null,O.view===`reqs`&&O.f.rs&&wn(O.f.rs),$();if(n.file)return O.files[n.file]=t.files[0]||null,i();if(n.sub)return O.rsubs=O.rsubs||[],O.rsubs=t.checked?[...O.rsubs,n.sub]:O.rsubs.filter(e=>e!==n.sub),$();if(n.rt)O.rteach=O.rteach||{},O.rteach[n.rt]=t.value;else{if(n.cp)return O.cp[n.cp]=n.cp===`sem`?+t.value:t.value,En(),X();if(n.mq){let e=O.mq;e[n.mq]=t.checked?[...e[n.mq]||[],n.k]:(e[n.mq]||[]).filter(e=>e!==n.k);let r=document.getElementById(`mqc_`+n.mq);r&&(r.textContent=e[n.mq].length)}else if(n.cps){let e=O.cp.m;e[n.cps]=t.checked?[...e[n.cps]||[],n.k]:(e[n.cps]||[]).filter(e=>e!==n.k)}else{if(n.pref)return k[n.pref]=t.checked,d.set(`prefs`,k),$();if(n.tg){if(n.tg===`all`)O.atg=t.checked?`all`:[];else{let e=O.atg===`all`?[]:O.atg||[];O.atg=t.checked?[...e,n.tg]:e.filter(e=>e!==n.tg)}return $()}if(n.svtg){let e=O.sv.targets||`all`;if(n.svtg===`all`)O.sv.targets=t.checked?`all`:[];else{let r=e===`all`?[]:e;O.sv.targets=t.checked?[...r,n.svtg]:r.filter(e=>e!==n.svtg)}return $()}if(n.cauto)return O.f.cauto=t.checked,$();if(n.svo)return O.sv.open=t.checked,$();if(n.pe)O.pe=O.pe||{},O.pe[n.pe]=t.value;else if(n.svd)O.sv.openDate=t.value;else{if(n.ans!=null)return O.ans=O.ans||{},O.ans[+n.ans]=+t.value,$();if(n.pph!=null){let e=t.files[0];if(!e||!/^image\//.test(e.type))return;let r=await qe(e);O.pph[+n.pph]={file:r,url:`data:image/jpeg;base64,`+await Ve(r)},X(),Jt()}else{if(n.slot){let e=t.files[0];if(!e||!/^image\//.test(e.type))return;let r=await qe(e);return ur(n.slot)[+n.i]={file:r,url:`data:image/jpeg;base64,`+await Ve(r)},$()}if(n.photo){for(let e of[...t.files].slice(0,3-O.photos.length))/^image\//.test(e.type)&&O.photos.push({file:e,url:`data:`+e.type+`;base64,`+await Ve(e)});return X()}}}}}}}),document.addEventListener(`focusout`,()=>{Gt&&setTimeout(()=>{Gt&&Kt()},150)}),document.addEventListener(`keydown`,e=>{let t=e.target&&e.target.dataset&&e.target.dataset.f;if(e.key===`Enter`&&!D&&t){let e={pcode:`loginP`,tname2:`loginT`,tcode:`loginT`,sname:`loginS`,spw:`loginS`}[t];e&&R[e]()}e.key===`Escape`&&(Wt.length?Y():O.drop&&(O.drop=!1,$()))}),(async function(){if($(),e.init){let t=await e.init();s=!0,Se=t.canAdmin,ee=t.pwSet!==!1,be=t.downloads,xe=t.tts,Ce=!t.db,$()}e.onChange&&e.onChange(()=>{D?Ie():Le()}),Re(),D&&(await Ie(!0),D&&$()),D||Le()})()}var te={png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,webp:`image/webp`},d=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(`,`)[1]),r.onerror=n,r.readAsDataURL(e)}),f=(e,t)=>e&&t&&e.at>t.at,p=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);async function m(e,t,n){let{get:r,all:i,getBlob:a,name:o}=e,s=()=>i(`students`).filter(e=>e.active!==!1);if(!window.html2canvas||!window.jspdf)throw Object.assign(Error(`pdf_unavailable`),{code:`pdf_unavailable`});let c=(e,t)=>n===`ar`?e:t,l=n===`ar`?`ar-AE-u-nu-latn`:`en-GB`,u=e=>{if(!e)return`—`;let t=new Date(e.length===10?e+`T00:00:00`:e);return isNaN(+t)?`—`:t.toLocaleDateString(l,{day:`numeric`,month:`short`,year:`numeric`})},ee=[`الأول`,`الثاني`,`الثالث`],m=[`الأول`,`الثاني`,`الثالث`,`الرابع`,`الخامس`,`السادس`,`السابع`,`الثامن`,`التاسع`,`العاشر`,`الحادي عشر`,`الثاني عشر`],ne=e=>c(`الفصل الدراسي `+ee[e-1],[`First`,`Second`,`Third`][e-1]+` Semester`),re=(e,t)=>c(`الصف `+(m[e-1]||e),`Grade `+e)+` / `+(+t?c(`شعبة `+t,`Section `+t):c(`الشعبة غير محددة`,`section not set`)),h={sent:c(`تم الإرسال — بانتظار المراجعة`,`Sent — awaiting review`),approved:c(`معتمد`,`Approved`),more:c(`مطلوب استكمال`,`Needs completing`)},g=e=>{let t=r(`arev`,e.id);return f(t,e)?t.status===`approved`?`approved`:`more`:`sent`},ie=e=>r(`students`,e),ae=i(`acts`).filter(e=>e.year===t),_=i(`psub`),oe=1123,se=document.createElement(`div`);se.style.cssText=`position:fixed;left:-20000px;top:0;width:794px`,se.innerHTML=`<style>
  .ap{width:794px;height:${oe}px;background:#fff;color:#17302e;position:relative;box-sizing:border-box;padding:46px 46px 70px;font:13px/1.6 "IBM Plex Sans Arabic","Segoe UI",Tahoma,sans-serif;direction:${n===`ar`?`rtl`:`ltr`};overflow:hidden}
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
  .ap .e{border:1.5px dashed #d8e3e1;border-radius:10px;padding:16px;text-align:center;color:#5a716e}</style>`,document.body.appendChild(se);let ce=[],v=e=>p(c(`منصة دعم — قسم التربية الخاصة — مجمع زايد التعليمي – سهيلة — صفحة `,`Daam Platform — Special Education Department — Zayed Education Complex – Suhaila — Page `)+e),le=()=>{let e=document.createElement(`div`);return e.className=`ap`,e.innerHTML=`<div class="ap-b"></div><div class="ap-f">${v(ce.length+1)}</div>`,se.appendChild(e),ce.push(e),e.firstChild},y=null,b=async e=>{y||=le();let t=document.createElement(`div`);t.innerHTML=e;let n=t.firstElementChild;y.appendChild(n),await Promise.all([...n.querySelectorAll(`img`)].map(e=>e.complete?null:e.decode().catch(()=>null))),y.scrollHeight>y.clientHeight&&y.children.length>1&&(y.removeChild(n),y=le(),y.appendChild(n))},ue=async e=>{try{return`data:`+(te[e.ext]||`image/jpeg`)+`;base64,`+await d(await a(e))}catch{return``}};try{let e=(document.getElementById(`logoimg`)||{}).src||``;y=le(),await b(`<div class="ap-cover"><img src="${e}" alt=""><h1>${p(c(`تقرير أنشطة أولياء الأمور`,`Parent Activities Report`))}</h1><div class="d">${p(c(`قسم التربية الخاصة`,`Special Education Department`))}</div><p>${p(c(`العام الدراسي `,`Academic year `)+t)}</p><p>${p(c(`إعداد: `,`Prepared by: `)+o)}</p><p class="m">${p(u(new Date().toISOString()))}</p></div>`);let n=[1,2,3].map(e=>{let t=ae.filter(t=>+t.sem===e),n=_.filter(e=>t.some(t=>t.id===e.actId));return[t.length,new Set(n.map(e=>e.studentId)).size,n.length,n.filter(e=>g(e)===`approved`).length]}),r=[0,1,2,3].map(e=>n.reduce((t,n)=>t+n[e],0));y=le(),await b(`<div><h2>${p(c(`ملخص العام الدراسي`,`Year summary`))}</h2><table><thead><tr>${[c(`الفصل الدراسي`,`Semester`),c(`أنشطة محددة`,`Activities set`),c(`أولياء أمور مشاركون`,`Parents taking part`),c(`مشاركات مرسلة`,`Submissions sent`),c(`مشاركات معتمدة`,`Submissions approved`)].map(e=>`<th>${p(e)}</th>`).join(``)}</tr></thead><tbody>${n.map((e,t)=>`<tr><td>${p(ne(t+1))}</td>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}<tr class="t"><td>${p(c(`الإجمالي`,`Total`))}</td>${r.map(e=>`<td>${e}</td>`).join(``)}</tr></tbody></table></div>`);let i=s().length;for(let e of[1,2,3]){y=le(),await b(`<h2>${p(ne(e))}</h2>`);let t=ae.filter(t=>+t.sem===e).sort((e,t)=>e.at<t.at?-1:1);t.length||await b(`<p class="e">${p(c(`لا توجد أنشطة محددة في هذا الفصل`,`No activities were set this semester`))}</p>`);for(let e of t){let t=_.filter(t=>t.actId===e.id&&ie(t.studentId)).sort((e,t)=>ie(e.studentId).name.localeCompare(ie(t.studentId).name,`ar`)),n=e.targets===`all`?i:(e.targets||[]).length;await b(`<div class="ap-a"><h3>${p(e.title)}${e.active===!1?` <span class="m">(${p(c(`موقوف`,`Stopped`))})</span>`:``}</h3>${e.desc?`<p>${p(e.desc)}</p>`:``}<p class="m">${p(c(`الفترة: `,`Period: `)+u(e.start)+` — `+u(e.due))}</p><div class="bg"><span>${p(c(`المستهدفون`,`Targeted`))}: ${n}</span><span>${p(c(`شاركوا`,`Took part`))}: ${t.length}</span><span class="ok">${p(c(`معتمدة`,`Approved`))}: ${t.filter(e=>g(e)===`approved`).length}</span></div></div>`),t.length||await b(`<p class="m">${p(c(`لم تصل مشاركات في هذا النشاط.`,`No submissions for this activity.`))}</p>`);for(let e of t){let t=ie(e.studentId),n=g(e),r=await Promise.all((e.photos||[]).map(ue));await b(`<div class="ap-s"><div class="w"><b>${p(t.name)}</b><span>${p(re(t.grade,t.section))}</span><span class="st st-${n}">${p(h[n])}</span><span>${p(u(e.at))}</span></div><div class="ph">${r.map(e=>e?`<img src="${e}" alt="">`:`<div></div>`).join(``)}</div></div>`)}}}document.fonts&&document.fonts.ready&&await document.fonts.ready;let a=new window.jspdf.jsPDF({orientation:`p`,unit:`pt`,format:`a4`}),l=a.internal.pageSize.getWidth(),ee=a.internal.pageSize.getHeight();for(let e=0;e<ce.length;e++){let t=await window.html2canvas(ce[e],{scale:2,backgroundColor:`#ffffff`,width:794,height:oe});e&&a.addPage(),a.addImage(t.toDataURL(`image/jpeg`,.9),`JPEG`,0,0,l,ee)}return a.output(`blob`)}finally{se.remove()}}var ne=`https://fmghricxauhjtsgicutv.supabase.co/functions/v1/daam?forceFunctionRegion=ap-northeast-1`,re=`daam.staffToken`,h={get(){try{return localStorage.getItem(re)}catch{return null}},set(e){try{e?localStorage.setItem(re,e):localStorage.removeItem(re)}catch{}}},g=e=>Object.assign(Error(e),{code:e}),ie=new Set([`sync`,`publicInfo`,`login`,`logout`,`fileBegin`,`fileChunk`,`fileGet`]),ae=null;async function _(e,t){if(e===`sync`&&ae&&Date.now()-ae.at<3e3){let e=ae.snap;return ae=null,e}let n=h.get(),r=!!n&&!ie.has(e),i;try{i=await fetch(ne,{method:`POST`,headers:{"content-type":`application/json`,...n?{"x-daam-staff":n}:{}},body:JSON.stringify({op:e,data:t??{},...r?{withSync:!0}:{}})})}catch{throw g(`network`)}let a;try{a=await i.json()}catch{throw g(`server`)}if(!a||!a.ok)throw g(a&&a.code||`server`);return ae=a.snap?{snap:a.snap,at:Date.now()}:null,e===`login`&&h.set(a.result.token),e===`logout`&&h.set(null),a.result}_.pollMs=2e4,_.pdfInPage=m,ee(_);