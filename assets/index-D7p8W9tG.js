var e={awaiting:1,revision:2,resub:3,received:4,review:5,ready:6};function t(e,t){let n=t&&t.status||`awaiting`;return n===`revision`&&e.versions.length>(t&&t.ver||1)&&(n=`resub`),n}function n(e,t,n){return[...e].filter(e=>!e.deleted&&(!t||e.year===t)&&(!n||+e.sem==+n))}function r(r,i,a,o,s,c){let l=null,u=null,d=(n,r)=>!n||e[t(r,c(r.id))]>e[t(n,c(n.id))];for(let e of n(s,a,o))e.subject===i&&(e.studentId==null?+r.section&&+e.grade==+r.grade&&+e.section==+r.section&&d(u,e)&&(u=e):String(e.studentId)===String(r.id)&&d(l,e)&&(l=e));return l||u}function i(e,n,i,a,o,s){let c=[...o],l={subs:a,required:a.length,uploaded:0,awaiting:0,received:0,review:0,revision:0,ready:0,remaining:0,pct:0,items:[]};for(let o of a){let a=r(e,o,n,i,c,s),u=a?t(a,s(a.id)):null;l.items.push({subject:o,exam:a,status:u}),a&&u&&(l.uploaded++,l[u===`resub`?`revision`:u]++)}return l.remaining=l.required-l.uploaded,l.pct=l.required?Math.round(l.ready/l.required*100):0,l}function a(e,t,n){return[...t].filter(t=>t.active!==!1&&(e.studentId==null?+t.grade==+e.grade&&!!+t.section&&+t.section==+e.section:String(e.studentId)===String(t.id))&&n(t.id,e.year,e.sem).includes(e.subject))}var o={"2026-2027":{s2:`2027-01-04`,s3:`2027-04-12`}};function s(e,t){let n=o[e];return n?t>=n.s3?3:t>=n.s2?2:1:0}function c(){return typeof window<`u`&&`Notification`in window}async function l(){if(typeof navigator>`u`||!(`serviceWorker`in navigator))return null;try{return await navigator.serviceWorker.register(`/sw.js`)}catch{return null}}async function u(){return c()?(await l(),Notification.requestPermission()):`unsupported`}async function d(e,t,n){if(typeof navigator<`u`&&`vibrate`in navigator&&navigator.vibrate?.([200,100,200]),!c()||Notification.permission!==`granted`)return;let r={body:t,icon:`/icon.svg`,badge:`/icon.svg`,lang:`ar`,dir:`rtl`,tag:`daam-${Date.now()}`,data:{url:n},vibrate:[200,100,200]},i=await l();i?await i.showNotification(e,r):new Notification(e,r)}var ee=!1;function te(e){if(ee)return;ee=!0;let o=(document.getElementById(`logoimg`)||{}).src||`/logo.png`,c=!1,l=!0,te=(e,t=document)=>t.querySelector(e),f={get(e,t){try{let n=localStorage.getItem(`daam.`+e);return n==null?t:JSON.parse(n)}catch{return t}},set(e,t){try{localStorage.setItem(`daam.`+e,JSON.stringify(t))}catch{}},del(e){try{localStorage.removeItem(`daam.`+e)}catch{}}},p=f.get(`lang`,`ar`),m=(e,t)=>p===`ar`?e:t,h=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),ne=()=>new Date().toISOString(),re=()=>p===`ar`?`ar-AE-u-nu-latn`:`en-GB`,g=e=>{if(!e)return`—`;let t=new Date(e.length===10?e+`T00:00:00`:e);return isNaN(t)?`—`:t.toLocaleDateString(re(),{day:`numeric`,month:`short`,year:`numeric`})},_=e=>{if(!e)return`—`;let t=new Date(e);return isNaN(t)?`—`:t.toLocaleString(re(),{day:`numeric`,month:`short`,year:`numeric`,hour:`numeric`,minute:`2-digit`})},ie=e=>e>1048576?(e/1048576).toFixed(1)+` MB`:Math.max(1,Math.round(e/1024))+` KB`,ae={ar:[`اللغة العربية`,`Arabic`],math:[`الرياضيات`,`Mathematics`],isl:[`التربية الإسلامية`,`Islamic Education`],soc:[`الدراسات الاجتماعية`,`Social Studies`],sci:[`العلوم`,`Science`],en:[`اللغة الإنجليزية`,`English`],bio:[`الأحياء`,`Biology`],chem:[`الكيمياء`,`Chemistry`],phys:[`الفيزياء`,`Physics`]},v=Object.keys(ae),y=[`الأول`,`الثاني`,`الثالث`,`الرابع`,`الخامس`,`السادس`,`السابع`,`الثامن`,`التاسع`,`العاشر`,`الحادي عشر`,`الثاني عشر`],oe=[`الأولى`,`الثانية`,`الثالثة`,`الرابعة`,`الخامسة`,`السادسة`,`السابعة`,`الثامنة`],se=[`2024-2025`,`2025-2026`,`2026-2027`,`2027-2028`,`2028-2029`],b=e=>ae[e]?m(ae[e][0],ae[e][1]):e||`—`,ce=e=>m(`الصف `+(y[e-1]||e),`Grade `+e),x=(e,t)=>ce(+e)+` / `+(+t?m(`شعبة `+t,`Section `+t):m(`الشعبة غير محددة`,`section not set`)),S=e=>m(`الفصل الدراسي `+y[e-1],[`First`,`Second`,`Third`][e-1]+` Semester`),le=e=>m(`الحصة `+oe[e-1],`Period `+e),ue={f1:[`الاختبار التكويني الأول`,`First Formative Assessment`],f2:[`الاختبار التكويني الثاني`,`Second Formative Assessment`],other:[`اختبار آخر`,`Other Exam`],final:[`اختبار نهاية الفصل`,`End-of-Semester Exam`]},C=e=>m(ue[e][0],ue[e][1]),de={awaiting:[`بانتظار الاستلام`,`Awaiting Receipt`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],review:[`قيد المراجعة`,`Under Review`,`violet`],revision:[`طلب التعديل`,`Revision Required`,`red`],resub:[`أُعيد الرفع بعد التعديل`,`Re-uploaded after revision`,`orange`],ready:[`جاهز للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs Submission`,`green`]},fe={new:[`جديدة`,`New`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],done:[`تم التنفيذ`,`Completed`,`green`]},w={exam:[`اختبار`,`Exam`,`blue`],behavioral:[`دعم سلوكي`,`Behavioural support`,`red`],academic:[`دعم أكاديمي`,`Academic support`,`green`],help:[`طلب مساعدة`,`Help request`,`amber`]},pe={new:[`جديد`,`New`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],in_progress:[`جاري التدخل`,`In progress`,`violet`],completed:[`مكتمل`,`Completed`,`green`]},T=(e,t)=>e[t]?m(e[t][0],e[t][1]):t,E=(e,t)=>`<span class="bd c-${e[t]?e[t][2]:`gray`}">${h(T(e,t))}</span>`,me=[[`راضٍ جدًا`,`Very satisfied`],[`راضٍ`,`Satisfied`],[`محايد`,`Neutral`],[`غير راضٍ`,`Dissatisfied`],[`غير راضٍ إطلاقًا`,`Very dissatisfied`]],he=[[`ما مدى رضاك عن الخدمات التعليمية المقدمة لابنك؟`,`How satisfied are you with the educational services provided to your child?`],[`ما مدى رضاك عن مستوى التواصل بينك وبين معلم التربية الخاصة؟`,`How satisfied are you with communication between you and the special education teacher?`],[`هل تلاحظ تحسنًا في مستوى ابنك الأكاديمي؟`,`Do you notice improvement in your child’s academic level?`],[`ما مدى مناسبة الأنشطة والمواد التعليمية لاحتياجات ابنك؟`,`How well do the activities and learning materials suit your child’s needs?`],[`هل تحصل على الدعم والإرشادات اللازمة لمتابعة ابنك في المنزل؟`,`Do you receive the support and guidance you need to follow up with your child at home?`],[`ما مدى رضاك عن سرعة الاستجابة لاستفساراتك وطلباتك؟`,`How satisfied are you with how quickly your questions and requests are answered?`],[`ما مدى رضاك بشكل عام عن خدمات قسم التربية الخاصة؟`,`Overall, how satisfied are you with the Special Education Department’s services?`]],ge={home:`M3 11l9-8 9 8M5 10v10h14V10`,cal:`M4 6h16v14H4zM4 10h16M8 3v4M16 3v4`,up:`M12 16V4M7 9l5-5 5 5M4 20h16`,list:`M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01`,book:`M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11`,bell:`M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 20a2 2 0 004 0`,inbox:`M4 13l3-8h10l3 8v6H4zM4 13h5l1 2h4l1-2h5`,check:`M4 12l5 5L20 6`,users:`M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 11a3 3 0 100-6M22 20a5 5 0 00-4-5`,chart:`M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3`,arch:`M3 5h18v4H3zM5 9v10h14V9M10 13h4`,heart:`M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z`,form:`M9 4h6v3H9zM7 5H5v15h14V5h-2M9 12l2 2 4-4`,gear:`M12 9a3 3 0 100 6 3 3 0 000-6zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4`,award:`M12 14a5 5 0 100-10 5 5 0 000 10zM9 13l-1 8 4-2 4 2-1-8`,dl:`M12 4v12M7 11l5 5 5-5M4 20h16`,eye:`M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z`,trash:`M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13`,edit:`M4 20h4L19 9l-4-4L4 16zM13 7l4 4`,plus:`M12 5v14M5 12h14`,menu:`M4 6h16M4 12h16M4 18h16`,x:`M6 6l12 12M18 6L6 18`,out:`M10 4H5v16h5M15 8l4 4-4 4M9 12h10`,snd:`M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 010 6`,mute:`M4 10v4h4l5 4V6L8 10zM16 9l5 6M21 9l-5 6`,clock:`M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2`,file:`M6 3h8l4 4v14H6zM14 3v4h4`,copy:`M8 8h11v12H8zM5 16V4h11`,print:`M7 8V4h10v4M5 8h14v8h-2M7 14h10v6H7zM7 16H5V8`,hand:`M12 21a8 8 0 100-16M12 5v7M9 9l3 3 3-3`},D=e=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ge[e]||ge.file}"/></svg>`,_e=Object.keys({templates:`adm/v1/templates`,students:`adm/v1/students`,teachers:`adm/v1/teachers`,reqs:`adm/v1/reqs`,xrev:`adm/v1/xrev`,sstat:`adm/v1/sstat`,rstat:`adm/v1/rstat`,mrev:`adm/v1/mrev`,acts:`adm/v1/acts`,surveys:`adm/v1/surveys`,arev:`adm/v1/arev`,sopen:`adm/v1/sopen`,settings:`adm/v1/settings`,schedules:`schedules`,exams:`exams`,memos:`memos`,requests:`requests`,psub:`psub`,pans:`pans`,notifs:`notifs`,alog:`adm/v1/alog`,mreq:`adm/v1/mreq`,xtaken:`xtaken`,prompt:`adm/v1/prompt`,partners:`partners`,usage:`adm/v1/usage`,chunks:`chunks`}).filter(e=>e!==`chunks`),O={};_e.forEach(e=>O[e]=new Map);let ve={},ye=null,be=null,xe=!0,Se=!1,Ce=!1,k=f.get(`session`,null),A={view:`home`,f:{},files:{},year:null,sem:null,tab:null,st:``,drop:!1,nav:!1},j=f.get(`prefs`,{sound:!0,voice:!0}),we=()=>(O.settings.get(`main`)||{}).year||`2026-2027`,Te=()=>+((O.settings.get(`main`)||{}).sem||1),M=()=>A.year||we(),N=()=>+(A.sem||Te()),P=()=>[...O.students.values()].filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||String(e.name).localeCompare(t.name,`ar`)),Ee=()=>[...O.teachers.values()].sort((e,t)=>String(e.name).localeCompare(t.name,`ar`)),De=e=>O.students.get(e),F=e=>(De(e)||{}).name||m(`طالب محذوف`,`Removed student`),Oe=e=>(e.studentId?F(e.studentId)+` — `:``)+x(e.grade,e.section),ke=()=>k&&k.role===`p`?P().filter(e=>e.parentCode&&e.parentCode===k.code):[];class Ae extends Error{}let je={forbidden:[`لا تملك صلاحية تنفيذ هذا الإجراء.`,`You do not have permission for this action.`],invalid:[`البيانات المدخلة غير مكتملة أو غير صحيحة.`,`The data entered is incomplete or not valid.`],bad_password:[`رمز الحماية غير صحيح.`,`The security code is not correct.`],bad_tcode:[`رمز دخول المعلمين غير صحيح. اطلبه من معلم التربية الخاصة.`,`The teacher sign-in code is not correct. Ask the special education teacher for it.`],too_many:[`محاولات دخول خاطئة كثيرة. انتظر 15 دقيقة ثم حاول مرة أخرى.`,`Too many wrong sign-in attempts. Wait 15 minutes and try again.`],bad_code:[`رمز الدخول غير صحيح. تواصل مع معلم التربية الخاصة.`,`The access code is not correct. Contact the special education teacher.`],name_required:[`اكتب اسمك ليظهر في سجل الإجراءات.`,`Type your name so it appears in the action log.`],title_required:[`اكتب عنوان الشراكة.`,`Type the partnership title.`],not_approved:[`لم يعتمد معلم التربية الخاصة هذه الشراكة بعد.`,`The special education teacher has not approved this partnership yet.`],photos_required3:[`مطلوب 3 صور لما نُفّذ مع الطالب.`,`3 photos of what was done with the student are required.`],already_done:[`هذه الشراكة نُفّذت بالفعل.`,`This partnership has already been carried out.`],exam_taken:[`رفع معلم آخر اختبار هذه المادة لهذا الطالب في هذا الفصل.`,`Another teacher already uploaded this subject’s exam for this student this semester.`],exam_dup:[`سبق أن رفعت اختبار هذه المادة لهذا الصف والشعبة في هذا الفصل. استخدم «إعادة رفع الاختبار» من سجل الاختبارات.`,`You already uploaded this subject’s exam for this class and semester. Use “Re-upload exam” in the exam log.`],exam_missing:[`هذا الاختبار غير موجود.`,`This exam no longer exists.`],not_revision:[`إعادة الرفع متاحة فقط بعد طلب التعديل.`,`Re-upload is only available after a revision request.`],comment_required:[`اكتب الملاحظات والتعديلات المطلوبة قبل الإرسال.`,`Write the required comments and changes before sending.`],file_type:[`نوع الملف غير مدعوم أو أن محتواه لا يطابق نوعه.`,`The file type is not supported, or its content does not match its type.`],file_large:[`حجم الملف أكبر من الحد المسموح (20 ميجابايت).`,`The file is larger than the 20 MB limit.`],file_empty:[`الملف فارغ.`,`The file is empty.`],file_missing:[`الملف غير متاح حاليًا.`,`The file is not available right now.`],file_incomplete:[`لم يكتمل رفع الملف. حاول مرة أخرى.`,`The upload did not finish. Try again.`],teacher_dup:[`هذا الاسم موجود في القائمة.`,`This name is already in the list.`],student_missing:[`الطالب غير موجود.`,`The student was not found.`],survey_done:[`سبق إرسال الاستبيان لهذا الفصل.`,`The survey was already sent for this semester.`],survey_closed:[`استبيان هذا الفصل غير متاح حاليًا.`,`This semester’s survey is not open.`],survey_incomplete:[`أجب عن جميع الأسئلة قبل الإرسال.`,`Answer every question before sending.`],already_approved:[`سبق اعتماد هذه المشاركة.`,`This submission was already approved.`],sped_not_configured:[`لم تُضبط كلمة مرور معلم التربية الخاصة على الخادم بعد (SPED_PASSWORD).`,`The special education password has not been set on the server yet (SPED_PASSWORD).`],photos_required:[`مطلوب صورتان لإرسال النشاط.`,`2 photos are required to send the activity.`],pdf_unavailable:[`تعذّر إنشاء ملف PDF على الخادم: لا يتوفر متصفح للطباعة.`,`The PDF could not be created on the server: no browser is available for printing.`],sped_pw_setup:[`اختر كلمة مرور من 6 أحرف على الأقل.`,`Choose a password of at least 6 characters.`],sped_pw_missing:[`لم تُحدَّد كلمة مرور معلمي التربية الخاصة بعد.`,`The special education password has not been set yet.`],quota_exceeded:[`امتلأت مساحة التخزين. احذف بعض البيانات أو الملفات القديمة.`,`Storage is full. Remove some old data or files.`],confirm_word:[`اكتب كلمة «حذف» أو DELETE للتأكيد.`,`Type DELETE (or «حذف») to confirm.`],read_only:[`صلاحيتك على هذه الصفحة للقراءة فقط. اطلب من مالك المنصة صلاحية «مساهم».`,`You have read-only access to this page. Ask the platform owner for Contributor access.`],unauthorized:[`انتهت الجلسة. سجّل الدخول من جديد.`,`Your session ended. Please sign in again.`]};function Me(){k=null,f.del(`session`),ct=null,Pe=``,_e.forEach(e=>O[e]=new Map),Wt.length=0,X(),Jt(`home`),Le()}function I(e){let t=e&&e.code,n=e instanceof Ae?e.message:t&&je[t]?m(je[t][0],je[t][1]):m(`تعذّر الحفظ. تحقق من الاتصال وحاول مرة أخرى.`,`Could not save. Check your connection and try again.`);Ut(h(n),`err`),!(e instanceof Ae)&&!(t&&je[t])&&console.error(e),t===`unauthorized`&&k&&Me()}let Ne=(t,n)=>e(t,n),Pe=``;function Fe(e,t){let n=JSON.stringify(e.cols);if(n===Pe)return!1;Pe=n;for(let t of _e){let n=new Map;(e.cols[t]||[]).forEach(e=>n.set(e.id,e)),O[t]=n,ve[t]=!0}return k&&k.role===`p`&&!k.name&&ke()[0]&&(k.name=m(`ولي أمر `,`Parent of `)+ke()[0].name,f.set(`session`,k)),lt(t),!0}async function Ie(e){if(k)try{let t=await Ne(`sync`);Ce=!1,Fe(t,e)&&qt()}catch(e){e&&e.code===`unauthorized`?Me():ve.students||(Ce=!0,$())}}async function L(e,t){let n=await Ne(e,t);return await Ie(),n}async function Le(){try{let e=await Ne(`publicInfo`);if(k)return;let t=new Map;e.teachers.forEach(e=>t.set(e.id,e)),O.teachers=t,ve.teachers=!0,O.settings=new Map([[`main`,{id:`main`,...e.settings}]]),$()}catch{}}function Re(){setInterval(()=>{k&&document.visibilityState!==`hidden`&&Ie()},e.pollMs||5e3),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&Ie()}),window.addEventListener(`focus`,()=>Ie())}let ze={pdf:`application/pdf`,png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,webp:`image/webp`,docx:`application/vnd.openxmlformats-officedocument.wordprocessingml.document`,pptx:`application/vnd.openxmlformats-officedocument.presentationml.presentation`,xlsx:`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`},Be=e=>[`png`,`jpg`,`jpeg`,`webp`].includes(e.ext),Ve=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(`,`)[1]),r.onerror=n,r.readAsDataURL(e)});async function He(t,n,r){let i=(t.name.split(`.`).pop()||``).toLowerCase();if(!n.includes(i))throw new Ae(m(`نوع الملف غير مدعوم. الأنواع المسموحة: `,`File type not supported. Allowed types: `)+n.join(`، `).toUpperCase());if(!t.size)throw new Ae(m(`الملف فارغ.`,`The file is empty.`));if(t.size>20971520)throw new Ae(m(`حجم الملف أكبر من الحد المسموح (20 ميجابايت).`,`The file is larger than the 20 MB limit.`));if(e.storeFile)return e.storeFile(t,r);let a=await Ne(`fileBegin`,{name:t.name,size:t.size,kind:r});for(let e=0;e<a.parts;e++)await Ne(`fileChunk`,{id:a.id,i:e,b64:await Ve(t.slice(e*a.chunk,(e+1)*a.chunk))});return a.id}async function Ue(t){if(e.getBlob)return e.getBlob(t);let n=[];for(let e=0;e<t.n;e++){let r=await Ne(`fileGet`,{id:t.ref,i:e}),i=atob(r.b64),a=new Uint8Array(i.length);for(let e=0;e<i.length;e++)a[e]=i.charCodeAt(e);n.push(a)}return new Blob(n,{type:ze[t.ext]||`application/octet-stream`})}async function We(e,t){if(ye)try{await ye.save({filename:e,data:t})}catch(e){(!e||e.code!==`declined`)&&Ut(m(`تعذّر تنزيل الملف في هذا العرض.`,`The file could not be downloaded in this view.`),`err`)}else try{let n=document.createElement(`a`);n.href=URL.createObjectURL(t instanceof Blob?t:new Blob([t])),n.download=e,document.body.appendChild(n),n.click(),n.remove()}catch{Ut(m(`تعذّر تنزيل الملف.`,`The file could not be downloaded.`),`err`)}}async function Ge(e){Ut(m(`جارٍ تجهيز الملف…`,`Preparing the file…`));try{await We(e.name,await Ue(e))}catch{Ut(m(`الملف غير متاح حاليًا.`,`The file is not available right now.`),`err`)}}async function Ke(e,t){let n=e=>{let n=document.getElementById(t);return n&&(n.innerHTML=e),n};n(`<p class="mut">${m(`جارٍ تحميل الملف…`,`Loading the file…`)}</p>`);try{if(Be(e)&&e.kind===`asset`){n(`<img alt="" src="/_blob/${h(e.ref)}">`);return}let r=await Ue(e);if(Be(e)){let t=n(`<img alt="">`);t&&(t.firstChild.src=`data:`+ze[e.ext]+`;base64,`+await Ve(r));return}if(e.ext===`pdf`&&window.pdfjsLib){try{window.pdfjsLib.GlobalWorkerOptions.workerSrc=`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`}catch{}let e=await window.pdfjsLib.getDocument({data:await r.arrayBuffer()}).promise,i=n(``);if(!i)return;let a=Math.min(e.numPages,40);for(let n=1;n<=a;n++){let r=await e.getPage(n),a=r.getViewport({scale:1.5}),o=document.createElement(`canvas`);if(o.width=a.width,o.height=a.height,!document.getElementById(t))return;i.appendChild(o),await r.render({canvasContext:o.getContext(`2d`),viewport:a}).promise}e.numPages>a&&i.insertAdjacentHTML(`beforeend`,`<p class="mut">${m(`عُرضت أول 40 صفحة. نزّل الملف لعرضه كاملًا.`,`First 40 pages shown. Download the file to see all of it.`)}</p>`);return}if(e.ext===`docx`&&window.mammoth){let e=await window.mammoth.extractRawText({arrayBuffer:await r.arrayBuffer()}),t=n(`<p class="mut sm">${m(`معاينة نصية لملف Word. نزّل الملف لمشاهدة التنسيق والصور.`,`Text preview of the Word file. Download it to see layout and images.`)}</p><pre></pre>`);t&&(t.querySelector(`pre`).textContent=e.value||``);return}n(`<p class="mut">${m(`المعاينة غير متاحة لهذا الملف هنا. استخدم زر التنزيل.`,`Preview is not available for this file here. Use the download button.`)}</p>`)}catch{n(`<p class="mut">${m(`تعذّر عرض الملف. جرّب تنزيله.`,`The file could not be displayed. Try downloading it.`)}</p>`)}}function qe(e){return new Promise(t=>{let n=new Image,r=URL.createObjectURL(e);n.onload=()=>{let i=Math.min(1,1400/Math.max(n.width,n.height)),a=document.createElement(`canvas`);a.width=Math.round(n.width*i),a.height=Math.round(n.height*i),a.getContext(`2d`).drawImage(n,0,0,a.width,a.height),URL.revokeObjectURL(r),a.toBlob(n=>t(n?new File([n],e.name.replace(/\.\w+$/,``)+`.jpg`,{type:`image/jpeg`}):e),`image/jpeg`,.82)},n.onerror=()=>{URL.revokeObjectURL(r),t(e)},n.src=r})}let Je=null;function Ye(){try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Je||=new e,Je.state===`suspended`&&Je.resume()}catch{}}function Xe(e){if(!j.sound)return;Ye();let t=Je;if(t)for(let n=0;n<e;n++)[880,1318.5].forEach((e,r)=>{let i=t.currentTime+n*.7+r*.18,a=t.createOscillator(),o=t.createGain();a.type=`sine`,a.frequency.value=e,o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.35,i+.02),o.gain.exponentialRampToValueAtTime(1e-4,i+.45),a.connect(o).connect(t.destination),a.start(i),a.stop(i+.5)})}function Ze(e){j.voice&&e&&(be?be.speak(e,{language:p}).catch(()=>Qe(e)):Qe(e))}function Qe(e){try{if(!(`speechSynthesis`in window))return;let t=new SpeechSynthesisUtterance(e);t.lang=p===`ar`?`ar-SA`:`en-GB`,t.rate=.95,window.speechSynthesis.cancel(),window.speechSynthesis.speak(t)}catch{}}let $e={radio:[`إذاعة مدرسية`,`School radio`,`blue`],project:[`مشروع`,`Project`,`violet`],support:[`حصة دعم`,`Support lesson`,`green`],competition:[`مسابقة (داخلية أو خارجية)`,`Competition (internal or external)`,`amber`],trip:[`رحلة`,`Trip`,`orange`],exhibition:[`معرض`,`Exhibition`,`blue`],event:[`فعالية`,`Event`,`green`],other:[`أخرى`,`Other`,`gray`]},et={new:[`بانتظار موافقة التربية الخاصة`,`Awaiting special education approval`,`amber`],approved:[`معتمدة — بانتظار التنفيذ`,`Approved — to be carried out`,`blue`],declined:[`معتذر عنها`,`Declined`,`red`],done:[`منفذة`,`Carried out`,`green`]},tt={radio:`snd`,project:`form`,support:`hand`,competition:`award`,trip:`out`,exhibition:`eye`,event:`heart`,other:`plus`},nt=(e,t)=>e===`other`?t||T($e,`other`):T($e,e)+(t?` — `+t:``);function rt(e){let t=e.p||{},n=t.subject?b(t.subject):``,r=t.sem?S(t.sem):``,i=t.grade?x(t.grade,t.section):``,a=t.teacher||e.by||``,o=t.student?F(t.student):``,s=t.pt?nt(t.pt,t.title):``;switch(e.type){case`part_new`:return[m(`طلب شراكة جديد`,`New partnership request`),m(`${a} يطلب مشاركة ${o} في: ${s} — ${g(t.date)}`,`${a} asks for ${o} to take part in: ${s} — ${g(t.date)}`)];case`part_cancel`:return[m(`سحب طلب شراكة`,`Partnership request withdrawn`),m(`سحب ${a} طلب مشاركة ${o} في: ${s}`,`${a} withdrew the request for ${o}: ${s}`)];case`part_status`:return[m(`تحديث على طلب الشراكة`,`Update on your partnership request`),m(`${s} — ${o}: ${T(et,t.status)}${t.comment?` — `+t.comment:``}`,`${s} — ${o}: ${T(et,t.status)}${t.comment?` — `+t.comment:``}`)];case`part_done`:return k&&k.role===`p`?[m(`مشاركة جديدة لابنك`,`Your child took part`),m(`شارك ${o} في: ${s} — ${g(t.date)}. اطّلع على الصور في «مشاركات ابني».`,`${o} took part in: ${s} — ${g(t.date)}. See the photos under “My child’s participation”.`)]:[m(`تنفيذ شراكة`,`Partnership carried out`),m(`نفّذ ${a} مشاركة ${o} في: ${s} ورفع الصور`,`${a} carried out ${o}’s participation in: ${s} and uploaded the photos`)];case`sched_new`:return[m(`جدولة اختبار جديدة`,`New exam schedule`),m(`${a} جدول ${C(t.xt)} في ${n} — ${i} بتاريخ ${g(t.date)}`,`${a} scheduled ${C(t.xt)} in ${n} — ${i} on ${g(t.date)}`)];case`sched_edit`:return[m(`تعديل على جدولة اختبار`,`Exam schedule edited`),m(`عدّل ${a} جدولة ${C(t.xt)} في ${n} — ${i}، التاريخ ${g(t.date)}`,`${a} edited the schedule for ${C(t.xt)} in ${n} — ${i}, date ${g(t.date)}`)];case`sched_del`:return[m(`حذف جدولة اختبار`,`Exam schedule deleted`),m(`حذف ${a} جدولة ${C(t.xt)} في ${n} — ${i} بتاريخ ${g(t.date)}`,`${a} deleted the schedule for ${C(t.xt)} in ${n} — ${i} on ${g(t.date)}`)];case`sched_status`:return[m(`تحديث على جدولتك`,`Update on your schedule`),m(`${C(t.xt)} في ${n} — ${i}: ${T(fe,t.status)}`,`${C(t.xt)} in ${n} — ${i}: ${T(fe,t.status)}`)];case`exam_new`:return[m(`اختبار نهاية فصل جديد`,`New end-of-semester exam`),m(`رفع ${a} اختبار ${n} — ${r} — ${i}`,`${a} uploaded the ${n} exam — ${r} — ${i}`)];case`exam_reup`:return[m(`نسخة معدلة من اختبار`,`Revised exam uploaded`),m(`أعاد ${a} رفع اختبار ${n} — ${r} — ${i} بعد التعديل`,`${a} re-uploaded the ${n} exam — ${r} — ${i} after revision`)];case`exam_status`:return[m(`تحديث على اختبارك`,`Update on your exam`),m(`اختبار ${n} — ${r} — ${i}: ${T(de,t.status)}`,`${n} exam — ${r} — ${i}: ${T(de,t.status)}`)+(t.comment?m(` — الملاحظات: `,` — Comments: `)+t.comment:``)];case`exam_deleted`:return[m(`حُذف اختبارك`,`Your exam was removed`),m(`حذف معلم التربية الخاصة اختبار ${n} — ${r} — ${i}`,`The special education teacher removed the ${n} exam — ${r} — ${i}`)];case`memo_new`:return[m(`مذكرة مراجعة جديدة`,`New review notes`),m(`رفع ${a} مذكرة ${n} للطالب ${o}${r?` — `+r:``}`,`${a} uploaded ${n} notes for ${o}${r?` — `+r:``}`)];case`memo_ok`:return[m(`مذكرة مراجعة جديدة لابنك`,`New review notes for your child`),m(`أتيحت مذكرة ${n} للطالب ${o}${r?` — `+r:``}`,`${n} notes are now available for ${o}${r?` — `+r:``}`)];case`req_new`:return[m(`طلب دعم فوري`,`Instant support request`),m(`${T(w,t.rt)} للطالب ${o} من ${a}`,`${T(w,t.rt)} for ${o} from ${a}`)+(t.note?` — `+t.note:``)];case`req_status`:return[m(`تحديث على طلب الدعم`,`Update on your support request`),m(`${T(w,t.rt)} — ${o}: ${T(pe,t.status)}`,`${T(w,t.rt)} — ${o}: ${T(pe,t.status)}`)];case`act_new`:return[m(`نشاط أسري جديد`,`New family activity`),m(`أُضيف نشاط «${t.title}» — آخر موعد ${g(t.due)}`,`Activity “${t.title}” was added — due ${g(t.due)}`)];case`survey_open`:return[m(`استبيان الرضا متاح`,`Satisfaction survey is open`),m(`استبيان ${r} متاح الآن للإجابة`,`The ${r} survey is now open`)];case`remind`:return[m(`تذكير`,`Reminder`),m(`لديك أنشطة أو استبيان لم تُستكمل بعد. نشكر تعاونكم.`,`You have activities or a survey still to complete. Thank you for your cooperation.`)];case`act_sub`:return[m(`مشاركة نشاط جديدة`,`New activity submission`),m(`أرسل ولي أمر الطالب ${o} صور نشاط «${t.title}»`,`The parent of ${o} sent photos for “${t.title}”`)];case`survey_done`:return[m(`استبيان مكتمل`,`Survey completed`),m(`أكمل ولي أمر الطالب ${o} استبيان ${r}`,`The parent of ${o} completed the ${r} survey`)];case`act_rev`:return[t.status===`approved`?m(`تم اعتماد مشاركتك`,`Your submission was approved`):m(`مطلوب استكمال النشاط`,`Activity needs completing`),m(`نشاط «${t.title}»`,`Activity “${t.title}”`)+(t.note?` — `+t.note:``)]}return[e.type,``]}let it=e=>!!k&&(k.role===`s`&&e.to===`sped`||k.role===`t`&&e.to===`t:`+k.name||k.role===`p`&&ke().some(t=>e.to===`p:`+t.id)),at=()=>[...O.notifs.values()].filter(it).sort((e,t)=>e.at<t.at?1:-1),ot=()=>`read.`+(k?k.role+`.`+(k.name||k.code):``),st=()=>{let e=f.get(ot(),``);return at().filter(t=>t.at>e).length},ct=null;function lt(e){let t=at();if(e||!ct){ct=new Set(t.map(e=>e.id));return}let n=t.filter(e=>!ct.has(e.id));if(n.forEach(e=>ct.add(e.id)),!n.length)return;Xe(n.some(e=>[`exam_new`,`exam_reup`,`req_new`,`memo_new`].includes(e.type))?2:1),n.slice(0,3).forEach(e=>{let[t,n]=rt(e);Ut(`<b>${h(t)}</b><br>${h(n)}`,``,()=>ut(e.id),9e3)});let[r,i]=rt(n[0]);Ze(r+`. `+i);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch{}Promise.resolve().then(()=>d(r,i,`/`)).catch(()=>{})}function ut(e){let t=O.notifs.get(e);A.drop=!1,t&&t.link?(Jt(t.link.view,t.link.view===`memos`&&t.p&&t.p.sem?{sem:+t.p.sem,semView:`memos`}:null),t.link.open&&z[t.link.open]&&z[t.link.open]({id:t.link.id})):$()}let dt=e=>O.xrev.get(e);function R(e){return t(e,dt(e.id))}let ft=e=>e.versions[e.versions.length-1];function pt(e,t){return n(O.exams.values(),e,t)}let mt=(e,t,n)=>O.reqs.get(`${t}_${n}_${e}`),ht=(e,t,n)=>(mt(e,t,n)||{}).subjects||[];function gt(e,t,n,i){return r(e,t,n,i,O.exams.values(),dt)}function _t(e,t,n){return i(e,t,n,ht(e.id,t,n),O.exams.values(),dt)}let vt=e=>a(e,P(),ht),yt=(e,t,n,r)=>((mt(e.id,n,r)||{}).teachers||{})[t]||``,bt=e=>(O.sstat.get(e.id)||{}).status||`new`,xt=e=>(O.rstat.get(e.id)||{}).status||`new`,St=(e,t,n)=>[...O.acts.values()].filter(r=>r.active!==!1&&r.year===t&&+r.sem==+n&&(r.targets===`all`||(r.targets||[]).includes(e))).sort((e,t)=>e.at<t.at?-1:1);function Ct(e,t){let n=e.id+`_`+t,r=O.psub.get(n),i=O.arev.get(n);return r?i&&i.at>r.at?i.status:`sent`:`none`}let wt={none:[`لم يُرسل`,`Not sent`,`gray`],sent:[`تم الإرسال — بانتظار المراجعة`,`Sent — awaiting review`,`blue`],approved:[`معتمد`,`Approved`,`green`],more:[`مطلوب استكمال`,`Needs completing`,`red`]};function Tt(e,t,n){let r=St(e,t,n),i=r.filter(t=>Ct(t,e)===`approved`).length;return{total:r.length,ok:i,sent:r.filter(t=>Ct(t,e)!==`none`).length,pct:r.length?Math.round(i/r.length*100):0}}let Et=(e,t)=>O.surveys.get(`${e}_${t}`),Dt=(e,t)=>!e.targets||e.targets===`all`||e.targets.includes(String(t));function Ot(e,t,n){let r=Et(t,n);if(!r||!Dt(r,e))return`na`;let i=r.id+`_`+e,a=O.pans.get(i),o=O.sopen.get(i);return a&&!(o&&o.at>a.at)?`done`:!r.open||r.openDate&&r.openDate>ne().slice(0,10)?`closed`:`open`}let z={},B={t:{},s:{},p:{}},V=(e,t)=>A.f[e]==null?t??``:A.f[e],kt=(e,t,n)=>`<option value="${h(e)}"${String(n)===String(e)?` selected`:``}>${h(t)}</option>`;function At(e,t,n){n||={};let r=n.val==null?V(e):n.val;return`<select data-f="${e}"${n.re?` data-re="1"`:``}>${n.ph===!1?``:`<option value="">${h(n.ph||m(`اختر…`,`Choose…`))}</option>`}${t.map(([e,t])=>kt(e,t,r)).join(``)}</select>`}let H=(e,t,n)=>`<label class="f ${n||``}"><span>${h(e)}</span>${t}</label>`,jt=(e,t,n)=>`<input type="${t||`text`}" data-f="${e}" value="${h(V(e))}" placeholder="${h(n||``)}">`,Mt=(e,t)=>`<textarea data-f="${e}" placeholder="${h(t||``)}">${h(V(e))}</textarea>`,U={subj:()=>v.map(e=>[e,b(e)]),grade:()=>y.map((e,t)=>[t+1,ce(t+1)]),sec:()=>[1,2,3,4].map(e=>[e,m(`شعبة `+e,`Section `+e)]),per:()=>oe.map((e,t)=>[t+1,le(t+1)]),sem:()=>[1,2,3].map(e=>[e,S(e)]),year:()=>se.map(e=>[e,e]),xt:()=>[`f1`,`f2`,`other`].map(e=>[e,C(e)]),teach:()=>Ee().map(e=>[e.name,e.name+(e.subject?` — `+e.subject:``)]),stu:()=>P().map(e=>[e.id,e.name])},W=(e,t,n)=>t.length?`<div class="tw"><table><thead><tr>${e.map(e=>`<th>${h(e)}</th>`).join(``)}</tr></thead><tbody>${t.map(e=>`<tr>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}</tbody></table></div>`:`<div class="empty">${h(n||m(`لا توجد بيانات بعد.`,`Nothing here yet.`))}</div>`,G=(e,t,n)=>(n||={},`<button class="btn ${n.cls||``}" data-act="${e}"${Object.entries(n.d||{}).map(([e,t])=>` data-${e}="${h(t)}"`).join(``)}${n.dis?` disabled`:``}>${n.ic?D(n.ic):``}${h(t)}</button>`),Nt=(e,t,n)=>`<div class="filebox"><label class="btn">${D(`up`)}${m(`اختيار ملف`,`Choose file`)}<input type="file" data-file="${e}" accept="${t}" hidden></label><span class="sm ${A.files[e]?`b`:`mut`}">${A.files[e]?h(A.files[e].name)+` (`+ie(A.files[e].size)+`)`:h(n)}</span></div>`,Pt=e=>`<div class="row"><label class="row sm"><span class="mut">${m(`العام الدراسي`,`Academic year`)}</span><select data-v="year" style="width:auto">${se.map(e=>kt(e,e,M())).join(``)}</select></label>${e?`<label class="row sm"><span class="mut">${m(`الفصل`,`Semester`)}</span><select data-v="sem" style="width:auto">${[1,2,3].map(e=>kt(e,S(e),N())).join(``)}</select></label>`:``}</div>`,Ft=[`blue`,`green`,`amber`],It=()=>A.semView===A.view,Lt=(e,t)=>`${K(e[0],e[1],m(`اختر الفصل الدراسي أولاً.`,`Choose the semester first.`))}${Pt()}
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:6px">${[1,2,3].map(e=>{let n=Ft[e-1],r=e===Te()&&M()===we();return`<button data-act="semPick" data-val="${e}" style="cursor:pointer;text-align:center;border:0;border-radius:16px;padding:26px 14px;background:var(--${n}-b);color:var(--${n});border-top:6px solid var(--${n});font:inherit;display:flex;flex-direction:column;align-items:center;gap:8px;min-height:150px;justify-content:center"><span style="font-size:2.4rem;font-weight:800;line-height:1">${e}</span><span style="font-size:1.25rem;font-weight:700">${h(S(e))}</span>${r?`<span class="bd c-${n}" style="border:1px solid currentColor">${m(`الفصل الحالي`,`Current semester`)}</span>`:``}<span class="sm" style="color:var(--ink);opacity:.75">${t}</span></button>`}).join(``)}</div>`,Rt=()=>{let e=N(),t=Ft[e-1];return`<div class="row sp" style="background:var(--${t}-b);color:var(--${t});border-inline-start:6px solid var(--${t});border-radius:12px;padding:10px 14px;margin-bottom:10px"><span style="font-size:1.15rem;font-weight:800">${h(S(e))} — ${h(M())}</span>${G(`semBack`,m(`تغيير الفصل الدراسي`,`Change semester`),{cls:`s`})}</div>`};z.semPick=e=>{A.sem=+e.val,A.semView=A.view,$(),window.scrollTo(0,0)},z.semBack=()=>{A.semView=null,$(),window.scrollTo(0,0)};let zt=()=>`<div class="tabs">${[1,2,3].map(e=>`<button class="tab ${N()===e?`on`:``}" data-act="setv" data-k="sem" data-val="${e}">${m(`الفصل الدراسي ${y[e-1]} | ${[`First`,`Second`,`Third`][e-1]} Semester`,`${[`First`,`Second`,`Third`][e-1]} Semester | الفصل الدراسي ${y[e-1]}`)}</button>`).join(``)}</div>`,Bt=e=>`<div class="pipe">${e.map(([e,t,n,r])=>`<button class="pp ${r&&r.on?`on`:``}" style="--k:var(--${n||`line`})" data-act="${r&&r.act||`go`}"${Object.entries(r||{}).filter(([e])=>e!==`on`&&e!==`act`).map(([e,t])=>` data-${e}="${h(t)}"`).join(``)}><b>${e}</b><span>${h(t)}</span></button>`).join(``)}</div>`,Vt=e=>String(e).split(` | `)[0],K=(e,t,n)=>`<div><h1>${h(Vt(m(e,t)))}</h1>${n?`<p class="mut">${h(n)}</p>`:``}</div>`,Ht=(e,t)=>`<span class="row sm" style="gap:6px">${D(`file`)}<span class="b">${h(e.name)}</span><span class="mut">${ie(e.size)}</span>${t||``}</span>`;function Ut(e,t,n,r){let i=document.createElement(`div`);i.className=`toast `+(t||``),i.setAttribute(`role`,`status`),i.innerHTML=e,i.onclick=()=>{i.remove(),n&&n()},te(`#toasts`).appendChild(i),setTimeout(()=>i.remove(),r||(t===`err`?7e3:4500))}let q=(e,t)=>Ut(h(m(e,t)),`ok`),J=(e,t)=>Ut(h(m(e,t)),`err`),Wt=[];function Y(e,t){Wt.push({fn:e,wide:t}),X()}function Gt(){Wt.pop(),X()}function X(){let e=Wt[Wt.length-1],t=te(`#modal`);t.innerHTML=e?`<div class="ov" data-ov="1"><div class="md ${e.wide?`wide`:``}" role="dialog" aria-modal="true">${e.fn()}</div></div>`:``,e&&e.after&&e.after()}let Z=e=>`<div class="row sp"><h2>${h(e)}</h2><button class="btn g s" data-act="close" aria-label="${m(`إغلاق`,`Close`)}">${D(`x`)}</button></div>`;function Q(e,t,n){A.askYes=t,Y(()=>`${Z(m(`تأكيد`,`Confirm`))}<p>${h(e)}</p><div class="row" style="justify-content:flex-end">${G(`close`,m(`إلغاء`,`Cancel`))}${G(`askyes`,n||m(`تأكيد`,`Confirm`),{cls:`p`})}</div>`)}z.close=Gt,z.askyes=async()=>{let e=A.askYes;if(Gt(),e){try{await e()}catch(e){I(e)}$()}};let Kt=!1;function qt(){let e=document.activeElement;e&&te(`#app`).contains(e)&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)&&e.type!==`checkbox`&&e.type!==`file`?Kt=!0:$()}function Jt(e,t){A.view=e,A.f={},A.files={},A.tab=null,A.st=``,A.edit=null,A.nav=!1,A.drop=!1,A.semView=null,Object.assign(A,t||{}),$(),window.scrollTo(0,0)}function $(){Kt=!1,document.documentElement.lang=p,document.documentElement.dir=p===`ar`?`rtl`:`ltr`,document.title=m(`دعم — قسم التربية الخاصة`,`Daam — Special Education Department`),te(`#app`).innerHTML=k?$t():an(),Yt()}function Yt(){document.querySelectorAll(`img[data-lazy]`).forEach(async e=>{let t=A.fileReg&&A.fileReg[e.dataset.lazy];if(e.removeAttribute(`data-lazy`),t)try{e.src=`data:`+ze[t.ext]+`;base64,`+await Ve(await Ue(t))}catch{}})}let Xt=()=>`<div class="lang" role="group" aria-label="Language"><button class="${p===`ar`?`on`:``}" data-act="lang" data-l="ar">AR</button><button class="${p===`en`?`on`:``}" data-act="lang" data-l="en">EN</button></div>`;z.lang=e=>{p=e.l,f.set(`lang`,p),$(),X()};let Zt={t:[[`home`,`home`,`لوحة التحكم`,`Dashboard`],[`sched`,`cal`,`جدولة الاختبارات التكوينية`,`Formative Exam Scheduling`],[`upload`,`up`,`رفع اختبارات نهاية الفصول`,`Final Exam Upload`],[`log`,`list`,`سجل الاختبارات`,`Exam Log`],[`memos`,`book`,`رفع المذكرات`,`Upload Notes`],[`support`,`hand`,`طلبات الدعم الفوري`,`Instant Support Requests`]],s:[[`home`,`home`,`لوحة التحكم`,`Dashboard`],[`support`,`hand`,`طلبات الدعم الفوري`,`Instant Support Requests`],[`incoming`,`inbox`,`جدولة الاختبارات الواردة`,`Incoming Exam Schedules`],[`reqs`,`check`,`تحديد الاختبارات المطلوبة للطلاب`,`Student Exam Requirements`],[`review`,`eye`,`مراجعة اختبارات نهاية الفصول`,`Final Exam Review`],[`memos`,`book`,`مذكرات الطلاب`,`Student Notes`],[`reports`,`chart`,`تقارير متابعة الاختبارات`,`Exam Tracking Reports`],[`archive`,`arch`,`الأرشيف الإلكتروني`,`Electronic Archive`],[`acts`,`heart`,`أنشطة أولياء الأمور`,`Parent Activities`],[`surveys`,`form`,`استبيانات رضا أولياء الأمور`,`Parent Satisfaction Surveys`],[`students`,`users`,`الطلاب وأولياء الأمور`,`Students & Parents`],[`teachers`,`users`,`المعلمون`,`Teachers`],[`settings`,`gear`,`الإعدادات`,`Settings`]],p:[[`home`,`home`,`الرئيسية`,`Home`],[`acts`,`heart`,`أنشطة أسرتي`,`My Family Activities`],[`survey`,`form`,`استبيان رضا ولي الأمر`,`Parent Satisfaction Survey`],[`memos`,`book`,`مذكرات المراجعة`,`Review Notes`],[`cert`,`award`,`شهادة الشكر والتقدير`,`Certificate of Appreciation`]]};function Qt(e){return k.role===`s`?e===`support`?[...O.requests.values()].filter(e=>xt(e)===`new`).length:e===`partner`?[...O.partners.values()].filter(e=>e.status===`new`).length:e===`incoming`?[...O.schedules.values()].filter(e=>bt(e)===`new`).length:e===`review`?pt().filter(e=>[`awaiting`,`resub`].includes(R(e))).length:e===`acts`?[...O.psub.values()].filter(e=>{let t=O.acts.get(e.actId);return t&&Ct(t,e.studentId)===`sent`}).length:0:0}function $t(){let e=k.role,t=B[e][A.view]||B[e].home,n=st(),r=e===`t`?m(`معلم التعليم العام`,`General education teacher`):e===`s`?m(`معلم التربية الخاصة`,`Special education teacher`):m(`ولي الأمر`,`Parent`),i;if(!ve.students||!ve.settings)i=`<div class="empty">${Ce?m(`تعذّر الوصول إلى البيانات حتى الآن. سيُعاد المحاولة تلقائيًا.`,`The data cannot be reached yet. Retrying automatically.`):m(`جارٍ تحميل البيانات…`,`Loading data…`)}</div>`;else try{i=t()}catch(e){console.error(e),i=`<div class="empty">${m(`حدث خطأ في عرض هذه الصفحة.`,`This page could not be displayed.`)}</div>`}return`<div class="shell">
  <aside class="side ${A.nav?`open`:``}"><div class="brandx"><div class="bx-mark" aria-hidden="true">دعم</div><div><div class="bx-t">${m(`مجمع زايد التعليمي`,`Zayed Education Complex`)}</div><div class="bx-t2">${m(`سهيلة`,`Suhaila`)}</div><div class="bx-s">${m(`قسم التربية الخاصة`,`Special Education Department`)}</div></div></div>
  <div class="dept">${m(`منصة دعم`,`Daam Platform`)}<small>${h(r)}</small></div>
  ${Zt[e].map(([e,t,n,r])=>{let i=Qt(e);return`<button class="nv ${A.view===e?`on`:``}" data-act="go" data-view="${e}">${D(t)}<span>${h(m(n,r))}</span>${i?`<em>${i}</em>`:``}</button>`}).join(``)}
  <div style="margin-top:auto;padding-top:14px">${G(`logout`,m(`تسجيل الخروج`,`Sign out`),{cls:`g`,ic:`out`})}</div></aside>
  ${A.nav?`<div class="scrim" data-act="nav"></div>`:``}
  <div><header class="top"><button class="btn g s burger" data-act="nav" aria-label="${m(`القائمة`,`Menu`)}">${D(`menu`)}</button>
  <div class="grow"><div class="b" style="line-height:1.3">${h(k.name)}</div><div class="xs mut">${h(r)}${Se?` — `+m(`وضع محلي: البيانات لا تُحفظ`,`local mode: data is not saved`):``}</div></div>
  ${Xt()}<button class="btn g s" data-act="sound" title="${m(`الصوت والنطق`,`Sound and voice`)}" aria-label="${m(`الصوت والنطق`,`Sound and voice`)}">${D(j.sound?`snd`:`mute`)}</button>
  <button class="btn g s bell" data-act="drop" aria-label="${m(`الإشعارات`,`Notifications`)}">${D(`bell`)}${n?`<em>${n}</em>`:``}</button>
  ${A.drop?`<div class="drop">${en(30)||`<p class="mut" style="padding:16px">${m(`لا توجد إشعارات.`,`No notifications.`)}</p>`}</div>`:``}</header>
  <main class="main">${i}</main></div></div>`}function en(e){let t=A.readAt||f.get(ot(),``);return at().slice(0,e).map(e=>{let[n,r]=rt(e);return`<button class="ni ${e.at>t?`un`:``}" data-act="notif" data-id="${e.id}"><span class="b sm">${h(n)}</span><br><span class="sm">${h(r)}</span><br><span class="xs mut">${_(e.at)}</span></button>`}).join(``)}z.go=e=>Jt(e.view,e.st?{st:e.st}:null),z.nav=()=>{A.nav=!A.nav,$()},z.drop=()=>{A.drop=!A.drop,A.drop&&(A.readAt=f.get(ot(),``),f.set(ot(),ne())),$()},z.notif=e=>ut(e.id),z.sound=()=>{Ye(),j.sound||Promise.resolve().then(()=>u()).catch(()=>{}),j.sound=!j.sound,j.voice=j.sound,f.set(`prefs`,j),j.sound?(Xe(1),q(`تم تشغيل التنبيه الصوتي والنطق.`,`Sound and voice alerts are on.`)):q(`تم إيقاف الصوت والنطق.`,`Sound and voice alerts are off.`),$()},z.setv=e=>{A[e.k]=e.val,A.edit=null,$()},z.logout=async()=>{try{await Ne(`logout`)}catch{}Me()},z.dl=()=>{A.pv&&Ge(A.pv)},z.viewfile=e=>{let t=A.fileReg&&A.fileReg[e.k];t&&rn(t)};function tn(e){A.fileReg=A.fileReg||{};let t=e.ref;return A.fileReg[t]=e,t}let nn=e=>{let t=tn(e);return`${G(`viewfile`,m(`معاينة`,`Preview`),{cls:`s`,ic:`eye`,d:{k:t}})}${G(`dlfile`,m(`تنزيل`,`Download`),{cls:`s`,ic:`dl`,d:{k:t}})}`};z.dlfile=e=>{let t=A.fileReg&&A.fileReg[e.k];t&&Ge(t)};function rn(e){A.pv=e,Y(()=>`${Z(e.name)}<div class="pv" id="pv"></div><div class="row" style="justify-content:flex-end">${G(`dl`,m(`تنزيل الملف`,`Download file`),{ic:`dl`})}</div>`,!0),Ke(e,`pv`)}function an(){let e=V(`tname`)===`__other`;return`<div class="login"><div class="row sp"><span></span>${Xt()}</div>
  <div class="lhead"><img src="${o}" alt="${m(`مجمع زايد التعليمي – سهيلة`,`Zayed Education Complex – Suhaila`)}"></div>
  <div style="text-align:center"><div class="bigname">${m(`دعم`,`Daam`)}</div><h2>${m(`قسم التربية الخاصة`,`Special Education Department`)}</h2>
  <p class="mut">${m(`منصة موحدة تربط معلمي التعليم العام ومعلم التربية الخاصة وأولياء الأمور.`,`One platform connecting general education teachers, the special education teacher and parents.`)}</p></div>
  ${Se?`<div class="note">${m(`قاعدة البيانات المشتركة غير متاحة في هذا العرض؛ تعمل المنصة مؤقتًا بدون حفظ.`,`The shared database is not available in this view; the platform is running without saving.`)}</div>`:``}
  <div class="roles">
  <div class="card role col" style="--k:var(--blue)"><h2>${m(`معلم التعليم العام`,`General education teacher`)}</h2><p class="mut sm">${m(`جدولة الاختبارات، رفع اختبارات نهاية الفصل والمذكرات، ومتابعة حالتها.`,`Schedule exams, upload final exams and notes, and follow their status.`)}</p>
  ${H(m(`اسم المعلم`,`Teacher name`),`<select data-f="tname" data-re="1"><option value="">${ve.teachers?m(`اختر اسمك…`,`Choose your name…`):m(`جارٍ التحميل…`,`Loading…`)}</option>${Ee().map(e=>kt(e.name,e.name+(e.subject?` — `+e.subject:``),V(`tname`))).join(``)}${kt(`__other`,m(`اسمي غير موجود في القائمة`,`My name is not in the list`),V(`tname`))}</select>`)}
  ${e?H(m(`اكتب اسمك الثلاثي`,`Type your full name`),jt(`tname2`)):``}${H(m(`رمز دخول المعلمين`,`Teacher sign-in code`),`<input type="password" inputmode="numeric" class="ltr" data-f="tcode" autocomplete="off" value="${h(V(`tcode`))}">`)}${G(`loginT`,m(`دخول المعلم`,`Enter as teacher`),{cls:`p`})}</div>
  <div class="card role col" style="--k:var(--pri)"><h2>${m(`معلم التربية الخاصة`,`Special education teacher`)}</h2><p class="mut sm">${m(`إدارة الطلاب ومتطلباتهم، مراجعة الاختبارات، التقارير، وأنشطة أولياء الأمور.`,`Manage students and requirements, review exams, reports and parent activities.`)}</p>
  ${xe?H(m(`اسمك كما يظهر في السجلات`,`Your name as shown in records`),`<input type="text" data-f="sname" value="${h(V(`sname`,f.get(`sname`,``)))}">`)+H(m(`رمز الحماية`,`Security code`),`<input type="password" class="ltr" data-f="spw" autocomplete="off" value="${h(V(`spw`))}">`)+(c&&!l?`<p class="xs mut">${m(`لم تُحدَّد كلمة مرور بعد: أول كلمة مرور تُدخلها (6 أحرف على الأقل) تصبح كلمة مرور معلمي التربية الخاصة، ويمكن تغييرها من الإعدادات.`,`No password has been set yet: the first password you enter (at least 6 characters) becomes the special education password. You can change it in Settings.`)}</p>`:``)+G(`loginS`,m(`دخول معلم التربية الخاصة`,`Enter as special education teacher`),{cls:`p`}):`<div class="note">${m(`هذه الواجهة متاحة لمالك المنصة ومن يمنحه صلاحية «محرر» فقط.`,`This interface is open only to the platform owner and people given the Editor role.`)}</div>`}</div>
  <div class="card role col" style="--k:var(--gold)"><h2>${m(`ولي الأمر`,`Parent`)}</h2><p class="mut sm">${m(`أنشطة الأسرة، استبيان الرضا، ومذكرات المراجعة الخاصة بأبنائك.`,`Family activities, the satisfaction survey and your children’s review notes.`)}</p>
  ${H(m(`رمز الدخول الذي استلمته من معلم التربية الخاصة`,`Access code you received from the special education teacher`),`<input type="text" inputmode="numeric" class="ltr" data-f="pcode" value="${h(V(`pcode`))}">`)}${G(`loginP`,m(`دخول ولي الأمر`,`Enter as parent`),{cls:`p`})}</div>
  </div></div>`}async function on(e){try{let t=await Ne(`login`,e);k={role:t.session.role,name:t.session.name,code:t.session.code},f.set(`session`,k),ct=null,Pe=``,Ye(),k.role===`s`&&(l=!0),await Ie(!0),Jt(`home`)}catch(e){I(e)}}z.loginT=()=>{let e=V(`tname`);if(e===`__other`&&(e=String(V(`tname2`)).trim().replace(/\s+/g,` `)),!e||e.length<3)return J(`اختر اسمك من القائمة أو اكتبه.`,`Choose your name from the list or type it.`);let t=String(V(`tcode`)||``).trim();return t?on({role:`t`,name:e,password:t}):J(`اكتب رمز دخول المعلمين.`,`Type the teacher sign-in code.`)},z.loginS=()=>{let e=String(V(`sname`)||f.get(`sname`,``)).trim();return e.length<3?J(`اكتب اسمك ليظهر في سجل الإجراءات.`,`Type your name so it appears in the action log.`):(f.set(`sname`,e),on({role:`s`,name:e,password:String(V(`spw`))}))},z.loginP=()=>{let e=String(V(`pcode`)).trim();return e?on({role:`p`,code:e}):J(`رمز الدخول غير صحيح. تواصل مع معلم التربية الخاصة.`,`The access code is not correct. Contact the special education teacher.`)};let sn=e=>[...O.schedules.values()].filter(t=>t.teacher===k.name&&(!e||t.year===e)),cn=e=>pt(e).filter(e=>e.teacher===k.name);B.t.home=()=>{let e=M(),t=cn(e),n=e=>t.filter(t=>e===`revision`?[`revision`,`resub`].includes(R(t)):R(t)===e).length,r=en(6);return`${K(`لوحة التحكم`,`Dashboard`,m(`مرحبًا، `,`Welcome, `)+k.name)}${Pt()}
  ${un()}
  ${Bt([[sn(e).length,m(`اختبارات جدولتها`,`Exams scheduled`),`gold`,{view:`sched`}],[t.length,m(`اختبارات رفعتها`,`Exams uploaded`),`pri`,{view:`log`,st:`all`}],[n(`received`),m(`تم استلامها`,`Received`),`blue`,{view:`log`,st:`received`}],[n(`review`),m(`قيد المراجعة`,`Under review`),`violet`,{view:`log`,st:`review`}],[n(`revision`),m(`تحتاج إلى تعديل`,`Need revision`),`red`,{view:`log`,st:`revision`}],[n(`ready`),m(`جاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`),`green`,{view:`log`,st:`ready`}]])}
  <div class="row">${G(`go`,m(`جدولة اختبار تكويني`,`Schedule a formative exam`),{cls:`p`,ic:`cal`,d:{view:`sched`}})}${G(`go`,m(`رفع اختبار نهاية الفصل`,`Upload a final exam`),{ic:`up`,d:{view:`upload`}})}${G(`go`,m(`رفع مذكرة لطالب`,`Upload notes for a student`),{ic:`book`,d:{view:`memos`}})}</div>
  <div class="card"><h2>${m(`آخر الإشعارات والتحديثات`,`Latest notifications and updates`)}</h2>${r?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${r}</div>`:`<p class="mut">${m(`ستظهر هنا تحديثات معلم التربية الخاصة على اختباراتك وجدولاتك.`,`Updates from the special education teacher on your exams and schedules will appear here.`)}</p>`}</div>`};function ln(){let e=we(),t=Te(),n=[],r=new Date().toISOString().slice(0,10),i=new Date(Date.now()+6048e5).toISOString().slice(0,10);return cn(e).filter(e=>R(e)===`revision`).forEach(e=>n.push({k:`orange`,ic:`edit`,t:m(`عدّل الاختبار وأعد رفعه: `,`Revise and re-upload the exam: `)+b(e.subject)+` — `+Oe(e),b:G(`reup`,m(`إعادة الرفع`,`Re-upload`),{cls:`s p`,ic:`up`,d:{id:e.id}})})),P().filter(e=>e.active!==!1).forEach(r=>ht(r.id,e,t).forEach(i=>{yt(r,i,e,t)!==k.name||gt(r,i,e,t)||n.push({k:`gold`,ic:`up`,t:m(`ارفع اختبار نهاية الفصل: `,`Upload the final exam: `)+b(i)+` — `+r.name+` (`+S(t)+`)`,b:G(`todoUp`,m(`رفع`,`Upload`),{cls:`s p`,ic:`up`,d:{sid:r.id,sj:i,sem:t}})})})),P().filter(e=>e.active!==!1).forEach(r=>_n(r.id,e).forEach(i=>{gn(r.id,e)&&vn(r.id,i,e,t)===k.name&&!hn(r.id,i,e,t)&&n.push({k:`violet`,ic:`book`,t:m(`ارفع مذكرة المراجعة: `,`Upload the review notes: `)+b(i)+` — `+r.name+` (`+S(t)+`)`,b:G(`memoOpen`,m(`رفع`,`Upload`),{cls:`s p`,ic:`up`,d:{sid:r.id,sj:i,sem:t}})})})),[...O.partners.values()].filter(e=>e.status===`approved`).sort((e,t)=>e.date<t.date?-1:1).forEach(e=>n.push({k:`green`,ic:`users`,t:m(`نفّذ الشراكة وارفع 3 صور: `,`Carry out the partnership and upload 3 photos: `)+nt(e.type,e.title)+` — `+F(e.studentId)+` — `+g(e.date),b:G(`partDoneOpen`,m(`رفع الصور`,`Upload photos`),{cls:`s p`,ic:`up`,d:{id:e.id}})})),sn(e).filter(e=>e.date>=r&&e.date<=i).sort((e,t)=>e.date<t.date?-1:1).forEach(e=>n.push({k:`blue`,ic:`cal`,t:m(`اختبار تكويني قادم: `,`Upcoming formative exam: `)+b(e.subject)+` — `+x(e.grade,e.section)+` — `+g(e.date)+` — `+T(fe,bt(e)),b:G(`go`,m(`فتح`,`Open`),{cls:`s`,d:{view:`sched`}})})),n}function un(){let e=ln();return`<div class="card"><h2>${m(`مطلوب منك الآن`,`Required from you now`)}${e.length?` <span class="bd c-amber">${e.length}</span>`:``}</h2>${e.length?`<div class="col" style="gap:8px">${e.map(e=>`<div class="row sp" style="border:1px solid var(--line);border-inline-start:4px solid var(--${e.k});border-radius:10px;padding:8px 12px"><span class="row" style="gap:8px">${D(e.ic)}<span>${h(e.t)}</span></span>${e.b}</div>`).join(``)}</div>`:`<p class="mut">${m(`لا يوجد ما يتطلب إجراءً منك الآن. ستظهر هنا الاختبارات المطلوبة منك وطلبات التعديل والاختبارات التكوينية القريبة.`,`Nothing needs your action right now. Exams assigned to you, revision requests and upcoming formative exams will appear here.`)}</p>`}</div>`}z.todoUp=e=>{Jt(`upload`,{sem:+e.sem,semView:`upload`}),z.xUpOpen({sid:e.sid,sj:e.sj})},B.t.sched=()=>{let e=M(),t=N(),n=A.edit,r=sn(e).filter(e=>+e.sem===t).sort((e,t)=>e.date<t.date?1:-1).map(e=>{let t=bt(e);return[h(C(e.type)),h(b(e.subject)),h(x(e.grade,e.section)),g(e.date),h(le(e.period)),E(fe,t),h(e.notes||`—`),`<span class="xs mut">${_(e.at)}</span>`,`<div class="row">${G(`schedEdit`,m(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{id:e.id}})}${G(`schedDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]});return`${K(`جدولة الاختبارات التكوينية | Formative Exam Scheduling`,`Formative Exam Scheduling | جدولة الاختبارات التكوينية`)}${Pt()}${zt()}
  <div class="card col"><h2>${n?m(`تعديل الجدولة`,`Edit schedule`):m(`جدولة جديدة`,`New schedule`)} — ${h(S(t))}</h2><div class="fg">
  ${H(m(`نوع الاختبار`,`Exam type`),At(`type`,U.xt()))}${H(m(`تاريخ الاختبار`,`Exam date`),jt(`date`,`date`))}${H(m(`المادة`,`Subject`),At(`subject`,U.subj()))}
  ${H(m(`الصف`,`Grade`),At(`grade`,U.grade()))}${H(m(`الشعبة`,`Section`),At(`section`,U.sec()))}${H(m(`الحصة`,`Period`),At(`period`,U.per()))}
  ${H(m(`ملاحظات (اختياري)`,`Notes (optional)`),Mt(`notes`),`w`)}</div>
  <div class="row">${G(`schedSave`,n?m(`حفظ التعديل`,`Save changes`):m(`إرسال الجدولة | Submit Schedule`,`Submit Schedule | إرسال الجدولة`),{cls:`p`,ic:`check`})}${n?G(`schedCancel`,m(`إلغاء`,`Cancel`)):``}</div></div>
  <h2>${m(`جدولاتي في هذا الفصل`,`My schedules this semester`)}</h2>
  ${W([m(`نوع الاختبار`,`Exam type`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`التاريخ`,`Date`),m(`الحصة`,`Period`),m(`الحالة`,`Status`),m(`ملاحظات`,`Notes`),m(`أُرسلت`,`Sent`),m(`الإجراءات`,`Actions`)],r,m(`لم ترسل أي جدولة في هذا الفصل بعد.`,`You have not submitted any schedule this semester yet.`))}`},z.schedEdit=e=>{let t=O.schedules.get(e.id);t&&(A.edit=e.id,A.sem=t.sem,A.f={type:t.type,date:t.date,subject:t.subject,grade:t.grade,section:t.section,period:t.period,notes:t.notes},$(),window.scrollTo(0,0))},z.schedCancel=()=>{A.edit=null,A.f={},$()},z.schedDel=e=>Q(m(`حذف هذه الجدولة نهائيًا؟ سيصل إشعار لمعلم التربية الخاصة.`,`Delete this schedule permanently? The special education teacher will be notified.`),async()=>{await L(`schedDel`,{id:e.id}),A.edit===e.id&&(A.edit=null,A.f={}),q(`حُذفت الجدولة وأُشعر معلم التربية الخاصة.`,`Schedule deleted and the special education teacher was notified.`)},m(`حذف`,`Delete`)),z.schedSave=async()=>{let e=A.f,t=M(),n=N();if(!e.type||!e.date||!e.subject||!e.grade||!e.section||!e.period)return J(`أكمل جميع الحقول: النوع، التاريخ، المادة، الصف، الشعبة، الحصة.`,`Complete all fields: type, date, subject, grade, section and period.`);let r={year:t,sem:n,type:e.type,date:e.date,subject:e.subject,grade:+e.grade,section:+e.section,period:+e.period,notes:String(e.notes||``).trim()},i=sn(t).find(e=>e.id!==A.edit&&+e.sem===n&&e.type===r.type&&e.subject===r.subject&&+e.grade===r.grade&&+e.section===r.section),a=async()=>{let e=A.edit;await L(`schedSave`,e?{...r,id:e}:r),e?q(`تم حفظ تعديل الجدولة وإشعار معلم التربية الخاصة.`,`Schedule changes saved and the special education teacher was notified.`):q(`أُرسلت الجدولة إلى معلم التربية الخاصة. الحالة: جديدة.`,`Schedule sent to the special education teacher. Status: New.`),A.edit=null,A.f={},$()};if(i)return Q(m(`سبق أن أرسلت جدولة لنفس الاختبار والمادة والصف والشعبة في هذا الفصل. هل تريد إرسال جدولة أخرى؟`,`You already submitted a schedule for the same exam, subject, grade and section this semester. Submit another one?`),a,m(`إرسال على أي حال`,`Submit anyway`));try{await a()}catch(e){I(e)}};let dn=[`pdf`,`docx`,`pptx`],fn=[`pdf`,`docx`,`png`,`jpg`,`jpeg`];function pn(e,t,n,r){let i=cn(n).find(n=>+n.sem===r&&n.subject===t&&String(n.studentId)===String(e.id));if(i)return{kind:`mine`,x:i,st:R(i)};let a=[...O.xtaken.values()].find(i=>i.year===n&&+i.sem===r&&i.subject===t&&String(i.studentId)===String(e.id));if(a)return{kind:`other`,x:a,st:a.status};let o=cn(n).find(n=>+n.sem===r&&n.subject===t&&n.studentId==null&&+n.grade==+e.grade&&+n.section==+e.section)||[...O.xtaken.values()].find(i=>i.year===n&&+i.sem===r&&i.subject===t&&i.studentId==null&&+i.grade==+e.grade&&+i.section==+e.section);return o?{kind:o.status?`other`:`mine`,x:o,st:o.status||R(o),section:!0}:{kind:`none`}}B.t.upload=()=>{if(!It())return Lt([`رفع اختبارات نهاية الفصول`,`Final Exam Upload`],m(`اضغط لرفع اختبارات نهاية هذا الفصل`,`Tap to upload this semester’s final exams`));let e=M(),t=N(),n=V(`fsj`),r=V(`fgr`),i=P().filter(e=>e.active!==!1&&(!r||+e.grade==+r)).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(r=>{let i=ht(r.id,e,t).filter(e=>!n||e===n);if(n&&!i.length)return``;let a=i.map(n=>{let i=pn(r,n,e,t),a=i.kind===`other`?i.x.teacher:``,o=i.kind===`none`?`no`:i.st===`ready`?`ap`:`ok`,s=i.kind===`none`?m(`لم يُرفع — اضغط للرفع`,`Not uploaded — tap to upload`):(i.kind===`mine`?m(`رفعته أنت`,`Uploaded by you`):m(`رفعه: `,`Uploaded by: `)+a)+(i.section?m(` (ملف الشعبة)`,` (section file)`):``)+` — `+T(de,i.st),c=i.kind===`none`?`xUpOpen`:i.kind===`mine`?`go`:``;return`<button class="tile ${o}"${c?` data-act="${c}"`:` disabled style="cursor:default"`} data-sid="${r.id}" data-sj="${n}" data-view="log">${D(i.kind===`none`?`up`:`check`)}<span>${h(b(n))}</span><span class="xs">${h(s)}</span></button>`}).join(``);return`<div class="card"><h3>${h(r.name)}</h3><p class="sm mut">${h(x(r.grade,r.section))}</p><div class="tiles">${a||`<span class="sm mut" style="grid-column:1/-1">${m(`لم يحدد معلم التربية الخاصة الاختبارات المطلوبة لهذا الطالب في هذا الفصل بعد.`,`The special education teacher has not set the required exams for this student this semester yet.`)}</span>`}</div></div>`}).join(``);return`${K(`رفع اختبارات نهاية الفصول | Final Exam Upload`,`Final Exam Upload | رفع اختبارات نهاية الفصول`,m(`اختبار مستقل لكل طالب: اضغط على المادة تحت اسم الطالب الذي تدرّسه لرفع الاختبار المُعدّ له. ما رفعه معلم آخر يظهر باسمه.`,`One exam per student: tap the subject under the name of a student you teach to upload the exam prepared for them. Exams another teacher uploaded show their name.`))}${Rt()}
  <div class="card"><div class="fg">${H(m(`المادة`,`Subject`),At(`fsj`,U.subj(),{re:!0,ph:m(`كل المواد`,`All subjects`)}))}${H(m(`الصف`,`Grade`),At(`fgr`,U.grade(),{re:!0,ph:m(`كل الصفوف`,`All grades`)}))}</div></div>
  ${i.trim()?`<div class="sgrid">${i}</div>`:`<div class="empty">${m(`لا يوجد طلاب مطابقون لهذه التصفية.`,`No students match this filter.`)}</div>`}`},z.xUpOpen=e=>{A.xup={sid:e.sid,sj:e.sj,sem:N(),year:M()},A.files.exam=null,A.f.xnotes=``,Y(()=>{let e=A.xup;return`${Z(m(`رفع اختبار نهاية الفصل — `,`Upload final exam — `)+b(e.sj)+` — `+F(e.sid))}<p class="sm mut">${h(S(e.sem)+` — `+e.year)}</p>
  <div class="f w"><span>${m(`ملف الاختبار`,`Exam file`)}</span>${Nt(`exam`,`.pdf,.docx,.pptx`,m(`PowerPoint أو PDF أو Word حتى 20 ميجابايت`,`PowerPoint, PDF or Word up to 20 MB`))}</div>
  ${H(m(`ملاحظات (اختياري)`,`Notes (optional)`),Mt(`xnotes`),`w`)}
  <div class="row" style="justify-content:flex-end">${G(`examUp`,A.busy?m(`جارٍ الرفع…`,`Uploading…`):m(`رفع الاختبار`,`Upload exam`),{cls:`p`,ic:`up`,dis:A.busy})}</div>`})},z.examUp=async()=>{let e=A.xup,t=A.files.exam;if(e){if(!t)return J(`اختر ملف الاختبار.`,`Choose the exam file.`);A.busy=!0,X();try{let n=await He(t,dn,`exam`);await L(`examUp`,{year:e.year,sem:+e.sem,subject:e.sj,sid:+e.sid,notes:String(A.f.xnotes||``).trim(),fileId:n}),A.busy=!1,A.xup=null,Gt(),q(`تم رفع الاختبار بنجاح. الحالة: بانتظار الاستلام.`,`Exam uploaded successfully. Status: Awaiting Receipt.`),$()}catch(e){A.busy=!1,X(),I(e)}}},B.t.log=()=>{let e=M(),t=A.st||`all`,n=cn(e).filter(e=>t===`all`||(t===`revision`?[`revision`,`resub`].includes(R(e)):R(e)===t)).sort((e,t)=>e.at<t.at?1:-1).map(e=>{let t=R(e),n=O.xrev.get(e.id)||{};return[h(S(e.sem)),h(C(`final`)),h(b(e.subject)),h(Oe(e)),`—`,g(ft(e).at),E(de,t),h(n.comment||`—`),`<div class="row">${nn(ft(e).file)}${G(`examHist`,m(`السجل`,`History`),{cls:`s`,ic:`clock`,d:{id:e.id}})}${[`revision`,`resub`].includes(t)?G(`reup`,m(`إعادة رفع الاختبار بعد التعديل | Re-upload Revised Exam`,`Re-upload Revised Exam`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``}</div>`]}),r=t===`all`?sn(e).sort((e,t)=>e.date<t.date?1:-1).map(e=>[h(S(e.sem)),h(C(e.type)),h(b(e.subject)),h(x(e.grade,e.section)),g(e.date),`—`,E(fe,bt(e)),`—`,G(`go`,m(`فتح الجدولة`,`Open scheduling`),{cls:`s`,d:{view:`sched`}})]):[],i=[[`all`,m(`الكل`,`All`)],...[`awaiting`,`received`,`review`,`revision`,`ready`].map(e=>[e,T(de,e)])];return`${K(`سجل الاختبارات`,`Exam Log`,m(`كل ما رفعته أو جدولته، مع حالته وآخر ملاحظات معلم التربية الخاصة.`,`Everything you uploaded or scheduled, with its status and the latest review comments.`))}
  <div class="row sp">${Pt()}<div class="row">${i.map(([e,n])=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${h(n)}</button>`).join(``)}</div></div>
  ${W([m(`الفصل الدراسي`,`Semester`),m(`نوع الاختبار`,`Exam type`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`تاريخ الاختبار`,`Exam date`),m(`تاريخ الرفع`,`Uploaded`),m(`الحالة`,`Status`),m(`آخر ملاحظات معلم التربية الخاصة`,`Latest review comments`),m(`الإجراءات`,`Actions`)],[...n,...r],m(`لا توجد اختبارات مطابقة.`,`No matching exams.`))}`};function mn(e){let t=O.xrev.get(e.id)||{},n=[];return e.versions.forEach(e=>n.push({at:e.at,html:`<span class="b">${e.v===1?m(`رفع النسخة الأولى`,`First version uploaded`):m(`رفع نسخة معدلة رقم `,`Revised version uploaded, no. `)+e.v}</span> — ${h(e.by)}${e.withdrawn?` <span class="bd c-gray">${m(`سحبها المعلم`,`Withdrawn by teacher`)}</span>`:``}<div class="row" style="margin-top:4px">${Ht(e.file)}${nn(e.file)}</div>${e.notes?`<div class="sm mut">${h(e.notes)}</div>`:``}`})),(t.history||[]).forEach(e=>n.push({at:e.at,html:`${E(de,e.status)} — ${h(e.by)} <span class="xs mut">(${m(`النسخة`,`version`)} ${e.ver})</span>${e.comment?`<div class="sm">${m(`الملاحظات: `,`Comments: `)}${h(e.comment)}</div>`:``}`})),n.sort((e,t)=>e.at<t.at?-1:1),`<ul class="tl">${n.map(e=>`<li><div class="xs mut">${_(e.at)}</div>${e.html}</li>`).join(``)}</ul>`}z.examHist=e=>{let t=O.exams.get(e.id);t&&Y(()=>`${Z(m(`سجل مراجعة الاختبار`,`Exam review history`)+` — `+b(t.subject)+` — `+Oe(t))}${mn(t)}`)},z.reup=e=>{A.reupId=e.id,A.files.re=null,A.f.renotes=``,A.f.rewd=!1,Y(()=>{let e=O.exams.get(A.reupId),t=O.xrev.get(A.reupId)||{};return`${Z(m(`إعادة رفع الاختبار بعد التعديل`,`Re-upload revised exam`))}${t.comment?`<div class="note"><b>${m(`التعديلات المطلوبة: `,`Requested changes: `)}</b>${h(t.comment)}</div>`:``}<p class="sm mut">${h(b(e.subject))} — ${h(S(e.sem))} — ${h(Oe(e))}</p>${Nt(`re`,`.pdf,.docx,.pptx`,m(`اختر النسخة المعدلة (PowerPoint أو PDF أو Word)`,`Choose the revised version (PowerPoint, PDF or Word)`))}${H(m(`ملاحظات للمراجع (اختياري)`,`Notes for the reviewer (optional)`),Mt(`renotes`))}<label class="chk ${A.f.rewd?`on`:``}"><input type="checkbox" data-f="rewd" data-re="1"${A.f.rewd?` checked`:``}>${m(`سحب النسخة السابقة من العرض (تبقى محفوظة في سجل الأرشيف)`,`Withdraw the previous version from view (it stays in the archive log)`)}</label><div class="row" style="justify-content:flex-end">${G(`close`,m(`إلغاء`,`Cancel`))}${G(`reupSave`,m(`رفع النسخة المعدلة`,`Upload revised version`),{cls:`p`,ic:`up`})}</div>`})},z.reupSave=async(e,t)=>{let n=O.exams.get(A.reupId),r=A.files.re;if(n){if(!r)return J(`اختر ملف النسخة المعدلة.`,`Choose the revised file.`);t.disabled=!0;try{let e=await He(r,dn,`exam`);await L(`examReup`,{id:n.id,fileId:e,notes:String(A.f.renotes||``).trim(),withdraw:!!A.f.rewd}),Gt(),q(`تم رفع النسخة المعدلة وإشعار معلم التربية الخاصة.`,`Revised version uploaded and the special education teacher was notified.`),$()}catch(e){t.disabled=!1,I(e)}}};let hn=(e,t,n,r)=>{for(let i of O.memos.values())if(String(i.studentId)===String(e)&&i.subject===t&&i.year===n&&+(i.sem||1)==+r)return i;return null},gn=(e,t)=>O.mreq.get(t+`_`+e),_n=(e,t)=>{let n=gn(e,t);return n?v.filter(e=>n.subjects.includes(e)):v},vn=(e,t,n,r)=>{let i=De(e);return i?yt(i,t,n,r):``},yn=(e,t,n)=>{let r=_n(e,t);return v.filter(i=>r.includes(i)||hn(e,i,t,n))};function bn(e){let t=M(),n=N(),r=P();return r.length?`<div class="sgrid">${r.map(r=>`<div class="card"><h3>${h(r.name)}</h3><p class="sm mut">${h(x(r.grade,r.section))}</p><div class="tiles">${yn(r.id,t,n).map(i=>{let a=hn(r.id,i,t,n),o=a&&(O.mrev.get(a.id)||{}).approved,s=vn(r.id,i,t,n),c=k.role===`t`&&s===k.name;return`<button${c&&!a?` style="outline:2px solid var(--amber);outline-offset:-2px"`:``} class="tile ${a?o?`ap`:`ok`:`no`}" data-act="${e}" data-sid="${r.id}" data-sj="${i}">${D(a?`check`:`up`)}<span>${h(b(i))}</span><span class="xs">${a?o?m(`معتمدة ومتاحة لولي الأمر`,`Approved, shared with parent`):m(`تم الرفع`,`Uploaded`):gn(r.id,t)?m(`مطلوبة — لم تُرفع`,`Required — not uploaded`):m(`لم تُرفع مذكرة`,`No notes uploaded`)}</span>${s?`<span class="xs" style="opacity:.8">${c?m(`مطلوبة منك`,`Required from you`):m(`المسؤول: `,`Responsible: `)+h(s)}</span>`:``}</button>`}).join(``)||`<span class="sm mut" style="grid-column:1/-1">${m(`لا توجد مذكرات مطلوبة لهذا الطالب.`,`No notes are required for this student.`)}</span>`}</div></div>`).join(``)}</div>`:`<div class="empty">${m(`لا يوجد طلاب مسجلون بعد. يضيفهم معلم التربية الخاصة من قسم «الطلاب وأولياء الأمور».`,`No students registered yet. The special education teacher adds them under “Students & Parents”.`)}</div>`}B.t.memos=()=>It()?`${K(`رفع المذكرات`,`Upload Notes`,m(`اضغط على المادة تحت اسم الطالب لرفع مذكرته لهذا الفصل.`,`Tap a subject under a student’s name to upload that student’s notes for this semester.`))}${Rt()}${bn(`memoOpen`)}`:Lt([`رفع المذكرات`,`Upload Notes`],m(`اضغط لرفع مذكرات هذا الفصل`,`Tap to upload this semester’s notes`));function xn(e,t,n){let r=M(),i=A.memo&&A.memo.sem||N(),a=hn(e,t,r,i),o=a?a.versions:[],s=a&&(O.mrev.get(a.id)||{}).approved;return`${Z(b(t)+` — `+F(e)+` — `+S(i))}
  ${a?`<div class="col" style="gap:8px">${o.slice().reverse().map((e,t)=>`<div class="card" style="padding:12px"><div class="row sp">${Ht(e.file,t===0?` <span class="bd c-green">${m(`الحالية`,`Current`)}</span>`:` <span class="bd c-gray">${m(`نسخة سابقة`,`Earlier version`)}</span>`)}<div class="row">${nn(e.file)}</div></div><div class="xs mut">${m(`رفعها: `,`Uploaded by: `)}${h(e.teacher)} — ${_(e.at)}</div></div>`).join(``)}</div>`:`<div class="empty">${m(`لم تُرفع مذكرة لهذه المادة بعد.`,`No notes uploaded for this subject yet.`)}</div>`}
  ${n?`<h3>${a?m(`رفع نسخة جديدة`,`Upload a new version`):m(`رفع المذكرة`,`Upload notes`)}</h3>${Nt(`memo`,`.pdf,.docx,.png,.jpg,.jpeg`,m(`PDF أو Word أو صورة`,`PDF, Word or image`))}<div class="row" style="justify-content:flex-end">${G(`memoSave`,m(`رفع المذكرة`,`Upload notes`),{cls:`p`,ic:`up`})}</div>`:a?`<div class="row sp"><span>${s?`<span class="bd c-blue">${m(`معتمدة ومتاحة لولي الأمر`,`Approved and shared with the parent`)}</span>`:`<span class="bd c-green">${m(`تم الرفع — لم تُعتمد بعد`,`Uploaded — not approved yet`)}</span>`}</span>${G(`memoApprove`,s?m(`إلغاء الاعتماد`,`Withdraw approval`):m(`اعتماد وإتاحة لولي الأمر`,`Approve and share with parent`),{cls:s?``:`p`,ic:`check`})}</div><div class="row" style="justify-content:flex-end">${G(`memoDel`,m(`حذف المذكرة نهائيًا`,`Delete these notes permanently`),{cls:`s d`,ic:`trash`})}</div>`:``}`}z.memoOpen=e=>{A.memo={sid:e.sid,sj:e.sj,sem:+(e.sem||N())},A.files.memo=null,Y(()=>xn(A.memo.sid,A.memo.sj,k.role===`t`))},z.memoSave=async(e,t)=>{let{sid:n,sj:r,sem:i}=A.memo,a=A.files.memo,o=M();if(!a)return J(`اختر ملف المذكرة.`,`Choose the notes file.`);t.disabled=!0;try{await L(`memoSave`,{sid:n,sj:r,year:o,sem:i,fileId:await He(a,fn,`memo`)}),A.files.memo=null,q(`تم رفع المذكرة وإشعار معلم التربية الخاصة.`,`Notes uploaded and the special education teacher was notified.`),X(),$()}catch(e){t.disabled=!1,I(e)}},B.t.support=()=>{let e=[...O.requests.values()].filter(e=>e.teacher===k.name).sort((e,t)=>e.at<t.at?1:-1).slice(0,40);return`${K(`طلبات الدعم الفوري`,`Instant Support Requests`,m(`اختر نوع الطلب من بطاقة الطالب ليصل تنبيه فوري لمعلم التربية الخاصة.`,`Pick a request type on the student card to alert the special education teacher at once.`))}
  <div class="sgrid">${P().map(e=>`<div class="card"><h3>${h(e.name)}</h3><p class="sm mut">${h(x(e.grade,e.section))}</p><div class="rq">${Object.keys(w).map(t=>`<button class="c-${w[t][2]}" data-act="reqNew" data-sid="${e.id}" data-rt="${t}">${h(T(w,t))}</button>`).join(``)}</div></div>`).join(``)||`<div class="empty">${m(`لا يوجد طلاب مسجلون بعد.`,`No students registered yet.`)}</div>`}</div>
  <h2>${m(`طلباتي`,`My requests`)}</h2>${W([m(`النوع`,`Type`),m(`الطالب`,`Student`),m(`الملاحظة`,`Note`),m(`أُرسل`,`Sent`),m(`الحالة`,`Status`),m(`الإجراء والنتيجة`,`Action and outcome`)],e.map(e=>{let t=O.rstat.get(e.id)||{};return[E(w,e.type),h(F(e.studentId)),h(e.note||`—`),_(e.at),E(pe,xt(e)),h([t.action,t.outcome].filter(Boolean).join(` — `)||`—`)]}),m(`لم ترسل أي طلب بعد.`,`You have not sent any request yet.`))}`},z.reqNew=e=>{A.rq=e,A.f.rqnote=``,Y(()=>`${Z(T(w,A.rq.rt)+` — `+F(A.rq.sid))}${H(m(`ملاحظة (اختياري)`,`Note (optional)`),Mt(`rqnote`,m(`مثال: الاختبار في الحصة الثالثة — قاعة 12`,`Example: the exam is in period 3 — room 12`)))}<div class="row" style="justify-content:flex-end">${G(`close`,m(`إلغاء`,`Cancel`))}${G(`reqSend`,m(`إرسال الطلب`,`Send request`),{cls:`p`})}</div>`)},z.reqSend=async()=>{let{sid:e,rt:t}=A.rq,n=String(A.f.rqnote||``).trim();try{await L(`reqNew`,{sid:e,rt:t,note:n}),Gt(),q(`أُرسل الطلب. ستصلك رسالة عند الاستلام.`,`Request sent. You will be notified when it is received.`),$()}catch(e){I(e)}};function Sn(){let e=O.usage&&O.usage.get(`storage`);if(!e)return``;let t=e=>(e/1048576).toFixed(+(e<10485760)),n=Math.min(100,Math.round(e.bytes/e.limit*100)),r=n>=85?`red`:n>=70?`amber`:`green`,i=n>=85?m(`المساحة قاربت على الامتلاء: احفظ نسخة من ملفات الفصول المنتهية واحذفها، أو رقِّ خطة Supabase.`,`Storage is nearly full: keep a copy of finished semesters’ files and delete them, or upgrade the Supabase plan.`):n>=70?m(`تجاوزت المساحة 70%: راقبها قبل رفع ملفات فصل جديد.`,`Storage is past 70%: watch it before a new semester’s uploads.`):m(`يشمل المذكرات والاختبارات والصور والقوالب المرفوعة.`,`Includes uploaded notes, exams, photos and templates.`);return`<div class="card"><h2>${m(`مساحة الملفات (الخطة المجانية)`,`File storage (free plan)`)}</h2>
  <p><b>${t(e.bytes)}</b> ${m(`ميجابايت من`,`MB of`)} ${t(e.limit)} ${m(`ميجابايت`,`MB`)} (<b>${n}%</b>) · ${e.files} ${m(`ملف`,`files`)}</p>
  <div style="height:12px;border-radius:6px;background:var(--line);overflow:hidden"><div style="height:100%;width:${Math.max(n,1)}%;background:var(--${r})"></div></div>
  <p class="xs mut" style="margin-top:6px">${i}</p></div>`}B.s.home=()=>{let e=M(),t=N(),n=P().filter(e=>e.active!==!1),r=[...O.schedules.values()].filter(n=>n.year===e&&+n.sem===t),i=pt(e,t),a=e=>r.filter(t=>bt(t)===e).length,o=e=>i.filter(t=>e===`revision`?[`revision`,`resub`].includes(R(t)):R(t)===e).length,c=0,l=0;n.forEach(n=>{let r=_t(n,e,t);c+=r.required,l+=r.uploaded});let u=0,d=0,ee=0;n.forEach(n=>_n(n.id,e).forEach(r=>{u++;let i=hn(n.id,r,e,t);i&&(d++,(O.mrev.get(i.id)||{}).approved&&ee++)}));let te=n=>!!n&&s(e,String(n).slice(0,10))===t,f=[...O.requests.values()].filter(e=>te(e.at)),p=e=>f.filter(t=>xt(t)===e).length,ne=[...O.partners.values()].filter(n=>n.year===e&&+n.sem===t),re=e=>ne.filter(t=>t.status===e).length,g=[...O.psub.values()].filter(n=>{let r=O.acts.get(n.actId);return r&&r.year===e&&+r.sem===t&&Ct(r,n.studentId)===`sent`}).length,_=Et(e,t),ie=_?n.filter(e=>!_.targets||_.targets===`all`||_.targets.includes(e.id)).length:0,ae=_?n.filter(n=>Ot(n.id,e,t)===`done`).length:0,v=n.filter(e=>!+e.section).length,y=(e,n)=>({act:`goSem`,view:e,sem:t,...n||{}});return`${K(`لوحة التحكم`,`Dashboard`,m(`متابعة ما يُطلب من المعلمين وما يحتاج إجراءً منك في هذا الفصل.`,`What is asked of teachers and what needs your action this semester.`))}${Pt(!0)}
  ${v?`<div class="note">${m(`يوجد ${v} طالب بدون شعبة محددة. حدّد الشعبة من «الطلاب وأولياء الأمور».`,`${v} student(s) have no section set. Set it under “Students & Parents”.`)} ${G(`go`,m(`فتح قائمة الطلاب`,`Open students`),{cls:`s`,d:{view:`students`}})}</div>`:``}
  <h2>1. ${m(`مذكرات الطلاب`,`Student notes`)} — ${h(S(t))}</h2>
  ${Bt([[u,m(`مذكرات مطلوبة من المعلمين`,`Notes required of teachers`),`pri`,y(`memos`)],[d,m(`مذكرات تم رفعها`,`Notes uploaded`),`blue`,y(`memos`)],[d-ee,m(`بانتظار اعتمادك`,`Awaiting your approval`),`amber`,y(`memos`)],[ee,m(`معتمدة ومتاحة لأولياء الأمور`,`Approved, shared with parents`),`green`,y(`memos`)],[u-d,m(`لم تُرفع بعد`,`Not uploaded yet`),`red`,y(`memos`)]])}
  <h2>2. ${m(`اختبارات نهاية الفصول`,`End-of-semester exams`)} — ${h(S(t))}</h2>
  ${Bt([[c,m(`اختبارات مطلوبة من المعلمين`,`Exams required of teachers`),`pri`,{view:`reqs`}],[l,m(`اختبارات تم رفعها`,`Exams uploaded`),`blue`,{view:`review`,st:`all`}],[c-l,m(`لم تُرفع بعد`,`Not uploaded yet`),`red`,{view:`reports`,tab:`r2`}]])}
  ${Bt([[o(`awaiting`),m(`بانتظار الاستلام`,`Awaiting receipt`),`amber`,{view:`review`,st:`awaiting`}],[o(`received`),m(`تم استلامها`,`Received`),`blue`,{view:`review`,st:`received`}],[o(`review`),m(`قيد المراجعة`,`Under review`),`violet`,{view:`review`,st:`review`}],[o(`revision`),m(`تحتاج إلى تعديل`,`Need revision`),`orange`,{view:`review`,st:`revision`}],[o(`ready`),m(`جاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`),`green`,{view:`review`,st:`ready`}]])}
  <h2>3. ${m(`جدولة الاختبارات التكوينية`,`Formative exam schedules`)} — ${h(S(t))}</h2>
  ${Bt([[a(`new`),m(`جدولات جديدة`,`New schedules`),`amber`,{view:`incoming`,st:`new`}],[a(`received`),m(`جدولات مستلمة`,`Received schedules`),`blue`,{view:`incoming`,st:`received`}],[a(`done`),m(`جدولات تم تنفيذها`,`Completed schedules`),`green`,{view:`incoming`,st:`done`}]])}
  <h2>4. ${m(`طلبات الدعم الفوري`,`Instant support requests`)} — ${h(S(t))}</h2>
  ${Bt([[p(`new`),m(`طلبات جديدة`,`New requests`),`amber`,{view:`support`}],[p(`received`)+p(`in_progress`),m(`قيد التدخل`,`In progress`),`blue`,{view:`support`}],[p(`completed`),m(`مكتملة`,`Completed`),`green`,{view:`support`}]])}
  <h2>5. ${m(`الشراكات`,`Partnerships`)} — ${h(S(t))}</h2>
  ${Bt([[re(`new`),m(`بانتظار موافقتك`,`Awaiting your approval`),`amber`,{view:`partner`,st:`new`}],[re(`approved`),m(`معتمدة بانتظار التنفيذ`,`Approved, to be carried out`),`blue`,{view:`partner`,st:`approved`}],[re(`done`),m(`منفذة`,`Carried out`),`green`,{view:`partner`,st:`done`}]])}
  <h2>6. ${m(`أولياء الأمور`,`Parents`)} — ${h(S(t))}</h2>
  ${Bt([[g,m(`مشاركات أنشطة بانتظار مراجعتك`,`Activity submissions to review`),`amber`,{view:`acts`,tab:`subs`}],[_?`${ae} / ${ie}`:`—`,m(`أكملوا استبيان الرضا`,`Completed the satisfaction survey`),`violet`,{view:`surveys`}]])}
  ${Sn()}
  <div class="card"><h2>${m(`آخر الإشعارات`,`Latest notifications`)}</h2>${en(6)?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${en(6)}</div>`:`<p class="mut">${m(`ستظهر هنا المذكرات والاختبارات والجدولات والطلبات الجديدة فور وصولها.`,`New notes, exams, schedules and requests will appear here as they arrive.`)}</p>`}</div>`},z.go=e=>Jt(e.view,{...e.st?{st:e.st}:{},...e.tab?{tab:e.tab}:{}}),z.goSem=e=>Jt(e.view,{sem:+e.sem,semView:e.view}),B.s.support=()=>{let e=[...O.requests.values()].sort((e,t)=>e.at<t.at?1:-1).slice(0,200).map(e=>{let t=xt(e),n=O.rstat.get(e.id)||{},r={new:[`received`,m(`استلام`,`Receive`)],received:[`in_progress`,m(`بدء التدخل`,`Start`)],in_progress:[`completed`,m(`إكمال`,`Complete`)]}[t];return[E(w,e.type),h(F(e.studentId)),h(e.teacher),h(e.note||`—`),_(e.at),E(pe,t),h([n.action,n.outcome].filter(Boolean).join(` — `)||`—`),`<div class="row">${r?G(`reqSet`,r[1],{cls:`s p`,d:{id:e.id,st:r[0]}}):``}${G(`reqDel`,m(`حذف`,`Delete`),{cls:`s d`,d:{id:e.id}})}</div>`]});return`${K(`طلبات الدعم الفوري`,`Instant Support Requests`)}${W([m(`النوع`,`Type`),m(`الطالب`,`Student`),m(`المعلم`,`Teacher`),m(`الملاحظة`,`Note`),m(`وقت الطلب`,`Requested`),m(`الحالة`,`Status`),m(`الإجراء والنتيجة`,`Action and outcome`),m(`الإجراءات`,`Actions`)],e,m(`لا توجد طلبات دعم.`,`No support requests.`))}`};async function Cn(e,t,n){await L(`reqSet`,{id:e,st:t,...n||{}}),$()}z.reqSet=e=>{if(e.st!==`completed`)return Cn(e.id,e.st).catch(I);A.rqid=e.id,A.f.act=``,A.f.outc=``,Y(()=>`${Z(m(`إكمال الطلب`,`Complete request`))}${H(m(`الإجراء المتخذ`,`Action taken`),Mt(`act`))}${H(m(`النتيجة`,`Outcome`),Mt(`outc`))}<div class="row" style="justify-content:flex-end">${G(`close`,m(`إلغاء`,`Cancel`))}${G(`reqDone`,m(`حفظ وإكمال`,`Save and complete`),{cls:`p`})}</div>`)},z.reqDone=()=>Cn(A.rqid,`completed`,{action:String(A.f.act||``).trim(),outcome:String(A.f.outc||``).trim()}).then(Gt).catch(I),z.reqDel=e=>Q(m(`حذف هذا الطلب من السجل؟`,`Delete this request from the log?`),async()=>{await L(`reqDel`,{id:e.id})},m(`حذف`,`Delete`));let wn={type:[`نوع الاختبار`,`Exam type`],date:[`التاريخ`,`Date`],subject:[`المادة`,`Subject`],grade:[`الصف`,`Grade`],section:[`الشعبة`,`Section`],period:[`الحصة`,`Period`],notes:[`الملاحظات`,`Notes`]},Tn=(e,t)=>t==null||t===``?`—`:e===`type`?C(t):e===`date`?g(t):e===`subject`?b(t):e===`grade`?ce(+t):e===`section`?m(`شعبة `,`Section `)+t:e===`period`?le(+t):String(t);z.schedHist=e=>{let t=O.schedules.get(e.id);t&&Y(()=>`${Z(m(`سجل تعديلات الجدولة`,`Schedule edit history`)+` — `+b(t.subject)+` — `+x(t.grade,t.section))}<ul class="tl">${[...t.log||[]].reverse().map(e=>`<li><div class="xs mut">${_(e.at)} — ${h(e.by)}</div>${(e.changes||[]).map(e=>typeof e==`string`?`<div class="sm">${h(e)}</div>`:`<div class="sm"><span class="b">${h(wn[e.field]?m(wn[e.field][0],wn[e.field][1]):e.field)}:</span> ${h(Tn(e.field,e.from))} ${m(`←`,`→`)} ${h(Tn(e.field,e.to))}</div>`).join(``)||`<div class="sm mut">${m(`حفظ دون تغيير`,`Saved with no change`)}</div>`}</li>`).join(``)}</ul>`)},B.s.incoming=()=>{let e=M(),t=N(),n=A.st||`all`,r=[...O.schedules.values()].filter(r=>r.year===e&&+r.sem===t&&(n===`all`||bt(r)===n)).sort((e,t)=>e.date<t.date?-1:1).map(e=>{let t=bt(e);return[h(e.teacher),h(b(e.subject)),h(x(e.grade,e.section)),h(S(e.sem)),h(C(e.type)),g(e.date),h(le(e.period)),h(e.notes||`—`)+((e.log||[]).length?`<div style="margin-top:4px">${G(`schedHist`,m(`سجل التعديلات (${e.log.length})`,`Edit history (${e.log.length})`),{cls:`s`,ic:`clock`,d:{id:e.id}})}</div>`:``),E(fe,t),`<div class="row">${t===`new`?G(`schedSet`,m(`تم الاستلام | Received`,`Received`),{cls:`s p`,d:{id:e.id,st:`received`}}):``}${t===`done`?``:G(`schedSet`,m(`تم التنفيذ | Completed`,`Completed`),{cls:`s`,d:{id:e.id,st:`done`}})}</div>`]});return`${K(`جدولة الاختبارات الواردة | Incoming Exam Schedules`,`Incoming Exam Schedules | جدولة الاختبارات الواردة`)}
  <div class="row sp">${Pt(!0)}<div class="row">${[[`all`,m(`الكل`,`All`)],...Object.keys(fe).map(e=>[e,T(fe,e)])].map(([e,t])=>`<button class="chk ${n===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${h(t)}</button>`).join(``)}</div></div>
  ${W([m(`اسم المعلم`,`Teacher`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`الفصل الدراسي`,`Semester`),m(`نوع الاختبار`,`Exam type`),m(`تاريخ الاختبار`,`Exam date`),m(`الحصة`,`Period`),m(`الملاحظات`,`Notes`),m(`الحالة`,`Status`),m(`الإجراءات`,`Actions`)],r,m(`لا توجد جدولات في هذا الفصل.`,`No schedules this semester.`))}`},z.schedSet=async e=>{try{await L(`schedSet`,{id:e.id,st:e.st}),q(`تم تحديث الحالة وإشعار المعلم.`,`Status updated and the teacher was notified.`),$()}catch(e){I(e)}},B.s.reqs=()=>{let e=M(),t=N(),n=P(),r=V(`rs`),i=A.rsubs||[],a=A.rteach||{},o=0,s=n.map(n=>{let r=_t(n,e,t);return o+=r.required,[`<span class="b">${h(n.name)}</span>`,h(x(n.grade,n.section)),h(S(t)),r.subs.map(e=>h(b(e))).join(`، `)||`<span class="mut">${m(`لم تُحدد`,`Not set`)}</span>`,r.required,r.uploaded,r.received,r.review,r.revision,r.ready,r.remaining,`<div class="row">${G(`reqEdit`,m(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{sid:n.id}})}${G(`stuFiles`,m(`الاختبارات`,`Exams`),{cls:`s`,ic:`file`,d:{sid:n.id}})}${G(`reqLog`,m(`السجل`,`Log`),{cls:`s`,ic:`clock`,d:{sid:n.id}})}</div>`]});return`${K(`تحديد الاختبارات المطلوبة للطلاب | Student Exam Requirements`,`Student Exam Requirements | تحديد الاختبارات المطلوبة للطلاب`,m(`هذه القائمة هي المصدر الوحيد الذي تعتمد عليه جميع التقارير في حساب المطلوب وغير المستلم.`,`This list is the only source every report uses to count what is required and what is missing.`))}
  <div class="row sp">${Pt(!0)}${G(`reqCopy`,m(`نسخ من فصل سابق`,`Copy from an earlier semester`),{ic:`copy`})}</div>
  <div class="card col"><h2>${m(`متطلبات طالب`,`Requirements for a student`)} — ${h(S(t))} ${h(e)}</h2>
  ${H(m(`الطالب`,`Student`),`<select data-f="rs" data-pick="1"><option value="">${m(`اختر الطالب…`,`Choose a student…`)}</option>${n.map(e=>kt(e.id,e.name+` — `+x(e.grade,e.section),r)).join(``)}</select>`)}
  ${r?`<div class="f"><span>${m(`المواد المطلوبة`,`Required subjects`)} — ${m(`عدد الاختبارات المطلوبة`,`Required exam count`)}: <b>${i.length}</b></span><div class="row">${v.map(e=>`<label class="chk ${i.includes(e)?`on`:``}"><input type="checkbox" data-sub="${e}"${i.includes(e)?` checked`:``}>${h(b(e))}</label>`).join(``)}</div></div>
  ${i.length?`<div class="f"><span>${m(`المعلم المسؤول عن كل مادة (اختياري — يُطلب منه اختبار المادة ومذكرتها لهذا الطالب، ويظهر في تقرير غير المستلم)`,`Teacher responsible for each subject (optional — asked for this student’s exam and notes in the subject, and shown in the Not Received report)`)}</span><div class="fg">${i.map(e=>H(b(e),`<select data-rt="${e}"><option value="">${m(`غير محدد`,`Not set`)}</option>${Ee().map(t=>kt(t.name,t.name,a[e]||``)).join(``)}</select>`)).join(``)}</div></div>`:``}
  <div class="row">${G(`reqSave`,m(`حفظ المتطلبات`,`Save requirements`),{cls:`p`,ic:`check`})}</div>`:``}</div>
  <div class="row sp"><h2>${m(`حالة الاختبارات لكل طالب`,`Exam status per student`)}</h2><span class="bd c-blue">${m(`إجمالي الاختبارات المطلوبة لجميع الطلاب: `,`Total exams required for all students: `)}${o}</span></div>
  ${W([m(`اسم الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`الفصل`,`Semester`),m(`المواد المطلوبة`,`Required subjects`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`المستلم`,`Received`),m(`قيد المراجعة`,`Under review`),m(`يحتاج تعديل`,`Needs revision`),m(`جاهز للتسليم`,`Ready`),m(`المتبقي`,`Remaining`),m(`الإجراءات`,`Actions`)],s,m(`أضف الطلاب أولًا من قسم «الطلاب وأولياء الأمور».`,`Add students first under “Students & Parents”.`))}`};function En(e){let t=mt(e,M(),N())||{};A.f.rs=e,A.rsubs=[...t.subjects||[]],A.rteach={...t.teachers||{}}}z.reqEdit=e=>{En(e.sid),$(),window.scrollTo(0,0)};async function Dn(e,t,n,r,i,a){await L(`reqsSave`,{sid:e,year:t,sem:n,subjects:r,teachers:i||{},note:a||``})}z.reqSave=async()=>{let e=V(`rs`);if(e)try{await Dn(e,M(),N(),A.rsubs||[],A.rteach),q(`تم حفظ المتطلبات. عدد الاختبارات المطلوبة لهذا الطالب: ${(A.rsubs||[]).length}`,`Requirements saved. Exams required for this student: ${(A.rsubs||[]).length}`),A.f.rs=``,A.rsubs=[],A.rteach={},$()}catch(e){I(e)}},z.reqLog=e=>{let t=[...O.reqs.values()].filter(t=>t.studentId===e.sid).sort((e,t)=>e.id<t.id?1:-1);Y(()=>`${Z(m(`سجل متطلبات الطالب — `,`Requirement log — `)+F(e.sid))}${t.length?t.map(e=>`<h3>${h(e.year)} — ${h(S(e.sem))}</h3><p class="sm">${e.subjects.map(b).map(h).join(`، `)||`—`}</p><ul class="tl">${(e.log||[]).map(e=>`<li><div class="xs mut">${_(e.at)} — ${h(e.by)}</div><span class="sm">${e.added.length?m(`أضيف: `,`Added: `)+e.added.map(b).map(h).join(`، `):``} ${e.removed.length?m(` حُذف: `,` Removed: `)+e.removed.map(b).map(h).join(`، `):``}${!e.added.length&&!e.removed.length?m(`حفظ دون تغيير في المواد`,`Saved with no subject change`):``} ${h(e.note||``)}</span></li>`).join(``)}</ul>`).join(``):`<div class="empty">${m(`لا يوجد سجل بعد.`,`No log yet.`)}</div>`}`)},z.reqCopy=()=>{A.cp={y:M(),sem:N()===1?3:N()-1,m:null},N()===1&&(A.cp.y=se[Math.max(0,se.indexOf(M())-1)]),On(),Y(kn,!0)};function On(){A.cp.m={},P().forEach(e=>A.cp.m[e.id]=[...ht(e.id,A.cp.y,A.cp.sem)])}function kn(){let e=A.cp;return`${Z(m(`نسخ المتطلبات إلى `,`Copy requirements into `)+S(N())+` `+M())}<div class="row"><label class="row sm">${m(`من العام`,`From year`)}<select data-cp="y" style="width:auto">${se.map(t=>kt(t,t,e.y)).join(``)}</select></label><label class="row sm">${m(`الفصل`,`Semester`)}<select data-cp="sem" style="width:auto">${[1,2,3].map(t=>kt(t,S(t),e.sem)).join(``)}</select></label></div><p class="sm mut">${m(`عدّل الاختيارات قبل الحفظ. الحفظ يستبدل متطلبات الفصل الحالي للطلاب الظاهرين.`,`Adjust the ticks before saving. Saving replaces the current semester’s requirements for the students shown.`)}</p><div class="tw"><table><thead><tr><th>${m(`الطالب`,`Student`)}</th>${v.map(e=>`<th class="n">${h(b(e))}</th>`).join(``)}</tr></thead><tbody>${P().map(t=>`<tr><td>${h(t.name)}</td>${v.map(n=>`<td class="n"><input type="checkbox" data-cps="${t.id}" data-k="${n}"${(e.m[t.id]||[]).includes(n)?` checked`:``}></td>`).join(``)}</tr>`).join(``)}</tbody></table></div><div class="row" style="justify-content:flex-end">${G(`close`,m(`إلغاء`,`Cancel`))}${G(`copySave`,m(`حفظ في الفصل الحالي`,`Save into current semester`),{cls:`p`})}</div>`}z.copySave=async()=>{try{let e=e=>v.filter(t=>e.includes(t)).join();for(let t of P()){let n=A.cp.m[t.id]||[];e(n)!==e(ht(t.id,M(),N()))&&await Dn(t.id,M(),N(),n,(mt(t.id,A.cp.y,A.cp.sem)||{}).teachers,m(`نسخ من ${S(A.cp.sem)} ${A.cp.y}`,`Copied from ${S(A.cp.sem)} ${A.cp.y}`))}Gt(),q(`تم نسخ المتطلبات وحفظها.`,`Requirements copied and saved.`),$()}catch(e){I(e)}},z.stuFiles=e=>{A.sf=e.sid,Y(()=>{let e=De(A.sf),t=_t(e,M(),N());return`${Z(m(`اختبارات الطالب — `,`Student exams — `)+e.name+` — `+S(N()))}${W([m(`المادة`,`Subject`),m(`المعلم`,`Teacher`),m(`الملف`,`File`),m(`الحالة`,`Status`),m(`الإجراءات`,`Actions`)],t.items.map(t=>t.exam?[h(b(t.subject)),h(t.exam.teacher),h(ft(t.exam).file.name),E(de,t.status),`<div class="row">${nn(ft(t.exam).file)}${G(`examDel`,m(`حذف الاختبار`,`Delete exam`),{cls:`s d`,ic:`trash`,d:{id:t.exam.id}})}</div>`]:[h(b(t.subject)),h(yt(e,t.subject,M(),N())||`—`),`—`,`<span class="bd c-gray">${m(`لم يُرفع`,`Not uploaded`)}</span>`,``]),m(`لم تُحدد مواد مطلوبة لهذا الطالب في هذا الفصل.`,`No required subjects set for this student this semester.`))}<p class="xs mut">${m(`حذف الاختبار يزيله من جميع القوائم والتقارير لكل الطلاب الذين يغطيهم، ويُشعر المعلم.`,`Deleting an exam removes it from every list and report for all students it covers, and notifies the teacher.`)}</p>`},!0)},z.examDel=e=>Q(m(`حذف هذا الاختبار المرفوع؟ سيُزال من القوائم والتقارير.`,`Delete this uploaded exam? It will be removed from lists and reports.`),async()=>{await L(`examDel`,{id:e.id}),q(`حُذف الاختبار.`,`Exam deleted.`),e.from===`rev`?Gt():X()},m(`حذف`,`Delete`));function An(e){let t={sem:[m(`الفصل`,`Semester`),[[``,m(`كل الفصول`,`All semesters`)],...U.sem()]],subject:[m(`المادة`,`Subject`),[[``,m(`كل المواد`,`All subjects`)],...U.subj()]],teacher:[m(`المعلم`,`Teacher`),[[``,m(`كل المعلمين`,`All teachers`)],...[...new Set([...O.exams.values(),...O.schedules.values()].map(e=>e.teacher))].sort().map(e=>[e,e])]],student:[m(`الطالب`,`Student`),[[``,m(`كل الطلاب`,`All students`)],...U.stu()]],grade:[m(`الصف`,`Grade`),[[``,m(`كل الصفوف`,`All grades`)],...U.grade()]],section:[m(`الشعبة`,`Section`),[[``,m(`كل الشعب`,`All sections`)],...U.sec()]],status:[m(`الحالة`,`Status`),[[``,m(`كل الحالات`,`All statuses`)],...[`awaiting`,`received`,`review`,`revision`,`ready`].map(e=>[e,T(de,e)])]],year:[m(`العام الدراسي`,`Academic year`),[...e.includes(`allyears`)?[[`all`,m(`كل الأعوام`,`All years`)]]:[],...U.year()]]};return`<div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${e.filter(e=>t[e]).map(e=>H(t[e][0],`<select data-f="q_${e}" data-re="1">${t[e][1].map(([t,n])=>kt(t,n,e===`year`?V(`q_year`,M()):e===`status`?V(`q_status`,A.st&&A.st!==`all`?A.st:``):V(`q_`+e))).join(``)}</select>`)).join(``)}</div></div>`}function jn(e){let t=V(`q_year`,M()),n=e||V(`q_status`,A.st&&A.st!==`all`?A.st:``),r=e=>V(`q_`+e);return pt(t===`all`?null:t,r(`sem`)).filter(e=>(!r(`subject`)||e.subject===r(`subject`))&&(!r(`teacher`)||e.teacher===r(`teacher`))&&(!r(`grade`)||+e.grade==+r(`grade`))&&(!r(`section`)||+e.section==+r(`section`))&&(!n||(n===`revision`?[`revision`,`resub`].includes(R(e)):R(e)===n))&&(!r(`student`)||vt(e).some(e=>e.id===r(`student`)))).sort((e,t)=>e.at<t.at?1:-1)}B.s.review=()=>`${K(`مراجعة اختبارات نهاية الفصول | Final Exam Review`,`Final Exam Review | مراجعة اختبارات نهاية الفصول`)}${An([`year`,`sem`,`subject`,`teacher`,`grade`,`section`,`status`])}
  ${W([m(`اسم المعلم`,`Teacher`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`الفصل الدراسي`,`Semester`),m(`تاريخ الرفع`,`Uploaded`),m(`اسم الملف`,`File name`),m(`الطلاب الذين ينطبق عليهم`,`Students it applies to`),m(`الحالة`,`Status`),``],jn().map(e=>{let t=vt(e);return[h(e.teacher),h(b(e.subject)),h(Oe(e)),h(S(e.sem)),_(ft(e).at),h(ft(e).file.name)+(e.versions.length>1?` <span class="bd c-gray">${m(`نسخة `,`v`)}${e.versions.length}</span>`:``),t.length?t.map(e=>h(e.name)).join(`، `):`<span class="mut">${m(`لا يوجد طالب مطلوب منه هذه المادة في هذه الشعبة`,`No student in this section requires this subject`)}</span>`,E(de,R(e)),`<div class="row">${G(`examOpen`,m(`فتح ومراجعة`,`Open and review`),{cls:`s p`,ic:`eye`,d:{id:e.id}})}${G(`examDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id,from:`tbl`}})}</div>`]}),m(`لا توجد اختبارات مطابقة.`,`No matching exams.`))}`,z.examOpen=e=>{let t=O.exams.get(e.id);if(!t||t.deleted)return J(`هذا الاختبار غير موجود.`,`This exam no longer exists.`);A.xid=e.id,A.f.xcomment=``,A.xneed=!1,A.pv=ft(t).file,Y(Mn,!0),Ke(A.pv,`pv`)};function Mn(){let e=O.exams.get(A.xid),t=R(e),n=ft(e).file,r=vt(e);return`${Z(b(e.subject)+` — `+S(e.sem)+` — `+Oe(e))}
  <div class="row sp"><div class="sm"><span class="b">${h(e.teacher)}</span> — ${_(ft(e).at)} — ${m(`النسخة`,`Version`)} ${e.versions.length}<br>${Ht(n)}</div><div class="row">${E(de,t)}${G(`dl`,m(`تنزيل`,`Download`),{cls:`s`,ic:`dl`})}${G(`examDel`,m(`حذف الاختبار`,`Delete exam`),{cls:`s d`,ic:`trash`,d:{id:e.id,from:`rev`}})}</div></div>
  <p class="sm"><span class="mut">${m(`ينطبق على: `,`Applies to: `)}</span>${r.map(e=>h(e.name)).join(`، `)||m(`لا أحد وفق قائمة المتطلبات`,`nobody, per the requirements list`)}</p>
  <div class="pv" id="pv"></div>
  <div class="col" style="gap:8px"><h3>${m(`تغيير حالة المراجعة`,`Change review status`)}</h3>
  <div class="row">${G(`xset`,m(`تم الاستلام | Received`,`Received`),{d:{st:`received`}})}${G(`xset`,m(`قيد المراجعة | Under Review`,`Under Review`),{d:{st:`review`}})}${G(`xneed`,m(`طلب التعديل | Revision Required`,`Revision Required`),{cls:`d`})}${G(`xset`,m(`جاهز للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs Submission`),{cls:`p`,d:{st:`ready`}})}</div>
  <p class="xs mut">${m(`«تم الاستلام» تأكيد استلام فقط. «جاهز للتسليم» لا يعني اعتماد الشؤون الأكاديمية النهائي.`,`“Received” only confirms receipt. “Ready for submission” is not final approval by Academic Affairs.`)}</p>
  <div id="xneed" ${A.xneed?``:`hidden`}>${H(m(`الملاحظات والتعديلات المطلوبة (إلزامي)`,`Required comments and changes (mandatory)`),Mt(`xcomment`))}<div class="row" style="margin-top:8px">${G(`xset`,m(`إرسال طلب التعديل للمعلم`,`Send revision request to teacher`),{cls:`p`,d:{st:`revision`}})}</div></div></div>
  <h3>${m(`سجل مراجعة الاختبار`,`Exam review history`)}</h3>${mn(e)}`}z.xneed=()=>{A.xneed=!0;let e=te(`#xneed`);if(e){e.hidden=!1;let t=e.querySelector(`textarea`);t&&t.focus()}},z.xset=async e=>{let t=O.exams.get(A.xid),n=e.st,r=n===`revision`?String(A.f.xcomment||``).trim():``;if(n===`revision`&&r.length<3)return J(`اكتب الملاحظات والتعديلات المطلوبة قبل الإرسال.`,`Write the required comments and changes before sending.`);try{await L(`xset`,{id:t.id,st:n,comment:r}),Gt(),q(`تم تحديث حالة الاختبار وإشعار المعلم.`,`Exam status updated and the teacher was notified.`),$()}catch(e){I(e)}},B.s.memos=()=>{if(!It())return Lt([`مذكرات الطلاب`,`Student Notes`],m(`اضغط لمراجعة واعتماد مذكرات هذا الفصل`,`Tap to review and approve this semester’s notes`));let e=M(),t=N(),n=0,r=0;return P().forEach(i=>_n(i.id,e).forEach(a=>{n++,hn(i.id,a,e,t)&&r++})),`${K(`مذكرات الطلاب`,`Student Notes`,m(`المذكرات فصلية. الأخضر: تم الرفع. الأزرق: معتمدة ومتاحة لولي الأمر. اضغط المادة للمعاينة والاعتماد.`,`Notes are per semester. Green: uploaded. Blue: approved and shared with the parent. Tap a subject to preview and approve.`))}<div class="row sp">${Pt()}<div class="row"><span class="bd c-green">${m(`مذكرات مرفوعة من المطلوب: `,`Required notes uploaded: `)}${r} / ${n}</span>${G(`mreqOpen`,m(`تحديد المذكرات المطلوبة لكل طالب`,`Set required notes per student`),{cls:`p`,ic:`check`})}</div></div>${Rt()}${bn(`memoOpen`)}`},z.mreqOpen=()=>{let e=M();A.mq={},P().forEach(t=>A.mq[t.id]=[..._n(t.id,e)]),Y(()=>`${Z(m(`المذكرات المطلوبة لكل طالب — `,`Required notes per student — `)+M())}<p class="sm mut">${m(`ضع علامة على المواد المطلوب رفع مذكرة لها لكل طالب. التحديد واحد للعام ويُطبَّق على الفصول الثلاثة: تُطلب مذكرة لكل مادة محددة في كل فصل. يظهر لمعلم التعليم العام المواد المحددة فقط.`,`Tick the subjects that need notes for each student. The choice is set once for the year and applies to all three semesters: a note is required for each ticked subject every semester. General education teachers see only the ticked subjects.`)}</p><div class="tw"><table><thead><tr><th>${m(`الطالب`,`Student`)}</th>${v.map(e=>`<th class="n">${h(b(e))}</th>`).join(``)}<th class="n">${m(`العدد`,`Count`)}</th></tr></thead><tbody>${P().map(e=>`<tr><td>${h(e.name)}<div class="xs mut">${h(x(e.grade,e.section))}</div></td>${v.map(t=>`<td class="n"><input type="checkbox" data-mq="${e.id}" data-k="${t}"${A.mq[e.id].includes(t)?` checked`:``}></td>`).join(``)}<td class="n b" id="mqc_${e.id}">${A.mq[e.id].length}</td></tr>`).join(``)}</tbody></table></div><div class="row" style="justify-content:flex-end">${G(`close`,m(`إلغاء`,`Cancel`))}${G(`mreqSave`,m(`حفظ`,`Save`),{cls:`p`})}</div>`,!0)},z.mreqSave=async()=>{let e=M();try{let t={};for(let e of P())t[e.id]=v.filter(t=>(A.mq[e.id]||[]).includes(t));await L(`mreqSave`,{year:e,map:t}),Gt(),q(`تم حفظ المذكرات المطلوبة.`,`Required notes saved.`),$()}catch(e){I(e)}},z.memoApprove=async()=>{let{sid:e,sj:t,sem:n}=A.memo,r=(hn(e,t,M(),n)||{}).id,i=(O.mrev.get(r)||{}).approved;try{await L(`memoApprove`,{id:r,on:!i}),X(),$()}catch(e){I(e)}};let Nn=()=>{let e;do e=String(Math.floor(1e5+Math.random()*9e5));while(P().some(t=>t.parentCode===e));return e};B.s.students=()=>`${K(`الطلاب وأولياء الأمور`,`Students & Parents`,m(`رمز الدخول يربط ولي الأمر بأبنائه؛ استخدم الرمز نفسه للإخوة.`,`The access code links a parent to their children; use the same code for siblings.`))}
  <div class="row">${G(`stuForm`,m(`إضافة طالب`,`Add student`),{cls:`p`,ic:`plus`})}</div>
  ${W([m(`اسم الطالب`,`Student`),m(`الصف`,`Grade`),m(`الشعبة`,`Section`),m(`ولي الأمر`,`Parent`),m(`رمز دخول ولي الأمر`,`Parent access code`),m(`الإجراءات`,`Actions`)],P().map(e=>[`<span class="b">${h(e.name)}</span>`,h(ce(e.grade)),+e.section?e.section:`<span class="bd c-red">${m(`غير محددة`,`Not set`)}</span>`,h(e.parentName||`—`),e.parentCode?`<span class="ltr b">${h(e.parentCode)}</span>`:`<span class="mut">${m(`لم يُصدر`,`Not issued`)}</span>`,`<div class="row">${G(`stuForm`,m(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{id:e.id}})}${G(`stuDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),m(`لا يوجد طلاب. أضف أول طالب.`,`No students. Add the first one.`))}`,z.stuForm=e=>{let t=e.id?De(e.id):null;A.sid=e.id||null,A.f={...A.f,sn:t?t.name:``,sg:t?t.grade:``,ss:t&&t.section||``,spn:t&&t.parentName||``,spc:t&&t.parentCode||``},Y(()=>`${Z(A.sid?m(`تعديل بيانات الطالب`,`Edit student`):m(`إضافة طالب`,`Add student`))}<div class="fg">${H(m(`اسم الطالب`,`Student name`),jt(`sn`),`w`)}${H(m(`الصف`,`Grade`),At(`sg`,U.grade()))}${H(m(`الشعبة`,`Section`),At(`ss`,U.sec(),{ph:m(`غير محددة`,`Not set`)}))}${H(m(`اسم ولي الأمر`,`Parent name`),jt(`spn`))}${H(m(`رمز دخول ولي الأمر`,`Parent access code`),`<div class="row" style="flex-wrap:nowrap"><input type="text" class="ltr" data-f="spc" value="${h(V(`spc`))}">${G(`stuCode`,m(`توليد`,`Generate`),{cls:`s`})}</div>`)}</div><div class="row" style="justify-content:flex-end">${G(`close`,m(`إلغاء`,`Cancel`))}${G(`stuSave`,m(`حفظ`,`Save`),{cls:`p`})}</div>`)},z.stuCode=()=>{A.f.spc=Nn(),X()},z.stuSave=async()=>{let e=A.f,t=String(e.sn||``).trim();if(t.length<3||!e.sg)return J(`اكتب اسم الطالب واختر الصف.`,`Type the student name and choose the grade.`);try{await L(`stuSave`,{...A.sid?{id:A.sid}:{},name:t,grade:+e.sg,section:+e.ss||0,parentName:String(e.spn||``).trim(),parentCode:String(e.spc||``).trim()}),Gt(),q(`تم حفظ بيانات الطالب.`,`Student saved.`),$()}catch(e){I(e)}},z.stuDel=e=>Q(m(`حذف الطالب «${F(e.id)}» من القوائم؟ تبقى سجلاته السابقة محفوظة في الأرشيف.`,`Remove “${F(e.id)}” from the lists? Earlier records stay in the archive.`),async()=>{await L(`stuDel`,{id:e.id}),q(`حُذف الطالب من القوائم.`,`Student removed from the lists.`)},m(`حذف`,`Delete`)),B.s.teachers=()=>`${K(`المعلمون`,`Teachers`,m(`تظهر هذه الأسماء في قائمة الدخول وفي قوائم المنصة.`,`These names appear in the sign-in list and across the platform.`))}
  <div class="card"><div class="fg">${H(m(`اسم المعلم`,`Teacher name`),jt(`tn`))}${H(m(`التخصص`,`Subject`),jt(`ts`))}<div class="f"><span>&nbsp;</span>${G(`tAdd`,m(`إضافة معلم`,`Add teacher`),{cls:`p`,ic:`plus`})}</div></div></div>
  ${W([m(`اسم المعلم`,`Teacher`),m(`التخصص`,`Subject`),``],Ee().map(e=>[h(e.name),h(e.subject||`—`),G(`tDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})]),m(`لا يوجد معلمون في القائمة.`,`No teachers in the list.`))}`,z.tAdd=async()=>{let e=String(V(`tn`)).trim().replace(/\s+/g,` `);if(e.length<3)return J(`اكتب اسم المعلم.`,`Type the teacher name.`);if(Ee().some(t=>t.name===e))return J(`هذا الاسم موجود في القائمة.`,`This name is already in the list.`);try{await L(`tAdd`,{name:e,subject:String(V(`ts`)).trim()}),A.f.tn=``,A.f.ts=``,q(`أضيف المعلم.`,`Teacher added.`),$()}catch(e){I(e)}},z.tDel=e=>Q(m(`حذف «${(O.teachers.get(e.id)||{}).name}» من قائمة المعلمين؟ تبقى اختباراته السابقة محفوظة.`,`Remove “${(O.teachers.get(e.id)||{}).name}” from the teacher list? Their earlier exams stay saved.`),async()=>{await L(`tDel`,{id:e.id})},m(`حذف`,`Delete`)),B.s.settings=()=>`${K(`الإعدادات`,`Settings`)}${Wn()}${c?``:`<div class="card col"><h2>${m(`رمز دخول معلمي التعليم العام`,`General education teacher sign-in code`)}</h2><p class="sm mut">${m(`رمز موحد يكتبه كل معلم مع اسمه عند الدخول. عند تغييره يُطلب من جميع المعلمين الدخول من جديد بالرمز الجديد.`,`One shared code every teacher types with their name to sign in. Changing it signs every teacher out until they use the new code.`)}</p><div class="fg">${H(m(`الرمز الجديد (4 إلى 12 رقمًا)`,`New code (4 to 12 digits)`),`<input type="text" inputmode="numeric" class="ltr" data-f="tcn" autocomplete="off" value="${h(V(`tcn`))}">`)}<div class="f"><span>&nbsp;</span>${G(`tcodeSet`,m(`حفظ الرمز`,`Save code`),{cls:`p`,ic:`check`})}</div></div></div>`}${c?`<div class="card col"><h2>${m(`كلمة مرور معلمي التربية الخاصة`,`Special education password`)}</h2><div class="fg">${H(m(`كلمة المرور الحالية`,`Current password`),`<input type="password" class="ltr" data-f="pwo" autocomplete="off" value="${h(V(`pwo`))}">`)}${H(m(`كلمة المرور الجديدة (6 أحرف على الأقل)`,`New password (at least 6 characters)`),`<input type="password" class="ltr" data-f="pwn" autocomplete="off" value="${h(V(`pwn`))}">`)}<div class="f"><span>&nbsp;</span>${G(`pwChange`,m(`تغيير كلمة المرور`,`Change password`),{cls:`p`})}</div></div></div>`:``}
  <div class="card col"><h2>${m(`العام والفصل الدراسي الحالي`,`Current academic year and semester`)}</h2><p class="sm mut">${m(`يحددان ما يظهر افتراضيًا لجميع المستخدمين، وما يراه ولي الأمر من أنشطة واستبيان.`,`These set what everyone sees by default, and which activities and survey parents see.`)}</p><div class="fg">${H(m(`العام الدراسي`,`Academic year`),At(`cy`,U.year(),{val:V(`cy`,we()),ph:!1}))}${(()=>{let e=O.settings.get(`main`)||{},t=A.f.cauto==null?e.auto!==!1:A.f.cauto;return`${H(m(`الفصل الدراسي`,`Semester`),t?`<input type="text" value="${h(S(Te())+` — `+m(`تلقائي`,`automatic`))}" disabled>`:At(`cs`,U.sem(),{val:V(`cs`,e.manualSem||Te()),ph:!1}))}</div>
  <label class="chk ${t?`on`:``}"><input type="checkbox" data-cauto="1"${t?` checked`:``}>${m(`تحديد الفصل الحالي تلقائيًا حسب التقويم الأكاديمي`,`Set the current semester automatically from the academic calendar`)}</label>
  <p class="xs mut">${m(`التقويم الأكاديمي 2026-2027: الفصل الأول من 24 أغسطس 2026، والثاني من 4 يناير 2027، والثالث من 12 أبريل 2027. ألغِ التحديد لاختيار الفصل يدويًا؛ يبقى اختيارك حتى تغيّره أو تعيد التحديد التلقائي.`,`Academic calendar 2026-2027: first semester from 24 August 2026, second from 4 January 2027, third from 12 April 2027. Untick to choose the semester by hand; your choice stays until you change it or turn automatic back on.`)}</p>`})()}<div class="row">${G(`setSave`,m(`حفظ`,`Save`),{cls:`p`})}</div></div>
  <div class="card col"><h2>${m(`التنبيه الصوتي والنطق`,`Sound and voice alerts`)}</h2><div class="row"><label class="chk ${j.sound?`on`:``}"><input type="checkbox" data-pref="sound"${j.sound?` checked`:``}>${m(`نغمة التنبيه`,`Alert chime`)}</label><label class="chk ${j.voice?`on`:``}"><input type="checkbox" data-pref="voice"${j.voice?` checked`:``}>${m(`النطق الصوتي للإشعار`,`Read notifications aloud`)}</label>${G(`testSnd`,m(`تجربة الصوت`,`Test sound`),{ic:`snd`})}</div><p class="xs mut">${m(`يعمل الصوت بعد أول ضغطة داخل المنصة، ويتبع إعدادات المتصفح والجهاز.`,`Sound works after your first tap in the platform and follows browser and device settings.`)}</p></div>
  <div class="card col" style="border-color:var(--red)"><h2>${m(`بدء التشغيل الفعلي: حذف بيانات التجربة`,`Going live: delete test data`)}</h2><p class="sm mut">${m(`يحذف كل ما أُدخل أثناء التجربة ويُبقي أسماء الطلاب والمعلمين ورموز أولياء الأمور والإعدادات. استخدمه مرة واحدة قبل مشاركة المنصة مع المعلمين.`,`Deletes everything entered while testing and keeps student and teacher names, parent codes and settings. Use it once before sharing the platform with teachers.`)}</p><div class="fg">${Ln(`wpw`)}<div class="f"><span>&nbsp;</span>${G(`wipe`,m(`حذف كل بيانات التجربة`,`Delete all test data`),{cls:`d`,ic:`trash`})}</div></div></div>`,z.tcodeSet=()=>{let e=String(V(`tcn`)||``).trim();if(!/^\d{4,12}$/.test(e))return J(`الرمز من 4 إلى 12 رقمًا.`,`The code must be 4 to 12 digits.`);Q(m(`تغيير رمز دخول المعلمين؟ سيُطلب من جميع المعلمين الدخول من جديد بالرمز الجديد.`,`Change the teacher sign-in code? Every teacher will need to sign in again with the new code.`),async()=>{await L(`tcodeSet`,{code:e}),A.f.tcn=``,q(`تم تغيير رمز دخول المعلمين.`,`The teacher sign-in code was changed.`),$()},m(`تغيير`,`Change`))},z.pwChange=async()=>{try{await L(`pwChange`,{old:String(V(`pwo`)),password:String(V(`pwn`))}),A.f.pwo=``,A.f.pwn=``,q(`تم تغيير كلمة المرور.`,`The password was changed.`),$()}catch(e){I(e)}},z.setSave=async()=>{let e=O.settings.get(`main`)||{},t=A.f.cauto==null?e.auto!==!1:!!A.f.cauto;try{await L(`setSave`,{year:V(`cy`,we()),sem:+V(`cs`,e.manualSem||Te()),auto:t}),A.f.cauto=null,A.year=null,A.sem=null,q(`تم حفظ الإعدادات.`,`Settings saved.`),$()}catch(e){I(e)}},z.memoDel=()=>{let{sid:e,sj:t,sem:n}=A.memo,r=(hn(e,t,M(),n)||{}).id;Q(m(`حذف مذكرة ${b(t)} للطالب ${F(e)} بجميع نسخها نهائيًا؟`,`Permanently delete the ${b(t)} notes for ${F(e)}, with all versions?`),async()=>{await L(`memoDel`,{id:r}),q(`حُذفت المذكرة.`,`Notes deleted.`),X()},m(`حذف`,`Delete`))},z.wipe=()=>{let e=String(V(`wpw`));if(!e)return J(`اكتب رمز الحماية الصحيح لتأكيد الحذف.`,`Type the correct security code to confirm.`);Q(m(`سيُحذف نهائيًا كل ما أُدخل للتجربة: الجدولات، الاختبارات، المذكرات، طلبات الدعم، متطلبات الطلاب، الأنشطة والمشاركات، الاستبيانات، الإشعارات وسجل الإنجاز. تبقى أسماء الطلاب والمعلمين والإعدادات. لا يمكن التراجع.`,`Everything entered while testing will be permanently deleted: schedules, exams, notes, support requests, student requirements, activities and submissions, surveys, notifications and the achievement log. Student and teacher names and settings are kept. This cannot be undone.`),async()=>{Ut(m(`جارٍ حذف بيانات التجربة…`,`Deleting test data…`),``,null,15e3),await L(`wipe`,{password:e}),A.f.wpw=``,ct=new Set,q(`تم حذف جميع بيانات التجربة. المنصة جاهزة للتشغيل الفعلي.`,`All test data was deleted. The platform is ready for real use.`)},m(`حذف كل بيانات التجربة`,`Delete all test data`))},z.testSnd=()=>{Ye(),Xe(2),Ze(m(`هذا اختبار للتنبيه الصوتي في منصة دعم`,`This is a test of the Daam voice alert`))};let Pn={req:[`طلبات الدعم الفوري`,`Instant support requests`],sched:[`جدولات الاختبارات`,`Exam schedules`],exam:[`مراجعة الاختبارات`,`Exam review`],reqs:[`متطلبات الطلاب`,`Student requirements`],memo:[`مذكرات الطلاب`,`Student notes`],parent:[`أولياء الأمور`,`Parents`],admin:[`إدارة البيانات`,`Data management`]},Fn={req_status:`req`,req_del:`req`,sched_status:`sched`,exam_status:`exam`,exam_del:`exam`,req_save:`reqs`,req_bulk:`reqs`,memo_approve:`memo`,memo_del:`memo`,mreq_save:`memo`,act_del:`parent`,sub_del:`parent`,act_save:`parent`,act_review:`parent`,survey_save:`parent`,survey_reopen:`parent`,remind:`parent`,stu_save:`admin`,stu_del:`admin`,t_add:`admin`,t_del:`admin`,settings:`admin`,arch_del:`admin`,arch_bulk:`admin`,wipe:`admin`,pw_set:`admin`,pw_change:`admin`,template_set:`admin`,part_set:`req`,part_del:`req`,prompt_save:`admin`,tcode:`admin`};function In(e){let t=e.p||{},n=t.subject?b(t.subject):``,r=t.grade?x(t.grade,t.section):``,i=t.student?F(t.student):``,a=t.sem?S(t.sem):``;switch(e.type){case`req_status`:return m(`${T(w,t.rt)} للطالب ${i} (طلب ${t.teacher}): ${T(pe,t.status)}`,`${T(w,t.rt)} for ${i} (requested by ${t.teacher}): ${T(pe,t.status)}`)+(t.action?m(` — الإجراء: `,` — Action: `)+t.action:``)+(t.outcome?m(` — النتيجة: `,` — Outcome: `)+t.outcome:``);case`req_del`:return m(`حذف طلب ${T(w,t.rt)} للطالب ${i} (طلب ${t.teacher})`,`Deleted the ${T(w,t.rt)} request for ${i} (requested by ${t.teacher})`);case`sched_status`:return m(`جدولة ${C(t.xt)} في ${n} — ${r} (${t.teacher}): ${T(fe,t.status)}`,`Schedule for ${C(t.xt)} in ${n} — ${r} (${t.teacher}): ${T(fe,t.status)}`);case`exam_status`:return m(`اختبار ${n} — ${a} — ${r} (${t.teacher}): ${T(de,t.status)}`,`${n} exam — ${a} — ${r} (${t.teacher}): ${T(de,t.status)}`)+(t.comment?m(` — الملاحظات: `,` — Comments: `)+t.comment:``);case`exam_del`:return m(`حذف اختبار ${n} — ${a} — ${r} (${t.teacher})`,`Deleted the ${n} exam — ${a} — ${r} (${t.teacher})`);case`req_save`:return m(`تحديد متطلبات الطالب ${i} — ${a} ${t.year}: ${t.n} اختبارات مطلوبة`,`Set requirements for ${i} — ${a} ${t.year}: ${t.n} exams required`);case`req_bulk`:return t.what===`teachers_clear`?m(`إلغاء إسناد المعلمين من الجدول المدرسي: يرفع كل معلم اختبارات طلابه بنفسه`,`Cleared the teachers assigned from the timetable: each teacher uploads their own students’ exams`):t.what===`teachers`?m(`تحديد المعلم المسؤول عن كل اختبار مطلوب من الجدول المدرسي (الصفوف 1–10)`,`Set the responsible teacher for each required exam from the school timetable (grades 1–10)`):m(`تحديد الاختبارات المطلوبة لطلاب الصفوف 1–10 (الفصول الثلاثة) — ${t.year}: ${t.n} اختبارًا مطلوبًا`,`Set required exams for grades 1–10 (all three semesters) — ${t.year}: ${t.n} exams required`);case`memo_approve`:return t.on?m(`اعتماد مذكرة ${n} للطالب ${i} وإتاحتها لولي الأمر`,`Approved ${n} notes for ${i} and shared them with the parent`):m(`إلغاء اعتماد مذكرة ${n} للطالب ${i}`,`Withdrew approval of ${n} notes for ${i}`);case`mreq_save`:return m(`تحديد المذكرات المطلوبة للطلاب — ${t.year}: ${t.n} مذكرة مطلوبة`,`Set required notes for students — ${t.year}: ${t.n} notes required`);case`memo_del`:return m(`حذف مذكرة ${n} للطالب ${i}`,`Deleted ${n} notes for ${i}`);case`act_del`:return m(`حذف نشاط أسري: `,`Deleted family activity: `)+t.title;case`sub_del`:return m(`حذف مشاركة ولي أمر الطالب ${i} في نشاط «${t.title}»`,`Deleted the submission from the parent of ${i} for “${t.title}”`);case`act_save`:return(t.edit?m(`تعديل نشاط أسري: `,`Edited family activity: `):m(`إضافة نشاط أسري: `,`Added family activity: `))+t.title+` — `+a;case`act_review`:return(t.status===`approved`?m(`اعتماد مشاركة ولي أمر الطالب `,`Approved the submission from the parent of `):m(`طلب استكمال من ولي أمر الطالب `,`Asked for completion from the parent of `))+i+m(` في نشاط «`,` for “`)+t.title+m(`»`,`”`);case`survey_save`:return m(`إعداد أو تحديث استبيان الرضا — ${a}`,`Prepared or updated the satisfaction survey — ${a}`);case`survey_reopen`:return m(`إعادة فتح الاستبيان لولي أمر الطالب ${i}`,`Reopened the survey for the parent of ${i}`);case`remind`:return m(`إرسال تذكير لولي أمر الطالب ${i}`,`Sent a reminder to the parent of ${i}`);case`stu_save`:return m(`إضافة أو تعديل بيانات الطالب `,`Added or edited student `)+t.name;case`stu_del`:return m(`حذف الطالب من القوائم: `,`Removed student from lists: `)+t.name;case`t_add`:return m(`إضافة معلم: `,`Added teacher: `)+t.name;case`t_del`:return m(`حذف معلم من القائمة: `,`Removed teacher from the list: `)+t.name;case`arch_del`:return t.kind===`exam`?m(`حذف نهائي من الأرشيف: اختبار ${n} — ${a} — ${r} (${t.teacher}) — ${t.year}`,`Permanently deleted from the archive: ${n} exam — ${a} — ${r} (${t.teacher}) — ${t.year}`):m(`حذف نهائي من الأرشيف: جدولة ${C(t.xt)} في ${n} — ${r} (${t.teacher}) بتاريخ ${g(t.date)}`,`Permanently deleted from the archive: ${C(t.xt)} schedule in ${n} — ${r} (${t.teacher}) on ${g(t.date)}`);case`arch_bulk`:return m(`حذف نتائج الأرشيف المعروضة: ${t.exams} اختبار و${t.schedules} جدولة`,`Deleted the archive results shown: ${t.exams} exam(s) and ${t.schedules} schedule(s)`);case`template_set`:return m(`تحديث ${Vn(t.key)}: ${t.name}`,`Updated the ${Vn(t.key)}: ${t.name}`);case`pw_set`:return m(`تحديد كلمة مرور معلمي التربية الخاصة`,`Set the special education password`);case`pw_change`:return m(`تغيير كلمة مرور معلمي التربية الخاصة`,`Changed the special education password`);case`wipe`:return m(`حذف بيانات التجربة قبل التشغيل الفعلي`,`Deleted the test data before going live`);case`part_set`:return m(`${t.status===`approved`?`اعتماد`:`اعتذار عن`} شراكة: ${nt(t.pt,t.title)} — ${i} (طلب ${t.teacher})`,`${t.status===`approved`?`Approved`:`Declined`} partnership: ${nt(t.pt,t.title)} — ${i} (requested by ${t.teacher})`);case`part_del`:return m(`حذف شراكة: ${nt(t.pt,t.title)} — ${i} (${t.teacher})`,`Deleted partnership: ${nt(t.pt,t.title)} — ${i} (${t.teacher})`);case`prompt_save`:return t.reset?m(`استعادة الأمر الأصلي لـ«أمر متطلبات منصة دعم»`,`Restored the original Daam requirements prompt`):m(`تحديث «أمر متطلبات منصة دعم» ونشره للمعلمين`,`Updated the Daam requirements prompt for teachers`);case`tcode`:return m(`تغيير رمز دخول معلمي التعليم العام`,`Changed the general education teacher sign-in code`);case`settings`:return t.auto?m(`تحديث العام الحالي: ${t.year} — الفصل تلقائي حسب التقويم الأكاديمي`,`Updated current year: ${t.year} — semester set automatically from the academic calendar`):m(`تحديث العام والفصل الحالي: ${t.year} — ${S(t.sem)}`,`Updated current year and semester: ${t.year} — ${S(t.sem)}`)}return e.type}let Ln=e=>H(m(`رمز الحماية للتأكيد`,`Security code to confirm`),`<input type="password" class="ltr" data-f="${e}" autocomplete="off" value="${h(V(e))}">`),Rn=()=>`<div class="row">${c?``:G(`repPrint`,m(`طباعة`,`Print`),{ic:`print`})}${G(`repXlsx`,m(`تنزيل Excel`,`Download Excel`),{ic:`dl`})}${G(`repPdf`,m(`تنزيل PDF`,`Download PDF`),{cls:`p`,ic:`dl`})}</div>`;Zt.t.push([`report`,`chart`,`تقريري`,`My Report`]);let zn=[{key:`iep`,ic:`form`,ar:`قالب الخطة التربوية الفردية`,en:`Individual Education Plan (IEP) template`,dAr:`يكتب فيه المعلم الخطة التربوية الفردية للطالب.`,dEn:`The teacher writes the student's individual education plan in this template.`,fmt:`Word`},{key:`exam`,ic:`file`,ar:`قالب الاختبار المعتمد`,en:`Approved exam template`,dAr:`القالب الرسمي لاختبار نهاية الفصل لطلبة أصحاب الهمم؛ يُستخدم كما هو دون تغيير تصميمه.`,dEn:`The official end-of-semester exam template for Students of Determination; use it as it is, without changing its design.`,fmt:`PowerPoint`}],Bn=[`docx`,`pptx`,`xlsx`,`pdf`],Vn=e=>{let t=zn.find(t=>t.key===e);return t?m(t.ar,t.en):e},Hn=e=>O.templates.get(e),Un=e=>`<p class="xs mut">${h(e.file.name)} — ${ie(e.file.size)} — ${m(`آخر تحديث: `,`Last updated: `)}${g(e.at)}${e.by?` — `+h(e.by):``}</p>`;Zt.t.push([`templates`,`file`,`القوالب المعتمدة`,`Approved Templates`]),B.t.templates=()=>`${K(`القوالب المعتمدة`,`Approved Templates`,m(`نزّل القالب وعدّل عليه في Word أو PowerPoint كما هو، دون تغيير تصميمه. يحدّث معلم التربية الخاصة هذه القوالب عند الحاجة، فنزّل أحدث نسخة في كل مرة.`,`Download the template and edit it in Word or PowerPoint as it is, without changing its design. The special education teacher updates these templates when needed, so download the latest version each time.`))}
  <div class="sgrid">${zn.map(e=>{let t=Hn(e.key);return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${D(e.ic)} ${h(m(e.ar,e.en))}</h3><span class="bd c-blue">${e.fmt}</span></div><p class="sm">${h(m(e.dAr,e.dEn))}</p>${t?Un(t)+`<div class="row">${G(`tplDl`,m(`تنزيل القالب`,`Download template`),{cls:`p`,ic:`dl`,d:{k:e.key}})}</div>`:`<p class="sm mut">${m(`لم يرفع معلم التربية الخاصة هذا القالب بعد.`,`The special education teacher has not uploaded this template yet.`)}</p>`}</div>`}).join(``)}</div>`,z.tplDl=async e=>{let t=Hn(e.k);if(t){Ut(m(`جارٍ تجهيز الملف…`,`Preparing the file…`));try{await We(t.file.name,await Ue(t.file))}catch(e){I(e)}}};let Wn=()=>`<div class="card col"><h2>${m(`القوالب المعتمدة لمعلمي التعليم العام`,`Approved templates for general education teachers`)}</h2><p class="sm mut">${m(`ما ترفعه هنا يظهر فورًا لجميع المعلمين في «القوالب المعتمدة» ويحل محل النسخة السابقة. الصيغ المسموحة: Word وPowerPoint وExcel وPDF حتى 20 ميجابايت.`,`What you upload here appears at once for every teacher under “Approved Templates” and replaces the previous version. Allowed formats: Word, PowerPoint, Excel and PDF, up to 20 MB.`)}</p>
  ${zn.map(e=>{let t=Hn(e.key);return`<div class="card col" style="gap:8px;padding:14px"><h3>${h(m(e.ar,e.en))}</h3>${t?Un(t)+`<div class="row">${G(`tplDl`,m(`تنزيل النسخة الحالية`,`Download current version`),{cls:`s`,ic:`dl`,d:{k:e.key}})}</div>`:`<p class="sm mut">${m(`لم يُرفع بعد.`,`Not uploaded yet.`)}</p>`}${Nt(`tpl_`+e.key,`.docx,.pptx,.xlsx,.pdf`,m(`اختر ملف القالب الجديد`,`Choose the new template file`))}<div class="row">${G(`tplUp`,A.tplBusy===e.key?m(`جارٍ الرفع…`,`Uploading…`):t?m(`استبدال القالب`,`Replace template`):m(`رفع القالب`,`Upload template`),{cls:`p`,ic:`up`,d:{k:e.key},dis:!!A.tplBusy})}</div></div>`}).join(``)}</div>`;z.tplUp=async e=>{let t=A.files[`tpl_`+e.k];if(!t)return J(`اختر ملف القالب أولًا.`,`Choose the template file first.`);A.tplBusy=e.k,$();try{let n=await He(t,Bn,`template`);await L(`templateSet`,{key:e.k,fileId:n}),A.files[`tpl_`+e.k]=null,q(`تم نشر القالب للمعلمين.`,`The template is now published for teachers.`)}catch(e){I(e)}A.tplBusy=null,$()},Zt.t.push([`prompt`,`copy`,`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`]);let Gn=()=>A.plang||p,Kn=()=>O.prompt&&O.prompt.get(`prompt`)||null,qn=e=>{let t=Kn();return t&&t[e]||(e===`ar`?`# أمر متطلبات منصة دعم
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
8. **في اختبارات مادة اللغة الإنجليزية فقط:** استبدل عبارة «الجزء الموضوعي» بكلمة **Reading**، وعبارة «الجزء المقالي» بكلمة **Writing**، في عناوين الشرائح وفي جدول الدرجات في الغلاف، دون أي تغيير آخر في القالب.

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

## اختبار نهاية الفصل في اللغة الإنجليزية

- استخدم صوراً تعليمية مناسبة عند الحاجة، خاصة في أسئلة المفردات والفهم والكتابة.
- الدرجات: **Reading = 75** و**Writing = 25**، والمجموع 100، ويظهر ذلك في جدول الدرجات في الغلاف بالمسميين Reading وWriting.
- عناوين الأجزاء في الشرائح: **Reading** بدل «الجزء: الموضوعي»، و**Writing** بدل «الجزء: المقالي»، دون أي تعديل آخر في القالب.
- نموذج الإجابة في الشريحة الأخيرة يذكر لكل سؤال قسمه (Reading أو Writing)، ولأسئلة الكتابة المفتوحة عناصر الإجابة المقبولة.

## الاختباران التكوينيان في اللغة الإنجليزية

- يتكون كل منهما أيضاً من **Reading** و**Writing** بنفس الأنماط أعلاه، مع قطعة قراءة قصيرة جداً خاصة بكل اختبار.
- الاختبار التكويني الأول يغطي النصف الأول من خطة الطالب، والثاني يغطي النصف الثاني.
- **20 سؤالاً أو مفردة، من 20 درجة**، لكل مفردة درجة واحدة: **Reading = 15** و**Writing = 5**.
- جدول الدرجات في الغلاف: Reading 15، Writing 5، والمجموع 20، وعناوين الشرائح Reading وWriting.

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
   - اختبار نهاية الفصل: الجزء الموضوعي 75، والجزء المقالي 25، والمجموع 100 (وفي اللغة الإنجليزية: Reading 75 وWriting 25).
   - الاختبار التكويني: الجزء الموضوعي 20، والمجموع 20 (وفي اللغة الإنجليزية: Reading 15 وWriting 5، والمجموع 20).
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
- وضوح الخط وحجمه.
- سهولة القراءة والطباعة.
- مناسبة حجم الملف للرفع على المنصة.

## مراجعة الاختبار:

- الالتزام بعدد الأسئلة المحدد للحلقة (أو للاختبار التكويني).
- الالتزام بأنواع الأسئلة المحددة (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر).
- الالتزام بنسبة 75% من الدرجات للاختيار من متعدد في اختبار نهاية الفصل (عدا مادة اللغة الإنجليزية: Reading 75 وWriting 25).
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
- لا تغير قالب الاختبار المعتمد.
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
8. **In English-subject exams only:** replace "الجزء الموضوعي" (objective part) with **Reading** and "الجزء المقالي" (written part) with **Writing**, in the slide headings and in the marks table on the cover, with no other change to the template.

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

## The English end-of-semester exam

- Use suitable educational pictures when needed, especially in vocabulary, comprehension and writing questions.
- Marks: **Reading = 75** and **Writing = 25**, total 100, shown in the cover marks table as Reading and Writing.
- Part headings on the slides: **Reading** instead of "الجزء: الموضوعي", and **Writing** instead of "الجزء: المقالي", with no other change to the template.
- The answer key on the last slide states each question's section (Reading or Writing) and, for open writing questions, the acceptable answer elements.

## English formative exams

- Each one is also made of **Reading** and **Writing** with the same patterns above, with its own very short reading passage.
- Formative exam 1 covers the first half of the student's plan, and formative exam 2 the second half.
- **20 questions or items, out of 20 marks**, one mark per item: **Reading = 15** and **Writing = 5**.
- Marks table on the cover: Reading 15, Writing 5, total 20; slide headings Reading and Writing.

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
   - End-of-semester exam: objective part 75, written part 25, total 100 (for English: Reading 75 and Writing 25).
   - Formative exam: objective part 20, total 20 (for English: Reading 15 and Writing 5, total 20).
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
- The font is clear and large enough.
- The notes are easy to read and print.
- The file size is suitable for uploading to the platform.

## Reviewing the exam:

- The number of questions set for the cycle (or for the formative exam) is respected.
- The question types set are respected (except English: see section 12).
- Multiple choice makes up 75% of the marks in the end-of-semester exam (except English: Reading 75 and Writing 25).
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
- Do not change the approved exam template.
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
`)},Jn=()=>qn(Gn()),Yn=()=>{let e=Kn();return e?`<p class="xs mut">${m(`آخر تحديث للأمر: `,`Prompt last updated: `)}${_(e.at)} — ${h(e.by)}</p>`:``},Xn=()=>`<div class="row">${G(`promptCopy`,m(`نسخ الأمر`,`Copy prompt`),{cls:`p`,ic:`copy`})}${G(`promptDl`,m(`تنزيل الأمر كملف`,`Download as a file`),{ic:`dl`})}</div>`,Zn=()=>{let e=[[`blue`,`file`,m(`الخطة التربوية الفردية`,`Individual Education Plan (IEP)`),m(`خطة الطالب للفصل الدراسي: الأهداف والمهارات المطلوب تدريسها وقياسها.`,`The student’s plan for the semester: the objectives and skills to teach and assess.`),``],[`green`,`book`,m(`كتاب المادة`,`Subject textbook`),m(`كتاب المادة للفصل الحالي، وهو المرجع لمحتوى المذكرة وأسئلة الاختبار.`,`The current semester’s textbook, the reference for the notes and the exam questions.`),``],[`amber`,`up`,m(`قالب الاختبار المعتمد`,`Approved exam template`),m(`ملف PowerPoint من «القوالب المعتمدة» في المنصة، يُستخدم كما هو دون تغيير تصميمه.`,`The PowerPoint file from “Approved templates” on the platform, used as it is without changing its design.`),G(`go`,m(`فتح القوالب المعتمدة`,`Open approved templates`),{cls:`s`,ic:`dl`,d:{view:`templates`}})]];return`<div class="card col" style="gap:10px"><h2>${m(`أرفق هذه الملفات الثلاثة مع الأمر في محادثة Claude`,`Attach these three files with the prompt in the Claude chat`)}</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px">${e.map(([e,t,n,r,i],a)=>`<div class="col" style="gap:6px;background:var(--${e}-b);color:var(--ink);border-radius:12px;padding:14px;border-inline-start:5px solid var(--${e})"><div class="row" style="gap:8px;color:var(--${e})"><span class="b" style="font-size:1.4rem">${a+1}</span>${D(t)}<span class="b" style="font-size:1.05rem">${n}</span></div><span class="sm">${r}</span>${i}</div>`).join(``)}</div>
  <p class="sm" style="background:var(--soft);border-radius:10px;padding:10px 12px;margin:0">${D(`print`)} <span class="b">${m(`عند طباعة الاختبار:`,`When printing the exam:`)}</span> ${m(`اختر «شرائح بملء الصفحة» وفعّل «ملاءمة للورق»، ولا تطبع أكثر من شريحة في الورقة، حتى يبقى خط السؤال 24 والبدائل 22.`,`choose “Full Page Slides” and turn on “Scale to Fit Paper”, and never print more than one slide per sheet, so questions stay 24 pt and options 22 pt.`)}</p>
  <p class="xs mut">${m(`إذا كانت الخطة التربوية الفردية للعام كاملاً، يُعدّ Claude متطلبات الفصول المتبقية فقط، فصلاً بعد فصل.`,`If the individual education plan covers the whole year, Claude prepares only the remaining semesters, one semester at a time.`)}</p>
  <p class="xs mut">${m(`لا تكتب اسم الطالب أو بياناته الشخصية داخل محادثة Claude.`,`Do not type the student’s name or personal details in the Claude chat.`)}</p></div>`};B.t.prompt=()=>{let e=Gn();return`${K(`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`,m(`انسخ الأمر والصقه في محادثة جديدة مع Claude، وأرفق معه الملفات الثلاثة التالية. سيُعدّ لك Claude المذكرة التعليمية واختبار نهاية الفصل والاختبارين التكوينيين الأول والثاني، وفي آخر كل اختبار نموذج إجابته.`,`Copy the prompt into a new chat with Claude and attach the three files below. Claude will prepare the study notes, the end-of-semester exam and formative exams 1 and 2, each exam ending with its answer key.`))}
  ${Zn()}
  <div class="row sp"><div class="row"><span class="sm mut">${m(`لغة الأمر:`,`Prompt language:`)}</span>${[[`ar`,`العربية`],[`en`,`English`]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="plang" data-val="${t}">${n}</button>`).join(``)}</div>${Xn()}</div>
  ${Yn()}<div class="card"><pre class="prompt" dir="${e===`ar`?`rtl`:`ltr`}" lang="${e}">${h(Jn())}</pre></div>
  ${Xn()}`},Zt.s.push([`prompt`,`copy`,`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`]),B.s.prompt=()=>{let e=Gn();A.pe=A.pe||{},A.pe[e]??(A.pe[e]=qn(e));let t=[`ar`,`en`].some(e=>A.pe[e]!=null&&A.pe[e]!==qn(e));return`${K(`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`,m(`عدّل نص الأمر ثم اضغط «حفظ ونشر للمعلمين»، فيظهر الأمر الجديد فورًا في صفحة الأمر عند جميع معلمي التعليم العام.`,`Edit the prompt, then press “Save and publish to teachers”; every general education teacher sees the new prompt right away.`))}
  <div class="row sp"><div class="row"><span class="sm mut">${m(`لغة الأمر:`,`Prompt language:`)}</span>${[[`ar`,`العربية`],[`en`,`English`]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="plang" data-val="${t}">${n}</button>`).join(``)}</div>${Xn()}</div>
  ${Yn()}${Kn()?``:`<p class="xs mut">${m(`المعروض الآن هو الأمر الأصلي للمنصة.`,`This is the platform’s original prompt.`)}</p>`}
  <div class="card col"><textarea data-pe="${e}" dir="${e===`ar`?`rtl`:`ltr`}" lang="${e}" style="min-height:55vh;font-size:.9rem;line-height:1.8">${h(A.pe[e])}</textarea>
  <p class="xs mut">${m(`يُحفظ النصّان العربي والإنجليزي معًا. إذا عدّلت أحدهما فقط يبقى الآخر كما هو.`,`The Arabic and English texts are saved together; the one you did not change stays as it is.`)}</p>
  <div class="row">${G(`promptSave`,m(`حفظ ونشر للمعلمين`,`Save and publish to teachers`),{cls:`p`,ic:`check`})}${t?G(`promptUndo`,m(`تجاهل التعديلات`,`Discard changes`)):``}${Kn()?G(`promptReset`,m(`استعادة الأمر الأصلي`,`Restore the original prompt`),{cls:`s d`}):``}</div></div>`},z.promptSave=()=>{let e=A.pe||{},t=String(e.ar==null?qn(`ar`):e.ar).trim(),n=String(e.en==null?qn(`en`):e.en).trim();if(!t||!n)return J(`لا يمكن حفظ أمر فارغ.`,`The prompt cannot be empty.`);Q(m(`نشر هذا الأمر لجميع معلمي التعليم العام؟`,`Publish this prompt to every general education teacher?`),async()=>{await L(`promptSet`,{ar:t===`# أمر متطلبات منصة دعم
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
8. **في اختبارات مادة اللغة الإنجليزية فقط:** استبدل عبارة «الجزء الموضوعي» بكلمة **Reading**، وعبارة «الجزء المقالي» بكلمة **Writing**، في عناوين الشرائح وفي جدول الدرجات في الغلاف، دون أي تغيير آخر في القالب.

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

## اختبار نهاية الفصل في اللغة الإنجليزية

- استخدم صوراً تعليمية مناسبة عند الحاجة، خاصة في أسئلة المفردات والفهم والكتابة.
- الدرجات: **Reading = 75** و**Writing = 25**، والمجموع 100، ويظهر ذلك في جدول الدرجات في الغلاف بالمسميين Reading وWriting.
- عناوين الأجزاء في الشرائح: **Reading** بدل «الجزء: الموضوعي»، و**Writing** بدل «الجزء: المقالي»، دون أي تعديل آخر في القالب.
- نموذج الإجابة في الشريحة الأخيرة يذكر لكل سؤال قسمه (Reading أو Writing)، ولأسئلة الكتابة المفتوحة عناصر الإجابة المقبولة.

## الاختباران التكوينيان في اللغة الإنجليزية

- يتكون كل منهما أيضاً من **Reading** و**Writing** بنفس الأنماط أعلاه، مع قطعة قراءة قصيرة جداً خاصة بكل اختبار.
- الاختبار التكويني الأول يغطي النصف الأول من خطة الطالب، والثاني يغطي النصف الثاني.
- **20 سؤالاً أو مفردة، من 20 درجة**، لكل مفردة درجة واحدة: **Reading = 15** و**Writing = 5**.
- جدول الدرجات في الغلاف: Reading 15، Writing 5، والمجموع 20، وعناوين الشرائح Reading وWriting.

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
   - اختبار نهاية الفصل: الجزء الموضوعي 75، والجزء المقالي 25، والمجموع 100 (وفي اللغة الإنجليزية: Reading 75 وWriting 25).
   - الاختبار التكويني: الجزء الموضوعي 20، والمجموع 20 (وفي اللغة الإنجليزية: Reading 15 وWriting 5، والمجموع 20).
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
- وضوح الخط وحجمه.
- سهولة القراءة والطباعة.
- مناسبة حجم الملف للرفع على المنصة.

## مراجعة الاختبار:

- الالتزام بعدد الأسئلة المحدد للحلقة (أو للاختبار التكويني).
- الالتزام بأنواع الأسئلة المحددة (عدا مادة اللغة الإنجليزية: انظر البند الثاني عشر).
- الالتزام بنسبة 75% من الدرجات للاختيار من متعدد في اختبار نهاية الفصل (عدا مادة اللغة الإنجليزية: Reading 75 وWriting 25).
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
- لا تغير قالب الاختبار المعتمد.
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
8. **In English-subject exams only:** replace "الجزء الموضوعي" (objective part) with **Reading** and "الجزء المقالي" (written part) with **Writing**, in the slide headings and in the marks table on the cover, with no other change to the template.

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

## The English end-of-semester exam

- Use suitable educational pictures when needed, especially in vocabulary, comprehension and writing questions.
- Marks: **Reading = 75** and **Writing = 25**, total 100, shown in the cover marks table as Reading and Writing.
- Part headings on the slides: **Reading** instead of "الجزء: الموضوعي", and **Writing** instead of "الجزء: المقالي", with no other change to the template.
- The answer key on the last slide states each question's section (Reading or Writing) and, for open writing questions, the acceptable answer elements.

## English formative exams

- Each one is also made of **Reading** and **Writing** with the same patterns above, with its own very short reading passage.
- Formative exam 1 covers the first half of the student's plan, and formative exam 2 the second half.
- **20 questions or items, out of 20 marks**, one mark per item: **Reading = 15** and **Writing = 5**.
- Marks table on the cover: Reading 15, Writing 5, total 20; slide headings Reading and Writing.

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
   - End-of-semester exam: objective part 75, written part 25, total 100 (for English: Reading 75 and Writing 25).
   - Formative exam: objective part 20, total 20 (for English: Reading 15 and Writing 5, total 20).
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
- The font is clear and large enough.
- The notes are easy to read and print.
- The file size is suitable for uploading to the platform.

## Reviewing the exam:

- The number of questions set for the cycle (or for the formative exam) is respected.
- The question types set are respected (except English: see section 12).
- Multiple choice makes up 75% of the marks in the end-of-semester exam (except English: Reading 75 and Writing 25).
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
- Do not change the approved exam template.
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

**The final goal:** to produce complete study notes, an end-of-semester exam and two formative exams that match the individual education plan, the subject textbook and the general guidelines for exams of students of determination, while fully keeping the school's official approved exam template, giving the student a comfortable and clear reading experience, and keeping file sizes small so they are easy to share and upload to the Daam platform.`?``:n}),A.pe={},q(`تم حفظ الأمر، ويظهر الآن للمعلمين.`,`Prompt saved; teachers now see it.`),$()},m(`نشر`,`Publish`))},z.promptUndo=()=>{A.pe={},$()},z.promptReset=()=>Q(m(`استعادة الأمر الأصلي للمنصة وحذف التعديلات المحفوظة؟ سيظهر الأمر الأصلي للمعلمين.`,`Restore the platform’s original prompt and remove the saved changes? Teachers will see the original prompt.`),async()=>{await L(`promptSet`,{ar:``,en:``}),A.pe={},q(`تمت استعادة الأمر الأصلي.`,`The original prompt was restored.`),$()},m(`استعادة`,`Restore`)),z.promptCopy=async()=>{let e=Jn(),t=()=>q(`تم نسخ الأمر. الصقه في محادثة جديدة مع Claude وأرفق الملفات الثلاثة.`,`Prompt copied. Paste it into a new chat with Claude and attach the three files.`);try{return await navigator.clipboard.writeText(e),t()}catch{}let n=document.createElement(`textarea`);n.value=e,n.setAttribute(`readonly`,``),n.style.cssText=`position:fixed;top:0;opacity:0`,document.body.appendChild(n),n.select();let r=!1;try{r=document.execCommand(`copy`)}catch{r=!1}n.remove(),r?t():J(`تعذّر النسخ تلقائيًا. حدّد النص وانسخه يدويًا.`,`Could not copy automatically. Select the text and copy it manually.`)},z.promptDl=()=>We(Gn()===`ar`?`أمر-متطلبات-منصة-دعم.md`:`daam-requirements-prompt.md`,new Blob([`﻿`+Jn()],{type:`text/markdown;charset=utf-8`}));let Qn=[`home`,`memos`,`upload`,`log`,`sched`,`support`,`partner`,`templates`,`prompt`,`report`];Zt.t.sort((e,t)=>Qn.indexOf(e[0])-Qn.indexOf(t[0])),B.t.report=()=>{let e=M(),t=t=>t>=e.slice(0,4)+`-08-01`&&t<e.slice(5)+`-08-01`,n=[...O.requests.values()].filter(e=>e.teacher===k.name&&t(e.at)),r=cn(e),i=sn(e),a=[];[...O.memos.values()].filter(t=>t.year===e).forEach(e=>e.versions.forEach(t=>{t.teacher===k.name&&a.push({m:e,v:t})}));let o=[...O.partners.values()].filter(t=>t.year===e),s={pt:m(`شراكة`,`Partnership`),rq:m(`طلب دعم فوري`,`Instant support request`),ex:m(`اختبار نهاية فصل مرفوع`,`Final exam uploaded`),sc:m(`جدولة اختبار تكويني`,`Formative exam schedule`),mm:m(`مذكرة مراجعة مرفوعة`,`Review notes uploaded`)},c=[...o.map(e=>[e.date,[s.pt,`${nt(e.type,e.title)} — ${F(e.studentId)}`,g(e.date),T(et,e.status)]]),...n.map(e=>[e.at,[s.rq,`${T(w,e.type)} — ${F(e.studentId)}`,g(e.at),T(pe,xt(e))]]),...r.map(e=>[e.at,[s.ex,`${b(e.subject)} — ${S(e.sem)} — ${Oe(e)}`,g(e.at),T(de,R(e))]]),...i.map(e=>[e.at,[s.sc,`${C(e.type)} — ${b(e.subject)} — ${S(e.sem)} — ${x(e.grade,e.section)} — ${g(e.date)}`,g(e.at),T(fe,bt(e))]]),...a.map(({m:e,v:t})=>[t.at,[s.mm,`${b(e.subject)} — ${S(e.sem||1)} — ${F(e.studentId)}`,g(t.at),(O.mrev.get(e.id)||{}).approved?m(`معتمدة`,`Approved`):m(`تم الرفع`,`Uploaded`)]])].sort((e,t)=>e[0]<t[0]?1:-1).map(e=>e[1]);return A.rep={title:m(`تقرير المعلم: `,`Teacher report: `)+k.name+` — `+e,sum:[[m(`طلبات الدعم الفوري`,`Instant support requests`),n.length],[m(`اختبارات رفعتها`,`Exams uploaded`),r.length],[m(`اختبارات جدولتها`,`Exams scheduled`),i.length],[m(`مذكرات رفعتها`,`Notes uploaded`),a.length],[m(`شراكات منفذة`,`Partnerships carried out`),o.filter(e=>e.status===`done`).length]],head:[m(`النوع`,`Type`),m(`التفاصيل`,`Details`),m(`التاريخ`,`Date`),m(`الحالة`,`Status`)],rows:c},`${K(`تقريري`,`My Report`,m(`ملخص ما قدمته على المنصة خلال العام الدراسي، جاهز للتنزيل والطباعة.`,`A summary of what you did on the platform this academic year, ready to download and print.`))}${Pt()}${Rn()}${ir(A.rep)}`},Zt.s.splice(7,0,[`myrep`,`award`,`تقرير إنجازي`,`My Achievement Report`]);let $n=`إعداد المنصة`,er=[`إسلام المغبون`,`مروة أبو جاموس`],tr=e=>String(e||``).replace(/[أإآ]/g,`ا`).replace(/ة/g,`ه`).replace(/ى/g,`ي`).replace(/\s+/g,` `).trim();B.s.myrep=()=>{let e=[$n,...er],t=er.find(e=>tr(e)===tr(k.name)),n=[...O.alog.values()],r=V(`q_who`,t||er[0]),i=V(`q_from`),a=V(`q_to`),o=V(`q_cat`),s=n.filter(e=>tr(e.by)===tr(r)&&(!i||e.at.slice(0,10)>=i)&&(!a||e.at.slice(0,10)<=a)&&(!o||Fn[e.type]===o)).sort((e,t)=>e.at<t.at?1:-1),c=e=>s.filter(t=>Fn[t.type]===e).length;return A.rep={title:m(`تقرير إنجاز معلم التربية الخاصة: `,`Special education teacher achievement report: `)+(r===$n?m(`إعداد المنصة`,`Platform setup`):r)+(i||a?` (${i?g(i):`…`} — ${a?g(a):`…`})`:``),sum:[[m(`إجمالي الإجراءات`,`Total actions`),s.length],...Object.keys(Pn).map(e=>[m(Pn[e][0],Pn[e][1]),c(e)]).filter(e=>e[1]||!o)],head:[m(`التاريخ والوقت`,`Date and time`),m(`المعلم`,`Teacher`),m(`المجال`,`Area`),m(`الإجراء`,`Action`)],rows:s.map(e=>[_(e.at),e.by,m(Pn[Fn[e.type]][0],Pn[Fn[e.type]][1]),In(e)])},`${K(`تقرير إنجازي`,`My Achievement Report`,m(`كل إجراء يُسجَّل باسم من قام به، فتقرير كل معلم مستقل عن الآخر. يبدأ التسجيل من تاريخ إضافة هذه الخاصية.`,`Every action is recorded under the name of the person who did it, so each teacher’s report is separate. Recording starts from the date this feature was added.`))}
  <div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">${H(m(`المعلم`,`Teacher`),`<select data-f="q_who" data-re="1">${e.map(e=>kt(e,e===$n?m(`إعداد المنصة`,`Platform setup`):e===t?e+m(` (أنا)`,` (me)`):e,r)).join(``)}</select>`)}${H(m(`من تاريخ`,`From`),`<input type="date" data-f="q_from" data-re="1" value="${h(i)}">`)}${H(m(`إلى تاريخ`,`To`),`<input type="date" data-f="q_to" data-re="1" value="${h(a)}">`)}${H(m(`المجال`,`Area`),At(`q_cat`,Object.keys(Pn).map(e=>[e,m(Pn[e][0],Pn[e][1])]),{ph:m(`كل المجالات`,`All areas`),re:1}))}</div></div>
  ${Rn()}${ir(A.rep)}`};let nr=[[`r1`,`الاختبارات المستلمة`,`Received exams`],[`r2`,`الاختبارات غير المستلمة`,`Not received`],[`r3`,`الاختبارات قيد التعديل`,`Under revision`],[`r4`,`الجاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`],[`r5`,`ملخص متطلبات كل طالب`,`Requirements per student`]];function rr(e){let t=V(`q_year`,M()),n=e=>V(`q_`+e),r=n(`sem`)?[+n(`sem`)]:[1,2,3],i=P().filter(e=>(!n(`student`)||e.id===n(`student`))&&(!n(`grade`)||+e.grade==+n(`grade`))&&(!n(`section`)||+e.section==+n(`section`))),a=e=>vt(e).map(e=>e.name).join(`، `)||`—`,o={t:m(`المعلم`,`Teacher`),st:m(`الطلاب المرتبطون`,`Linked students`),sj:m(`المادة`,`Subject`),cl:m(`الصف والشعبة`,`Class`),sm:m(`الفصل الدراسي`,`Semester`),s:m(`الحالة`,`Status`)};if(e===`r1`){let e=jn(),t=0;return e.forEach(e=>t+=vt(e).length),{title:m(`تقرير الاختبارات المستلمة`,`Received exams report`),sum:[[m(`ملفات اختبارات مستلمة`,`Exam files received`),e.length],[m(`متطلبات طلاب استوفيت`,`Student requirements met`),t],[m(`معلمون سلّموا`,`Teachers who submitted`),new Set(e.map(e=>e.teacher)).size]],head:[o.t,m(`الطلاب الذين استوفيت متطلباتهم`,`Students whose requirement is met`),o.sj,o.cl,o.sm,m(`تاريخ الرفع`,`Uploaded`),o.s],rows:e.map(e=>[e.teacher,a(e),b(e.subject),Oe(e),S(e.sem),g(ft(e).at),T(de,R(e))])}}if(e===`r2`){let e=[],a=new Set;return r.forEach(r=>i.forEach(i=>_t(i,t,r).items.forEach(o=>{let s=yt(i,o.subject,t,r);!o.exam&&(!n(`subject`)||o.subject===n(`subject`))&&(!n(`teacher`)||s===n(`teacher`))&&(a.add(i.id),e.push([i.name,x(i.grade,i.section),b(o.subject),s||m(`غير محدد`,`Not set`),S(r)]))}))),{title:m(`تقرير الاختبارات غير المستلمة`,`Not received exams report`),sum:[[m(`اختبارات مطلوبة لم تُستلم`,`Required exams not received`),e.length],[m(`طلاب لديهم اختبارات غير مستلمة`,`Students with exams outstanding`),a.size]],head:[m(`الطالب`,`Student`),o.cl,m(`المادة التي لم يُرفع اختبارها`,`Subject with no exam uploaded`),m(`المعلم المسؤول عن التسليم`,`Teacher responsible`),o.sm],rows:e}}if(e===`r3`){let e=jn(`revision`);return{title:m(`تقرير الاختبارات قيد التعديل`,`Exams under revision report`),sum:[[m(`اختبارات تحتاج إلى تعديل`,`Exams needing revision`),e.length],[m(`أُعيد رفعها`,`Re-uploaded`),e.filter(e=>R(e)===`resub`).length]],head:[o.t,o.st,o.sj,o.cl,m(`ملاحظات التعديل المطلوبة`,`Requested changes`),m(`تاريخ طلب التعديل`,`Revision requested`),m(`هل أعاد المعلم الرفع؟`,`Re-uploaded by teacher?`)],rows:e.map(e=>{let t=O.xrev.get(e.id)||{};return[e.teacher,a(e),b(e.subject),Oe(e),t.comment||`—`,g(t.revAt||t.at),R(e)===`resub`?m(`نعم`,`Yes`):m(`لا`,`No`)]})}}if(e===`r4`){let e=jn(`ready`);return{title:m(`تقرير الاختبارات الجاهزة للتسليم للشؤون الأكاديمية`,`Exams ready for Academic Affairs report`),sum:[[m(`اختبارات جاهزة`,`Exams ready`),e.length]],head:[o.t,o.st,o.sj,o.cl,o.sm,m(`تاريخ انتهاء المراجعة`,`Review completed`)],rows:e.map(e=>[e.teacher,a(e),b(e.subject),Oe(e),S(e.sem),g((O.xrev.get(e.id)||{}).readyAt)])}}let s=[],c=0,l=0,u=0;return r.forEach(e=>i.forEach(r=>{let i=_t(r,t,e);(i.required||n(`sem`)!==``)&&(c+=i.required,l+=i.ready,u+=i.uploaded,s.push([r.name,x(r.grade,r.section),S(e),i.subs.map(b).join(`، `)||`—`,i.required,i.uploaded,i.awaiting+i.received,i.review,i.revision,i.ready,i.remaining,i.pct+`%`]))})),{title:m(`ملخص متطلبات الاختبارات لكل طالب`,`Exam requirements summary per student`),sum:[[m(`إجمالي المطلوب`,`Total required`),c],[m(`المرفوع`,`Uploaded`),u],[m(`الجاهز للتسليم`,`Ready`),l],[m(`نسبة الإنجاز (الجاهز ÷ المطلوب)`,`Completion (ready ÷ required)`),(c?Math.round(l/c*100):0)+`%`]],head:[m(`الطالب`,`Student`),o.cl,o.sm,m(`المواد المطلوبة`,`Required subjects`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`المستلم`,`Received`),m(`قيد المراجعة`,`Under review`),m(`يحتاج تعديل`,`Needs revision`),m(`جاهز للتسليم`,`Ready`),m(`غير المستلم`,`Not received`),m(`نسبة الإنجاز`,`Completion`)],rows:s}}B.s.reports=()=>{let e=A.tab||`r1`,t=rr(e);return A.rep=t,`${K(`تقارير متابعة الاختبارات | Exam Tracking Reports`,`Exam Tracking Reports | تقارير متابعة الاختبارات`,m(`المطلوب يُحسب من قائمة متطلبات الطلاب، والمستلم من الملفات المرفوعة فعليًا. الملف الواحد يُعد مرة واحدة ولو غطى عدة طلاب.`,`Required counts come from the student requirements list; received counts come from files actually uploaded. One file is counted once even when it covers several students.`))}
  <div class="tabs">${nr.map(([t,n,r])=>`<button class="tab ${e===t?`on`:``}" data-act="setv" data-k="tab" data-val="${t}">${h(m(n,r))}</button>`).join(``)}</div>
  ${An([`year`,`sem`,`subject`,`teacher`,`student`,`grade`,`section`,...e===`r1`?[`status`]:[]])}
  <div class="row">${c?``:G(`repPrint`,m(`طباعة`,`Print`),{ic:`print`})}${G(`repXlsx`,m(`تصدير Excel`,`Export to Excel`),{ic:`dl`})}${G(`repPdf`,m(`تصدير PDF`,`Export to PDF`),{ic:`dl`})}</div>
  ${ir(t)}`};let ir=e=>`<div class="paper col" id="paper"><div class="row sp"><div><h2>${h(e.title)}</h2><p class="sm mut">${m(`مجمع زايد التعليمي – سهيلة | قسم التربية الخاصة`,`Zayed Education Complex – Suhaila | Special Education Department`)} — ${_(ne())}</p></div></div><div class="kv">${e.sum.map(([e,t])=>`<div><b>${h(t)}</b><span class="sm mut">${h(e)}</span></div>`).join(``)}</div>${W(e.head,e.rows.map(e=>e.map(h)),m(`لا توجد بيانات مطابقة لهذه التصفية.`,`No data matches these filters.`))}</div>`;async function ar(e,t){let n=[[t.title],...t.sum.map(([e,t])=>[e,t]),[],t.head,...t.rows];if(window.XLSX){let r=window.XLSX,i=r.utils.aoa_to_sheet(n),a=r.utils.book_new();i[`!cols`]=t.head.map(()=>({wch:24})),p===`ar`&&(a.Workbook={Views:[{RTL:!0}]}),r.utils.book_append_sheet(a,i,`Report`),await We(e+`.xlsx`,new Blob([r.write(a,{type:`array`,bookType:`xlsx`})]))}else await We(e+`.csv`,new Blob([`﻿`+n.map(e=>e.map(e=>`"`+String(e??``).replace(/"/g,`""`)+`"`).join(`,`)).join(`
`)]))}z.repXlsx=()=>ar(`daam-report`,A.rep),z.repPrint=()=>{try{window.print()}catch{J(`الطباعة غير متاحة في هذا العرض. استخدم تصدير PDF.`,`Printing is not available in this view. Use Export to PDF.`)}},z.repPdf=async()=>{let e=te(`#paper`);if(!window.html2canvas||!window.jspdf||!e)return J(`تصدير PDF غير متاح الآن. جرّب الطباعة أو تصدير Excel.`,`PDF export is not available right now. Try Print or Export to Excel.`);Ut(m(`جارٍ تجهيز ملف PDF…`,`Preparing the PDF…`));try{let t=await window.html2canvas(e,{scale:2,backgroundColor:`#ffffff`}),n=new window.jspdf.jsPDF({orientation:`l`,unit:`pt`,format:`a4`}),r=n.internal.pageSize.getWidth()-40,i=n.internal.pageSize.getHeight()-40,a=r/t.width,o=Math.floor(i/a);for(let e=0;e<t.height;e+=o){let i=document.createElement(`canvas`);i.width=t.width,i.height=Math.min(o,t.height-e);let s=i.getContext(`2d`);s.fillStyle=`#fff`,s.fillRect(0,0,i.width,i.height),s.drawImage(t,0,-e),e&&n.addPage(),n.addImage(i.toDataURL(`image/jpeg`,.9),`JPEG`,20,20,r,i.height*a)}await We(`daam-report.pdf`,n.output(`blob`))}catch{J(`تعذّر إنشاء ملف PDF.`,`The PDF could not be created.`)}};function or(){let e=V(`q_year`,`all`),t=e=>V(`q_`+e),n=t(`type`),r=String(t(`text`)||``).trim().toLowerCase(),i=t(`status`),a=n=>(e===`all`||n.year===e)&&(!t(`sem`)||+n.sem==+t(`sem`))&&(!t(`subject`)||n.subject===t(`subject`))&&(!t(`teacher`)||n.teacher===t(`teacher`))&&(!t(`grade`)||+n.grade==+t(`grade`))&&(!t(`section`)||+n.section==+t(`section`));return{ex:n===`formative`?[]:[...O.exams.values()].filter(e=>a(e)&&(!i||(i===`revision`?[`revision`,`resub`].includes(R(e)):R(e)===i))&&(!t(`student`)||P().some(n=>n.id===t(`student`)&&+n.grade==+e.grade&&+n.section==+e.section&&ht(n.id,e.year,e.sem).includes(e.subject)))&&(!r||(e.teacher+` `+e.versions.map(e=>e.file.name).join(` `)).toLowerCase().includes(r))),sc:n===`final`||i||t(`student`)?[]:[...O.schedules.values()].filter(e=>a(e)&&(!r||e.teacher.toLowerCase().includes(r)))}}B.s.archive=()=>{let e=V(`q_year`,`all`),t=e=>V(`q_`+e),{ex:n,sc:r}=or(),i=[...n.map(e=>[e.at,[h(e.year),h(S(e.sem)),h(C(`final`)),h(b(e.subject)),h(Oe(e)),h(e.teacher),g(e.at),e.deleted?`<span class="bd c-gray">${m(`محذوف`,`Deleted`)}</span>`:E(de,R(e)),`${e.versions.length} ${m(`نسخة`,`version(s)`)}`,`<div class="row">${G(`examHist`,m(`النسخ والسجل`,`Versions and history`),{cls:`s`,ic:`clock`,d:{id:e.id}})}${G(`archDel`,m(`حذف نهائي`,`Delete permanently`),{cls:`s d`,ic:`trash`,d:{kind:`exam`,id:e.id}})}</div>`]]),...r.map(e=>[e.at,[h(e.year),h(S(e.sem)),h(C(e.type)),h(b(e.subject)),h(x(e.grade,e.section)),h(e.teacher),g(e.date),E(fe,bt(e)),`—`,G(`archDel`,m(`حذف نهائي`,`Delete permanently`),{cls:`s d`,ic:`trash`,d:{kind:`sched`,id:e.id}})]])].sort((e,t)=>e[0]<t[0]?1:-1).map(e=>e[1]),a=n.length+r.length?`<div class="card col" style="border-color:var(--red)"><h2>${m(`حذف نتائج الأرشيف المعروضة`,`Delete the archive results shown`)}</h2><p class="sm mut">${m(`يحذف نهائيًا كل ما يطابق التصفية الحالية: ${n.length} اختبار و${r.length} جدولة، مع كل النسخ والملفات وسجل المراجعة. لا تُرسل إشعارات للمعلمين. لا يمكن التراجع.`,`Permanently deletes everything matching the current filters: ${n.length} exam(s) and ${r.length} schedule(s), with every version, file and review history. Teachers are not notified. This cannot be undone.`)}</p><div class="fg">${Ln(`apw`)}<div class="f"><span>&nbsp;</span>${G(`archBulk`,m(`حذف النتائج المعروضة`,`Delete the results shown`),{cls:`d`,ic:`trash`})}</div></div></div>`:``;return`${K(`الأرشيف الإلكتروني`,`Electronic Archive`,m(`كل الاختبارات والجدولات والنسخ السابقة لجميع الأعوام. لا يُحذف شيء عند بدء عام جديد.`,`Every exam, schedule and earlier version across all years. Nothing is removed when a new year starts.`))}
  <div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${H(m(`العام الدراسي`,`Academic year`),`<select data-f="q_year" data-re="1">${kt(`all`,m(`كل الأعوام`,`All years`),e)}${se.map(t=>kt(t,t,e)).join(``)}</select>`)}${H(m(`نوع الاختبار`,`Exam type`),At(`q_type`,[[`final`,m(`اختبارات نهاية الفصل`,`End-of-semester exams`)],[`formative`,m(`الاختبارات التكوينية (جدولة)`,`Formative assessments (schedules)`)]],{ph:m(`كل الأنواع`,`All types`),re:1}))}${H(m(`بحث باسم المعلم أو الملف`,`Search teacher or file name`),`<input type="search" data-f="q_text" data-re="1" value="${h(t(`text`))}">`)}</div></div>
  ${An([`sem`,`subject`,`teacher`,`student`,`grade`,`section`,`status`])}
  ${t(`student`)?`<div class="row">${G(`reqLog`,m(`سجل متطلبات هذا الطالب في كل الفصول`,`This student’s requirement log across semesters`),{ic:`clock`,d:{sid:t(`student`)}})}</div>`:``}
  ${W([m(`العام`,`Year`),m(`الفصل`,`Semester`),m(`النوع`,`Type`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`المعلم`,`Teacher`),m(`التاريخ`,`Date`),m(`الحالة`,`Status`),m(`النسخ`,`Versions`),``],i,m(`لا توجد نتائج مطابقة.`,`No matching results.`))}
  ${a}`},z.archDel=e=>{let t=e.kind===`exam`?O.exams.get(e.id):O.schedules.get(e.id);if(!t)return;let n=e.kind===`exam`?m(`اختبار ${b(t.subject)} — ${S(t.sem)} — ${Oe(t)} (${t.teacher}) — ${t.year}`,`the ${b(t.subject)} exam — ${S(t.sem)} — ${Oe(t)} (${t.teacher}) — ${t.year}`):m(`جدولة ${C(t.type)} في ${b(t.subject)} — ${Oe(t)} (${t.teacher}) بتاريخ ${g(t.date)}`,`the ${C(t.type)} schedule in ${b(t.subject)} — ${Oe(t)} (${t.teacher}) on ${g(t.date)}`);Q(m(`حذف ${n} نهائيًا؟ `,`Permanently delete ${n}? `)+(e.kind===`exam`?m(`ستُحذف كل النسخ والملفات وسجل المراجعة. لا يمكن التراجع.`,`Every version, file and the review history will be removed. This cannot be undone.`):m(`ستُحذف الجدولة وحالتها. لا يمكن التراجع.`,`The schedule and its status will be removed. This cannot be undone.`)),async()=>{await L(`archDel`,{kind:e.kind,id:e.id}),q(`حُذف نهائيًا من الأرشيف.`,`Permanently deleted from the archive.`)},m(`حذف نهائي`,`Delete permanently`))},z.archBulk=()=>{let{ex:e,sc:t}=or(),n=String(V(`apw`));if(!n)return J(`اكتب رمز الحماية لتأكيد الحذف.`,`Type the security code to confirm.`);Q(m(`سيُحذف نهائيًا ${e.length} اختبار و${t.length} جدولة مطابقة للتصفية الحالية، مع كل النسخ والملفات وسجل المراجعة. لن تُرسل إشعارات. لا يمكن التراجع.`,`${e.length} exam(s) and ${t.length} schedule(s) matching the current filters will be permanently deleted, with every version, file and review history. No notifications are sent. This cannot be undone.`),async()=>{let r=await L(`archBulk`,{examIds:e.map(e=>e.id),schedIds:t.map(e=>e.id),password:n});A.f.apw=``,q(`حُذف ${r.exams} اختبار و${r.schedules} جدولة.`,`Deleted ${r.exams} exam(s) and ${r.schedules} schedule(s).`)},m(`حذف نهائي`,`Delete permanently`))},B.s.acts=()=>{let e=M(),t=N(),n=A.tab||`def`,r=[...O.acts.values()].filter(n=>n.year===e&&+n.sem===t).sort((e,t)=>e.at<t.at?-1:1),i=[...O.psub.values()].filter(e=>r.some(t=>t.id===e.actId)).sort((e,t)=>e.at<t.at?1:-1),a;if(n===`def`){let e=A.atg||`all`;a=`<div class="card col"><h2>${A.edit?m(`تعديل النشاط`,`Edit activity`):m(`نشاط جديد`,`New activity`)} — ${h(S(t))}</h2><p class="sm mut">${m(`المطلوب نشاطان إلى ثلاثة في كل فصل. المحدد حاليًا: ${r.filter(e=>e.active!==!1).length}`,`Two to three activities are expected each semester. Currently set: ${r.filter(e=>e.active!==!1).length}`)}</p>
    <div class="fg">${H(m(`عنوان النشاط`,`Activity title`),jt(`at`),`w`)}${H(m(`وصف مختصر يوضح المطلوب من ولي الأمر`,`Short description of what the parent should do`),Mt(`ad`),`w`)}${H(m(`تاريخ بدء النشاط`,`Start date`),jt(`as`,`date`))}${H(m(`آخر موعد للتنفيذ`,`Due date`),jt(`ae`,`date`))}</div>
    <div class="f"><span>${m(`الطلاب المستهدفون`,`Target students`)}</span><div class="row"><label class="chk ${e===`all`?`on`:``}"><input type="checkbox" data-tg="all"${e===`all`?` checked`:``}>${m(`جميع الطلاب`,`All students`)}</label>${e===`all`?``:P().map(t=>`<label class="chk ${e.includes(t.id)?`on`:``}"><input type="checkbox" data-tg="${t.id}"${e.includes(t.id)?` checked`:``}>${h(t.name)}</label>`).join(``)}</div></div>
    <div class="row">${G(`actSave`,A.edit?m(`حفظ التعديل`,`Save changes`):m(`إضافة النشاط وإشعار أولياء الأمور`,`Add activity and notify parents`),{cls:`p`})}${A.edit?G(`actCancel`,m(`إلغاء`,`Cancel`)):``}</div></div>
    ${W([m(`النشاط`,`Activity`),m(`البدء`,`Start`),m(`آخر موعد`,`Due`),m(`المستهدفون`,`Targets`),m(`الحالة`,`Status`),``],r.map(e=>[`<span class="b">${h(e.title)}</span><div class="sm mut">${h(e.desc)}</div>`,g(e.start),g(e.due),e.targets===`all`?m(`جميع الطلاب`,`All students`):(e.targets||[]).map(e=>h(F(e))).join(`، `),e.active===!1?`<span class="bd c-gray">${m(`موقوف`,`Stopped`)}</span>`:`<span class="bd c-green">${m(`فعّال`,`Active`)}</span>`,`<div class="row">${G(`actEdit`,m(`تعديل`,`Edit`),{cls:`s`,d:{id:e.id}})}${G(`actToggle`,e.active===!1?m(`تفعيل`,`Activate`):m(`إيقاف`,`Stop`),{cls:`s`,d:{id:e.id}})}${G(`actDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),m(`لم تُحدد أنشطة لهذا الفصل بعد.`,`No activities set for this semester yet.`))}`}else if(n===`subs`)a=i.length?`<div class="sgrid">${i.map(e=>{let t=O.acts.get(e.actId),n=Ct(t,e.studentId),r=O.arev.get(e.id)||{};return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${h(t.title)}</h3>${E(wt,n)}</div><p class="sm">${h(F(e.studentId))} — <span class="mut">${h(e.parent||``)} — ${_(e.at)}</span></p><div class="thumbs">${e.photos.map(e=>`<figure><img alt="" loading="lazy" ${e.kind===`asset`?`src="/_blob/${h(e.ref)}"`:`data-lazy="${tn(e)}"`} data-act="viewfile" data-k="${tn(e)}" style="cursor:pointer"></figure>`).join(``)}</div>${r.note&&n===`more`?`<p class="sm note">${h(r.note)}</p>`:``}<div class="row">${n===`approved`?``:G(`actRev`,m(`اعتماد المشاركة`,`Approve submission`),{cls:`s p`,ic:`check`,d:{id:e.id,st:`approved`}})}${G(`actMore`,m(`طلب استكمال`,`Ask to complete`),{cls:`s`,d:{id:e.id}})}${G(`subDel`,m(`حذف المشاركة`,`Delete submission`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div></div>`}).join(``)}</div>`:`<div class="empty">${m(`لم تصل مشاركات من أولياء الأمور في هذا الفصل بعد.`,`No parent submissions this semester yet.`)}</div>`;else{let n=r.filter(e=>e.active!==!1),o=P(),s=o.map(n=>{let r=Tt(n.id,e,t);return[n.name,x(n.grade,n.section),r.total,r.sent,r.ok,r.pct+`%`]}),c=o.filter(n=>Tt(n.id,e,t).sent>0).length,l=i.filter(e=>Ct(O.acts.get(e.actId),e.studentId)===`approved`).length,u=0,d=0;o.forEach(n=>{let r=Tt(n.id,e,t);u+=r.total,d+=r.sent}),A.rep={title:m(`متابعة أنشطة أولياء الأمور — `,`Parent activities follow-up — `)+S(t)+` `+e,sum:[[m(`أنشطة محددة`,`Activities set`),n.length],[m(`أولياء أمور أرسلوا`,`Parents who sent`),c],[m(`مشاركات معتمدة`,`Approved submissions`),l],[m(`مشاركات لم تُرسل`,`Not sent yet`),u-d]],head:[m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`الأنشطة`,`Activities`),m(`أُرسلت`,`Sent`),m(`معتمدة`,`Approved`),m(`نسبة الإنجاز`,`Completion`)],rows:s},a=`${Bt(A.rep.sum.map(([e,t],n)=>[t,e,[`pri`,`blue`,`green`,`red`][n],{act:`noop`}]))}<div class="row">${G(`repXlsx`,m(`تصدير Excel`,`Export to Excel`),{ic:`dl`})}${G(`actPdf`,A.pdfBusy?m(`جارٍ إنشاء الملف…`,`Creating the file…`):m(`تصدير PDF للتوثيق (بالصور)`,`Export PDF with photos`),{cls:`p`,ic:`print`,dis:A.pdfBusy})}<span class="xs mut">${m(`يشمل الفصول الثلاثة للعام ${e}`,`Covers all three semesters of ${e}`)}</span></div>${W([...A.rep.head,``],o.map((n,r)=>{let i=Tt(n.id,e,t);return[...s[r].map(h),`<div class="row">${i.total&&i.ok===i.total?G(`cert`,m(`شهادة الشكر`,`Certificate`),{cls:`s p`,ic:`award`,d:{sid:n.id,sem:t}}):``}${i.total&&i.sent<i.total?G(`remind`,m(`تذكير ولي الأمر`,`Remind parent`),{cls:`s`,ic:`bell`,d:{sid:n.id}}):``}</div>`]}))}`}return`${K(`أنشطة أولياء الأمور`,`Parent Activities`)}${Pt()}${zt()}<div class="row">${[[`def`,m(`تحديد الأنشطة`,`Set activities`)],[`subs`,m(`مراجعة المشاركات`,`Review submissions`)+(i.filter(e=>Ct(O.acts.get(e.actId),e.studentId)===`sent`).length?` (${i.filter(e=>Ct(O.acts.get(e.actId),e.studentId)===`sent`).length})`:``)],[`follow`,m(`لوحة المتابعة`,`Follow-up`)]].map(([e,t])=>`<button class="chk ${n===e?`on`:``}" data-act="setv" data-k="tab" data-val="${e}">${h(t)}</button>`).join(``)}</div>${a}`},z.noop=()=>{},z.actPdf=async()=>{A.pdfBusy=!0,$(),Ut(m(`جارٍ تجهيز ملف PDF بالصور… قد يستغرق ذلك دقيقة.`,`Preparing the PDF with photos… this can take a minute.`),``,null,9e3);try{if(e.pdfInPage)await We(`parent-activities-${M()}.pdf`,await e.pdfInPage({get:(e,t)=>O[e].get(String(t)),all:e=>[...O[e].values()],getBlob:Ue,name:k.name},M(),p));else{let e=await Ne(`actPdf`,{year:M(),lang:p});await We(e.file.name,await Ue(e.file))}q(`تم إنشاء ملف PDF.`,`The PDF was created.`)}catch(e){I(e)}A.pdfBusy=!1,$()},z.actDel=e=>{let t=O.acts.get(e.id);Q(m(`حذف نشاط «${t.title}» نهائيًا مع جميع مشاركات أولياء الأمور وصورهم فيه؟`,`Permanently delete “${t.title}” with all parent submissions and photos for it?`),async()=>{await L(`actDel`,{id:e.id}),A.edit===e.id&&(A.edit=null,A.f={}),q(`حُذف النشاط.`,`Activity deleted.`)},m(`حذف`,`Delete`))},z.subDel=e=>{let t=O.psub.get(e.id);Q(m(`حذف مشاركة ولي أمر الطالب ${F(t.studentId)} وصورها نهائيًا؟`,`Permanently delete the submission and photos from the parent of ${F(t.studentId)}?`),async()=>{await L(`subDel`,{id:e.id}),q(`حُذفت المشاركة.`,`Submission deleted.`)},m(`حذف`,`Delete`))},z.actEdit=e=>{let t=O.acts.get(e.id);A.edit=e.id,A.tab=`def`,A.f={at:t.title,ad:t.desc,as:t.start,ae:t.due},A.atg=t.targets===`all`?`all`:[...t.targets],$(),window.scrollTo(0,0)},z.actCancel=()=>{A.edit=null,A.f={},A.atg=`all`,$()},z.actToggle=e=>L(`actToggle`,{id:e.id}).then($).catch(I),z.actSave=async()=>{let e=A.f,t=String(e.at||``).trim(),n=A.atg||`all`;if(t.length<3||!e.ae)return J(`اكتب عنوان النشاط وحدد آخر موعد للتنفيذ.`,`Type the activity title and set the due date.`);if(n!==`all`&&!n.length)return J(`اختر طالبًا واحدًا على الأقل.`,`Choose at least one student.`);try{await L(`actSave`,{...A.edit?{id:A.edit}:{},title:t,desc:String(e.ad||``).trim(),start:e.as||``,due:e.ae,targets:n,year:M(),sem:N()}),A.edit=null,A.f={},A.atg=`all`,q(`تم حفظ النشاط.`,`Activity saved.`),$()}catch(e){I(e)}};async function sr(e,t,n){await L(`actReview`,{id:e,st:t,note:n||``}),$()}z.actRev=e=>sr(e.id,e.st).then(()=>q(`تم اعتماد المشاركة.`,`Submission approved.`)).catch(I),z.actMore=e=>{A.amid=e.id,A.f.amnote=``,Y(()=>`${Z(m(`طلب استكمال النشاط`,`Ask to complete the activity`))}${H(m(`وضّح الملاحظات لولي الأمر`,`Explain what is needed`),Mt(`amnote`))}<div class="row" style="justify-content:flex-end">${G(`close`,m(`إلغاء`,`Cancel`))}${G(`actMoreSend`,m(`إرسال`,`Send`),{cls:`p`})}</div>`)},z.actMoreSend=()=>{let e=String(A.f.amnote||``).trim();if(e.length<3)return J(`اكتب الملاحظات.`,`Write the comments.`);sr(A.amid,`more`,e).then(Gt).catch(I)},z.remind=e=>L(`remind`,{sid:e.sid}).then(()=>q(`أُرسل التذكير لولي الأمر.`,`Reminder sent to the parent.`)).catch(I);let cr=e=>[...O.pans.values()].filter(t=>t.surveyId===e.id&&De(t.studentId));B.s.surveys=()=>{let e=M(),t=N(),n=Et(e,t),r=e+`_`+t;(A.svKey!==r||n&&!A.sv||!n&&A.sv)&&(A.svKey=r,A.sv=n?JSON.parse(JSON.stringify(n)):null);let i=`${K(`استبيان رضا ولي الأمر عن الخدمات المقدمة`,`Parent Satisfaction Survey`)}${Pt()}${zt()}`;if(!n)return`${i}<div class="empty">${m(`لم يُعد استبيان لهذا الفصل بعد.`,`No survey has been prepared for this semester yet.`)}<div style="margin-top:10px">${G(`svNew`,m(`إعداد استبيان هذا الفصل`,`Prepare this semester’s survey`),{cls:`p`,ic:`plus`})}</div></div>`;let a=A.sv,o=cr(n),s=P().filter(e=>e.active!==!1&&Dt(n,e.id)),c=s.filter(n=>Ot(n.id,e,t)===`done`),l=[];o.forEach(e=>e.answers.forEach(e=>l.push(e.v)));let u=l.length?l.reduce((e,t)=>e+t,0)/l.length:0,d={};o.forEach(e=>e.answers.forEach(e=>{let t=e.q.ar;(d[t]=d[t]||{q:e.q,c:[0,0,0,0,0]}).c[5-e.v]++}));let ee=[`green`,`blue`,`gray`,`orange`,`red`];return A.rep={title:m(`نتائج استبيان رضا أولياء الأمور — `,`Parent satisfaction survey results — `)+S(t)+` `+e,sum:[[m(`أولياء أمور مستهدفون`,`Parents targeted`),s.length],[m(`استبيانات مكتملة`,`Completed`),c.length],[m(`لم تُستكمل`,`Not completed`),s.length-c.length],[m(`نسبة المشاركة`,`Participation`),(s.length?Math.round(c.length/s.length*100):0)+`%`],[m(`متوسط الرضا من 5`,`Average satisfaction out of 5`),u.toFixed(2)]],head:[m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`ولي الأمر`,`Parent`),m(`التاريخ`,`Date`),...n.questions.map(e=>m(e.ar,e.en||e.ar)),m(`الملاحظات والمقترحات`,`Comments and suggestions`)],rows:o.map(e=>{let t=De(e.studentId);return[t.name,x(t.grade,t.section),e.parent||``,g(e.at),...n.questions.map(t=>{let n=e.answers.find(e=>e.q.ar===t.ar);return n?m(me[5-n.v][0],me[5-n.v][1]):``}),e.comment||``]})},`${i}
  <div class="card col"><h2>${m(`إعداد الاستبيان`,`Survey setup`)}</h2><div class="row"><label class="chk ${a.open?`on`:``}"><input type="checkbox" data-svo="1"${a.open?` checked`:``}>${m(`متاح لأولياء الأمور`,`Open to parents`)}</label><label class="row sm">${m(`تاريخ الإتاحة`,`Opens on`)}<input type="date" data-svd="1" value="${h(a.openDate||``)}" style="width:auto"></label></div>
  ${(()=>{let e=a.targets||`all`;return`<div class="f"><span>${m(`أولياء الأمور المستهدفون (حسب الطالب)`,`Parents who get the survey (by student)`)}</span><div class="row"><label class="chk ${e===`all`?`on`:``}"><input type="checkbox" data-svtg="all"${e===`all`?` checked`:``}>${m(`جميع أولياء الأمور`,`All parents`)}</label>${e===`all`?``:P().filter(e=>e.active!==!1).map(t=>`<label class="chk ${e.includes(t.id)?`on`:``}"><input type="checkbox" data-svtg="${t.id}"${e.includes(t.id)?` checked`:``}>${h(t.name)}</label>`).join(``)}</div></div>`})()}
  <div class="col" style="gap:8px">${a.questions.map((e,t)=>`<div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span class="b" style="padding-top:9px">${t+1}</span><div class="grow col" style="gap:5px"><input type="text" data-sq="${t}" data-l="ar" value="${h(e.ar)}" placeholder="${m(`نص السؤال بالعربية`,`Question in Arabic`)}"><input type="text" class="ltr" data-sq="${t}" data-l="en" value="${h(e.en||``)}" placeholder="${m(`نص السؤال بالإنجليزية (اختياري)`,`Question in English (optional)`)}"></div>${G(`svQdel`,``,{cls:`s d`,ic:`trash`,d:{i:t}})}</div>`).join(``)}</div>
  <div class="row">${G(`svQadd`,m(`إضافة سؤال`,`Add question`),{ic:`plus`})}${G(`svSave`,m(`حفظ الاستبيان`,`Save survey`),{cls:`p`})}</div><p class="xs mut">${m(`تعديل الأسئلة لا يغيّر الإجابات المحفوظة سابقًا؛ كل إجابة تُحفظ مع نص سؤالها.`,`Editing questions does not change answers already saved; each answer is stored with its question text.`)}</p></div>
  <h2>${m(`متابعة الاستبيان`,`Survey follow-up`)}</h2>${Bt(A.rep.sum.map(([e,t],n)=>[t,e,[`pri`,`green`,`red`,`blue`,`gold`][n],{act:`noop`}]))}
  <div class="row">${G(`repXlsx`,m(`تصدير النتائج إلى Excel`,`Export results to Excel`),{ic:`dl`})}</div>
  <div class="card col"><h2>${m(`تحليل نتائج كل سؤال`,`Results per question`)}</h2>${Object.values(d).length?Object.values(d).map(e=>{let t=e.c.reduce((e,t)=>e+t,0),n=e.c.reduce((e,t,n)=>e+t*(5-n),0)/t;return`<div><div class="row sp sm"><span class="b">${h(m(e.q.ar,e.q.en||e.q.ar))}</span><span>${n.toFixed(2)} / 5</span></div><div class="dist">${e.c.map((e,n)=>`<i class="c-${ee[n]}" style="width:${e/t*100}%;background:var(--${ee[n]})" title="${h(m(me[n][0],me[n][1]))}: ${e}"></i>`).join(``)}</div><div class="xs mut">${e.c.map((e,t)=>`${h(m(me[t][0],me[t][1]))}: ${e}`).join(` | `)}</div></div>`}).join(``):`<p class="mut">${m(`لا توجد إجابات بعد.`,`No answers yet.`)}</p>`}</div>
  <div class="card col"><h2>${m(`ملاحظات ومقترحات أولياء الأمور`,`Parent comments and suggestions`)}</h2>${o.filter(e=>e.comment).map(e=>`<p class="sm"><span class="b">${h(F(e.studentId))}:</span> ${h(e.comment)}</p>`).join(``)||`<p class="mut">${m(`لا توجد ملاحظات مكتوبة.`,`No written comments.`)}</p>`}</div>
  ${W([m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`حالة الاستبيان`,`Survey status`),``],s.map(n=>{let r=Ot(n.id,e,t);return[h(n.name),h(x(n.grade,n.section)),r===`done`?`<span class="bd c-green">${m(`تم الاستكمال`,`Completed`)}</span>`:`<span class="bd c-gray">${m(`لم يُستكمل`,`Not completed`)}</span>`,r===`done`?G(`svReopen`,m(`إعادة فتح الاستبيان له`,`Reopen for this parent`),{cls:`s`,d:{sid:n.id}}):G(`remind`,m(`تذكير ولي الأمر`,`Remind parent`),{cls:`s`,ic:`bell`,d:{sid:n.id}})]}))}`},z.svNew=async()=>{try{await L(`svNew`,{year:M(),sem:N(),questions:he.map(([e,t])=>({ar:e,en:t}))}),A.sv=null,$()}catch(e){I(e)}},z.svQadd=()=>{A.sv.questions.push({ar:``,en:``}),$()},z.svQdel=e=>{A.sv.questions.splice(+e.i,1),$()},z.svSave=async()=>{let e=A.sv,t=e.questions.map(e=>({ar:String(e.ar||``).trim(),en:String(e.en||``).trim()})).filter(e=>e.ar);if(!t.length)return J(`أضف سؤالًا واحدًا على الأقل.`,`Add at least one question.`);let n=e.targets||`all`;if(n!==`all`&&!n.length)return J(`اختر ولي أمر طالب واحد على الأقل.`,`Choose at least one student’s parent.`);try{await L(`svSave`,{id:e.id,open:!!e.open,openDate:e.openDate||``,questions:t,targets:n}),A.sv=null,q(`تم حفظ الاستبيان.`,`Survey saved.`),$()}catch(e){I(e)}},z.svReopen=e=>{L(`svReopen`,{surveyId:Et(M(),N()).id,sid:e.sid}).then(()=>{q(`أُعيد فتح الاستبيان لولي الأمر.`,`Survey reopened for this parent.`),$()}).catch(I)},Zt.t.push([`partner`,`users`,`شراكة`,`Partnership`]),Zt.t.sort((e,t)=>Qn.indexOf(e[0])-Qn.indexOf(t[0])),Zt.s.splice(Zt.s.findIndex(e=>e[0]===`support`)+1,0,[`partner`,`users`,`الشراكات`,`Partnerships`]),Zt.p.splice(Zt.p.findIndex(e=>e[0]===`memos`)+1,0,[`partner`,`users`,`مشاركات ابني`,`My Child’s Participation`]);let lr=e=>`<div class="thumbs">${(e.photos||[]).map(e=>`<figure><img alt="" loading="lazy" data-lazy="${tn(e)}" data-act="viewfile" data-k="${tn(e)}" style="cursor:pointer"></figure>`).join(``)}</div>`,ur=(e,t)=>`<div class="card col" style="gap:8px"><div class="row sp"><h3>${h(nt(e.type,e.title))}</h3>${E(et,e.status)}</div>
  <p class="sm">${E($e,e.type)} <span class="b">${h(F(e.studentId))}</span> — ${g(e.date)}${k.role===`t`?``:` — `+h(e.teacher)}</p>
  ${e.details?`<p class="sm">${h(e.details)}</p>`:``}${e.decisionNote?`<p class="sm note">${m(`ملاحظة التربية الخاصة: `,`Special education note: `)}${h(e.decisionNote)}</p>`:``}
  ${e.status===`done`?`${lr(e)}${e.doneNote?`<p class="sm">${h(e.doneNote)}</p>`:``}`:``}${t?`<div class="row">${t}</div>`:``}</div>`;B.t.partner=()=>{let e=[...O.partners.values()].sort((e,t)=>e.date<t.date?1:-1),t=A.f,n=P().filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(e=>[e.id,e.name+` — `+x(e.grade,e.section)]);return`${K(`شراكة`,`Partnership`,m(`اطلب مشاركة طالب من طلاب التربية الخاصة في نشاط مدرسي. يعتمدها معلم التربية الخاصة، وبعد التنفيذ ترفع 3 صور فيصل الخبر لولي الأمر.`,`Ask for a special education student to take part in a school activity. The special education teacher approves it; after it is done you upload 3 photos and the parent is told.`))}
  <div class="card col"><h2>${m(`طلب شراكة جديد`,`New partnership request`)}</h2><p class="sm mut">${m(`اختر نوع الشراكة:`,`Choose the partnership type:`)}</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${Object.keys($e).map(e=>{let n=$e[e][2],r=t.ptype===e;return`<button data-act="ptPick" data-val="${e}" aria-pressed="${r}" style="cursor:pointer;font:inherit;border-radius:14px;padding:16px 10px;min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:var(--${n}-b);color:var(--${n});border:${r?`3px solid var(--`+n+`)`:`3px solid transparent`};${r?`box-shadow:0 0 0 3px var(--card) inset`:``}"><span style="transform:scale(1.5)">${D(tt[e])}</span><span style="font-weight:700;text-align:center;line-height:1.3">${h(T($e,e))}</span>${r?`<span class="xs">✓ ${m(`تم الاختيار`,`Selected`)}</span>`:``}</button>`}).join(``)}</div>
  ${t.ptype?`<div class="fg" style="margin-top:12px">
  ${H(m(`ابحث عن الطالب`,`Search for the student`),`<input type="search" data-f="pq" data-re="1" value="${h(V(`pq`))}" placeholder="${m(`اكتب جزءًا من الاسم`,`Type part of the name`)}">`)}${H(m(`الطالب`,`Student`),At(`psid`,n.filter(([,e])=>!V(`pq`)||e.includes(String(V(`pq`)).trim()))))}
  ${H(t.ptype===`other`?m(`عنوان الشراكة`,`Partnership title`):m(`عنوان مختصر (اختياري)`,`Short title (optional)`),jt(`ptitle`))}${H(m(`التاريخ المقترح`,`Planned date`),jt(`pdate`,`date`))}
  ${H(m(`تفاصيل (اختياري)`,`Details (optional)`),Mt(`pdet`),`w`)}</div>
  <div class="row">${G(`partNew`,m(`إرسال الطلب لمعلم التربية الخاصة`,`Send to the special education teacher`),{cls:`p`,ic:`check`})}</div>`:``}</div>
  <h2>${m(`طلباتي`,`My requests`)}</h2>
  ${e.length?`<div class="sgrid">${e.map(e=>ur(e,[e.status===`approved`?G(`partDoneOpen`,m(`رفع صور التنفيذ (3 صور)`,`Upload photos (3)`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``,e.status===`done`?``:G(`partCancel`,m(`سحب الطلب`,`Withdraw`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))).join(``)}</div>`:`<div class="empty">${m(`لم ترسل أي طلب شراكة بعد.`,`You have not sent any partnership request yet.`)}</div>`}`},z.ptPick=e=>{A.f.ptype=e.val,$()},z.partNew=async()=>{let e=A.f,t=String(e.ptitle||``).trim();if(!e.psid||!e.ptype||!e.pdate)return J(`اختر الطالب ونوع الشراكة والتاريخ.`,`Choose the student, the partnership type and the date.`);if(e.ptype===`other`&&t.length<3)return J(`اكتب عنوان الشراكة.`,`Type the partnership title.`);try{await L(`partNew`,{sid:+e.psid,type:e.ptype,title:t,date:e.pdate,details:String(e.pdet||``).trim()}),A.f={},q(`أُرسل الطلب إلى معلم التربية الخاصة. الحالة: بانتظار الموافقة.`,`Request sent to the special education teacher. Status: awaiting approval.`),$()}catch(e){I(e)}},z.partCancel=e=>Q(m(`سحب طلب الشراكة؟`,`Withdraw this partnership request?`),async()=>{await L(`partCancel`,{id:e.id}),q(`سُحب الطلب.`,`Request withdrawn.`)},m(`سحب`,`Withdraw`)),z.partDoneOpen=e=>{A.ptid=e.id,A.pph=[null,null,null],A.f.pnote=``,Y(()=>{let e=O.partners.get(A.ptid),t=A.pph.filter(Boolean).length;return`${Z(m(`رفع صور التنفيذ — `,`Upload photos — `)+nt(e.type,e.title)+` — `+F(e.studentId))}
  <div class="row sp sm"><span>${m(`مطلوب 3 صور لما نفّذته مع الطالب`,`3 photos of what you did with the student are required`)}</span><span class="b">${t} / 3</span></div>
  <div class="slots">${A.pph.map((e,t)=>e?`<figure class="slot on"><img alt="" src="${e.url}"><button data-act="pphDel" data-i="${t}" aria-label="${m(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-pph="${t}" hidden><b>+</b><span>${m(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></label>`).join(``)}</div>
  ${H(m(`ملاحظة عن مشاركة الطالب (اختياري) — تصل لولي الأمر`,`Note about the student’s participation (optional) — the parent sees it`),Mt(`pnote`))}
  <div class="row" style="justify-content:flex-end">${G(`close`,m(`إلغاء`,`Cancel`))}${G(`partDoneSend`,A.sending?m(`جارٍ الإرسال…`,`Sending…`):m(`إرسال وإبلاغ ولي الأمر`,`Send and tell the parent`),{cls:`p`,ic:`up`,dis:t<3||A.sending})}</div>`})},z.pphDel=e=>{A.pph[+e.i]=null,X()},z.partDoneSend=async()=>{if(A.pph.some(e=>!e))return I({code:`photos_required3`});A.sending=!0,X();try{let e=[];for(let t of A.pph)e.push(await He(t.file,[`jpg`,`jpeg`,`png`,`webp`],`partner`));await L(`partDone`,{id:A.ptid,fileIds:e,note:String(A.f.pnote||``).trim()}),A.sending=!1,Gt(),q(`تم رفع الصور، وأُبلغ معلم التربية الخاصة وولي الأمر.`,`Photos uploaded; the special education teacher and the parent were told.`),$()}catch(e){A.sending=!1,X(),I(e)}},B.s.partner=()=>{let e=A.st||`new`,t=[...O.partners.values()],n=t.filter(t=>e===`all`||t.status===e).sort((t,n)=>t.date<n.date?e===`new`?-1:1:e===`new`?1:-1),r=[[`new`,T(et,`new`)],[`approved`,T(et,`approved`)],[`done`,T(et,`done`)],[`declined`,T(et,`declined`)],[`all`,m(`الكل`,`All`)]];return`${K(`الشراكات`,`Partnerships`,m(`طلبات معلمي التعليم العام لمشاركة طلاب التربية الخاصة في الأنشطة المدرسية. اعتمد الطلب أو اعتذر عنه مع ذكر السبب.`,`Requests from general education teachers to include special education students in school activities. Approve or decline with a reason.`))}
  <div class="row">${r.map(([n,r])=>`<button class="chk ${e===n?`on`:``}" data-act="setv" data-k="st" data-val="${n}">${h(r)} (${n===`all`?t.length:t.filter(e=>e.status===n).length})</button>`).join(``)}</div>
  ${n.length?`<div class="sgrid">${n.map(e=>ur(e,[e.status===`new`||e.status===`declined`?G(`partApprove`,m(`اعتماد`,`Approve`),{cls:`s p`,ic:`check`,d:{id:e.id}}):``,e.status===`new`||e.status===`approved`?G(`partDecline`,m(`اعتذار`,`Decline`),{cls:`s`,d:{id:e.id}}):``,G(`partDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))).join(``)}</div>`:`<div class="empty">${m(`لا توجد شراكات في هذه القائمة.`,`No partnerships in this list.`)}</div>`}`},z.partApprove=e=>L(`partSet`,{id:e.id,st:`approved`,note:``}).then(()=>{q(`اعتُمدت الشراكة وأُبلغ المعلم.`,`Partnership approved; the teacher was told.`),$()}).catch(I),z.partDecline=e=>{A.ptid=e.id,A.f.pdn=``,Y(()=>`${Z(m(`الاعتذار عن الشراكة`,`Decline the partnership`))}${H(m(`سبب الاعتذار (يصل للمعلم)`,`Reason (sent to the teacher)`),Mt(`pdn`))}<div class="row" style="justify-content:flex-end">${G(`close`,m(`إلغاء`,`Cancel`))}${G(`partDeclineSend`,m(`إرسال`,`Send`),{cls:`p`})}</div>`)},z.partDeclineSend=()=>{let e=String(A.f.pdn||``).trim();if(e.length<3)return J(`اكتب سبب الاعتذار.`,`Write the reason.`);L(`partSet`,{id:A.ptid,st:`declined`,note:e}).then(()=>{Gt(),q(`أُرسل الاعتذار للمعلم.`,`The teacher was told.`),$()}).catch(I)},z.partDel=e=>Q(m(`حذف هذه الشراكة وصورها نهائيًا؟`,`Delete this partnership and its photos for good?`),async()=>{await L(`partDel`,{id:e.id}),q(`حُذفت الشراكة.`,`Partnership deleted.`)},m(`حذف`,`Delete`)),B.p.partner=()=>{let e=pr();if(!e)return hr();let t=[...O.partners.values()].filter(t=>t.studentId===e.id).sort((e,t)=>e.date<t.date?1:-1);return`${K(`مشاركات ابني`,`My Child’s Participation`,e.name)}${mr()}${t.length?`<div class="sgrid">${t.map(e=>ur(e)).join(``)}</div>`:`<div class="empty">${m(`ستظهر هنا مشاركات ابنك في الأنشطة المدرسية مع صورها.`,`Your child’s participation in school activities will appear here with photos.`)}</div>`}`},Zt.s.splice(Zt.s.findIndex(e=>e[0]===`reports`)+1,0,[`platrep`,`chart`,`تقرير المنصة`,`Platform Report`]);let dr=(e,t)=>t?Math.round(e/t*100)+`%`:`—`;function fr(){let e=M(),t=A.psem||`all`,n=t===`all`?[1,2,3]:[+t],r=t=>!!t&&t>=e.slice(0,4)+`-08-01`&&t<e.slice(5)+`-08-01`,i=t=>s(e,String(t).slice(0,10))||0,a=e=>t===`all`||i(e)===+t,o=P().filter(e=>e.active!==!1),c=n.map(t=>{let n=0,r=0,i=0,a=0;return o.forEach(o=>{let s=_t(o,e,t);n+=s.required,r+=s.uploaded,i+=s.ready,a+=s.revision}),[S(t),n,r,n-r,a,i,dr(i,n)]}),l=n.map(t=>{let n=0,r=0,i=0;return o.forEach(a=>_n(a.id,e).forEach(o=>{n++;let s=hn(a.id,o,e,t);s&&(r++,(O.mrev.get(s.id)||{}).approved&&i++)})),[S(t),n,r,i,dr(r,n)]}),u=[...O.schedules.values()].filter(t=>t.year===e&&n.includes(+t.sem)),d=[`f1`,`f2`,`other`].map(e=>{let t=u.filter(t=>t.type===e);return[C(e),t.length,t.filter(e=>bt(e)!==`new`).length,t.filter(e=>bt(e)===`done`).length]}),ee=[...O.requests.values()].filter(e=>r(e.at)&&a(e.at)),te=Object.keys(w).map(e=>{let t=ee.filter(t=>t.type===e);return[T(w,e),t.length,t.filter(e=>xt(e)===`completed`).length]}),f=[...O.partners.values()].filter(n=>n.year===e&&(t===`all`||+n.sem==+t)),p=Object.keys($e).map(e=>{let t=f.filter(t=>t.type===e);return[T($e,e),t.length,t.filter(e=>e.status===`approved`).length,t.filter(e=>e.status===`done`).length,t.filter(e=>e.status===`declined`).length]}).filter(e=>e[1]),h=n.map(t=>{let n=0,r=0,i=0,a=0;o.forEach(o=>{let s=Tt(o.id,e,t);n+=s.total,r+=s.sent,i+=s.ok,s.total&&s.ok===s.total&&a++});let s=Et(e,t),c=s?o.filter(e=>!s.targets||s.targets===`all`||s.targets.includes(e.id)):[],l=s?cr(s):[],u=[];return l.forEach(e=>e.answers.forEach(e=>u.push(e.v))),[S(t),[...O.acts.values()].filter(n=>n.year===e&&+n.sem===t).length,n,r,i,a,s?c.length:`—`,s?l.length:`—`,u.length?(u.reduce((e,t)=>e+t,0)/u.length).toFixed(2):`—`]}),ne={},re=(e,t)=>{e&&(ne[e]=ne[e]||{ex:0,me:0,sc:0,rq:0,pt:0})[t]++};pt(e).filter(e=>n.includes(+e.sem)).forEach(e=>re(e.teacher,`ex`)),[...O.memos.values()].filter(t=>t.year===e&&n.includes(+(t.sem||1))).forEach(e=>[...new Set(e.versions.map(e=>e.teacher))].forEach(e=>re(e,`me`))),u.forEach(e=>re(e.teacher,`sc`)),ee.forEach(e=>re(e.teacher,`rq`)),f.filter(e=>e.status===`done`).forEach(e=>re(e.teacher,`pt`));let g=Object.entries(ne).map(([e,t])=>[e,t.ex,t.me,t.sc,t.rq,t.pt,t.ex+t.me+t.sc+t.rq+t.pt]).sort((e,t)=>t[6]-e[6]),_=o.map(t=>{let r=0,i=0,a=0,o=0;return n.forEach(n=>{let s=_t(t,e,n);r+=s.required,i+=s.uploaded,_n(t.id,e).forEach(r=>{a++,hn(t.id,r,e,n)&&o++})}),[t.name,x(t.grade,t.section),`${i} / ${r}`,`${o} / ${a}`,f.filter(e=>e.studentId===t.id&&e.status===`done`).length,ee.filter(e=>e.studentId===t.id).length]}),ie=(e,t)=>e.reduce((e,n)=>e+(+n[t]||0),0),ae=[[m(`طلاب التربية الخاصة`,`Special education students`),o.length],[m(`معلمون شاركوا على المنصة`,`Teachers who took part`),g.length],[m(`اختبارات نهاية فصل مرفوعة`,`Final exams uploaded`),ie(c,2)+` / `+ie(c,1)],[m(`اختبارات جاهزة للتسليم`,`Exams ready to hand in`),ie(c,5)],[m(`مذكرات مرفوعة`,`Notes uploaded`),ie(l,2)+` / `+ie(l,1)],[m(`مذكرات معتمدة لأولياء الأمور`,`Notes approved for parents`),ie(l,3)],[m(`اختبارات تكوينية مجدولة`,`Formative exams scheduled`),u.length],[m(`طلبات دعم فوري`,`Instant support requests`),ee.length],[m(`شراكات منفذة`,`Partnerships carried out`),f.filter(e=>e.status===`done`).length],[m(`مشاركات أولياء أمور معتمدة`,`Approved parent submissions`),ie(h,4)]],v=[{t:m(`اختبارات نهاية الفصل`,`End-of-semester exams`),h:[m(`الفصل`,`Semester`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`غير المستلم`,`Not received`),m(`قيد التعديل`,`Under revision`),m(`الجاهز`,`Ready`),m(`نسبة الإنجاز`,`Completion`)],r:c},{t:m(`مذكرات المراجعة`,`Review notes`),h:[m(`الفصل`,`Semester`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`المعتمد`,`Approved`),m(`نسبة الرفع`,`Upload rate`)],r:l},{t:m(`الاختبارات التكوينية المجدولة`,`Scheduled formative exams`),h:[m(`النوع`,`Type`),m(`المجدول`,`Scheduled`),m(`تم الاستلام`,`Received`),m(`تم التنفيذ`,`Carried out`)],r:d},{t:m(`طلبات الدعم الفوري`,`Instant support requests`),h:[m(`النوع`,`Type`),m(`الطلبات`,`Requests`),m(`المكتملة`,`Completed`)],r:te},{t:m(`الشراكات (دمج الطلاب في الأنشطة المدرسية)`,`Partnerships (including students in school activities)`),h:[m(`النوع`,`Type`),m(`الطلبات`,`Requests`),m(`معتمدة`,`Approved`),m(`منفذة`,`Carried out`),m(`معتذر عنها`,`Declined`)],r:p},{t:m(`أولياء الأمور: الأنشطة والشهادات والاستبيان`,`Parents: activities, certificates and survey`),h:[m(`الفصل`,`Semester`),m(`الأنشطة`,`Activities`),m(`المشاركات المتوقعة`,`Expected submissions`),m(`المرسلة`,`Sent`),m(`المعتمدة`,`Approved`),m(`شهادات مستحقة`,`Certificates earned`),m(`مستهدفو الاستبيان`,`Survey targets`),m(`أكملوا الاستبيان`,`Completed survey`),m(`متوسط الرضا من 5`,`Average satisfaction / 5`)],r:h},{t:m(`مشاركة المعلمين`,`Teacher participation`),h:[m(`المعلم`,`Teacher`),m(`اختبارات`,`Exams`),m(`مذكرات`,`Notes`),m(`جدولات`,`Schedules`),m(`طلبات دعم`,`Support requests`),m(`شراكات منفذة`,`Partnerships done`),m(`الإجمالي`,`Total`)],r:g},{t:m(`ملخص كل طالب`,`Per-student summary`),h:[m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`الاختبارات (المرفوع / المطلوب)`,`Exams (uploaded / required)`),m(`المذكرات (المرفوع / المطلوب)`,`Notes (uploaded / required)`),m(`شراكات منفذة`,`Partnerships done`),m(`طلبات دعم`,`Support requests`)],r:_}];return{title:m(`تقرير منصة دعم — قسم التربية الخاصة`,`Daam Platform Report — Special Education Department`)+` — `+e+` — `+(t===`all`?m(`الفصول الثلاثة`,`All three semesters`):S(+t)),kpis:ae,secs:v}}B.s.platrep=()=>{let e=fr(),t=A.psem||`all`;return`${K(`تقرير المنصة`,`Platform Report`,m(`شاهد شامل على ما أُنجز على منصة دعم: الاختبارات والمذكرات والاختبارات التكوينية والدعم الفوري والشراكات وأولياء الأمور ومشاركة المعلمين وكل طالب. جاهز للطباعة وتنزيل PDF وExcel.`,`A complete record of what was done on the Daam platform: exams, notes, formative exams, instant support, partnerships, parents, teacher participation and every student. Ready to print and download as PDF or Excel.`))}
  <div class="row sp">${Pt()}<div class="row">${[[`all`,m(`الفصول الثلاثة`,`All semesters`)],[`1`,S(1)],[`2`,S(2)],[`3`,S(3)]].map(([e,n])=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="psem" data-val="${e}">${h(n)}</button>`).join(``)}</div></div>
  <div class="row">${c?``:G(`repPrint`,m(`طباعة`,`Print`),{ic:`print`})}${G(`platXlsx`,m(`تنزيل Excel`,`Download Excel`),{ic:`dl`})}${G(`repPdf`,m(`تنزيل PDF`,`Download PDF`),{cls:`p`,ic:`dl`})}</div>
  <div class="paper col" id="paper"><div><h2>${h(e.title)}</h2><p class="sm mut">${m(`مجمع زايد التعليمي – سهيلة | قسم التربية الخاصة`,`Zayed Education Complex – Suhaila | Special Education Department`)} — ${_(ne())}</p></div>
  <div class="kv">${e.kpis.map(([e,t])=>`<div><b>${h(t)}</b><span class="sm mut">${h(e)}</span></div>`).join(``)}</div>
  ${e.secs.map((e,t)=>`<h3 style="margin:14px 0 6px">${t+1}. ${h(e.t)}</h3>${W(e.h,e.r.map(e=>e.map(e=>h(e))),m(`لا توجد بيانات بعد.`,`No data yet.`))}`).join(``)}</div>`},z.platXlsx=async()=>{let e=fr();if(!window.XLSX)return J(`تصدير Excel غير متاح الآن.`,`Excel export is not available right now.`);let t=window.XLSX,n=t.utils.book_new(),r=(e,r,i)=>{let a=t.utils.aoa_to_sheet(r);a[`!cols`]=Array(i).fill({wch:22}),t.utils.book_append_sheet(n,a,e.slice(0,31))};p===`ar`&&(n.Workbook={Views:[{RTL:!0}]}),r(m(`الملخص`,`Summary`),[[e.title],[],...e.kpis],2),e.secs.forEach((e,t)=>r(`${t+1} ${e.t}`.replace(/[\\/?*:[\]]/g,` `),[[e.t],e.h,...e.r],e.h.length)),await We(`daam-platform-report.xlsx`,new Blob([t.write(n,{type:`array`,bookType:`xlsx`})]))};let pr=()=>{let e=ke();return e.find(e=>e.id===A.kid)||e[0]},mr=()=>{let e=ke();return e.length>1?`<label class="row sm"><span class="mut">${m(`الطالب`,`Student`)}</span><select data-v="kid" style="width:auto">${e.map(e=>kt(e.id,e.name,pr().id)).join(``)}</select></label>`:``},hr=()=>`<div class="empty">${m(`لا يوجد طالب مرتبط بهذا الرمز حاليًا. تواصل مع معلم التربية الخاصة.`,`No student is linked to this code right now. Contact the special education teacher.`)}</div>`;B.p.home=()=>{let e=pr();if(!e)return hr();let t=we(),n=Te(),r=Tt(e.id,t,n),i=Ot(e.id,t,n),a=St(e.id,t,n).filter(t=>[`none`,`more`].includes(Ct(t,e.id)));return`${K(`مرحبًا بك`,`Welcome`,k.name)}${mr()}
  <div class="card col"><div class="row sp"><div><h2>${h(e.name)}</h2><p class="mut sm">${h(x(e.grade,e.section))} — ${h(S(n))} ${h(t)}</p></div></div>
  <div><div class="row sp sm"><span>${m(`إنجاز الأنشطة الفصلية`,`Semester activities completed`)}</span><span class="b">${r.ok} / ${r.total} — ${r.pct}%</span></div><div class="bar"><i style="width:${r.pct}%"></i></div></div>
  <div class="row sp sm"><span>${m(`الاستبيان الفصلي`,`Semester survey`)}</span>${i===`done`?`<span class="bd c-green">${m(`تم الاستكمال`,`Completed`)}</span>`:i===`open`?`<span class="bd c-amber">${m(`متاح — لم يُستكمل`,`Open — not completed`)}</span>`:`<span class="bd c-gray">${m(`غير متاح حاليًا`,`Not open yet`)}</span>`}</div></div>
  <div class="card col"><h2>${m(`المطلوب منك الآن`,`What needs your attention`)}</h2>${a.map(e=>`<div class="row sp"><span>${D(`heart`)} ${h(e.title)} <span class="xs mut">${m(`آخر موعد`,`due`)} ${g(e.due)}</span></span>${G(`pAct`,m(`إضافة صور النشاط`,`Add activity photos`),{cls:`s p`,d:{id:e.id}})}</div>`).join(``)}${i===`open`?`<div class="row sp"><span>${D(`form`)} ${m(`استبيان رضا ولي الأمر`,`Parent satisfaction survey`)}</span>${G(`go`,m(`الإجابة عن الاستبيان`,`Answer the survey`),{cls:`s p`,d:{view:`survey`}})}</div>`:``}${!a.length&&i!==`open`?`<p class="mut">${m(`لا توجد مهام مطلوبة الآن. شكرًا لتعاونكم.`,`Nothing is needed right now. Thank you for your cooperation.`)}</p>`:``}</div>
  <div class="card"><h2>${m(`الإشعارات`,`Notifications`)}</h2>${en(5)?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${en(5)}</div>`:`<p class="mut">${m(`لا توجد إشعارات جديدة.`,`No new notifications.`)}</p>`}</div>`};let gr=()=>[,,].fill(null),_r=e=>(A.slots=A.slots||{})[e]||(A.slots[e]=gr()),vr=(e,t)=>{let n=Ct(e,t.id),r=O.arev.get(e.id+`_`+t.id)||{},i=O.psub.get(e.id+`_`+t.id),a=n===`none`||A.resend&&A.resend[e.id]&&n!==`approved`,o=_r(e.id),s=o.filter(Boolean).length,c=a?o.map((t,n)=>t?`<figure class="slot on"><img alt="" src="${t.url}"><button data-act="slotDel" data-id="${e.id}" data-i="${n}" aria-label="${m(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${m(`صورة `,`Photo `)}${n+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-slot="${e.id}" data-i="${n}" hidden><b>+</b><span>${m(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${m(`صورة `,`Photo `)}${n+1}</figcaption></label>`).join(``):(i?i.photos:[]).map((e,t)=>`<figure class="slot on"><img alt="" data-lazy="${tn(e)}" data-act="viewfile" data-k="${tn(e)}" style="cursor:pointer"><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></figure>`).join(``);return`<div class="card col" style="gap:8px" id="act_${e.id}"><div class="row sp"><h3>${h(e.title)}</h3>${E(wt,n)}</div><p class="sm">${h(e.desc)}</p><p class="xs mut">${h(S(e.sem))} — ${m(`آخر موعد للتنفيذ: `,`Due: `)}${g(e.due)}</p>${n===`more`&&r.note?`<p class="note">${h(r.note)}</p>`:``}
  <div class="row sp sm"><span>${m(`مطلوب صورتان لهذا النشاط`,`2 photos are required for this activity`)}</span><span class="b">${a?s:i?i.photos.length:0} / ${a||!i?2:Math.max(2,i.photos.length)}</span></div>
  <div class="slots">${c}</div>
  ${a?`<div class="row">${G(`slotSend`,A.sending===e.id?m(`جارٍ الإرسال…`,`Sending…`):m(`إرسال النشاط`,`Send activity`),{cls:`p`,ic:`up`,d:{id:e.id},dis:s<2||A.sending===e.id})}${n===`none`?``:G(`slotCancel`,m(`إلغاء`,`Cancel`),{d:{id:e.id}})}</div>${s<2?`<p class="xs mut">${m(`يُفعَّل الإرسال بعد إضافة الصورتين`,`Sending is enabled once both photos are added`)}</p>`:``}`:n===`approved`?``:`<div class="row">${G(`slotResend`,m(`تعديل الصور وإعادة الإرسال`,`Change photos and resend`),{cls:n===`more`?`p`:``,ic:`edit`,d:{id:e.id}})}</div>`}</div>`};B.p.acts=()=>{let e=pr();if(!e)return hr();let t=we(),n=N(),r=St(e.id,t,n);return`${K(`أنشطة أسرتي`,`My Family Activities`,e.name)}${mr()}${zt()}${r.length?`<div class="sgrid">${r.map(t=>vr(t,e)).join(``)}</div>`:`<div class="empty">${m(`لا توجد أنشطة محددة في هذا الفصل بعد.`,`No activities set for this semester yet.`)}</div>`}`},z.pAct=e=>{let t=O.acts.get(e.id);Jt(`acts`,t?{sem:t.sem}:null),setTimeout(()=>{let t=document.getElementById(`act_`+e.id);t&&t.scrollIntoView({block:`start`,behavior:`smooth`})},50)},z.slotDel=e=>{_r(e.id)[+e.i]=null,$()},z.slotResend=e=>{A.resend=A.resend||{},A.resend[e.id]=!0,A.slots[e.id]=gr(),$()},z.slotCancel=e=>{A.resend&&(A.resend[e.id]=!1),A.slots&&(A.slots[e.id]=gr()),$()},z.slotSend=async e=>{let t=pr(),n=_r(e.id);if(n.some(e=>!e))return I({code:`photos_required`});A.sending=e.id,$();try{let r=[];for(let e of n)r.push(await He(e.file,[`jpg`,`jpeg`,`png`,`webp`],`photo`));await L(`pActSend`,{actId:e.id,sid:t.id,fileIds:r}),A.slots[e.id]=gr(),A.resend&&(A.resend[e.id]=!1),A.sending=null,$(),Y(()=>`${Z(m(`شكرًا لكم`,`Thank you`))}<p>${m(`تم إرسال النشاط بنجاح. نشكر لكم مشاركتكم وتعاونكم مع قسم التربية الخاصة.`,`The activity was sent. Thank you for taking part and working with the Special Education Department.`)}</p><div class="row" style="justify-content:flex-end">${G(`close`,m(`إغلاق`,`Close`),{cls:`p`})}</div>`)}catch(e){A.sending=null,$(),I(e)}},B.p.survey=()=>{let e=pr();if(!e)return hr();let t=we(),n=Te(),r=Et(t,n),i=Ot(e.id,t,n),a=`${K(`استبيان رضا ولي الأمر عن الخدمات المقدمة`,`Parent Satisfaction Survey`,e.name+` — `+S(n))}${mr()}`;if(i===`done`)return`${a}<div class="card col" style="text-align:center"><span class="bd c-green" style="align-self:center">${m(`تم الاستكمال`,`Completed`)}</span><p>${m(`شكرًا وتقديرًا لمشاركتكم؛ رأيكم يساعدنا على تحسين الخدمات المقدمة لابنكم.`,`Thank you. Your view helps us improve the services your child receives.`)}</p></div>`;if(i!==`open`)return`${a}<div class="empty">${m(`استبيان هذا الفصل غير متاح حاليًا. سيصلك إشعار عند فتحه.`,`This semester’s survey is not open yet. You will be notified when it opens.`)}</div>`;let o=A.ans||{};return`${a}<div class="card col">${r.questions.map((e,t)=>`<div class="col" style="gap:6px"><span class="b">${t+1}. ${h(m(e.ar,e.en||e.ar))}</span><div class="likert">${me.map((e,n)=>`<label class="${o[t]===5-n?`on`:``}"><input type="radio" name="q${t}" data-ans="${t}" value="${5-n}"${o[t]===5-n?` checked`:``}>${h(m(e[0],e[1]))}</label>`).join(``)}</div></div>`).join(``)}
  ${H(m(`ما مقترحاتك أو ملاحظاتك لتحسين الخدمات المقدمة لابنك؟ (اختياري)`,`What suggestions or comments do you have to improve your child’s services? (optional)`),Mt(`svc`))}<div class="row">${G(`pSurveySend`,m(`إرسال الاستبيان`,`Send survey`),{cls:`p`})}</div></div>`},z.pSurveySend=async()=>{let e=pr(),t=Et(we(),Te()),n=A.ans||{};if(t.questions.some((e,t)=>!n[t]))return J(`أجب عن جميع الأسئلة قبل الإرسال.`,`Answer every question before sending.`);try{await L(`pSurveySend`,{sid:e.id,answers:t.questions.map((e,t)=>n[t]),comment:String(A.f.svc||``).trim()}),A.ans={},A.f={},q(`شكرًا لكم. تم إرسال الاستبيان.`,`Thank you. The survey was sent.`),$()}catch(e){I(e)}},B.p.memos=()=>{let e=pr();if(!e)return hr();let t=[...O.memos.values()].filter(t=>t.studentId===e.id&&(O.mrev.get(t.id)||{}).approved).sort((e,t)=>(e.year<t.year?1:e.year>t.year?-1:(t.sem||1)-(e.sem||1))||v.indexOf(e.subject)-v.indexOf(t.subject));return`${K(`مذكرات المراجعة`,`Review Notes`,e.name)}${mr()}${W([m(`المادة`,`Subject`),m(`الفصل الدراسي`,`Semester`),m(`العام`,`Year`),m(`الملف`,`File`),m(`التاريخ`,`Date`),``],t.map(e=>{let t=e.versions[e.versions.length-1];return[h(b(e.subject)),h(S(e.sem||1)),h(e.year),h(t.file.name),g(t.at),`<div class="row">${nn(t.file)}</div>`]}),m(`لا توجد مذكرات متاحة بعد.`,`No notes available yet.`))}`},B.p.cert=()=>{let e=pr();if(!e)return hr();let t=we();return`${K(`شهادة الشكر والتقدير`,`Certificate of Appreciation`,e.name)}${mr()}<div class="sgrid">${[1,2,3].map(n=>{let r=Tt(e.id,t,n),i=r.total&&r.ok===r.total;return`<div class="card col" style="gap:8px"><h3>${h(S(n))}</h3><div class="bar"><i style="width:${r.pct}%"></i></div><p class="sm mut">${r.total?m(`اعتُمد ${r.ok} من ${r.total} أنشطة`,`${r.ok} of ${r.total} activities approved`):m(`لا توجد أنشطة في هذا الفصل`,`No activities this semester`)}</p>${i?G(`cert`,m(`عرض الشهادة وتنزيلها`,`View and download certificate`),{cls:`p`,ic:`award`,d:{sid:e.id,sem:n}}):`<p class="xs mut">${m(`تصدر الشهادة بعد اعتماد جميع أنشطة الفصل.`,`The certificate is issued once all semester activities are approved.`)}</p>`}</div>`}).join(``)}</div>`};function yr(e,t,n,r,i,a){let o=String(t).split(` `),s=``;for(let t of o){let o=s?s+` `+t:t;e.measureText(o).width>i&&s?(e.fillText(s,n,r),r+=a,s=t):s=o}return s&&e.fillText(s,n,r),r+a}function br(e,t,n){let r=e.width=1600,i=e.height=1130,a=e.getContext(`2d`),o=k.role===`p`?we():M(),s=p===`ar`;a.fillStyle=`#fff`,a.fillRect(0,0,r,i),a.strokeStyle=`#1f7f74`,a.lineWidth=14,a.strokeRect(30,30,r-60,i-60),a.strokeStyle=`#b98a2f`,a.lineWidth=3,a.strokeRect(54,54,r-108,i-108);let c=te(`#logoimg`);try{if(c&&c.complete){let e=760*c.naturalHeight/c.naturalWidth;a.drawImage(c,(r-760)/2,90,760,e)}}catch{}a.direction=s?`rtl`:`ltr`,a.textAlign=`center`,a.fillStyle=`#1f7f74`,a.font=`700 84px "Readex Pro","IBM Plex Sans Arabic",sans-serif`,a.fillText(s?`شهادة شكر وتقدير`:`Certificate of Appreciation`,r/2,330),a.fillStyle=`#17302e`,a.font=`400 34px "IBM Plex Sans Arabic",sans-serif`;let l=yr(a,s?`يتقدم قسم التربية الخاصة في مجمع زايد التعليمي – سهيلة بخالص الشكر والتقدير إلى`:`The Special Education Department at Zayed Education Complex – Suhaila extends its sincere thanks and appreciation to`,r/2,420,1250,52);a.fillStyle=`#b98a2f`,a.font=`700 62px "Readex Pro","IBM Plex Sans Arabic",sans-serif`,a.fillText(t.parentName||(s?`ولي الأمر الكريم`:`the parent`),r/2,l+50),a.fillStyle=`#17302e`,a.font=`600 40px "IBM Plex Sans Arabic",sans-serif`,a.fillText((s?`ولي أمر الطالب: `:`Parent of: `)+t.name,r/2,l+130),a.font=`400 34px "IBM Plex Sans Arabic",sans-serif`,yr(a,s?`تقديرًا لمشاركة الأسرة وتعاونها في تنفيذ الأنشطة الأسرية خلال ${S(n)} من العام الدراسي ${o}، مع تمنياتنا لكم ولابنكم بدوام التوفيق والنجاح.`:`in recognition of the family’s participation and cooperation in completing the family activities during the ${S(n)} of academic year ${o}, with our best wishes for continued success.`,r/2,l+215,1250,54),a.font=`600 32px "IBM Plex Sans Arabic",sans-serif`,a.fillStyle=`#1f7f74`,a.fillText(s?`مجمع زايد التعليمي – سهيلة`:`Zayed Education Complex – Suhaila`,r*(s?.74:.26),i-150),a.fillText(s?`قسم التربية الخاصة`:`Special Education Department`,r*(s?.26:.74),i-150),a.fillStyle=`#5a716e`,a.font=`400 26px "IBM Plex Sans Arabic",sans-serif`,a.fillText(g(ne()),r/2,i-100)}z.cert=e=>{A.cert={sid:e.sid,sem:+e.sem},Y(()=>`${Z(m(`شهادة شكر وتقدير`,`Certificate of Appreciation`))}<canvas id="certcv" style="width:100%;height:auto;border:1px solid var(--line);border-radius:8px"></canvas><div class="row" style="justify-content:flex-end">${G(`certDl`,m(`تنزيل صورة`,`Download image`),{ic:`dl`,d:{t:`png`}})}${G(`certDl`,m(`تنزيل PDF للطباعة`,`Download PDF to print`),{cls:`p`,ic:`print`,d:{t:`pdf`}})}</div>`,!0);let t=()=>{let e=te(`#certcv`);e&&br(e,De(A.cert.sid),A.cert.sem)};t(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t)},z.certDl=e=>{let t=te(`#certcv`);if(t){if(e.t===`pdf`&&window.jspdf){let e=new window.jspdf.jsPDF({orientation:`l`,unit:`pt`,format:`a4`}),n=e.internal.pageSize.getWidth(),r=e.internal.pageSize.getHeight();e.addImage(t.toDataURL(`image/jpeg`,.95),`JPEG`,0,0,n,r),We(`certificate.pdf`,e.output(`blob`))}else t.toBlob(e=>We(`certificate.png`,e),`image/png`)}},document.addEventListener(`click`,e=>{Ye();let t=e.target.closest(`[data-act]`);if(t){if(t.disabled)return;let n=z[t.dataset.act];if(n)try{let r=n(t.dataset,t,e);r&&r.catch&&r.catch(I)}catch(e){I(e)}}else A.drop&&!e.target.closest(`.drop`)&&(A.drop=!1,$())}),document.addEventListener(`input`,e=>{let t=e.target,n=t.dataset;n.f&&(t.tagName===`TEXTAREA`||[`text`,`search`,`password`].includes(t.type))?(A.f[n.f]=t.value,n.re&&t.type===`search`&&(clearTimeout(A.tm),A.tm=setTimeout(()=>{$();let e=te(`[data-f="`+n.f+`"]`);e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},500))):n.sq!=null&&A.sv?A.sv.questions[+n.sq][n.l]=t.value:n.pe&&(A.pe=A.pe||{},A.pe[n.pe]=t.value)}),document.addEventListener(`change`,async e=>{let t=e.target,n=t.dataset,r=!!t.closest(`#modal`),i=()=>r?X():$();if(n.f){if(t.type===`checkbox`?A.f[n.f]=t.checked:(t.tagName===`SELECT`||t.type===`date`)&&(A.f[n.f]=t.value),n.pick)return En(t.value),$();n.re&&t.type!==`search`&&i()}else{if(n.v)return A[n.v]=t.value,A.edit=null,A.view===`reqs`&&A.f.rs&&En(A.f.rs),$();if(n.file)return A.files[n.file]=t.files[0]||null,i();if(n.sub)return A.rsubs=A.rsubs||[],A.rsubs=t.checked?[...A.rsubs,n.sub]:A.rsubs.filter(e=>e!==n.sub),$();if(n.rt)A.rteach=A.rteach||{},A.rteach[n.rt]=t.value;else{if(n.cp)return A.cp[n.cp]=n.cp===`sem`?+t.value:t.value,On(),X();if(n.mq){let e=A.mq;e[n.mq]=t.checked?[...e[n.mq]||[],n.k]:(e[n.mq]||[]).filter(e=>e!==n.k);let r=document.getElementById(`mqc_`+n.mq);r&&(r.textContent=e[n.mq].length)}else if(n.cps){let e=A.cp.m;e[n.cps]=t.checked?[...e[n.cps]||[],n.k]:(e[n.cps]||[]).filter(e=>e!==n.k)}else{if(n.pref)return j[n.pref]=t.checked,f.set(`prefs`,j),$();if(n.tg){if(n.tg===`all`)A.atg=t.checked?`all`:[];else{let e=A.atg===`all`?[]:A.atg||[];A.atg=t.checked?[...e,n.tg]:e.filter(e=>e!==n.tg)}return $()}if(n.svtg){let e=A.sv.targets||`all`;if(n.svtg===`all`)A.sv.targets=t.checked?`all`:[];else{let r=e===`all`?[]:e;A.sv.targets=t.checked?[...r,n.svtg]:r.filter(e=>e!==n.svtg)}return $()}if(n.cauto)return A.f.cauto=t.checked,$();if(n.svo)return A.sv.open=t.checked,$();if(n.pe)A.pe=A.pe||{},A.pe[n.pe]=t.value;else if(n.svd)A.sv.openDate=t.value;else{if(n.ans!=null)return A.ans=A.ans||{},A.ans[+n.ans]=+t.value,$();if(n.pph!=null){let e=t.files[0];if(!e||!/^image\//.test(e.type))return;let r=await qe(e);A.pph[+n.pph]={file:r,url:`data:image/jpeg;base64,`+await Ve(r)},X(),Yt()}else{if(n.slot){let e=t.files[0];if(!e||!/^image\//.test(e.type))return;let r=await qe(e);return _r(n.slot)[+n.i]={file:r,url:`data:image/jpeg;base64,`+await Ve(r)},$()}if(n.photo){for(let e of[...t.files].slice(0,3-A.photos.length))/^image\//.test(e.type)&&A.photos.push({file:e,url:`data:`+e.type+`;base64,`+await Ve(e)});return X()}}}}}}}),document.addEventListener(`focusout`,()=>{Kt&&setTimeout(()=>{Kt&&qt()},150)}),document.addEventListener(`keydown`,e=>{let t=e.target&&e.target.dataset&&e.target.dataset.f;if(e.key===`Enter`&&!k&&t){let e={pcode:`loginP`,tname2:`loginT`,tcode:`loginT`,sname:`loginS`,spw:`loginS`}[t];e&&z[e]()}e.key===`Escape`&&(Wt.length?Gt():A.drop&&(A.drop=!1,$()))}),(async function(){if($(),e.init){let t=await e.init();c=!0,xe=t.canAdmin,l=t.pwSet!==!1,ye=t.downloads,be=t.tts,Se=!t.db,$()}e.onChange&&e.onChange(()=>{k?Ie():Le()}),Re(),k&&(await Ie(!0),k&&$()),k||Le()})()}var f={png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,webp:`image/webp`},p=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(`,`)[1]),r.onerror=n,r.readAsDataURL(e)}),m=(e,t)=>e&&t&&e.at>t.at,h=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);async function ne(e,t,n){let{get:r,all:i,getBlob:a,name:o}=e,s=()=>i(`students`).filter(e=>e.active!==!1);if(!window.html2canvas||!window.jspdf)throw Object.assign(Error(`pdf_unavailable`),{code:`pdf_unavailable`});let c=(e,t)=>n===`ar`?e:t,l=n===`ar`?`ar-AE-u-nu-latn`:`en-GB`,u=e=>{if(!e)return`—`;let t=new Date(e.length===10?e+`T00:00:00`:e);return isNaN(+t)?`—`:t.toLocaleDateString(l,{day:`numeric`,month:`short`,year:`numeric`})},d=[`الأول`,`الثاني`,`الثالث`],ee=[`الأول`,`الثاني`,`الثالث`,`الرابع`,`الخامس`,`السادس`,`السابع`,`الثامن`,`التاسع`,`العاشر`,`الحادي عشر`,`الثاني عشر`],te=e=>c(`الفصل الدراسي `+d[e-1],[`First`,`Second`,`Third`][e-1]+` Semester`),ne=(e,t)=>c(`الصف `+(ee[e-1]||e),`Grade `+e)+` / `+(+t?c(`شعبة `+t,`Section `+t):c(`الشعبة غير محددة`,`section not set`)),re={sent:c(`تم الإرسال — بانتظار المراجعة`,`Sent — awaiting review`),approved:c(`معتمد`,`Approved`),more:c(`مطلوب استكمال`,`Needs completing`)},g=e=>{let t=r(`arev`,e.id);return m(t,e)?t.status===`approved`?`approved`:`more`:`sent`},_=e=>r(`students`,e),ie=i(`acts`).filter(e=>e.year===t),ae=i(`psub`),v=1123,y=document.createElement(`div`);y.style.cssText=`position:fixed;left:-20000px;top:0;width:794px`,y.innerHTML=`<style>
  .ap{width:794px;height:${v}px;background:#fff;color:#17302e;position:relative;box-sizing:border-box;padding:46px 46px 70px;font:13px/1.6 "IBM Plex Sans Arabic","Segoe UI",Tahoma,sans-serif;direction:${n===`ar`?`rtl`:`ltr`};overflow:hidden}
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
  .ap .e{border:1.5px dashed #d8e3e1;border-radius:10px;padding:16px;text-align:center;color:#5a716e}</style>`,document.body.appendChild(y);let oe=[],se=e=>h(c(`منصة دعم — قسم التربية الخاصة — مجمع زايد التعليمي – سهيلة — صفحة `,`Daam Platform — Special Education Department — Zayed Education Complex – Suhaila — Page `)+e),b=()=>{let e=document.createElement(`div`);return e.className=`ap`,e.innerHTML=`<div class="ap-b"></div><div class="ap-f">${se(oe.length+1)}</div>`,y.appendChild(e),oe.push(e),e.firstChild},ce=null,x=async e=>{ce||=b();let t=document.createElement(`div`);t.innerHTML=e;let n=t.firstElementChild;ce.appendChild(n),await Promise.all([...n.querySelectorAll(`img`)].map(e=>e.complete?null:e.decode().catch(()=>null))),ce.scrollHeight>ce.clientHeight&&ce.children.length>1&&(ce.removeChild(n),ce=b(),ce.appendChild(n))},S=async e=>{try{return`data:`+(f[e.ext]||`image/jpeg`)+`;base64,`+await p(await a(e))}catch{return``}};try{let e=(document.getElementById(`logoimg`)||{}).src||``;ce=b(),await x(`<div class="ap-cover"><img src="${e}" alt=""><h1>${h(c(`تقرير أنشطة أولياء الأمور`,`Parent Activities Report`))}</h1><div class="d">${h(c(`قسم التربية الخاصة`,`Special Education Department`))}</div><p>${h(c(`العام الدراسي `,`Academic year `)+t)}</p><p>${h(c(`إعداد: `,`Prepared by: `)+o)}</p><p class="m">${h(u(new Date().toISOString()))}</p></div>`);let n=[1,2,3].map(e=>{let t=ie.filter(t=>+t.sem===e),n=ae.filter(e=>t.some(t=>t.id===e.actId));return[t.length,new Set(n.map(e=>e.studentId)).size,n.length,n.filter(e=>g(e)===`approved`).length]}),r=[0,1,2,3].map(e=>n.reduce((t,n)=>t+n[e],0));ce=b(),await x(`<div><h2>${h(c(`ملخص العام الدراسي`,`Year summary`))}</h2><table><thead><tr>${[c(`الفصل الدراسي`,`Semester`),c(`أنشطة محددة`,`Activities set`),c(`أولياء أمور مشاركون`,`Parents taking part`),c(`مشاركات مرسلة`,`Submissions sent`),c(`مشاركات معتمدة`,`Submissions approved`)].map(e=>`<th>${h(e)}</th>`).join(``)}</tr></thead><tbody>${n.map((e,t)=>`<tr><td>${h(te(t+1))}</td>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}<tr class="t"><td>${h(c(`الإجمالي`,`Total`))}</td>${r.map(e=>`<td>${e}</td>`).join(``)}</tr></tbody></table></div>`);let i=s().length;for(let e of[1,2,3]){ce=b(),await x(`<h2>${h(te(e))}</h2>`);let t=ie.filter(t=>+t.sem===e).sort((e,t)=>e.at<t.at?-1:1);t.length||await x(`<p class="e">${h(c(`لا توجد أنشطة محددة في هذا الفصل`,`No activities were set this semester`))}</p>`);for(let e of t){let t=ae.filter(t=>t.actId===e.id&&_(t.studentId)).sort((e,t)=>_(e.studentId).name.localeCompare(_(t.studentId).name,`ar`)),n=e.targets===`all`?i:(e.targets||[]).length;await x(`<div class="ap-a"><h3>${h(e.title)}${e.active===!1?` <span class="m">(${h(c(`موقوف`,`Stopped`))})</span>`:``}</h3>${e.desc?`<p>${h(e.desc)}</p>`:``}<p class="m">${h(c(`الفترة: `,`Period: `)+u(e.start)+` — `+u(e.due))}</p><div class="bg"><span>${h(c(`المستهدفون`,`Targeted`))}: ${n}</span><span>${h(c(`شاركوا`,`Took part`))}: ${t.length}</span><span class="ok">${h(c(`معتمدة`,`Approved`))}: ${t.filter(e=>g(e)===`approved`).length}</span></div></div>`),t.length||await x(`<p class="m">${h(c(`لم تصل مشاركات في هذا النشاط.`,`No submissions for this activity.`))}</p>`);for(let e of t){let t=_(e.studentId),n=g(e),r=await Promise.all((e.photos||[]).map(S));await x(`<div class="ap-s"><div class="w"><b>${h(t.name)}</b><span>${h(ne(t.grade,t.section))}</span><span class="st st-${n}">${h(re[n])}</span><span>${h(u(e.at))}</span></div><div class="ph">${r.map(e=>e?`<img src="${e}" alt="">`:`<div></div>`).join(``)}</div></div>`)}}}document.fonts&&document.fonts.ready&&await document.fonts.ready;let a=new window.jspdf.jsPDF({orientation:`p`,unit:`pt`,format:`a4`}),l=a.internal.pageSize.getWidth(),d=a.internal.pageSize.getHeight();for(let e=0;e<oe.length;e++){let t=await window.html2canvas(oe[e],{scale:2,backgroundColor:`#ffffff`,width:794,height:v});e&&a.addPage(),a.addImage(t.toDataURL(`image/jpeg`,.9),`JPEG`,0,0,l,d)}return a.output(`blob`)}finally{y.remove()}}var re=`https://fmghricxauhjtsgicutv.supabase.co/functions/v1/daam?forceFunctionRegion=ap-northeast-1`,g=`daam.staffToken`,_={get(){try{return localStorage.getItem(g)}catch{return null}},set(e){try{e?localStorage.setItem(g,e):localStorage.removeItem(g)}catch{}}},ie=e=>Object.assign(Error(e),{code:e}),ae=new Set([`sync`,`publicInfo`,`login`,`logout`,`fileBegin`,`fileChunk`,`fileGet`]),v=null;async function y(e,t){if(e===`sync`&&v&&Date.now()-v.at<3e3){let e=v.snap;return v=null,e}let n=_.get(),r=!!n&&!ae.has(e),i;try{i=await fetch(re,{method:`POST`,headers:{"content-type":`application/json`,...n?{"x-daam-staff":n}:{}},body:JSON.stringify({op:e,data:t??{},...r?{withSync:!0}:{}})})}catch{throw ie(`network`)}let a;try{a=await i.json()}catch{throw ie(`server`)}if(!a||!a.ok)throw ie(a&&a.code||`server`);return v=a.snap?{snap:a.snap,at:Date.now()}:null,e===`login`&&_.set(a.result.token),e===`logout`&&_.set(null),a.result}y.pollMs=2e4,y.pdfInPage=ne,te(y);