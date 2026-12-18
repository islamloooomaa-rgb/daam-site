var e={awaiting:1,revision:2,resub:3,received:4,review:5,ready:6};function t(e,t){let n=t&&t.status||`awaiting`;return n===`revision`&&e.versions.length>(t&&t.ver||1)&&(n=`resub`),n}function n(e,t,n){return[...e].filter(e=>!e.deleted&&(!t||e.year===t)&&(!n||+e.sem==+n))}function r(r,i,a,o,s,c){let l=null,u=null,ee=(n,r)=>!n||e[t(r,c(r.id))]>e[t(n,c(n.id))];for(let e of n(s,a,o))e.subject===i&&(e.studentId==null?+r.section&&+e.grade==+r.grade&&+e.section==+r.section&&ee(u,e)&&(u=e):String(e.studentId)===String(r.id)&&ee(l,e)&&(l=e));return l||u}function i(e,n,i,a,o,s){let c=[...o],l={subs:a,required:a.length,uploaded:0,awaiting:0,received:0,review:0,revision:0,ready:0,remaining:0,pct:0,items:[]};for(let o of a){let a=r(e,o,n,i,c,s),u=a?t(a,s(a.id)):null;l.items.push({subject:o,exam:a,status:u}),a&&u&&(l.uploaded++,l[u===`resub`?`revision`:u]++)}return l.remaining=l.required-l.uploaded,l.pct=l.required?Math.round(l.ready/l.required*100):0,l}function a(e,t,n){return[...t].filter(t=>t.active!==!1&&(e.studentId==null?+t.grade==+e.grade&&!!+t.section&&+t.section==+e.section:String(e.studentId)===String(t.id))&&n(t.id,e.year,e.sem).includes(e.subject))}var o={"2026-2027":{s2:`2027-01-04`,s3:`2027-04-12`}};function s(e,t){let n=o[e];return n?t>=n.s3?3:t>=n.s2?2:1:0}var c=(e=Date.now())=>new Date(e+144e5).toISOString().slice(0,10);function l(){return typeof window<`u`&&`Notification`in window}async function u(){if(typeof navigator>`u`||!(`serviceWorker`in navigator))return null;try{return await navigator.serviceWorker.register(`/sw.js`)}catch{return null}}async function ee(){return l()?(await u(),Notification.requestPermission()):`unsupported`}async function te(e,t,n){if(typeof navigator<`u`&&`vibrate`in navigator&&navigator.vibrate?.([200,100,200]),!l()||Notification.permission!==`granted`)return;let r={body:t,icon:`/icon.svg`,badge:`/icon.svg`,lang:`ar`,dir:`rtl`,tag:`daam-${Date.now()}`,data:{url:n},vibrate:[200,100,200]},i=await u();i?await i.showNotification(e,r):new Notification(e,r)}var d=`https://cdnjs.cloudflare.com/ajax/libs/`,ne=d+`pdf.js/3.11.174/pdf.worker.min.js`,f={xlsx:{src:d+`xlsx/0.18.5/xlsx.full.min.js`,ready:()=>window.XLSX},pdfjs:{src:d+`pdf.js/3.11.174/pdf.min.js`,ready:()=>window.pdfjsLib},mammoth:{src:d+`mammoth/1.6.0/mammoth.browser.min.js`,ready:()=>window.mammoth},html2canvas:{src:d+`html2canvas/1.4.1/html2canvas.min.js`,ready:()=>window.html2canvas},jspdf:{src:d+`jspdf/2.5.1/jspdf.umd.min.js`,ready:()=>window.jspdf}},p={};function m(e){let t=f[e];return!t||typeof document>`u`?Promise.resolve(!1):t.ready()?Promise.resolve(!0):(p[e]||(p[e]=new Promise(n=>{let r=document.createElement(`script`);r.src=t.src,r.async=!0,r.crossOrigin=`anonymous`;let i=i=>{clearTimeout(a),i||(delete p[e],r.remove()),n(i&&!!t.ready())},a=setTimeout(()=>i(!1),3e4);r.onload=()=>i(!0),r.onerror=()=>i(!1),document.head.appendChild(r)})),p[e])}async function re(...e){return(await Promise.all(e.map(m))).every(Boolean)}function ie(){let e=()=>Object.keys(f).reduce((e,t)=>e.then(()=>m(t)),Promise.resolve());typeof window<`u`&&(window.requestIdleCallback?window.requestIdleCallback(e,{timeout:8e3}):setTimeout(e,3e3))}var ae=!1;function oe(e){if(ae)return;ae=!0,(document.getElementById(`logoimg`)||{}).src;let o=!1,l=!0,u=(e,t=document)=>t.querySelector(e),d={get(e,t){try{let n=localStorage.getItem(`daam.`+e);return n==null?t:JSON.parse(n)}catch{return t}},set(e,t){try{localStorage.setItem(`daam.`+e,JSON.stringify(t))}catch{}},del(e){try{localStorage.removeItem(`daam.`+e)}catch{}}},f=d.get(`lang`,`ar`),p=(e,t)=>f===`ar`?e:t,m=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),oe=()=>new Date().toISOString(),se=()=>f===`ar`?`ar-AE-u-nu-latn`:`en-GB`,h=e=>{if(!e)return`—`;let t=new Date(e.length===10?e+`T00:00:00`:e);return isNaN(t)?`—`:t.toLocaleDateString(se(),{day:`numeric`,month:`short`,year:`numeric`})},g=e=>{if(!e)return`—`;let t=new Date(e);return isNaN(t)?`—`:t.toLocaleString(se(),{day:`numeric`,month:`short`,year:`numeric`,hour:`numeric`,minute:`2-digit`})},_=e=>e>1048576?(e/1048576).toFixed(1)+` MB`:Math.max(1,Math.round(e/1024))+` KB`,ce={ar:[`اللغة العربية`,`Arabic`],math:[`الرياضيات`,`Mathematics`],isl:[`التربية الإسلامية`,`Islamic Education`],soc:[`الدراسات الاجتماعية`,`Social Studies`],sci:[`العلوم`,`Science`],en:[`اللغة الإنجليزية`,`English`],bio:[`الأحياء`,`Biology`],chem:[`الكيمياء`,`Chemistry`],phys:[`الفيزياء`,`Physics`]},v=Object.keys(ce),le=[`الأول`,`الثاني`,`الثالث`,`الرابع`,`الخامس`,`السادس`,`السابع`,`الثامن`,`التاسع`,`العاشر`,`الحادي عشر`,`الثاني عشر`],ue=[`الأولى`,`الثانية`,`الثالثة`,`الرابعة`,`الخامسة`,`السادسة`,`السابعة`,`الثامنة`],y=[`2024-2025`,`2025-2026`,`2026-2027`,`2027-2028`,`2028-2029`],b=e=>ce[e]?p(ce[e][0],ce[e][1]):e||`—`,de={العلوم:`sci`,"اللغة العربية":`ar`,الرياضيات:`math`,mathematics:`math`,"اللغة الإنجليزية":`en`,الفيزياء:`phys`,physics:`phys`,biology:`bio`,الأحياء:`bio`,chemistry:`chem`,الكيمياء:`chem`,"التربية الإسلامية":`isl`,"الدراسات الاجتماعية":`soc`,"التربية البدنية والصحية":[`التربية البدنية والصحية`,`Physical & Health Education`],المسرح:[`المسرح`,`Theatre`],"الفنون البصرية":[`الفنون البصرية`,`Visual Arts`],"العلوم الصحية":[`العلوم الصحية`,`Health Sciences`],ccdi:[`الحوسبة والتصميم الإبداعي والابتكار`,`Computing, Creative Design & Innovation`],"علوم 9 و10 + الكيمياء":[`العلوم والكيمياء`,`Science & Chemistry`],"مرشد أكاديمي":[`مرشد أكاديمي`,`Academic Advisor`],"اختصاصي مركز مصادر":[`اختصاصي مركز مصادر`,`Resource Centre Specialist`],"مجال 1":[`مجال 1`,`Domain 1`],"مجال 2":[`مجال 2`,`Domain 2`]},fe=e=>{let t=String(e||``).trim().replace(/\s+/g,` `),n=de[t.toLowerCase()];return t?n?typeof n==`string`?b(n):p(n[0],n[1]):t:``},pe=e=>String(e||``).toLowerCase().replace(/[\u064B-\u0652\u0640]/g,``).replace(/[أإآا]/g,`ا`).replace(/ة/g,`ه`).replace(/ى/g,`ي`).replace(/\s+/g,` `).trim(),me=e=>p(`الصف `+(le[e-1]||e),`Grade `+e),x=(e,t)=>me(+e)+` / `+(+t?p(`شعبة `+t,`Section `+t):p(`الشعبة غير محددة`,`section not set`)),S=e=>p(`الفصل الدراسي `+le[e-1],[`First`,`Second`,`Third`][e-1]+` Semester`),he=e=>p(`الحصة `+ue[e-1],`Period `+e),ge={f1:[`الاختبار التكويني الأول`,`First Formative Assessment`],f2:[`الاختبار التكويني الثاني`,`Second Formative Assessment`],other:[`اختبار آخر`,`Other Exam`],final:[`اختبار نهاية الفصل`,`End-of-Semester Exam`]},C=e=>p(ge[e][0],ge[e][1]),_e={awaiting:[`بانتظار الاستلام`,`Awaiting Receipt`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],review:[`قيد المراجعة`,`Under Review`,`violet`],revision:[`طلب التعديل`,`Revision Required`,`red`],resub:[`أُعيد الرفع بعد التعديل`,`Re-uploaded after revision`,`orange`],ready:[`جاهز للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs Submission`,`green`]},ve={new:[`جديدة`,`New`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],done:[`تم التنفيذ`,`Completed`,`green`]},ye={exam:[`اختبار`,`Exam`,`blue`],behavioral:[`دعم سلوكي`,`Behavioural support`,`red`],academic:[`دعم أكاديمي`,`Academic support`,`green`],help:[`طلب مساعدة`,`Help request`,`amber`]},be={new:[`جديد`,`New`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],in_progress:[`جاري التدخل`,`In progress`,`violet`],completed:[`مكتمل`,`Completed`,`green`]},w=(e,t)=>e[t]?p(e[t][0],e[t][1]):t,T=(e,t)=>`<span class="bd c-${e[t]?e[t][2]:`gray`}">${m(w(e,t))}</span>`,xe=[[`راضٍ جدًا`,`Very satisfied`],[`راضٍ`,`Satisfied`],[`محايد`,`Neutral`],[`غير راضٍ`,`Dissatisfied`],[`غير راضٍ إطلاقًا`,`Very dissatisfied`]],Se=[[`ما مدى رضاك عن الخدمات التعليمية المقدمة لابنك؟`,`How satisfied are you with the educational services provided to your child?`],[`ما مدى رضاك عن مستوى التواصل بينك وبين معلم التربية الخاصة؟`,`How satisfied are you with communication between you and the special education teacher?`],[`هل تلاحظ تحسنًا في مستوى ابنك الأكاديمي؟`,`Do you notice improvement in your child’s academic level?`],[`ما مدى مناسبة الأنشطة والمواد التعليمية لاحتياجات ابنك؟`,`How well do the activities and learning materials suit your child’s needs?`],[`هل تحصل على الدعم والإرشادات اللازمة لمتابعة ابنك في المنزل؟`,`Do you receive the support and guidance you need to follow up with your child at home?`],[`ما مدى رضاك عن سرعة الاستجابة لاستفساراتك وطلباتك؟`,`How satisfied are you with how quickly your questions and requests are answered?`],[`ما مدى رضاك بشكل عام عن خدمات قسم التربية الخاصة؟`,`Overall, how satisfied are you with the Special Education Department’s services?`]],Ce={home:`M3 11l9-8 9 8M5 10v10h14V10`,cal:`M4 6h16v14H4zM4 10h16M8 3v4M16 3v4`,up:`M12 16V4M7 9l5-5 5 5M4 20h16`,list:`M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01`,book:`M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11`,bell:`M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 20a2 2 0 004 0`,inbox:`M4 13l3-8h10l3 8v6H4zM4 13h5l1 2h4l1-2h5`,check:`M4 12l5 5L20 6`,users:`M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 11a3 3 0 100-6M22 20a5 5 0 00-4-5`,chart:`M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3`,arch:`M3 5h18v4H3zM5 9v10h14V9M10 13h4`,heart:`M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z`,form:`M9 4h6v3H9zM7 5H5v15h14V5h-2M9 12l2 2 4-4`,gear:`M12 9a3 3 0 100 6 3 3 0 000-6zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4`,award:`M12 14a5 5 0 100-10 5 5 0 000 10zM9 13l-1 8 4-2 4 2-1-8`,dl:`M12 4v12M7 11l5 5 5-5M4 20h16`,eye:`M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z`,trash:`M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13`,edit:`M4 20h4L19 9l-4-4L4 16zM13 7l4 4`,plus:`M12 5v14M5 12h14`,menu:`M4 6h16M4 12h16M4 18h16`,x:`M6 6l12 12M18 6L6 18`,out:`M10 4H5v16h5M15 8l4 4-4 4M9 12h10`,snd:`M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 010 6`,mute:`M4 10v4h4l5 4V6L8 10zM16 9l5 6M21 9l-5 6`,clock:`M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2`,file:`M6 3h8l4 4v14H6zM14 3v4h4`,copy:`M8 8h11v12H8zM5 16V4h11`,print:`M7 8V4h10v4M5 8h14v8h-2M7 14h10v6H7zM7 16H5V8`,hand:`M12 21a8 8 0 100-16M12 5v7M9 9l3 3 3-3`},E=e=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${Ce[e]||Ce.file}"/></svg>`,we=Object.keys({templates:`adm/v1/templates`,students:`adm/v1/students`,teachers:`adm/v1/teachers`,reqs:`adm/v1/reqs`,xrev:`adm/v1/xrev`,sstat:`adm/v1/sstat`,rstat:`adm/v1/rstat`,mrev:`adm/v1/mrev`,acts:`adm/v1/acts`,surveys:`adm/v1/surveys`,arev:`adm/v1/arev`,sopen:`adm/v1/sopen`,settings:`adm/v1/settings`,schedules:`schedules`,exams:`exams`,memos:`memos`,requests:`requests`,psub:`psub`,pans:`pans`,notifs:`notifs`,alog:`adm/v1/alog`,mreq:`adm/v1/mreq`,xtaken:`xtaken`,prompt:`adm/v1/prompt`,partners:`partners`,loans:`loans`,lbusy:`lbusy`,shelves:`adm/v1/shelves`,libhide:`adm/v1/libhide`,usage:`adm/v1/usage`,chunks:`chunks`}).filter(e=>e!==`chunks`),D={};we.forEach(e=>D[e]=new Map);let Te={},Ee=null,De=null,Oe=!0,ke=!1,Ae=!1,O=d.get(`session`,null),k={view:`home`,f:{},files:{},year:null,sem:null,tab:null,st:``,drop:!1,nav:!1},je=d.get(`prefs`,{sound:!0,voice:!0}),Me=()=>(D.settings.get(`main`)||{}).year||`2026-2027`,Ne=()=>+((D.settings.get(`main`)||{}).sem||1),A=()=>k.year||Me(),j=()=>+(k.sem||Ne()),M=()=>[...D.students.values()].filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||String(e.name).localeCompare(t.name,`ar`)),Pe=()=>[...D.teachers.values()].sort((e,t)=>String(e.name).localeCompare(t.name,`ar`)),Fe=e=>D.students.get(e),N=e=>(Fe(e)||{}).name||p(`طالب محذوف`,`Removed student`),Ie=e=>(e.studentId?N(e.studentId)+` — `:``)+x(e.grade,e.section),Le=()=>O&&O.role===`p`?o?M().filter(e=>e.parentCode&&e.parentCode===O.code):M():[];class Re extends Error{}let ze={forbidden:[`لا تملك صلاحية تنفيذ هذا الإجراء.`,`You do not have permission for this action.`],invalid:[`البيانات المدخلة غير مكتملة أو غير صحيحة.`,`The data entered is incomplete or not valid.`],bad_password:[`رمز الحماية غير صحيح.`,`The security code is not correct.`],bad_tcode:[`الرمز الشخصي غير صحيح. اطلب رمزك من معلم التربية الخاصة.`,`The personal code is not correct. Ask the special education teacher for your code.`],too_many:[`محاولات دخول خاطئة كثيرة. انتظر 15 دقيقة ثم حاول مرة أخرى.`,`Too many wrong sign-in attempts. Wait 15 minutes and try again.`],bad_code:[`رمز الدخول غير صحيح. تواصل مع معلم التربية الخاصة.`,`The access code is not correct. Contact the special education teacher.`],name_required:[`اكتب اسمك ليظهر في سجل الإجراءات.`,`Type your name so it appears in the action log.`],title_required:[`اكتب عنوان الشراكة.`,`Type the partnership title.`],not_approved:[`لم يعتمد معلم التربية الخاصة هذه الشراكة بعد.`,`The special education teacher has not approved this partnership yet.`],loan_dates:[`تاريخ الاستلام من اليوم فصاعدًا، وتاريخ الإرجاع بعده.`,`The collection date must be today or later, and the return date after it.`],loan_too_long:[`أقصى مدة للاستعارة 3 أيام.`,`A loan can last at most 3 days.`],shelf_hidden:[`أحد الأرفف في طلبك حُذف من المكتبة. احذف أدواته من الطلب.`,`One of the shelves in your request was removed from the library. Remove its tools from the request.`],loan_state:[`لا يمكن تنفيذ هذا الإجراء على الطلب في حالته الحالية.`,`This cannot be done to the request in its current state.`],photos_required1:[`أضف صورة واحدة على الأقل.`,`Add at least one photo.`],photos_required3:[`مطلوب 3 صور لما نُفّذ مع الطالب.`,`3 photos of what was done with the student are required.`],already_done:[`هذه الشراكة نُفّذت بالفعل.`,`This partnership has already been carried out.`],exam_taken:[`رفع معلم آخر اختبار هذه المادة لهذا الطالب في هذا الفصل.`,`Another teacher already uploaded this subject’s exam for this student this semester.`],exam_dup:[`سبق أن رفعت اختبار هذه المادة لهذا الصف والشعبة في هذا الفصل. استخدم «إعادة رفع الاختبار» من سجل الاختبارات.`,`You already uploaded this subject’s exam for this class and semester. Use “Re-upload exam” in the exam log.`],exam_missing:[`هذا الاختبار غير موجود.`,`This exam no longer exists.`],not_revision:[`إعادة الرفع متاحة فقط بعد طلب التعديل.`,`Re-upload is only available after a revision request.`],comment_required:[`اكتب الملاحظات والتعديلات المطلوبة قبل الإرسال.`,`Write the required comments and changes before sending.`],file_type:[`نوع الملف غير مدعوم أو أن محتواه لا يطابق نوعه.`,`The file type is not supported, or its content does not match its type.`],file_large:[`حجم الملف أكبر من الحد المسموح (20 ميجابايت).`,`The file is larger than the 20 MB limit.`],file_empty:[`الملف فارغ.`,`The file is empty.`],file_missing:[`الملف غير متاح حاليًا.`,`The file is not available right now.`],file_incomplete:[`لم يكتمل رفع الملف. حاول مرة أخرى.`,`The upload did not finish. Try again.`],teacher_dup:[`هذا الاسم موجود في القائمة.`,`This name is already in the list.`],student_missing:[`الطالب غير موجود.`,`The student was not found.`],survey_done:[`سبق إرسال الاستبيان لهذا الفصل.`,`The survey was already sent for this semester.`],survey_closed:[`استبيان هذا الفصل غير متاح حاليًا.`,`This semester’s survey is not open.`],survey_incomplete:[`أجب عن جميع الأسئلة قبل الإرسال.`,`Answer every question before sending.`],already_approved:[`سبق اعتماد هذه المشاركة.`,`This submission was already approved.`],sped_not_configured:[`لم تُضبط كلمة مرور معلم التربية الخاصة على الخادم بعد (SPED_PASSWORD).`,`The special education password has not been set on the server yet (SPED_PASSWORD).`],photos_required:[`مطلوب صورتان لإرسال النشاط.`,`2 photos are required to send the activity.`],pdf_unavailable:[`تعذّر إنشاء ملف PDF على الخادم: لا يتوفر متصفح للطباعة.`,`The PDF could not be created on the server: no browser is available for printing.`],sped_pw_setup:[`اختر كلمة مرور من 6 أحرف على الأقل.`,`Choose a password of at least 6 characters.`],sped_pw_missing:[`لم تُحدَّد كلمة مرور معلمي التربية الخاصة بعد.`,`The special education password has not been set yet.`],quota_exceeded:[`امتلأت مساحة التخزين. احذف بعض البيانات أو الملفات القديمة.`,`Storage is full. Remove some old data or files.`],confirm_word:[`اكتب كلمة «حذف» أو DELETE للتأكيد.`,`Type DELETE (or «حذف») to confirm.`],read_only:[`صلاحيتك على هذه الصفحة للقراءة فقط. اطلب من مالك المنصة صلاحية «مساهم».`,`You have read-only access to this page. Ask the platform owner for Contributor access.`],unauthorized:[`انتهت الجلسة. سجّل الدخول من جديد.`,`Your session ended. Please sign in again.`]};function Be(){O=null,d.del(`session`),St=null,He=``,we.forEach(e=>D[e]=new Map),an.length=0,Y(),cn(`home`),Ze()}function P(e){let t=e&&e.code,n=e instanceof Re?e.message:t&&ze[t]?p(ze[t][0],ze[t][1]):p(`تعذّر الحفظ. تحقق من الاتصال وحاول مرة أخرى.`,`Could not save. Check your connection and try again.`);rn(m(n),`err`),!(e instanceof Re)&&!(t&&ze[t])&&console.error(e),t===`unauthorized`&&O&&Be()}let Ve=(t,n)=>e(t,n),He=``;function Ue(e,t){let n=JSON.stringify(e.cols);if(n===He)return!1;He=n;for(let t of we){let n=new Map;(e.cols[t]||[]).forEach(e=>n.set(e.id,e)),D[t]=n,Te[t]=!0}return O&&O.role===`p`&&!O.name&&Le()[0]&&(O.name=p(`ولي أمر `,`Parent of `)+Le()[0].name,d.set(`session`,O)),Ct(t),!0}async function We(e){if(O)try{let t=await Ve(`sync`);Ae=!1,Ue(t,e)&&sn()}catch(e){e&&e.code===`unauthorized`?Be():Te.students||(Ae=!0,Q())}}async function F(e,t){let n=await Ve(e,t);return await We(),n}let Ge=!1,Ke=!1,qe=()=>{sn();let e=u(`#tqres`);e&&(e.innerHTML=xn());let t=u(`#puberr`);t&&(t.innerHTML=Ge?bn():``)};function Je(e){let t=new Map;(e.teachers||[]).forEach(e=>t.set(e.id,e)),D.teachers=t,Te.teachers=!0,D.settings=new Map([[`main`,{id:`main`,...e.settings||{}}]])}let Ye=(e,t)=>Promise.race([e,new Promise((e,n)=>setTimeout(()=>n(Object.assign(Error(`timeout`),{code:`network`})),t))]),Xe=e=>new Promise(t=>setTimeout(t,e));async function Ze(){if(!Ke){Ke=!0;try{let e=``;if(!Te.teachers){let t=d.get(`pub`,null);t&&Array.isArray(t.teachers)&&(Je(t),e=JSON.stringify(t),O||qe())}for(let t=0;t<3;t++)try{let t=await Ye(Ve(`publicInfo`),12e3),n={teachers:t.teachers||[],settings:t.settings||{}},r=JSON.stringify(n);if(d.set(`pub`,n),Ge=!1,O)return;r!==e&&(Je(n),qe());return}catch{if(O)return;t<2&&await Xe(1500*(t+1))}O||(Ge=!0,qe())}finally{Ke=!1}}}function Qe(){setInterval(()=>{O&&document.visibilityState!==`hidden`&&We()},e.pollMs||5e3),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&We()}),window.addEventListener(`focus`,()=>We())}let $e={pdf:`application/pdf`,png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,webp:`image/webp`,docx:`application/vnd.openxmlformats-officedocument.wordprocessingml.document`,pptx:`application/vnd.openxmlformats-officedocument.presentationml.presentation`,xlsx:`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`},et=e=>[`png`,`jpg`,`jpeg`,`webp`].includes(e.ext),tt=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(`,`)[1]),r.onerror=n,r.readAsDataURL(e)});async function nt(t,n,r){let i=(t.name.split(`.`).pop()||``).toLowerCase();if(!n.includes(i))throw new Re(p(`نوع الملف غير مدعوم. الأنواع المسموحة: `,`File type not supported. Allowed types: `)+n.join(`، `).toUpperCase());if(!t.size)throw new Re(p(`الملف فارغ.`,`The file is empty.`));if(t.size>20971520)throw new Re(p(`حجم الملف أكبر من الحد المسموح (20 ميجابايت).`,`The file is larger than the 20 MB limit.`));if(e.storeFile)return e.storeFile(t,r);let a=await Ve(`fileBegin`,{name:t.name,size:t.size,kind:r});for(let e=0;e<a.parts;e++)await Ve(`fileChunk`,{id:a.id,i:e,b64:await tt(t.slice(e*a.chunk,(e+1)*a.chunk))});return a.id}async function rt(t,n){if(t.removed)throw Error(`removed`);if(e.getBlob)return e.getBlob(t);let r=[];for(let e=0;e<t.n;e++){let i=await Ve(`fileGet`,{id:t.ref,i:e,...n?{dl:!0}:{}}),a=atob(i.b64),o=new Uint8Array(a.length);for(let e=0;e<a.length;e++)o[e]=a.charCodeAt(e);r.push(o)}return new Blob(r,{type:$e[t.ext]||`application/octet-stream`})}async function it(e,t){if(Ee)try{await Ee.save({filename:e,data:t})}catch(e){(!e||e.code!==`declined`)&&rn(p(`تعذّر تنزيل الملف في هذا العرض.`,`The file could not be downloaded in this view.`),`err`)}else try{let n=document.createElement(`a`);n.href=URL.createObjectURL(t instanceof Blob?t:new Blob([t])),n.download=e,document.body.appendChild(n),n.click(),n.remove()}catch{rn(p(`تعذّر تنزيل الملف.`,`The file could not be downloaded.`),`err`)}}async function at(e){if(e.removed)return K(`حُذف هذا الملف لتوفير المساحة، وبقي سجله.`,`This file was removed to save space; its record is kept.`);rn(p(`جارٍ تجهيز الملف…`,`Preparing the file…`));try{await it(e.name,await rt(e,!0))}catch{rn(p(`الملف غير متاح حاليًا.`,`The file is not available right now.`),`err`)}}async function ot(e,t){let n=e=>{let n=document.getElementById(t);return n&&(n.innerHTML=e),n};if(e.removed)n(`<p class="mut">${p(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</p>`);else{n(`<p class="mut">${p(`جارٍ تحميل الملف…`,`Loading the file…`)}</p>`);try{if(et(e)&&e.kind===`asset`){n(`<img alt="" src="/_blob/${m(e.ref)}">`);return}let r=await rt(e);if(et(e)){let t=n(`<img alt="">`);t&&(t.firstChild.src=`data:`+$e[e.ext]+`;base64,`+await tt(r));return}if(e.ext===`pdf`&&await re(`pdfjs`)){try{window.pdfjsLib.GlobalWorkerOptions.workerSrc=ne}catch{}let e=await window.pdfjsLib.getDocument({data:await r.arrayBuffer()}).promise,i=n(``);if(!i)return;let a=Math.min(e.numPages,40);for(let n=1;n<=a;n++){let r=await e.getPage(n),a=r.getViewport({scale:1.5}),o=document.createElement(`canvas`);if(o.width=a.width,o.height=a.height,!document.getElementById(t))return;i.appendChild(o),await r.render({canvasContext:o.getContext(`2d`),viewport:a}).promise}e.numPages>a&&i.insertAdjacentHTML(`beforeend`,`<p class="mut">${p(`عُرضت أول 40 صفحة. نزّل الملف لعرضه كاملًا.`,`First 40 pages shown. Download the file to see all of it.`)}</p>`);return}if(e.ext===`docx`&&await re(`mammoth`)){let e=await window.mammoth.extractRawText({arrayBuffer:await r.arrayBuffer()}),t=n(`<p class="mut sm">${p(`معاينة نصية لملف Word. نزّل الملف لمشاهدة التنسيق والصور.`,`Text preview of the Word file. Download it to see layout and images.`)}</p><pre></pre>`);t&&(t.querySelector(`pre`).textContent=e.value||``);return}n(`<p class="mut">${p(`المعاينة غير متاحة لهذا الملف هنا. استخدم زر التنزيل.`,`Preview is not available for this file here. Use the download button.`)}</p>`)}catch{n(`<p class="mut">${p(`تعذّر عرض الملف. جرّب تنزيله.`,`The file could not be displayed. Try downloading it.`)}</p>`)}}}function st(e){return new Promise(t=>{let n=new Image,r=URL.createObjectURL(e);n.onload=()=>{let i=Math.min(1,1400/Math.max(n.width,n.height)),a=document.createElement(`canvas`);a.width=Math.round(n.width*i),a.height=Math.round(n.height*i),a.getContext(`2d`).drawImage(n,0,0,a.width,a.height),URL.revokeObjectURL(r),a.toBlob(n=>t(n?new File([n],e.name.replace(/\.\w+$/,``)+`.jpg`,{type:`image/jpeg`}):e),`image/jpeg`,.82)},n.onerror=()=>{URL.revokeObjectURL(r),t(e)},n.src=r})}let ct=null;function lt(){try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;ct||=new e,ct.state===`suspended`&&ct.resume()}catch{}}function ut(e){if(!je.sound)return;lt();let t=ct;if(t)for(let n=0;n<e;n++)[880,1318.5].forEach((e,r)=>{let i=t.currentTime+n*.7+r*.18,a=t.createOscillator(),o=t.createGain();a.type=`sine`,a.frequency.value=e,o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.35,i+.02),o.gain.exponentialRampToValueAtTime(1e-4,i+.45),a.connect(o).connect(t.destination),a.start(i),a.stop(i+.5)})}function dt(e){je.voice&&e&&(De?De.speak(e,{language:f}).catch(()=>ft(e)):ft(e))}function ft(e){try{if(!(`speechSynthesis`in window))return;let t=new SpeechSynthesisUtterance(e);t.lang=f===`ar`?`ar-SA`:`en-GB`,t.rate=.95,window.speechSynthesis.cancel(),window.speechSynthesis.speak(t)}catch{}}let pt={radio:[`إذاعة مدرسية`,`School radio`,`blue`],project:[`مشروع`,`Project`,`violet`],support:[`حصة دعم`,`Support lesson`,`green`],competition:[`مسابقة (داخلية أو خارجية)`,`Competition (internal or external)`,`amber`],trip:[`رحلة`,`Trip`,`orange`],exhibition:[`معرض`,`Exhibition`,`blue`],event:[`فعالية`,`Event`,`green`],other:[`أخرى`,`Other`,`gray`]},mt={new:[`بانتظار موافقة التربية الخاصة`,`Awaiting special education approval`,`amber`],approved:[`معتمدة — بانتظار التنفيذ`,`Approved — to be carried out`,`blue`],declined:[`معتذر عنها`,`Declined`,`red`],done:[`منفذة`,`Carried out`,`green`]},ht={radio:`snd`,project:`form`,support:`hand`,competition:`award`,trip:`out`,exhibition:`eye`,event:`heart`,other:`plus`},gt=(e,t)=>e===`other`?t||w(pt,`other`):w(pt,e)+(t?` — `+t:``);function _t(e){let t=e.p||{},n=t.subject?b(t.subject):``,r=t.sem?S(t.sem):``,i=t.grade?x(t.grade,t.section):``,a=t.teacher||e.by||``,o=t.student?N(t.student):``,s=t.pt?gt(t.pt,t.title):``;switch(e.type){case`part_new`:return[p(`طلب شراكة جديد`,`New partnership request`),p(`${a} يطلب مشاركة ${o} في: ${s} — ${h(t.date)}`,`${a} asks for ${o} to take part in: ${s} — ${h(t.date)}`)];case`part_cancel`:return[p(`سحب طلب شراكة`,`Partnership request withdrawn`),p(`سحب ${a} طلب مشاركة ${o} في: ${s}`,`${a} withdrew the request for ${o}: ${s}`)];case`part_status`:return[p(`تحديث على طلب الشراكة`,`Update on your partnership request`),p(`${s} — ${o}: ${w(mt,t.status)}${t.comment?` — `+t.comment:``}`,`${s} — ${o}: ${w(mt,t.status)}${t.comment?` — `+t.comment:``}`)];case`part_done`:return O&&O.role===`p`?[p(`مشاركة جديدة لابنك`,`Your child took part`),p(`شارك ${o} في: ${s} — ${h(t.date)}. اطّلع على الصور في «مشاركات ابني».`,`${o} took part in: ${s} — ${h(t.date)}. See the photos under “My child’s participation”.`)]:[p(`تنفيذ شراكة`,`Partnership carried out`),p(`نفّذ ${a} مشاركة ${o} في: ${s} ورفع الصور`,`${a} carried out ${o}’s participation in: ${s} and uploaded the photos`)];case`loan_new`:return[p(`طلب استعارة أدوات`,`Tool loan request`),p(`${a} يطلب استعارة ${t.n} أداة من ${h(t.from)} إلى ${h(t.to)}${o?` — `+o:``}`,`${a} asks to borrow ${t.n} tool(s) from ${h(t.from)} to ${h(t.to)}${o?` — `+o:``}`)];case`loan_cancel`:return[p(`سحب طلب استعارة`,`Loan request withdrawn`),p(`سحب ${a} طلب استعارة ${t.n} أداة (${h(t.from)})`,`${a} withdrew the request for ${t.n} tool(s) (${h(t.from)})`)];case`loan_status`:return[p(`تحديث على طلب الاستعارة`,`Update on your loan request`),p(`استعارة ${t.n} أداة (${h(t.from)} — ${h(t.to)}): ${w(zr,t.status)}${t.status===`approved`?`. استلم الأدوات من التربية الخاصة.`:``}${t.comment?` — `+t.comment:``}`,`Loan of ${t.n} tool(s) (${h(t.from)} — ${h(t.to)}): ${w(zr,t.status)}${t.status===`approved`?`. Collect the tools from special education.`:``}${t.comment?` — `+t.comment:``}`)];case`loan_returned`:return[p(`تم تسجيل إرجاع الأدوات`,`Tool return recorded`),t.ok?p(`أُرجعت الأدوات سليمة. شكرًا لك.`,`The tools were returned in good condition. Thank you.`):p(`أُرجعت الأدوات مع ملاحظة: `,`The tools were returned with a note: `)+(t.comment||``)];case`loan_doc`:return O&&O.role===`p`?[p(`استخدم ابنك أداة تعليمية`,`Your child used a learning tool`),p(`استخدم ${o} مع ${a}: ${t.tools}. اطّلع على الصور في «مشاركات ابني».`,`${o} used with ${a}: ${t.tools}. See the photos under “My child’s participation”.`)]:[p(`توثيق استخدام أدوات`,`Tool use documented`),p(`وثّق ${a} استخدام: ${t.tools}${o?` مع `+o:``}`,`${a} documented the use of: ${t.tools}${o?` with `+o:``}`)];case`loan_late`:return O&&O.role===`t`?[p(`تأخرت في إرجاع الأدوات`,`Your borrowed tools are overdue`),p(`كان موعد إرجاع ${t.n} أداة ${h(t.to)}. أرجعها إلى التربية الخاصة في أقرب وقت.`,`${t.n} tool(s) were due back on ${h(t.to)}. Please return them to special education soon.`)]:[p(`تأخر إرجاع أدوات`,`Tools overdue`),p(`${a} لم يُرجع ${t.n} أداة، وكان موعد الإرجاع ${h(t.to)}`,`${a} has not returned ${t.n} tool(s), due ${h(t.to)}`)];case`sched_new`:return[p(`جدولة اختبار جديدة`,`New exam schedule`),p(`${a} جدول ${C(t.xt)} في ${n} — ${i} بتاريخ ${h(t.date)}`,`${a} scheduled ${C(t.xt)} in ${n} — ${i} on ${h(t.date)}`)];case`sched_edit`:return[p(`تعديل على جدولة اختبار`,`Exam schedule edited`),p(`عدّل ${a} جدولة ${C(t.xt)} في ${n} — ${i}، التاريخ ${h(t.date)}`,`${a} edited the schedule for ${C(t.xt)} in ${n} — ${i}, date ${h(t.date)}`)];case`sched_del`:return[p(`حذف جدولة اختبار`,`Exam schedule deleted`),p(`حذف ${a} جدولة ${C(t.xt)} في ${n} — ${i} بتاريخ ${h(t.date)}`,`${a} deleted the schedule for ${C(t.xt)} in ${n} — ${i} on ${h(t.date)}`)];case`sched_status`:return[p(`تحديث على جدولتك`,`Update on your schedule`),p(`${C(t.xt)} في ${n} — ${i}: ${w(ve,t.status)}`,`${C(t.xt)} in ${n} — ${i}: ${w(ve,t.status)}`)];case`exam_new`:return[p(`اختبار نهاية فصل جديد`,`New end-of-semester exam`),p(`رفع ${a} اختبار ${n} — ${r} — ${i}`,`${a} uploaded the ${n} exam — ${r} — ${i}`)];case`exam_reup`:return[p(`نسخة معدلة من اختبار`,`Revised exam uploaded`),p(`أعاد ${a} رفع اختبار ${n} — ${r} — ${i} بعد التعديل`,`${a} re-uploaded the ${n} exam — ${r} — ${i} after revision`)];case`exam_status`:return[p(`تحديث على اختبارك`,`Update on your exam`),p(`اختبار ${n} — ${r} — ${i}: ${w(_e,t.status)}`,`${n} exam — ${r} — ${i}: ${w(_e,t.status)}`)+(t.comment?p(` — الملاحظات: `,` — Comments: `)+t.comment:``)];case`exam_deleted`:return[p(`حُذف اختبارك`,`Your exam was removed`),p(`حذف معلم التربية الخاصة اختبار ${n} — ${r} — ${i}`,`The special education teacher removed the ${n} exam — ${r} — ${i}`)];case`memo_new`:return[p(`مذكرة مراجعة جديدة`,`New review notes`),p(`رفع ${a} مذكرة ${n} للطالب ${o}${r?` — `+r:``}`,`${a} uploaded ${n} notes for ${o}${r?` — `+r:``}`)];case`memo_ok`:return[p(`مذكرة مراجعة جديدة لابنك`,`New review notes for your child`),p(`أتيحت مذكرة ${n} للطالب ${o}${r?` — `+r:``}`,`${n} notes are now available for ${o}${r?` — `+r:``}`)];case`req_new`:return[p(`طلب دعم فوري`,`Instant support request`),p(`${w(ye,t.rt)} للطالب ${o} من ${a}`,`${w(ye,t.rt)} for ${o} from ${a}`)+(t.note?` — `+t.note:``)];case`req_status`:return[p(`تحديث على طلب الدعم`,`Update on your support request`),p(`${w(ye,t.rt)} — ${o}: ${w(be,t.status)}`,`${w(ye,t.rt)} — ${o}: ${w(be,t.status)}`)];case`act_new`:return[p(`نشاط أسري جديد`,`New family activity`),p(`أُضيف نشاط «${t.title}» — آخر موعد ${h(t.due)}`,`Activity “${t.title}” was added — due ${h(t.due)}`)];case`survey_open`:return[p(`استبيان الرضا متاح`,`Satisfaction survey is open`),p(`استبيان ${r} متاح الآن للإجابة`,`The ${r} survey is now open`)];case`remind`:return[p(`تذكير`,`Reminder`),p(`لديك أنشطة أو استبيان لم تُستكمل بعد. نشكر تعاونكم.`,`You have activities or a survey still to complete. Thank you for your cooperation.`)];case`act_sub`:return[p(`مشاركة نشاط جديدة`,`New activity submission`),p(`أرسل ولي أمر الطالب ${o} صور نشاط «${t.title}»`,`The parent of ${o} sent photos for “${t.title}”`)];case`survey_done`:return[p(`استبيان مكتمل`,`Survey completed`),p(`أكمل ولي أمر الطالب ${o} استبيان ${r}`,`The parent of ${o} completed the ${r} survey`)];case`act_rev`:return[t.status===`approved`?p(`تم اعتماد مشاركتك`,`Your submission was approved`):p(`مطلوب استكمال النشاط`,`Activity needs completing`),p(`نشاط «${t.title}»`,`Activity “${t.title}”`)+(t.note?` — `+t.note:``)]}return[e.type,``]}let vt=e=>!!O&&(O.role===`s`&&e.to===`sped`||O.role===`t`&&e.to===`t:`+O.name||O.role===`p`&&Le().some(t=>e.to===`p:`+t.id)),yt=()=>[...D.notifs.values()].filter(vt).sort((e,t)=>e.at<t.at?1:-1),bt=()=>`read.`+(O?O.role+`.`+(O.name||O.code):``),xt=()=>{let e=d.get(bt(),``);return yt().filter(t=>t.at>e).length},St=null;function Ct(e){let t=yt();if(e||!St){St=new Set(t.map(e=>e.id));return}let n=t.filter(e=>!St.has(e.id));if(n.forEach(e=>St.add(e.id)),!n.length)return;ut(n.some(e=>[`exam_new`,`exam_reup`,`req_new`,`memo_new`].includes(e.type))?2:1),n.slice(0,3).forEach(e=>{let[t,n]=_t(e);rn(`<b>${m(t)}</b><br>${m(n)}`,``,()=>wt(e.id),9e3)});let[r,i]=_t(n[0]);dt(r+`. `+i);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch{}Promise.resolve().then(()=>te(r,i,`/`)).catch(()=>{})}function wt(e){let t=D.notifs.get(e);k.drop=!1,t&&t.link?(cn(t.link.view,t.link.view===`memos`&&t.p&&t.p.sem?{sem:+t.p.sem,semView:`memos`}:null),t.link.open&&L[t.link.open]&&L[t.link.open]({id:t.link.id})):Q()}let Tt=e=>D.xrev.get(e);function I(e){return t(e,Tt(e.id))}let Et=e=>e.versions[e.versions.length-1];function Dt(e,t){return n(D.exams.values(),e,t)}let Ot=(e,t,n)=>D.reqs.get(`${t}_${n}_${e}`),kt=(e,t,n)=>(Ot(e,t,n)||{}).subjects||[];function At(e,t,n,i){return r(e,t,n,i,D.exams.values(),Tt)}function jt(e,t,n){return i(e,t,n,kt(e.id,t,n),D.exams.values(),Tt)}let Mt=e=>a(e,M(),kt),Nt=(e,t,n,r)=>((Ot(e.id,n,r)||{}).teachers||{})[t]||``,Pt=e=>(D.sstat.get(e.id)||{}).status||`new`,Ft=e=>(D.rstat.get(e.id)||{}).status||`new`,It=(e,t,n)=>[...D.acts.values()].filter(r=>r.active!==!1&&r.year===t&&+r.sem==+n&&(r.targets===`all`||(r.targets||[]).includes(e))).sort((e,t)=>e.at<t.at?-1:1);function Lt(e,t){let n=e.id+`_`+t,r=D.psub.get(n),i=D.arev.get(n);return r?i&&i.at>r.at?i.status:`sent`:`none`}let Rt={none:[`لم يُرسل`,`Not sent`,`gray`],sent:[`تم الإرسال — بانتظار المراجعة`,`Sent — awaiting review`,`blue`],approved:[`معتمد`,`Approved`,`green`],more:[`مطلوب استكمال`,`Needs completing`,`red`]};function zt(e,t,n){let r=It(e,t,n),i=r.filter(t=>Lt(t,e)===`approved`).length;return{total:r.length,ok:i,sent:r.filter(t=>Lt(t,e)!==`none`).length,pct:r.length?Math.round(i/r.length*100):0}}let Bt=(e,t)=>D.surveys.get(`${e}_${t}`),Vt=(e,t)=>!e.targets||e.targets===`all`||e.targets.includes(String(t));function Ht(e,t,n){let r=Bt(t,n);if(!r||!Vt(r,e))return`na`;let i=r.id+`_`+e,a=D.pans.get(i),o=D.sopen.get(i);return a&&!(o&&o.at>a.at)?`done`:!r.open||r.openDate&&r.openDate>oe().slice(0,10)?`closed`:`open`}let L={},R={t:{},s:{},p:{}},z=(e,t)=>k.f[e]==null?t??``:k.f[e],Ut=(e,t,n)=>`<option value="${m(e)}"${String(n)===String(e)?` selected`:``}>${m(t)}</option>`;function Wt(e,t,n){n||={};let r=n.val==null?z(e):n.val;return`<select data-f="${e}"${n.re?` data-re="1"`:``}>${n.ph===!1?``:`<option value="">${m(n.ph||p(`اختر…`,`Choose…`))}</option>`}${t.map(([e,t])=>Ut(e,t,r)).join(``)}</select>`}let B=(e,t,n)=>`<label class="f ${n||``}"><span>${m(e)}</span>${t}</label>`,Gt=(e,t,n)=>`<input type="${t||`text`}" data-f="${e}" value="${m(z(e))}" placeholder="${m(n||``)}">`,Kt=(e,t)=>`<textarea data-f="${e}" placeholder="${m(t||``)}">${m(z(e))}</textarea>`,V={subj:()=>v.map(e=>[e,b(e)]),grade:()=>le.map((e,t)=>[t+1,me(t+1)]),sec:()=>[1,2,3,4].map(e=>[e,p(`شعبة `+e,`Section `+e)]),per:()=>ue.map((e,t)=>[t+1,he(t+1)]),sem:()=>[1,2,3].map(e=>[e,S(e)]),year:()=>y.map(e=>[e,e]),xt:()=>[`f1`,`f2`,`other`].map(e=>[e,C(e)]),teach:()=>Pe().map(e=>[e.name,e.name+(e.subject?` — `+fe(e.subject):``)]),stu:()=>M().map(e=>[e.id,e.name])},H=(e,t,n)=>t.length?`<div class="tw"><table><thead><tr>${e.map(e=>`<th>${m(e)}</th>`).join(``)}</tr></thead><tbody>${t.map(e=>`<tr>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}</tbody></table></div>`:`<div class="empty">${m(n||p(`لا توجد بيانات بعد.`,`Nothing here yet.`))}</div>`,U=(e,t,n)=>(n||={},`<button class="btn ${n.cls||``}" data-act="${e}"${Object.entries(n.d||{}).map(([e,t])=>` data-${e}="${m(t)}"`).join(``)}${n.dis?` disabled`:``}>${n.ic?E(n.ic):``}${m(t)}</button>`),qt=(e,t,n)=>`<div class="filebox"><label class="btn">${E(`up`)}${p(`اختيار ملف`,`Choose file`)}<input type="file" data-file="${e}" accept="${t}" hidden></label><span class="sm ${k.files[e]?`b`:`mut`}">${k.files[e]?m(k.files[e].name)+` (`+_(k.files[e].size)+`)`:m(n)}</span></div>`,Jt=e=>`<div class="row"><label class="row sm"><span class="mut">${p(`العام الدراسي`,`Academic year`)}</span><select data-v="year" style="width:auto">${y.map(e=>Ut(e,e,A())).join(``)}</select></label>${e?`<label class="row sm"><span class="mut">${p(`الفصل`,`Semester`)}</span><select data-v="sem" style="width:auto">${[1,2,3].map(e=>Ut(e,S(e),j())).join(``)}</select></label>`:``}</div>`,Yt=[`blue`,`green`,`amber`],Xt=()=>k.semView===k.view,Zt=(e,t)=>`${W(e[0],e[1],p(`اختر الفصل الدراسي أولاً.`,`Choose the semester first.`))}${Jt()}
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:6px">${[1,2,3].map(e=>{let n=Yt[e-1],r=e===Ne()&&A()===Me();return`<button data-act="semPick" data-val="${e}" style="cursor:pointer;text-align:center;border:0;border-radius:16px;padding:26px 14px;background:var(--${n}-b);color:var(--${n});border-top:6px solid var(--${n});font:inherit;display:flex;flex-direction:column;align-items:center;gap:8px;min-height:150px;justify-content:center"><span style="font-size:2.4rem;font-weight:800;line-height:1">${e}</span><span style="font-size:1.25rem;font-weight:700">${m(S(e))}</span>${r?`<span class="bd c-${n}" style="border:1px solid currentColor">${p(`الفصل الحالي`,`Current semester`)}</span>`:``}<span class="sm" style="color:var(--ink);opacity:.75">${t}</span></button>`}).join(``)}</div>`,Qt=()=>{let e=j(),t=Yt[e-1];return`<div class="row sp" style="background:var(--${t}-b);color:var(--${t});border-inline-start:6px solid var(--${t});border-radius:12px;padding:10px 14px;margin-bottom:10px"><span style="font-size:1.15rem;font-weight:800">${m(S(e))} — ${m(A())}</span>${U(`semBack`,p(`تغيير الفصل الدراسي`,`Change semester`),{cls:`s`})}</div>`};L.semPick=e=>{k.sem=+e.val,k.semView=k.view,Q(),window.scrollTo(0,0)},L.semBack=()=>{k.semView=null,Q(),window.scrollTo(0,0)};let $t=()=>`<div class="tabs">${[1,2,3].map(e=>`<button class="tab ${j()===e?`on`:``}" data-act="setv" data-k="sem" data-val="${e}">${p(`الفصل الدراسي ${le[e-1]} | ${[`First`,`Second`,`Third`][e-1]} Semester`,`${[`First`,`Second`,`Third`][e-1]} Semester | الفصل الدراسي ${le[e-1]}`)}</button>`).join(``)}</div>`,en=e=>`<div class="pipe">${e.map(([e,t,n,r])=>`<button class="pp ${r&&r.on?`on`:``}" style="--k:var(--${n||`line`})" data-act="${r&&r.act||`go`}"${Object.entries(r||{}).filter(([e])=>e!==`on`&&e!==`act`).map(([e,t])=>` data-${e}="${m(t)}"`).join(``)}><b>${e}</b><span>${m(t)}</span></button>`).join(``)}</div>`,tn=e=>String(e).split(` | `)[0],W=(e,t,n)=>`<div><h1>${m(tn(p(e,t)))}</h1>${n?`<p class="mut">${m(n)}</p>`:``}</div>`,nn=(e,t)=>`<span class="row sm" style="gap:6px">${E(`file`)}<span class="b">${m(e.name)}</span><span class="mut">${_(e.size)}</span>${e.removed?`<span class="bd c-gray">${p(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</span>`:``}${t||``}</span>`;function rn(e,t,n,r){let i=document.createElement(`div`);i.className=`toast `+(t||``),i.setAttribute(`role`,t===`err`?`alert`:`status`),i.innerHTML=e,i.onclick=()=>{i.remove(),n&&n()},u(`#toasts`).appendChild(i),setTimeout(()=>i.remove(),r||(t===`err`?7e3:4500))}let G=(e,t)=>rn(m(p(e,t)),`ok`),K=(e,t)=>rn(m(p(e,t)),`err`),an=[];function q(e,t){an.push({fn:e,wide:t}),Y()}function J(){an.pop(),Y()}function Y(){let e=an[an.length-1],t=u(`#modal`);t.innerHTML=e?`<div class="ov" data-ov="1"><div class="md ${e.wide?`wide`:``}" role="dialog" aria-modal="true">${e.fn()}</div></div>`:``,e&&e.after&&e.after()}let X=e=>`<div class="row sp"><h2>${m(e)}</h2><button class="btn g s" data-act="close" aria-label="${p(`إغلاق`,`Close`)}">${E(`x`)}</button></div>`;function Z(e,t,n){k.askYes=t,q(()=>`${X(p(`تأكيد`,`Confirm`))}<p>${m(e)}</p><div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`askyes`,n||p(`تأكيد`,`Confirm`),{cls:`p`})}</div>`)}L.close=J,L.askyes=async()=>{let e=k.askYes;if(J(),e){try{await e()}catch(e){P(e)}Q()}};let on=!1;function sn(){let e=document.activeElement;e&&u(`#app`).contains(e)&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)&&e.type!==`checkbox`&&e.type!==`file`?on=!0:Q()}function cn(e,t){k.view=e,k.f={},k.files={},k.tab=null,k.st=``,k.edit=null,k.nav=!1,k.drop=!1,k.semView=null,Object.assign(k,t||{}),Q(),window.scrollTo(0,0)}function Q(){on=!1,document.documentElement.lang=f,document.documentElement.dir=f===`ar`?`rtl`:`ltr`,document.title=p(`دعم — قسم التربية الخاصة`,`Daam — Special Education Department`),u(`#app`).innerHTML=O?fn():wn(),ln()}function ln(){document.querySelectorAll(`img[data-lazy]`).forEach(async e=>{let t=k.fileReg&&k.fileReg[e.dataset.lazy];if(e.removeAttribute(`data-lazy`),t)try{e.src=`data:`+$e[t.ext]+`;base64,`+await tt(await rt(t))}catch{}})}let un=()=>`<div class="lang" role="group" aria-label="${p(`اللغة`,`Language`)}"><button type="button" lang="ar" aria-pressed="${f===`ar`}" class="${f===`ar`?`on`:``}" data-act="lang" data-l="ar">العربية</button><button type="button" lang="en" aria-pressed="${f===`en`}" class="${f===`en`?`on`:``}" data-act="lang" data-l="en">English</button></div>`;L.lang=e=>{f=e.l,d.set(`lang`,f),Q(),Y()};let $={t:[[`home`,`home`,`لوحة التحكم`,`Dashboard`],[`sched`,`cal`,`جدولة الاختبارات التكوينية`,`Formative Exam Scheduling`],[`upload`,`up`,`رفع اختبارات نهاية الفصول`,`Final Exam Upload`],[`log`,`list`,`سجل الاختبارات`,`Exam Log`],[`memos`,`book`,`رفع المذكرات`,`Upload Notes`],[`support`,`hand`,`طلبات الدعم الفوري`,`Instant Support Requests`]],s:[[`home`,`home`,`لوحة التحكم`,`Dashboard`],[`support`,`hand`,`طلبات الدعم الفوري`,`Instant Support Requests`],[`incoming`,`inbox`,`جدولة الاختبارات الواردة`,`Incoming Exam Schedules`],[`reqs`,`check`,`تحديد الاختبارات المطلوبة للطلاب`,`Student Exam Requirements`],[`review`,`eye`,`مراجعة اختبارات نهاية الفصول`,`Final Exam Review`],[`memos`,`book`,`مذكرات الطلاب`,`Student Notes`],[`reports`,`chart`,`تقارير متابعة الاختبارات`,`Exam Tracking Reports`],[`archive`,`arch`,`الأرشيف الإلكتروني`,`Electronic Archive`],[`acts`,`heart`,`أنشطة أولياء الأمور`,`Parent Activities`],[`surveys`,`form`,`استبيانات رضا أولياء الأمور`,`Parent Satisfaction Surveys`],[`students`,`users`,`الطلاب وأولياء الأمور`,`Students & Parents`],[`teachers`,`users`,`المعلمون`,`Teachers`],[`settings`,`gear`,`الإعدادات`,`Settings`]],p:[[`home`,`home`,`الرئيسية`,`Home`],[`acts`,`heart`,`أنشطة أسرتي`,`My Family Activities`],[`survey`,`form`,`استبيان رضا ولي الأمر`,`Parent Satisfaction Survey`],[`memos`,`book`,`مذكرات المراجعة`,`Review Notes`],[`cert`,`award`,`شهادة الشكر والتقدير`,`Certificate of Appreciation`]]};function dn(e){return O.role===`s`?e===`support`?[...D.requests.values()].filter(e=>Ft(e)===`new`).length:e===`partner`?[...D.partners.values()].filter(e=>e.status===`new`).length:e===`lib`?[...D.loans.values()].filter(e=>e.status===`new`||Wr(e)===`late`).length:e===`incoming`?[...D.schedules.values()].filter(e=>Pt(e)===`new`).length:e===`review`?Dt().filter(e=>[`awaiting`,`resub`].includes(I(e))).length:e===`acts`?[...D.psub.values()].filter(e=>{let t=D.acts.get(e.actId);return t&&Lt(t,e.studentId)===`sent`}).length:0:0}function fn(){let e=O.role,t=R[e][k.view]||R[e].home,n=xt(),r=e===`t`?p(`معلم التعليم العام`,`General education teacher`):e===`s`?p(`معلم التربية الخاصة`,`Special education teacher`):p(`ولي الأمر`,`Parent`),i;if(!Te.students||!Te.settings)i=`<div class="empty">${Ae?p(`تعذّر الوصول إلى البيانات حتى الآن. سيُعاد المحاولة تلقائيًا.`,`The data cannot be reached yet. Retrying automatically.`):p(`جارٍ تحميل البيانات…`,`Loading data…`)}</div>`;else try{i=t()}catch(e){console.error(e),i=`<div class="empty">${p(`حدث خطأ في عرض هذه الصفحة.`,`This page could not be displayed.`)}</div>`}return`<div class="shell">
  <aside class="side ${k.nav?`open`:``}"><div class="brandx"><div class="bx-mark" aria-hidden="true">دعم</div><div><div class="bx-t">${p(`مجمع زايد التعليمي`,`Zayed Education Complex`)}</div><div class="bx-t2">${p(`سهيلة`,`Suhaila`)}</div><div class="bx-s">${p(`قسم التربية الخاصة`,`Special Education Department`)}</div></div></div>
  <div class="dept">${p(`منصة دعم`,`Daam Platform`)}<small>${m(r)}</small></div>
  ${$[e].map(([e,t,n,r])=>{let i=dn(e);return`<button class="nv ${k.view===e?`on`:``}" data-act="go" data-view="${e}">${E(t)}<span>${m(p(n,r))}</span>${i?`<em>${i}</em>`:``}</button>`}).join(``)}
  <div style="margin-top:auto;padding-top:14px">${U(`logout`,p(`تسجيل الخروج`,`Sign out`),{cls:`g`,ic:`out`})}</div></aside>
  ${k.nav?`<div class="scrim" data-act="nav"></div>`:``}
  <div><header class="top"><button class="btn g s burger" data-act="nav" aria-label="${p(`القائمة`,`Menu`)}">${E(`menu`)}</button>
  <div class="grow"><div class="b" style="line-height:1.3">${m(O.name)}</div><div class="xs mut">${m(r)}${ke?` — `+p(`وضع محلي: البيانات لا تُحفظ`,`local mode: data is not saved`):``}</div></div>
  ${un()}<button class="btn g s" data-act="sound" title="${p(`الصوت والنطق`,`Sound and voice`)}" aria-label="${p(`الصوت والنطق`,`Sound and voice`)}">${E(je.sound?`snd`:`mute`)}</button>
  <button class="btn g s bell" data-act="drop" aria-label="${p(`الإشعارات`,`Notifications`)}">${E(`bell`)}${n?`<em>${n}</em>`:``}</button>
  ${k.drop?`<div class="drop">${pn(30)||`<p class="mut" style="padding:16px">${p(`لا توجد إشعارات.`,`No notifications.`)}</p>`}</div>`:``}</header>
  <main class="main">${i}</main></div></div>`}function pn(e){let t=k.readAt||d.get(bt(),``);return yt().slice(0,e).map(e=>{let[n,r]=_t(e);return`<button class="ni ${e.at>t?`un`:``}" data-act="notif" data-id="${e.id}"><span class="b sm">${m(n)}</span><br><span class="sm">${m(r)}</span><br><span class="xs mut">${g(e.at)}</span></button>`}).join(``)}L.go=e=>cn(e.view,e.st?{st:e.st}:null),L.nav=()=>{k.nav=!k.nav,Q()},L.drop=()=>{k.drop=!k.drop,k.drop&&(k.readAt=d.get(bt(),``),d.set(bt(),oe())),Q()},L.notif=e=>wt(e.id),L.sound=()=>{lt(),je.sound||Promise.resolve().then(()=>ee()).catch(()=>{}),je.sound=!je.sound,je.voice=je.sound,d.set(`prefs`,je),je.sound?(ut(1),G(`تم تشغيل التنبيه الصوتي والنطق.`,`Sound and voice alerts are on.`)):G(`تم إيقاف الصوت والنطق.`,`Sound and voice alerts are off.`),Q()},L.setv=e=>{k[e.k]=e.val,k.edit=null,Q()},L.logout=async()=>{try{await Ve(`logout`)}catch{}Be()},L.dl=()=>{k.pv&&at(k.pv)},L.viewfile=e=>{let t=k.fileReg&&k.fileReg[e.k];t&&gn(t)};function mn(e){k.fileReg=k.fileReg||{};let t=e.ref;return k.fileReg[t]=e,t}let hn=e=>{if(e.removed)return`<span class="bd c-gray">${p(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</span>`;let t=mn(e);return`${U(`viewfile`,p(`معاينة`,`Preview`),{cls:`s`,ic:`eye`,d:{k:t}})}${U(`dlfile`,p(`تنزيل`,`Download`),{cls:`s`,ic:`dl`,d:{k:t}})}`};L.dlfile=e=>{let t=k.fileReg&&k.fileReg[e.k];t&&at(t)};function gn(e){k.pv=e,q(()=>`${X(e.name)}<div class="pv" id="pv"></div><div class="row" style="justify-content:flex-end">${U(`dl`,p(`تنزيل الملف`,`Download file`),{ic:`dl`})}</div>`,!0),ot(e,`pv`)}let _n=[[`t`,`blue`,`book`,`معلم تعليم عام`,`General teacher`,`الاختبارات والمذكرات`,`Exams and notes`],[`s`,`pri`,`heart`,`معلم تربية خاصة`,`Special education teacher`,`الطلبة والتقارير`,`Students and reports`],[`p`,`gold`,`users`,`ولي أمر`,`Parent`,`أنشطة الأسرة والاستبيان`,`Family activities and survey`]],vn=()=>[`t`,`s`,`p`].includes(k.lrole)?k.lrole:k.lrole=d.get(`lrole`,`t`);L.lrole=e=>{k.lrole=e.r,d.set(`lrole`,e.r),Q();let t=u(`.rcards [data-r="`+e.r+`"]`);t&&t.focus()};let yn=()=>{let e=pe(z(`tq`));return e?Pe().filter(t=>{let n=pe(t.name);return n.split(` `).some(t=>t.startsWith(e))||n.includes(e)||pe(fe(t.subject)).includes(e)||pe(t.subject).includes(e)}).slice(0,8):[]},bn=()=>`<div class="lerr" role="alert"><p>${p(`تعذّر الاتصال بمنصة دعم الآن. تحقّق من اتصال الإنترنت ثم اضغط «إعادة المحاولة».`,`Daam cannot be reached right now. Check your internet connection, then press Try again.`)}</p>${U(`retryPublic`,p(`إعادة المحاولة`,`Try again`),{cls:`p`})}</div>`,xn=()=>{if(!Te.teachers)return Ge?``:z(`tq`).trim()?`<div class="skelrows" role="status" aria-label="${p(`جارٍ تحميل أسماء المعلمين`,`Loading teacher names`)}"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div>`:``;if(!z(`tq`).trim())return``;let e=yn();return e.length?e.map(e=>`<button type="button" class="tres" data-act="tpick" data-n="${m(e.name)}"><span>${m(e.name)}</span>${e.subject?`<span class="chip">${m(fe(e.subject))}</span>`:``}</button>`).join(``):`<p class="xs mut">${p(`لا يوجد اسم مطابق. جرّب جزءًا آخر من الاسم، أو اختر «اسمي غير موجود».`,`No matching name. Try another part of the name, or choose “My name is not listed”.`)}</p>`};L.tpick=e=>{k.f.tname=e.n,k.f.tq=``,Q();let t=u(`[data-f="tcode"]`);t&&t.focus()},L.tunpick=()=>{k.f.tname=``,k.f.tname2=``,Q();let e=u(`[data-f="tq"]`);e&&e.focus()},L.tother=()=>{k.f.tname=`__other`,k.f.tq=``,Q();let e=u(`[data-f="tname2"]`);e&&e.focus()};function Sn(){let e=z(`tname`),t=e&&e!==`__other`?Pe().find(t=>t.name===e):null;return e===`__other`?`${B(p(`اكتب اسمك الثلاثي`,`Type your full name`),Gt(`tname2`))}<button type="button" class="lnk" data-act="tunpick">${p(`ابحث عن اسمي في القائمة`,`Search for my name in the list`)}</button>`:e?`<div class="f"><span>${p(`اسم المعلم`,`Teacher name`)}</span><div class="tpicked"><div><div class="b">${m(e)}</div>${t&&t.subject?`<span class="chip">${m(fe(t.subject))}</span>`:``}</div>${U(`tunpick`,p(`تغيير`,`Change`),{cls:`s g`})}</div></div>`:`${B(p(`اسم المعلم`,`Teacher name`),`<input type="search" data-f="tq" autocomplete="off" value="${m(z(`tq`))}" placeholder="${m(p(`اكتب حرفين من اسمك أو مادتك`,`Type 2 letters of your name or subject`))}" aria-controls="tqres">`)}<div class="tlist" id="tqres" aria-live="polite">${xn()}</div><button type="button" class="lnk" data-act="tother">${p(`اسمي غير موجود في القائمة`,`My name is not in the list`)}</button>`}let Cn=e=>`<button type="button" class="lnk forgot" data-act="forgot">${e}</button>`;L.forgot=()=>q(()=>`${X(p(`نسيت الرمز؟`,`Forgot your code?`))}<div class="helpbox col"><p>${p(`لا نرسل الرمز عبر الموقع حفاظًا على الخصوصية. اطلبه ممن أعطاك إياه:`,`For privacy, codes are not sent through the site. Ask the person who gave it to you:`)}</p>
  <ul><li>${p(`رمز المعلمين: من قسم التربية الخاصة.`,`Teacher code: from the special education department.`)}</li><li>${p(`رمز ولي الأمر: اسأل معلم التربية الخاصة في المدرسة، وسيعطيك الرمز.`,`Parent code: ask the special education teacher at the school, who will give it to you.`)}</li></ul>
  
  <div class="row" style="justify-content:flex-end">${U(`close`,p(`حسنًا`,`OK`),{cls:`p`})}</div></div>`);function wn(){let e=vn(),t={t:`${o?`${Sn()}${B(p(`رمز دخول المعلمين`,`Teacher sign-in code`),`<input type="password" inputmode="numeric" class="ltr" data-f="tcode" autocomplete="off" value="${m(z(`tcode`))}">`)}`:B(p(`رمزك الشخصي (6 أرقام من معلم التربية الخاصة)`,`Your personal code (6 digits from the special education teacher)`),`<input type="password" inputmode="numeric" maxlength="6" class="ltr" data-f="tcode" autocomplete="off" value="${m(z(`tcode`))}">`)}${Cn(p(`نسيت الرمز؟`,`Forgot your code?`))}${U(`loginT`,p(`دخول المعلم`,`Enter as teacher`),{cls:`p`})}`,s:`${Oe?B(p(`اسمك كما يظهر في السجلات`,`Your name as shown in records`),`<input type="text" data-f="sname" value="${m(z(`sname`,d.get(`sname`,``)))}">`)+B(p(`رمز الحماية`,`Security code`),`<input type="password" class="ltr" data-f="spw" autocomplete="off" value="${m(z(`spw`))}">`)+(o&&!l?`<p class="xs mut">${p(`لم تُحدَّد كلمة مرور بعد: أول كلمة مرور تُدخلها (6 أحرف على الأقل) تصبح كلمة مرور معلمي التربية الخاصة، ويمكن تغييرها من الإعدادات.`,`No password has been set yet: the first password you enter (at least 6 characters) becomes the special education password. You can change it in Settings.`)}</p>`:``)+U(`loginS`,p(`دخول معلم التربية الخاصة`,`Enter as special education teacher`),{cls:`p`}):`<div class="note">${p(`هذه الواجهة متاحة لمالك المنصة ومن يمنحه صلاحية «محرر» فقط.`,`This interface is open only to the platform owner and people given the Editor role.`)}</div>`}</div>`,p:`${B(p(`رمز الدخول الذي استلمته من معلم التربية الخاصة`,`Access code you received from the special education teacher`),`<input type="text" inputmode="numeric" class="ltr" data-f="pcode" value="${m(z(`pcode`))}">`)}${Cn(p(`لم يصلك الرمز أو نسيته؟`,`Did not get your code, or forgot it?`))}${U(`loginP`,p(`دخول ولي الأمر`,`Enter as parent`),{cls:`p`})}`};return`<div class="login"><div class="lbar"><div class="lbrand"><b>${p(`دعم`,`Daam`)}</b><span>| ${p(`مجمع زايد التعليمي – سهيلة`,`Zayed Education Complex – Suhaila`)}</span></div>${un()}</div>
  <div class="lhero"><h1>${p(`أهلًا بك، من أنت؟`,`Welcome. Who are you?`)}</h1><p>${p(`اختر بطاقتك ثم أدخل الرمز. خطوتان فقط.`,`Choose your card, then type your code. Just two steps.`)}</p></div>
  ${ke?`<div class="note">${p(`قاعدة البيانات المشتركة غير متاحة في هذا العرض؛ تعمل المنصة مؤقتًا بدون حفظ.`,`The shared database is not available in this view; the platform is running without saving.`)}</div>`:``}
  <div id="puberr">${Ge?bn():``}</div>
  <div class="lgrid"><div class="rcards" role="tablist" aria-label="${p(`اختر صفتك`,`Choose who you are`)}">${_n.map(([t,n,r,i,a,o,s])=>`<button type="button" role="tab" id="lr_${t}" aria-controls="lpanel" aria-selected="${t===e}" data-act="lrole" data-r="${t}">${E(r)}<span><b>${m(p(i,a))}</b><small>${m(p(o,s))}</small></span></button>`).join(``)}</div>
  <div class="card col lform" role="tabpanel" id="lpanel" aria-labelledby="lr_${e}">${t[e]}</div></div>
  </div>`}async function Tn(e){let t=u(`#app [data-act^="login"]`),n=t&&t.innerHTML;if(t){if(t.disabled)return;t.disabled=!0,t.textContent=p(`جارٍ الدخول…`,`Signing in…`)}try{let t=await Ye(Ve(`login`,e),2e4);O={role:t.session.role,name:t.session.name,code:t.session.code},d.set(`session`,O),St=null,He=``,lt(),O.role===`s`&&(l=!0),await We(!0),cn(`home`),ie()}catch(e){t&&t.isConnected&&(t.disabled=!1,t.innerHTML=n),e&&(e.code===`network`||e.code===`server`)?rn(m(p(`تعذّر الوصول إلى منصة دعم. تحقّق من اتصال الإنترنت وحاول مرة أخرى.`,`Daam could not be reached. Check your internet connection and try again.`)),`err`):P(e)}}L.retryPublic=()=>{Ge=!1,qe(),Ze()},L.loginT=()=>{if(!o){let e=String(z(`tcode`)||``).trim();return e?Tn({role:`t`,password:e}):K(`اكتب رمزك الشخصي.`,`Type your personal code.`)}let e=z(`tname`);if(e===`__other`&&(e=String(z(`tname2`)).trim().replace(/\s+/g,` `)),!e||e.length<3)return K(`اختر اسمك من القائمة أو اكتبه.`,`Choose your name from the list or type it.`);let t=String(z(`tcode`)||``).trim();return t?Tn({role:`t`,name:e,password:t}):K(`اكتب رمز دخول المعلمين.`,`Type the teacher sign-in code.`)},L.loginS=()=>{let e=String(z(`sname`)||d.get(`sname`,``)).trim();return e.length<3?K(`اكتب اسمك ليظهر في سجل الإجراءات.`,`Type your name so it appears in the action log.`):(d.set(`sname`,e),Tn({role:`s`,name:e,password:String(z(`spw`))}))},L.loginP=()=>{let e=String(z(`pcode`)).trim();return e?Tn({role:`p`,code:e}):K(`رمز الدخول غير صحيح. تواصل مع معلم التربية الخاصة.`,`The access code is not correct. Contact the special education teacher.`)};let En=e=>[...D.schedules.values()].filter(t=>t.teacher===O.name&&(!e||t.year===e)),Dn=e=>Dt(e).filter(e=>e.teacher===O.name);R.t.home=()=>{let e=A(),t=Dn(e),n=e=>t.filter(t=>e===`revision`?[`revision`,`resub`].includes(I(t)):I(t)===e).length,r=pn(6);return`${W(`لوحة التحكم`,`Dashboard`,p(`مرحبًا، `,`Welcome, `)+O.name)}${Jt()}
  ${kn()}
  ${en([[En(e).length,p(`اختبارات جدولتها`,`Exams scheduled`),`gold`,{view:`sched`}],[t.length,p(`اختبارات رفعتها`,`Exams uploaded`),`pri`,{view:`log`,st:`all`}],[n(`received`),p(`تم استلامها`,`Received`),`blue`,{view:`log`,st:`received`}],[n(`review`),p(`قيد المراجعة`,`Under review`),`violet`,{view:`log`,st:`review`}],[n(`revision`),p(`تحتاج إلى تعديل`,`Need revision`),`red`,{view:`log`,st:`revision`}],[n(`ready`),p(`جاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`),`green`,{view:`log`,st:`ready`}]])}
  <div class="row">${U(`go`,p(`جدولة اختبار تكويني`,`Schedule a formative exam`),{cls:`p`,ic:`cal`,d:{view:`sched`}})}${U(`go`,p(`رفع اختبار نهاية الفصل`,`Upload a final exam`),{ic:`up`,d:{view:`upload`}})}${U(`go`,p(`رفع مذكرة لطالب`,`Upload notes for a student`),{ic:`book`,d:{view:`memos`}})}</div>
  <div class="card"><h2>${p(`آخر الإشعارات والتحديثات`,`Latest notifications and updates`)}</h2>${r?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${r}</div>`:`<p class="mut">${p(`ستظهر هنا تحديثات معلم التربية الخاصة على اختباراتك وجدولاتك.`,`Updates from the special education teacher on your exams and schedules will appear here.`)}</p>`}</div>`};function On(){let e=Me(),t=Ne(),n=[],r=new Date().toISOString().slice(0,10),i=new Date(Date.now()+6048e5).toISOString().slice(0,10);return Dn(e).filter(e=>I(e)===`revision`).forEach(e=>n.push({k:`orange`,ic:`edit`,t:p(`عدّل الاختبار وأعد رفعه: `,`Revise and re-upload the exam: `)+b(e.subject)+` — `+Ie(e),b:U(`reup`,p(`إعادة الرفع`,`Re-upload`),{cls:`s p`,ic:`up`,d:{id:e.id}})})),M().filter(e=>e.active!==!1).forEach(r=>kt(r.id,e,t).forEach(i=>{Nt(r,i,e,t)!==O.name||At(r,i,e,t)||n.push({k:`gold`,ic:`up`,t:p(`ارفع اختبار نهاية الفصل: `,`Upload the final exam: `)+b(i)+` — `+r.name+` (`+S(t)+`)`,b:U(`todoUp`,p(`رفع`,`Upload`),{cls:`s p`,ic:`up`,d:{sid:r.id,sj:i,sem:t}})})})),M().filter(e=>e.active!==!1).forEach(r=>In(r.id,e).forEach(i=>{Fn(r.id,e)&&Ln(r.id,i,e,t)===O.name&&!Pn(r.id,i,e,t)&&n.push({k:`violet`,ic:`book`,t:p(`ارفع مذكرة المراجعة: `,`Upload the review notes: `)+b(i)+` — `+r.name+` (`+S(t)+`)`,b:U(`memoOpen`,p(`رفع`,`Upload`),{cls:`s p`,ic:`up`,d:{sid:r.id,sj:i,sem:t}})})})),[...D.partners.values()].filter(e=>e.status===`approved`).sort((e,t)=>e.date<t.date?-1:1).forEach(e=>n.push({k:`green`,ic:`users`,t:p(`نفّذ الشراكة وارفع 3 صور: `,`Carry out the partnership and upload 3 photos: `)+gt(e.type,e.title)+` — `+N(e.studentId)+` — `+h(e.date),b:U(`partDoneOpen`,p(`رفع الصور`,`Upload photos`),{cls:`s p`,ic:`up`,d:{id:e.id}})})),O.role===`t`&&[...D.loans.values()].sort((e,t)=>e.from<t.from?-1:1).forEach(e=>{let t=Wr(e),r=U(`go`,p(`فتح`,`Open`),{cls:`s`,d:{view:`lib`}});t===`late`&&n.push({k:`red`,ic:`lib`,t:p(`متأخر: أرجع الأدوات المستعارة إلى التربية الخاصة (كان الموعد `,`Overdue: return the borrowed tools to special education (due `)+h(e.to)+`)`,b:r}),t===`approved`&&n.push({k:`blue`,ic:`lib`,t:p(`طلب الاستعارة معتمد: استلم الأدوات من التربية الخاصة — `,`Loan approved: collect the tools from special education — `)+h(e.from),b:r}),[`out`,`returned`].includes(e.status)&&!e.docAt&&n.push({k:`green`,ic:`up`,t:p(`وثّق استخدام الأدوات المستعارة بالصور: `,`Document the use of the borrowed tools with photos: `)+e.items.map(e=>e.name).join(`، `),b:U(`loanDocOpen`,p(`رفع الصور`,`Upload photos`),{cls:`s p`,ic:`up`,d:{id:e.id}})})}),En(e).filter(e=>e.date>=r&&e.date<=i).sort((e,t)=>e.date<t.date?-1:1).forEach(e=>n.push({k:`blue`,ic:`cal`,t:p(`اختبار تكويني قادم: `,`Upcoming formative exam: `)+b(e.subject)+` — `+x(e.grade,e.section)+` — `+h(e.date)+` — `+w(ve,Pt(e)),b:U(`go`,p(`فتح`,`Open`),{cls:`s`,d:{view:`sched`}})})),n}function kn(){let e=On();return`<div class="card"><h2>${p(`مطلوب منك الآن`,`Required from you now`)}${e.length?` <span class="bd c-amber">${e.length}</span>`:``}</h2>${e.length?`<div class="col" style="gap:8px">${e.map(e=>`<div class="row sp" style="border:1px solid var(--line);border-inline-start:4px solid var(--${e.k});border-radius:10px;padding:8px 12px"><span class="row" style="gap:8px">${E(e.ic)}<span>${m(e.t)}</span></span>${e.b}</div>`).join(``)}</div>`:`<p class="mut">${p(`لا يوجد ما يتطلب إجراءً منك الآن. ستظهر هنا الاختبارات المطلوبة منك وطلبات التعديل والاختبارات التكوينية القريبة.`,`Nothing needs your action right now. Exams assigned to you, revision requests and upcoming formative exams will appear here.`)}</p>`}</div>`}L.todoUp=e=>{cn(`upload`,{sem:+e.sem,semView:`upload`}),L.xUpOpen({sid:e.sid,sj:e.sj})},R.t.sched=()=>{let e=A(),t=j(),n=k.edit,r=En(e).filter(e=>+e.sem===t).sort((e,t)=>e.date<t.date?1:-1).map(e=>{let t=Pt(e);return[m(C(e.type)),m(b(e.subject)),m(x(e.grade,e.section)),h(e.date),m(he(e.period)),T(ve,t),m(e.notes||`—`),`<span class="xs mut">${g(e.at)}</span>`,`<div class="row">${U(`schedEdit`,p(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{id:e.id}})}${U(`schedDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]});return`${W(`جدولة الاختبارات التكوينية | Formative Exam Scheduling`,`Formative Exam Scheduling | جدولة الاختبارات التكوينية`)}${Jt()}${$t()}
  <div class="card col"><h2>${n?p(`تعديل الجدولة`,`Edit schedule`):p(`جدولة جديدة`,`New schedule`)} — ${m(S(t))}</h2><div class="fg">
  ${B(p(`نوع الاختبار`,`Exam type`),Wt(`type`,V.xt()))}${B(p(`تاريخ الاختبار`,`Exam date`),Gt(`date`,`date`))}${B(p(`المادة`,`Subject`),Wt(`subject`,V.subj()))}
  ${B(p(`الصف`,`Grade`),Wt(`grade`,V.grade()))}${B(p(`الشعبة`,`Section`),Wt(`section`,V.sec()))}${B(p(`الحصة`,`Period`),Wt(`period`,V.per()))}
  ${B(p(`ملاحظات (اختياري)`,`Notes (optional)`),Kt(`notes`),`w`)}</div>
  <div class="row">${U(`schedSave`,n?p(`حفظ التعديل`,`Save changes`):p(`إرسال الجدولة | Submit Schedule`,`Submit Schedule | إرسال الجدولة`),{cls:`p`,ic:`check`})}${n?U(`schedCancel`,p(`إلغاء`,`Cancel`)):``}</div></div>
  <h2>${p(`جدولاتي في هذا الفصل`,`My schedules this semester`)}</h2>
  ${H([p(`نوع الاختبار`,`Exam type`),p(`المادة`,`Subject`),p(`الصف والشعبة`,`Class`),p(`التاريخ`,`Date`),p(`الحصة`,`Period`),p(`الحالة`,`Status`),p(`ملاحظات`,`Notes`),p(`أُرسلت`,`Sent`),p(`الإجراءات`,`Actions`)],r,p(`لم ترسل أي جدولة في هذا الفصل بعد.`,`You have not submitted any schedule this semester yet.`))}`},L.schedEdit=e=>{let t=D.schedules.get(e.id);t&&(k.edit=e.id,k.sem=t.sem,k.f={type:t.type,date:t.date,subject:t.subject,grade:t.grade,section:t.section,period:t.period,notes:t.notes},Q(),window.scrollTo(0,0))},L.schedCancel=()=>{k.edit=null,k.f={},Q()},L.schedDel=e=>Z(p(`حذف هذه الجدولة نهائيًا؟ سيصل إشعار لمعلم التربية الخاصة.`,`Delete this schedule permanently? The special education teacher will be notified.`),async()=>{await F(`schedDel`,{id:e.id}),k.edit===e.id&&(k.edit=null,k.f={}),G(`حُذفت الجدولة وأُشعر معلم التربية الخاصة.`,`Schedule deleted and the special education teacher was notified.`)},p(`حذف`,`Delete`)),L.schedSave=async()=>{let e=k.f,t=A(),n=j();if(!e.type||!e.date||!e.subject||!e.grade||!e.section||!e.period)return K(`أكمل جميع الحقول: النوع، التاريخ، المادة، الصف، الشعبة، الحصة.`,`Complete all fields: type, date, subject, grade, section and period.`);let r={year:t,sem:n,type:e.type,date:e.date,subject:e.subject,grade:+e.grade,section:+e.section,period:+e.period,notes:String(e.notes||``).trim()},i=En(t).find(e=>e.id!==k.edit&&+e.sem===n&&e.type===r.type&&e.subject===r.subject&&+e.grade===r.grade&&+e.section===r.section),a=async()=>{let e=k.edit;await F(`schedSave`,e?{...r,id:e}:r),e?G(`تم حفظ تعديل الجدولة وإشعار معلم التربية الخاصة.`,`Schedule changes saved and the special education teacher was notified.`):G(`أُرسلت الجدولة إلى معلم التربية الخاصة. الحالة: جديدة.`,`Schedule sent to the special education teacher. Status: New.`),k.edit=null,k.f={},Q()};if(i)return Z(p(`سبق أن أرسلت جدولة لنفس الاختبار والمادة والصف والشعبة في هذا الفصل. هل تريد إرسال جدولة أخرى؟`,`You already submitted a schedule for the same exam, subject, grade and section this semester. Submit another one?`),a,p(`إرسال على أي حال`,`Submit anyway`));try{await a()}catch(e){P(e)}};let An=[`pdf`,`docx`,`pptx`],jn=[`pdf`,`docx`,`png`,`jpg`,`jpeg`];function Mn(e,t,n,r){let i=Dn(n).find(n=>+n.sem===r&&n.subject===t&&String(n.studentId)===String(e.id));if(i)return{kind:`mine`,x:i,st:I(i)};let a=[...D.xtaken.values()].find(i=>i.year===n&&+i.sem===r&&i.subject===t&&String(i.studentId)===String(e.id));if(a)return{kind:`other`,x:a,st:a.status};let o=Dn(n).find(n=>+n.sem===r&&n.subject===t&&n.studentId==null&&+n.grade==+e.grade&&+n.section==+e.section)||[...D.xtaken.values()].find(i=>i.year===n&&+i.sem===r&&i.subject===t&&i.studentId==null&&+i.grade==+e.grade&&+i.section==+e.section);return o?{kind:o.status?`other`:`mine`,x:o,st:o.status||I(o),section:!0}:{kind:`none`}}R.t.upload=()=>{if(!Xt())return Zt([`رفع اختبارات نهاية الفصول`,`Final Exam Upload`],p(`اضغط لرفع اختبارات نهاية هذا الفصل`,`Tap to upload this semester’s final exams`));let e=A(),t=j(),n=z(`fsj`),r=z(`fgr`),i=M().filter(e=>e.active!==!1&&(!r||+e.grade==+r)).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(r=>{let i=kt(r.id,e,t).filter(e=>!n||e===n);if(n&&!i.length)return``;let a=i.map(n=>{let i=Mn(r,n,e,t),a=i.kind===`other`?i.x.teacher:``,o=i.kind===`none`?`no`:i.st===`ready`?`ap`:`ok`,s=i.kind===`none`?p(`لم يُرفع — اضغط للرفع`,`Not uploaded — tap to upload`):(i.kind===`mine`?p(`رفعته أنت`,`Uploaded by you`):p(`رفعه: `,`Uploaded by: `)+a)+(i.section?p(` (ملف الشعبة)`,` (section file)`):``)+` — `+w(_e,i.st),c=i.kind===`none`?`xUpOpen`:i.kind===`mine`?`go`:``;return`<button class="tile ${o}"${c?` data-act="${c}"`:` disabled style="cursor:default"`} data-sid="${r.id}" data-sj="${n}" data-view="log">${E(i.kind===`none`?`up`:`check`)}<span>${m(b(n))}</span><span class="xs">${m(s)}</span></button>`}).join(``);return`<div class="card"><h3>${m(r.name)}</h3><p class="sm mut">${m(x(r.grade,r.section))}</p><div class="tiles">${a||`<span class="sm mut" style="grid-column:1/-1">${p(`لم يحدد معلم التربية الخاصة الاختبارات المطلوبة لهذا الطالب في هذا الفصل بعد.`,`The special education teacher has not set the required exams for this student this semester yet.`)}</span>`}</div></div>`}).join(``);return`${W(`رفع اختبارات نهاية الفصول | Final Exam Upload`,`Final Exam Upload | رفع اختبارات نهاية الفصول`,p(`اختبار مستقل لكل طالب: اضغط على المادة تحت اسم الطالب الذي تدرّسه لرفع الاختبار المُعدّ له. ما رفعه معلم آخر يظهر باسمه.`,`One exam per student: tap the subject under the name of a student you teach to upload the exam prepared for them. Exams another teacher uploaded show their name.`))}${Qt()}
  <div class="card"><div class="fg">${B(p(`المادة`,`Subject`),Wt(`fsj`,V.subj(),{re:!0,ph:p(`كل المواد`,`All subjects`)}))}${B(p(`الصف`,`Grade`),Wt(`fgr`,V.grade(),{re:!0,ph:p(`كل الصفوف`,`All grades`)}))}</div></div>
  ${i.trim()?`<div class="sgrid">${i}</div>`:`<div class="empty">${p(`لا يوجد طلاب مطابقون لهذه التصفية.`,`No students match this filter.`)}</div>`}`},L.xUpOpen=e=>{k.xup={sid:e.sid,sj:e.sj,sem:j(),year:A()},k.files.exam=null,k.f.xnotes=``,q(()=>{let e=k.xup;return`${X(p(`رفع اختبار نهاية الفصل — `,`Upload final exam — `)+b(e.sj)+` — `+N(e.sid))}<p class="sm mut">${m(S(e.sem)+` — `+e.year)}</p>
  <div class="f w"><span>${p(`ملف الاختبار`,`Exam file`)}</span>${qt(`exam`,`.pdf,.docx,.pptx`,p(`PowerPoint أو PDF أو Word حتى 20 ميجابايت`,`PowerPoint, PDF or Word up to 20 MB`))}</div>
  ${B(p(`ملاحظات (اختياري)`,`Notes (optional)`),Kt(`xnotes`),`w`)}
  <div class="row" style="justify-content:flex-end">${U(`examUp`,k.busy?p(`جارٍ الرفع…`,`Uploading…`):p(`رفع الاختبار`,`Upload exam`),{cls:`p`,ic:`up`,dis:k.busy})}</div>`})},L.examUp=async()=>{let e=k.xup,t=k.files.exam;if(e){if(!t)return K(`اختر ملف الاختبار.`,`Choose the exam file.`);k.busy=!0,Y();try{let n=await nt(t,An,`exam`);await F(`examUp`,{year:e.year,sem:+e.sem,subject:e.sj,sid:+e.sid,notes:String(k.f.xnotes||``).trim(),fileId:n}),k.busy=!1,k.xup=null,J(),G(`تم رفع الاختبار بنجاح. الحالة: بانتظار الاستلام.`,`Exam uploaded successfully. Status: Awaiting Receipt.`),Q()}catch(e){k.busy=!1,Y(),P(e)}}},R.t.log=()=>{let e=A(),t=k.st||`all`,n=Dn(e).filter(e=>t===`all`||(t===`revision`?[`revision`,`resub`].includes(I(e)):I(e)===t)).sort((e,t)=>e.at<t.at?1:-1).map(e=>{let t=I(e),n=D.xrev.get(e.id)||{};return[m(S(e.sem)),m(C(`final`)),m(b(e.subject)),m(Ie(e)),`—`,h(Et(e).at),T(_e,t),m(n.comment||`—`),`<div class="row">${hn(Et(e).file)}${U(`examHist`,p(`السجل`,`History`),{cls:`s`,ic:`clock`,d:{id:e.id}})}${[`revision`,`resub`].includes(t)?U(`reup`,p(`إعادة رفع الاختبار بعد التعديل | Re-upload Revised Exam`,`Re-upload Revised Exam`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``}</div>`]}),r=t===`all`?En(e).sort((e,t)=>e.date<t.date?1:-1).map(e=>[m(S(e.sem)),m(C(e.type)),m(b(e.subject)),m(x(e.grade,e.section)),h(e.date),`—`,T(ve,Pt(e)),`—`,U(`go`,p(`فتح الجدولة`,`Open scheduling`),{cls:`s`,d:{view:`sched`}})]):[],i=[[`all`,p(`الكل`,`All`)],...[`awaiting`,`received`,`review`,`revision`,`ready`].map(e=>[e,w(_e,e)])];return`${W(`سجل الاختبارات`,`Exam Log`,p(`كل ما رفعته أو جدولته، مع حالته وآخر ملاحظات معلم التربية الخاصة.`,`Everything you uploaded or scheduled, with its status and the latest review comments.`))}
  <div class="row sp">${Jt()}<div class="row">${i.map(([e,n])=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${m(n)}</button>`).join(``)}</div></div>
  ${H([p(`الفصل الدراسي`,`Semester`),p(`نوع الاختبار`,`Exam type`),p(`المادة`,`Subject`),p(`الصف والشعبة`,`Class`),p(`تاريخ الاختبار`,`Exam date`),p(`تاريخ الرفع`,`Uploaded`),p(`الحالة`,`Status`),p(`آخر ملاحظات معلم التربية الخاصة`,`Latest review comments`),p(`الإجراءات`,`Actions`)],[...n,...r],p(`لا توجد اختبارات مطابقة.`,`No matching exams.`))}`};function Nn(e){let t=D.xrev.get(e.id)||{},n=[];return e.versions.forEach(e=>n.push({at:e.at,html:`<span class="b">${e.v===1?p(`رفع النسخة الأولى`,`First version uploaded`):p(`رفع نسخة معدلة رقم `,`Revised version uploaded, no. `)+e.v}</span> — ${m(e.by)}${e.withdrawn?` <span class="bd c-gray">${p(`سحبها المعلم`,`Withdrawn by teacher`)}</span>`:``}<div class="row" style="margin-top:4px">${nn(e.file)}${hn(e.file)}</div>${e.notes?`<div class="sm mut">${m(e.notes)}</div>`:``}`})),(t.history||[]).forEach(e=>n.push({at:e.at,html:`${T(_e,e.status)} — ${m(e.by)} <span class="xs mut">(${p(`النسخة`,`version`)} ${e.ver})</span>${e.comment?`<div class="sm">${p(`الملاحظات: `,`Comments: `)}${m(e.comment)}</div>`:``}`})),n.sort((e,t)=>e.at<t.at?-1:1),`<ul class="tl">${n.map(e=>`<li><div class="xs mut">${g(e.at)}</div>${e.html}</li>`).join(``)}</ul>`}L.examHist=e=>{let t=D.exams.get(e.id);t&&q(()=>`${X(p(`سجل مراجعة الاختبار`,`Exam review history`)+` — `+b(t.subject)+` — `+Ie(t))}${Nn(t)}`)},L.reup=e=>{k.reupId=e.id,k.files.re=null,k.f.renotes=``,k.f.rewd=!1,q(()=>{let e=D.exams.get(k.reupId),t=D.xrev.get(k.reupId)||{};return`${X(p(`إعادة رفع الاختبار بعد التعديل`,`Re-upload revised exam`))}${t.comment?`<div class="note"><b>${p(`التعديلات المطلوبة: `,`Requested changes: `)}</b>${m(t.comment)}</div>`:``}<p class="sm mut">${m(b(e.subject))} — ${m(S(e.sem))} — ${m(Ie(e))}</p>${qt(`re`,`.pdf,.docx,.pptx`,p(`اختر النسخة المعدلة (PowerPoint أو PDF أو Word)`,`Choose the revised version (PowerPoint, PDF or Word)`))}${B(p(`ملاحظات للمراجع (اختياري)`,`Notes for the reviewer (optional)`),Kt(`renotes`))}<label class="chk ${k.f.rewd?`on`:``}"><input type="checkbox" data-f="rewd" data-re="1"${k.f.rewd?` checked`:``}>${p(`سحب النسخة السابقة من العرض (تبقى محفوظة في سجل الأرشيف)`,`Withdraw the previous version from view (it stays in the archive log)`)}</label><div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`reupSave`,p(`رفع النسخة المعدلة`,`Upload revised version`),{cls:`p`,ic:`up`})}</div>`})},L.reupSave=async(e,t)=>{let n=D.exams.get(k.reupId),r=k.files.re;if(n){if(!r)return K(`اختر ملف النسخة المعدلة.`,`Choose the revised file.`);t.disabled=!0;try{let e=await nt(r,An,`exam`);await F(`examReup`,{id:n.id,fileId:e,notes:String(k.f.renotes||``).trim(),withdraw:!!k.f.rewd}),J(),G(`تم رفع النسخة المعدلة وإشعار معلم التربية الخاصة.`,`Revised version uploaded and the special education teacher was notified.`),Q()}catch(e){t.disabled=!1,P(e)}}};let Pn=(e,t,n,r)=>{for(let i of D.memos.values())if(String(i.studentId)===String(e)&&i.subject===t&&i.year===n&&+(i.sem||1)==+r)return i;return null},Fn=(e,t)=>D.mreq.get(t+`_`+e),In=(e,t)=>{let n=Fn(e,t);return n?v.filter(e=>n.subjects.includes(e)):v},Ln=(e,t,n,r)=>{let i=Fe(e);return i?Nt(i,t,n,r):``},Rn=(e,t,n)=>{let r=In(e,t);return v.filter(i=>r.includes(i)||Pn(e,i,t,n))};function zn(e){let t=A(),n=j(),r=M();return r.length?`<div class="sgrid">${r.map(r=>`<div class="card"><h3>${m(r.name)}</h3><p class="sm mut">${m(x(r.grade,r.section))}</p><div class="tiles">${Rn(r.id,t,n).map(i=>{let a=Pn(r.id,i,t,n),o=a&&(D.mrev.get(a.id)||{}).approved,s=Ln(r.id,i,t,n),c=O.role===`t`&&s===O.name;return`<button${c&&!a?` style="outline:2px solid var(--amber);outline-offset:-2px"`:``} class="tile ${a?o?`ap`:`ok`:`no`}" data-act="${e}" data-sid="${r.id}" data-sj="${i}">${E(a?`check`:`up`)}<span>${m(b(i))}</span><span class="xs">${a?o?p(`معتمدة ومتاحة لولي الأمر`,`Approved, shared with parent`):p(`تم الرفع`,`Uploaded`):Fn(r.id,t)?p(`مطلوبة — لم تُرفع`,`Required — not uploaded`):p(`لم تُرفع مذكرة`,`No notes uploaded`)}</span>${s?`<span class="xs" style="opacity:.8">${c?p(`مطلوبة منك`,`Required from you`):p(`المسؤول: `,`Responsible: `)+m(s)}</span>`:``}</button>`}).join(``)||`<span class="sm mut" style="grid-column:1/-1">${p(`لا توجد مذكرات مطلوبة لهذا الطالب.`,`No notes are required for this student.`)}</span>`}</div></div>`).join(``)}</div>`:`<div class="empty">${p(`لا يوجد طلاب مسجلون بعد. يضيفهم معلم التربية الخاصة من قسم «الطلاب وأولياء الأمور».`,`No students registered yet. The special education teacher adds them under “Students & Parents”.`)}</div>`}R.t.memos=()=>Xt()?`${W(`رفع المذكرات`,`Upload Notes`,p(`اضغط على المادة تحت اسم الطالب لرفع مذكرته لهذا الفصل.`,`Tap a subject under a student’s name to upload that student’s notes for this semester.`))}${Qt()}${zn(`memoOpen`)}`:Zt([`رفع المذكرات`,`Upload Notes`],p(`اضغط لرفع مذكرات هذا الفصل`,`Tap to upload this semester’s notes`));function Bn(e,t,n){let r=A(),i=k.memo&&k.memo.sem||j(),a=Pn(e,t,r,i),o=a?a.versions:[],s=a&&(D.mrev.get(a.id)||{}).approved;return`${X(b(t)+` — `+N(e)+` — `+S(i))}
  ${a?`<div class="col" style="gap:8px">${o.slice().reverse().map((e,t)=>`<div class="card" style="padding:12px"><div class="row sp">${nn(e.file,t===0?` <span class="bd c-green">${p(`الحالية`,`Current`)}</span>`:` <span class="bd c-gray">${p(`نسخة سابقة`,`Earlier version`)}</span>`)}<div class="row">${hn(e.file)}</div></div><div class="xs mut">${p(`رفعها: `,`Uploaded by: `)}${m(e.teacher)} — ${g(e.at)}</div></div>`).join(``)}</div>`:`<div class="empty">${p(`لم تُرفع مذكرة لهذه المادة بعد.`,`No notes uploaded for this subject yet.`)}</div>`}
  ${n?`<h3>${a?p(`رفع نسخة جديدة`,`Upload a new version`):p(`رفع المذكرة`,`Upload notes`)}</h3>${qt(`memo`,`.pdf,.docx,.png,.jpg,.jpeg`,p(`PDF أو Word أو صورة`,`PDF, Word or image`))}<div class="row" style="justify-content:flex-end">${U(`memoSave`,p(`رفع المذكرة`,`Upload notes`),{cls:`p`,ic:`up`})}</div>`:a?`<div class="row sp"><span>${s?`<span class="bd c-blue">${p(`معتمدة ومتاحة لولي الأمر`,`Approved and shared with the parent`)}</span>`:`<span class="bd c-green">${p(`تم الرفع — لم تُعتمد بعد`,`Uploaded — not approved yet`)}</span>`}</span>${U(`memoApprove`,s?p(`إلغاء الاعتماد`,`Withdraw approval`):p(`اعتماد وإتاحة لولي الأمر`,`Approve and share with parent`),{cls:s?``:`p`,ic:`check`})}</div><div class="row" style="justify-content:flex-end">${U(`memoDel`,p(`حذف المذكرة نهائيًا`,`Delete these notes permanently`),{cls:`s d`,ic:`trash`})}</div>`:``}`}L.memoOpen=e=>{k.memo={sid:e.sid,sj:e.sj,sem:+(e.sem||j())},k.files.memo=null,q(()=>Bn(k.memo.sid,k.memo.sj,O.role===`t`))},L.memoSave=async(e,t)=>{let{sid:n,sj:r,sem:i}=k.memo,a=k.files.memo,o=A();if(!a)return K(`اختر ملف المذكرة.`,`Choose the notes file.`);t.disabled=!0;try{await F(`memoSave`,{sid:n,sj:r,year:o,sem:i,fileId:await nt(a,jn,`memo`)}),k.files.memo=null,G(`تم رفع المذكرة وإشعار معلم التربية الخاصة.`,`Notes uploaded and the special education teacher was notified.`),Y(),Q()}catch(e){t.disabled=!1,P(e)}},R.t.support=()=>{let e=[...D.requests.values()].filter(e=>e.teacher===O.name).sort((e,t)=>e.at<t.at?1:-1).slice(0,40);return`${W(`طلبات الدعم الفوري`,`Instant Support Requests`,p(`اختر نوع الطلب من بطاقة الطالب ليصل تنبيه فوري لمعلم التربية الخاصة.`,`Pick a request type on the student card to alert the special education teacher at once.`))}
  <div class="sgrid">${M().map(e=>`<div class="card"><h3>${m(e.name)}</h3><p class="sm mut">${m(x(e.grade,e.section))}</p><div class="rq">${Object.keys(ye).map(t=>`<button class="c-${ye[t][2]}" data-act="reqNew" data-sid="${e.id}" data-rt="${t}">${m(w(ye,t))}</button>`).join(``)}</div></div>`).join(``)||`<div class="empty">${p(`لا يوجد طلاب مسجلون بعد.`,`No students registered yet.`)}</div>`}</div>
  <h2>${p(`طلباتي`,`My requests`)}</h2>${H([p(`النوع`,`Type`),p(`الطالب`,`Student`),p(`الملاحظة`,`Note`),p(`أُرسل`,`Sent`),p(`الحالة`,`Status`),p(`الإجراء والنتيجة`,`Action and outcome`)],e.map(e=>{let t=D.rstat.get(e.id)||{};return[T(ye,e.type),m(N(e.studentId)),m(e.note||`—`),g(e.at),T(be,Ft(e)),m([t.action,t.outcome].filter(Boolean).join(` — `)||`—`)]}),p(`لم ترسل أي طلب بعد.`,`You have not sent any request yet.`))}`},L.reqNew=e=>{k.rq=e,k.f.rqnote=``,q(()=>`${X(w(ye,k.rq.rt)+` — `+N(k.rq.sid))}${B(p(`ملاحظة (اختياري)`,`Note (optional)`),Kt(`rqnote`,p(`مثال: الاختبار في الحصة الثالثة — قاعة 12`,`Example: the exam is in period 3 — room 12`)))}<div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`reqSend`,p(`إرسال الطلب`,`Send request`),{cls:`p`})}</div>`)},L.reqSend=async()=>{let{sid:e,rt:t}=k.rq,n=String(k.f.rqnote||``).trim();try{await F(`reqNew`,{sid:e,rt:t,note:n}),J(),G(`أُرسل الطلب. ستصلك رسالة عند الاستلام.`,`Request sent. You will be notified when it is received.`),Q()}catch(e){P(e)}};function Vn(){let e=D.usage&&D.usage.get(`storage`);if(!e)return``;let t=e=>(e/1048576).toFixed(+(e<10485760)),n=Math.min(100,Math.round(e.bytes/e.limit*100)),r=n>=85?`red`:n>=70?`amber`:`green`,i=n>=85?p(`المساحة قاربت على الامتلاء: احفظ نسخة من ملفات الفصول المنتهية واحذفها، أو رقِّ خطة Supabase.`,`Storage is nearly full: keep a copy of finished semesters’ files and delete them, or upgrade the Supabase plan.`):n>=70?p(`تجاوزت المساحة 70%: راقبها قبل رفع ملفات فصل جديد.`,`Storage is past 70%: watch it before a new semester’s uploads.`):p(`يشمل المذكرات والاختبارات والصور والقوالب المرفوعة.`,`Includes uploaded notes, exams, photos and templates.`);return`<div class="card"><h2>${p(`مساحة الملفات (الخطة المجانية)`,`File storage (free plan)`)}</h2>
  <p><b>${t(e.bytes)}</b> ${p(`ميجابايت من`,`MB of`)} ${t(e.limit)} ${p(`ميجابايت`,`MB`)} (<b>${n}%</b>) · ${e.files} ${p(`ملف`,`files`)}</p>
  <div style="height:12px;border-radius:6px;background:var(--line);overflow:hidden"><div style="height:100%;width:${Math.max(n,1)}%;background:var(--${r})"></div></div>
  <p class="xs mut" style="margin-top:6px">${i}</p></div>`}R.s.home=()=>{let e=A(),t=j(),n=M().filter(e=>e.active!==!1),r=[...D.schedules.values()].filter(n=>n.year===e&&+n.sem===t),i=Dt(e,t),a=e=>r.filter(t=>Pt(t)===e).length,o=e=>i.filter(t=>e===`revision`?[`revision`,`resub`].includes(I(t)):I(t)===e).length,c=0,l=0;n.forEach(n=>{let r=jt(n,e,t);c+=r.required,l+=r.uploaded});let u=0,ee=0,te=0;n.forEach(n=>In(n.id,e).forEach(r=>{u++;let i=Pn(n.id,r,e,t);i&&(ee++,(D.mrev.get(i.id)||{}).approved&&te++)}));let d=n=>!!n&&s(e,String(n).slice(0,10))===t,ne=[...D.requests.values()].filter(e=>d(e.at)),f=e=>ne.filter(t=>Ft(t)===e).length,re=[...D.partners.values()].filter(n=>n.year===e&&+n.sem===t),ie=e=>re.filter(t=>t.status===e).length,ae=[...D.loans.values()].filter(n=>n.year===e&&+n.sem===t),oe=e=>ae.filter(t=>Wr(t)===e).length,se=[...D.psub.values()].filter(n=>{let r=D.acts.get(n.actId);return r&&r.year===e&&+r.sem===t&&Lt(r,n.studentId)===`sent`}).length,h=Bt(e,t),g=h?n.filter(e=>!h.targets||h.targets===`all`||h.targets.includes(e.id)).length:0,_=h?n.filter(n=>Ht(n.id,e,t)===`done`).length:0,ce=n.filter(e=>!+e.section).length,v=(e,n)=>({act:`goSem`,view:e,sem:t,...n||{}});return`${W(`لوحة التحكم`,`Dashboard`,p(`متابعة ما يُطلب من المعلمين وما يحتاج إجراءً منك في هذا الفصل.`,`What is asked of teachers and what needs your action this semester.`))}${Jt(!0)}
  ${ce?`<div class="note">${p(`يوجد ${ce} طالب بدون شعبة محددة. حدّد الشعبة من «الطلاب وأولياء الأمور».`,`${ce} student(s) have no section set. Set it under “Students & Parents”.`)} ${U(`go`,p(`فتح قائمة الطلاب`,`Open students`),{cls:`s`,d:{view:`students`}})}</div>`:``}
  <h2>1. ${p(`مذكرات الطلاب`,`Student notes`)} — ${m(S(t))}</h2>
  ${en([[u,p(`مذكرات مطلوبة من المعلمين`,`Notes required of teachers`),`pri`,v(`memos`)],[ee,p(`مذكرات تم رفعها`,`Notes uploaded`),`blue`,v(`memos`)],[ee-te,p(`بانتظار اعتمادك`,`Awaiting your approval`),`amber`,v(`memos`)],[te,p(`معتمدة ومتاحة لأولياء الأمور`,`Approved, shared with parents`),`green`,v(`memos`)],[u-ee,p(`لم تُرفع بعد`,`Not uploaded yet`),`red`,v(`memos`)]])}
  <h2>2. ${p(`اختبارات نهاية الفصول`,`End-of-semester exams`)} — ${m(S(t))}</h2>
  ${en([[c,p(`اختبارات مطلوبة من المعلمين`,`Exams required of teachers`),`pri`,{view:`reqs`}],[l,p(`اختبارات تم رفعها`,`Exams uploaded`),`blue`,{view:`review`,st:`all`}],[c-l,p(`لم تُرفع بعد`,`Not uploaded yet`),`red`,{view:`reports`,tab:`r2`}]])}
  ${en([[o(`awaiting`),p(`بانتظار الاستلام`,`Awaiting receipt`),`amber`,{view:`review`,st:`awaiting`}],[o(`received`),p(`تم استلامها`,`Received`),`blue`,{view:`review`,st:`received`}],[o(`review`),p(`قيد المراجعة`,`Under review`),`violet`,{view:`review`,st:`review`}],[o(`revision`),p(`تحتاج إلى تعديل`,`Need revision`),`orange`,{view:`review`,st:`revision`}],[o(`ready`),p(`جاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`),`green`,{view:`review`,st:`ready`}]])}
  <h2>3. ${p(`جدولة الاختبارات التكوينية`,`Formative exam schedules`)} — ${m(S(t))}</h2>
  ${en([[a(`new`),p(`جدولات جديدة`,`New schedules`),`amber`,{view:`incoming`,st:`new`}],[a(`received`),p(`جدولات مستلمة`,`Received schedules`),`blue`,{view:`incoming`,st:`received`}],[a(`done`),p(`جدولات تم تنفيذها`,`Completed schedules`),`green`,{view:`incoming`,st:`done`}]])}
  <h2>4. ${p(`طلبات الدعم الفوري`,`Instant support requests`)} — ${m(S(t))}</h2>
  ${en([[f(`new`),p(`طلبات جديدة`,`New requests`),`amber`,{view:`support`}],[f(`received`)+f(`in_progress`),p(`قيد التدخل`,`In progress`),`blue`,{view:`support`}],[f(`completed`),p(`مكتملة`,`Completed`),`green`,{view:`support`}]])}
  <h2>5. ${p(`الشراكات`,`Partnerships`)} — ${m(S(t))}</h2>
  ${en([[ie(`new`),p(`بانتظار موافقتك`,`Awaiting your approval`),`amber`,{view:`partner`,st:`new`}],[ie(`approved`),p(`معتمدة بانتظار التنفيذ`,`Approved, to be carried out`),`blue`,{view:`partner`,st:`approved`}],[ie(`done`),p(`منفذة`,`Carried out`),`green`,{view:`partner`,st:`done`}]])}
  <h2>6. ${p(`مكتبة الأدوات والاستعارة`,`Tool library and loans`)} — ${m(S(t))}</h2>
  ${en([[oe(`new`),p(`طلبات بانتظار موافقتك`,`Requests awaiting your approval`),`amber`,{view:`lib`,st:`new`}],[oe(`approved`),p(`معتمدة بانتظار التسليم`,`Approved, to hand over`),`blue`,{view:`lib`,st:`approved`}],[oe(`out`),p(`مع المعلمين الآن`,`With teachers now`),`violet`,{view:`lib`,st:`out`}],[oe(`late`),p(`متأخرة عن موعد الإرجاع`,`Overdue`),`red`,{view:`lib`,st:`late`}],[oe(`returned`),p(`أُرجعت`,`Returned`),`green`,{view:`lib`,st:`returned`}],[ae.filter(e=>e.docAt).length,p(`موثقة بالصور`,`Documented with photos`),`pri`,{view:`lib`,st:`all`}]])}
  <h2>7. ${p(`أولياء الأمور`,`Parents`)} — ${m(S(t))}</h2>
  ${en([[se,p(`مشاركات أنشطة بانتظار مراجعتك`,`Activity submissions to review`),`amber`,{view:`acts`,tab:`subs`}],[h?`${_} / ${g}`:`—`,p(`أكملوا استبيان الرضا`,`Completed the satisfaction survey`),`violet`,{view:`surveys`}]])}
  ${Vn()}
  <div class="card"><h2>${p(`آخر الإشعارات`,`Latest notifications`)}</h2>${pn(6)?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${pn(6)}</div>`:`<p class="mut">${p(`ستظهر هنا المذكرات والاختبارات والجدولات والطلبات الجديدة فور وصولها.`,`New notes, exams, schedules and requests will appear here as they arrive.`)}</p>`}</div>`},L.go=e=>cn(e.view,{...e.st?{st:e.st}:{},...e.tab?{tab:e.tab}:{}}),L.goSem=e=>cn(e.view,{sem:+e.sem,semView:e.view}),R.s.support=()=>{let e=[...D.requests.values()].sort((e,t)=>e.at<t.at?1:-1).slice(0,200).map(e=>{let t=Ft(e),n=D.rstat.get(e.id)||{},r={new:[`received`,p(`استلام`,`Receive`)],received:[`in_progress`,p(`بدء التدخل`,`Start`)],in_progress:[`completed`,p(`إكمال`,`Complete`)]}[t];return[T(ye,e.type),m(N(e.studentId)),m(e.teacher),m(e.note||`—`),g(e.at),T(be,t),m([n.action,n.outcome].filter(Boolean).join(` — `)||`—`),`<div class="row">${r?U(`reqSet`,r[1],{cls:`s p`,d:{id:e.id,st:r[0]}}):``}${U(`reqDel`,p(`حذف`,`Delete`),{cls:`s d`,d:{id:e.id}})}</div>`]});return`${W(`طلبات الدعم الفوري`,`Instant Support Requests`)}${H([p(`النوع`,`Type`),p(`الطالب`,`Student`),p(`المعلم`,`Teacher`),p(`الملاحظة`,`Note`),p(`وقت الطلب`,`Requested`),p(`الحالة`,`Status`),p(`الإجراء والنتيجة`,`Action and outcome`),p(`الإجراءات`,`Actions`)],e,p(`لا توجد طلبات دعم.`,`No support requests.`))}`};async function Hn(e,t,n){await F(`reqSet`,{id:e,st:t,...n||{}}),Q()}L.reqSet=e=>{if(e.st!==`completed`)return Hn(e.id,e.st).catch(P);k.rqid=e.id,k.f.act=``,k.f.outc=``,q(()=>`${X(p(`إكمال الطلب`,`Complete request`))}${B(p(`الإجراء المتخذ`,`Action taken`),Kt(`act`))}${B(p(`النتيجة`,`Outcome`),Kt(`outc`))}<div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`reqDone`,p(`حفظ وإكمال`,`Save and complete`),{cls:`p`})}</div>`)},L.reqDone=()=>Hn(k.rqid,`completed`,{action:String(k.f.act||``).trim(),outcome:String(k.f.outc||``).trim()}).then(J).catch(P),L.reqDel=e=>Z(p(`حذف هذا الطلب من السجل؟`,`Delete this request from the log?`),async()=>{await F(`reqDel`,{id:e.id})},p(`حذف`,`Delete`));let Un={type:[`نوع الاختبار`,`Exam type`],date:[`التاريخ`,`Date`],subject:[`المادة`,`Subject`],grade:[`الصف`,`Grade`],section:[`الشعبة`,`Section`],period:[`الحصة`,`Period`],notes:[`الملاحظات`,`Notes`]},Wn=(e,t)=>t==null||t===``?`—`:e===`type`?C(t):e===`date`?h(t):e===`subject`?b(t):e===`grade`?me(+t):e===`section`?p(`شعبة `,`Section `)+t:e===`period`?he(+t):String(t);L.schedHist=e=>{let t=D.schedules.get(e.id);t&&q(()=>`${X(p(`سجل تعديلات الجدولة`,`Schedule edit history`)+` — `+b(t.subject)+` — `+x(t.grade,t.section))}<ul class="tl">${[...t.log||[]].reverse().map(e=>`<li><div class="xs mut">${g(e.at)} — ${m(e.by)}</div>${(e.changes||[]).map(e=>typeof e==`string`?`<div class="sm">${m(e)}</div>`:`<div class="sm"><span class="b">${m(Un[e.field]?p(Un[e.field][0],Un[e.field][1]):e.field)}:</span> ${m(Wn(e.field,e.from))} ${p(`←`,`→`)} ${m(Wn(e.field,e.to))}</div>`).join(``)||`<div class="sm mut">${p(`حفظ دون تغيير`,`Saved with no change`)}</div>`}</li>`).join(``)}</ul>`)},R.s.incoming=()=>{let e=A(),t=j(),n=k.st||`all`,r=[...D.schedules.values()].filter(r=>r.year===e&&+r.sem===t&&(n===`all`||Pt(r)===n)).sort((e,t)=>e.date<t.date?-1:1).map(e=>{let t=Pt(e);return[m(e.teacher),m(b(e.subject)),m(x(e.grade,e.section)),m(S(e.sem)),m(C(e.type)),h(e.date),m(he(e.period)),m(e.notes||`—`)+((e.log||[]).length?`<div style="margin-top:4px">${U(`schedHist`,p(`سجل التعديلات (${e.log.length})`,`Edit history (${e.log.length})`),{cls:`s`,ic:`clock`,d:{id:e.id}})}</div>`:``),T(ve,t),`<div class="row">${t===`new`?U(`schedSet`,p(`تم الاستلام | Received`,`Received`),{cls:`s p`,d:{id:e.id,st:`received`}}):``}${t===`done`?``:U(`schedSet`,p(`تم التنفيذ | Completed`,`Completed`),{cls:`s`,d:{id:e.id,st:`done`}})}</div>`]});return`${W(`جدولة الاختبارات الواردة | Incoming Exam Schedules`,`Incoming Exam Schedules | جدولة الاختبارات الواردة`)}
  <div class="row sp">${Jt(!0)}<div class="row">${[[`all`,p(`الكل`,`All`)],...Object.keys(ve).map(e=>[e,w(ve,e)])].map(([e,t])=>`<button class="chk ${n===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${m(t)}</button>`).join(``)}</div></div>
  ${H([p(`اسم المعلم`,`Teacher`),p(`المادة`,`Subject`),p(`الصف والشعبة`,`Class`),p(`الفصل الدراسي`,`Semester`),p(`نوع الاختبار`,`Exam type`),p(`تاريخ الاختبار`,`Exam date`),p(`الحصة`,`Period`),p(`الملاحظات`,`Notes`),p(`الحالة`,`Status`),p(`الإجراءات`,`Actions`)],r,p(`لا توجد جدولات في هذا الفصل.`,`No schedules this semester.`))}`},L.schedSet=async e=>{try{await F(`schedSet`,{id:e.id,st:e.st}),G(`تم تحديث الحالة وإشعار المعلم.`,`Status updated and the teacher was notified.`),Q()}catch(e){P(e)}},R.s.reqs=()=>{let e=A(),t=j(),n=M(),r=z(`rs`),i=k.rsubs||[],a=k.rteach||{},o=0,s=n.map(n=>{let r=jt(n,e,t);return o+=r.required,[`<span class="b">${m(n.name)}</span>`,m(x(n.grade,n.section)),m(S(t)),r.subs.map(e=>m(b(e))).join(`، `)||`<span class="mut">${p(`لم تُحدد`,`Not set`)}</span>`,r.required,r.uploaded,r.received,r.review,r.revision,r.ready,r.remaining,`<div class="row">${U(`reqEdit`,p(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{sid:n.id}})}${U(`stuFiles`,p(`الاختبارات`,`Exams`),{cls:`s`,ic:`file`,d:{sid:n.id}})}${U(`reqLog`,p(`السجل`,`Log`),{cls:`s`,ic:`clock`,d:{sid:n.id}})}</div>`]});return`${W(`تحديد الاختبارات المطلوبة للطلاب | Student Exam Requirements`,`Student Exam Requirements | تحديد الاختبارات المطلوبة للطلاب`,p(`هذه القائمة هي المصدر الوحيد الذي تعتمد عليه جميع التقارير في حساب المطلوب وغير المستلم.`,`This list is the only source every report uses to count what is required and what is missing.`))}
  <div class="row sp">${Jt(!0)}${U(`reqCopy`,p(`نسخ من فصل سابق`,`Copy from an earlier semester`),{ic:`copy`})}</div>
  <div class="card col"><h2>${p(`متطلبات طالب`,`Requirements for a student`)} — ${m(S(t))} ${m(e)}</h2>
  ${B(p(`الطالب`,`Student`),`<select data-f="rs" data-pick="1"><option value="">${p(`اختر الطالب…`,`Choose a student…`)}</option>${n.map(e=>Ut(e.id,e.name+` — `+x(e.grade,e.section),r)).join(``)}</select>`)}
  ${r?`<div class="f"><span>${p(`المواد المطلوبة`,`Required subjects`)} — ${p(`عدد الاختبارات المطلوبة`,`Required exam count`)}: <b>${i.length}</b></span><div class="row">${v.map(e=>`<label class="chk ${i.includes(e)?`on`:``}"><input type="checkbox" data-sub="${e}"${i.includes(e)?` checked`:``}>${m(b(e))}</label>`).join(``)}</div></div>
  ${i.length?`<div class="f"><span>${p(`المعلم المسؤول عن كل مادة (اختياري — يُطلب منه اختبار المادة ومذكرتها لهذا الطالب، ويظهر في تقرير غير المستلم)`,`Teacher responsible for each subject (optional — asked for this student’s exam and notes in the subject, and shown in the Not Received report)`)}</span><div class="fg">${i.map(e=>B(b(e),`<select data-rt="${e}"><option value="">${p(`غير محدد`,`Not set`)}</option>${Pe().map(t=>Ut(t.name,t.name,a[e]||``)).join(``)}</select>`)).join(``)}</div></div>`:``}
  <div class="row">${U(`reqSave`,p(`حفظ المتطلبات`,`Save requirements`),{cls:`p`,ic:`check`})}</div>`:``}</div>
  <div class="row sp"><h2>${p(`حالة الاختبارات لكل طالب`,`Exam status per student`)}</h2><span class="bd c-blue">${p(`إجمالي الاختبارات المطلوبة لجميع الطلاب: `,`Total exams required for all students: `)}${o}</span></div>
  ${H([p(`اسم الطالب`,`Student`),p(`الصف والشعبة`,`Class`),p(`الفصل`,`Semester`),p(`المواد المطلوبة`,`Required subjects`),p(`المطلوب`,`Required`),p(`المرفوع`,`Uploaded`),p(`المستلم`,`Received`),p(`قيد المراجعة`,`Under review`),p(`يحتاج تعديل`,`Needs revision`),p(`جاهز للتسليم`,`Ready`),p(`المتبقي`,`Remaining`),p(`الإجراءات`,`Actions`)],s,p(`أضف الطلاب أولًا من قسم «الطلاب وأولياء الأمور».`,`Add students first under “Students & Parents”.`))}`};function Gn(e){let t=Ot(e,A(),j())||{};k.f.rs=e,k.rsubs=[...t.subjects||[]],k.rteach={...t.teachers||{}}}L.reqEdit=e=>{Gn(e.sid),Q(),window.scrollTo(0,0)};async function Kn(e,t,n,r,i,a){await F(`reqsSave`,{sid:e,year:t,sem:n,subjects:r,teachers:i||{},note:a||``})}L.reqSave=async()=>{let e=z(`rs`);if(e)try{await Kn(e,A(),j(),k.rsubs||[],k.rteach),G(`تم حفظ المتطلبات. عدد الاختبارات المطلوبة لهذا الطالب: ${(k.rsubs||[]).length}`,`Requirements saved. Exams required for this student: ${(k.rsubs||[]).length}`),k.f.rs=``,k.rsubs=[],k.rteach={},Q()}catch(e){P(e)}},L.reqLog=e=>{let t=[...D.reqs.values()].filter(t=>t.studentId===e.sid).sort((e,t)=>e.id<t.id?1:-1);q(()=>`${X(p(`سجل متطلبات الطالب — `,`Requirement log — `)+N(e.sid))}${t.length?t.map(e=>`<h3>${m(e.year)} — ${m(S(e.sem))}</h3><p class="sm">${e.subjects.map(b).map(m).join(`، `)||`—`}</p><ul class="tl">${(e.log||[]).map(e=>`<li><div class="xs mut">${g(e.at)} — ${m(e.by)}</div><span class="sm">${e.added.length?p(`أضيف: `,`Added: `)+e.added.map(b).map(m).join(`، `):``} ${e.removed.length?p(` حُذف: `,` Removed: `)+e.removed.map(b).map(m).join(`، `):``}${!e.added.length&&!e.removed.length?p(`حفظ دون تغيير في المواد`,`Saved with no subject change`):``} ${m(e.note||``)}</span></li>`).join(``)}</ul>`).join(``):`<div class="empty">${p(`لا يوجد سجل بعد.`,`No log yet.`)}</div>`}`)},L.reqCopy=()=>{k.cp={y:A(),sem:j()===1?3:j()-1,m:null},j()===1&&(k.cp.y=y[Math.max(0,y.indexOf(A())-1)]),qn(),q(Jn,!0)};function qn(){k.cp.m={},M().forEach(e=>k.cp.m[e.id]=[...kt(e.id,k.cp.y,k.cp.sem)])}function Jn(){let e=k.cp;return`${X(p(`نسخ المتطلبات إلى `,`Copy requirements into `)+S(j())+` `+A())}<div class="row"><label class="row sm">${p(`من العام`,`From year`)}<select data-cp="y" style="width:auto">${y.map(t=>Ut(t,t,e.y)).join(``)}</select></label><label class="row sm">${p(`الفصل`,`Semester`)}<select data-cp="sem" style="width:auto">${[1,2,3].map(t=>Ut(t,S(t),e.sem)).join(``)}</select></label></div><p class="sm mut">${p(`عدّل الاختيارات قبل الحفظ. الحفظ يستبدل متطلبات الفصل الحالي للطلاب الظاهرين.`,`Adjust the ticks before saving. Saving replaces the current semester’s requirements for the students shown.`)}</p><div class="tw"><table><thead><tr><th>${p(`الطالب`,`Student`)}</th>${v.map(e=>`<th class="n">${m(b(e))}</th>`).join(``)}</tr></thead><tbody>${M().map(t=>`<tr><td>${m(t.name)}</td>${v.map(n=>`<td class="n"><input type="checkbox" data-cps="${t.id}" data-k="${n}"${(e.m[t.id]||[]).includes(n)?` checked`:``}></td>`).join(``)}</tr>`).join(``)}</tbody></table></div><div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`copySave`,p(`حفظ في الفصل الحالي`,`Save into current semester`),{cls:`p`})}</div>`}L.copySave=async()=>{try{let e=e=>v.filter(t=>e.includes(t)).join();for(let t of M()){let n=k.cp.m[t.id]||[];e(n)!==e(kt(t.id,A(),j()))&&await Kn(t.id,A(),j(),n,(Ot(t.id,k.cp.y,k.cp.sem)||{}).teachers,p(`نسخ من ${S(k.cp.sem)} ${k.cp.y}`,`Copied from ${S(k.cp.sem)} ${k.cp.y}`))}J(),G(`تم نسخ المتطلبات وحفظها.`,`Requirements copied and saved.`),Q()}catch(e){P(e)}},L.stuFiles=e=>{k.sf=e.sid,q(()=>{let e=Fe(k.sf),t=jt(e,A(),j());return`${X(p(`اختبارات الطالب — `,`Student exams — `)+e.name+` — `+S(j()))}${H([p(`المادة`,`Subject`),p(`المعلم`,`Teacher`),p(`الملف`,`File`),p(`الحالة`,`Status`),p(`الإجراءات`,`Actions`)],t.items.map(t=>t.exam?[m(b(t.subject)),m(t.exam.teacher),m(Et(t.exam).file.name),T(_e,t.status),`<div class="row">${hn(Et(t.exam).file)}${U(`examDel`,p(`حذف الاختبار`,`Delete exam`),{cls:`s d`,ic:`trash`,d:{id:t.exam.id}})}</div>`]:[m(b(t.subject)),m(Nt(e,t.subject,A(),j())||`—`),`—`,`<span class="bd c-gray">${p(`لم يُرفع`,`Not uploaded`)}</span>`,``]),p(`لم تُحدد مواد مطلوبة لهذا الطالب في هذا الفصل.`,`No required subjects set for this student this semester.`))}<p class="xs mut">${p(`حذف الاختبار يزيله من جميع القوائم والتقارير لكل الطلاب الذين يغطيهم، ويُشعر المعلم.`,`Deleting an exam removes it from every list and report for all students it covers, and notifies the teacher.`)}</p>`},!0)},L.examDel=e=>Z(p(`حذف هذا الاختبار المرفوع؟ سيُزال من القوائم والتقارير.`,`Delete this uploaded exam? It will be removed from lists and reports.`),async()=>{await F(`examDel`,{id:e.id}),G(`حُذف الاختبار.`,`Exam deleted.`),e.from===`rev`?J():Y()},p(`حذف`,`Delete`));function Yn(e){let t={sem:[p(`الفصل`,`Semester`),[[``,p(`كل الفصول`,`All semesters`)],...V.sem()]],subject:[p(`المادة`,`Subject`),[[``,p(`كل المواد`,`All subjects`)],...V.subj()]],teacher:[p(`المعلم`,`Teacher`),[[``,p(`كل المعلمين`,`All teachers`)],...[...new Set([...D.exams.values(),...D.schedules.values()].map(e=>e.teacher))].sort().map(e=>[e,e])]],student:[p(`الطالب`,`Student`),[[``,p(`كل الطلاب`,`All students`)],...V.stu()]],grade:[p(`الصف`,`Grade`),[[``,p(`كل الصفوف`,`All grades`)],...V.grade()]],section:[p(`الشعبة`,`Section`),[[``,p(`كل الشعب`,`All sections`)],...V.sec()]],status:[p(`الحالة`,`Status`),[[``,p(`كل الحالات`,`All statuses`)],...[`awaiting`,`received`,`review`,`revision`,`ready`].map(e=>[e,w(_e,e)])]],year:[p(`العام الدراسي`,`Academic year`),[...e.includes(`allyears`)?[[`all`,p(`كل الأعوام`,`All years`)]]:[],...V.year()]]};return`<div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${e.filter(e=>t[e]).map(e=>B(t[e][0],`<select data-f="q_${e}" data-re="1">${t[e][1].map(([t,n])=>Ut(t,n,e===`year`?z(`q_year`,A()):e===`status`?z(`q_status`,k.st&&k.st!==`all`?k.st:``):z(`q_`+e))).join(``)}</select>`)).join(``)}</div></div>`}function Xn(e){let t=z(`q_year`,A()),n=e||z(`q_status`,k.st&&k.st!==`all`?k.st:``),r=e=>z(`q_`+e);return Dt(t===`all`?null:t,r(`sem`)).filter(e=>(!r(`subject`)||e.subject===r(`subject`))&&(!r(`teacher`)||e.teacher===r(`teacher`))&&(!r(`grade`)||+e.grade==+r(`grade`))&&(!r(`section`)||+e.section==+r(`section`))&&(!n||(n===`revision`?[`revision`,`resub`].includes(I(e)):I(e)===n))&&(!r(`student`)||Mt(e).some(e=>e.id===r(`student`)))).sort((e,t)=>e.at<t.at?1:-1)}R.s.review=()=>`${W(`مراجعة اختبارات نهاية الفصول | Final Exam Review`,`Final Exam Review | مراجعة اختبارات نهاية الفصول`)}${Yn([`year`,`sem`,`subject`,`teacher`,`grade`,`section`,`status`])}
  ${H([p(`اسم المعلم`,`Teacher`),p(`المادة`,`Subject`),p(`الصف والشعبة`,`Class`),p(`الفصل الدراسي`,`Semester`),p(`تاريخ الرفع`,`Uploaded`),p(`اسم الملف`,`File name`),p(`الطلاب الذين ينطبق عليهم`,`Students it applies to`),p(`الحالة`,`Status`),``],Xn().map(e=>{let t=Mt(e);return[m(e.teacher),m(b(e.subject)),m(Ie(e)),m(S(e.sem)),g(Et(e).at),m(Et(e).file.name)+(e.versions.length>1?` <span class="bd c-gray">${p(`نسخة `,`v`)}${e.versions.length}</span>`:``),t.length?t.map(e=>m(e.name)).join(`، `):`<span class="mut">${p(`لا يوجد طالب مطلوب منه هذه المادة في هذه الشعبة`,`No student in this section requires this subject`)}</span>`,T(_e,I(e)),`<div class="row">${U(`examOpen`,p(`فتح ومراجعة`,`Open and review`),{cls:`s p`,ic:`eye`,d:{id:e.id}})}${U(`examDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id,from:`tbl`}})}</div>`]}),p(`لا توجد اختبارات مطابقة.`,`No matching exams.`))}`,L.examOpen=e=>{let t=D.exams.get(e.id);if(!t||t.deleted)return K(`هذا الاختبار غير موجود.`,`This exam no longer exists.`);k.xid=e.id,k.f.xcomment=``,k.xneed=!1,k.pv=Et(t).file,q(Zn,!0),ot(k.pv,`pv`)};function Zn(){let e=D.exams.get(k.xid),t=I(e),n=Et(e).file,r=Mt(e);return`${X(b(e.subject)+` — `+S(e.sem)+` — `+Ie(e))}
  <div class="row sp"><div class="sm"><span class="b">${m(e.teacher)}</span> — ${g(Et(e).at)} — ${p(`النسخة`,`Version`)} ${e.versions.length}<br>${nn(n)}</div><div class="row">${T(_e,t)}${U(`dl`,p(`تنزيل`,`Download`),{cls:`s`,ic:`dl`})}${U(`examDel`,p(`حذف الاختبار`,`Delete exam`),{cls:`s d`,ic:`trash`,d:{id:e.id,from:`rev`}})}</div></div>
  <p class="sm"><span class="mut">${p(`ينطبق على: `,`Applies to: `)}</span>${r.map(e=>m(e.name)).join(`، `)||p(`لا أحد وفق قائمة المتطلبات`,`nobody, per the requirements list`)}</p>
  <div class="pv" id="pv"></div>
  <div class="col" style="gap:8px"><h3>${p(`تغيير حالة المراجعة`,`Change review status`)}</h3>
  <div class="row">${U(`xset`,p(`تم الاستلام | Received`,`Received`),{d:{st:`received`}})}${U(`xset`,p(`قيد المراجعة | Under Review`,`Under Review`),{d:{st:`review`}})}${U(`xneed`,p(`طلب التعديل | Revision Required`,`Revision Required`),{cls:`d`})}${U(`xset`,p(`جاهز للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs Submission`),{cls:`p`,d:{st:`ready`}})}</div>
  <p class="xs mut">${p(`«تم الاستلام» تأكيد استلام فقط. «جاهز للتسليم» لا يعني اعتماد الشؤون الأكاديمية النهائي.`,`“Received” only confirms receipt. “Ready for submission” is not final approval by Academic Affairs.`)}</p>
  <div id="xneed" ${k.xneed?``:`hidden`}>${B(p(`الملاحظات والتعديلات المطلوبة (إلزامي)`,`Required comments and changes (mandatory)`),Kt(`xcomment`))}<div class="row" style="margin-top:8px">${U(`xset`,p(`إرسال طلب التعديل للمعلم`,`Send revision request to teacher`),{cls:`p`,d:{st:`revision`}})}</div></div></div>
  <h3>${p(`سجل مراجعة الاختبار`,`Exam review history`)}</h3>${Nn(e)}`}L.xneed=()=>{k.xneed=!0;let e=u(`#xneed`);if(e){e.hidden=!1;let t=e.querySelector(`textarea`);t&&t.focus()}},L.xset=async e=>{let t=D.exams.get(k.xid),n=e.st,r=n===`revision`?String(k.f.xcomment||``).trim():``;if(n===`revision`&&r.length<3)return K(`اكتب الملاحظات والتعديلات المطلوبة قبل الإرسال.`,`Write the required comments and changes before sending.`);try{await F(`xset`,{id:t.id,st:n,comment:r}),J(),G(`تم تحديث حالة الاختبار وإشعار المعلم.`,`Exam status updated and the teacher was notified.`),Q()}catch(e){P(e)}},R.s.memos=()=>{if(!Xt())return Zt([`مذكرات الطلاب`,`Student Notes`],p(`اضغط لمراجعة واعتماد مذكرات هذا الفصل`,`Tap to review and approve this semester’s notes`));let e=A(),t=j(),n=0,r=0;return M().forEach(i=>In(i.id,e).forEach(a=>{n++,Pn(i.id,a,e,t)&&r++})),`${W(`مذكرات الطلاب`,`Student Notes`,p(`المذكرات فصلية. الأخضر: تم الرفع. الأزرق: معتمدة ومتاحة لولي الأمر. اضغط المادة للمعاينة والاعتماد.`,`Notes are per semester. Green: uploaded. Blue: approved and shared with the parent. Tap a subject to preview and approve.`))}<div class="row sp">${Jt()}<div class="row"><span class="bd c-green">${p(`مذكرات مرفوعة من المطلوب: `,`Required notes uploaded: `)}${r} / ${n}</span>${U(`mreqOpen`,p(`تحديد المذكرات المطلوبة لكل طالب`,`Set required notes per student`),{cls:`p`,ic:`check`})}</div></div>${Qt()}${zn(`memoOpen`)}`},L.mreqOpen=()=>{let e=A();k.mq={},M().forEach(t=>k.mq[t.id]=[...In(t.id,e)]),q(()=>`${X(p(`المذكرات المطلوبة لكل طالب — `,`Required notes per student — `)+A())}<p class="sm mut">${p(`ضع علامة على المواد المطلوب رفع مذكرة لها لكل طالب. التحديد واحد للعام ويُطبَّق على الفصول الثلاثة: تُطلب مذكرة لكل مادة محددة في كل فصل. يظهر لمعلم التعليم العام المواد المحددة فقط.`,`Tick the subjects that need notes for each student. The choice is set once for the year and applies to all three semesters: a note is required for each ticked subject every semester. General education teachers see only the ticked subjects.`)}</p><div class="tw"><table><thead><tr><th>${p(`الطالب`,`Student`)}</th>${v.map(e=>`<th class="n">${m(b(e))}</th>`).join(``)}<th class="n">${p(`العدد`,`Count`)}</th></tr></thead><tbody>${M().map(e=>`<tr><td>${m(e.name)}<div class="xs mut">${m(x(e.grade,e.section))}</div></td>${v.map(t=>`<td class="n"><input type="checkbox" data-mq="${e.id}" data-k="${t}"${k.mq[e.id].includes(t)?` checked`:``}></td>`).join(``)}<td class="n b" id="mqc_${e.id}">${k.mq[e.id].length}</td></tr>`).join(``)}</tbody></table></div><div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`mreqSave`,p(`حفظ`,`Save`),{cls:`p`})}</div>`,!0)},L.mreqSave=async()=>{let e=A();try{let t={};for(let e of M())t[e.id]=v.filter(t=>(k.mq[e.id]||[]).includes(t));await F(`mreqSave`,{year:e,map:t}),J(),G(`تم حفظ المذكرات المطلوبة.`,`Required notes saved.`),Q()}catch(e){P(e)}},L.memoApprove=async()=>{let{sid:e,sj:t,sem:n}=k.memo,r=(Pn(e,t,A(),n)||{}).id,i=(D.mrev.get(r)||{}).approved;try{await F(`memoApprove`,{id:r,on:!i}),Y(),Q()}catch(e){P(e)}};let Qn=()=>{let e;do e=String(Math.floor(1e5+Math.random()*9e5));while(M().some(t=>t.parentCode===e));return e};R.s.students=()=>`${W(`الطلاب وأولياء الأمور`,`Students & Parents`,p(`رمز الدخول يربط ولي الأمر بأبنائه؛ استخدم الرمز نفسه للإخوة.`,`The access code links a parent to their children; use the same code for siblings.`))}
  <div class="row">${U(`stuForm`,p(`إضافة طالب`,`Add student`),{cls:`p`,ic:`plus`})}</div>
  ${H([p(`اسم الطالب`,`Student`),p(`الصف`,`Grade`),p(`الشعبة`,`Section`),p(`ولي الأمر`,`Parent`),p(`رمز دخول ولي الأمر`,`Parent access code`),p(`الإجراءات`,`Actions`)],M().map(e=>[`<span class="b">${m(e.name)}</span>`,m(me(e.grade)),+e.section?e.section:`<span class="bd c-red">${p(`غير محددة`,`Not set`)}</span>`,m(e.parentName||`—`),e.parentCode?`<span class="ltr b">${m(e.parentCode)}</span>`:e.parentCodeSet?`<span class="bd c-green">${p(`محفوظ`,`Saved`)}</span>`:`<span class="mut">${p(`لم يُصدر`,`Not issued`)}</span>`,`<div class="row">${U(`stuFiles`,p(`ملفات الطالب`,`Student files`),{cls:`s`,ic:`file`,d:{id:e.id}})}${U(`stuForm`,p(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{id:e.id}})}${U(`stuDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),p(`لا يوجد طلاب. أضف أول طالب.`,`No students. Add the first one.`))}`,L.stuForm=e=>{let t=e.id?Fe(e.id):null;k.sid=e.id||null,k.f={...k.f,sn:t?t.name:``,sg:t?t.grade:``,ss:t&&t.section||``,spn:t&&t.parentName||``,spc:t&&t.parentCode||``,sclr:!1},q(()=>`${X(k.sid?p(`تعديل بيانات الطالب`,`Edit student`):p(`إضافة طالب`,`Add student`))}<div class="fg">${B(p(`اسم الطالب`,`Student name`),Gt(`sn`),`w`)}${B(p(`الصف`,`Grade`),Wt(`sg`,V.grade()))}${B(p(`الشعبة`,`Section`),Wt(`ss`,V.sec(),{ph:p(`غير محددة`,`Not set`)}))}${B(p(`اسم ولي الأمر`,`Parent name`),Gt(`spn`))}${B(p(`رمز دخول ولي الأمر`,`Parent access code`),`<div class="row" style="flex-wrap:nowrap"><input type="text" class="ltr" data-f="spc" value="${m(z(`spc`))}">${U(`stuCode`,p(`توليد`,`Generate`),{cls:`s`})}</div>`)}</div>${(()=>{let e=k.sid?Fe(k.sid):null;return o||!e||e.parentCode||!(e.parentCodeSet||k.f.sclr)?``:`<p class="xs mut">${k.f.sclr?p(`سيُلغى رمز ولي الأمر عند الحفظ.`,`The parent code will be removed when you save.`):p(`لهذا الطالب رمز محفوظ ولا يُعرض لحمايته. اترك الحقل فارغًا لإبقائه، أو اكتب رمزًا جديدًا ليحل محله.`,`This student has a saved code that is not shown, to protect it. Leave the field empty to keep it, or type a new code to replace it.`)}</p>${k.f.sclr?``:`<div class="row">${U(`stuClr`,p(`إلغاء الرمز المحفوظ`,`Remove the saved code`),{cls:`s d`})}</div>`}`})()}<div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`stuSave`,p(`حفظ`,`Save`),{cls:`p`})}</div>`)};let $n=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return e})();function er(e){let t=4294967295;for(let n=0;n<e.length;n++)t=$n[(t^e[n])&255]^t>>>8;return(t^4294967295)>>>0}function tr(e){let t=new TextEncoder,n=new Date,r=n.getFullYear()-1980<<9|n.getMonth()+1<<5|n.getDate(),i=[],a=[],o=0;for(let n of e){let e=t.encode(n.name),s=er(n.data),c=n.data.length,l=new DataView(new ArrayBuffer(30)),u=new DataView(new ArrayBuffer(46));l.setUint32(0,67324752,!0),l.setUint16(4,20,!0),l.setUint16(6,2048,!0),l.setUint16(12,r,!0),l.setUint32(14,s,!0),l.setUint32(18,c,!0),l.setUint32(22,c,!0),l.setUint16(26,e.length,!0),u.setUint32(0,33639248,!0),u.setUint16(4,20,!0),u.setUint16(6,20,!0),u.setUint16(8,2048,!0),u.setUint16(14,r,!0),u.setUint32(16,s,!0),u.setUint32(20,c,!0),u.setUint32(24,c,!0),u.setUint16(28,e.length,!0),u.setUint32(42,o,!0),i.push(new Uint8Array(l.buffer),e,n.data),a.push(new Uint8Array(u.buffer),e),o+=30+e.length+c}let s=a.reduce((e,t)=>e+t.length,0),c=new DataView(new ArrayBuffer(22));return c.setUint32(0,101010256,!0),c.setUint16(8,e.length,!0),c.setUint16(10,e.length,!0),c.setUint32(12,s,!0),c.setUint32(16,o,!0),new Blob([...i,...a,new Uint8Array(c.buffer)],{type:`application/zip`})}let nr=()=>+(z(`fsem`)||j());function rr(e,t,n){let r=[];for(let i of D.memos.values())if(String(i.studentId)===String(e)&&i.year===t&&+(i.sem||1)===n){let e=!!(D.mrev.get(i.id)||{}).approved;r.push({kind:`memo`,sj:i.subject,f:Et(i).file,teacher:Et(i).teacher,ok:e,st:e?p(`معتمدة`,`Approved`):p(`بانتظار اعتمادك`,`Awaiting your approval`),ap:e,pdl:i.parentDl||``})}for(let i of Dt(t,n))if(String(i.studentId)===String(e)){let e=I(i);r.push({kind:`exam`,sj:i.subject,f:Et(i).file,teacher:i.teacher,ok:e===`ready`,st:w(_e,e)})}return r.sort((e,t)=>e.kind===t.kind?v.indexOf(e.sj)-v.indexOf(t.sj):e.kind===`memo`?-1:1)}function ir(){let e=k.fsid,t=A(),n=nr(),r=rr(e,t,n),i=r.filter(e=>!e.f.removed),a=i.filter(e=>e.ok),o=a.filter(e=>e.kind===`memo`&&!e.pdl).length,s=a.reduce((e,t)=>e+(t.f.size||0),0),c=e=>e.kind===`memo`?p(`مذكرة`,`Notes`):p(`اختبار نهاية الفصل`,`Final exam`),l=e=>e.f.removed?`<span class="bd c-gray">${p(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</span>`:e.ok?`<span class="bd c-green">${m(e.st)} — ${p(`يمكن حذف ملفه`,`file can be removed`)}</span>`:`<span class="bd c-amber">${m(e.st)} — ${p(`قيد العمل، لا يُحذف الآن`,`in progress, not removed now`)}</span>`,u=e=>e.kind===`memo`?e.ap?e.pdl?`<span class="bd c-green">${p(`نزّلها يوم `,`Downloaded on `)}${m(h(e.pdl))}</span>`:`<span class="bd c-amber">${p(`لم ينزّلها بعد`,`Not downloaded yet`)}</span>`:`<span class="xs mut">${p(`لم تُتح له بعد`,`Not shared yet`)}</span>`:`<span class="mut">—</span>`;return`${X(p(`ملفات الطالب: `,`Student files: `)+N(e))}
  <div class="fg">${B(p(`الفصل الدراسي`,`Semester`),Wt(`fsem`,V.sem(),{ph:!1,re:!0,val:n}))}<div class="f"><span>${p(`العام الدراسي`,`School year`)}</span><b>${m(t)}</b></div></div>
  ${H([p(`النوع`,`Type`),p(`المادة`,`Subject`),p(`الملف`,`File`),p(`الحالة`,`Status`),p(`ولي الأمر`,`Parent`),``],r.map(e=>[m(c(e)),m(b(e.sj)),`${m(e.f.name)}<br><span class="xs mut">${_(e.f.size||0)} — ${m(e.teacher)}</span>`,l(e),u(e),e.f.removed?``:hn(e.f)]),p(`لا توجد مذكرات أو اختبارات مرفوعة لهذا الطالب في هذا الفصل.`,`No notes or exams uploaded for this student this semester.`))}
  ${i.length?`<div class="card col"><h3>${p(`1. احفظ نسخة عندك`,`1. Keep a copy`)}</h3><p class="sm mut">${p(`ينزّل الملفات الحالية (${i.length}) في ملف مضغوط واحد.`,`Downloads the current files (${i.length}) in one ZIP file.`)}</p><div class="row">${U(`stuZip`,k.zipBusy?p(`جارٍ تجهيز الملف…`,`Preparing…`):p(`تنزيل كل ملفات الطالب (ZIP)`,`Download all student files (ZIP)`),{cls:`p`,ic:`dl`,dis:!!k.zipBusy})}</div></div>`:``}
  ${a.length?`<div class="card col" style="border-color:var(--red)"><h3>${p(`2. حذف الملفات وإبقاء السجل`,`2. Remove the files, keep the records`)}</h3>
  <p class="sm">${p(`يحذف ${a.length} ملف (${_(s)}): المذكرات المعتمدة والاختبارات الجاهزة للتسليم فقط. يبقى السجل كاملاً في تقرير المعلم وتقاريرك، ولا تُرسل إشعارات. لا يمكن استرجاع الملفات المحذوفة.`,`Removes ${a.length} file(s) (${_(s)}): approved notes and exams ready for Academic Affairs only. Records stay complete in teacher and platform reports; no notifications are sent. Removed files cannot be recovered.`)}</p>
  ${o?`<p class="sm" style="color:var(--red)">${p(`تنبيه: ${o} مذكرة لم ينزّلها ولي الأمر بعد.`,`Warning: the parent has not downloaded ${o} note(s) yet.`)}</p>`:``}
  <div class="fg">${ur(`fpw`)}<div class="f"><span>&nbsp;</span>${U(`stuFree`,p(`حذف الملفات وإبقاء السجل`,`Remove files, keep records`),{cls:`d`,ic:`trash`})}</div></div></div>`:``}`}L.stuFiles=e=>{k.fsid=e.id,k.f.fsem=String(j()),k.f.fpw=``,k.zipBusy=!1,q(ir,!0)};let ar=e=>String(e).replace(/[\\/:*?"<>|]+/g,`-`).trim();L.stuZip=async()=>{let e=A(),t=nr(),n=rr(k.fsid,e,t).filter(e=>!e.f.removed);if(n.length){k.zipBusy=!0,Y();try{let r=new Set,i=[];for(let e of n){let t=ar(`${e.kind===`memo`?p(`مذكرة`,`Notes`):p(`اختبار`,`Exam`)} ${b(e.sj)}`),n=t+`.`+e.f.ext,a=2;for(;r.has(n);)n=`${t} (${a++}).${e.f.ext}`;r.add(n),i.push({name:n,data:new Uint8Array(await(await rt(e.f)).arrayBuffer())})}await it(ar(`${N(k.fsid)} — ${S(t)} ${e}`)+`.zip`,tr(i))}catch{K(`تعذّر تجهيز الملف المضغوط. حاول مرة أخرى.`,`Could not prepare the ZIP file. Try again.`)}k.zipBusy=!1,Y()}},L.stuFree=()=>{let e=String(z(`fpw`));if(!e)return K(`اكتب رمز الحماية الصحيح لتأكيد الحذف.`,`Type the correct security code to confirm.`);let t=A(),n=nr(),r=N(k.fsid);Z(p(`حذف ملفات «${r}» في ${S(n)} ${t} مع إبقاء السجل؟ تأكد أنك نزّلت نسخة منها. لا يمكن استرجاع الملفات بعد الحذف.`,`Remove the files of “${r}” for ${S(n)} ${t} and keep the records? Make sure you downloaded a copy. Removed files cannot be recovered.`),async()=>{let r=await F(`stuFilesFree`,{sid:+k.fsid,year:t,sem:n,password:e});k.f.fpw=``,Y(),G(`حُذف ${r.memos+r.exams} ملف ووُفّرت ${_(r.bytes)}.`,`Removed ${r.memos+r.exams} file(s), freed ${_(r.bytes)}.`)},p(`حذف الملفات`,`Remove files`))},L.stuCode=()=>{k.f.spc=Qn(),Y()},L.stuClr=()=>{k.f.sclr=!0,k.f.spc=``,Y()},L.stuSave=async()=>{let e=k.f,t=String(e.sn||``).trim();if(t.length<3||!e.sg)return K(`اكتب اسم الطالب واختر الصف.`,`Type the student name and choose the grade.`);try{await F(`stuSave`,{...k.sid?{id:k.sid}:{},name:t,grade:+e.sg,section:+e.ss||0,parentName:String(e.spn||``).trim(),parentCode:String(e.spc||``).trim(),...e.sclr&&!String(e.spc||``).trim()?{clearCode:!0}:{}}),J(),G(`تم حفظ بيانات الطالب.`,`Student saved.`),Q()}catch(e){P(e)}},L.stuDel=e=>Z(p(`حذف الطالب «${N(e.id)}» من القوائم؟ تبقى سجلاته السابقة محفوظة في الأرشيف.`,`Remove “${N(e.id)}” from the lists? Earlier records stay in the archive.`),async()=>{await F(`stuDel`,{id:e.id}),G(`حُذف الطالب من القوائم.`,`Student removed from the lists.`)},p(`حذف`,`Delete`)),R.s.teachers=()=>`${W(`المعلمون`,`Teachers`,o?p(`تظهر هذه الأسماء في قائمة الدخول وفي قوائم المنصة.`,`These names appear in the sign-in list and across the platform.`):p(`يدخل كل معلم برمز شخصي من 6 أرقام. يظهر الرمز مرة واحدة عند توليده، فاطبعه أو سلّمه للمعلم مباشرة.`,`Each teacher signs in with a personal 6-digit code. A code is shown once when it is made, so print it or hand it to the teacher straight away.`))}
  ${o?``:(()=>{let e=Pe().filter(e=>!e.hasCode).length;return`<div class="card col"><h2>${p(`الرموز الشخصية للمعلمين`,`Teachers’ personal codes`)}</h2><p class="sm mut">${e?p(`${e} معلم بلا رمز بعد، ولا يستطيعون الدخول حتى يستلموا رموزهم.`,`${e} teacher(s) have no code yet and cannot sign in until they get one.`):p(`لكل المعلمين رموز. توليد رمز جديد لمعلم يخرجه من المنصة ويُلغي رمزه القديم.`,`Every teacher has a code. A new code for a teacher signs them out and ends their old code.`)}</p>${e?`<div class="row">${U(`tCodeMissing`,p(`توليد رموز لمن ليس له رمز`,`Make codes for teachers without one`),{cls:`p`,ic:`plus`})}</div>`:``}</div>`})()}
  <div class="card"><div class="fg">${B(p(`اسم المعلم`,`Teacher name`),Gt(`tn`))}${B(p(`التخصص`,`Subject`),Gt(`ts`))}<div class="f"><span>&nbsp;</span>${U(`tAdd`,p(`إضافة معلم`,`Add teacher`),{cls:`p`,ic:`plus`})}</div></div></div>
  ${o?H([p(`اسم المعلم`,`Teacher`),p(`التخصص`,`Subject`),``],Pe().map(e=>[m(e.name),m(fe(e.subject)||`—`),U(`tDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})]),p(`لا يوجد معلمون في القائمة.`,`No teachers in the list.`)):H([p(`اسم المعلم`,`Teacher`),p(`التخصص`,`Subject`),p(`الرمز الشخصي`,`Personal code`),``],Pe().map(e=>[m(e.name),m(fe(e.subject)||`—`),e.hasCode?`<span class="bd c-green">${p(`مُسلَّم`,`Issued`)}</span>`:`<span class="bd c-red">${p(`بلا رمز`,`No code`)}</span>`,`<div class="row">${U(`tCodeOne`,e.hasCode?p(`رمز جديد`,`New code`):p(`توليد رمز`,`Make code`),{cls:`s`,d:{id:e.id}})}${U(`tDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),p(`لا يوجد معلمون في القائمة.`,`No teachers in the list.`))}`;function or(e){k.tcodes=e,q(()=>`${X(p(`الرموز الجديدة`,`New codes`))}<p class="sm mut">${p(`لن تظهر هذه الرموز مرة أخرى. اطبع القائمة أو انسخها الآن، وسلّم كل معلم رمزه وحده.`,`These codes will not be shown again. Print or copy the list now, and give each teacher only their own code.`)}</p>${H([p(`اسم المعلم`,`Teacher`),p(`التخصص`,`Subject`),p(`الرمز`,`Code`)],(k.tcodes||[]).map(e=>[m(e.name),m(fe(e.subject)||`—`),`<span class="ltr b">${m(e.code)}</span>`]),``)}<div class="row" style="justify-content:flex-end">${U(`tCodesCopy`,p(`نسخ القائمة`,`Copy list`),{cls:`s`})}${U(`tCodesPrint`,p(`طباعة`,`Print`),{cls:`s`})}${U(`close`,p(`تم`,`Done`),{cls:`p`})}</div>`,!0)}L.tCodeOne=e=>{let t=D.teachers.get(e.id)||{},n=async()=>{try{or((await F(`tCode`,{id:e.id})).codes)}catch(e){P(e)}};if(!t.hasCode)return n();Z(p(`رمز جديد لـ«${t.name}»؟ يتوقف رمزه القديم ويخرج من المنصة حتى يدخل بالرمز الجديد.`,`New code for “${t.name}”? Their old code stops working and they are signed out until they use the new one.`),n,p(`رمز جديد`,`New code`))},L.tCodeMissing=async()=>{try{or((await F(`tCode`,{missing:!0})).codes)}catch(e){P(e)}},L.tCodesCopy=async()=>{try{await navigator.clipboard.writeText((k.tcodes||[]).map(e=>`${e.name}\t${e.code}`).join(`
`)),G(`نُسخت القائمة.`,`List copied.`)}catch{K(`تعذّر النسخ؛ استخدم الطباعة.`,`Could not copy; use Print instead.`)}},L.tCodesPrint=()=>{let e=window.open(``,`_blank`);if(!e)return K(`اسمح بالنوافذ المنبثقة للطباعة.`,`Allow pop-ups to print.`);e.document.write(`<html dir="rtl"><head><meta charset="utf-8"><title>${p(`رموز المعلمين`,`Teacher codes`)}</title><style>body{font-family:sans-serif}div{border:1px dashed #999;padding:12px;margin:8px 0;page-break-inside:avoid}b{font-size:22px;letter-spacing:3px}</style></head><body>${(k.tcodes||[]).map(e=>`<div>${m(e.name)}<br>${p(`رمزك الشخصي لدخول منصة دعم`,`Your personal Daam sign-in code`)}: <b dir="ltr">${m(e.code)}</b></div>`).join(``)}</body></html>`),e.document.close(),e.print()},L.tAdd=async()=>{let e=String(z(`tn`)).trim().replace(/\s+/g,` `);if(e.length<3)return K(`اكتب اسم المعلم.`,`Type the teacher name.`);if(Pe().some(t=>t.name===e))return K(`هذا الاسم موجود في القائمة.`,`This name is already in the list.`);try{await F(`tAdd`,{name:e,subject:String(z(`ts`)).trim()}),k.f.tn=``,k.f.ts=``,G(`أضيف المعلم.`,`Teacher added.`),Q()}catch(e){P(e)}},L.tDel=e=>Z(p(`حذف «${(D.teachers.get(e.id)||{}).name}» من قائمة المعلمين؟ تبقى اختباراته السابقة محفوظة.`,`Remove “${(D.teachers.get(e.id)||{}).name}” from the teacher list? Their earlier exams stay saved.`),async()=>{await F(`tDel`,{id:e.id})},p(`حذف`,`Delete`)),R.s.settings=()=>`${W(`الإعدادات`,`Settings`)}${_r()}${o?``:`<div class="card col"><h2>${p(`رموز دخول معلمي التعليم العام`,`General education teacher sign-in codes`)}</h2><p class="sm mut">${p(`لكل معلم رمز شخصي يُولَّد من صفحة المعلمين.`,`Each teacher has a personal code, made on the Teachers page.`)}</p><div class="row">${U(`goTeachers`,p(`فتح صفحة المعلمين`,`Open the Teachers page`),{cls:`s`})}</div></div>`}${o?`<div class="card col"><h2>${p(`كلمة مرور معلمي التربية الخاصة`,`Special education password`)}</h2><div class="fg">${B(p(`كلمة المرور الحالية`,`Current password`),`<input type="password" class="ltr" data-f="pwo" autocomplete="off" value="${m(z(`pwo`))}">`)}${B(p(`كلمة المرور الجديدة (6 أحرف على الأقل)`,`New password (at least 6 characters)`),`<input type="password" class="ltr" data-f="pwn" autocomplete="off" value="${m(z(`pwn`))}">`)}<div class="f"><span>&nbsp;</span>${U(`pwChange`,p(`تغيير كلمة المرور`,`Change password`),{cls:`p`})}</div></div></div>`:``}
  <div class="card col"><h2>${p(`العام والفصل الدراسي الحالي`,`Current academic year and semester`)}</h2><p class="sm mut">${p(`يحددان ما يظهر افتراضيًا لجميع المستخدمين، وما يراه ولي الأمر من أنشطة واستبيان.`,`These set what everyone sees by default, and which activities and survey parents see.`)}</p><div class="fg">${B(p(`العام الدراسي`,`Academic year`),Wt(`cy`,V.year(),{val:z(`cy`,Me()),ph:!1}))}${(()=>{let e=D.settings.get(`main`)||{},t=k.f.cauto==null?e.auto!==!1:k.f.cauto;return`${B(p(`الفصل الدراسي`,`Semester`),t?`<input type="text" value="${m(S(Ne())+` — `+p(`تلقائي`,`automatic`))}" disabled>`:Wt(`cs`,V.sem(),{val:z(`cs`,e.manualSem||Ne()),ph:!1}))}</div>
  <label class="chk ${t?`on`:``}"><input type="checkbox" data-cauto="1"${t?` checked`:``}>${p(`تحديد الفصل الحالي تلقائيًا حسب التقويم الأكاديمي`,`Set the current semester automatically from the academic calendar`)}</label>
  <p class="xs mut">${p(`التقويم الأكاديمي 2026-2027: الفصل الأول من 24 أغسطس 2026، والثاني من 4 يناير 2027، والثالث من 12 أبريل 2027. ألغِ التحديد لاختيار الفصل يدويًا؛ يبقى اختيارك حتى تغيّره أو تعيد التحديد التلقائي.`,`Academic calendar 2026-2027: first semester from 24 August 2026, second from 4 January 2027, third from 12 April 2027. Untick to choose the semester by hand; your choice stays until you change it or turn automatic back on.`)}</p>`})()}<div class="row">${U(`setSave`,p(`حفظ`,`Save`),{cls:`p`})}</div></div>
  <div class="card col"><h2>${p(`التنبيه الصوتي والنطق`,`Sound and voice alerts`)}</h2><div class="row"><label class="chk ${je.sound?`on`:``}"><input type="checkbox" data-pref="sound"${je.sound?` checked`:``}>${p(`نغمة التنبيه`,`Alert chime`)}</label><label class="chk ${je.voice?`on`:``}"><input type="checkbox" data-pref="voice"${je.voice?` checked`:``}>${p(`النطق الصوتي للإشعار`,`Read notifications aloud`)}</label>${U(`testSnd`,p(`تجربة الصوت`,`Test sound`),{ic:`snd`})}</div><p class="xs mut">${p(`يعمل الصوت بعد أول ضغطة داخل المنصة، ويتبع إعدادات المتصفح والجهاز.`,`Sound works after your first tap in the platform and follows browser and device settings.`)}</p></div>
  <div class="card col" style="border-color:var(--red)"><h2>${p(`بدء التشغيل الفعلي: حذف بيانات التجربة`,`Going live: delete test data`)}</h2><p class="sm mut">${p(`يحذف كل ما أُدخل أثناء التجربة ويُبقي أسماء الطلاب والمعلمين ورموز أولياء الأمور والإعدادات. استخدمه مرة واحدة قبل مشاركة المنصة مع المعلمين.`,`Deletes everything entered while testing and keeps student and teacher names, parent codes and settings. Use it once before sharing the platform with teachers.`)}</p><div class="fg">${ur(`wpw`)}<div class="f"><span>&nbsp;</span>${U(`wipe`,p(`حذف كل بيانات التجربة`,`Delete all test data`),{cls:`d`,ic:`trash`})}</div></div></div>`,L.goTeachers=()=>cn(`teachers`),L.pwChange=async()=>{try{await F(`pwChange`,{old:String(z(`pwo`)),password:String(z(`pwn`))}),k.f.pwo=``,k.f.pwn=``,G(`تم تغيير كلمة المرور.`,`The password was changed.`),Q()}catch(e){P(e)}},L.setSave=async()=>{let e=D.settings.get(`main`)||{},t=k.f.cauto==null?e.auto!==!1:!!k.f.cauto;try{await F(`setSave`,{year:z(`cy`,Me()),sem:+z(`cs`,e.manualSem||Ne()),auto:t}),k.f.cauto=null,k.year=null,k.sem=null,G(`تم حفظ الإعدادات.`,`Settings saved.`),Q()}catch(e){P(e)}},L.memoDel=()=>{let{sid:e,sj:t,sem:n}=k.memo,r=(Pn(e,t,A(),n)||{}).id;Z(p(`حذف مذكرة ${b(t)} للطالب ${N(e)} بجميع نسخها نهائيًا؟`,`Permanently delete the ${b(t)} notes for ${N(e)}, with all versions?`),async()=>{await F(`memoDel`,{id:r}),G(`حُذفت المذكرة.`,`Notes deleted.`),Y()},p(`حذف`,`Delete`))},L.wipe=()=>{let e=String(z(`wpw`));if(!e)return K(`اكتب رمز الحماية الصحيح لتأكيد الحذف.`,`Type the correct security code to confirm.`);Z(p(`سيُحذف نهائيًا كل ما أُدخل للتجربة: الجدولات، الاختبارات، المذكرات، طلبات الدعم، متطلبات الطلاب، الأنشطة والمشاركات، الاستبيانات، الإشعارات وسجل الإنجاز. تبقى أسماء الطلاب والمعلمين والإعدادات. لا يمكن التراجع.`,`Everything entered while testing will be permanently deleted: schedules, exams, notes, support requests, student requirements, activities and submissions, surveys, notifications and the achievement log. Student and teacher names and settings are kept. This cannot be undone.`),async()=>{rn(p(`جارٍ حذف بيانات التجربة…`,`Deleting test data…`),``,null,15e3),await F(`wipe`,{password:e}),k.f.wpw=``,St=new Set,G(`تم حذف جميع بيانات التجربة. المنصة جاهزة للتشغيل الفعلي.`,`All test data was deleted. The platform is ready for real use.`)},p(`حذف كل بيانات التجربة`,`Delete all test data`))},L.testSnd=()=>{lt(),ut(2),dt(p(`هذا اختبار للتنبيه الصوتي في منصة دعم`,`This is a test of the Daam voice alert`))};let sr={lib:[`مكتبة الأدوات والاستعارة`,`Tool library and loans`],req:[`طلبات الدعم الفوري`,`Instant support requests`],sched:[`جدولات الاختبارات`,`Exam schedules`],exam:[`مراجعة الاختبارات`,`Exam review`],reqs:[`متطلبات الطلاب`,`Student requirements`],memo:[`مذكرات الطلاب`,`Student notes`],parent:[`أولياء الأمور`,`Parents`],admin:[`إدارة البيانات`,`Data management`]},cr={loan_set:`lib`,loan_out:`lib`,loan_return:`lib`,loan_del:`lib`,shelf_set:`lib`,lib_hide:`lib`,req_status:`req`,req_del:`req`,sched_status:`sched`,exam_status:`exam`,exam_del:`exam`,req_save:`reqs`,req_bulk:`reqs`,memo_approve:`memo`,memo_del:`memo`,mreq_save:`memo`,act_del:`parent`,sub_del:`parent`,act_save:`parent`,act_review:`parent`,survey_save:`parent`,survey_reopen:`parent`,remind:`parent`,stu_save:`admin`,stu_del:`admin`,t_add:`admin`,t_del:`admin`,settings:`admin`,arch_del:`admin`,arch_bulk:`admin`,files_free:`admin`,wipe:`admin`,pw_set:`admin`,pw_change:`admin`,template_set:`admin`,part_set:`req`,part_del:`req`,prompt_save:`admin`,tcode:`admin`,t_code:`admin`};function lr(e){let t=e.p||{},n=t.subject?b(t.subject):``,r=t.grade?x(t.grade,t.section):``,i=t.student?N(t.student):``,a=t.sem?S(t.sem):``;switch(e.type){case`req_status`:return p(`${w(ye,t.rt)} للطالب ${i} (طلب ${t.teacher}): ${w(be,t.status)}`,`${w(ye,t.rt)} for ${i} (requested by ${t.teacher}): ${w(be,t.status)}`)+(t.action?p(` — الإجراء: `,` — Action: `)+t.action:``)+(t.outcome?p(` — النتيجة: `,` — Outcome: `)+t.outcome:``);case`req_del`:return p(`حذف طلب ${w(ye,t.rt)} للطالب ${i} (طلب ${t.teacher})`,`Deleted the ${w(ye,t.rt)} request for ${i} (requested by ${t.teacher})`);case`sched_status`:return p(`جدولة ${C(t.xt)} في ${n} — ${r} (${t.teacher}): ${w(ve,t.status)}`,`Schedule for ${C(t.xt)} in ${n} — ${r} (${t.teacher}): ${w(ve,t.status)}`);case`exam_status`:return p(`اختبار ${n} — ${a} — ${r} (${t.teacher}): ${w(_e,t.status)}`,`${n} exam — ${a} — ${r} (${t.teacher}): ${w(_e,t.status)}`)+(t.comment?p(` — الملاحظات: `,` — Comments: `)+t.comment:``);case`exam_del`:return p(`حذف اختبار ${n} — ${a} — ${r} (${t.teacher})`,`Deleted the ${n} exam — ${a} — ${r} (${t.teacher})`);case`req_save`:return p(`تحديد متطلبات الطالب ${i} — ${a} ${t.year}: ${t.n} اختبارات مطلوبة`,`Set requirements for ${i} — ${a} ${t.year}: ${t.n} exams required`);case`req_bulk`:return t.what===`teachers_clear`?p(`إلغاء إسناد المعلمين من الجدول المدرسي: يرفع كل معلم اختبارات طلابه بنفسه`,`Cleared the teachers assigned from the timetable: each teacher uploads their own students’ exams`):t.what===`teachers`?p(`تحديد المعلم المسؤول عن كل اختبار مطلوب من الجدول المدرسي (الصفوف 1–10)`,`Set the responsible teacher for each required exam from the school timetable (grades 1–10)`):p(`تحديد الاختبارات المطلوبة لطلاب الصفوف 1–10 (الفصول الثلاثة) — ${t.year}: ${t.n} اختبارًا مطلوبًا`,`Set required exams for grades 1–10 (all three semesters) — ${t.year}: ${t.n} exams required`);case`memo_approve`:return t.on?p(`اعتماد مذكرة ${n} للطالب ${i} وإتاحتها لولي الأمر`,`Approved ${n} notes for ${i} and shared them with the parent`):p(`إلغاء اعتماد مذكرة ${n} للطالب ${i}`,`Withdrew approval of ${n} notes for ${i}`);case`mreq_save`:return p(`تحديد المذكرات المطلوبة للطلاب — ${t.year}: ${t.n} مذكرة مطلوبة`,`Set required notes for students — ${t.year}: ${t.n} notes required`);case`memo_del`:return p(`حذف مذكرة ${n} للطالب ${i}`,`Deleted ${n} notes for ${i}`);case`act_del`:return p(`حذف نشاط أسري: `,`Deleted family activity: `)+t.title;case`sub_del`:return p(`حذف مشاركة ولي أمر الطالب ${i} في نشاط «${t.title}»`,`Deleted the submission from the parent of ${i} for “${t.title}”`);case`act_save`:return(t.edit?p(`تعديل نشاط أسري: `,`Edited family activity: `):p(`إضافة نشاط أسري: `,`Added family activity: `))+t.title+` — `+a;case`act_review`:return(t.status===`approved`?p(`اعتماد مشاركة ولي أمر الطالب `,`Approved the submission from the parent of `):p(`طلب استكمال من ولي أمر الطالب `,`Asked for completion from the parent of `))+i+p(` في نشاط «`,` for “`)+t.title+p(`»`,`”`);case`survey_save`:return p(`إعداد أو تحديث استبيان الرضا — ${a}`,`Prepared or updated the satisfaction survey — ${a}`);case`survey_reopen`:return p(`إعادة فتح الاستبيان لولي أمر الطالب ${i}`,`Reopened the survey for the parent of ${i}`);case`remind`:return p(`إرسال تذكير لولي أمر الطالب ${i}`,`Sent a reminder to the parent of ${i}`);case`stu_save`:return p(`إضافة أو تعديل بيانات الطالب `,`Added or edited student `)+t.name;case`stu_del`:return p(`حذف الطالب من القوائم: `,`Removed student from lists: `)+t.name;case`t_add`:return p(`إضافة معلم: `,`Added teacher: `)+t.name;case`t_del`:return p(`حذف معلم من القائمة: `,`Removed teacher from the list: `)+t.name;case`arch_del`:return t.kind===`exam`?p(`حذف نهائي من الأرشيف: اختبار ${n} — ${a} — ${r} (${t.teacher}) — ${t.year}`,`Permanently deleted from the archive: ${n} exam — ${a} — ${r} (${t.teacher}) — ${t.year}`):p(`حذف نهائي من الأرشيف: جدولة ${C(t.xt)} في ${n} — ${r} (${t.teacher}) بتاريخ ${h(t.date)}`,`Permanently deleted from the archive: ${C(t.xt)} schedule in ${n} — ${r} (${t.teacher}) on ${h(t.date)}`);case`files_free`:return p(`حذف ملفات ${N(t.student)} — ${S(t.sem)} ${t.year} مع إبقاء السجل: ${t.memos} مذكرة و${t.exams} اختبار (${_(t.bytes||0)})`,`Removed the files of ${N(t.student)} — ${S(t.sem)} ${t.year}, records kept: ${t.memos} note(s) and ${t.exams} exam(s) (${_(t.bytes||0)})`);case`arch_bulk`:return p(`حذف نتائج الأرشيف المعروضة: ${t.exams} اختبار و${t.schedules} جدولة`,`Deleted the archive results shown: ${t.exams} exam(s) and ${t.schedules} schedule(s)`);case`template_set`:return p(`تحديث ${mr(t.key)}: ${t.name}`,`Updated the ${mr(t.key)}: ${t.name}`);case`pw_set`:return p(`تحديد كلمة مرور معلمي التربية الخاصة`,`Set the special education password`);case`pw_change`:return p(`تغيير كلمة مرور معلمي التربية الخاصة`,`Changed the special education password`);case`wipe`:return p(`حذف بيانات التجربة قبل التشغيل الفعلي`,`Deleted the test data before going live`);case`loan_set`:return p(`${t.status===`approved`?`اعتماد`:`اعتذار عن`} طلب استعارة ${t.n} أداة (${h(t.from)} — ${h(t.to)}) — ${t.teacher}`,`${t.status===`approved`?`Approved`:`Declined`} a loan of ${t.n} tool(s) (${h(t.from)} — ${h(t.to)}) — ${t.teacher}`);case`loan_out`:return p(`تسليم ${t.n} أداة إلى ${t.teacher} (الإرجاع ${h(t.to)})`,`Handed ${t.n} tool(s) to ${t.teacher} (due ${h(t.to)})`);case`loan_return`:return p(`استلام ${t.n} أداة من ${t.teacher}: ${t.ok?`سليمة`:`مع ملاحظة — `+(t.comment||``)}${t.late?` (بعد الموعد)`:``}`,`Received ${t.n} tool(s) back from ${t.teacher}: ${t.ok?`good condition`:`with a note — `+(t.comment||``)}${t.late?` (late)`:``}`);case`loan_del`:return p(`حذف طلب استعارة ${t.n} أداة — ${t.teacher}`,`Deleted a loan of ${t.n} tool(s) — ${t.teacher}`);case`lib_hide`:return/s/.test(t.key)?p(`${t.hidden?`حذف`:`إعادة`} ${Kr(t.key)}`,`${t.hidden?`Removed`:`Restored`} ${Kr(t.key)}`):p(`${t.hidden?`حذف`:`إعادة`} الدولاب ${String(t.key).slice(1)}`,`${t.hidden?`Removed`:`Restored`} cabinet ${String(t.key).slice(1)}`);case`shelf_set`:return p(`${t.restored?`استعادة الصورة الأصلية`:`تغيير صورة`} ${Kr(t.key)}`,`${t.restored?`Restored the original photo of`:`Replaced the photo of`} ${Kr(t.key)}`);case`part_set`:return p(`${t.status===`approved`?`اعتماد`:`اعتذار عن`} شراكة: ${gt(t.pt,t.title)} — ${i} (طلب ${t.teacher})`,`${t.status===`approved`?`Approved`:`Declined`} partnership: ${gt(t.pt,t.title)} — ${i} (requested by ${t.teacher})`);case`part_del`:return p(`حذف شراكة: ${gt(t.pt,t.title)} — ${i} (${t.teacher})`,`Deleted partnership: ${gt(t.pt,t.title)} — ${i} (${t.teacher})`);case`prompt_save`:return t.reset?p(`استعادة الأمر الأصلي لـ«أمر متطلبات منصة دعم»`,`Restored the original Daam requirements prompt`):p(`تحديث «أمر متطلبات منصة دعم» ونشره للمعلمين`,`Updated the Daam requirements prompt for teachers`);case`tcode`:return p(`تغيير رمز دخول معلمي التعليم العام`,`Changed the general education teacher sign-in code`);case`t_code`:return p(`توليد رموز شخصية لـ ${t.n||0} معلم`,`Made personal codes for ${t.n||0} teacher(s)`);case`settings`:return t.auto?p(`تحديث العام الحالي: ${t.year} — الفصل تلقائي حسب التقويم الأكاديمي`,`Updated current year: ${t.year} — semester set automatically from the academic calendar`):p(`تحديث العام والفصل الحالي: ${t.year} — ${S(t.sem)}`,`Updated current year and semester: ${t.year} — ${S(t.sem)}`)}return e.type}let ur=e=>B(p(`رمز الحماية للتأكيد`,`Security code to confirm`),`<input type="password" class="ltr" data-f="${e}" autocomplete="off" value="${m(z(e))}">`),dr=()=>`<div class="row">${o?``:U(`repPrint`,p(`طباعة`,`Print`),{ic:`print`})}${U(`repXlsx`,p(`تنزيل Excel`,`Download Excel`),{ic:`dl`})}${U(`repPdf`,p(`تنزيل PDF`,`Download PDF`),{cls:`p`,ic:`dl`})}</div>`;$.t.push([`report`,`chart`,`تقريري`,`My Report`]);let fr=[{key:`iep`,ic:`form`,ar:`قالب الخطة التربوية الفردية`,en:`Individual Education Plan (IEP) template`,dAr:`يكتب فيه المعلم الخطة التربوية الفردية للطالب.`,dEn:`The teacher writes the student's individual education plan in this template.`,fmt:`Word`},{key:`exam`,ic:`file`,ar:`قالب الاختبار المعتمد`,en:`Approved exam template`,dAr:`القالب الرسمي لاختبار نهاية الفصل لطلبة أصحاب الهمم؛ يُستخدم كما هو دون تغيير تصميمه.`,dEn:`The official end-of-semester exam template for Students of Determination; use it as it is, without changing its design.`,fmt:`PowerPoint`}],pr=[`docx`,`pptx`,`xlsx`,`pdf`],mr=e=>{let t=fr.find(t=>t.key===e);return t?p(t.ar,t.en):e},hr=e=>D.templates.get(e),gr=e=>`<p class="xs mut">${m(e.file.name)} — ${_(e.file.size)} — ${p(`آخر تحديث: `,`Last updated: `)}${h(e.at)}${e.by?` — `+m(e.by):``}</p>`;$.t.push([`templates`,`file`,`القوالب المعتمدة`,`Approved Templates`]),R.t.templates=()=>`${W(`القوالب المعتمدة`,`Approved Templates`,p(`نزّل القالب وعدّل عليه في Word أو PowerPoint كما هو، دون تغيير تصميمه. يحدّث معلم التربية الخاصة هذه القوالب عند الحاجة، فنزّل أحدث نسخة في كل مرة.`,`Download the template and edit it in Word or PowerPoint as it is, without changing its design. The special education teacher updates these templates when needed, so download the latest version each time.`))}
  <div class="sgrid">${fr.map(e=>{let t=hr(e.key);return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${E(e.ic)} ${m(p(e.ar,e.en))}</h3><span class="bd c-blue">${e.fmt}</span></div><p class="sm">${m(p(e.dAr,e.dEn))}</p>${t?gr(t)+`<div class="row">${U(`tplDl`,p(`تنزيل القالب`,`Download template`),{cls:`p`,ic:`dl`,d:{k:e.key}})}</div>`:`<p class="sm mut">${p(`لم يرفع معلم التربية الخاصة هذا القالب بعد.`,`The special education teacher has not uploaded this template yet.`)}</p>`}</div>`}).join(``)}</div>`,L.tplDl=async e=>{let t=hr(e.k);if(t){rn(p(`جارٍ تجهيز الملف…`,`Preparing the file…`));try{await it(t.file.name,await rt(t.file))}catch(e){P(e)}}};let _r=()=>`<div class="card col"><h2>${p(`القوالب المعتمدة لمعلمي التعليم العام`,`Approved templates for general education teachers`)}</h2><p class="sm mut">${p(`ما ترفعه هنا يظهر فورًا لجميع المعلمين في «القوالب المعتمدة» ويحل محل النسخة السابقة. الصيغ المسموحة: Word وPowerPoint وExcel وPDF حتى 20 ميجابايت.`,`What you upload here appears at once for every teacher under “Approved Templates” and replaces the previous version. Allowed formats: Word, PowerPoint, Excel and PDF, up to 20 MB.`)}</p>
  ${fr.map(e=>{let t=hr(e.key);return`<div class="card col" style="gap:8px;padding:14px"><h3>${m(p(e.ar,e.en))}</h3>${t?gr(t)+`<div class="row">${U(`tplDl`,p(`تنزيل النسخة الحالية`,`Download current version`),{cls:`s`,ic:`dl`,d:{k:e.key}})}</div>`:`<p class="sm mut">${p(`لم يُرفع بعد.`,`Not uploaded yet.`)}</p>`}${qt(`tpl_`+e.key,`.docx,.pptx,.xlsx,.pdf`,p(`اختر ملف القالب الجديد`,`Choose the new template file`))}<div class="row">${U(`tplUp`,k.tplBusy===e.key?p(`جارٍ الرفع…`,`Uploading…`):t?p(`استبدال القالب`,`Replace template`):p(`رفع القالب`,`Upload template`),{cls:`p`,ic:`up`,d:{k:e.key},dis:!!k.tplBusy})}</div></div>`}).join(``)}</div>`;L.tplUp=async e=>{let t=k.files[`tpl_`+e.k];if(!t)return K(`اختر ملف القالب أولًا.`,`Choose the template file first.`);k.tplBusy=e.k,Q();try{let n=await nt(t,pr,`template`);await F(`templateSet`,{key:e.k,fileId:n}),k.files[`tpl_`+e.k]=null,G(`تم نشر القالب للمعلمين.`,`The template is now published for teachers.`)}catch(e){P(e)}k.tplBusy=null,Q()},$.t.push([`prompt`,`copy`,`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`]);let vr=()=>k.plang||f,yr=()=>D.prompt&&D.prompt.get(`prompt`)||null,br=e=>{let t=yr();return t&&t[e]||(e===`ar`?`# أمر متطلبات منصة دعم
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
`)},xr=()=>br(vr()),Sr=()=>{let e=yr();return e?`<p class="xs mut">${p(`آخر تحديث للأمر: `,`Prompt last updated: `)}${g(e.at)} — ${m(e.by)}</p>`:``},Cr=()=>`<div class="row">${U(`promptCopy`,p(`نسخ الأمر`,`Copy prompt`),{cls:`p`,ic:`copy`})}${U(`promptDl`,p(`تنزيل الأمر كملف`,`Download as a file`),{ic:`dl`})}</div>`,wr=()=>{let e=[[`blue`,`file`,p(`الخطة التربوية الفردية`,`Individual Education Plan (IEP)`),p(`خطة الطالب للفصل الدراسي: الأهداف والمهارات المطلوب تدريسها وقياسها.`,`The student’s plan for the semester: the objectives and skills to teach and assess.`),``],[`green`,`book`,p(`كتاب المادة`,`Subject textbook`),p(`كتاب المادة للفصل الحالي، وهو المرجع لمحتوى المذكرة وأسئلة الاختبار. في اللغة الإنجليزية: إن لم تكن ملتزماً بالكتاب، أرفق أوراق العمل والتدريبات التي تدرّسها بدلاً منه.`,`The current semester’s textbook, the reference for the notes and the exam questions. In English: if you do not follow the textbook, attach the worksheets and exercises you teach with instead.`),``],[`amber`,`up`,p(`قالب الاختبار المعتمد`,`Approved exam template`),p(`ملف PowerPoint من «القوالب المعتمدة» في المنصة، يُستخدم كما هو دون تغيير تصميمه.`,`The PowerPoint file from “Approved templates” on the platform, used as it is without changing its design.`),U(`go`,p(`فتح القوالب المعتمدة`,`Open approved templates`),{cls:`s`,ic:`dl`,d:{view:`templates`}})]];return`<div class="card col" style="gap:10px"><h2>${p(`أرفق هذه الملفات الثلاثة مع الأمر في محادثة Claude`,`Attach these three files with the prompt in the Claude chat`)}</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px">${e.map(([e,t,n,r,i],a)=>`<div class="col" style="gap:6px;background:var(--${e}-b);color:var(--ink);border-radius:12px;padding:14px;border-inline-start:5px solid var(--${e})"><div class="row" style="gap:8px;color:var(--${e})"><span class="b" style="font-size:1.4rem">${a+1}</span>${E(t)}<span class="b" style="font-size:1.05rem">${n}</span></div><span class="sm">${r}</span>${i}</div>`).join(``)}</div>
  <p class="sm" style="background:var(--soft);border-radius:10px;padding:10px 12px;margin:0">${E(`print`)} <span class="b">${p(`عند طباعة الاختبار:`,`When printing the exam:`)}</span> ${p(`اختر «شرائح بملء الصفحة» وفعّل «ملاءمة للورق»، ولا تطبع أكثر من شريحة في الورقة، حتى يبقى خط السؤال 24 والبدائل 22.`,`choose “Full Page Slides” and turn on “Scale to Fit Paper”, and never print more than one slide per sheet, so questions stay 24 pt and options 22 pt.`)}</p>
  <p class="xs mut">${p(`إذا كانت الخطة التربوية الفردية للعام كاملاً، يُعدّ Claude متطلبات الفصول المتبقية فقط، فصلاً بعد فصل.`,`If the individual education plan covers the whole year, Claude prepares only the remaining semesters, one semester at a time.`)}</p>
  <p class="xs mut">${p(`لا تكتب اسم الطالب أو بياناته الشخصية داخل محادثة Claude.`,`Do not type the student’s name or personal details in the Claude chat.`)}</p></div>`};R.t.prompt=()=>{let e=vr();return`${W(`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`,p(`انسخ الأمر والصقه في محادثة جديدة مع Claude، وأرفق معه الملفات الثلاثة التالية. سيُعدّ لك Claude المذكرة التعليمية واختبار نهاية الفصل والاختبارين التكوينيين الأول والثاني، وفي آخر كل اختبار نموذج إجابته.`,`Copy the prompt into a new chat with Claude and attach the three files below. Claude will prepare the study notes, the end-of-semester exam and formative exams 1 and 2, each exam ending with its answer key.`))}
  ${wr()}
  <div class="row sp"><div class="row"><span class="sm mut">${p(`لغة الأمر:`,`Prompt language:`)}</span>${[[`ar`,`العربية`],[`en`,`English`]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="plang" data-val="${t}">${n}</button>`).join(``)}</div>${Cr()}</div>
  ${Sr()}<div class="card"><pre class="prompt" dir="${e===`ar`?`rtl`:`ltr`}" lang="${e}">${m(xr())}</pre></div>
  ${Cr()}`},$.s.push([`prompt`,`copy`,`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`]),R.s.prompt=()=>{let e=vr();k.pe=k.pe||{},k.pe[e]??(k.pe[e]=br(e));let t=[`ar`,`en`].some(e=>k.pe[e]!=null&&k.pe[e]!==br(e));return`${W(`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`,p(`عدّل نص الأمر ثم اضغط «حفظ ونشر للمعلمين»، فيظهر الأمر الجديد فورًا في صفحة الأمر عند جميع معلمي التعليم العام.`,`Edit the prompt, then press “Save and publish to teachers”; every general education teacher sees the new prompt right away.`))}
  <div class="row sp"><div class="row"><span class="sm mut">${p(`لغة الأمر:`,`Prompt language:`)}</span>${[[`ar`,`العربية`],[`en`,`English`]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="plang" data-val="${t}">${n}</button>`).join(``)}</div>${Cr()}</div>
  ${Sr()}${yr()?``:`<p class="xs mut">${p(`المعروض الآن هو الأمر الأصلي للمنصة.`,`This is the platform’s original prompt.`)}</p>`}
  <div class="card col"><textarea data-pe="${e}" dir="${e===`ar`?`rtl`:`ltr`}" lang="${e}" style="min-height:55vh;font-size:.9rem;line-height:1.8">${m(k.pe[e])}</textarea>
  <p class="xs mut">${p(`يُحفظ النصّان العربي والإنجليزي معًا. إذا عدّلت أحدهما فقط يبقى الآخر كما هو.`,`The Arabic and English texts are saved together; the one you did not change stays as it is.`)}</p>
  <div class="row">${U(`promptSave`,p(`حفظ ونشر للمعلمين`,`Save and publish to teachers`),{cls:`p`,ic:`check`})}${t?U(`promptUndo`,p(`تجاهل التعديلات`,`Discard changes`)):``}${yr()?U(`promptReset`,p(`استعادة الأمر الأصلي`,`Restore the original prompt`),{cls:`s d`}):``}</div></div>`},L.promptSave=()=>{let e=k.pe||{},t=String(e.ar==null?br(`ar`):e.ar).trim(),n=String(e.en==null?br(`en`):e.en).trim();if(!t||!n)return K(`لا يمكن حفظ أمر فارغ.`,`The prompt cannot be empty.`);Z(p(`نشر هذا الأمر لجميع معلمي التعليم العام؟`,`Publish this prompt to every general education teacher?`),async()=>{await F(`promptSet`,{ar:t===`# أمر متطلبات منصة دعم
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

**The final goal:** to produce complete study notes, an end-of-semester exam and two formative exams that match the individual education plan, the subject textbook and the general guidelines for exams of students of determination, while fully keeping the school's official approved exam template, giving the student a comfortable and clear reading experience, and keeping file sizes small so they are easy to share and upload to the Daam platform.`?``:n}),k.pe={},G(`تم حفظ الأمر، ويظهر الآن للمعلمين.`,`Prompt saved; teachers now see it.`),Q()},p(`نشر`,`Publish`))},L.promptUndo=()=>{k.pe={},Q()},L.promptReset=()=>Z(p(`استعادة الأمر الأصلي للمنصة وحذف التعديلات المحفوظة؟ سيظهر الأمر الأصلي للمعلمين.`,`Restore the platform’s original prompt and remove the saved changes? Teachers will see the original prompt.`),async()=>{await F(`promptSet`,{ar:``,en:``}),k.pe={},G(`تمت استعادة الأمر الأصلي.`,`The original prompt was restored.`),Q()},p(`استعادة`,`Restore`)),L.promptCopy=async()=>{let e=xr(),t=()=>G(`تم نسخ الأمر. الصقه في محادثة جديدة مع Claude وأرفق الملفات الثلاثة.`,`Prompt copied. Paste it into a new chat with Claude and attach the three files.`);try{return await navigator.clipboard.writeText(e),t()}catch{}let n=document.createElement(`textarea`);n.value=e,n.setAttribute(`readonly`,``),n.style.cssText=`position:fixed;top:0;opacity:0`,document.body.appendChild(n),n.select();let r=!1;try{r=document.execCommand(`copy`)}catch{r=!1}n.remove(),r?t():K(`تعذّر النسخ تلقائيًا. حدّد النص وانسخه يدويًا.`,`Could not copy automatically. Select the text and copy it manually.`)},L.promptDl=()=>it(vr()===`ar`?`أمر-متطلبات-منصة-دعم.md`:`daam-requirements-prompt.md`,new Blob([`﻿`+xr()],{type:`text/markdown;charset=utf-8`}));let Tr=[`home`,`memos`,`upload`,`log`,`sched`,`support`,`partner`,`lib`,`templates`,`prompt`,`report`];$.t.sort((e,t)=>Tr.indexOf(e[0])-Tr.indexOf(t[0])),R.t.report=()=>{let e=A(),t=t=>t>=e.slice(0,4)+`-08-01`&&t<e.slice(5)+`-08-01`,n=[...D.requests.values()].filter(e=>e.teacher===O.name&&t(e.at)),r=Dn(e),i=En(e),a=[];[...D.memos.values()].filter(t=>t.year===e).forEach(e=>e.versions.forEach(t=>{t.teacher===O.name&&a.push({m:e,v:t})}));let o=[...D.partners.values()].filter(t=>t.year===e),s=[...D.loans.values()].filter(t=>t.year===e),c={ln:p(`استعارة أدوات`,`Tool loan`),pt:p(`شراكة`,`Partnership`),rq:p(`طلب دعم فوري`,`Instant support request`),ex:p(`اختبار نهاية فصل مرفوع`,`Final exam uploaded`),sc:p(`جدولة اختبار تكويني`,`Formative exam schedule`),mm:p(`مذكرة مراجعة مرفوعة`,`Review notes uploaded`)},l=[...s.map(e=>[e.from,[c.ln,e.items.map(e=>e.name).join(`، `)+(e.studentId?` — `+N(e.studentId):``),h(e.from),w(zr,Wr(e))+(e.docAt?p(` — موثقة بالصور`,` — documented with photos`):``)]]),...o.map(e=>[e.date,[c.pt,`${gt(e.type,e.title)} — ${N(e.studentId)}`,h(e.date),w(mt,e.status)]]),...n.map(e=>[e.at,[c.rq,`${w(ye,e.type)} — ${N(e.studentId)}`,h(e.at),w(be,Ft(e))]]),...r.map(e=>[e.at,[c.ex,`${b(e.subject)} — ${S(e.sem)} — ${Ie(e)}`,h(e.at),w(_e,I(e))]]),...i.map(e=>[e.at,[c.sc,`${C(e.type)} — ${b(e.subject)} — ${S(e.sem)} — ${x(e.grade,e.section)} — ${h(e.date)}`,h(e.at),w(ve,Pt(e))]]),...a.map(({m:e,v:t})=>[t.at,[c.mm,`${b(e.subject)} — ${S(e.sem||1)} — ${N(e.studentId)}`,h(t.at),(D.mrev.get(e.id)||{}).approved?p(`معتمدة`,`Approved`):p(`تم الرفع`,`Uploaded`)]])].sort((e,t)=>e[0]<t[0]?1:-1).map(e=>e[1]);return k.rep={title:p(`تقرير المعلم: `,`Teacher report: `)+O.name+` — `+e,sum:[[p(`طلبات الدعم الفوري`,`Instant support requests`),n.length],[p(`اختبارات رفعتها`,`Exams uploaded`),r.length],[p(`اختبارات جدولتها`,`Exams scheduled`),i.length],[p(`مذكرات رفعتها`,`Notes uploaded`),a.length],[p(`شراكات منفذة`,`Partnerships carried out`),o.filter(e=>e.status===`done`).length],[p(`استعارات أدوات`,`Tool loans`),s.filter(e=>![`new`,`declined`].includes(e.status)).length],[p(`استعارات موثقة بالصور`,`Loans documented with photos`),s.filter(e=>e.docAt).length]],head:[p(`النوع`,`Type`),p(`التفاصيل`,`Details`),p(`التاريخ`,`Date`),p(`الحالة`,`Status`)],rows:l},`${W(`تقريري`,`My Report`,p(`ملخص ما قدمته على المنصة خلال العام الدراسي، جاهز للتنزيل والطباعة.`,`A summary of what you did on the platform this academic year, ready to download and print.`))}${Jt()}${dr()}${jr(k.rep)}`},$.s.splice(7,0,[`myrep`,`award`,`تقرير إنجازي`,`My Achievement Report`]);let Er=`إعداد المنصة`,Dr=[`إسلام المغبون`,`مروة أبو جاموس`],Or=e=>String(e||``).replace(/[أإآ]/g,`ا`).replace(/ة/g,`ه`).replace(/ى/g,`ي`).replace(/\s+/g,` `).trim();R.s.myrep=()=>{let e=[Er,...Dr],t=Dr.find(e=>Or(e)===Or(O.name)),n=[...D.alog.values()],r=z(`q_who`,t||Dr[0]),i=z(`q_from`),a=z(`q_to`),o=z(`q_cat`),s=n.filter(e=>Or(e.by)===Or(r)&&(!i||e.at.slice(0,10)>=i)&&(!a||e.at.slice(0,10)<=a)&&(!o||cr[e.type]===o)).sort((e,t)=>e.at<t.at?1:-1),c=e=>s.filter(t=>cr[t.type]===e).length;return k.rep={title:p(`تقرير إنجاز معلم التربية الخاصة: `,`Special education teacher achievement report: `)+(r===Er?p(`إعداد المنصة`,`Platform setup`):r)+(i||a?` (${i?h(i):`…`} — ${a?h(a):`…`})`:``),sum:[[p(`إجمالي الإجراءات`,`Total actions`),s.length],...Object.keys(sr).map(e=>[p(sr[e][0],sr[e][1]),c(e)]).filter(e=>e[1]||!o)],head:[p(`التاريخ والوقت`,`Date and time`),p(`المعلم`,`Teacher`),p(`المجال`,`Area`),p(`الإجراء`,`Action`)],rows:s.map(e=>[g(e.at),e.by,p(sr[cr[e.type]][0],sr[cr[e.type]][1]),lr(e)])},`${W(`تقرير إنجازي`,`My Achievement Report`,p(`كل إجراء يُسجَّل باسم من قام به، فتقرير كل معلم مستقل عن الآخر. يبدأ التسجيل من تاريخ إضافة هذه الخاصية.`,`Every action is recorded under the name of the person who did it, so each teacher’s report is separate. Recording starts from the date this feature was added.`))}
  <div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">${B(p(`المعلم`,`Teacher`),`<select data-f="q_who" data-re="1">${e.map(e=>Ut(e,e===Er?p(`إعداد المنصة`,`Platform setup`):e===t?e+p(` (أنا)`,` (me)`):e,r)).join(``)}</select>`)}${B(p(`من تاريخ`,`From`),`<input type="date" data-f="q_from" data-re="1" value="${m(i)}">`)}${B(p(`إلى تاريخ`,`To`),`<input type="date" data-f="q_to" data-re="1" value="${m(a)}">`)}${B(p(`المجال`,`Area`),Wt(`q_cat`,Object.keys(sr).map(e=>[e,p(sr[e][0],sr[e][1])]),{ph:p(`كل المجالات`,`All areas`),re:1}))}</div></div>
  ${dr()}${jr(k.rep)}`};let kr=[[`r1`,`الاختبارات المستلمة`,`Received exams`],[`r2`,`الاختبارات غير المستلمة`,`Not received`],[`r3`,`الاختبارات قيد التعديل`,`Under revision`],[`r4`,`الجاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`],[`r5`,`ملخص متطلبات كل طالب`,`Requirements per student`]];function Ar(e){let t=z(`q_year`,A()),n=e=>z(`q_`+e),r=n(`sem`)?[+n(`sem`)]:[1,2,3],i=M().filter(e=>(!n(`student`)||e.id===n(`student`))&&(!n(`grade`)||+e.grade==+n(`grade`))&&(!n(`section`)||+e.section==+n(`section`))),a=e=>Mt(e).map(e=>e.name).join(`، `)||`—`,o={t:p(`المعلم`,`Teacher`),st:p(`الطلاب المرتبطون`,`Linked students`),sj:p(`المادة`,`Subject`),cl:p(`الصف والشعبة`,`Class`),sm:p(`الفصل الدراسي`,`Semester`),s:p(`الحالة`,`Status`)};if(e===`r1`){let e=Xn(),t=0;return e.forEach(e=>t+=Mt(e).length),{title:p(`تقرير الاختبارات المستلمة`,`Received exams report`),sum:[[p(`ملفات اختبارات مستلمة`,`Exam files received`),e.length],[p(`متطلبات طلاب استوفيت`,`Student requirements met`),t],[p(`معلمون سلّموا`,`Teachers who submitted`),new Set(e.map(e=>e.teacher)).size]],head:[o.t,p(`الطلاب الذين استوفيت متطلباتهم`,`Students whose requirement is met`),o.sj,o.cl,o.sm,p(`تاريخ الرفع`,`Uploaded`),o.s],rows:e.map(e=>[e.teacher,a(e),b(e.subject),Ie(e),S(e.sem),h(Et(e).at),w(_e,I(e))])}}if(e===`r2`){let e=[],a=new Set;return r.forEach(r=>i.forEach(i=>jt(i,t,r).items.forEach(o=>{let s=Nt(i,o.subject,t,r);!o.exam&&(!n(`subject`)||o.subject===n(`subject`))&&(!n(`teacher`)||s===n(`teacher`))&&(a.add(i.id),e.push([i.name,x(i.grade,i.section),b(o.subject),s||p(`غير محدد`,`Not set`),S(r)]))}))),{title:p(`تقرير الاختبارات غير المستلمة`,`Not received exams report`),sum:[[p(`اختبارات مطلوبة لم تُستلم`,`Required exams not received`),e.length],[p(`طلاب لديهم اختبارات غير مستلمة`,`Students with exams outstanding`),a.size]],head:[p(`الطالب`,`Student`),o.cl,p(`المادة التي لم يُرفع اختبارها`,`Subject with no exam uploaded`),p(`المعلم المسؤول عن التسليم`,`Teacher responsible`),o.sm],rows:e}}if(e===`r3`){let e=Xn(`revision`);return{title:p(`تقرير الاختبارات قيد التعديل`,`Exams under revision report`),sum:[[p(`اختبارات تحتاج إلى تعديل`,`Exams needing revision`),e.length],[p(`أُعيد رفعها`,`Re-uploaded`),e.filter(e=>I(e)===`resub`).length]],head:[o.t,o.st,o.sj,o.cl,p(`ملاحظات التعديل المطلوبة`,`Requested changes`),p(`تاريخ طلب التعديل`,`Revision requested`),p(`هل أعاد المعلم الرفع؟`,`Re-uploaded by teacher?`)],rows:e.map(e=>{let t=D.xrev.get(e.id)||{};return[e.teacher,a(e),b(e.subject),Ie(e),t.comment||`—`,h(t.revAt||t.at),I(e)===`resub`?p(`نعم`,`Yes`):p(`لا`,`No`)]})}}if(e===`r4`){let e=Xn(`ready`);return{title:p(`تقرير الاختبارات الجاهزة للتسليم للشؤون الأكاديمية`,`Exams ready for Academic Affairs report`),sum:[[p(`اختبارات جاهزة`,`Exams ready`),e.length]],head:[o.t,o.st,o.sj,o.cl,o.sm,p(`تاريخ انتهاء المراجعة`,`Review completed`)],rows:e.map(e=>[e.teacher,a(e),b(e.subject),Ie(e),S(e.sem),h((D.xrev.get(e.id)||{}).readyAt)])}}let s=[],c=0,l=0,u=0;return r.forEach(e=>i.forEach(r=>{let i=jt(r,t,e);(i.required||n(`sem`)!==``)&&(c+=i.required,l+=i.ready,u+=i.uploaded,s.push([r.name,x(r.grade,r.section),S(e),i.subs.map(b).join(`، `)||`—`,i.required,i.uploaded,i.awaiting+i.received,i.review,i.revision,i.ready,i.remaining,i.pct+`%`]))})),{title:p(`ملخص متطلبات الاختبارات لكل طالب`,`Exam requirements summary per student`),sum:[[p(`إجمالي المطلوب`,`Total required`),c],[p(`المرفوع`,`Uploaded`),u],[p(`الجاهز للتسليم`,`Ready`),l],[p(`نسبة الإنجاز (الجاهز ÷ المطلوب)`,`Completion (ready ÷ required)`),(c?Math.round(l/c*100):0)+`%`]],head:[p(`الطالب`,`Student`),o.cl,o.sm,p(`المواد المطلوبة`,`Required subjects`),p(`المطلوب`,`Required`),p(`المرفوع`,`Uploaded`),p(`المستلم`,`Received`),p(`قيد المراجعة`,`Under review`),p(`يحتاج تعديل`,`Needs revision`),p(`جاهز للتسليم`,`Ready`),p(`غير المستلم`,`Not received`),p(`نسبة الإنجاز`,`Completion`)],rows:s}}R.s.reports=()=>{let e=k.tab||`r1`,t=Ar(e);return k.rep=t,`${W(`تقارير متابعة الاختبارات | Exam Tracking Reports`,`Exam Tracking Reports | تقارير متابعة الاختبارات`,p(`المطلوب يُحسب من قائمة متطلبات الطلاب، والمستلم من الملفات المرفوعة فعليًا. الملف الواحد يُعد مرة واحدة ولو غطى عدة طلاب.`,`Required counts come from the student requirements list; received counts come from files actually uploaded. One file is counted once even when it covers several students.`))}
  <div class="tabs">${kr.map(([t,n,r])=>`<button class="tab ${e===t?`on`:``}" data-act="setv" data-k="tab" data-val="${t}">${m(p(n,r))}</button>`).join(``)}</div>
  ${Yn([`year`,`sem`,`subject`,`teacher`,`student`,`grade`,`section`,...e===`r1`?[`status`]:[]])}
  <div class="row">${o?``:U(`repPrint`,p(`طباعة`,`Print`),{ic:`print`})}${U(`repXlsx`,p(`تصدير Excel`,`Export to Excel`),{ic:`dl`})}${U(`repPdf`,p(`تصدير PDF`,`Export to PDF`),{ic:`dl`})}</div>
  ${jr(t)}`};let jr=e=>`<div class="paper col" id="paper"><div class="row sp"><div><h2>${m(e.title)}</h2><p class="sm mut">${p(`مجمع زايد التعليمي – سهيلة | قسم التربية الخاصة`,`Zayed Education Complex – Suhaila | Special Education Department`)} — ${g(oe())}</p></div></div><div class="kv">${e.sum.map(([e,t])=>`<div><b>${m(t)}</b><span class="sm mut">${m(e)}</span></div>`).join(``)}</div>${H(e.head,e.rows.map(e=>e.map(m)),p(`لا توجد بيانات مطابقة لهذه التصفية.`,`No data matches these filters.`))}</div>`;async function Mr(e,t){let n=[[t.title],...t.sum.map(([e,t])=>[e,t]),[],t.head,...t.rows];if(await re(`xlsx`)){let r=window.XLSX,i=r.utils.aoa_to_sheet(n),a=r.utils.book_new();i[`!cols`]=t.head.map(()=>({wch:24})),f===`ar`&&(a.Workbook={Views:[{RTL:!0}]}),r.utils.book_append_sheet(a,i,`Report`),await it(e+`.xlsx`,new Blob([r.write(a,{type:`array`,bookType:`xlsx`})]))}else await it(e+`.csv`,new Blob([`﻿`+n.map(e=>e.map(e=>`"`+String(e??``).replace(/"/g,`""`)+`"`).join(`,`)).join(`
`)]))}L.repXlsx=()=>Mr(`daam-report`,k.rep),L.repPrint=()=>{try{window.print()}catch{K(`الطباعة غير متاحة في هذا العرض. استخدم تصدير PDF.`,`Printing is not available in this view. Use Export to PDF.`)}},L.repPdf=async()=>{let e=u(`#paper`);if(!e||!await re(`html2canvas`,`jspdf`))return K(`تصدير PDF غير متاح الآن. جرّب الطباعة أو تصدير Excel.`,`PDF export is not available right now. Try Print or Export to Excel.`);rn(p(`جارٍ تجهيز ملف PDF…`,`Preparing the PDF…`));try{let t=await window.html2canvas(e,{scale:2,backgroundColor:`#ffffff`}),n=new window.jspdf.jsPDF({orientation:`l`,unit:`pt`,format:`a4`}),r=n.internal.pageSize.getWidth()-40,i=n.internal.pageSize.getHeight()-40,a=r/t.width,o=Math.floor(i/a);for(let e=0;e<t.height;e+=o){let i=document.createElement(`canvas`);i.width=t.width,i.height=Math.min(o,t.height-e);let s=i.getContext(`2d`);s.fillStyle=`#fff`,s.fillRect(0,0,i.width,i.height),s.drawImage(t,0,-e),e&&n.addPage(),n.addImage(i.toDataURL(`image/jpeg`,.9),`JPEG`,20,20,r,i.height*a)}await it(`daam-report.pdf`,n.output(`blob`))}catch{K(`تعذّر إنشاء ملف PDF.`,`The PDF could not be created.`)}};function Nr(){let e=z(`q_year`,`all`),t=e=>z(`q_`+e),n=t(`type`),r=String(t(`text`)||``).trim().toLowerCase(),i=t(`status`),a=n=>(e===`all`||n.year===e)&&(!t(`sem`)||+n.sem==+t(`sem`))&&(!t(`subject`)||n.subject===t(`subject`))&&(!t(`teacher`)||n.teacher===t(`teacher`))&&(!t(`grade`)||+n.grade==+t(`grade`))&&(!t(`section`)||+n.section==+t(`section`));return{ex:n===`formative`?[]:[...D.exams.values()].filter(e=>a(e)&&(!i||(i===`revision`?[`revision`,`resub`].includes(I(e)):I(e)===i))&&(!t(`student`)||M().some(n=>n.id===t(`student`)&&+n.grade==+e.grade&&+n.section==+e.section&&kt(n.id,e.year,e.sem).includes(e.subject)))&&(!r||(e.teacher+` `+e.versions.map(e=>e.file.name).join(` `)).toLowerCase().includes(r))),sc:n===`final`||i||t(`student`)?[]:[...D.schedules.values()].filter(e=>a(e)&&(!r||e.teacher.toLowerCase().includes(r)))}}R.s.archive=()=>{let e=z(`q_year`,`all`),t=e=>z(`q_`+e),{ex:n,sc:r}=Nr(),i=[...n.map(e=>[e.at,[m(e.year),m(S(e.sem)),m(C(`final`)),m(b(e.subject)),m(Ie(e)),m(e.teacher),h(e.at),e.deleted?`<span class="bd c-gray">${p(`محذوف`,`Deleted`)}</span>`:T(_e,I(e)),`${e.versions.length} ${p(`نسخة`,`version(s)`)}`,`<div class="row">${U(`examHist`,p(`النسخ والسجل`,`Versions and history`),{cls:`s`,ic:`clock`,d:{id:e.id}})}${U(`archDel`,p(`حذف نهائي`,`Delete permanently`),{cls:`s d`,ic:`trash`,d:{kind:`exam`,id:e.id}})}</div>`]]),...r.map(e=>[e.at,[m(e.year),m(S(e.sem)),m(C(e.type)),m(b(e.subject)),m(x(e.grade,e.section)),m(e.teacher),h(e.date),T(ve,Pt(e)),`—`,U(`archDel`,p(`حذف نهائي`,`Delete permanently`),{cls:`s d`,ic:`trash`,d:{kind:`sched`,id:e.id}})]])].sort((e,t)=>e[0]<t[0]?1:-1).map(e=>e[1]),a=n.length+r.length?`<div class="card col" style="border-color:var(--red)"><h2>${p(`حذف نتائج الأرشيف المعروضة`,`Delete the archive results shown`)}</h2><p class="sm mut">${p(`يحذف نهائيًا كل ما يطابق التصفية الحالية: ${n.length} اختبار و${r.length} جدولة، مع كل النسخ والملفات وسجل المراجعة. لا تُرسل إشعارات للمعلمين. لا يمكن التراجع.`,`Permanently deletes everything matching the current filters: ${n.length} exam(s) and ${r.length} schedule(s), with every version, file and review history. Teachers are not notified. This cannot be undone.`)}</p><div class="fg">${ur(`apw`)}<div class="f"><span>&nbsp;</span>${U(`archBulk`,p(`حذف النتائج المعروضة`,`Delete the results shown`),{cls:`d`,ic:`trash`})}</div></div></div>`:``;return`${W(`الأرشيف الإلكتروني`,`Electronic Archive`,p(`كل الاختبارات والجدولات والنسخ السابقة لجميع الأعوام. لا يُحذف شيء عند بدء عام جديد.`,`Every exam, schedule and earlier version across all years. Nothing is removed when a new year starts.`))}
  <div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${B(p(`العام الدراسي`,`Academic year`),`<select data-f="q_year" data-re="1">${Ut(`all`,p(`كل الأعوام`,`All years`),e)}${y.map(t=>Ut(t,t,e)).join(``)}</select>`)}${B(p(`نوع الاختبار`,`Exam type`),Wt(`q_type`,[[`final`,p(`اختبارات نهاية الفصل`,`End-of-semester exams`)],[`formative`,p(`الاختبارات التكوينية (جدولة)`,`Formative assessments (schedules)`)]],{ph:p(`كل الأنواع`,`All types`),re:1}))}${B(p(`بحث باسم المعلم أو الملف`,`Search teacher or file name`),`<input type="search" data-f="q_text" data-re="1" value="${m(t(`text`))}">`)}</div></div>
  ${Yn([`sem`,`subject`,`teacher`,`student`,`grade`,`section`,`status`])}
  ${t(`student`)?`<div class="row">${U(`reqLog`,p(`سجل متطلبات هذا الطالب في كل الفصول`,`This student’s requirement log across semesters`),{ic:`clock`,d:{sid:t(`student`)}})}</div>`:``}
  ${H([p(`العام`,`Year`),p(`الفصل`,`Semester`),p(`النوع`,`Type`),p(`المادة`,`Subject`),p(`الصف والشعبة`,`Class`),p(`المعلم`,`Teacher`),p(`التاريخ`,`Date`),p(`الحالة`,`Status`),p(`النسخ`,`Versions`),``],i,p(`لا توجد نتائج مطابقة.`,`No matching results.`))}
  ${a}`},L.archDel=e=>{let t=e.kind===`exam`?D.exams.get(e.id):D.schedules.get(e.id);if(!t)return;let n=e.kind===`exam`?p(`اختبار ${b(t.subject)} — ${S(t.sem)} — ${Ie(t)} (${t.teacher}) — ${t.year}`,`the ${b(t.subject)} exam — ${S(t.sem)} — ${Ie(t)} (${t.teacher}) — ${t.year}`):p(`جدولة ${C(t.type)} في ${b(t.subject)} — ${Ie(t)} (${t.teacher}) بتاريخ ${h(t.date)}`,`the ${C(t.type)} schedule in ${b(t.subject)} — ${Ie(t)} (${t.teacher}) on ${h(t.date)}`);Z(p(`حذف ${n} نهائيًا؟ `,`Permanently delete ${n}? `)+(e.kind===`exam`?p(`ستُحذف كل النسخ والملفات وسجل المراجعة. لا يمكن التراجع.`,`Every version, file and the review history will be removed. This cannot be undone.`):p(`ستُحذف الجدولة وحالتها. لا يمكن التراجع.`,`The schedule and its status will be removed. This cannot be undone.`)),async()=>{await F(`archDel`,{kind:e.kind,id:e.id}),G(`حُذف نهائيًا من الأرشيف.`,`Permanently deleted from the archive.`)},p(`حذف نهائي`,`Delete permanently`))},L.archBulk=()=>{let{ex:e,sc:t}=Nr(),n=String(z(`apw`));if(!n)return K(`اكتب رمز الحماية لتأكيد الحذف.`,`Type the security code to confirm.`);Z(p(`سيُحذف نهائيًا ${e.length} اختبار و${t.length} جدولة مطابقة للتصفية الحالية، مع كل النسخ والملفات وسجل المراجعة. لن تُرسل إشعارات. لا يمكن التراجع.`,`${e.length} exam(s) and ${t.length} schedule(s) matching the current filters will be permanently deleted, with every version, file and review history. No notifications are sent. This cannot be undone.`),async()=>{let r=await F(`archBulk`,{examIds:e.map(e=>e.id),schedIds:t.map(e=>e.id),password:n});k.f.apw=``,G(`حُذف ${r.exams} اختبار و${r.schedules} جدولة.`,`Deleted ${r.exams} exam(s) and ${r.schedules} schedule(s).`)},p(`حذف نهائي`,`Delete permanently`))},R.s.acts=()=>{let e=A(),t=j(),n=k.tab||`def`,r=[...D.acts.values()].filter(n=>n.year===e&&+n.sem===t).sort((e,t)=>e.at<t.at?-1:1),i=[...D.psub.values()].filter(e=>r.some(t=>t.id===e.actId)).sort((e,t)=>e.at<t.at?1:-1),a;if(n===`def`){let e=k.atg||`all`;a=`<div class="card col"><h2>${k.edit?p(`تعديل النشاط`,`Edit activity`):p(`نشاط جديد`,`New activity`)} — ${m(S(t))}</h2><p class="sm mut">${p(`المطلوب نشاطان إلى ثلاثة في كل فصل. المحدد حاليًا: ${r.filter(e=>e.active!==!1).length}`,`Two to three activities are expected each semester. Currently set: ${r.filter(e=>e.active!==!1).length}`)}</p>
    <div class="fg">${B(p(`عنوان النشاط`,`Activity title`),Gt(`at`),`w`)}${B(p(`وصف مختصر يوضح المطلوب من ولي الأمر`,`Short description of what the parent should do`),Kt(`ad`),`w`)}${B(p(`تاريخ بدء النشاط`,`Start date`),Gt(`as`,`date`))}${B(p(`آخر موعد للتنفيذ`,`Due date`),Gt(`ae`,`date`))}</div>
    <div class="f"><span>${p(`الطلاب المستهدفون`,`Target students`)}</span><div class="row"><label class="chk ${e===`all`?`on`:``}"><input type="checkbox" data-tg="all"${e===`all`?` checked`:``}>${p(`جميع الطلاب`,`All students`)}</label>${e===`all`?``:M().map(t=>`<label class="chk ${e.includes(t.id)?`on`:``}"><input type="checkbox" data-tg="${t.id}"${e.includes(t.id)?` checked`:``}>${m(t.name)}</label>`).join(``)}</div></div>
    <div class="row">${U(`actSave`,k.edit?p(`حفظ التعديل`,`Save changes`):p(`إضافة النشاط وإشعار أولياء الأمور`,`Add activity and notify parents`),{cls:`p`})}${k.edit?U(`actCancel`,p(`إلغاء`,`Cancel`)):``}</div></div>
    ${H([p(`النشاط`,`Activity`),p(`البدء`,`Start`),p(`آخر موعد`,`Due`),p(`المستهدفون`,`Targets`),p(`الحالة`,`Status`),``],r.map(e=>[`<span class="b">${m(e.title)}</span><div class="sm mut">${m(e.desc)}</div>`,h(e.start),h(e.due),e.targets===`all`?p(`جميع الطلاب`,`All students`):(e.targets||[]).map(e=>m(N(e))).join(`، `),e.active===!1?`<span class="bd c-gray">${p(`موقوف`,`Stopped`)}</span>`:`<span class="bd c-green">${p(`فعّال`,`Active`)}</span>`,`<div class="row">${U(`actEdit`,p(`تعديل`,`Edit`),{cls:`s`,d:{id:e.id}})}${U(`actToggle`,e.active===!1?p(`تفعيل`,`Activate`):p(`إيقاف`,`Stop`),{cls:`s`,d:{id:e.id}})}${U(`actDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),p(`لم تُحدد أنشطة لهذا الفصل بعد.`,`No activities set for this semester yet.`))}`}else if(n===`subs`)a=i.length?`<div class="sgrid">${i.map(e=>{let t=D.acts.get(e.actId),n=Lt(t,e.studentId),r=D.arev.get(e.id)||{};return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${m(t.title)}</h3>${T(Rt,n)}</div><p class="sm">${m(N(e.studentId))} — <span class="mut">${m(e.parent||``)} — ${g(e.at)}</span></p><div class="thumbs">${e.photos.map(e=>`<figure><img alt="" loading="lazy" ${e.kind===`asset`?`src="/_blob/${m(e.ref)}"`:`data-lazy="${mn(e)}"`} data-act="viewfile" data-k="${mn(e)}" style="cursor:pointer"></figure>`).join(``)}</div>${r.note&&n===`more`?`<p class="sm note">${m(r.note)}</p>`:``}<div class="row">${n===`approved`?``:U(`actRev`,p(`اعتماد المشاركة`,`Approve submission`),{cls:`s p`,ic:`check`,d:{id:e.id,st:`approved`}})}${U(`actMore`,p(`طلب استكمال`,`Ask to complete`),{cls:`s`,d:{id:e.id}})}${U(`subDel`,p(`حذف المشاركة`,`Delete submission`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div></div>`}).join(``)}</div>`:`<div class="empty">${p(`لم تصل مشاركات من أولياء الأمور في هذا الفصل بعد.`,`No parent submissions this semester yet.`)}</div>`;else{let n=r.filter(e=>e.active!==!1),o=M(),s=o.map(n=>{let r=zt(n.id,e,t);return[n.name,x(n.grade,n.section),r.total,r.sent,r.ok,r.pct+`%`]}),c=o.filter(n=>zt(n.id,e,t).sent>0).length,l=i.filter(e=>Lt(D.acts.get(e.actId),e.studentId)===`approved`).length,u=0,ee=0;o.forEach(n=>{let r=zt(n.id,e,t);u+=r.total,ee+=r.sent}),k.rep={title:p(`متابعة أنشطة أولياء الأمور — `,`Parent activities follow-up — `)+S(t)+` `+e,sum:[[p(`أنشطة محددة`,`Activities set`),n.length],[p(`أولياء أمور أرسلوا`,`Parents who sent`),c],[p(`مشاركات معتمدة`,`Approved submissions`),l],[p(`مشاركات لم تُرسل`,`Not sent yet`),u-ee]],head:[p(`الطالب`,`Student`),p(`الصف والشعبة`,`Class`),p(`الأنشطة`,`Activities`),p(`أُرسلت`,`Sent`),p(`معتمدة`,`Approved`),p(`نسبة الإنجاز`,`Completion`)],rows:s},a=`${en(k.rep.sum.map(([e,t],n)=>[t,e,[`pri`,`blue`,`green`,`red`][n],{act:`noop`}]))}<div class="row">${U(`repXlsx`,p(`تصدير Excel`,`Export to Excel`),{ic:`dl`})}${U(`actPdf`,k.pdfBusy?p(`جارٍ إنشاء الملف…`,`Creating the file…`):p(`تصدير PDF للتوثيق (بالصور)`,`Export PDF with photos`),{cls:`p`,ic:`print`,dis:k.pdfBusy})}<span class="xs mut">${p(`يشمل الفصول الثلاثة للعام ${e}`,`Covers all three semesters of ${e}`)}</span></div>${H([...k.rep.head,``],o.map((n,r)=>{let i=zt(n.id,e,t);return[...s[r].map(m),`<div class="row">${i.total&&i.ok===i.total?U(`cert`,p(`شهادة الشكر`,`Certificate`),{cls:`s p`,ic:`award`,d:{sid:n.id,sem:t}}):``}${i.total&&i.sent<i.total?U(`remind`,p(`تذكير ولي الأمر`,`Remind parent`),{cls:`s`,ic:`bell`,d:{sid:n.id}}):``}</div>`]}))}`}return`${W(`أنشطة أولياء الأمور`,`Parent Activities`)}${Jt()}${$t()}<div class="row">${[[`def`,p(`تحديد الأنشطة`,`Set activities`)],[`subs`,p(`مراجعة المشاركات`,`Review submissions`)+(i.filter(e=>Lt(D.acts.get(e.actId),e.studentId)===`sent`).length?` (${i.filter(e=>Lt(D.acts.get(e.actId),e.studentId)===`sent`).length})`:``)],[`follow`,p(`لوحة المتابعة`,`Follow-up`)]].map(([e,t])=>`<button class="chk ${n===e?`on`:``}" data-act="setv" data-k="tab" data-val="${e}">${m(t)}</button>`).join(``)}</div>${a}`},L.noop=()=>{},L.actPdf=async()=>{k.pdfBusy=!0,Q(),rn(p(`جارٍ تجهيز ملف PDF بالصور… قد يستغرق ذلك دقيقة.`,`Preparing the PDF with photos… this can take a minute.`),``,null,9e3);try{if(e.pdfInPage)await it(`parent-activities-${A()}.pdf`,await e.pdfInPage({get:(e,t)=>D[e].get(String(t)),all:e=>[...D[e].values()],getBlob:rt,name:O.name},A(),f));else{let e=await Ve(`actPdf`,{year:A(),lang:f});await it(e.file.name,await rt(e.file))}G(`تم إنشاء ملف PDF.`,`The PDF was created.`)}catch(e){P(e)}k.pdfBusy=!1,Q()},L.actDel=e=>{let t=D.acts.get(e.id);Z(p(`حذف نشاط «${t.title}» نهائيًا مع جميع مشاركات أولياء الأمور وصورهم فيه؟`,`Permanently delete “${t.title}” with all parent submissions and photos for it?`),async()=>{await F(`actDel`,{id:e.id}),k.edit===e.id&&(k.edit=null,k.f={}),G(`حُذف النشاط.`,`Activity deleted.`)},p(`حذف`,`Delete`))},L.subDel=e=>{let t=D.psub.get(e.id);Z(p(`حذف مشاركة ولي أمر الطالب ${N(t.studentId)} وصورها نهائيًا؟`,`Permanently delete the submission and photos from the parent of ${N(t.studentId)}?`),async()=>{await F(`subDel`,{id:e.id}),G(`حُذفت المشاركة.`,`Submission deleted.`)},p(`حذف`,`Delete`))},L.actEdit=e=>{let t=D.acts.get(e.id);k.edit=e.id,k.tab=`def`,k.f={at:t.title,ad:t.desc,as:t.start,ae:t.due},k.atg=t.targets===`all`?`all`:[...t.targets],Q(),window.scrollTo(0,0)},L.actCancel=()=>{k.edit=null,k.f={},k.atg=`all`,Q()},L.actToggle=e=>F(`actToggle`,{id:e.id}).then(Q).catch(P),L.actSave=async()=>{let e=k.f,t=String(e.at||``).trim(),n=k.atg||`all`;if(t.length<3||!e.ae)return K(`اكتب عنوان النشاط وحدد آخر موعد للتنفيذ.`,`Type the activity title and set the due date.`);if(n!==`all`&&!n.length)return K(`اختر طالبًا واحدًا على الأقل.`,`Choose at least one student.`);try{await F(`actSave`,{...k.edit?{id:k.edit}:{},title:t,desc:String(e.ad||``).trim(),start:e.as||``,due:e.ae,targets:n,year:A(),sem:j()}),k.edit=null,k.f={},k.atg=`all`,G(`تم حفظ النشاط.`,`Activity saved.`),Q()}catch(e){P(e)}};async function Pr(e,t,n){await F(`actReview`,{id:e,st:t,note:n||``}),Q()}L.actRev=e=>Pr(e.id,e.st).then(()=>G(`تم اعتماد المشاركة.`,`Submission approved.`)).catch(P),L.actMore=e=>{k.amid=e.id,k.f.amnote=``,q(()=>`${X(p(`طلب استكمال النشاط`,`Ask to complete the activity`))}${B(p(`وضّح الملاحظات لولي الأمر`,`Explain what is needed`),Kt(`amnote`))}<div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`actMoreSend`,p(`إرسال`,`Send`),{cls:`p`})}</div>`)},L.actMoreSend=()=>{let e=String(k.f.amnote||``).trim();if(e.length<3)return K(`اكتب الملاحظات.`,`Write the comments.`);Pr(k.amid,`more`,e).then(J).catch(P)},L.remind=e=>F(`remind`,{sid:e.sid}).then(()=>G(`أُرسل التذكير لولي الأمر.`,`Reminder sent to the parent.`)).catch(P);let Fr=e=>[...D.pans.values()].filter(t=>t.surveyId===e.id&&Fe(t.studentId));R.s.surveys=()=>{let e=A(),t=j(),n=Bt(e,t),r=e+`_`+t;(k.svKey!==r||n&&!k.sv||!n&&k.sv)&&(k.svKey=r,k.sv=n?JSON.parse(JSON.stringify(n)):null);let i=`${W(`استبيان رضا ولي الأمر عن الخدمات المقدمة`,`Parent Satisfaction Survey`)}${Jt()}${$t()}`;if(!n)return`${i}<div class="empty">${p(`لم يُعد استبيان لهذا الفصل بعد.`,`No survey has been prepared for this semester yet.`)}<div style="margin-top:10px">${U(`svNew`,p(`إعداد استبيان هذا الفصل`,`Prepare this semester’s survey`),{cls:`p`,ic:`plus`})}</div></div>`;let a=k.sv,o=Fr(n),s=M().filter(e=>e.active!==!1&&Vt(n,e.id)),c=s.filter(n=>Ht(n.id,e,t)===`done`),l=[];o.forEach(e=>e.answers.forEach(e=>l.push(e.v)));let u=l.length?l.reduce((e,t)=>e+t,0)/l.length:0,ee={};o.forEach(e=>e.answers.forEach(e=>{let t=e.q.ar;(ee[t]=ee[t]||{q:e.q,c:[0,0,0,0,0]}).c[5-e.v]++}));let te=[`green`,`blue`,`gray`,`orange`,`red`];return k.rep={title:p(`نتائج استبيان رضا أولياء الأمور — `,`Parent satisfaction survey results — `)+S(t)+` `+e,sum:[[p(`أولياء أمور مستهدفون`,`Parents targeted`),s.length],[p(`استبيانات مكتملة`,`Completed`),c.length],[p(`لم تُستكمل`,`Not completed`),s.length-c.length],[p(`نسبة المشاركة`,`Participation`),(s.length?Math.round(c.length/s.length*100):0)+`%`],[p(`متوسط الرضا من 5`,`Average satisfaction out of 5`),u.toFixed(2)]],head:[p(`الطالب`,`Student`),p(`الصف والشعبة`,`Class`),p(`ولي الأمر`,`Parent`),p(`التاريخ`,`Date`),...n.questions.map(e=>p(e.ar,e.en||e.ar)),p(`الملاحظات والمقترحات`,`Comments and suggestions`)],rows:o.map(e=>{let t=Fe(e.studentId);return[t.name,x(t.grade,t.section),e.parent||``,h(e.at),...n.questions.map(t=>{let n=e.answers.find(e=>e.q.ar===t.ar);return n?p(xe[5-n.v][0],xe[5-n.v][1]):``}),e.comment||``]})},`${i}
  <div class="card col"><h2>${p(`إعداد الاستبيان`,`Survey setup`)}</h2><div class="row"><label class="chk ${a.open?`on`:``}"><input type="checkbox" data-svo="1"${a.open?` checked`:``}>${p(`متاح لأولياء الأمور`,`Open to parents`)}</label><label class="row sm">${p(`تاريخ الإتاحة`,`Opens on`)}<input type="date" data-svd="1" value="${m(a.openDate||``)}" style="width:auto"></label></div>
  ${(()=>{let e=a.targets||`all`;return`<div class="f"><span>${p(`أولياء الأمور المستهدفون (حسب الطالب)`,`Parents who get the survey (by student)`)}</span><div class="row"><label class="chk ${e===`all`?`on`:``}"><input type="checkbox" data-svtg="all"${e===`all`?` checked`:``}>${p(`جميع أولياء الأمور`,`All parents`)}</label>${e===`all`?``:M().filter(e=>e.active!==!1).map(t=>`<label class="chk ${e.includes(t.id)?`on`:``}"><input type="checkbox" data-svtg="${t.id}"${e.includes(t.id)?` checked`:``}>${m(t.name)}</label>`).join(``)}</div></div>`})()}
  <div class="col" style="gap:8px">${a.questions.map((e,t)=>`<div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span class="b" style="padding-top:9px">${t+1}</span><div class="grow col" style="gap:5px"><input type="text" data-sq="${t}" data-l="ar" value="${m(e.ar)}" placeholder="${p(`نص السؤال بالعربية`,`Question in Arabic`)}"><input type="text" class="ltr" data-sq="${t}" data-l="en" value="${m(e.en||``)}" placeholder="${p(`نص السؤال بالإنجليزية (اختياري)`,`Question in English (optional)`)}"></div>${U(`svQdel`,``,{cls:`s d`,ic:`trash`,d:{i:t}})}</div>`).join(``)}</div>
  <div class="row">${U(`svQadd`,p(`إضافة سؤال`,`Add question`),{ic:`plus`})}${U(`svSave`,p(`حفظ الاستبيان`,`Save survey`),{cls:`p`})}</div><p class="xs mut">${p(`تعديل الأسئلة لا يغيّر الإجابات المحفوظة سابقًا؛ كل إجابة تُحفظ مع نص سؤالها.`,`Editing questions does not change answers already saved; each answer is stored with its question text.`)}</p></div>
  <h2>${p(`متابعة الاستبيان`,`Survey follow-up`)}</h2>${en(k.rep.sum.map(([e,t],n)=>[t,e,[`pri`,`green`,`red`,`blue`,`gold`][n],{act:`noop`}]))}
  <div class="row">${U(`repXlsx`,p(`تصدير النتائج إلى Excel`,`Export results to Excel`),{ic:`dl`})}</div>
  <div class="card col"><h2>${p(`تحليل نتائج كل سؤال`,`Results per question`)}</h2>${Object.values(ee).length?Object.values(ee).map(e=>{let t=e.c.reduce((e,t)=>e+t,0),n=e.c.reduce((e,t,n)=>e+t*(5-n),0)/t;return`<div><div class="row sp sm"><span class="b">${m(p(e.q.ar,e.q.en||e.q.ar))}</span><span>${n.toFixed(2)} / 5</span></div><div class="dist">${e.c.map((e,n)=>`<i class="c-${te[n]}" style="width:${e/t*100}%;background:var(--${te[n]})" title="${m(p(xe[n][0],xe[n][1]))}: ${e}"></i>`).join(``)}</div><div class="xs mut">${e.c.map((e,t)=>`${m(p(xe[t][0],xe[t][1]))}: ${e}`).join(` | `)}</div></div>`}).join(``):`<p class="mut">${p(`لا توجد إجابات بعد.`,`No answers yet.`)}</p>`}</div>
  <div class="card col"><h2>${p(`ملاحظات ومقترحات أولياء الأمور`,`Parent comments and suggestions`)}</h2>${o.filter(e=>e.comment).map(e=>`<p class="sm"><span class="b">${m(N(e.studentId))}:</span> ${m(e.comment)}</p>`).join(``)||`<p class="mut">${p(`لا توجد ملاحظات مكتوبة.`,`No written comments.`)}</p>`}</div>
  ${H([p(`الطالب`,`Student`),p(`الصف والشعبة`,`Class`),p(`حالة الاستبيان`,`Survey status`),``],s.map(n=>{let r=Ht(n.id,e,t);return[m(n.name),m(x(n.grade,n.section)),r===`done`?`<span class="bd c-green">${p(`تم الاستكمال`,`Completed`)}</span>`:`<span class="bd c-gray">${p(`لم يُستكمل`,`Not completed`)}</span>`,r===`done`?U(`svReopen`,p(`إعادة فتح الاستبيان له`,`Reopen for this parent`),{cls:`s`,d:{sid:n.id}}):U(`remind`,p(`تذكير ولي الأمر`,`Remind parent`),{cls:`s`,ic:`bell`,d:{sid:n.id}})]}))}`},L.svNew=async()=>{try{await F(`svNew`,{year:A(),sem:j(),questions:Se.map(([e,t])=>({ar:e,en:t}))}),k.sv=null,Q()}catch(e){P(e)}},L.svQadd=()=>{k.sv.questions.push({ar:``,en:``}),Q()},L.svQdel=e=>{k.sv.questions.splice(+e.i,1),Q()},L.svSave=async()=>{let e=k.sv,t=e.questions.map(e=>({ar:String(e.ar||``).trim(),en:String(e.en||``).trim()})).filter(e=>e.ar);if(!t.length)return K(`أضف سؤالًا واحدًا على الأقل.`,`Add at least one question.`);let n=e.targets||`all`;if(n!==`all`&&!n.length)return K(`اختر ولي أمر طالب واحد على الأقل.`,`Choose at least one student’s parent.`);try{await F(`svSave`,{id:e.id,open:!!e.open,openDate:e.openDate||``,questions:t,targets:n}),k.sv=null,G(`تم حفظ الاستبيان.`,`Survey saved.`),Q()}catch(e){P(e)}},L.svReopen=e=>{F(`svReopen`,{surveyId:Bt(A(),j()).id,sid:e.sid}).then(()=>{G(`أُعيد فتح الاستبيان لولي الأمر.`,`Survey reopened for this parent.`),Q()}).catch(P)},$.t.push([`partner`,`users`,`شراكة`,`Partnership`]),$.t.sort((e,t)=>Tr.indexOf(e[0])-Tr.indexOf(t[0])),$.s.splice($.s.findIndex(e=>e[0]===`support`)+1,0,[`partner`,`users`,`الشراكات`,`Partnerships`]),$.p.splice($.p.findIndex(e=>e[0]===`memos`)+1,0,[`partner`,`users`,`مشاركات ابني`,`My Child’s Participation`]);let Ir=e=>`<div class="thumbs">${(e.photos||[]).map(e=>`<figure><img alt="" loading="lazy" data-lazy="${mn(e)}" data-act="viewfile" data-k="${mn(e)}" style="cursor:pointer"></figure>`).join(``)}</div>`,Lr=(e,t)=>`<div class="card col" style="gap:8px"><div class="row sp"><h3>${m(gt(e.type,e.title))}</h3>${T(mt,e.status)}</div>
  <p class="sm">${T(pt,e.type)} <span class="b">${m(N(e.studentId))}</span> — ${h(e.date)}${O.role===`t`?``:` — `+m(e.teacher)}</p>
  ${e.details?`<p class="sm">${m(e.details)}</p>`:``}${e.decisionNote?`<p class="sm note">${p(`ملاحظة التربية الخاصة: `,`Special education note: `)}${m(e.decisionNote)}</p>`:``}
  ${e.status===`done`?`${Ir(e)}${e.doneNote?`<p class="sm">${m(e.doneNote)}</p>`:``}`:``}${t?`<div class="row">${t}</div>`:``}</div>`;R.t.partner=()=>{let e=[...D.partners.values()].sort((e,t)=>e.date<t.date?1:-1),t=k.f,n=M().filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(e=>[e.id,e.name+` — `+x(e.grade,e.section)]);return`${W(`شراكة`,`Partnership`,p(`اطلب مشاركة طالب من طلاب التربية الخاصة في نشاط مدرسي. يعتمدها معلم التربية الخاصة، وبعد التنفيذ ترفع 3 صور فيصل الخبر لولي الأمر.`,`Ask for a special education student to take part in a school activity. The special education teacher approves it; after it is done you upload 3 photos and the parent is told.`))}
  <div class="card col"><h2>${p(`طلب شراكة جديد`,`New partnership request`)}</h2><p class="sm mut">${p(`اختر نوع الشراكة:`,`Choose the partnership type:`)}</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${Object.keys(pt).map(e=>{let n=pt[e][2],r=t.ptype===e;return`<button data-act="ptPick" data-val="${e}" aria-pressed="${r}" style="cursor:pointer;font:inherit;border-radius:14px;padding:16px 10px;min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:var(--${n}-b);color:var(--${n});border:${r?`3px solid var(--`+n+`)`:`3px solid transparent`};${r?`box-shadow:0 0 0 3px var(--card) inset`:``}"><span style="transform:scale(1.5)">${E(ht[e])}</span><span style="font-weight:700;text-align:center;line-height:1.3">${m(w(pt,e))}</span>${r?`<span class="xs">✓ ${p(`تم الاختيار`,`Selected`)}</span>`:``}</button>`}).join(``)}</div>
  ${t.ptype?`<div class="fg" style="margin-top:12px">
  ${B(p(`ابحث عن الطالب`,`Search for the student`),`<input type="search" data-f="pq" data-re="1" value="${m(z(`pq`))}" placeholder="${p(`اكتب جزءًا من الاسم`,`Type part of the name`)}">`)}${B(p(`الطالب`,`Student`),Wt(`psid`,n.filter(([,e])=>!z(`pq`)||e.includes(String(z(`pq`)).trim()))))}
  ${B(t.ptype===`other`?p(`عنوان الشراكة`,`Partnership title`):p(`عنوان مختصر (اختياري)`,`Short title (optional)`),Gt(`ptitle`))}${B(p(`التاريخ المقترح`,`Planned date`),Gt(`pdate`,`date`))}
  ${B(p(`تفاصيل (اختياري)`,`Details (optional)`),Kt(`pdet`),`w`)}</div>
  <div class="row">${U(`partNew`,p(`إرسال الطلب لمعلم التربية الخاصة`,`Send to the special education teacher`),{cls:`p`,ic:`check`})}</div>`:``}</div>
  <h2>${p(`طلباتي`,`My requests`)}</h2>
  ${e.length?`<div class="sgrid">${e.map(e=>Lr(e,[e.status===`approved`?U(`partDoneOpen`,p(`رفع صور التنفيذ (3 صور)`,`Upload photos (3)`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``,e.status===`done`?``:U(`partCancel`,p(`سحب الطلب`,`Withdraw`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))).join(``)}</div>`:`<div class="empty">${p(`لم ترسل أي طلب شراكة بعد.`,`You have not sent any partnership request yet.`)}</div>`}`},L.ptPick=e=>{k.f.ptype=e.val,Q()},L.partNew=async()=>{let e=k.f,t=String(e.ptitle||``).trim();if(!e.psid||!e.ptype||!e.pdate)return K(`اختر الطالب ونوع الشراكة والتاريخ.`,`Choose the student, the partnership type and the date.`);if(e.ptype===`other`&&t.length<3)return K(`اكتب عنوان الشراكة.`,`Type the partnership title.`);try{await F(`partNew`,{sid:+e.psid,type:e.ptype,title:t,date:e.pdate,details:String(e.pdet||``).trim()}),k.f={},G(`أُرسل الطلب إلى معلم التربية الخاصة. الحالة: بانتظار الموافقة.`,`Request sent to the special education teacher. Status: awaiting approval.`),Q()}catch(e){P(e)}},L.partCancel=e=>Z(p(`سحب طلب الشراكة؟`,`Withdraw this partnership request?`),async()=>{await F(`partCancel`,{id:e.id}),G(`سُحب الطلب.`,`Request withdrawn.`)},p(`سحب`,`Withdraw`)),L.partDoneOpen=e=>{k.ptid=e.id,k.pph=[null,null,null],k.f.pnote=``,q(()=>{let e=D.partners.get(k.ptid),t=k.pph.filter(Boolean).length;return`${X(p(`رفع صور التنفيذ — `,`Upload photos — `)+gt(e.type,e.title)+` — `+N(e.studentId))}
  <div class="row sp sm"><span>${p(`مطلوب 3 صور لما نفّذته مع الطالب`,`3 photos of what you did with the student are required`)}</span><span class="b">${t} / 3</span></div>
  <div class="slots">${k.pph.map((e,t)=>e?`<figure class="slot on"><img alt="" src="${e.url}"><button data-act="pphDel" data-i="${t}" aria-label="${p(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${p(`صورة `,`Photo `)}${t+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-pph="${t}" hidden><b>+</b><span>${p(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${p(`صورة `,`Photo `)}${t+1}</figcaption></label>`).join(``)}</div>
  ${B(p(`ملاحظة عن مشاركة الطالب (اختياري) — تصل لولي الأمر`,`Note about the student’s participation (optional) — the parent sees it`),Kt(`pnote`))}
  <div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`partDoneSend`,k.sending?p(`جارٍ الإرسال…`,`Sending…`):p(`إرسال وإبلاغ ولي الأمر`,`Send and tell the parent`),{cls:`p`,ic:`up`,dis:t<3||k.sending})}</div>`})},L.pphDel=e=>{k.pph[+e.i]=null,Y()},L.partDoneSend=async()=>{if(k.pph.some(e=>!e))return P({code:`photos_required3`});k.sending=!0,Y();try{let e=[];for(let t of k.pph)e.push(await nt(t.file,[`jpg`,`jpeg`,`png`,`webp`],`partner`));await F(`partDone`,{id:k.ptid,fileIds:e,note:String(k.f.pnote||``).trim()}),k.sending=!1,J(),G(`تم رفع الصور، وأُبلغ معلم التربية الخاصة وولي الأمر.`,`Photos uploaded; the special education teacher and the parent were told.`),Q()}catch(e){k.sending=!1,Y(),P(e)}},R.s.partner=()=>{let e=k.st||`new`,t=[...D.partners.values()],n=t.filter(t=>e===`all`||t.status===e).sort((t,n)=>t.date<n.date?e===`new`?-1:1:e===`new`?1:-1),r=[[`new`,w(mt,`new`)],[`approved`,w(mt,`approved`)],[`done`,w(mt,`done`)],[`declined`,w(mt,`declined`)],[`all`,p(`الكل`,`All`)]];return`${W(`الشراكات`,`Partnerships`,p(`طلبات معلمي التعليم العام لمشاركة طلاب التربية الخاصة في الأنشطة المدرسية. اعتمد الطلب أو اعتذر عنه مع ذكر السبب.`,`Requests from general education teachers to include special education students in school activities. Approve or decline with a reason.`))}
  <div class="row">${r.map(([n,r])=>`<button class="chk ${e===n?`on`:``}" data-act="setv" data-k="st" data-val="${n}">${m(r)} (${n===`all`?t.length:t.filter(e=>e.status===n).length})</button>`).join(``)}</div>
  ${n.length?`<div class="sgrid">${n.map(e=>Lr(e,[e.status===`new`||e.status===`declined`?U(`partApprove`,p(`اعتماد`,`Approve`),{cls:`s p`,ic:`check`,d:{id:e.id}}):``,e.status===`new`||e.status===`approved`?U(`partDecline`,p(`اعتذار`,`Decline`),{cls:`s`,d:{id:e.id}}):``,U(`partDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))).join(``)}</div>`:`<div class="empty">${p(`لا توجد شراكات في هذه القائمة.`,`No partnerships in this list.`)}</div>`}`},L.partApprove=e=>F(`partSet`,{id:e.id,st:`approved`,note:``}).then(()=>{G(`اعتُمدت الشراكة وأُبلغ المعلم.`,`Partnership approved; the teacher was told.`),Q()}).catch(P),L.partDecline=e=>{k.ptid=e.id,k.f.pdn=``,q(()=>`${X(p(`الاعتذار عن الشراكة`,`Decline the partnership`))}${B(p(`سبب الاعتذار (يصل للمعلم)`,`Reason (sent to the teacher)`),Kt(`pdn`))}<div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`partDeclineSend`,p(`إرسال`,`Send`),{cls:`p`})}</div>`)},L.partDeclineSend=()=>{let e=String(k.f.pdn||``).trim();if(e.length<3)return K(`اكتب سبب الاعتذار.`,`Write the reason.`);F(`partSet`,{id:k.ptid,st:`declined`,note:e}).then(()=>{J(),G(`أُرسل الاعتذار للمعلم.`,`The teacher was told.`),Q()}).catch(P)},L.partDel=e=>Z(p(`حذف هذه الشراكة وصورها نهائيًا؟`,`Delete this partnership and its photos for good?`),async()=>{await F(`partDel`,{id:e.id}),G(`حُذفت الشراكة.`,`Partnership deleted.`)},p(`حذف`,`Delete`)),R.p.partner=()=>{let e=Qr();if(!e)return ei();let t=[...D.partners.values()].filter(t=>t.studentId===e.id).sort((e,t)=>e.date<t.date?1:-1),n=[...D.loans.values()].filter(t=>t.studentId===e.id).sort((e,t)=>e.from<t.from?1:-1);return`${W(`مشاركات ابني`,`My Child’s Participation`,e.name)}${$r()}${t.length?`<div class="sgrid">${t.map(e=>Lr(e)).join(``)}</div>`:`<div class="empty">${p(`ستظهر هنا مشاركات ابنك في الأنشطة المدرسية مع صورها.`,`Your child’s participation in school activities will appear here with photos.`)}</div>`}
  ${n.length?`<h2>${p(`أدوات تعليمية استخدمها ابنك`,`Learning tools your child used`)}</h2><div class="sgrid">${n.map(e=>Jr(e)).join(``)}</div>`:``}`},Ce.lib=`M4 3v18M20 3v18M4 9h16M4 15h16M4 21h16`;let Rr={c1s1:new URL(new URL(`c1s1-VPFoy_Hz.jpg`,import.meta.url).href,``+import.meta.url).href,c1s2:new URL(new URL(`c1s2-zcEC05GS.jpg`,import.meta.url).href,``+import.meta.url).href,c1s3:new URL(new URL(`c1s3-DzDtQSoH.jpg`,import.meta.url).href,``+import.meta.url).href,c1s4:new URL(new URL(`c1s4-Bkt6pJ1T.jpg`,import.meta.url).href,``+import.meta.url).href,c1s5:new URL(new URL(`c1s5-NmSINXrg.jpg`,import.meta.url).href,``+import.meta.url).href,c2s1:new URL(new URL(`c2s1-_AI2yRFm.jpg`,import.meta.url).href,``+import.meta.url).href,c2s2:new URL(new URL(`c2s2-DGD17DvI.jpg`,import.meta.url).href,``+import.meta.url).href,c2s3:new URL(new URL(`c2s3-qmeC3caG.jpg`,import.meta.url).href,``+import.meta.url).href,c2s4:new URL(new URL(`c2s4-BiYpnpbH.jpg`,import.meta.url).href,``+import.meta.url).href,c2s5:new URL(new URL(`c2s5-C5sIU0c9.jpg`,import.meta.url).href,``+import.meta.url).href,c3s1:new URL(new URL(`c3s1-ZfwIAtyz.jpg`,import.meta.url).href,``+import.meta.url).href,c3s2:new URL(new URL(`c3s2-DrrCsRZL.jpg`,import.meta.url).href,``+import.meta.url).href,c3s3:new URL(new URL(`c3s3-BK-gbmxk.jpg`,import.meta.url).href,``+import.meta.url).href,c3s4:new URL(new URL(`c3s4-B3fNx-HE.jpg`,import.meta.url).href,``+import.meta.url).href,c3s5:new URL(new URL(`c3s5-wO2LKJlB.jpg`,import.meta.url).href,``+import.meta.url).href},zr={new:[`بانتظار موافقة التربية الخاصة`,`Awaiting special education approval`,`amber`],approved:[`معتمد — جاهز للاستلام`,`Approved — ready to collect`,`blue`],declined:[`معتذر عنه`,`Declined`,`red`],out:[`مستعار`,`On loan`,`violet`],late:[`متأخر عن موعد الإرجاع`,`Overdue`,`red`],returned:[`تم الإرجاع`,`Returned`,`green`]},Br=()=>c(),Vr=(e,t)=>new Date(Date.parse(e+`T00:00:00Z`)+t*864e5).toISOString().slice(0,10),Hr=(e,t)=>D.libhide.has(`c`+e)||t!=null&&D.libhide.has(`c${e}s${t}`),Ur=()=>[1,2,3].filter(e=>!Hr(e)),Wr=e=>e.status===`out`&&e.to<Br()?`late`:e.status,Gr=(e,t)=>p(`الدولاب ${e} — الرف ${t}`,`Cabinet ${e} — Shelf ${t}`),Kr=e=>{let t=/^c(\d)s(\d)$/.exec(e||``);return t?Gr(t[1],t[2]):e};function qr(e){let t=D.shelves.get(e),n=`width:100%;border-radius:10px;cursor:zoom-in;display:block;background:var(--line)`;return t&&t.file?`<img alt="${m(Kr(e))}" loading="lazy" data-lazy="${mn(t.file)}" data-act="viewfile" data-k="${mn(t.file)}" style="${n};min-height:120px">`:`<img alt="${m(Kr(e))}" loading="lazy" src="${Rr[e]}" data-act="shelfZoom" data-k="${e}" style="${n}">`}L.shelfZoom=e=>q(()=>`${X(Kr(e.k))}<img alt="" src="${Rr[e.k]}" style="width:100%;border-radius:10px">`,!0);let Jr=(e,t)=>{let n=O.role===`p`?``:Wr(e),r=[`out`,`returned`].includes(e.status)||O.role===`p`;return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${p(`استعارة`,`Loan`)}: ${h(e.from)} — ${h(e.to)}</h3>${n?T(zr,n):``}</div>
  <p class="sm">${O.role===`t`?``:`<span class="b">${m(e.teacher)}</span> — `}${e.studentId?p(`الطالب: `,`Student: `)+`<span class="b">${m(N(e.studentId))}</span>`:p(`دون ربط بطالب`,`No student linked`)}</p>
  <ul class="sm" style="margin:0;padding-inline-start:20px">${e.items.map(e=>`<li><span class="b">${m(e.name)}</span> — ${m(Gr(e.c,e.s))}</li>`).join(``)}</ul>
  ${e.purpose&&O.role!==`p`?`<p class="sm">${p(`الغرض: `,`Purpose: `)}${m(e.purpose)}</p>`:``}
  ${O.role===`p`?``:`<p class="xs mut">${E(`check`)} ${p(`تعهّد المعلم بإرجاع الأدوات سليمة في الموعد المحدد.`,`The teacher promised to return the tools in good condition on time.`)}</p>`}
  ${e.decisionNote?`<p class="sm note">${p(`ملاحظة التربية الخاصة: `,`Special education note: `)}${m(e.decisionNote)}</p>`:``}
  ${e.status===`returned`?`<p class="sm ${e.returnOk===!1?`note`:``}">${e.returnOk===!1?p(`أُرجعت مع ملاحظة: `,`Returned with a note: `)+m(e.returnNote):p(`أُرجعت الأدوات سليمة`,`The tools came back in good condition`)} — ${h(e.returnedAt)}</p>`:``}
  ${e.docAt?`${Ir(e)}${e.docNote?`<p class="sm">${m(e.docNote)}</p>`:``}`:r?`<p class="xs mut">${p(`لم يُوثَّق استخدام الأدوات بالصور بعد.`,`The use of the tools has not been documented with photos yet.`)}</p>`:``}
  ${t?`<div class="row">${t}</div>`:``}</div>`};$.t.push([`lib`,`lib`,`مكتبة أدوات التربية الخاصة`,`Special Education Tool Library`]),$.t.sort((e,t)=>Tr.indexOf(e[0])-Tr.indexOf(t[0])),R.t.lib=()=>{let e=Ur(),t=e.includes(+k.cab)?+k.cab:e[0],n=k.f,r=k.cart||=[],i=Br(),a=z(`lfrom`)||``,o=[...D.loans.values()].sort((e,t)=>e.at<t.at?1:-1),s=[...D.lbusy.values(),...o.filter(e=>[`approved`,`out`].includes(e.status))].flatMap(e=>e.items.map(t=>({...t,from:e.from,to:e.to}))).sort((e,t)=>e.c-t.c||e.s-t.s),c=M().filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(e=>[e.id,e.name+` — `+x(e.grade,e.section)]);return`${W(`مكتبة أدوات التربية الخاصة`,`Special Education Tool Library`,p(`استعرض الأدوات التعليمية واطلب استعارتها بسهولة.`,`Browse the learning tools and ask to borrow them easily.`))}
  <div class="note sm">${p(`اختر الدولاب، واضغط على صورة الرف لتكبيرها، ثم اكتب اسم الأداة كما يظهر في الصورة واضغط «أضف للطلب». يمكنك جمع أدوات من أكثر من رف في طلب واحد. أقصى مدة للاستعارة 3 أيام، وبعد استخدام الأداة ترفع من صورة إلى 3 صور توثّق استخدامها.`,`Choose a cabinet and tap a shelf photo to enlarge it, then type the tool name as shown and press “Add to request”. One request can hold tools from several shelves. A loan lasts at most 3 days; after using the tools you upload 1 to 3 photos of them in use.`)}</div>
  ${r.length?`<div class="card col" style="border:2px solid var(--pri);gap:10px"><h2>${p(`طلب الاستعارة`,`Loan request`)} <span class="bd c-blue">${r.length}</span></h2>
  <div class="col" style="gap:6px">${r.map((e,t)=>`<div class="row sp" style="border:1px solid var(--line);border-radius:10px;padding:6px 10px"><span><span class="b">${m(e.name)}</span> — <span class="sm mut">${m(Gr(e.c,e.s))}</span></span>${U(`cartDel`,p(`حذف`,`Remove`),{cls:`s d`,ic:`trash`,d:{i:t}})}</div>`).join(``)}</div>
  <div class="fg">${B(p(`تاريخ الاستلام`,`Collection date`),`<input type="date" data-f="lfrom" data-re="1" min="${i}" value="${m(a)}">`)}${B(p(`تاريخ الإرجاع (حتى 3 أيام)`,`Return date (up to 3 days)`),`<input type="date" data-f="lto" min="${m(a||i)}" max="${a?Vr(a,3):``}" value="${m(z(`lto`))}">`)}
  ${B(p(`الطالب (اختياري)`,`Student (optional)`),Wt(`lsid`,c,{ph:p(`دون ربط بطالب`,`No student`)}))}${B(p(`الغرض من الاستعارة (اختياري)`,`Purpose (optional)`),Gt(`lpur`))}</div>
  <p class="xs mut">${p(`عند ربط الطلب بطالب تصل صور توثيق الاستخدام لولي أمره في «مشاركات ابني». احرص أن تُظهر الصور هذا الطالب فقط.`,`When a student is linked, the photos of the tools in use reach their parent under “My child’s participation”. Make sure the photos show only this student.`)}</p>
  <label class="row sm" style="gap:8px;cursor:pointer"><input type="checkbox" data-f="lpledge" data-re="1" ${n.lpledge?`checked`:``} style="width:auto"> <span class="b">${p(`أتعهد بإرجاع الأدوات سليمة في الموعد المحدد.`,`I promise to return the tools in good condition on time.`)}</span></label>
  <div class="row">${U(`loanNew`,p(`إرسال الطلب لمعلم التربية الخاصة`,`Send to the special education teacher`),{cls:`p`,ic:`check`,dis:!n.lpledge})}${U(`cartClear`,p(`إفراغ الطلب`,`Clear the request`),{cls:`s`})}</div></div>`:``}
  ${s.length?`<div class="card"><h2>${p(`أدوات مستعارة حاليًا`,`Tools on loan now`)}</h2><ul class="sm" style="margin:0;padding-inline-start:20px">${s.map(e=>`<li><span class="b">${m(e.name)}</span> — ${m(Gr(e.c,e.s))} — ${p(`حتى `,`until `)}${h(e.to)}</li>`).join(``)}</ul></div>`:``}
  ${t?`<div class="row">${e.map(e=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="cab" data-val="${e}">${E(`lib`)} ${p(`الدولاب `,`Cabinet `)}${e}</button>`).join(``)}</div>
  <div class="sgrid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,440px),1fr))">${[1,2,3,4,5].filter(e=>!Hr(t,e)).map(e=>{let n=`c${t}s${e}`;return`<div class="card col" style="gap:8px"><h3>${m(Gr(t,e))}</h3>${qr(n)}
    <div class="row" style="flex-wrap:nowrap;gap:8px"><input type="text" data-f="tn_${n}" value="${m(z(`tn_`+n))}" placeholder="${m(p(`اسم الأداة كما يظهر في الصورة`,`Tool name as shown in the photo`))}" style="flex:1;min-width:0">${U(`cartAdd`,p(`أضف للطلب`,`Add to request`),{cls:`s p`,ic:`plus`,d:{k:n}})}</div></div>`}).join(``)||`<div class="empty">${p(`لا توجد أرفف في هذا الدولاب حاليًا.`,`This cabinet has no shelves right now.`)}</div>`}</div>`:`<div class="empty">${p(`لا توجد أدوات متاحة في المكتبة حاليًا.`,`No tools are available in the library right now.`)}</div>`}
  <h2>${p(`طلباتي`,`My requests`)}</h2>
  ${o.length?`<div class="sgrid">${o.map(e=>Jr(e,[[`out`,`returned`].includes(e.status)&&!e.docAt?U(`loanDocOpen`,p(`توثيق الاستخدام بالصور`,`Document the use with photos`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``,[`new`,`approved`].includes(e.status)?U(`loanCancel`,p(`سحب الطلب`,`Withdraw`),{cls:`s d`,ic:`trash`,d:{id:e.id}}):``,e.status===`declined`?U(`loanCancel`,p(`حذف الطلب`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}}):``].join(``))).join(``)}</div>`:`<div class="empty">${p(`لم ترسل أي طلب استعارة بعد.`,`You have not sent any loan request yet.`)}</div>`}`},L.cartAdd=e=>{let t=String(k.f[`tn_`+e.k]||``).trim(),n=/^c(\d)s(\d)$/.exec(e.k);if(t.length<2)return K(`اكتب اسم الأداة كما يظهر في صورة الرف.`,`Type the tool name as shown in the shelf photo.`);(k.cart=k.cart||[]).push({c:+n[1],s:+n[2],name:t}),k.f[`tn_`+e.k]=``,G(`أُضيفت الأداة إلى طلب الاستعارة أعلى الصفحة.`,`The tool was added to the loan request at the top of the page.`),Q()},L.cartDel=e=>{k.cart.splice(+e.i,1),Q()},L.cartClear=()=>{k.cart=[],Q()},L.loanNew=async()=>{let e=k.f,t=String(e.lfrom||``),n=String(e.lto||``),r=Br();if(!k.cart||!k.cart.length)return K(`أضف أداة واحدة على الأقل.`,`Add at least one tool.`);if(!t||!n)return K(`حدّد تاريخ الاستلام وتاريخ الإرجاع.`,`Choose the collection and return dates.`);if(t<r||n<t)return P({code:`loan_dates`});if(n>Vr(t,3))return P({code:`loan_too_long`});if(!e.lpledge)return K(`ضع علامة على التعهد بإرجاع الأدوات سليمة.`,`Tick the promise to return the tools in good condition.`);try{await F(`loanNew`,{items:k.cart,from:t,to:n,purpose:String(e.lpur||``).trim(),sid:e.lsid?+e.lsid:null,pledge:!0}),k.cart=[],[`lfrom`,`lto`,`lpur`,`lsid`,`lpledge`].forEach(e=>delete k.f[e]),G(`أُرسل الطلب إلى معلم التربية الخاصة. الحالة: بانتظار الموافقة.`,`Request sent to the special education teacher. Status: awaiting approval.`),Q()}catch(e){P(e)}},L.loanCancel=e=>Z(p(`سحب طلب الاستعارة؟`,`Withdraw this loan request?`),async()=>{await F(`loanCancel`,{id:e.id}),G(`سُحب الطلب.`,`Request withdrawn.`)},p(`سحب`,`Withdraw`)),L.loanDocOpen=e=>{k.lnid=e.id,k.pph=[null,null,null],k.f.lnote=``,q(()=>{let e=D.loans.get(k.lnid),t=k.pph.filter(Boolean).length;return e?`${X(p(`توثيق استخدام الأدوات`,`Document the use of the tools`))}
  <p class="sm">${m(e.items.map(e=>e.name).join(`، `))}${e.studentId?` — `+m(N(e.studentId)):``}</p>
  <div class="row sp sm"><span>${p(`أضف من صورة إلى 3 صور لاستخدام الأدوات`,`Add 1 to 3 photos of the tools in use`)}</span><span class="b">${t} / 3</span></div>
  <div class="slots">${k.pph.map((e,t)=>e?`<figure class="slot on"><img alt="" src="${e.url}"><button data-act="pphDel" data-i="${t}" aria-label="${p(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${p(`صورة `,`Photo `)}${t+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-pph="${t}" hidden><b>+</b><span>${p(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${p(`صورة `,`Photo `)}${t+1}</figcaption></label>`).join(``)}</div>
  ${e.studentId?`<p class="xs mut">${p(`تصل الصور والملاحظة لولي أمر الطالب. احرص أن تُظهر الصور هذا الطالب فقط.`,`The photos and note reach the student’s parent. Make sure they show only this student.`)}</p>`:``}
  ${B(p(`ملاحظة عن استخدام الأداة (اختياري)`,`Note about how the tool was used (optional)`),Kt(`lnote`))}
  <div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`loanDocSend`,k.sending?p(`جارٍ الإرسال…`,`Sending…`):p(`إرسال التوثيق`,`Send`),{cls:`p`,ic:`up`,dis:t<1||k.sending})}</div>`:``})},L.loanDocSend=async()=>{let e=k.pph.filter(Boolean);if(!e.length)return P({code:`photos_required1`});k.sending=!0,Y();try{let t=[];for(let n of e)t.push(await nt(n.file,[`jpg`,`jpeg`,`png`,`webp`],`loan`));await F(`loanDoc`,{id:k.lnid,fileIds:t,note:String(k.f.lnote||``).trim()}),k.sending=!1,J(),G(`تم توثيق استخدام الأدوات، وأُبلغ معلم التربية الخاصة.`,`The use of the tools was documented and special education was told.`),Q()}catch(e){k.sending=!1,Y(),P(e)}},$.s.splice($.s.findIndex(e=>e[0]===`partner`)+1,0,[`lib`,`lib`,`مكتبة الأدوات والاستعارة`,`Tool Library & Loans`]),R.s.lib=()=>{let e=k.ltab||`req`,t=`<div class="row">${[[`req`,p(`طلبات الاستعارة`,`Loan requests`)],[`shelves`,p(`صور الأرفف`,`Shelf photos`)]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="ltab" data-val="${t}">${m(n)}</button>`).join(``)}</div>`,n=W(`مكتبة الأدوات والاستعارة`,`Tool Library & Loans`,p(`طلبات معلمي التعليم العام لاستعارة أدوات التربية الخاصة: وافق على الطلب، ثم سجّل التسليم والإرجاع وحالة الأدوات. ومن «صور الأرفف» تغيّر صورة أي رف عند تغيير ترتيبه.`,`General education teachers’ requests to borrow special education tools: approve, then record hand-over, return and condition. Under “Shelf photos” you can replace the photo of any shelf.`));if(e===`shelves`)return`${n}${t}<p class="sm mut">${p(`حذف رف أو دولاب يخفيه عن المعلمين فقط، وتبقى طلبات الاستعارة السابقة وتقاريرها كما هي، ويمكنك إعادته في أي وقت.`,`Removing a shelf or cabinet only hides it from teachers; earlier loans and reports stay as they are, and you can bring it back at any time.`)}</p>${[1,2,3].map(e=>{let t=Hr(e);return`<div class="row sp" style="margin-top:14px"><h2>${p(`الدولاب `,`Cabinet `)}${e}${t?` <span class="bd c-red">${p(`محذوف — لا يراه المعلمون`,`Removed — hidden from teachers`)}</span>`:``}</h2>${U(`libHide`,t?p(`إعادة الدولاب`,`Restore the cabinet`):p(`حذف الدولاب`,`Remove the cabinet`),{cls:t?`s p`:`s d`,ic:t?`check`:`trash`,d:{k:`c`+e,h:t?``:`1`}})}</div><div class="sgrid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,380px),1fr));${t?`opacity:.5`:``}">${[1,2,3,4,5].map(t=>{let n=`c${e}s${t}`,r=D.shelves.get(n),i=D.libhide.has(n);return`<div class="card col" style="gap:8px;${i?`opacity:.55`:``}"><div class="row sp"><h3>${m(Gr(e,t))}</h3>${i?`<span class="bd c-red">${p(`محذوف`,`Removed`)}</span>`:``}</div>${qr(n)}<div class="row">${U(`libHide`,i?p(`إعادة الرف`,`Restore the shelf`):p(`حذف الرف`,`Remove the shelf`),{cls:i?`s p`:`s d`,ic:i?`check`:`trash`,d:{k:n,h:i?``:`1`}})}<label class="btn s">${E(`up`)}${p(`تغيير الصورة`,`Replace photo`)}<input type="file" accept="image/*" data-shelf="${n}" hidden></label>${r?U(`shelfReset`,p(`استعادة الصورة الأصلية`,`Restore the original photo`),{cls:`s`,d:{k:n}}):``}</div>${r?`<p class="xs mut">${p(`غُيّرت في `,`Replaced on `)}${h(r.at)} — ${m(r.by)}</p>`:``}</div>`}).join(``)}</div>`}).join(``)}`;let r=k.st||`new`,i=[...D.loans.values()],a=e=>e===`all`?i.length:i.filter(t=>Wr(t)===e).length,o=i.filter(e=>r===`all`||Wr(e)===r).sort((e,t)=>e.from<t.from?r===`new`?-1:1:r===`new`?1:-1);return`${n}${t}
  <div class="row">${[`new`,`approved`,`out`,`late`,`returned`,`declined`].map(e=>[e,w(zr,e)]).concat([[`all`,p(`الكل`,`All`)]]).map(([e,t])=>`<button class="chk ${r===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${m(t)} (${a(e)})</button>`).join(``)}</div>
  ${o.length?`<div class="sgrid">${o.map(e=>{let t=Wr(e);return Jr(e,[t===`new`||t===`declined`?U(`loanApprove`,p(`موافقة`,`Approve`),{cls:`s p`,ic:`check`,d:{id:e.id}}):``,t===`new`||t===`approved`?U(`loanDecline`,p(`اعتذار`,`Decline`),{cls:`s`,d:{id:e.id}}):``,t===`approved`?U(`loanOut`,p(`تم التسليم`,`Handed over`),{cls:`s p`,ic:`out`,d:{id:e.id}}):``,t===`out`||t===`late`?U(`loanRetOpen`,p(`تم الإرجاع`,`Returned`),{cls:`s p`,ic:`check`,d:{id:e.id}}):``,U(`loanDel`,p(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))}).join(``)}</div>`:`<div class="empty">${p(`لا توجد طلبات في هذه القائمة.`,`No requests in this list.`)}</div>`}`},L.libHide=e=>{let t=!!e.h,n=/s/.test(e.k)?Kr(e.k):p(`الدولاب `,`cabinet `)+e.k.slice(1),r=async()=>{await F(`libHide`,{key:e.k,hidden:t}),G(t?`تم الحذف، ولم يعد يظهر للمعلمين.`:`تمت الإعادة، وصار يظهر للمعلمين.`,t?`Removed; teachers no longer see it.`:`Restored; teachers can see it again.`)};if(!t)return r().catch(P);Z(p(`حذف ${n} من المكتبة؟ لن يظهر للمعلمين، وتبقى الطلبات السابقة، ويمكنك إعادته لاحقًا.`,`Remove ${n} from the library? Teachers will not see it; earlier loans stay, and you can bring it back later.`),r,p(`حذف`,`Remove`))},L.shelfReset=e=>Z(p(`استعادة الصورة الأصلية لهذا الرف؟`,`Restore the original photo of this shelf?`),async()=>{await F(`shelfSet`,{key:e.k,fileId:null}),G(`استُعيدت الصورة الأصلية.`,`The original photo is back.`)},p(`استعادة`,`Restore`)),L.loanApprove=e=>F(`loanSet`,{id:e.id,st:`approved`,note:``}).then(()=>{G(`تمت الموافقة وأُبلغ المعلم ليستلم الأدوات.`,`Approved; the teacher was told to collect the tools.`),Q()}).catch(P),L.loanDecline=e=>{k.lnid=e.id,k.f.ldn=``,q(()=>`${X(p(`الاعتذار عن طلب الاستعارة`,`Decline the loan request`))}${B(p(`سبب الاعتذار (يصل للمعلم)`,`Reason (sent to the teacher)`),Kt(`ldn`))}<div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`loanDeclineSend`,p(`إرسال`,`Send`),{cls:`p`})}</div>`)},L.loanDeclineSend=()=>{let e=String(k.f.ldn||``).trim();if(e.length<3)return K(`اكتب سبب الاعتذار.`,`Write the reason.`);F(`loanSet`,{id:k.lnid,st:`declined`,note:e}).then(()=>{J(),G(`أُرسل الاعتذار للمعلم.`,`The teacher was told.`),Q()}).catch(P)},L.loanOut=e=>F(`loanOut`,{id:e.id}).then(()=>{G(`سُجّل تسليم الأدوات للمعلم.`,`Hand-over recorded.`),Q()}).catch(P),L.loanRetOpen=e=>{k.lnid=e.id,k.f.lrn=``,q(()=>{let e=D.loans.get(k.lnid);return e?`${X(p(`تسجيل إرجاع الأدوات`,`Record the return`))}<p class="sm">${m(e.teacher)} — ${m(e.items.map(e=>e.name).join(`، `))}</p>${B(p(`ملاحظة عن حالة الأدوات (مطلوبة إذا لم تكن سليمة، وتصل للمعلم)`,`Note on the condition (required if not in good condition; sent to the teacher)`),Kt(`lrn`))}<div class="row" style="justify-content:flex-end">${U(`close`,p(`إلغاء`,`Cancel`))}${U(`loanRetBad`,p(`أُرجعت مع ملاحظة`,`Returned with a note`),{cls:`s`})}${U(`loanRetOk`,p(`أُرجعت سليمة`,`Returned in good condition`),{cls:`p`,ic:`check`})}</div>`:``})};let Yr=e=>{let t=String(k.f.lrn||``).trim();if(!e&&t.length<3)return K(`اكتب ملاحظة عن حالة الأدوات.`,`Write a note on the condition of the tools.`);F(`loanReturn`,{id:k.lnid,ok:e,note:t}).then(()=>{J(),G(`سُجّل إرجاع الأدوات وأُبلغ المعلم.`,`Return recorded; the teacher was told.`),Q()}).catch(P)};L.loanRetOk=()=>Yr(!0),L.loanRetBad=()=>Yr(!1),L.loanDel=e=>Z(p(`حذف طلب الاستعارة وصوره نهائيًا؟`,`Delete this loan request and its photos for good?`),async()=>{await F(`loanDel`,{id:e.id}),G(`حُذف الطلب.`,`Request deleted.`)},p(`حذف`,`Delete`)),$.s.splice($.s.findIndex(e=>e[0]===`reports`)+1,0,[`platrep`,`chart`,`تقرير المنصة`,`Platform Report`]);let Xr=(e,t)=>t?Math.round(e/t*100)+`%`:`—`;function Zr(){let e=A(),t=k.psem||`all`,n=t===`all`?[1,2,3]:[+t],r=t=>!!t&&t>=e.slice(0,4)+`-08-01`&&t<e.slice(5)+`-08-01`,i=t=>s(e,String(t).slice(0,10))||0,a=e=>t===`all`||i(e)===+t,o=M().filter(e=>e.active!==!1),c=n.map(t=>{let n=0,r=0,i=0,a=0;return o.forEach(o=>{let s=jt(o,e,t);n+=s.required,r+=s.uploaded,i+=s.ready,a+=s.revision}),[S(t),n,r,n-r,a,i,Xr(i,n)]}),l=n.map(t=>{let n=0,r=0,i=0;return o.forEach(a=>In(a.id,e).forEach(o=>{n++;let s=Pn(a.id,o,e,t);s&&(r++,(D.mrev.get(s.id)||{}).approved&&i++)})),[S(t),n,r,i,Xr(r,n)]}),u=[...D.schedules.values()].filter(t=>t.year===e&&n.includes(+t.sem)),ee=[`f1`,`f2`,`other`].map(e=>{let t=u.filter(t=>t.type===e);return[C(e),t.length,t.filter(e=>Pt(e)!==`new`).length,t.filter(e=>Pt(e)===`done`).length]}),te=[...D.requests.values()].filter(e=>r(e.at)&&a(e.at)),d=Object.keys(ye).map(e=>{let t=te.filter(t=>t.type===e);return[w(ye,e),t.length,t.filter(e=>Ft(e)===`completed`).length]}),ne=[...D.partners.values()].filter(n=>n.year===e&&(t===`all`||+n.sem==+t)),f=Object.keys(pt).map(e=>{let t=ne.filter(t=>t.type===e);return[w(pt,e),t.length,t.filter(e=>e.status===`approved`).length,t.filter(e=>e.status===`done`).length,t.filter(e=>e.status===`declined`).length]}).filter(e=>e[1]),m=n.map(t=>{let n=0,r=0,i=0,a=0;o.forEach(o=>{let s=zt(o.id,e,t);n+=s.total,r+=s.sent,i+=s.ok,s.total&&s.ok===s.total&&a++});let s=Bt(e,t),c=s?o.filter(e=>!s.targets||s.targets===`all`||s.targets.includes(e.id)):[],l=s?Fr(s):[],u=[];return l.forEach(e=>e.answers.forEach(e=>u.push(e.v))),[S(t),[...D.acts.values()].filter(n=>n.year===e&&+n.sem===t).length,n,r,i,a,s?c.length:`—`,s?l.length:`—`,u.length?(u.reduce((e,t)=>e+t,0)/u.length).toFixed(2):`—`]}),re=[...D.loans.values()].filter(n=>n.year===e&&(t===`all`||+n.sem==+t)),ie=re.filter(e=>[`out`,`returned`].includes(e.status)),ae=[1,2,3].map(e=>{let t=t=>t.reduce((t,n)=>t+n.items.filter(t=>+t.c===e).length,0);return[p(`الدولاب `,`Cabinet `)+e,t(re),t(ie),t(re.filter(e=>e.status===`returned`)),t(re.filter(e=>e.docAt))]}),oe={};ie.forEach(e=>e.items.forEach(e=>{let t=e.name.trim()+` — `+Gr(e.c,e.s);oe[t]=(oe[t]||0)+1}));let se=Object.entries(oe).sort((e,t)=>t[1]-e[1]).slice(0,10),h={},g=(e,t)=>{e&&(h[e]=h[e]||{ex:0,me:0,sc:0,rq:0,pt:0,ln:0})[t]++};Dt(e).filter(e=>n.includes(+e.sem)).forEach(e=>g(e.teacher,`ex`)),[...D.memos.values()].filter(t=>t.year===e&&n.includes(+(t.sem||1))).forEach(e=>[...new Set(e.versions.map(e=>e.teacher))].forEach(e=>g(e,`me`))),u.forEach(e=>g(e.teacher,`sc`)),te.forEach(e=>g(e.teacher,`rq`)),ne.filter(e=>e.status===`done`).forEach(e=>g(e.teacher,`pt`)),ie.forEach(e=>g(e.teacher,`ln`));let _=Object.entries(h).map(([e,t])=>[e,t.ex,t.me,t.sc,t.rq,t.pt,t.ln,t.ex+t.me+t.sc+t.rq+t.pt+t.ln]).sort((e,t)=>t[7]-e[7]),ce=o.map(t=>{let r=0,i=0,a=0,o=0;return n.forEach(n=>{let s=jt(t,e,n);r+=s.required,i+=s.uploaded,In(t.id,e).forEach(r=>{a++,Pn(t.id,r,e,n)&&o++})}),[t.name,x(t.grade,t.section),`${i} / ${r}`,`${o} / ${a}`,ne.filter(e=>e.studentId===t.id&&e.status===`done`).length,re.filter(e=>e.studentId===t.id&&e.docAt).length,te.filter(e=>e.studentId===t.id).length]}),v=(e,t)=>e.reduce((e,n)=>e+(+n[t]||0),0),le=[[p(`طلاب التربية الخاصة`,`Special education students`),o.length],[p(`معلمون شاركوا على المنصة`,`Teachers who took part`),_.length],[p(`اختبارات نهاية فصل مرفوعة`,`Final exams uploaded`),v(c,2)+` / `+v(c,1)],[p(`اختبارات جاهزة للتسليم`,`Exams ready to hand in`),v(c,5)],[p(`مذكرات مرفوعة`,`Notes uploaded`),v(l,2)+` / `+v(l,1)],[p(`مذكرات معتمدة لأولياء الأمور`,`Notes approved for parents`),v(l,3)],[p(`اختبارات تكوينية مجدولة`,`Formative exams scheduled`),u.length],[p(`طلبات دعم فوري`,`Instant support requests`),te.length],[p(`شراكات منفذة`,`Partnerships carried out`),ne.filter(e=>e.status===`done`).length],[p(`مشاركات أولياء أمور معتمدة`,`Approved parent submissions`),v(m,4)],[p(`استعارات أدوات (الموثقة بالصور)`,`Tool loans (documented with photos)`),`${ie.length} (${re.filter(e=>e.docAt).length})`]],ue=[{t:p(`اختبارات نهاية الفصل`,`End-of-semester exams`),h:[p(`الفصل`,`Semester`),p(`المطلوب`,`Required`),p(`المرفوع`,`Uploaded`),p(`غير المستلم`,`Not received`),p(`قيد التعديل`,`Under revision`),p(`الجاهز`,`Ready`),p(`نسبة الإنجاز`,`Completion`)],r:c},{t:p(`مذكرات المراجعة`,`Review notes`),h:[p(`الفصل`,`Semester`),p(`المطلوب`,`Required`),p(`المرفوع`,`Uploaded`),p(`المعتمد`,`Approved`),p(`نسبة الرفع`,`Upload rate`)],r:l},{t:p(`الاختبارات التكوينية المجدولة`,`Scheduled formative exams`),h:[p(`النوع`,`Type`),p(`المجدول`,`Scheduled`),p(`تم الاستلام`,`Received`),p(`تم التنفيذ`,`Carried out`)],r:ee},{t:p(`طلبات الدعم الفوري`,`Instant support requests`),h:[p(`النوع`,`Type`),p(`الطلبات`,`Requests`),p(`المكتملة`,`Completed`)],r:d},{t:p(`الشراكات (دمج الطلاب في الأنشطة المدرسية)`,`Partnerships (including students in school activities)`),h:[p(`النوع`,`Type`),p(`الطلبات`,`Requests`),p(`معتمدة`,`Approved`),p(`منفذة`,`Carried out`),p(`معتذر عنها`,`Declined`)],r:f},{t:p(`مكتبة أدوات التربية الخاصة: الأدوات المستعارة`,`Special education tool library: tools borrowed`),h:[p(`الدولاب`,`Cabinet`),p(`أدوات طُلبت`,`Tools requested`),p(`أدوات سُلّمت`,`Tools handed over`),p(`أدوات أُرجعت`,`Tools returned`),p(`أدوات موثق استخدامها`,`Tools with documented use`)],r:ae},{t:p(`أكثر الأدوات استعارة`,`Most borrowed tools`),h:[p(`الأداة ومكانها`,`Tool and place`),p(`مرات الاستعارة`,`Times borrowed`)],r:se},{t:p(`أولياء الأمور: الأنشطة والشهادات والاستبيان`,`Parents: activities, certificates and survey`),h:[p(`الفصل`,`Semester`),p(`الأنشطة`,`Activities`),p(`المشاركات المتوقعة`,`Expected submissions`),p(`المرسلة`,`Sent`),p(`المعتمدة`,`Approved`),p(`شهادات مستحقة`,`Certificates earned`),p(`مستهدفو الاستبيان`,`Survey targets`),p(`أكملوا الاستبيان`,`Completed survey`),p(`متوسط الرضا من 5`,`Average satisfaction / 5`)],r:m},{t:p(`مشاركة المعلمين`,`Teacher participation`),h:[p(`المعلم`,`Teacher`),p(`اختبارات`,`Exams`),p(`مذكرات`,`Notes`),p(`جدولات`,`Schedules`),p(`طلبات دعم`,`Support requests`),p(`شراكات منفذة`,`Partnerships done`),p(`استعارات أدوات`,`Tool loans`),p(`الإجمالي`,`Total`)],r:_},{t:p(`ملخص كل طالب`,`Per-student summary`),h:[p(`الطالب`,`Student`),p(`الصف والشعبة`,`Class`),p(`الاختبارات (المرفوع / المطلوب)`,`Exams (uploaded / required)`),p(`المذكرات (المرفوع / المطلوب)`,`Notes (uploaded / required)`),p(`شراكات منفذة`,`Partnerships done`),p(`أدوات استُخدمت معه`,`Tools used with them`),p(`طلبات دعم`,`Support requests`)],r:ce}];return{title:p(`تقرير منصة دعم — قسم التربية الخاصة`,`Daam Platform Report — Special Education Department`)+` — `+e+` — `+(t===`all`?p(`الفصول الثلاثة`,`All three semesters`):S(+t)),kpis:le,secs:ue}}R.s.platrep=()=>{let e=Zr(),t=k.psem||`all`;return`${W(`تقرير المنصة`,`Platform Report`,p(`شاهد شامل على ما أُنجز على منصة دعم: الاختبارات والمذكرات والاختبارات التكوينية والدعم الفوري والشراكات ومكتبة الأدوات وأولياء الأمور ومشاركة المعلمين وكل طالب. جاهز للطباعة وتنزيل PDF وExcel.`,`A complete record of what was done on the Daam platform: exams, notes, formative exams, instant support, partnerships, parents, teacher participation and every student. Ready to print and download as PDF or Excel.`))}
  <div class="row sp">${Jt()}<div class="row">${[[`all`,p(`الفصول الثلاثة`,`All semesters`)],[`1`,S(1)],[`2`,S(2)],[`3`,S(3)]].map(([e,n])=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="psem" data-val="${e}">${m(n)}</button>`).join(``)}</div></div>
  <div class="row">${o?``:U(`repPrint`,p(`طباعة`,`Print`),{ic:`print`})}${U(`platXlsx`,p(`تنزيل Excel`,`Download Excel`),{ic:`dl`})}${U(`repPdf`,p(`تنزيل PDF`,`Download PDF`),{cls:`p`,ic:`dl`})}</div>
  <div class="paper col" id="paper"><div><h2>${m(e.title)}</h2><p class="sm mut">${p(`مجمع زايد التعليمي – سهيلة | قسم التربية الخاصة`,`Zayed Education Complex – Suhaila | Special Education Department`)} — ${g(oe())}</p></div>
  <div class="kv">${e.kpis.map(([e,t])=>`<div><b>${m(t)}</b><span class="sm mut">${m(e)}</span></div>`).join(``)}</div>
  ${e.secs.map((e,t)=>`<h3 style="margin:14px 0 6px">${t+1}. ${m(e.t)}</h3>${H(e.h,e.r.map(e=>e.map(e=>m(e))),p(`لا توجد بيانات بعد.`,`No data yet.`))}`).join(``)}</div>`},L.platXlsx=async()=>{let e=Zr();if(!await re(`xlsx`))return K(`تصدير Excel غير متاح الآن.`,`Excel export is not available right now.`);let t=window.XLSX,n=t.utils.book_new(),r=(e,r,i)=>{let a=t.utils.aoa_to_sheet(r);a[`!cols`]=Array(i).fill({wch:22}),t.utils.book_append_sheet(n,a,e.slice(0,31))};f===`ar`&&(n.Workbook={Views:[{RTL:!0}]}),r(p(`الملخص`,`Summary`),[[e.title],[],...e.kpis],2),e.secs.forEach((e,t)=>r(`${t+1} ${e.t}`.replace(/[\\/?*:[\]]/g,` `),[[e.t],e.h,...e.r],e.h.length)),await it(`daam-platform-report.xlsx`,new Blob([t.write(n,{type:`array`,bookType:`xlsx`})]))};let Qr=()=>{let e=Le();return e.find(e=>e.id===k.kid)||e[0]},$r=()=>{let e=Le();return e.length>1?`<label class="row sm"><span class="mut">${p(`الطالب`,`Student`)}</span><select data-v="kid" style="width:auto">${e.map(e=>Ut(e.id,e.name,Qr().id)).join(``)}</select></label>`:``},ei=()=>`<div class="empty">${p(`لا يوجد طالب مرتبط بهذا الرمز حاليًا. تواصل مع معلم التربية الخاصة.`,`No student is linked to this code right now. Contact the special education teacher.`)}</div>`;R.p.home=()=>{let e=Qr();if(!e)return ei();let t=Me(),n=Ne(),r=zt(e.id,t,n),i=Ht(e.id,t,n),a=It(e.id,t,n).filter(t=>[`none`,`more`].includes(Lt(t,e.id)));return`${W(`مرحبًا بك`,`Welcome`,O.name)}${$r()}
  <div class="card col"><div class="row sp"><div><h2>${m(e.name)}</h2><p class="mut sm">${m(x(e.grade,e.section))} — ${m(S(n))} ${m(t)}</p></div></div>
  <div><div class="row sp sm"><span>${p(`إنجاز الأنشطة الفصلية`,`Semester activities completed`)}</span><span class="b">${r.ok} / ${r.total} — ${r.pct}%</span></div><div class="bar"><i style="width:${r.pct}%"></i></div></div>
  <div class="row sp sm"><span>${p(`الاستبيان الفصلي`,`Semester survey`)}</span>${i===`done`?`<span class="bd c-green">${p(`تم الاستكمال`,`Completed`)}</span>`:i===`open`?`<span class="bd c-amber">${p(`متاح — لم يُستكمل`,`Open — not completed`)}</span>`:`<span class="bd c-gray">${p(`غير متاح حاليًا`,`Not open yet`)}</span>`}</div></div>
  <div class="card col"><h2>${p(`المطلوب منك الآن`,`What needs your attention`)}</h2>${a.map(e=>`<div class="row sp"><span>${E(`heart`)} ${m(e.title)} <span class="xs mut">${p(`آخر موعد`,`due`)} ${h(e.due)}</span></span>${U(`pAct`,p(`إضافة صور النشاط`,`Add activity photos`),{cls:`s p`,d:{id:e.id}})}</div>`).join(``)}${i===`open`?`<div class="row sp"><span>${E(`form`)} ${p(`استبيان رضا ولي الأمر`,`Parent satisfaction survey`)}</span>${U(`go`,p(`الإجابة عن الاستبيان`,`Answer the survey`),{cls:`s p`,d:{view:`survey`}})}</div>`:``}${!a.length&&i!==`open`?`<p class="mut">${p(`لا توجد مهام مطلوبة الآن. شكرًا لتعاونكم.`,`Nothing is needed right now. Thank you for your cooperation.`)}</p>`:``}</div>
  <div class="card"><h2>${p(`الإشعارات`,`Notifications`)}</h2>${pn(5)?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${pn(5)}</div>`:`<p class="mut">${p(`لا توجد إشعارات جديدة.`,`No new notifications.`)}</p>`}</div>`};let ti=()=>[,,].fill(null),ni=e=>(k.slots=k.slots||{})[e]||(k.slots[e]=ti()),ri=(e,t)=>{let n=Lt(e,t.id),r=D.arev.get(e.id+`_`+t.id)||{},i=D.psub.get(e.id+`_`+t.id),a=n===`none`||k.resend&&k.resend[e.id]&&n!==`approved`,o=ni(e.id),s=o.filter(Boolean).length,c=a?o.map((t,n)=>t?`<figure class="slot on"><img alt="" src="${t.url}"><button data-act="slotDel" data-id="${e.id}" data-i="${n}" aria-label="${p(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${p(`صورة `,`Photo `)}${n+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-slot="${e.id}" data-i="${n}" hidden><b>+</b><span>${p(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${p(`صورة `,`Photo `)}${n+1}</figcaption></label>`).join(``):(i?i.photos:[]).map((e,t)=>`<figure class="slot on"><img alt="" data-lazy="${mn(e)}" data-act="viewfile" data-k="${mn(e)}" style="cursor:pointer"><figcaption>${p(`صورة `,`Photo `)}${t+1}</figcaption></figure>`).join(``);return`<div class="card col" style="gap:8px" id="act_${e.id}"><div class="row sp"><h3>${m(e.title)}</h3>${T(Rt,n)}</div><p class="sm">${m(e.desc)}</p><p class="xs mut">${m(S(e.sem))} — ${p(`آخر موعد للتنفيذ: `,`Due: `)}${h(e.due)}</p>${n===`more`&&r.note?`<p class="note">${m(r.note)}</p>`:``}
  <div class="row sp sm"><span>${p(`مطلوب صورتان لهذا النشاط`,`2 photos are required for this activity`)}</span><span class="b">${a?s:i?i.photos.length:0} / ${a||!i?2:Math.max(2,i.photos.length)}</span></div>
  <div class="slots">${c}</div>
  ${a?`<div class="row">${U(`slotSend`,k.sending===e.id?p(`جارٍ الإرسال…`,`Sending…`):p(`إرسال النشاط`,`Send activity`),{cls:`p`,ic:`up`,d:{id:e.id},dis:s<2||k.sending===e.id})}${n===`none`?``:U(`slotCancel`,p(`إلغاء`,`Cancel`),{d:{id:e.id}})}</div>${s<2?`<p class="xs mut">${p(`يُفعَّل الإرسال بعد إضافة الصورتين`,`Sending is enabled once both photos are added`)}</p>`:``}`:n===`approved`?``:`<div class="row">${U(`slotResend`,p(`تعديل الصور وإعادة الإرسال`,`Change photos and resend`),{cls:n===`more`?`p`:``,ic:`edit`,d:{id:e.id}})}</div>`}</div>`};R.p.acts=()=>{let e=Qr();if(!e)return ei();let t=Me(),n=j(),r=It(e.id,t,n);return`${W(`أنشطة أسرتي`,`My Family Activities`,e.name)}${$r()}${$t()}${r.length?`<div class="sgrid">${r.map(t=>ri(t,e)).join(``)}</div>`:`<div class="empty">${p(`لا توجد أنشطة محددة في هذا الفصل بعد.`,`No activities set for this semester yet.`)}</div>`}`},L.pAct=e=>{let t=D.acts.get(e.id);cn(`acts`,t?{sem:t.sem}:null),setTimeout(()=>{let t=document.getElementById(`act_`+e.id);t&&t.scrollIntoView({block:`start`,behavior:`smooth`})},50)},L.slotDel=e=>{ni(e.id)[+e.i]=null,Q()},L.slotResend=e=>{k.resend=k.resend||{},k.resend[e.id]=!0,k.slots[e.id]=ti(),Q()},L.slotCancel=e=>{k.resend&&(k.resend[e.id]=!1),k.slots&&(k.slots[e.id]=ti()),Q()},L.slotSend=async e=>{let t=Qr(),n=ni(e.id);if(n.some(e=>!e))return P({code:`photos_required`});k.sending=e.id,Q();try{let r=[];for(let e of n)r.push(await nt(e.file,[`jpg`,`jpeg`,`png`,`webp`],`photo`));await F(`pActSend`,{actId:e.id,sid:t.id,fileIds:r}),k.slots[e.id]=ti(),k.resend&&(k.resend[e.id]=!1),k.sending=null,Q(),q(()=>`${X(p(`شكرًا لكم`,`Thank you`))}<p>${p(`تم إرسال النشاط بنجاح. نشكر لكم مشاركتكم وتعاونكم مع قسم التربية الخاصة.`,`The activity was sent. Thank you for taking part and working with the Special Education Department.`)}</p><div class="row" style="justify-content:flex-end">${U(`close`,p(`إغلاق`,`Close`),{cls:`p`})}</div>`)}catch(e){k.sending=null,Q(),P(e)}},R.p.survey=()=>{let e=Qr();if(!e)return ei();let t=Me(),n=Ne(),r=Bt(t,n),i=Ht(e.id,t,n),a=`${W(`استبيان رضا ولي الأمر عن الخدمات المقدمة`,`Parent Satisfaction Survey`,e.name+` — `+S(n))}${$r()}`;if(i===`done`)return`${a}<div class="card col" style="text-align:center"><span class="bd c-green" style="align-self:center">${p(`تم الاستكمال`,`Completed`)}</span><p>${p(`شكرًا وتقديرًا لمشاركتكم؛ رأيكم يساعدنا على تحسين الخدمات المقدمة لابنكم.`,`Thank you. Your view helps us improve the services your child receives.`)}</p></div>`;if(i!==`open`)return`${a}<div class="empty">${p(`استبيان هذا الفصل غير متاح حاليًا. سيصلك إشعار عند فتحه.`,`This semester’s survey is not open yet. You will be notified when it opens.`)}</div>`;let o=k.ans||{};return`${a}<div class="card col">${r.questions.map((e,t)=>`<div class="col" style="gap:6px"><span class="b">${t+1}. ${m(p(e.ar,e.en||e.ar))}</span><div class="likert">${xe.map((e,n)=>`<label class="${o[t]===5-n?`on`:``}"><input type="radio" name="q${t}" data-ans="${t}" value="${5-n}"${o[t]===5-n?` checked`:``}>${m(p(e[0],e[1]))}</label>`).join(``)}</div></div>`).join(``)}
  ${B(p(`ما مقترحاتك أو ملاحظاتك لتحسين الخدمات المقدمة لابنك؟ (اختياري)`,`What suggestions or comments do you have to improve your child’s services? (optional)`),Kt(`svc`))}<div class="row">${U(`pSurveySend`,p(`إرسال الاستبيان`,`Send survey`),{cls:`p`})}</div></div>`},L.pSurveySend=async()=>{let e=Qr(),t=Bt(Me(),Ne()),n=k.ans||{};if(t.questions.some((e,t)=>!n[t]))return K(`أجب عن جميع الأسئلة قبل الإرسال.`,`Answer every question before sending.`);try{await F(`pSurveySend`,{sid:e.id,answers:t.questions.map((e,t)=>n[t]),comment:String(k.f.svc||``).trim()}),k.ans={},k.f={},G(`شكرًا لكم. تم إرسال الاستبيان.`,`Thank you. The survey was sent.`),Q()}catch(e){P(e)}},R.p.memos=()=>{let e=Qr();if(!e)return ei();let t=[...D.memos.values()].filter(t=>t.studentId===e.id&&(D.mrev.get(t.id)||{}).approved).sort((e,t)=>(e.year<t.year?1:e.year>t.year?-1:(t.sem||1)-(e.sem||1))||v.indexOf(e.subject)-v.indexOf(t.subject));return`${W(`مذكرات المراجعة`,`Review Notes`,e.name)}${$r()}${H([p(`المادة`,`Subject`),p(`الفصل الدراسي`,`Semester`),p(`العام`,`Year`),p(`الملف`,`File`),p(`التاريخ`,`Date`),``],t.map(e=>{let t=e.versions[e.versions.length-1];return[m(b(e.subject)),m(S(e.sem||1)),m(e.year),m(t.file.name),h(t.at),`<div class="row">${hn(t.file)}</div>`]}),p(`لا توجد مذكرات متاحة بعد.`,`No notes available yet.`))}`},R.p.cert=()=>{let e=Qr();if(!e)return ei();let t=Me();return`${W(`شهادة الشكر والتقدير`,`Certificate of Appreciation`,e.name)}${$r()}<div class="sgrid">${[1,2,3].map(n=>{let r=zt(e.id,t,n),i=r.total&&r.ok===r.total;return`<div class="card col" style="gap:8px"><h3>${m(S(n))}</h3><div class="bar"><i style="width:${r.pct}%"></i></div><p class="sm mut">${r.total?p(`اعتُمد ${r.ok} من ${r.total} أنشطة`,`${r.ok} of ${r.total} activities approved`):p(`لا توجد أنشطة في هذا الفصل`,`No activities this semester`)}</p>${i?U(`cert`,p(`عرض الشهادة وتنزيلها`,`View and download certificate`),{cls:`p`,ic:`award`,d:{sid:e.id,sem:n}}):`<p class="xs mut">${p(`تصدر الشهادة بعد اعتماد جميع أنشطة الفصل.`,`The certificate is issued once all semester activities are approved.`)}</p>`}</div>`}).join(``)}</div>`};function ii(e,t,n,r,i,a){let o=String(t).split(` `),s=``;for(let t of o){let o=s?s+` `+t:t;e.measureText(o).width>i&&s?(e.fillText(s,n,r),r+=a,s=t):s=o}return s&&e.fillText(s,n,r),r+a}function ai(e,t,n){let r=e.width=1600,i=e.height=1130,a=e.getContext(`2d`),o=O.role===`p`?Me():A(),s=f===`ar`;a.fillStyle=`#fff`,a.fillRect(0,0,r,i),a.strokeStyle=`#1f7f74`,a.lineWidth=14,a.strokeRect(30,30,r-60,i-60),a.strokeStyle=`#b98a2f`,a.lineWidth=3,a.strokeRect(54,54,r-108,i-108);let c=u(`#logoimg`);try{if(c&&c.complete){let e=760*c.naturalHeight/c.naturalWidth;a.drawImage(c,(r-760)/2,90,760,e)}}catch{}a.direction=s?`rtl`:`ltr`,a.textAlign=`center`,a.fillStyle=`#1f7f74`,a.font=`700 84px "Readex Pro","IBM Plex Sans Arabic",sans-serif`,a.fillText(s?`شهادة شكر وتقدير`:`Certificate of Appreciation`,r/2,330),a.fillStyle=`#17302e`,a.font=`400 34px "IBM Plex Sans Arabic",sans-serif`;let l=ii(a,s?`يتقدم قسم التربية الخاصة في مجمع زايد التعليمي – سهيلة بخالص الشكر والتقدير إلى`:`The Special Education Department at Zayed Education Complex – Suhaila extends its sincere thanks and appreciation to`,r/2,420,1250,52);a.fillStyle=`#b98a2f`,a.font=`700 62px "Readex Pro","IBM Plex Sans Arabic",sans-serif`,a.fillText(t.parentName||(s?`ولي الأمر الكريم`:`the parent`),r/2,l+50),a.fillStyle=`#17302e`,a.font=`600 40px "IBM Plex Sans Arabic",sans-serif`,a.fillText((s?`ولي أمر الطالب: `:`Parent of: `)+t.name,r/2,l+130),a.font=`400 34px "IBM Plex Sans Arabic",sans-serif`,ii(a,s?`تقديرًا لمشاركة الأسرة وتعاونها في تنفيذ الأنشطة الأسرية خلال ${S(n)} من العام الدراسي ${o}، مع تمنياتنا لكم ولابنكم بدوام التوفيق والنجاح.`:`in recognition of the family’s participation and cooperation in completing the family activities during the ${S(n)} of academic year ${o}, with our best wishes for continued success.`,r/2,l+215,1250,54),a.font=`600 32px "IBM Plex Sans Arabic",sans-serif`,a.fillStyle=`#1f7f74`,a.fillText(s?`مجمع زايد التعليمي – سهيلة`:`Zayed Education Complex – Suhaila`,r*(s?.74:.26),i-150),a.fillText(s?`قسم التربية الخاصة`:`Special Education Department`,r*(s?.26:.74),i-150),a.fillStyle=`#5a716e`,a.font=`400 26px "IBM Plex Sans Arabic",sans-serif`,a.fillText(h(oe()),r/2,i-100)}L.cert=e=>{k.cert={sid:e.sid,sem:+e.sem},q(()=>`${X(p(`شهادة شكر وتقدير`,`Certificate of Appreciation`))}<canvas id="certcv" style="width:100%;height:auto;border:1px solid var(--line);border-radius:8px"></canvas><div class="row" style="justify-content:flex-end">${U(`certDl`,p(`تنزيل صورة`,`Download image`),{ic:`dl`,d:{t:`png`}})}${U(`certDl`,p(`تنزيل PDF للطباعة`,`Download PDF to print`),{cls:`p`,ic:`print`,d:{t:`pdf`}})}</div>`,!0);let t=()=>{let e=u(`#certcv`);e&&ai(e,Fe(k.cert.sid),k.cert.sem)};t(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t)},L.certDl=async e=>{let t=u(`#certcv`);if(t){if(e.t===`pdf`&&await re(`jspdf`)){let e=new window.jspdf.jsPDF({orientation:`l`,unit:`pt`,format:`a4`}),n=e.internal.pageSize.getWidth(),r=e.internal.pageSize.getHeight();e.addImage(t.toDataURL(`image/jpeg`,.95),`JPEG`,0,0,n,r),it(`certificate.pdf`,e.output(`blob`))}else t.toBlob(e=>it(`certificate.png`,e),`image/png`)}},document.addEventListener(`click`,e=>{lt();let t=e.target.closest(`[data-act]`);if(t){if(t.disabled)return;let n=L[t.dataset.act];if(n)try{let r=n(t.dataset,t,e);r&&r.catch&&r.catch(P)}catch(e){P(e)}}else k.drop&&!e.target.closest(`.drop`)&&(k.drop=!1,Q())}),document.addEventListener(`input`,e=>{let t=e.target,n=t.dataset;if(n.f&&(t.tagName===`TEXTAREA`||[`text`,`search`,`password`].includes(t.type))){if(k.f[n.f]=t.value,n.f===`tq`){let e=u(`#tqres`);e&&(e.innerHTML=xn())}n.re&&t.type===`search`&&(clearTimeout(k.tm),k.tm=setTimeout(()=>{Q();let e=u(`[data-f="`+n.f+`"]`);e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},500))}else n.sq!=null&&k.sv?k.sv.questions[+n.sq][n.l]=t.value:n.pe&&(k.pe=k.pe||{},k.pe[n.pe]=t.value)}),document.addEventListener(`change`,async e=>{let t=e.target,n=t.dataset,r=!!t.closest(`#modal`),i=()=>r?Y():Q();if(n.f){if(t.type===`checkbox`?k.f[n.f]=t.checked:(t.tagName===`SELECT`||t.type===`date`)&&(k.f[n.f]=t.value),n.pick)return Gn(t.value),Q();n.re&&t.type!==`search`&&i()}else{if(n.v)return k[n.v]=t.value,k.edit=null,k.view===`reqs`&&k.f.rs&&Gn(k.f.rs),Q();if(n.file)return k.files[n.file]=t.files[0]||null,i();if(n.sub)return k.rsubs=k.rsubs||[],k.rsubs=t.checked?[...k.rsubs,n.sub]:k.rsubs.filter(e=>e!==n.sub),Q();if(n.rt)k.rteach=k.rteach||{},k.rteach[n.rt]=t.value;else{if(n.cp)return k.cp[n.cp]=n.cp===`sem`?+t.value:t.value,qn(),Y();if(n.mq){let e=k.mq;e[n.mq]=t.checked?[...e[n.mq]||[],n.k]:(e[n.mq]||[]).filter(e=>e!==n.k);let r=document.getElementById(`mqc_`+n.mq);r&&(r.textContent=e[n.mq].length)}else if(n.cps){let e=k.cp.m;e[n.cps]=t.checked?[...e[n.cps]||[],n.k]:(e[n.cps]||[]).filter(e=>e!==n.k)}else{if(n.pref)return je[n.pref]=t.checked,d.set(`prefs`,je),Q();if(n.tg){if(n.tg===`all`)k.atg=t.checked?`all`:[];else{let e=k.atg===`all`?[]:k.atg||[];k.atg=t.checked?[...e,n.tg]:e.filter(e=>e!==n.tg)}return Q()}if(n.svtg){let e=k.sv.targets||`all`;if(n.svtg===`all`)k.sv.targets=t.checked?`all`:[];else{let r=e===`all`?[]:e;k.sv.targets=t.checked?[...r,n.svtg]:r.filter(e=>e!==n.svtg)}return Q()}if(n.cauto)return k.f.cauto=t.checked,Q();if(n.svo)return k.sv.open=t.checked,Q();if(n.pe)k.pe=k.pe||{},k.pe[n.pe]=t.value;else if(n.svd)k.sv.openDate=t.value;else{if(n.ans!=null)return k.ans=k.ans||{},k.ans[+n.ans]=+t.value,Q();if(n.shelf){let e=t.files[0];if(t.value=``,!e||!/^image\//.test(e.type))return;try{rn(p(`جارٍ رفع الصورة…`,`Uploading the photo…`));let t=await st(e),r=await nt(new File([t],n.shelf+`.jpg`,{type:`image/jpeg`}),[`jpg`,`jpeg`,`png`,`webp`],`shelf`);await F(`shelfSet`,{key:n.shelf,fileId:r}),G(`تم تغيير صورة الرف.`,`The shelf photo was replaced.`),Q()}catch(e){P(e)}}else if(n.pph!=null){let e=t.files[0];if(!e||!/^image\//.test(e.type))return;let r=await st(e);k.pph[+n.pph]={file:r,url:`data:image/jpeg;base64,`+await tt(r)},Y(),ln()}else{if(n.slot){let e=t.files[0];if(!e||!/^image\//.test(e.type))return;let r=await st(e);return ni(n.slot)[+n.i]={file:r,url:`data:image/jpeg;base64,`+await tt(r)},Q()}if(n.photo){for(let e of[...t.files].slice(0,3-k.photos.length))/^image\//.test(e.type)&&k.photos.push({file:e,url:`data:`+e.type+`;base64,`+await tt(e)});return Y()}}}}}}}),document.addEventListener(`focusout`,()=>{on&&setTimeout(()=>{on&&sn()},150)}),document.addEventListener(`keydown`,e=>{let t=e.target&&e.target.dataset&&e.target.dataset.f;if(e.key===`Enter`&&!O&&t===`tq`){let t=yn();t.length&&(e.preventDefault(),L.tpick({n:t[0].name}))}else if(e.target&&e.target.closest&&e.target.closest(`.rtabs`)&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)){let t=_n.map(e=>e[0]),n=t.indexOf(vn()),r=e.key===`ArrowLeft`==(f===`ar`);e.preventDefault(),L.lrole({r:t[(n+(r?1:-1)+3)%3]})}else{if(e.key===`Enter`&&!O&&t){let e={pcode:`loginP`,tname2:`loginT`,tcode:`loginT`,sname:`loginS`,spw:`loginS`}[t];e&&L[e]()}e.key===`Escape`&&(an.length?J():k.drop&&(k.drop=!1,Q()))}}),(async function(){if(Q(),e.init){let t=await e.init();o=!0,Oe=t.canAdmin,l=t.pwSet!==!1,Ee=t.downloads,De=t.tts,ke=!t.db,Q()}e.onChange&&e.onChange(()=>{O?We():Ze()}),Qe(),O&&(await We(!0),O&&(Q(),ie())),O||Ze()})()}var se={png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,webp:`image/webp`},h=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(`,`)[1]),r.onerror=n,r.readAsDataURL(e)}),g=(e,t)=>e&&t&&e.at>t.at,_=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);async function ce(e,t,n){let{get:r,all:i,getBlob:a,name:o}=e,s=()=>i(`students`).filter(e=>e.active!==!1);if(!await re(`html2canvas`,`jspdf`))throw Object.assign(Error(`pdf_unavailable`),{code:`pdf_unavailable`});let c=(e,t)=>n===`ar`?e:t,l=n===`ar`?`ar-AE-u-nu-latn`:`en-GB`,u=e=>{if(!e)return`—`;let t=new Date(e.length===10?e+`T00:00:00`:e);return isNaN(+t)?`—`:t.toLocaleDateString(l,{day:`numeric`,month:`short`,year:`numeric`})},ee=[`الأول`,`الثاني`,`الثالث`],te=[`الأول`,`الثاني`,`الثالث`,`الرابع`,`الخامس`,`السادس`,`السابع`,`الثامن`,`التاسع`,`العاشر`,`الحادي عشر`,`الثاني عشر`],d=e=>c(`الفصل الدراسي `+ee[e-1],[`First`,`Second`,`Third`][e-1]+` Semester`),ne=(e,t)=>c(`الصف `+(te[e-1]||e),`Grade `+e)+` / `+(+t?c(`شعبة `+t,`Section `+t):c(`الشعبة غير محددة`,`section not set`)),f={sent:c(`تم الإرسال — بانتظار المراجعة`,`Sent — awaiting review`),approved:c(`معتمد`,`Approved`),more:c(`مطلوب استكمال`,`Needs completing`)},p=e=>{let t=r(`arev`,e.id);return g(t,e)?t.status===`approved`?`approved`:`more`:`sent`},m=e=>r(`students`,e),ie=i(`acts`).filter(e=>e.year===t),ae=i(`psub`),oe=1123,ce=document.createElement(`div`);ce.style.cssText=`position:fixed;left:-20000px;top:0;width:794px`,ce.innerHTML=`<style>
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
  .ap .e{border:1.5px dashed #d8e3e1;border-radius:10px;padding:16px;text-align:center;color:#5a716e}</style>`,document.body.appendChild(ce);let v=[],le=e=>_(c(`منصة دعم — قسم التربية الخاصة — مجمع زايد التعليمي – سهيلة — صفحة `,`Daam Platform — Special Education Department — Zayed Education Complex – Suhaila — Page `)+e),ue=()=>{let e=document.createElement(`div`);return e.className=`ap`,e.innerHTML=`<div class="ap-b"></div><div class="ap-f">${le(v.length+1)}</div>`,ce.appendChild(e),v.push(e),e.firstChild},y=null,b=async e=>{y||=ue();let t=document.createElement(`div`);t.innerHTML=e;let n=t.firstElementChild;y.appendChild(n),await Promise.all([...n.querySelectorAll(`img`)].map(e=>e.complete?null:e.decode().catch(()=>null))),y.scrollHeight>y.clientHeight&&y.children.length>1&&(y.removeChild(n),y=ue(),y.appendChild(n))},de=async e=>{try{return`data:`+(se[e.ext]||`image/jpeg`)+`;base64,`+await h(await a(e))}catch{return``}};try{let e=(document.getElementById(`logoimg`)||{}).src||``;y=ue(),await b(`<div class="ap-cover"><img src="${e}" alt=""><h1>${_(c(`تقرير أنشطة أولياء الأمور`,`Parent Activities Report`))}</h1><div class="d">${_(c(`قسم التربية الخاصة`,`Special Education Department`))}</div><p>${_(c(`العام الدراسي `,`Academic year `)+t)}</p><p>${_(c(`إعداد: `,`Prepared by: `)+o)}</p><p class="m">${_(u(new Date().toISOString()))}</p></div>`);let n=[1,2,3].map(e=>{let t=ie.filter(t=>+t.sem===e),n=ae.filter(e=>t.some(t=>t.id===e.actId));return[t.length,new Set(n.map(e=>e.studentId)).size,n.length,n.filter(e=>p(e)===`approved`).length]}),r=[0,1,2,3].map(e=>n.reduce((t,n)=>t+n[e],0));y=ue(),await b(`<div><h2>${_(c(`ملخص العام الدراسي`,`Year summary`))}</h2><table><thead><tr>${[c(`الفصل الدراسي`,`Semester`),c(`أنشطة محددة`,`Activities set`),c(`أولياء أمور مشاركون`,`Parents taking part`),c(`مشاركات مرسلة`,`Submissions sent`),c(`مشاركات معتمدة`,`Submissions approved`)].map(e=>`<th>${_(e)}</th>`).join(``)}</tr></thead><tbody>${n.map((e,t)=>`<tr><td>${_(d(t+1))}</td>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}<tr class="t"><td>${_(c(`الإجمالي`,`Total`))}</td>${r.map(e=>`<td>${e}</td>`).join(``)}</tr></tbody></table></div>`);let i=s().length;for(let e of[1,2,3]){y=ue(),await b(`<h2>${_(d(e))}</h2>`);let t=ie.filter(t=>+t.sem===e).sort((e,t)=>e.at<t.at?-1:1);t.length||await b(`<p class="e">${_(c(`لا توجد أنشطة محددة في هذا الفصل`,`No activities were set this semester`))}</p>`);for(let e of t){let t=ae.filter(t=>t.actId===e.id&&m(t.studentId)).sort((e,t)=>m(e.studentId).name.localeCompare(m(t.studentId).name,`ar`)),n=e.targets===`all`?i:(e.targets||[]).length;await b(`<div class="ap-a"><h3>${_(e.title)}${e.active===!1?` <span class="m">(${_(c(`موقوف`,`Stopped`))})</span>`:``}</h3>${e.desc?`<p>${_(e.desc)}</p>`:``}<p class="m">${_(c(`الفترة: `,`Period: `)+u(e.start)+` — `+u(e.due))}</p><div class="bg"><span>${_(c(`المستهدفون`,`Targeted`))}: ${n}</span><span>${_(c(`شاركوا`,`Took part`))}: ${t.length}</span><span class="ok">${_(c(`معتمدة`,`Approved`))}: ${t.filter(e=>p(e)===`approved`).length}</span></div></div>`),t.length||await b(`<p class="m">${_(c(`لم تصل مشاركات في هذا النشاط.`,`No submissions for this activity.`))}</p>`);for(let e of t){let t=m(e.studentId),n=p(e),r=await Promise.all((e.photos||[]).map(de));await b(`<div class="ap-s"><div class="w"><b>${_(t.name)}</b><span>${_(ne(t.grade,t.section))}</span><span class="st st-${n}">${_(f[n])}</span><span>${_(u(e.at))}</span></div><div class="ph">${r.map(e=>e?`<img src="${e}" alt="">`:`<div></div>`).join(``)}</div></div>`)}}}document.fonts&&document.fonts.ready&&await document.fonts.ready;let a=new window.jspdf.jsPDF({orientation:`p`,unit:`pt`,format:`a4`}),l=a.internal.pageSize.getWidth(),ee=a.internal.pageSize.getHeight();for(let e=0;e<v.length;e++){let t=await window.html2canvas(v[e],{scale:2,backgroundColor:`#ffffff`,width:794,height:oe});e&&a.addPage(),a.addImage(t.toDataURL(`image/jpeg`,.9),`JPEG`,0,0,l,ee)}return a.output(`blob`)}finally{ce.remove()}}var v=`https://fmghricxauhjtsgicutv.supabase.co/functions/v1/daam?forceFunctionRegion=ap-northeast-1`,le=`daam.staffToken`,ue={get(){try{return localStorage.getItem(le)}catch{return null}},set(e){try{e?localStorage.setItem(le,e):localStorage.removeItem(le)}catch{}}},y=e=>Object.assign(Error(e),{code:e}),b=new Set([`sync`,`publicInfo`,`login`,`logout`,`fileBegin`,`fileChunk`,`fileGet`]),de=null;async function fe(e,t){if(e===`sync`&&de&&Date.now()-de.at<3e3){let e=de.snap;return de=null,e}let n=ue.get(),r=!!n&&!b.has(e),i;try{i=await fetch(v,{method:`POST`,headers:{"content-type":`application/json`,...n?{"x-daam-staff":n}:{}},body:JSON.stringify({op:e,data:t??{},...r?{withSync:!0}:{}})})}catch{throw y(`network`)}let a;try{a=await i.json()}catch{throw y(`server`)}if(!a||!a.ok)throw y(a&&a.code||`server`);return de=a.snap?{snap:a.snap,at:Date.now()}:null,e===`login`&&ue.set(a.result.token),e===`logout`&&ue.set(null),a.result}fe.pollMs=2e4,fe.pdfInPage=ce,oe(fe);