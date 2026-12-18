var e={awaiting:1,revision:2,resub:3,received:4,review:5,ready:6};function t(e,t){let n=t&&t.status||`awaiting`;return n===`revision`&&e.versions.length>(t&&t.ver||1)&&(n=`resub`),n}function n(e,t,n){return[...e].filter(e=>!e.deleted&&(!t||e.year===t)&&(!n||+e.sem==+n))}function r(r,i,a,o,s,c){let l=null,u=null,ee=(n,r)=>!n||e[t(r,c(r.id))]>e[t(n,c(n.id))];for(let e of n(s,a,o))e.subject===i&&(e.studentId==null?+r.section&&+e.grade==+r.grade&&+e.section==+r.section&&ee(u,e)&&(u=e):String(e.studentId)===String(r.id)&&ee(l,e)&&(l=e));return l||u}function i(e,n,i,a,o,s){let c=[...o],l={subs:a,required:a.length,uploaded:0,awaiting:0,received:0,review:0,revision:0,ready:0,remaining:0,pct:0,items:[]};for(let o of a){let a=r(e,o,n,i,c,s),u=a?t(a,s(a.id)):null;l.items.push({subject:o,exam:a,status:u}),a&&u&&(l.uploaded++,l[u===`resub`?`revision`:u]++)}return l.remaining=l.required-l.uploaded,l.pct=l.required?Math.round(l.ready/l.required*100):0,l}function a(e,t,n){return[...t].filter(t=>t.active!==!1&&(e.studentId==null?+t.grade==+e.grade&&!!+t.section&&+t.section==+e.section:String(e.studentId)===String(t.id))&&n(t.id,e.year,e.sem).includes(e.subject))}var o={"2026-2027":{s2:`2027-01-04`,s3:`2027-04-12`}};function s(e,t){let n=o[e];return n?t>=n.s3?3:t>=n.s2?2:1:0}var c=(e=Date.now())=>new Date(e+144e5).toISOString().slice(0,10);function l(){return typeof window<`u`&&`Notification`in window}async function u(){if(typeof navigator>`u`||!(`serviceWorker`in navigator))return null;try{return await navigator.serviceWorker.register(`/sw.js`)}catch{return null}}async function ee(){return l()?(await u(),Notification.requestPermission()):`unsupported`}async function te(e,t,n){if(typeof navigator<`u`&&`vibrate`in navigator&&navigator.vibrate?.([200,100,200]),!l()||Notification.permission!==`granted`)return;let r={body:t,icon:`/icon.svg`,badge:`/icon.svg`,lang:`ar`,dir:`rtl`,tag:`daam-${Date.now()}`,data:{url:n},vibrate:[200,100,200]},i=await u();i?await i.showNotification(e,r):new Notification(e,r)}var ne=!1;function d(e){if(ne)return;ne=!0;let o=(document.getElementById(`logoimg`)||{}).src||`/logo.png`,l=!1,u=!0,d=(e,t=document)=>t.querySelector(e),f={get(e,t){try{let n=localStorage.getItem(`daam.`+e);return n==null?t:JSON.parse(n)}catch{return t}},set(e,t){try{localStorage.setItem(`daam.`+e,JSON.stringify(t))}catch{}},del(e){try{localStorage.removeItem(`daam.`+e)}catch{}}},p=f.get(`lang`,`ar`),m=(e,t)=>p===`ar`?e:t,h=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),re=()=>new Date().toISOString(),ie=()=>p===`ar`?`ar-AE-u-nu-latn`:`en-GB`,g=e=>{if(!e)return`—`;let t=new Date(e.length===10?e+`T00:00:00`:e);return isNaN(t)?`—`:t.toLocaleDateString(ie(),{day:`numeric`,month:`short`,year:`numeric`})},_=e=>{if(!e)return`—`;let t=new Date(e);return isNaN(t)?`—`:t.toLocaleString(ie(),{day:`numeric`,month:`short`,year:`numeric`,hour:`numeric`,minute:`2-digit`})},v=e=>e>1048576?(e/1048576).toFixed(1)+` MB`:Math.max(1,Math.round(e/1024))+` KB`,ae={ar:[`اللغة العربية`,`Arabic`],math:[`الرياضيات`,`Mathematics`],isl:[`التربية الإسلامية`,`Islamic Education`],soc:[`الدراسات الاجتماعية`,`Social Studies`],sci:[`العلوم`,`Science`],en:[`اللغة الإنجليزية`,`English`],bio:[`الأحياء`,`Biology`],chem:[`الكيمياء`,`Chemistry`],phys:[`الفيزياء`,`Physics`]},y=Object.keys(ae),oe=[`الأول`,`الثاني`,`الثالث`,`الرابع`,`الخامس`,`السادس`,`السابع`,`الثامن`,`التاسع`,`العاشر`,`الحادي عشر`,`الثاني عشر`],se=[`الأولى`,`الثانية`,`الثالثة`,`الرابعة`,`الخامسة`,`السادسة`,`السابعة`,`الثامنة`],ce=[`2024-2025`,`2025-2026`,`2026-2027`,`2027-2028`,`2028-2029`],b=e=>ae[e]?m(ae[e][0],ae[e][1]):e||`—`,le={العلوم:`sci`,"اللغة العربية":`ar`,الرياضيات:`math`,mathematics:`math`,"اللغة الإنجليزية":`en`,الفيزياء:`phys`,physics:`phys`,biology:`bio`,الأحياء:`bio`,chemistry:`chem`,الكيمياء:`chem`,"التربية الإسلامية":`isl`,"الدراسات الاجتماعية":`soc`,"التربية البدنية والصحية":[`التربية البدنية والصحية`,`Physical & Health Education`],المسرح:[`المسرح`,`Theatre`],"الفنون البصرية":[`الفنون البصرية`,`Visual Arts`],"العلوم الصحية":[`العلوم الصحية`,`Health Sciences`],ccdi:[`الحوسبة والتصميم الإبداعي والابتكار`,`Computing, Creative Design & Innovation`],"علوم 9 و10 + الكيمياء":[`العلوم والكيمياء`,`Science & Chemistry`],"مرشد أكاديمي":[`مرشد أكاديمي`,`Academic Advisor`],"اختصاصي مركز مصادر":[`اختصاصي مركز مصادر`,`Resource Centre Specialist`],"مجال 1":[`مجال 1`,`Domain 1`],"مجال 2":[`مجال 2`,`Domain 2`]},ue=e=>{let t=String(e||``).trim().replace(/\s+/g,` `),n=le[t.toLowerCase()];return t?n?typeof n==`string`?b(n):m(n[0],n[1]):t:``},de=e=>String(e||``).toLowerCase().replace(/[\u064B-\u0652\u0640]/g,``).replace(/[أإآا]/g,`ا`).replace(/ة/g,`ه`).replace(/ى/g,`ي`).replace(/\s+/g,` `).trim(),fe=e=>m(`الصف `+(oe[e-1]||e),`Grade `+e),x=(e,t)=>fe(+e)+` / `+(+t?m(`شعبة `+t,`Section `+t):m(`الشعبة غير محددة`,`section not set`)),S=e=>m(`الفصل الدراسي `+oe[e-1],[`First`,`Second`,`Third`][e-1]+` Semester`),pe=e=>m(`الحصة `+se[e-1],`Period `+e),me={f1:[`الاختبار التكويني الأول`,`First Formative Assessment`],f2:[`الاختبار التكويني الثاني`,`Second Formative Assessment`],other:[`اختبار آخر`,`Other Exam`],final:[`اختبار نهاية الفصل`,`End-of-Semester Exam`]},C=e=>m(me[e][0],me[e][1]),he={awaiting:[`بانتظار الاستلام`,`Awaiting Receipt`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],review:[`قيد المراجعة`,`Under Review`,`violet`],revision:[`طلب التعديل`,`Revision Required`,`red`],resub:[`أُعيد الرفع بعد التعديل`,`Re-uploaded after revision`,`orange`],ready:[`جاهز للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs Submission`,`green`]},ge={new:[`جديدة`,`New`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],done:[`تم التنفيذ`,`Completed`,`green`]},_e={exam:[`اختبار`,`Exam`,`blue`],behavioral:[`دعم سلوكي`,`Behavioural support`,`red`],academic:[`دعم أكاديمي`,`Academic support`,`green`],help:[`طلب مساعدة`,`Help request`,`amber`]},ve={new:[`جديد`,`New`,`amber`],received:[`تم الاستلام`,`Received`,`blue`],in_progress:[`جاري التدخل`,`In progress`,`violet`],completed:[`مكتمل`,`Completed`,`green`]},w=(e,t)=>e[t]?m(e[t][0],e[t][1]):t,T=(e,t)=>`<span class="bd c-${e[t]?e[t][2]:`gray`}">${h(w(e,t))}</span>`,ye=[[`راضٍ جدًا`,`Very satisfied`],[`راضٍ`,`Satisfied`],[`محايد`,`Neutral`],[`غير راضٍ`,`Dissatisfied`],[`غير راضٍ إطلاقًا`,`Very dissatisfied`]],be=[[`ما مدى رضاك عن الخدمات التعليمية المقدمة لابنك؟`,`How satisfied are you with the educational services provided to your child?`],[`ما مدى رضاك عن مستوى التواصل بينك وبين معلم التربية الخاصة؟`,`How satisfied are you with communication between you and the special education teacher?`],[`هل تلاحظ تحسنًا في مستوى ابنك الأكاديمي؟`,`Do you notice improvement in your child’s academic level?`],[`ما مدى مناسبة الأنشطة والمواد التعليمية لاحتياجات ابنك؟`,`How well do the activities and learning materials suit your child’s needs?`],[`هل تحصل على الدعم والإرشادات اللازمة لمتابعة ابنك في المنزل؟`,`Do you receive the support and guidance you need to follow up with your child at home?`],[`ما مدى رضاك عن سرعة الاستجابة لاستفساراتك وطلباتك؟`,`How satisfied are you with how quickly your questions and requests are answered?`],[`ما مدى رضاك بشكل عام عن خدمات قسم التربية الخاصة؟`,`Overall, how satisfied are you with the Special Education Department’s services?`]],xe={home:`M3 11l9-8 9 8M5 10v10h14V10`,cal:`M4 6h16v14H4zM4 10h16M8 3v4M16 3v4`,up:`M12 16V4M7 9l5-5 5 5M4 20h16`,list:`M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01`,book:`M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11`,bell:`M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 20a2 2 0 004 0`,inbox:`M4 13l3-8h10l3 8v6H4zM4 13h5l1 2h4l1-2h5`,check:`M4 12l5 5L20 6`,users:`M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 11a3 3 0 100-6M22 20a5 5 0 00-4-5`,chart:`M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3`,arch:`M3 5h18v4H3zM5 9v10h14V9M10 13h4`,heart:`M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z`,form:`M9 4h6v3H9zM7 5H5v15h14V5h-2M9 12l2 2 4-4`,gear:`M12 9a3 3 0 100 6 3 3 0 000-6zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4`,award:`M12 14a5 5 0 100-10 5 5 0 000 10zM9 13l-1 8 4-2 4 2-1-8`,dl:`M12 4v12M7 11l5 5 5-5M4 20h16`,eye:`M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z`,trash:`M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13`,edit:`M4 20h4L19 9l-4-4L4 16zM13 7l4 4`,plus:`M12 5v14M5 12h14`,menu:`M4 6h16M4 12h16M4 18h16`,x:`M6 6l12 12M18 6L6 18`,out:`M10 4H5v16h5M15 8l4 4-4 4M9 12h10`,snd:`M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 010 6`,mute:`M4 10v4h4l5 4V6L8 10zM16 9l5 6M21 9l-5 6`,clock:`M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2`,file:`M6 3h8l4 4v14H6zM14 3v4h4`,copy:`M8 8h11v12H8zM5 16V4h11`,print:`M7 8V4h10v4M5 8h14v8h-2M7 14h10v6H7zM7 16H5V8`,hand:`M12 21a8 8 0 100-16M12 5v7M9 9l3 3 3-3`},E=e=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${xe[e]||xe.file}"/></svg>`,Se=Object.keys({templates:`adm/v1/templates`,students:`adm/v1/students`,teachers:`adm/v1/teachers`,reqs:`adm/v1/reqs`,xrev:`adm/v1/xrev`,sstat:`adm/v1/sstat`,rstat:`adm/v1/rstat`,mrev:`adm/v1/mrev`,acts:`adm/v1/acts`,surveys:`adm/v1/surveys`,arev:`adm/v1/arev`,sopen:`adm/v1/sopen`,settings:`adm/v1/settings`,schedules:`schedules`,exams:`exams`,memos:`memos`,requests:`requests`,psub:`psub`,pans:`pans`,notifs:`notifs`,alog:`adm/v1/alog`,mreq:`adm/v1/mreq`,xtaken:`xtaken`,prompt:`adm/v1/prompt`,partners:`partners`,loans:`loans`,lbusy:`lbusy`,shelves:`adm/v1/shelves`,libhide:`adm/v1/libhide`,usage:`adm/v1/usage`,chunks:`chunks`}).filter(e=>e!==`chunks`),D={};Se.forEach(e=>D[e]=new Map);let Ce={},we=null,Te=null,Ee=!0,De=!1,Oe=!1,O=f.get(`session`,null),k={view:`home`,f:{},files:{},year:null,sem:null,tab:null,st:``,drop:!1,nav:!1},ke=f.get(`prefs`,{sound:!0,voice:!0}),Ae=()=>(D.settings.get(`main`)||{}).year||`2026-2027`,je=()=>+((D.settings.get(`main`)||{}).sem||1),A=()=>k.year||Ae(),j=()=>+(k.sem||je()),M=()=>[...D.students.values()].filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||String(e.name).localeCompare(t.name,`ar`)),Me=()=>[...D.teachers.values()].sort((e,t)=>String(e.name).localeCompare(t.name,`ar`)),Ne=e=>D.students.get(e),N=e=>(Ne(e)||{}).name||m(`طالب محذوف`,`Removed student`),Pe=e=>(e.studentId?N(e.studentId)+` — `:``)+x(e.grade,e.section),Fe=()=>O&&O.role===`p`?l?M().filter(e=>e.parentCode&&e.parentCode===O.code):M():[];class Ie extends Error{}let Le={forbidden:[`لا تملك صلاحية تنفيذ هذا الإجراء.`,`You do not have permission for this action.`],invalid:[`البيانات المدخلة غير مكتملة أو غير صحيحة.`,`The data entered is incomplete or not valid.`],bad_password:[`رمز الحماية غير صحيح.`,`The security code is not correct.`],bad_tcode:[`الرمز الشخصي غير صحيح. اطلب رمزك من معلم التربية الخاصة.`,`The personal code is not correct. Ask the special education teacher for your code.`],too_many:[`محاولات دخول خاطئة كثيرة. انتظر 15 دقيقة ثم حاول مرة أخرى.`,`Too many wrong sign-in attempts. Wait 15 minutes and try again.`],bad_code:[`رمز الدخول غير صحيح. تواصل مع معلم التربية الخاصة.`,`The access code is not correct. Contact the special education teacher.`],name_required:[`اكتب اسمك ليظهر في سجل الإجراءات.`,`Type your name so it appears in the action log.`],title_required:[`اكتب عنوان الشراكة.`,`Type the partnership title.`],not_approved:[`لم يعتمد معلم التربية الخاصة هذه الشراكة بعد.`,`The special education teacher has not approved this partnership yet.`],loan_dates:[`تاريخ الاستلام من اليوم فصاعدًا، وتاريخ الإرجاع بعده.`,`The collection date must be today or later, and the return date after it.`],loan_too_long:[`أقصى مدة للاستعارة 3 أيام.`,`A loan can last at most 3 days.`],shelf_hidden:[`أحد الأرفف في طلبك حُذف من المكتبة. احذف أدواته من الطلب.`,`One of the shelves in your request was removed from the library. Remove its tools from the request.`],loan_state:[`لا يمكن تنفيذ هذا الإجراء على الطلب في حالته الحالية.`,`This cannot be done to the request in its current state.`],photos_required1:[`أضف صورة واحدة على الأقل.`,`Add at least one photo.`],photos_required3:[`مطلوب 3 صور لما نُفّذ مع الطالب.`,`3 photos of what was done with the student are required.`],already_done:[`هذه الشراكة نُفّذت بالفعل.`,`This partnership has already been carried out.`],exam_taken:[`رفع معلم آخر اختبار هذه المادة لهذا الطالب في هذا الفصل.`,`Another teacher already uploaded this subject’s exam for this student this semester.`],exam_dup:[`سبق أن رفعت اختبار هذه المادة لهذا الصف والشعبة في هذا الفصل. استخدم «إعادة رفع الاختبار» من سجل الاختبارات.`,`You already uploaded this subject’s exam for this class and semester. Use “Re-upload exam” in the exam log.`],exam_missing:[`هذا الاختبار غير موجود.`,`This exam no longer exists.`],not_revision:[`إعادة الرفع متاحة فقط بعد طلب التعديل.`,`Re-upload is only available after a revision request.`],comment_required:[`اكتب الملاحظات والتعديلات المطلوبة قبل الإرسال.`,`Write the required comments and changes before sending.`],file_type:[`نوع الملف غير مدعوم أو أن محتواه لا يطابق نوعه.`,`The file type is not supported, or its content does not match its type.`],file_large:[`حجم الملف أكبر من الحد المسموح (20 ميجابايت).`,`The file is larger than the 20 MB limit.`],file_empty:[`الملف فارغ.`,`The file is empty.`],file_missing:[`الملف غير متاح حاليًا.`,`The file is not available right now.`],file_incomplete:[`لم يكتمل رفع الملف. حاول مرة أخرى.`,`The upload did not finish. Try again.`],teacher_dup:[`هذا الاسم موجود في القائمة.`,`This name is already in the list.`],student_missing:[`الطالب غير موجود.`,`The student was not found.`],survey_done:[`سبق إرسال الاستبيان لهذا الفصل.`,`The survey was already sent for this semester.`],survey_closed:[`استبيان هذا الفصل غير متاح حاليًا.`,`This semester’s survey is not open.`],survey_incomplete:[`أجب عن جميع الأسئلة قبل الإرسال.`,`Answer every question before sending.`],already_approved:[`سبق اعتماد هذه المشاركة.`,`This submission was already approved.`],sped_not_configured:[`لم تُضبط كلمة مرور معلم التربية الخاصة على الخادم بعد (SPED_PASSWORD).`,`The special education password has not been set on the server yet (SPED_PASSWORD).`],photos_required:[`مطلوب صورتان لإرسال النشاط.`,`2 photos are required to send the activity.`],pdf_unavailable:[`تعذّر إنشاء ملف PDF على الخادم: لا يتوفر متصفح للطباعة.`,`The PDF could not be created on the server: no browser is available for printing.`],sped_pw_setup:[`اختر كلمة مرور من 6 أحرف على الأقل.`,`Choose a password of at least 6 characters.`],sped_pw_missing:[`لم تُحدَّد كلمة مرور معلمي التربية الخاصة بعد.`,`The special education password has not been set yet.`],quota_exceeded:[`امتلأت مساحة التخزين. احذف بعض البيانات أو الملفات القديمة.`,`Storage is full. Remove some old data or files.`],confirm_word:[`اكتب كلمة «حذف» أو DELETE للتأكيد.`,`Type DELETE (or «حذف») to confirm.`],read_only:[`صلاحيتك على هذه الصفحة للقراءة فقط. اطلب من مالك المنصة صلاحية «مساهم».`,`You have read-only access to this page. Ask the platform owner for Contributor access.`],unauthorized:[`انتهت الجلسة. سجّل الدخول من جديد.`,`Your session ended. Please sign in again.`]};function Re(){O=null,f.del(`session`),mt=null,Be=``,Se.forEach(e=>D[e]=new Map),Xt.length=0,Y(),$t(`home`),Ue()}function P(e){let t=e&&e.code,n=e instanceof Ie?e.message:t&&Le[t]?m(Le[t][0],Le[t][1]):m(`تعذّر الحفظ. تحقق من الاتصال وحاول مرة أخرى.`,`Could not save. Check your connection and try again.`);Yt(h(n),`err`),!(e instanceof Ie)&&!(t&&Le[t])&&console.error(e),t===`unauthorized`&&O&&Re()}let ze=(t,n)=>e(t,n),Be=``;function Ve(e,t){let n=JSON.stringify(e.cols);if(n===Be)return!1;Be=n;for(let t of Se){let n=new Map;(e.cols[t]||[]).forEach(e=>n.set(e.id,e)),D[t]=n,Ce[t]=!0}return O&&O.role===`p`&&!O.name&&Fe()[0]&&(O.name=m(`ولي أمر `,`Parent of `)+Fe()[0].name,f.set(`session`,O)),ht(t),!0}async function He(e){if(O)try{let t=await ze(`sync`);Oe=!1,Ve(t,e)&&Qt()}catch(e){e&&e.code===`unauthorized`?Re():Ce.students||(Oe=!0,Q())}}async function F(e,t){let n=await ze(e,t);return await He(),n}async function Ue(){try{let e=await ze(`publicInfo`);if(O)return;let t=new Map;e.teachers.forEach(e=>t.set(e.id,e)),D.teachers=t,Ce.teachers=!0,D.settings=new Map([[`main`,{id:`main`,...e.settings}]]),Qt()}catch{}}function We(){setInterval(()=>{O&&document.visibilityState!==`hidden`&&He()},e.pollMs||5e3),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&He()}),window.addEventListener(`focus`,()=>He())}let Ge={pdf:`application/pdf`,png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,webp:`image/webp`,docx:`application/vnd.openxmlformats-officedocument.wordprocessingml.document`,pptx:`application/vnd.openxmlformats-officedocument.presentationml.presentation`,xlsx:`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`},Ke=e=>[`png`,`jpg`,`jpeg`,`webp`].includes(e.ext),qe=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(`,`)[1]),r.onerror=n,r.readAsDataURL(e)});async function Je(t,n,r){let i=(t.name.split(`.`).pop()||``).toLowerCase();if(!n.includes(i))throw new Ie(m(`نوع الملف غير مدعوم. الأنواع المسموحة: `,`File type not supported. Allowed types: `)+n.join(`، `).toUpperCase());if(!t.size)throw new Ie(m(`الملف فارغ.`,`The file is empty.`));if(t.size>20971520)throw new Ie(m(`حجم الملف أكبر من الحد المسموح (20 ميجابايت).`,`The file is larger than the 20 MB limit.`));if(e.storeFile)return e.storeFile(t,r);let a=await ze(`fileBegin`,{name:t.name,size:t.size,kind:r});for(let e=0;e<a.parts;e++)await ze(`fileChunk`,{id:a.id,i:e,b64:await qe(t.slice(e*a.chunk,(e+1)*a.chunk))});return a.id}async function Ye(t,n){if(t.removed)throw Error(`removed`);if(e.getBlob)return e.getBlob(t);let r=[];for(let e=0;e<t.n;e++){let i=await ze(`fileGet`,{id:t.ref,i:e,...n?{dl:!0}:{}}),a=atob(i.b64),o=new Uint8Array(a.length);for(let e=0;e<a.length;e++)o[e]=a.charCodeAt(e);r.push(o)}return new Blob(r,{type:Ge[t.ext]||`application/octet-stream`})}async function Xe(e,t){if(we)try{await we.save({filename:e,data:t})}catch(e){(!e||e.code!==`declined`)&&Yt(m(`تعذّر تنزيل الملف في هذا العرض.`,`The file could not be downloaded in this view.`),`err`)}else try{let n=document.createElement(`a`);n.href=URL.createObjectURL(t instanceof Blob?t:new Blob([t])),n.download=e,document.body.appendChild(n),n.click(),n.remove()}catch{Yt(m(`تعذّر تنزيل الملف.`,`The file could not be downloaded.`),`err`)}}async function Ze(e){if(e.removed)return K(`حُذف هذا الملف لتوفير المساحة، وبقي سجله.`,`This file was removed to save space; its record is kept.`);Yt(m(`جارٍ تجهيز الملف…`,`Preparing the file…`));try{await Xe(e.name,await Ye(e,!0))}catch{Yt(m(`الملف غير متاح حاليًا.`,`The file is not available right now.`),`err`)}}async function Qe(e,t){let n=e=>{let n=document.getElementById(t);return n&&(n.innerHTML=e),n};if(e.removed)n(`<p class="mut">${m(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</p>`);else{n(`<p class="mut">${m(`جارٍ تحميل الملف…`,`Loading the file…`)}</p>`);try{if(Ke(e)&&e.kind===`asset`){n(`<img alt="" src="/_blob/${h(e.ref)}">`);return}let r=await Ye(e);if(Ke(e)){let t=n(`<img alt="">`);t&&(t.firstChild.src=`data:`+Ge[e.ext]+`;base64,`+await qe(r));return}if(e.ext===`pdf`&&window.pdfjsLib){try{window.pdfjsLib.GlobalWorkerOptions.workerSrc=`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`}catch{}let e=await window.pdfjsLib.getDocument({data:await r.arrayBuffer()}).promise,i=n(``);if(!i)return;let a=Math.min(e.numPages,40);for(let n=1;n<=a;n++){let r=await e.getPage(n),a=r.getViewport({scale:1.5}),o=document.createElement(`canvas`);if(o.width=a.width,o.height=a.height,!document.getElementById(t))return;i.appendChild(o),await r.render({canvasContext:o.getContext(`2d`),viewport:a}).promise}e.numPages>a&&i.insertAdjacentHTML(`beforeend`,`<p class="mut">${m(`عُرضت أول 40 صفحة. نزّل الملف لعرضه كاملًا.`,`First 40 pages shown. Download the file to see all of it.`)}</p>`);return}if(e.ext===`docx`&&window.mammoth){let e=await window.mammoth.extractRawText({arrayBuffer:await r.arrayBuffer()}),t=n(`<p class="mut sm">${m(`معاينة نصية لملف Word. نزّل الملف لمشاهدة التنسيق والصور.`,`Text preview of the Word file. Download it to see layout and images.`)}</p><pre></pre>`);t&&(t.querySelector(`pre`).textContent=e.value||``);return}n(`<p class="mut">${m(`المعاينة غير متاحة لهذا الملف هنا. استخدم زر التنزيل.`,`Preview is not available for this file here. Use the download button.`)}</p>`)}catch{n(`<p class="mut">${m(`تعذّر عرض الملف. جرّب تنزيله.`,`The file could not be displayed. Try downloading it.`)}</p>`)}}}function $e(e){return new Promise(t=>{let n=new Image,r=URL.createObjectURL(e);n.onload=()=>{let i=Math.min(1,1400/Math.max(n.width,n.height)),a=document.createElement(`canvas`);a.width=Math.round(n.width*i),a.height=Math.round(n.height*i),a.getContext(`2d`).drawImage(n,0,0,a.width,a.height),URL.revokeObjectURL(r),a.toBlob(n=>t(n?new File([n],e.name.replace(/\.\w+$/,``)+`.jpg`,{type:`image/jpeg`}):e),`image/jpeg`,.82)},n.onerror=()=>{URL.revokeObjectURL(r),t(e)},n.src=r})}let et=null;function tt(){try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;et||=new e,et.state===`suspended`&&et.resume()}catch{}}function nt(e){if(!ke.sound)return;tt();let t=et;if(t)for(let n=0;n<e;n++)[880,1318.5].forEach((e,r)=>{let i=t.currentTime+n*.7+r*.18,a=t.createOscillator(),o=t.createGain();a.type=`sine`,a.frequency.value=e,o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.35,i+.02),o.gain.exponentialRampToValueAtTime(1e-4,i+.45),a.connect(o).connect(t.destination),a.start(i),a.stop(i+.5)})}function rt(e){ke.voice&&e&&(Te?Te.speak(e,{language:p}).catch(()=>it(e)):it(e))}function it(e){try{if(!(`speechSynthesis`in window))return;let t=new SpeechSynthesisUtterance(e);t.lang=p===`ar`?`ar-SA`:`en-GB`,t.rate=.95,window.speechSynthesis.cancel(),window.speechSynthesis.speak(t)}catch{}}let at={radio:[`إذاعة مدرسية`,`School radio`,`blue`],project:[`مشروع`,`Project`,`violet`],support:[`حصة دعم`,`Support lesson`,`green`],competition:[`مسابقة (داخلية أو خارجية)`,`Competition (internal or external)`,`amber`],trip:[`رحلة`,`Trip`,`orange`],exhibition:[`معرض`,`Exhibition`,`blue`],event:[`فعالية`,`Event`,`green`],other:[`أخرى`,`Other`,`gray`]},ot={new:[`بانتظار موافقة التربية الخاصة`,`Awaiting special education approval`,`amber`],approved:[`معتمدة — بانتظار التنفيذ`,`Approved — to be carried out`,`blue`],declined:[`معتذر عنها`,`Declined`,`red`],done:[`منفذة`,`Carried out`,`green`]},st={radio:`snd`,project:`form`,support:`hand`,competition:`award`,trip:`out`,exhibition:`eye`,event:`heart`,other:`plus`},ct=(e,t)=>e===`other`?t||w(at,`other`):w(at,e)+(t?` — `+t:``);function lt(e){let t=e.p||{},n=t.subject?b(t.subject):``,r=t.sem?S(t.sem):``,i=t.grade?x(t.grade,t.section):``,a=t.teacher||e.by||``,o=t.student?N(t.student):``,s=t.pt?ct(t.pt,t.title):``;switch(e.type){case`part_new`:return[m(`طلب شراكة جديد`,`New partnership request`),m(`${a} يطلب مشاركة ${o} في: ${s} — ${g(t.date)}`,`${a} asks for ${o} to take part in: ${s} — ${g(t.date)}`)];case`part_cancel`:return[m(`سحب طلب شراكة`,`Partnership request withdrawn`),m(`سحب ${a} طلب مشاركة ${o} في: ${s}`,`${a} withdrew the request for ${o}: ${s}`)];case`part_status`:return[m(`تحديث على طلب الشراكة`,`Update on your partnership request`),m(`${s} — ${o}: ${w(ot,t.status)}${t.comment?` — `+t.comment:``}`,`${s} — ${o}: ${w(ot,t.status)}${t.comment?` — `+t.comment:``}`)];case`part_done`:return O&&O.role===`p`?[m(`مشاركة جديدة لابنك`,`Your child took part`),m(`شارك ${o} في: ${s} — ${g(t.date)}. اطّلع على الصور في «مشاركات ابني».`,`${o} took part in: ${s} — ${g(t.date)}. See the photos under “My child’s participation”.`)]:[m(`تنفيذ شراكة`,`Partnership carried out`),m(`نفّذ ${a} مشاركة ${o} في: ${s} ورفع الصور`,`${a} carried out ${o}’s participation in: ${s} and uploaded the photos`)];case`loan_new`:return[m(`طلب استعارة أدوات`,`Tool loan request`),m(`${a} يطلب استعارة ${t.n} أداة من ${g(t.from)} إلى ${g(t.to)}${o?` — `+o:``}`,`${a} asks to borrow ${t.n} tool(s) from ${g(t.from)} to ${g(t.to)}${o?` — `+o:``}`)];case`loan_cancel`:return[m(`سحب طلب استعارة`,`Loan request withdrawn`),m(`سحب ${a} طلب استعارة ${t.n} أداة (${g(t.from)})`,`${a} withdrew the request for ${t.n} tool(s) (${g(t.from)})`)];case`loan_status`:return[m(`تحديث على طلب الاستعارة`,`Update on your loan request`),m(`استعارة ${t.n} أداة (${g(t.from)} — ${g(t.to)}): ${w(Ar,t.status)}${t.status===`approved`?`. استلم الأدوات من التربية الخاصة.`:``}${t.comment?` — `+t.comment:``}`,`Loan of ${t.n} tool(s) (${g(t.from)} — ${g(t.to)}): ${w(Ar,t.status)}${t.status===`approved`?`. Collect the tools from special education.`:``}${t.comment?` — `+t.comment:``}`)];case`loan_returned`:return[m(`تم تسجيل إرجاع الأدوات`,`Tool return recorded`),t.ok?m(`أُرجعت الأدوات سليمة. شكرًا لك.`,`The tools were returned in good condition. Thank you.`):m(`أُرجعت الأدوات مع ملاحظة: `,`The tools were returned with a note: `)+(t.comment||``)];case`loan_doc`:return O&&O.role===`p`?[m(`استخدم ابنك أداة تعليمية`,`Your child used a learning tool`),m(`استخدم ${o} مع ${a}: ${t.tools}. اطّلع على الصور في «مشاركات ابني».`,`${o} used with ${a}: ${t.tools}. See the photos under “My child’s participation”.`)]:[m(`توثيق استخدام أدوات`,`Tool use documented`),m(`وثّق ${a} استخدام: ${t.tools}${o?` مع `+o:``}`,`${a} documented the use of: ${t.tools}${o?` with `+o:``}`)];case`loan_late`:return O&&O.role===`t`?[m(`تأخرت في إرجاع الأدوات`,`Your borrowed tools are overdue`),m(`كان موعد إرجاع ${t.n} أداة ${g(t.to)}. أرجعها إلى التربية الخاصة في أقرب وقت.`,`${t.n} tool(s) were due back on ${g(t.to)}. Please return them to special education soon.`)]:[m(`تأخر إرجاع أدوات`,`Tools overdue`),m(`${a} لم يُرجع ${t.n} أداة، وكان موعد الإرجاع ${g(t.to)}`,`${a} has not returned ${t.n} tool(s), due ${g(t.to)}`)];case`sched_new`:return[m(`جدولة اختبار جديدة`,`New exam schedule`),m(`${a} جدول ${C(t.xt)} في ${n} — ${i} بتاريخ ${g(t.date)}`,`${a} scheduled ${C(t.xt)} in ${n} — ${i} on ${g(t.date)}`)];case`sched_edit`:return[m(`تعديل على جدولة اختبار`,`Exam schedule edited`),m(`عدّل ${a} جدولة ${C(t.xt)} في ${n} — ${i}، التاريخ ${g(t.date)}`,`${a} edited the schedule for ${C(t.xt)} in ${n} — ${i}, date ${g(t.date)}`)];case`sched_del`:return[m(`حذف جدولة اختبار`,`Exam schedule deleted`),m(`حذف ${a} جدولة ${C(t.xt)} في ${n} — ${i} بتاريخ ${g(t.date)}`,`${a} deleted the schedule for ${C(t.xt)} in ${n} — ${i} on ${g(t.date)}`)];case`sched_status`:return[m(`تحديث على جدولتك`,`Update on your schedule`),m(`${C(t.xt)} في ${n} — ${i}: ${w(ge,t.status)}`,`${C(t.xt)} in ${n} — ${i}: ${w(ge,t.status)}`)];case`exam_new`:return[m(`اختبار نهاية فصل جديد`,`New end-of-semester exam`),m(`رفع ${a} اختبار ${n} — ${r} — ${i}`,`${a} uploaded the ${n} exam — ${r} — ${i}`)];case`exam_reup`:return[m(`نسخة معدلة من اختبار`,`Revised exam uploaded`),m(`أعاد ${a} رفع اختبار ${n} — ${r} — ${i} بعد التعديل`,`${a} re-uploaded the ${n} exam — ${r} — ${i} after revision`)];case`exam_status`:return[m(`تحديث على اختبارك`,`Update on your exam`),m(`اختبار ${n} — ${r} — ${i}: ${w(he,t.status)}`,`${n} exam — ${r} — ${i}: ${w(he,t.status)}`)+(t.comment?m(` — الملاحظات: `,` — Comments: `)+t.comment:``)];case`exam_deleted`:return[m(`حُذف اختبارك`,`Your exam was removed`),m(`حذف معلم التربية الخاصة اختبار ${n} — ${r} — ${i}`,`The special education teacher removed the ${n} exam — ${r} — ${i}`)];case`memo_new`:return[m(`مذكرة مراجعة جديدة`,`New review notes`),m(`رفع ${a} مذكرة ${n} للطالب ${o}${r?` — `+r:``}`,`${a} uploaded ${n} notes for ${o}${r?` — `+r:``}`)];case`memo_ok`:return[m(`مذكرة مراجعة جديدة لابنك`,`New review notes for your child`),m(`أتيحت مذكرة ${n} للطالب ${o}${r?` — `+r:``}`,`${n} notes are now available for ${o}${r?` — `+r:``}`)];case`req_new`:return[m(`طلب دعم فوري`,`Instant support request`),m(`${w(_e,t.rt)} للطالب ${o} من ${a}`,`${w(_e,t.rt)} for ${o} from ${a}`)+(t.note?` — `+t.note:``)];case`req_status`:return[m(`تحديث على طلب الدعم`,`Update on your support request`),m(`${w(_e,t.rt)} — ${o}: ${w(ve,t.status)}`,`${w(_e,t.rt)} — ${o}: ${w(ve,t.status)}`)];case`act_new`:return[m(`نشاط أسري جديد`,`New family activity`),m(`أُضيف نشاط «${t.title}» — آخر موعد ${g(t.due)}`,`Activity “${t.title}” was added — due ${g(t.due)}`)];case`survey_open`:return[m(`استبيان الرضا متاح`,`Satisfaction survey is open`),m(`استبيان ${r} متاح الآن للإجابة`,`The ${r} survey is now open`)];case`remind`:return[m(`تذكير`,`Reminder`),m(`لديك أنشطة أو استبيان لم تُستكمل بعد. نشكر تعاونكم.`,`You have activities or a survey still to complete. Thank you for your cooperation.`)];case`act_sub`:return[m(`مشاركة نشاط جديدة`,`New activity submission`),m(`أرسل ولي أمر الطالب ${o} صور نشاط «${t.title}»`,`The parent of ${o} sent photos for “${t.title}”`)];case`survey_done`:return[m(`استبيان مكتمل`,`Survey completed`),m(`أكمل ولي أمر الطالب ${o} استبيان ${r}`,`The parent of ${o} completed the ${r} survey`)];case`act_rev`:return[t.status===`approved`?m(`تم اعتماد مشاركتك`,`Your submission was approved`):m(`مطلوب استكمال النشاط`,`Activity needs completing`),m(`نشاط «${t.title}»`,`Activity “${t.title}”`)+(t.note?` — `+t.note:``)]}return[e.type,``]}let ut=e=>!!O&&(O.role===`s`&&e.to===`sped`||O.role===`t`&&e.to===`t:`+O.name||O.role===`p`&&Fe().some(t=>e.to===`p:`+t.id)),dt=()=>[...D.notifs.values()].filter(ut).sort((e,t)=>e.at<t.at?1:-1),ft=()=>`read.`+(O?O.role+`.`+(O.name||O.code):``),pt=()=>{let e=f.get(ft(),``);return dt().filter(t=>t.at>e).length},mt=null;function ht(e){let t=dt();if(e||!mt){mt=new Set(t.map(e=>e.id));return}let n=t.filter(e=>!mt.has(e.id));if(n.forEach(e=>mt.add(e.id)),!n.length)return;nt(n.some(e=>[`exam_new`,`exam_reup`,`req_new`,`memo_new`].includes(e.type))?2:1),n.slice(0,3).forEach(e=>{let[t,n]=lt(e);Yt(`<b>${h(t)}</b><br>${h(n)}`,``,()=>gt(e.id),9e3)});let[r,i]=lt(n[0]);rt(r+`. `+i);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch{}Promise.resolve().then(()=>te(r,i,`/`)).catch(()=>{})}function gt(e){let t=D.notifs.get(e);k.drop=!1,t&&t.link?($t(t.link.view,t.link.view===`memos`&&t.p&&t.p.sem?{sem:+t.p.sem,semView:`memos`}:null),t.link.open&&L[t.link.open]&&L[t.link.open]({id:t.link.id})):Q()}let _t=e=>D.xrev.get(e);function I(e){return t(e,_t(e.id))}let vt=e=>e.versions[e.versions.length-1];function yt(e,t){return n(D.exams.values(),e,t)}let bt=(e,t,n)=>D.reqs.get(`${t}_${n}_${e}`),xt=(e,t,n)=>(bt(e,t,n)||{}).subjects||[];function St(e,t,n,i){return r(e,t,n,i,D.exams.values(),_t)}function Ct(e,t,n){return i(e,t,n,xt(e.id,t,n),D.exams.values(),_t)}let wt=e=>a(e,M(),xt),Tt=(e,t,n,r)=>((bt(e.id,n,r)||{}).teachers||{})[t]||``,Et=e=>(D.sstat.get(e.id)||{}).status||`new`,Dt=e=>(D.rstat.get(e.id)||{}).status||`new`,Ot=(e,t,n)=>[...D.acts.values()].filter(r=>r.active!==!1&&r.year===t&&+r.sem==+n&&(r.targets===`all`||(r.targets||[]).includes(e))).sort((e,t)=>e.at<t.at?-1:1);function kt(e,t){let n=e.id+`_`+t,r=D.psub.get(n),i=D.arev.get(n);return r?i&&i.at>r.at?i.status:`sent`:`none`}let At={none:[`لم يُرسل`,`Not sent`,`gray`],sent:[`تم الإرسال — بانتظار المراجعة`,`Sent — awaiting review`,`blue`],approved:[`معتمد`,`Approved`,`green`],more:[`مطلوب استكمال`,`Needs completing`,`red`]};function jt(e,t,n){let r=Ot(e,t,n),i=r.filter(t=>kt(t,e)===`approved`).length;return{total:r.length,ok:i,sent:r.filter(t=>kt(t,e)!==`none`).length,pct:r.length?Math.round(i/r.length*100):0}}let Mt=(e,t)=>D.surveys.get(`${e}_${t}`),Nt=(e,t)=>!e.targets||e.targets===`all`||e.targets.includes(String(t));function Pt(e,t,n){let r=Mt(t,n);if(!r||!Nt(r,e))return`na`;let i=r.id+`_`+e,a=D.pans.get(i),o=D.sopen.get(i);return a&&!(o&&o.at>a.at)?`done`:!r.open||r.openDate&&r.openDate>re().slice(0,10)?`closed`:`open`}let L={},R={t:{},s:{},p:{}},z=(e,t)=>k.f[e]==null?t??``:k.f[e],Ft=(e,t,n)=>`<option value="${h(e)}"${String(n)===String(e)?` selected`:``}>${h(t)}</option>`;function It(e,t,n){n||={};let r=n.val==null?z(e):n.val;return`<select data-f="${e}"${n.re?` data-re="1"`:``}>${n.ph===!1?``:`<option value="">${h(n.ph||m(`اختر…`,`Choose…`))}</option>`}${t.map(([e,t])=>Ft(e,t,r)).join(``)}</select>`}let B=(e,t,n)=>`<label class="f ${n||``}"><span>${h(e)}</span>${t}</label>`,Lt=(e,t,n)=>`<input type="${t||`text`}" data-f="${e}" value="${h(z(e))}" placeholder="${h(n||``)}">`,Rt=(e,t)=>`<textarea data-f="${e}" placeholder="${h(t||``)}">${h(z(e))}</textarea>`,V={subj:()=>y.map(e=>[e,b(e)]),grade:()=>oe.map((e,t)=>[t+1,fe(t+1)]),sec:()=>[1,2,3,4].map(e=>[e,m(`شعبة `+e,`Section `+e)]),per:()=>se.map((e,t)=>[t+1,pe(t+1)]),sem:()=>[1,2,3].map(e=>[e,S(e)]),year:()=>ce.map(e=>[e,e]),xt:()=>[`f1`,`f2`,`other`].map(e=>[e,C(e)]),teach:()=>Me().map(e=>[e.name,e.name+(e.subject?` — `+ue(e.subject):``)]),stu:()=>M().map(e=>[e.id,e.name])},H=(e,t,n)=>t.length?`<div class="tw"><table><thead><tr>${e.map(e=>`<th>${h(e)}</th>`).join(``)}</tr></thead><tbody>${t.map(e=>`<tr>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}</tbody></table></div>`:`<div class="empty">${h(n||m(`لا توجد بيانات بعد.`,`Nothing here yet.`))}</div>`,U=(e,t,n)=>(n||={},`<button class="btn ${n.cls||``}" data-act="${e}"${Object.entries(n.d||{}).map(([e,t])=>` data-${e}="${h(t)}"`).join(``)}${n.dis?` disabled`:``}>${n.ic?E(n.ic):``}${h(t)}</button>`),zt=(e,t,n)=>`<div class="filebox"><label class="btn">${E(`up`)}${m(`اختيار ملف`,`Choose file`)}<input type="file" data-file="${e}" accept="${t}" hidden></label><span class="sm ${k.files[e]?`b`:`mut`}">${k.files[e]?h(k.files[e].name)+` (`+v(k.files[e].size)+`)`:h(n)}</span></div>`,Bt=e=>`<div class="row"><label class="row sm"><span class="mut">${m(`العام الدراسي`,`Academic year`)}</span><select data-v="year" style="width:auto">${ce.map(e=>Ft(e,e,A())).join(``)}</select></label>${e?`<label class="row sm"><span class="mut">${m(`الفصل`,`Semester`)}</span><select data-v="sem" style="width:auto">${[1,2,3].map(e=>Ft(e,S(e),j())).join(``)}</select></label>`:``}</div>`,Vt=[`blue`,`green`,`amber`],Ht=()=>k.semView===k.view,Ut=(e,t)=>`${W(e[0],e[1],m(`اختر الفصل الدراسي أولاً.`,`Choose the semester first.`))}${Bt()}
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:6px">${[1,2,3].map(e=>{let n=Vt[e-1],r=e===je()&&A()===Ae();return`<button data-act="semPick" data-val="${e}" style="cursor:pointer;text-align:center;border:0;border-radius:16px;padding:26px 14px;background:var(--${n}-b);color:var(--${n});border-top:6px solid var(--${n});font:inherit;display:flex;flex-direction:column;align-items:center;gap:8px;min-height:150px;justify-content:center"><span style="font-size:2.4rem;font-weight:800;line-height:1">${e}</span><span style="font-size:1.25rem;font-weight:700">${h(S(e))}</span>${r?`<span class="bd c-${n}" style="border:1px solid currentColor">${m(`الفصل الحالي`,`Current semester`)}</span>`:``}<span class="sm" style="color:var(--ink);opacity:.75">${t}</span></button>`}).join(``)}</div>`,Wt=()=>{let e=j(),t=Vt[e-1];return`<div class="row sp" style="background:var(--${t}-b);color:var(--${t});border-inline-start:6px solid var(--${t});border-radius:12px;padding:10px 14px;margin-bottom:10px"><span style="font-size:1.15rem;font-weight:800">${h(S(e))} — ${h(A())}</span>${U(`semBack`,m(`تغيير الفصل الدراسي`,`Change semester`),{cls:`s`})}</div>`};L.semPick=e=>{k.sem=+e.val,k.semView=k.view,Q(),window.scrollTo(0,0)},L.semBack=()=>{k.semView=null,Q(),window.scrollTo(0,0)};let Gt=()=>`<div class="tabs">${[1,2,3].map(e=>`<button class="tab ${j()===e?`on`:``}" data-act="setv" data-k="sem" data-val="${e}">${m(`الفصل الدراسي ${oe[e-1]} | ${[`First`,`Second`,`Third`][e-1]} Semester`,`${[`First`,`Second`,`Third`][e-1]} Semester | الفصل الدراسي ${oe[e-1]}`)}</button>`).join(``)}</div>`,Kt=e=>`<div class="pipe">${e.map(([e,t,n,r])=>`<button class="pp ${r&&r.on?`on`:``}" style="--k:var(--${n||`line`})" data-act="${r&&r.act||`go`}"${Object.entries(r||{}).filter(([e])=>e!==`on`&&e!==`act`).map(([e,t])=>` data-${e}="${h(t)}"`).join(``)}><b>${e}</b><span>${h(t)}</span></button>`).join(``)}</div>`,qt=e=>String(e).split(` | `)[0],W=(e,t,n)=>`<div><h1>${h(qt(m(e,t)))}</h1>${n?`<p class="mut">${h(n)}</p>`:``}</div>`,Jt=(e,t)=>`<span class="row sm" style="gap:6px">${E(`file`)}<span class="b">${h(e.name)}</span><span class="mut">${v(e.size)}</span>${e.removed?`<span class="bd c-gray">${m(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</span>`:``}${t||``}</span>`;function Yt(e,t,n,r){let i=document.createElement(`div`);i.className=`toast `+(t||``),i.setAttribute(`role`,t===`err`?`alert`:`status`),i.innerHTML=e,i.onclick=()=>{i.remove(),n&&n()},d(`#toasts`).appendChild(i),setTimeout(()=>i.remove(),r||(t===`err`?7e3:4500))}let G=(e,t)=>Yt(h(m(e,t)),`ok`),K=(e,t)=>Yt(h(m(e,t)),`err`),Xt=[];function q(e,t){Xt.push({fn:e,wide:t}),Y()}function J(){Xt.pop(),Y()}function Y(){let e=Xt[Xt.length-1],t=d(`#modal`);t.innerHTML=e?`<div class="ov" data-ov="1"><div class="md ${e.wide?`wide`:``}" role="dialog" aria-modal="true">${e.fn()}</div></div>`:``,e&&e.after&&e.after()}let X=e=>`<div class="row sp"><h2>${h(e)}</h2><button class="btn g s" data-act="close" aria-label="${m(`إغلاق`,`Close`)}">${E(`x`)}</button></div>`;function Z(e,t,n){k.askYes=t,q(()=>`${X(m(`تأكيد`,`Confirm`))}<p>${h(e)}</p><div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`askyes`,n||m(`تأكيد`,`Confirm`),{cls:`p`})}</div>`)}L.close=J,L.askyes=async()=>{let e=k.askYes;if(J(),e){try{await e()}catch(e){P(e)}Q()}};let Zt=!1;function Qt(){let e=document.activeElement;e&&d(`#app`).contains(e)&&(e.tagName===`INPUT`||e.tagName===`TEXTAREA`)&&e.type!==`checkbox`&&e.type!==`file`?Zt=!0:Q()}function $t(e,t){k.view=e,k.f={},k.files={},k.tab=null,k.st=``,k.edit=null,k.nav=!1,k.drop=!1,k.semView=null,Object.assign(k,t||{}),Q(),window.scrollTo(0,0)}function Q(){Zt=!1,document.documentElement.lang=p,document.documentElement.dir=p===`ar`?`rtl`:`ltr`,document.title=m(`دعم — قسم التربية الخاصة`,`Daam — Special Education Department`),d(`#app`).innerHTML=O?rn():hn(),en()}function en(){document.querySelectorAll(`img[data-lazy]`).forEach(async e=>{let t=k.fileReg&&k.fileReg[e.dataset.lazy];if(e.removeAttribute(`data-lazy`),t)try{e.src=`data:`+Ge[t.ext]+`;base64,`+await qe(await Ye(t))}catch{}})}let tn=()=>`<div class="lang" role="group" aria-label="${m(`اللغة`,`Language`)}"><button type="button" lang="ar" aria-pressed="${p===`ar`}" class="${p===`ar`?`on`:``}" data-act="lang" data-l="ar">العربية</button><button type="button" lang="en" aria-pressed="${p===`en`}" class="${p===`en`?`on`:``}" data-act="lang" data-l="en">English</button></div>`;L.lang=e=>{p=e.l,f.set(`lang`,p),Q(),Y()};let $={t:[[`home`,`home`,`لوحة التحكم`,`Dashboard`],[`sched`,`cal`,`جدولة الاختبارات التكوينية`,`Formative Exam Scheduling`],[`upload`,`up`,`رفع اختبارات نهاية الفصول`,`Final Exam Upload`],[`log`,`list`,`سجل الاختبارات`,`Exam Log`],[`memos`,`book`,`رفع المذكرات`,`Upload Notes`],[`support`,`hand`,`طلبات الدعم الفوري`,`Instant Support Requests`]],s:[[`home`,`home`,`لوحة التحكم`,`Dashboard`],[`support`,`hand`,`طلبات الدعم الفوري`,`Instant Support Requests`],[`incoming`,`inbox`,`جدولة الاختبارات الواردة`,`Incoming Exam Schedules`],[`reqs`,`check`,`تحديد الاختبارات المطلوبة للطلاب`,`Student Exam Requirements`],[`review`,`eye`,`مراجعة اختبارات نهاية الفصول`,`Final Exam Review`],[`memos`,`book`,`مذكرات الطلاب`,`Student Notes`],[`reports`,`chart`,`تقارير متابعة الاختبارات`,`Exam Tracking Reports`],[`archive`,`arch`,`الأرشيف الإلكتروني`,`Electronic Archive`],[`acts`,`heart`,`أنشطة أولياء الأمور`,`Parent Activities`],[`surveys`,`form`,`استبيانات رضا أولياء الأمور`,`Parent Satisfaction Surveys`],[`students`,`users`,`الطلاب وأولياء الأمور`,`Students & Parents`],[`teachers`,`users`,`المعلمون`,`Teachers`],[`settings`,`gear`,`الإعدادات`,`Settings`]],p:[[`home`,`home`,`الرئيسية`,`Home`],[`acts`,`heart`,`أنشطة أسرتي`,`My Family Activities`],[`survey`,`form`,`استبيان رضا ولي الأمر`,`Parent Satisfaction Survey`],[`memos`,`book`,`مذكرات المراجعة`,`Review Notes`],[`cert`,`award`,`شهادة الشكر والتقدير`,`Certificate of Appreciation`]]};function nn(e){return O.role===`s`?e===`support`?[...D.requests.values()].filter(e=>Dt(e)===`new`).length:e===`partner`?[...D.partners.values()].filter(e=>e.status===`new`).length:e===`lib`?[...D.loans.values()].filter(e=>e.status===`new`||Fr(e)===`late`).length:e===`incoming`?[...D.schedules.values()].filter(e=>Et(e)===`new`).length:e===`review`?yt().filter(e=>[`awaiting`,`resub`].includes(I(e))).length:e===`acts`?[...D.psub.values()].filter(e=>{let t=D.acts.get(e.actId);return t&&kt(t,e.studentId)===`sent`}).length:0:0}function rn(){let e=O.role,t=R[e][k.view]||R[e].home,n=pt(),r=e===`t`?m(`معلم التعليم العام`,`General education teacher`):e===`s`?m(`معلم التربية الخاصة`,`Special education teacher`):m(`ولي الأمر`,`Parent`),i;if(!Ce.students||!Ce.settings)i=`<div class="empty">${Oe?m(`تعذّر الوصول إلى البيانات حتى الآن. سيُعاد المحاولة تلقائيًا.`,`The data cannot be reached yet. Retrying automatically.`):m(`جارٍ تحميل البيانات…`,`Loading data…`)}</div>`;else try{i=t()}catch(e){console.error(e),i=`<div class="empty">${m(`حدث خطأ في عرض هذه الصفحة.`,`This page could not be displayed.`)}</div>`}return`<div class="shell">
  <aside class="side ${k.nav?`open`:``}"><div class="brandx"><div class="bx-mark" aria-hidden="true">دعم</div><div><div class="bx-t">${m(`مجمع زايد التعليمي`,`Zayed Education Complex`)}</div><div class="bx-t2">${m(`سهيلة`,`Suhaila`)}</div><div class="bx-s">${m(`قسم التربية الخاصة`,`Special Education Department`)}</div></div></div>
  <div class="dept">${m(`منصة دعم`,`Daam Platform`)}<small>${h(r)}</small></div>
  ${$[e].map(([e,t,n,r])=>{let i=nn(e);return`<button class="nv ${k.view===e?`on`:``}" data-act="go" data-view="${e}">${E(t)}<span>${h(m(n,r))}</span>${i?`<em>${i}</em>`:``}</button>`}).join(``)}
  <div style="margin-top:auto;padding-top:14px">${U(`logout`,m(`تسجيل الخروج`,`Sign out`),{cls:`g`,ic:`out`})}</div></aside>
  ${k.nav?`<div class="scrim" data-act="nav"></div>`:``}
  <div><header class="top"><button class="btn g s burger" data-act="nav" aria-label="${m(`القائمة`,`Menu`)}">${E(`menu`)}</button>
  <div class="grow"><div class="b" style="line-height:1.3">${h(O.name)}</div><div class="xs mut">${h(r)}${De?` — `+m(`وضع محلي: البيانات لا تُحفظ`,`local mode: data is not saved`):``}</div></div>
  ${tn()}<button class="btn g s" data-act="sound" title="${m(`الصوت والنطق`,`Sound and voice`)}" aria-label="${m(`الصوت والنطق`,`Sound and voice`)}">${E(ke.sound?`snd`:`mute`)}</button>
  <button class="btn g s bell" data-act="drop" aria-label="${m(`الإشعارات`,`Notifications`)}">${E(`bell`)}${n?`<em>${n}</em>`:``}</button>
  ${k.drop?`<div class="drop">${an(30)||`<p class="mut" style="padding:16px">${m(`لا توجد إشعارات.`,`No notifications.`)}</p>`}</div>`:``}</header>
  <main class="main">${i}</main></div></div>`}function an(e){let t=k.readAt||f.get(ft(),``);return dt().slice(0,e).map(e=>{let[n,r]=lt(e);return`<button class="ni ${e.at>t?`un`:``}" data-act="notif" data-id="${e.id}"><span class="b sm">${h(n)}</span><br><span class="sm">${h(r)}</span><br><span class="xs mut">${_(e.at)}</span></button>`}).join(``)}L.go=e=>$t(e.view,e.st?{st:e.st}:null),L.nav=()=>{k.nav=!k.nav,Q()},L.drop=()=>{k.drop=!k.drop,k.drop&&(k.readAt=f.get(ft(),``),f.set(ft(),re())),Q()},L.notif=e=>gt(e.id),L.sound=()=>{tt(),ke.sound||Promise.resolve().then(()=>ee()).catch(()=>{}),ke.sound=!ke.sound,ke.voice=ke.sound,f.set(`prefs`,ke),ke.sound?(nt(1),G(`تم تشغيل التنبيه الصوتي والنطق.`,`Sound and voice alerts are on.`)):G(`تم إيقاف الصوت والنطق.`,`Sound and voice alerts are off.`),Q()},L.setv=e=>{k[e.k]=e.val,k.edit=null,Q()},L.logout=async()=>{try{await ze(`logout`)}catch{}Re()},L.dl=()=>{k.pv&&Ze(k.pv)},L.viewfile=e=>{let t=k.fileReg&&k.fileReg[e.k];t&&cn(t)};function on(e){k.fileReg=k.fileReg||{};let t=e.ref;return k.fileReg[t]=e,t}let sn=e=>{if(e.removed)return`<span class="bd c-gray">${m(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</span>`;let t=on(e);return`${U(`viewfile`,m(`معاينة`,`Preview`),{cls:`s`,ic:`eye`,d:{k:t}})}${U(`dlfile`,m(`تنزيل`,`Download`),{cls:`s`,ic:`dl`,d:{k:t}})}`};L.dlfile=e=>{let t=k.fileReg&&k.fileReg[e.k];t&&Ze(t)};function cn(e){k.pv=e,q(()=>`${X(e.name)}<div class="pv" id="pv"></div><div class="row" style="justify-content:flex-end">${U(`dl`,m(`تنزيل الملف`,`Download file`),{ic:`dl`})}</div>`,!0),Qe(e,`pv`)}let ln=[[`t`,`blue`,`book`,`معلم تعليم عام`,`General teacher`],[`s`,`pri`,`heart`,`تربية خاصة`,`Special education`],[`p`,`gold`,`users`,`ولي أمر`,`Parent`]],un=()=>[`t`,`s`,`p`].includes(k.lrole)?k.lrole:k.lrole=f.get(`lrole`,`t`);L.lrole=e=>{k.lrole=e.r,f.set(`lrole`,e.r),Q();let t=d(`.rtabs [data-r="`+e.r+`"]`);t&&t.focus()};let dn=()=>{let e=de(z(`tq`));return e?Me().filter(t=>{let n=de(t.name);return n.split(` `).some(t=>t.startsWith(e))||n.includes(e)||de(ue(t.subject)).includes(e)||de(t.subject).includes(e)}).slice(0,8):[]},fn=()=>{if(!z(`tq`).trim())return``;if(!Ce.teachers)return`<p class="xs mut">${m(`جارٍ تحميل الأسماء…`,`Loading names…`)}</p>`;let e=dn();return e.length?e.map(e=>`<button type="button" class="tres" data-act="tpick" data-n="${h(e.name)}"><span>${h(e.name)}</span>${e.subject?`<span class="chip">${h(ue(e.subject))}</span>`:``}</button>`).join(``):`<p class="xs mut">${m(`لا يوجد اسم مطابق. جرّب جزءًا آخر من الاسم، أو اختر «اسمي غير موجود».`,`No matching name. Try another part of the name, or choose “My name is not listed”.`)}</p>`};L.tpick=e=>{k.f.tname=e.n,k.f.tq=``,Q();let t=d(`[data-f="tcode"]`);t&&t.focus()},L.tunpick=()=>{k.f.tname=``,k.f.tname2=``,Q();let e=d(`[data-f="tq"]`);e&&e.focus()},L.tother=()=>{k.f.tname=`__other`,k.f.tq=``,Q();let e=d(`[data-f="tname2"]`);e&&e.focus()};function pn(){let e=z(`tname`),t=e&&e!==`__other`?Me().find(t=>t.name===e):null;return e===`__other`?`${B(m(`اكتب اسمك الثلاثي`,`Type your full name`),Lt(`tname2`))}<button type="button" class="lnk" data-act="tunpick">${m(`ابحث عن اسمي في القائمة`,`Search for my name in the list`)}</button>`:e?`<div class="f"><span>${m(`اسم المعلم`,`Teacher name`)}</span><div class="tpicked"><div><div class="b">${h(e)}</div>${t&&t.subject?`<span class="chip">${h(ue(t.subject))}</span>`:``}</div>${U(`tunpick`,m(`تغيير`,`Change`),{cls:`s g`})}</div></div>`:`${B(m(`اسم المعلم`,`Teacher name`),`<input type="search" data-f="tq" autocomplete="off" value="${h(z(`tq`))}" placeholder="${h(m(`اكتب حرفين من اسمك أو مادتك`,`Type 2 letters of your name or subject`))}" aria-controls="tqres">`)}<div class="tlist" id="tqres" aria-live="polite">${fn()}</div><button type="button" class="lnk" data-act="tother">${m(`اسمي غير موجود في القائمة`,`My name is not in the list`)}</button>`}let mn=e=>`<button type="button" class="lnk forgot" data-act="forgot">${e}</button>`;L.forgot=()=>q(()=>`${X(m(`نسيت الرمز؟`,`Forgot your code?`))}<div class="helpbox col"><p>${m(`لا نرسل الرمز عبر الموقع حفاظًا على الخصوصية. اطلبه ممن أعطاك إياه:`,`For privacy, codes are not sent through the site. Ask the person who gave it to you:`)}</p>
  <ul><li>${m(`رمز المعلمين: من قسم التربية الخاصة.`,`Teacher code: from the special education department.`)}</li><li>${m(`رمز ولي الأمر: اسأل معلم التربية الخاصة في المدرسة، وسيعطيك الرمز.`,`Parent code: ask the special education teacher at the school, who will give it to you.`)}</li></ul>
  
  <div class="row" style="justify-content:flex-end">${U(`close`,m(`حسنًا`,`OK`),{cls:`p`})}</div></div>`);function hn(){let e=un(),t=ln.find(t=>t[0]===e),n={t:`<h2>${m(`معلم التعليم العام`,`General education teacher`)}</h2><p class="mut sm">${m(`جدولة الاختبارات، رفع اختبارات نهاية الفصل والمذكرات، ومتابعة حالتها.`,`Schedule exams, upload final exams and notes, and follow their status.`)}</p>
  ${l?`${pn()}${B(m(`رمز دخول المعلمين`,`Teacher sign-in code`),`<input type="password" inputmode="numeric" class="ltr" data-f="tcode" autocomplete="off" value="${h(z(`tcode`))}">`)}`:B(m(`رمزك الشخصي (6 أرقام من معلم التربية الخاصة)`,`Your personal code (6 digits from the special education teacher)`),`<input type="password" inputmode="numeric" maxlength="6" class="ltr" data-f="tcode" autocomplete="off" value="${h(z(`tcode`))}">`)}${mn(m(`نسيت الرمز؟`,`Forgot your code?`))}${U(`loginT`,m(`دخول المعلم`,`Enter as teacher`),{cls:`p`})}`,s:`<h2>${m(`معلم التربية الخاصة`,`Special education teacher`)}</h2><p class="mut sm">${m(`إدارة الطلاب ومتطلباتهم، مراجعة الاختبارات، التقارير، وأنشطة أولياء الأمور.`,`Manage students and requirements, review exams, reports and parent activities.`)}</p>
  ${Ee?B(m(`اسمك كما يظهر في السجلات`,`Your name as shown in records`),`<input type="text" data-f="sname" value="${h(z(`sname`,f.get(`sname`,``)))}">`)+B(m(`رمز الحماية`,`Security code`),`<input type="password" class="ltr" data-f="spw" autocomplete="off" value="${h(z(`spw`))}">`)+(l&&!u?`<p class="xs mut">${m(`لم تُحدَّد كلمة مرور بعد: أول كلمة مرور تُدخلها (6 أحرف على الأقل) تصبح كلمة مرور معلمي التربية الخاصة، ويمكن تغييرها من الإعدادات.`,`No password has been set yet: the first password you enter (at least 6 characters) becomes the special education password. You can change it in Settings.`)}</p>`:``)+U(`loginS`,m(`دخول معلم التربية الخاصة`,`Enter as special education teacher`),{cls:`p`}):`<div class="note">${m(`هذه الواجهة متاحة لمالك المنصة ومن يمنحه صلاحية «محرر» فقط.`,`This interface is open only to the platform owner and people given the Editor role.`)}</div>`}</div>`,p:`<h2>${m(`ولي الأمر`,`Parent`)}</h2><p class="mut sm">${m(`أنشطة الأسرة، استبيان الرضا، ومذكرات المراجعة الخاصة بأبنائك.`,`Family activities, the satisfaction survey and your children’s review notes.`)}</p>
  ${B(m(`رمز الدخول الذي استلمته من معلم التربية الخاصة`,`Access code you received from the special education teacher`),`<input type="text" inputmode="numeric" class="ltr" data-f="pcode" value="${h(z(`pcode`))}">`)}${mn(m(`لم يصلك الرمز أو نسيته؟`,`Did not get your code, or forgot it?`))}${U(`loginP`,m(`دخول ولي الأمر`,`Enter as parent`),{cls:`p`})}`};return`<div class="login"><div class="row sp"><span></span>${tn()}</div>
  <div class="lhead"><img src="${o}" alt="${m(`مجمع زايد التعليمي – سهيلة`,`Zayed Education Complex – Suhaila`)}"></div>
  <div style="text-align:center"><h1 class="bigname">${m(`دعم`,`Daam`)}</h1><h2>${m(`قسم التربية الخاصة`,`Special Education Department`)}</h2>
  <p class="mut">${m(`منصة موحدة تربط معلمي التعليم العام ومعلم التربية الخاصة وأولياء الأمور.`,`One platform connecting general education teachers, the special education teacher and parents.`)}</p></div>
  ${De?`<div class="note">${m(`قاعدة البيانات المشتركة غير متاحة في هذا العرض؛ تعمل المنصة مؤقتًا بدون حفظ.`,`The shared database is not available in this view; the platform is running without saving.`)}</div>`:``}
  <div class="rtabs" role="tablist" aria-label="${m(`اختر صفتك`,`Choose who you are`)}">${ln.map(([t,n,r,i,a])=>`<button type="button" role="tab" aria-selected="${t===e}" style="--k:var(--${n})" data-act="lrole" data-r="${t}">${E(r)}<span>${h(m(i,a))}</span></button>`).join(``)}</div>
  <div class="card role col" role="tabpanel" style="--k:var(--${t[1]})">${n[e]}</div>
  </div>`}async function gn(e){try{let t=await ze(`login`,e);O={role:t.session.role,name:t.session.name,code:t.session.code},f.set(`session`,O),mt=null,Be=``,tt(),O.role===`s`&&(u=!0),await He(!0),$t(`home`)}catch(e){P(e)}}L.loginT=()=>{if(!l){let e=String(z(`tcode`)||``).trim();return e?gn({role:`t`,password:e}):K(`اكتب رمزك الشخصي.`,`Type your personal code.`)}let e=z(`tname`);if(e===`__other`&&(e=String(z(`tname2`)).trim().replace(/\s+/g,` `)),!e||e.length<3)return K(`اختر اسمك من القائمة أو اكتبه.`,`Choose your name from the list or type it.`);let t=String(z(`tcode`)||``).trim();return t?gn({role:`t`,name:e,password:t}):K(`اكتب رمز دخول المعلمين.`,`Type the teacher sign-in code.`)},L.loginS=()=>{let e=String(z(`sname`)||f.get(`sname`,``)).trim();return e.length<3?K(`اكتب اسمك ليظهر في سجل الإجراءات.`,`Type your name so it appears in the action log.`):(f.set(`sname`,e),gn({role:`s`,name:e,password:String(z(`spw`))}))},L.loginP=()=>{let e=String(z(`pcode`)).trim();return e?gn({role:`p`,code:e}):K(`رمز الدخول غير صحيح. تواصل مع معلم التربية الخاصة.`,`The access code is not correct. Contact the special education teacher.`)};let _n=e=>[...D.schedules.values()].filter(t=>t.teacher===O.name&&(!e||t.year===e)),vn=e=>yt(e).filter(e=>e.teacher===O.name);R.t.home=()=>{let e=A(),t=vn(e),n=e=>t.filter(t=>e===`revision`?[`revision`,`resub`].includes(I(t)):I(t)===e).length,r=an(6);return`${W(`لوحة التحكم`,`Dashboard`,m(`مرحبًا، `,`Welcome, `)+O.name)}${Bt()}
  ${bn()}
  ${Kt([[_n(e).length,m(`اختبارات جدولتها`,`Exams scheduled`),`gold`,{view:`sched`}],[t.length,m(`اختبارات رفعتها`,`Exams uploaded`),`pri`,{view:`log`,st:`all`}],[n(`received`),m(`تم استلامها`,`Received`),`blue`,{view:`log`,st:`received`}],[n(`review`),m(`قيد المراجعة`,`Under review`),`violet`,{view:`log`,st:`review`}],[n(`revision`),m(`تحتاج إلى تعديل`,`Need revision`),`red`,{view:`log`,st:`revision`}],[n(`ready`),m(`جاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`),`green`,{view:`log`,st:`ready`}]])}
  <div class="row">${U(`go`,m(`جدولة اختبار تكويني`,`Schedule a formative exam`),{cls:`p`,ic:`cal`,d:{view:`sched`}})}${U(`go`,m(`رفع اختبار نهاية الفصل`,`Upload a final exam`),{ic:`up`,d:{view:`upload`}})}${U(`go`,m(`رفع مذكرة لطالب`,`Upload notes for a student`),{ic:`book`,d:{view:`memos`}})}</div>
  <div class="card"><h2>${m(`آخر الإشعارات والتحديثات`,`Latest notifications and updates`)}</h2>${r?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${r}</div>`:`<p class="mut">${m(`ستظهر هنا تحديثات معلم التربية الخاصة على اختباراتك وجدولاتك.`,`Updates from the special education teacher on your exams and schedules will appear here.`)}</p>`}</div>`};function yn(){let e=Ae(),t=je(),n=[],r=new Date().toISOString().slice(0,10),i=new Date(Date.now()+6048e5).toISOString().slice(0,10);return vn(e).filter(e=>I(e)===`revision`).forEach(e=>n.push({k:`orange`,ic:`edit`,t:m(`عدّل الاختبار وأعد رفعه: `,`Revise and re-upload the exam: `)+b(e.subject)+` — `+Pe(e),b:U(`reup`,m(`إعادة الرفع`,`Re-upload`),{cls:`s p`,ic:`up`,d:{id:e.id}})})),M().filter(e=>e.active!==!1).forEach(r=>xt(r.id,e,t).forEach(i=>{Tt(r,i,e,t)!==O.name||St(r,i,e,t)||n.push({k:`gold`,ic:`up`,t:m(`ارفع اختبار نهاية الفصل: `,`Upload the final exam: `)+b(i)+` — `+r.name+` (`+S(t)+`)`,b:U(`todoUp`,m(`رفع`,`Upload`),{cls:`s p`,ic:`up`,d:{sid:r.id,sj:i,sem:t}})})})),M().filter(e=>e.active!==!1).forEach(r=>Dn(r.id,e).forEach(i=>{En(r.id,e)&&On(r.id,i,e,t)===O.name&&!Tn(r.id,i,e,t)&&n.push({k:`violet`,ic:`book`,t:m(`ارفع مذكرة المراجعة: `,`Upload the review notes: `)+b(i)+` — `+r.name+` (`+S(t)+`)`,b:U(`memoOpen`,m(`رفع`,`Upload`),{cls:`s p`,ic:`up`,d:{sid:r.id,sj:i,sem:t}})})})),[...D.partners.values()].filter(e=>e.status===`approved`).sort((e,t)=>e.date<t.date?-1:1).forEach(e=>n.push({k:`green`,ic:`users`,t:m(`نفّذ الشراكة وارفع 3 صور: `,`Carry out the partnership and upload 3 photos: `)+ct(e.type,e.title)+` — `+N(e.studentId)+` — `+g(e.date),b:U(`partDoneOpen`,m(`رفع الصور`,`Upload photos`),{cls:`s p`,ic:`up`,d:{id:e.id}})})),O.role===`t`&&[...D.loans.values()].sort((e,t)=>e.from<t.from?-1:1).forEach(e=>{let t=Fr(e),r=U(`go`,m(`فتح`,`Open`),{cls:`s`,d:{view:`lib`}});t===`late`&&n.push({k:`red`,ic:`lib`,t:m(`متأخر: أرجع الأدوات المستعارة إلى التربية الخاصة (كان الموعد `,`Overdue: return the borrowed tools to special education (due `)+g(e.to)+`)`,b:r}),t===`approved`&&n.push({k:`blue`,ic:`lib`,t:m(`طلب الاستعارة معتمد: استلم الأدوات من التربية الخاصة — `,`Loan approved: collect the tools from special education — `)+g(e.from),b:r}),[`out`,`returned`].includes(e.status)&&!e.docAt&&n.push({k:`green`,ic:`up`,t:m(`وثّق استخدام الأدوات المستعارة بالصور: `,`Document the use of the borrowed tools with photos: `)+e.items.map(e=>e.name).join(`، `),b:U(`loanDocOpen`,m(`رفع الصور`,`Upload photos`),{cls:`s p`,ic:`up`,d:{id:e.id}})})}),_n(e).filter(e=>e.date>=r&&e.date<=i).sort((e,t)=>e.date<t.date?-1:1).forEach(e=>n.push({k:`blue`,ic:`cal`,t:m(`اختبار تكويني قادم: `,`Upcoming formative exam: `)+b(e.subject)+` — `+x(e.grade,e.section)+` — `+g(e.date)+` — `+w(ge,Et(e)),b:U(`go`,m(`فتح`,`Open`),{cls:`s`,d:{view:`sched`}})})),n}function bn(){let e=yn();return`<div class="card"><h2>${m(`مطلوب منك الآن`,`Required from you now`)}${e.length?` <span class="bd c-amber">${e.length}</span>`:``}</h2>${e.length?`<div class="col" style="gap:8px">${e.map(e=>`<div class="row sp" style="border:1px solid var(--line);border-inline-start:4px solid var(--${e.k});border-radius:10px;padding:8px 12px"><span class="row" style="gap:8px">${E(e.ic)}<span>${h(e.t)}</span></span>${e.b}</div>`).join(``)}</div>`:`<p class="mut">${m(`لا يوجد ما يتطلب إجراءً منك الآن. ستظهر هنا الاختبارات المطلوبة منك وطلبات التعديل والاختبارات التكوينية القريبة.`,`Nothing needs your action right now. Exams assigned to you, revision requests and upcoming formative exams will appear here.`)}</p>`}</div>`}L.todoUp=e=>{$t(`upload`,{sem:+e.sem,semView:`upload`}),L.xUpOpen({sid:e.sid,sj:e.sj})},R.t.sched=()=>{let e=A(),t=j(),n=k.edit,r=_n(e).filter(e=>+e.sem===t).sort((e,t)=>e.date<t.date?1:-1).map(e=>{let t=Et(e);return[h(C(e.type)),h(b(e.subject)),h(x(e.grade,e.section)),g(e.date),h(pe(e.period)),T(ge,t),h(e.notes||`—`),`<span class="xs mut">${_(e.at)}</span>`,`<div class="row">${U(`schedEdit`,m(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{id:e.id}})}${U(`schedDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]});return`${W(`جدولة الاختبارات التكوينية | Formative Exam Scheduling`,`Formative Exam Scheduling | جدولة الاختبارات التكوينية`)}${Bt()}${Gt()}
  <div class="card col"><h2>${n?m(`تعديل الجدولة`,`Edit schedule`):m(`جدولة جديدة`,`New schedule`)} — ${h(S(t))}</h2><div class="fg">
  ${B(m(`نوع الاختبار`,`Exam type`),It(`type`,V.xt()))}${B(m(`تاريخ الاختبار`,`Exam date`),Lt(`date`,`date`))}${B(m(`المادة`,`Subject`),It(`subject`,V.subj()))}
  ${B(m(`الصف`,`Grade`),It(`grade`,V.grade()))}${B(m(`الشعبة`,`Section`),It(`section`,V.sec()))}${B(m(`الحصة`,`Period`),It(`period`,V.per()))}
  ${B(m(`ملاحظات (اختياري)`,`Notes (optional)`),Rt(`notes`),`w`)}</div>
  <div class="row">${U(`schedSave`,n?m(`حفظ التعديل`,`Save changes`):m(`إرسال الجدولة | Submit Schedule`,`Submit Schedule | إرسال الجدولة`),{cls:`p`,ic:`check`})}${n?U(`schedCancel`,m(`إلغاء`,`Cancel`)):``}</div></div>
  <h2>${m(`جدولاتي في هذا الفصل`,`My schedules this semester`)}</h2>
  ${H([m(`نوع الاختبار`,`Exam type`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`التاريخ`,`Date`),m(`الحصة`,`Period`),m(`الحالة`,`Status`),m(`ملاحظات`,`Notes`),m(`أُرسلت`,`Sent`),m(`الإجراءات`,`Actions`)],r,m(`لم ترسل أي جدولة في هذا الفصل بعد.`,`You have not submitted any schedule this semester yet.`))}`},L.schedEdit=e=>{let t=D.schedules.get(e.id);t&&(k.edit=e.id,k.sem=t.sem,k.f={type:t.type,date:t.date,subject:t.subject,grade:t.grade,section:t.section,period:t.period,notes:t.notes},Q(),window.scrollTo(0,0))},L.schedCancel=()=>{k.edit=null,k.f={},Q()},L.schedDel=e=>Z(m(`حذف هذه الجدولة نهائيًا؟ سيصل إشعار لمعلم التربية الخاصة.`,`Delete this schedule permanently? The special education teacher will be notified.`),async()=>{await F(`schedDel`,{id:e.id}),k.edit===e.id&&(k.edit=null,k.f={}),G(`حُذفت الجدولة وأُشعر معلم التربية الخاصة.`,`Schedule deleted and the special education teacher was notified.`)},m(`حذف`,`Delete`)),L.schedSave=async()=>{let e=k.f,t=A(),n=j();if(!e.type||!e.date||!e.subject||!e.grade||!e.section||!e.period)return K(`أكمل جميع الحقول: النوع، التاريخ، المادة، الصف، الشعبة، الحصة.`,`Complete all fields: type, date, subject, grade, section and period.`);let r={year:t,sem:n,type:e.type,date:e.date,subject:e.subject,grade:+e.grade,section:+e.section,period:+e.period,notes:String(e.notes||``).trim()},i=_n(t).find(e=>e.id!==k.edit&&+e.sem===n&&e.type===r.type&&e.subject===r.subject&&+e.grade===r.grade&&+e.section===r.section),a=async()=>{let e=k.edit;await F(`schedSave`,e?{...r,id:e}:r),e?G(`تم حفظ تعديل الجدولة وإشعار معلم التربية الخاصة.`,`Schedule changes saved and the special education teacher was notified.`):G(`أُرسلت الجدولة إلى معلم التربية الخاصة. الحالة: جديدة.`,`Schedule sent to the special education teacher. Status: New.`),k.edit=null,k.f={},Q()};if(i)return Z(m(`سبق أن أرسلت جدولة لنفس الاختبار والمادة والصف والشعبة في هذا الفصل. هل تريد إرسال جدولة أخرى؟`,`You already submitted a schedule for the same exam, subject, grade and section this semester. Submit another one?`),a,m(`إرسال على أي حال`,`Submit anyway`));try{await a()}catch(e){P(e)}};let xn=[`pdf`,`docx`,`pptx`],Sn=[`pdf`,`docx`,`png`,`jpg`,`jpeg`];function Cn(e,t,n,r){let i=vn(n).find(n=>+n.sem===r&&n.subject===t&&String(n.studentId)===String(e.id));if(i)return{kind:`mine`,x:i,st:I(i)};let a=[...D.xtaken.values()].find(i=>i.year===n&&+i.sem===r&&i.subject===t&&String(i.studentId)===String(e.id));if(a)return{kind:`other`,x:a,st:a.status};let o=vn(n).find(n=>+n.sem===r&&n.subject===t&&n.studentId==null&&+n.grade==+e.grade&&+n.section==+e.section)||[...D.xtaken.values()].find(i=>i.year===n&&+i.sem===r&&i.subject===t&&i.studentId==null&&+i.grade==+e.grade&&+i.section==+e.section);return o?{kind:o.status?`other`:`mine`,x:o,st:o.status||I(o),section:!0}:{kind:`none`}}R.t.upload=()=>{if(!Ht())return Ut([`رفع اختبارات نهاية الفصول`,`Final Exam Upload`],m(`اضغط لرفع اختبارات نهاية هذا الفصل`,`Tap to upload this semester’s final exams`));let e=A(),t=j(),n=z(`fsj`),r=z(`fgr`),i=M().filter(e=>e.active!==!1&&(!r||+e.grade==+r)).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(r=>{let i=xt(r.id,e,t).filter(e=>!n||e===n);if(n&&!i.length)return``;let a=i.map(n=>{let i=Cn(r,n,e,t),a=i.kind===`other`?i.x.teacher:``,o=i.kind===`none`?`no`:i.st===`ready`?`ap`:`ok`,s=i.kind===`none`?m(`لم يُرفع — اضغط للرفع`,`Not uploaded — tap to upload`):(i.kind===`mine`?m(`رفعته أنت`,`Uploaded by you`):m(`رفعه: `,`Uploaded by: `)+a)+(i.section?m(` (ملف الشعبة)`,` (section file)`):``)+` — `+w(he,i.st),c=i.kind===`none`?`xUpOpen`:i.kind===`mine`?`go`:``;return`<button class="tile ${o}"${c?` data-act="${c}"`:` disabled style="cursor:default"`} data-sid="${r.id}" data-sj="${n}" data-view="log">${E(i.kind===`none`?`up`:`check`)}<span>${h(b(n))}</span><span class="xs">${h(s)}</span></button>`}).join(``);return`<div class="card"><h3>${h(r.name)}</h3><p class="sm mut">${h(x(r.grade,r.section))}</p><div class="tiles">${a||`<span class="sm mut" style="grid-column:1/-1">${m(`لم يحدد معلم التربية الخاصة الاختبارات المطلوبة لهذا الطالب في هذا الفصل بعد.`,`The special education teacher has not set the required exams for this student this semester yet.`)}</span>`}</div></div>`}).join(``);return`${W(`رفع اختبارات نهاية الفصول | Final Exam Upload`,`Final Exam Upload | رفع اختبارات نهاية الفصول`,m(`اختبار مستقل لكل طالب: اضغط على المادة تحت اسم الطالب الذي تدرّسه لرفع الاختبار المُعدّ له. ما رفعه معلم آخر يظهر باسمه.`,`One exam per student: tap the subject under the name of a student you teach to upload the exam prepared for them. Exams another teacher uploaded show their name.`))}${Wt()}
  <div class="card"><div class="fg">${B(m(`المادة`,`Subject`),It(`fsj`,V.subj(),{re:!0,ph:m(`كل المواد`,`All subjects`)}))}${B(m(`الصف`,`Grade`),It(`fgr`,V.grade(),{re:!0,ph:m(`كل الصفوف`,`All grades`)}))}</div></div>
  ${i.trim()?`<div class="sgrid">${i}</div>`:`<div class="empty">${m(`لا يوجد طلاب مطابقون لهذه التصفية.`,`No students match this filter.`)}</div>`}`},L.xUpOpen=e=>{k.xup={sid:e.sid,sj:e.sj,sem:j(),year:A()},k.files.exam=null,k.f.xnotes=``,q(()=>{let e=k.xup;return`${X(m(`رفع اختبار نهاية الفصل — `,`Upload final exam — `)+b(e.sj)+` — `+N(e.sid))}<p class="sm mut">${h(S(e.sem)+` — `+e.year)}</p>
  <div class="f w"><span>${m(`ملف الاختبار`,`Exam file`)}</span>${zt(`exam`,`.pdf,.docx,.pptx`,m(`PowerPoint أو PDF أو Word حتى 20 ميجابايت`,`PowerPoint, PDF or Word up to 20 MB`))}</div>
  ${B(m(`ملاحظات (اختياري)`,`Notes (optional)`),Rt(`xnotes`),`w`)}
  <div class="row" style="justify-content:flex-end">${U(`examUp`,k.busy?m(`جارٍ الرفع…`,`Uploading…`):m(`رفع الاختبار`,`Upload exam`),{cls:`p`,ic:`up`,dis:k.busy})}</div>`})},L.examUp=async()=>{let e=k.xup,t=k.files.exam;if(e){if(!t)return K(`اختر ملف الاختبار.`,`Choose the exam file.`);k.busy=!0,Y();try{let n=await Je(t,xn,`exam`);await F(`examUp`,{year:e.year,sem:+e.sem,subject:e.sj,sid:+e.sid,notes:String(k.f.xnotes||``).trim(),fileId:n}),k.busy=!1,k.xup=null,J(),G(`تم رفع الاختبار بنجاح. الحالة: بانتظار الاستلام.`,`Exam uploaded successfully. Status: Awaiting Receipt.`),Q()}catch(e){k.busy=!1,Y(),P(e)}}},R.t.log=()=>{let e=A(),t=k.st||`all`,n=vn(e).filter(e=>t===`all`||(t===`revision`?[`revision`,`resub`].includes(I(e)):I(e)===t)).sort((e,t)=>e.at<t.at?1:-1).map(e=>{let t=I(e),n=D.xrev.get(e.id)||{};return[h(S(e.sem)),h(C(`final`)),h(b(e.subject)),h(Pe(e)),`—`,g(vt(e).at),T(he,t),h(n.comment||`—`),`<div class="row">${sn(vt(e).file)}${U(`examHist`,m(`السجل`,`History`),{cls:`s`,ic:`clock`,d:{id:e.id}})}${[`revision`,`resub`].includes(t)?U(`reup`,m(`إعادة رفع الاختبار بعد التعديل | Re-upload Revised Exam`,`Re-upload Revised Exam`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``}</div>`]}),r=t===`all`?_n(e).sort((e,t)=>e.date<t.date?1:-1).map(e=>[h(S(e.sem)),h(C(e.type)),h(b(e.subject)),h(x(e.grade,e.section)),g(e.date),`—`,T(ge,Et(e)),`—`,U(`go`,m(`فتح الجدولة`,`Open scheduling`),{cls:`s`,d:{view:`sched`}})]):[],i=[[`all`,m(`الكل`,`All`)],...[`awaiting`,`received`,`review`,`revision`,`ready`].map(e=>[e,w(he,e)])];return`${W(`سجل الاختبارات`,`Exam Log`,m(`كل ما رفعته أو جدولته، مع حالته وآخر ملاحظات معلم التربية الخاصة.`,`Everything you uploaded or scheduled, with its status and the latest review comments.`))}
  <div class="row sp">${Bt()}<div class="row">${i.map(([e,n])=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${h(n)}</button>`).join(``)}</div></div>
  ${H([m(`الفصل الدراسي`,`Semester`),m(`نوع الاختبار`,`Exam type`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`تاريخ الاختبار`,`Exam date`),m(`تاريخ الرفع`,`Uploaded`),m(`الحالة`,`Status`),m(`آخر ملاحظات معلم التربية الخاصة`,`Latest review comments`),m(`الإجراءات`,`Actions`)],[...n,...r],m(`لا توجد اختبارات مطابقة.`,`No matching exams.`))}`};function wn(e){let t=D.xrev.get(e.id)||{},n=[];return e.versions.forEach(e=>n.push({at:e.at,html:`<span class="b">${e.v===1?m(`رفع النسخة الأولى`,`First version uploaded`):m(`رفع نسخة معدلة رقم `,`Revised version uploaded, no. `)+e.v}</span> — ${h(e.by)}${e.withdrawn?` <span class="bd c-gray">${m(`سحبها المعلم`,`Withdrawn by teacher`)}</span>`:``}<div class="row" style="margin-top:4px">${Jt(e.file)}${sn(e.file)}</div>${e.notes?`<div class="sm mut">${h(e.notes)}</div>`:``}`})),(t.history||[]).forEach(e=>n.push({at:e.at,html:`${T(he,e.status)} — ${h(e.by)} <span class="xs mut">(${m(`النسخة`,`version`)} ${e.ver})</span>${e.comment?`<div class="sm">${m(`الملاحظات: `,`Comments: `)}${h(e.comment)}</div>`:``}`})),n.sort((e,t)=>e.at<t.at?-1:1),`<ul class="tl">${n.map(e=>`<li><div class="xs mut">${_(e.at)}</div>${e.html}</li>`).join(``)}</ul>`}L.examHist=e=>{let t=D.exams.get(e.id);t&&q(()=>`${X(m(`سجل مراجعة الاختبار`,`Exam review history`)+` — `+b(t.subject)+` — `+Pe(t))}${wn(t)}`)},L.reup=e=>{k.reupId=e.id,k.files.re=null,k.f.renotes=``,k.f.rewd=!1,q(()=>{let e=D.exams.get(k.reupId),t=D.xrev.get(k.reupId)||{};return`${X(m(`إعادة رفع الاختبار بعد التعديل`,`Re-upload revised exam`))}${t.comment?`<div class="note"><b>${m(`التعديلات المطلوبة: `,`Requested changes: `)}</b>${h(t.comment)}</div>`:``}<p class="sm mut">${h(b(e.subject))} — ${h(S(e.sem))} — ${h(Pe(e))}</p>${zt(`re`,`.pdf,.docx,.pptx`,m(`اختر النسخة المعدلة (PowerPoint أو PDF أو Word)`,`Choose the revised version (PowerPoint, PDF or Word)`))}${B(m(`ملاحظات للمراجع (اختياري)`,`Notes for the reviewer (optional)`),Rt(`renotes`))}<label class="chk ${k.f.rewd?`on`:``}"><input type="checkbox" data-f="rewd" data-re="1"${k.f.rewd?` checked`:``}>${m(`سحب النسخة السابقة من العرض (تبقى محفوظة في سجل الأرشيف)`,`Withdraw the previous version from view (it stays in the archive log)`)}</label><div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`reupSave`,m(`رفع النسخة المعدلة`,`Upload revised version`),{cls:`p`,ic:`up`})}</div>`})},L.reupSave=async(e,t)=>{let n=D.exams.get(k.reupId),r=k.files.re;if(n){if(!r)return K(`اختر ملف النسخة المعدلة.`,`Choose the revised file.`);t.disabled=!0;try{let e=await Je(r,xn,`exam`);await F(`examReup`,{id:n.id,fileId:e,notes:String(k.f.renotes||``).trim(),withdraw:!!k.f.rewd}),J(),G(`تم رفع النسخة المعدلة وإشعار معلم التربية الخاصة.`,`Revised version uploaded and the special education teacher was notified.`),Q()}catch(e){t.disabled=!1,P(e)}}};let Tn=(e,t,n,r)=>{for(let i of D.memos.values())if(String(i.studentId)===String(e)&&i.subject===t&&i.year===n&&+(i.sem||1)==+r)return i;return null},En=(e,t)=>D.mreq.get(t+`_`+e),Dn=(e,t)=>{let n=En(e,t);return n?y.filter(e=>n.subjects.includes(e)):y},On=(e,t,n,r)=>{let i=Ne(e);return i?Tt(i,t,n,r):``},kn=(e,t,n)=>{let r=Dn(e,t);return y.filter(i=>r.includes(i)||Tn(e,i,t,n))};function An(e){let t=A(),n=j(),r=M();return r.length?`<div class="sgrid">${r.map(r=>`<div class="card"><h3>${h(r.name)}</h3><p class="sm mut">${h(x(r.grade,r.section))}</p><div class="tiles">${kn(r.id,t,n).map(i=>{let a=Tn(r.id,i,t,n),o=a&&(D.mrev.get(a.id)||{}).approved,s=On(r.id,i,t,n),c=O.role===`t`&&s===O.name;return`<button${c&&!a?` style="outline:2px solid var(--amber);outline-offset:-2px"`:``} class="tile ${a?o?`ap`:`ok`:`no`}" data-act="${e}" data-sid="${r.id}" data-sj="${i}">${E(a?`check`:`up`)}<span>${h(b(i))}</span><span class="xs">${a?o?m(`معتمدة ومتاحة لولي الأمر`,`Approved, shared with parent`):m(`تم الرفع`,`Uploaded`):En(r.id,t)?m(`مطلوبة — لم تُرفع`,`Required — not uploaded`):m(`لم تُرفع مذكرة`,`No notes uploaded`)}</span>${s?`<span class="xs" style="opacity:.8">${c?m(`مطلوبة منك`,`Required from you`):m(`المسؤول: `,`Responsible: `)+h(s)}</span>`:``}</button>`}).join(``)||`<span class="sm mut" style="grid-column:1/-1">${m(`لا توجد مذكرات مطلوبة لهذا الطالب.`,`No notes are required for this student.`)}</span>`}</div></div>`).join(``)}</div>`:`<div class="empty">${m(`لا يوجد طلاب مسجلون بعد. يضيفهم معلم التربية الخاصة من قسم «الطلاب وأولياء الأمور».`,`No students registered yet. The special education teacher adds them under “Students & Parents”.`)}</div>`}R.t.memos=()=>Ht()?`${W(`رفع المذكرات`,`Upload Notes`,m(`اضغط على المادة تحت اسم الطالب لرفع مذكرته لهذا الفصل.`,`Tap a subject under a student’s name to upload that student’s notes for this semester.`))}${Wt()}${An(`memoOpen`)}`:Ut([`رفع المذكرات`,`Upload Notes`],m(`اضغط لرفع مذكرات هذا الفصل`,`Tap to upload this semester’s notes`));function jn(e,t,n){let r=A(),i=k.memo&&k.memo.sem||j(),a=Tn(e,t,r,i),o=a?a.versions:[],s=a&&(D.mrev.get(a.id)||{}).approved;return`${X(b(t)+` — `+N(e)+` — `+S(i))}
  ${a?`<div class="col" style="gap:8px">${o.slice().reverse().map((e,t)=>`<div class="card" style="padding:12px"><div class="row sp">${Jt(e.file,t===0?` <span class="bd c-green">${m(`الحالية`,`Current`)}</span>`:` <span class="bd c-gray">${m(`نسخة سابقة`,`Earlier version`)}</span>`)}<div class="row">${sn(e.file)}</div></div><div class="xs mut">${m(`رفعها: `,`Uploaded by: `)}${h(e.teacher)} — ${_(e.at)}</div></div>`).join(``)}</div>`:`<div class="empty">${m(`لم تُرفع مذكرة لهذه المادة بعد.`,`No notes uploaded for this subject yet.`)}</div>`}
  ${n?`<h3>${a?m(`رفع نسخة جديدة`,`Upload a new version`):m(`رفع المذكرة`,`Upload notes`)}</h3>${zt(`memo`,`.pdf,.docx,.png,.jpg,.jpeg`,m(`PDF أو Word أو صورة`,`PDF, Word or image`))}<div class="row" style="justify-content:flex-end">${U(`memoSave`,m(`رفع المذكرة`,`Upload notes`),{cls:`p`,ic:`up`})}</div>`:a?`<div class="row sp"><span>${s?`<span class="bd c-blue">${m(`معتمدة ومتاحة لولي الأمر`,`Approved and shared with the parent`)}</span>`:`<span class="bd c-green">${m(`تم الرفع — لم تُعتمد بعد`,`Uploaded — not approved yet`)}</span>`}</span>${U(`memoApprove`,s?m(`إلغاء الاعتماد`,`Withdraw approval`):m(`اعتماد وإتاحة لولي الأمر`,`Approve and share with parent`),{cls:s?``:`p`,ic:`check`})}</div><div class="row" style="justify-content:flex-end">${U(`memoDel`,m(`حذف المذكرة نهائيًا`,`Delete these notes permanently`),{cls:`s d`,ic:`trash`})}</div>`:``}`}L.memoOpen=e=>{k.memo={sid:e.sid,sj:e.sj,sem:+(e.sem||j())},k.files.memo=null,q(()=>jn(k.memo.sid,k.memo.sj,O.role===`t`))},L.memoSave=async(e,t)=>{let{sid:n,sj:r,sem:i}=k.memo,a=k.files.memo,o=A();if(!a)return K(`اختر ملف المذكرة.`,`Choose the notes file.`);t.disabled=!0;try{await F(`memoSave`,{sid:n,sj:r,year:o,sem:i,fileId:await Je(a,Sn,`memo`)}),k.files.memo=null,G(`تم رفع المذكرة وإشعار معلم التربية الخاصة.`,`Notes uploaded and the special education teacher was notified.`),Y(),Q()}catch(e){t.disabled=!1,P(e)}},R.t.support=()=>{let e=[...D.requests.values()].filter(e=>e.teacher===O.name).sort((e,t)=>e.at<t.at?1:-1).slice(0,40);return`${W(`طلبات الدعم الفوري`,`Instant Support Requests`,m(`اختر نوع الطلب من بطاقة الطالب ليصل تنبيه فوري لمعلم التربية الخاصة.`,`Pick a request type on the student card to alert the special education teacher at once.`))}
  <div class="sgrid">${M().map(e=>`<div class="card"><h3>${h(e.name)}</h3><p class="sm mut">${h(x(e.grade,e.section))}</p><div class="rq">${Object.keys(_e).map(t=>`<button class="c-${_e[t][2]}" data-act="reqNew" data-sid="${e.id}" data-rt="${t}">${h(w(_e,t))}</button>`).join(``)}</div></div>`).join(``)||`<div class="empty">${m(`لا يوجد طلاب مسجلون بعد.`,`No students registered yet.`)}</div>`}</div>
  <h2>${m(`طلباتي`,`My requests`)}</h2>${H([m(`النوع`,`Type`),m(`الطالب`,`Student`),m(`الملاحظة`,`Note`),m(`أُرسل`,`Sent`),m(`الحالة`,`Status`),m(`الإجراء والنتيجة`,`Action and outcome`)],e.map(e=>{let t=D.rstat.get(e.id)||{};return[T(_e,e.type),h(N(e.studentId)),h(e.note||`—`),_(e.at),T(ve,Dt(e)),h([t.action,t.outcome].filter(Boolean).join(` — `)||`—`)]}),m(`لم ترسل أي طلب بعد.`,`You have not sent any request yet.`))}`},L.reqNew=e=>{k.rq=e,k.f.rqnote=``,q(()=>`${X(w(_e,k.rq.rt)+` — `+N(k.rq.sid))}${B(m(`ملاحظة (اختياري)`,`Note (optional)`),Rt(`rqnote`,m(`مثال: الاختبار في الحصة الثالثة — قاعة 12`,`Example: the exam is in period 3 — room 12`)))}<div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`reqSend`,m(`إرسال الطلب`,`Send request`),{cls:`p`})}</div>`)},L.reqSend=async()=>{let{sid:e,rt:t}=k.rq,n=String(k.f.rqnote||``).trim();try{await F(`reqNew`,{sid:e,rt:t,note:n}),J(),G(`أُرسل الطلب. ستصلك رسالة عند الاستلام.`,`Request sent. You will be notified when it is received.`),Q()}catch(e){P(e)}};function Mn(){let e=D.usage&&D.usage.get(`storage`);if(!e)return``;let t=e=>(e/1048576).toFixed(+(e<10485760)),n=Math.min(100,Math.round(e.bytes/e.limit*100)),r=n>=85?`red`:n>=70?`amber`:`green`,i=n>=85?m(`المساحة قاربت على الامتلاء: احفظ نسخة من ملفات الفصول المنتهية واحذفها، أو رقِّ خطة Supabase.`,`Storage is nearly full: keep a copy of finished semesters’ files and delete them, or upgrade the Supabase plan.`):n>=70?m(`تجاوزت المساحة 70%: راقبها قبل رفع ملفات فصل جديد.`,`Storage is past 70%: watch it before a new semester’s uploads.`):m(`يشمل المذكرات والاختبارات والصور والقوالب المرفوعة.`,`Includes uploaded notes, exams, photos and templates.`);return`<div class="card"><h2>${m(`مساحة الملفات (الخطة المجانية)`,`File storage (free plan)`)}</h2>
  <p><b>${t(e.bytes)}</b> ${m(`ميجابايت من`,`MB of`)} ${t(e.limit)} ${m(`ميجابايت`,`MB`)} (<b>${n}%</b>) · ${e.files} ${m(`ملف`,`files`)}</p>
  <div style="height:12px;border-radius:6px;background:var(--line);overflow:hidden"><div style="height:100%;width:${Math.max(n,1)}%;background:var(--${r})"></div></div>
  <p class="xs mut" style="margin-top:6px">${i}</p></div>`}R.s.home=()=>{let e=A(),t=j(),n=M().filter(e=>e.active!==!1),r=[...D.schedules.values()].filter(n=>n.year===e&&+n.sem===t),i=yt(e,t),a=e=>r.filter(t=>Et(t)===e).length,o=e=>i.filter(t=>e===`revision`?[`revision`,`resub`].includes(I(t)):I(t)===e).length,c=0,l=0;n.forEach(n=>{let r=Ct(n,e,t);c+=r.required,l+=r.uploaded});let u=0,ee=0,te=0;n.forEach(n=>Dn(n.id,e).forEach(r=>{u++;let i=Tn(n.id,r,e,t);i&&(ee++,(D.mrev.get(i.id)||{}).approved&&te++)}));let ne=n=>!!n&&s(e,String(n).slice(0,10))===t,d=[...D.requests.values()].filter(e=>ne(e.at)),f=e=>d.filter(t=>Dt(t)===e).length,p=[...D.partners.values()].filter(n=>n.year===e&&+n.sem===t),re=e=>p.filter(t=>t.status===e).length,ie=[...D.loans.values()].filter(n=>n.year===e&&+n.sem===t),g=e=>ie.filter(t=>Fr(t)===e).length,_=[...D.psub.values()].filter(n=>{let r=D.acts.get(n.actId);return r&&r.year===e&&+r.sem===t&&kt(r,n.studentId)===`sent`}).length,v=Mt(e,t),ae=v?n.filter(e=>!v.targets||v.targets===`all`||v.targets.includes(e.id)).length:0,y=v?n.filter(n=>Pt(n.id,e,t)===`done`).length:0,oe=n.filter(e=>!+e.section).length,se=(e,n)=>({act:`goSem`,view:e,sem:t,...n||{}});return`${W(`لوحة التحكم`,`Dashboard`,m(`متابعة ما يُطلب من المعلمين وما يحتاج إجراءً منك في هذا الفصل.`,`What is asked of teachers and what needs your action this semester.`))}${Bt(!0)}
  ${oe?`<div class="note">${m(`يوجد ${oe} طالب بدون شعبة محددة. حدّد الشعبة من «الطلاب وأولياء الأمور».`,`${oe} student(s) have no section set. Set it under “Students & Parents”.`)} ${U(`go`,m(`فتح قائمة الطلاب`,`Open students`),{cls:`s`,d:{view:`students`}})}</div>`:``}
  <h2>1. ${m(`مذكرات الطلاب`,`Student notes`)} — ${h(S(t))}</h2>
  ${Kt([[u,m(`مذكرات مطلوبة من المعلمين`,`Notes required of teachers`),`pri`,se(`memos`)],[ee,m(`مذكرات تم رفعها`,`Notes uploaded`),`blue`,se(`memos`)],[ee-te,m(`بانتظار اعتمادك`,`Awaiting your approval`),`amber`,se(`memos`)],[te,m(`معتمدة ومتاحة لأولياء الأمور`,`Approved, shared with parents`),`green`,se(`memos`)],[u-ee,m(`لم تُرفع بعد`,`Not uploaded yet`),`red`,se(`memos`)]])}
  <h2>2. ${m(`اختبارات نهاية الفصول`,`End-of-semester exams`)} — ${h(S(t))}</h2>
  ${Kt([[c,m(`اختبارات مطلوبة من المعلمين`,`Exams required of teachers`),`pri`,{view:`reqs`}],[l,m(`اختبارات تم رفعها`,`Exams uploaded`),`blue`,{view:`review`,st:`all`}],[c-l,m(`لم تُرفع بعد`,`Not uploaded yet`),`red`,{view:`reports`,tab:`r2`}]])}
  ${Kt([[o(`awaiting`),m(`بانتظار الاستلام`,`Awaiting receipt`),`amber`,{view:`review`,st:`awaiting`}],[o(`received`),m(`تم استلامها`,`Received`),`blue`,{view:`review`,st:`received`}],[o(`review`),m(`قيد المراجعة`,`Under review`),`violet`,{view:`review`,st:`review`}],[o(`revision`),m(`تحتاج إلى تعديل`,`Need revision`),`orange`,{view:`review`,st:`revision`}],[o(`ready`),m(`جاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`),`green`,{view:`review`,st:`ready`}]])}
  <h2>3. ${m(`جدولة الاختبارات التكوينية`,`Formative exam schedules`)} — ${h(S(t))}</h2>
  ${Kt([[a(`new`),m(`جدولات جديدة`,`New schedules`),`amber`,{view:`incoming`,st:`new`}],[a(`received`),m(`جدولات مستلمة`,`Received schedules`),`blue`,{view:`incoming`,st:`received`}],[a(`done`),m(`جدولات تم تنفيذها`,`Completed schedules`),`green`,{view:`incoming`,st:`done`}]])}
  <h2>4. ${m(`طلبات الدعم الفوري`,`Instant support requests`)} — ${h(S(t))}</h2>
  ${Kt([[f(`new`),m(`طلبات جديدة`,`New requests`),`amber`,{view:`support`}],[f(`received`)+f(`in_progress`),m(`قيد التدخل`,`In progress`),`blue`,{view:`support`}],[f(`completed`),m(`مكتملة`,`Completed`),`green`,{view:`support`}]])}
  <h2>5. ${m(`الشراكات`,`Partnerships`)} — ${h(S(t))}</h2>
  ${Kt([[re(`new`),m(`بانتظار موافقتك`,`Awaiting your approval`),`amber`,{view:`partner`,st:`new`}],[re(`approved`),m(`معتمدة بانتظار التنفيذ`,`Approved, to be carried out`),`blue`,{view:`partner`,st:`approved`}],[re(`done`),m(`منفذة`,`Carried out`),`green`,{view:`partner`,st:`done`}]])}
  <h2>6. ${m(`مكتبة الأدوات والاستعارة`,`Tool library and loans`)} — ${h(S(t))}</h2>
  ${Kt([[g(`new`),m(`طلبات بانتظار موافقتك`,`Requests awaiting your approval`),`amber`,{view:`lib`,st:`new`}],[g(`approved`),m(`معتمدة بانتظار التسليم`,`Approved, to hand over`),`blue`,{view:`lib`,st:`approved`}],[g(`out`),m(`مع المعلمين الآن`,`With teachers now`),`violet`,{view:`lib`,st:`out`}],[g(`late`),m(`متأخرة عن موعد الإرجاع`,`Overdue`),`red`,{view:`lib`,st:`late`}],[g(`returned`),m(`أُرجعت`,`Returned`),`green`,{view:`lib`,st:`returned`}],[ie.filter(e=>e.docAt).length,m(`موثقة بالصور`,`Documented with photos`),`pri`,{view:`lib`,st:`all`}]])}
  <h2>7. ${m(`أولياء الأمور`,`Parents`)} — ${h(S(t))}</h2>
  ${Kt([[_,m(`مشاركات أنشطة بانتظار مراجعتك`,`Activity submissions to review`),`amber`,{view:`acts`,tab:`subs`}],[v?`${y} / ${ae}`:`—`,m(`أكملوا استبيان الرضا`,`Completed the satisfaction survey`),`violet`,{view:`surveys`}]])}
  ${Mn()}
  <div class="card"><h2>${m(`آخر الإشعارات`,`Latest notifications`)}</h2>${an(6)?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${an(6)}</div>`:`<p class="mut">${m(`ستظهر هنا المذكرات والاختبارات والجدولات والطلبات الجديدة فور وصولها.`,`New notes, exams, schedules and requests will appear here as they arrive.`)}</p>`}</div>`},L.go=e=>$t(e.view,{...e.st?{st:e.st}:{},...e.tab?{tab:e.tab}:{}}),L.goSem=e=>$t(e.view,{sem:+e.sem,semView:e.view}),R.s.support=()=>{let e=[...D.requests.values()].sort((e,t)=>e.at<t.at?1:-1).slice(0,200).map(e=>{let t=Dt(e),n=D.rstat.get(e.id)||{},r={new:[`received`,m(`استلام`,`Receive`)],received:[`in_progress`,m(`بدء التدخل`,`Start`)],in_progress:[`completed`,m(`إكمال`,`Complete`)]}[t];return[T(_e,e.type),h(N(e.studentId)),h(e.teacher),h(e.note||`—`),_(e.at),T(ve,t),h([n.action,n.outcome].filter(Boolean).join(` — `)||`—`),`<div class="row">${r?U(`reqSet`,r[1],{cls:`s p`,d:{id:e.id,st:r[0]}}):``}${U(`reqDel`,m(`حذف`,`Delete`),{cls:`s d`,d:{id:e.id}})}</div>`]});return`${W(`طلبات الدعم الفوري`,`Instant Support Requests`)}${H([m(`النوع`,`Type`),m(`الطالب`,`Student`),m(`المعلم`,`Teacher`),m(`الملاحظة`,`Note`),m(`وقت الطلب`,`Requested`),m(`الحالة`,`Status`),m(`الإجراء والنتيجة`,`Action and outcome`),m(`الإجراءات`,`Actions`)],e,m(`لا توجد طلبات دعم.`,`No support requests.`))}`};async function Nn(e,t,n){await F(`reqSet`,{id:e,st:t,...n||{}}),Q()}L.reqSet=e=>{if(e.st!==`completed`)return Nn(e.id,e.st).catch(P);k.rqid=e.id,k.f.act=``,k.f.outc=``,q(()=>`${X(m(`إكمال الطلب`,`Complete request`))}${B(m(`الإجراء المتخذ`,`Action taken`),Rt(`act`))}${B(m(`النتيجة`,`Outcome`),Rt(`outc`))}<div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`reqDone`,m(`حفظ وإكمال`,`Save and complete`),{cls:`p`})}</div>`)},L.reqDone=()=>Nn(k.rqid,`completed`,{action:String(k.f.act||``).trim(),outcome:String(k.f.outc||``).trim()}).then(J).catch(P),L.reqDel=e=>Z(m(`حذف هذا الطلب من السجل؟`,`Delete this request from the log?`),async()=>{await F(`reqDel`,{id:e.id})},m(`حذف`,`Delete`));let Pn={type:[`نوع الاختبار`,`Exam type`],date:[`التاريخ`,`Date`],subject:[`المادة`,`Subject`],grade:[`الصف`,`Grade`],section:[`الشعبة`,`Section`],period:[`الحصة`,`Period`],notes:[`الملاحظات`,`Notes`]},Fn=(e,t)=>t==null||t===``?`—`:e===`type`?C(t):e===`date`?g(t):e===`subject`?b(t):e===`grade`?fe(+t):e===`section`?m(`شعبة `,`Section `)+t:e===`period`?pe(+t):String(t);L.schedHist=e=>{let t=D.schedules.get(e.id);t&&q(()=>`${X(m(`سجل تعديلات الجدولة`,`Schedule edit history`)+` — `+b(t.subject)+` — `+x(t.grade,t.section))}<ul class="tl">${[...t.log||[]].reverse().map(e=>`<li><div class="xs mut">${_(e.at)} — ${h(e.by)}</div>${(e.changes||[]).map(e=>typeof e==`string`?`<div class="sm">${h(e)}</div>`:`<div class="sm"><span class="b">${h(Pn[e.field]?m(Pn[e.field][0],Pn[e.field][1]):e.field)}:</span> ${h(Fn(e.field,e.from))} ${m(`←`,`→`)} ${h(Fn(e.field,e.to))}</div>`).join(``)||`<div class="sm mut">${m(`حفظ دون تغيير`,`Saved with no change`)}</div>`}</li>`).join(``)}</ul>`)},R.s.incoming=()=>{let e=A(),t=j(),n=k.st||`all`,r=[...D.schedules.values()].filter(r=>r.year===e&&+r.sem===t&&(n===`all`||Et(r)===n)).sort((e,t)=>e.date<t.date?-1:1).map(e=>{let t=Et(e);return[h(e.teacher),h(b(e.subject)),h(x(e.grade,e.section)),h(S(e.sem)),h(C(e.type)),g(e.date),h(pe(e.period)),h(e.notes||`—`)+((e.log||[]).length?`<div style="margin-top:4px">${U(`schedHist`,m(`سجل التعديلات (${e.log.length})`,`Edit history (${e.log.length})`),{cls:`s`,ic:`clock`,d:{id:e.id}})}</div>`:``),T(ge,t),`<div class="row">${t===`new`?U(`schedSet`,m(`تم الاستلام | Received`,`Received`),{cls:`s p`,d:{id:e.id,st:`received`}}):``}${t===`done`?``:U(`schedSet`,m(`تم التنفيذ | Completed`,`Completed`),{cls:`s`,d:{id:e.id,st:`done`}})}</div>`]});return`${W(`جدولة الاختبارات الواردة | Incoming Exam Schedules`,`Incoming Exam Schedules | جدولة الاختبارات الواردة`)}
  <div class="row sp">${Bt(!0)}<div class="row">${[[`all`,m(`الكل`,`All`)],...Object.keys(ge).map(e=>[e,w(ge,e)])].map(([e,t])=>`<button class="chk ${n===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${h(t)}</button>`).join(``)}</div></div>
  ${H([m(`اسم المعلم`,`Teacher`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`الفصل الدراسي`,`Semester`),m(`نوع الاختبار`,`Exam type`),m(`تاريخ الاختبار`,`Exam date`),m(`الحصة`,`Period`),m(`الملاحظات`,`Notes`),m(`الحالة`,`Status`),m(`الإجراءات`,`Actions`)],r,m(`لا توجد جدولات في هذا الفصل.`,`No schedules this semester.`))}`},L.schedSet=async e=>{try{await F(`schedSet`,{id:e.id,st:e.st}),G(`تم تحديث الحالة وإشعار المعلم.`,`Status updated and the teacher was notified.`),Q()}catch(e){P(e)}},R.s.reqs=()=>{let e=A(),t=j(),n=M(),r=z(`rs`),i=k.rsubs||[],a=k.rteach||{},o=0,s=n.map(n=>{let r=Ct(n,e,t);return o+=r.required,[`<span class="b">${h(n.name)}</span>`,h(x(n.grade,n.section)),h(S(t)),r.subs.map(e=>h(b(e))).join(`، `)||`<span class="mut">${m(`لم تُحدد`,`Not set`)}</span>`,r.required,r.uploaded,r.received,r.review,r.revision,r.ready,r.remaining,`<div class="row">${U(`reqEdit`,m(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{sid:n.id}})}${U(`stuFiles`,m(`الاختبارات`,`Exams`),{cls:`s`,ic:`file`,d:{sid:n.id}})}${U(`reqLog`,m(`السجل`,`Log`),{cls:`s`,ic:`clock`,d:{sid:n.id}})}</div>`]});return`${W(`تحديد الاختبارات المطلوبة للطلاب | Student Exam Requirements`,`Student Exam Requirements | تحديد الاختبارات المطلوبة للطلاب`,m(`هذه القائمة هي المصدر الوحيد الذي تعتمد عليه جميع التقارير في حساب المطلوب وغير المستلم.`,`This list is the only source every report uses to count what is required and what is missing.`))}
  <div class="row sp">${Bt(!0)}${U(`reqCopy`,m(`نسخ من فصل سابق`,`Copy from an earlier semester`),{ic:`copy`})}</div>
  <div class="card col"><h2>${m(`متطلبات طالب`,`Requirements for a student`)} — ${h(S(t))} ${h(e)}</h2>
  ${B(m(`الطالب`,`Student`),`<select data-f="rs" data-pick="1"><option value="">${m(`اختر الطالب…`,`Choose a student…`)}</option>${n.map(e=>Ft(e.id,e.name+` — `+x(e.grade,e.section),r)).join(``)}</select>`)}
  ${r?`<div class="f"><span>${m(`المواد المطلوبة`,`Required subjects`)} — ${m(`عدد الاختبارات المطلوبة`,`Required exam count`)}: <b>${i.length}</b></span><div class="row">${y.map(e=>`<label class="chk ${i.includes(e)?`on`:``}"><input type="checkbox" data-sub="${e}"${i.includes(e)?` checked`:``}>${h(b(e))}</label>`).join(``)}</div></div>
  ${i.length?`<div class="f"><span>${m(`المعلم المسؤول عن كل مادة (اختياري — يُطلب منه اختبار المادة ومذكرتها لهذا الطالب، ويظهر في تقرير غير المستلم)`,`Teacher responsible for each subject (optional — asked for this student’s exam and notes in the subject, and shown in the Not Received report)`)}</span><div class="fg">${i.map(e=>B(b(e),`<select data-rt="${e}"><option value="">${m(`غير محدد`,`Not set`)}</option>${Me().map(t=>Ft(t.name,t.name,a[e]||``)).join(``)}</select>`)).join(``)}</div></div>`:``}
  <div class="row">${U(`reqSave`,m(`حفظ المتطلبات`,`Save requirements`),{cls:`p`,ic:`check`})}</div>`:``}</div>
  <div class="row sp"><h2>${m(`حالة الاختبارات لكل طالب`,`Exam status per student`)}</h2><span class="bd c-blue">${m(`إجمالي الاختبارات المطلوبة لجميع الطلاب: `,`Total exams required for all students: `)}${o}</span></div>
  ${H([m(`اسم الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`الفصل`,`Semester`),m(`المواد المطلوبة`,`Required subjects`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`المستلم`,`Received`),m(`قيد المراجعة`,`Under review`),m(`يحتاج تعديل`,`Needs revision`),m(`جاهز للتسليم`,`Ready`),m(`المتبقي`,`Remaining`),m(`الإجراءات`,`Actions`)],s,m(`أضف الطلاب أولًا من قسم «الطلاب وأولياء الأمور».`,`Add students first under “Students & Parents”.`))}`};function In(e){let t=bt(e,A(),j())||{};k.f.rs=e,k.rsubs=[...t.subjects||[]],k.rteach={...t.teachers||{}}}L.reqEdit=e=>{In(e.sid),Q(),window.scrollTo(0,0)};async function Ln(e,t,n,r,i,a){await F(`reqsSave`,{sid:e,year:t,sem:n,subjects:r,teachers:i||{},note:a||``})}L.reqSave=async()=>{let e=z(`rs`);if(e)try{await Ln(e,A(),j(),k.rsubs||[],k.rteach),G(`تم حفظ المتطلبات. عدد الاختبارات المطلوبة لهذا الطالب: ${(k.rsubs||[]).length}`,`Requirements saved. Exams required for this student: ${(k.rsubs||[]).length}`),k.f.rs=``,k.rsubs=[],k.rteach={},Q()}catch(e){P(e)}},L.reqLog=e=>{let t=[...D.reqs.values()].filter(t=>t.studentId===e.sid).sort((e,t)=>e.id<t.id?1:-1);q(()=>`${X(m(`سجل متطلبات الطالب — `,`Requirement log — `)+N(e.sid))}${t.length?t.map(e=>`<h3>${h(e.year)} — ${h(S(e.sem))}</h3><p class="sm">${e.subjects.map(b).map(h).join(`، `)||`—`}</p><ul class="tl">${(e.log||[]).map(e=>`<li><div class="xs mut">${_(e.at)} — ${h(e.by)}</div><span class="sm">${e.added.length?m(`أضيف: `,`Added: `)+e.added.map(b).map(h).join(`، `):``} ${e.removed.length?m(` حُذف: `,` Removed: `)+e.removed.map(b).map(h).join(`، `):``}${!e.added.length&&!e.removed.length?m(`حفظ دون تغيير في المواد`,`Saved with no subject change`):``} ${h(e.note||``)}</span></li>`).join(``)}</ul>`).join(``):`<div class="empty">${m(`لا يوجد سجل بعد.`,`No log yet.`)}</div>`}`)},L.reqCopy=()=>{k.cp={y:A(),sem:j()===1?3:j()-1,m:null},j()===1&&(k.cp.y=ce[Math.max(0,ce.indexOf(A())-1)]),Rn(),q(zn,!0)};function Rn(){k.cp.m={},M().forEach(e=>k.cp.m[e.id]=[...xt(e.id,k.cp.y,k.cp.sem)])}function zn(){let e=k.cp;return`${X(m(`نسخ المتطلبات إلى `,`Copy requirements into `)+S(j())+` `+A())}<div class="row"><label class="row sm">${m(`من العام`,`From year`)}<select data-cp="y" style="width:auto">${ce.map(t=>Ft(t,t,e.y)).join(``)}</select></label><label class="row sm">${m(`الفصل`,`Semester`)}<select data-cp="sem" style="width:auto">${[1,2,3].map(t=>Ft(t,S(t),e.sem)).join(``)}</select></label></div><p class="sm mut">${m(`عدّل الاختيارات قبل الحفظ. الحفظ يستبدل متطلبات الفصل الحالي للطلاب الظاهرين.`,`Adjust the ticks before saving. Saving replaces the current semester’s requirements for the students shown.`)}</p><div class="tw"><table><thead><tr><th>${m(`الطالب`,`Student`)}</th>${y.map(e=>`<th class="n">${h(b(e))}</th>`).join(``)}</tr></thead><tbody>${M().map(t=>`<tr><td>${h(t.name)}</td>${y.map(n=>`<td class="n"><input type="checkbox" data-cps="${t.id}" data-k="${n}"${(e.m[t.id]||[]).includes(n)?` checked`:``}></td>`).join(``)}</tr>`).join(``)}</tbody></table></div><div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`copySave`,m(`حفظ في الفصل الحالي`,`Save into current semester`),{cls:`p`})}</div>`}L.copySave=async()=>{try{let e=e=>y.filter(t=>e.includes(t)).join();for(let t of M()){let n=k.cp.m[t.id]||[];e(n)!==e(xt(t.id,A(),j()))&&await Ln(t.id,A(),j(),n,(bt(t.id,k.cp.y,k.cp.sem)||{}).teachers,m(`نسخ من ${S(k.cp.sem)} ${k.cp.y}`,`Copied from ${S(k.cp.sem)} ${k.cp.y}`))}J(),G(`تم نسخ المتطلبات وحفظها.`,`Requirements copied and saved.`),Q()}catch(e){P(e)}},L.stuFiles=e=>{k.sf=e.sid,q(()=>{let e=Ne(k.sf),t=Ct(e,A(),j());return`${X(m(`اختبارات الطالب — `,`Student exams — `)+e.name+` — `+S(j()))}${H([m(`المادة`,`Subject`),m(`المعلم`,`Teacher`),m(`الملف`,`File`),m(`الحالة`,`Status`),m(`الإجراءات`,`Actions`)],t.items.map(t=>t.exam?[h(b(t.subject)),h(t.exam.teacher),h(vt(t.exam).file.name),T(he,t.status),`<div class="row">${sn(vt(t.exam).file)}${U(`examDel`,m(`حذف الاختبار`,`Delete exam`),{cls:`s d`,ic:`trash`,d:{id:t.exam.id}})}</div>`]:[h(b(t.subject)),h(Tt(e,t.subject,A(),j())||`—`),`—`,`<span class="bd c-gray">${m(`لم يُرفع`,`Not uploaded`)}</span>`,``]),m(`لم تُحدد مواد مطلوبة لهذا الطالب في هذا الفصل.`,`No required subjects set for this student this semester.`))}<p class="xs mut">${m(`حذف الاختبار يزيله من جميع القوائم والتقارير لكل الطلاب الذين يغطيهم، ويُشعر المعلم.`,`Deleting an exam removes it from every list and report for all students it covers, and notifies the teacher.`)}</p>`},!0)},L.examDel=e=>Z(m(`حذف هذا الاختبار المرفوع؟ سيُزال من القوائم والتقارير.`,`Delete this uploaded exam? It will be removed from lists and reports.`),async()=>{await F(`examDel`,{id:e.id}),G(`حُذف الاختبار.`,`Exam deleted.`),e.from===`rev`?J():Y()},m(`حذف`,`Delete`));function Bn(e){let t={sem:[m(`الفصل`,`Semester`),[[``,m(`كل الفصول`,`All semesters`)],...V.sem()]],subject:[m(`المادة`,`Subject`),[[``,m(`كل المواد`,`All subjects`)],...V.subj()]],teacher:[m(`المعلم`,`Teacher`),[[``,m(`كل المعلمين`,`All teachers`)],...[...new Set([...D.exams.values(),...D.schedules.values()].map(e=>e.teacher))].sort().map(e=>[e,e])]],student:[m(`الطالب`,`Student`),[[``,m(`كل الطلاب`,`All students`)],...V.stu()]],grade:[m(`الصف`,`Grade`),[[``,m(`كل الصفوف`,`All grades`)],...V.grade()]],section:[m(`الشعبة`,`Section`),[[``,m(`كل الشعب`,`All sections`)],...V.sec()]],status:[m(`الحالة`,`Status`),[[``,m(`كل الحالات`,`All statuses`)],...[`awaiting`,`received`,`review`,`revision`,`ready`].map(e=>[e,w(he,e)])]],year:[m(`العام الدراسي`,`Academic year`),[...e.includes(`allyears`)?[[`all`,m(`كل الأعوام`,`All years`)]]:[],...V.year()]]};return`<div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${e.filter(e=>t[e]).map(e=>B(t[e][0],`<select data-f="q_${e}" data-re="1">${t[e][1].map(([t,n])=>Ft(t,n,e===`year`?z(`q_year`,A()):e===`status`?z(`q_status`,k.st&&k.st!==`all`?k.st:``):z(`q_`+e))).join(``)}</select>`)).join(``)}</div></div>`}function Vn(e){let t=z(`q_year`,A()),n=e||z(`q_status`,k.st&&k.st!==`all`?k.st:``),r=e=>z(`q_`+e);return yt(t===`all`?null:t,r(`sem`)).filter(e=>(!r(`subject`)||e.subject===r(`subject`))&&(!r(`teacher`)||e.teacher===r(`teacher`))&&(!r(`grade`)||+e.grade==+r(`grade`))&&(!r(`section`)||+e.section==+r(`section`))&&(!n||(n===`revision`?[`revision`,`resub`].includes(I(e)):I(e)===n))&&(!r(`student`)||wt(e).some(e=>e.id===r(`student`)))).sort((e,t)=>e.at<t.at?1:-1)}R.s.review=()=>`${W(`مراجعة اختبارات نهاية الفصول | Final Exam Review`,`Final Exam Review | مراجعة اختبارات نهاية الفصول`)}${Bn([`year`,`sem`,`subject`,`teacher`,`grade`,`section`,`status`])}
  ${H([m(`اسم المعلم`,`Teacher`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`الفصل الدراسي`,`Semester`),m(`تاريخ الرفع`,`Uploaded`),m(`اسم الملف`,`File name`),m(`الطلاب الذين ينطبق عليهم`,`Students it applies to`),m(`الحالة`,`Status`),``],Vn().map(e=>{let t=wt(e);return[h(e.teacher),h(b(e.subject)),h(Pe(e)),h(S(e.sem)),_(vt(e).at),h(vt(e).file.name)+(e.versions.length>1?` <span class="bd c-gray">${m(`نسخة `,`v`)}${e.versions.length}</span>`:``),t.length?t.map(e=>h(e.name)).join(`، `):`<span class="mut">${m(`لا يوجد طالب مطلوب منه هذه المادة في هذه الشعبة`,`No student in this section requires this subject`)}</span>`,T(he,I(e)),`<div class="row">${U(`examOpen`,m(`فتح ومراجعة`,`Open and review`),{cls:`s p`,ic:`eye`,d:{id:e.id}})}${U(`examDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id,from:`tbl`}})}</div>`]}),m(`لا توجد اختبارات مطابقة.`,`No matching exams.`))}`,L.examOpen=e=>{let t=D.exams.get(e.id);if(!t||t.deleted)return K(`هذا الاختبار غير موجود.`,`This exam no longer exists.`);k.xid=e.id,k.f.xcomment=``,k.xneed=!1,k.pv=vt(t).file,q(Hn,!0),Qe(k.pv,`pv`)};function Hn(){let e=D.exams.get(k.xid),t=I(e),n=vt(e).file,r=wt(e);return`${X(b(e.subject)+` — `+S(e.sem)+` — `+Pe(e))}
  <div class="row sp"><div class="sm"><span class="b">${h(e.teacher)}</span> — ${_(vt(e).at)} — ${m(`النسخة`,`Version`)} ${e.versions.length}<br>${Jt(n)}</div><div class="row">${T(he,t)}${U(`dl`,m(`تنزيل`,`Download`),{cls:`s`,ic:`dl`})}${U(`examDel`,m(`حذف الاختبار`,`Delete exam`),{cls:`s d`,ic:`trash`,d:{id:e.id,from:`rev`}})}</div></div>
  <p class="sm"><span class="mut">${m(`ينطبق على: `,`Applies to: `)}</span>${r.map(e=>h(e.name)).join(`، `)||m(`لا أحد وفق قائمة المتطلبات`,`nobody, per the requirements list`)}</p>
  <div class="pv" id="pv"></div>
  <div class="col" style="gap:8px"><h3>${m(`تغيير حالة المراجعة`,`Change review status`)}</h3>
  <div class="row">${U(`xset`,m(`تم الاستلام | Received`,`Received`),{d:{st:`received`}})}${U(`xset`,m(`قيد المراجعة | Under Review`,`Under Review`),{d:{st:`review`}})}${U(`xneed`,m(`طلب التعديل | Revision Required`,`Revision Required`),{cls:`d`})}${U(`xset`,m(`جاهز للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs Submission`),{cls:`p`,d:{st:`ready`}})}</div>
  <p class="xs mut">${m(`«تم الاستلام» تأكيد استلام فقط. «جاهز للتسليم» لا يعني اعتماد الشؤون الأكاديمية النهائي.`,`“Received” only confirms receipt. “Ready for submission” is not final approval by Academic Affairs.`)}</p>
  <div id="xneed" ${k.xneed?``:`hidden`}>${B(m(`الملاحظات والتعديلات المطلوبة (إلزامي)`,`Required comments and changes (mandatory)`),Rt(`xcomment`))}<div class="row" style="margin-top:8px">${U(`xset`,m(`إرسال طلب التعديل للمعلم`,`Send revision request to teacher`),{cls:`p`,d:{st:`revision`}})}</div></div></div>
  <h3>${m(`سجل مراجعة الاختبار`,`Exam review history`)}</h3>${wn(e)}`}L.xneed=()=>{k.xneed=!0;let e=d(`#xneed`);if(e){e.hidden=!1;let t=e.querySelector(`textarea`);t&&t.focus()}},L.xset=async e=>{let t=D.exams.get(k.xid),n=e.st,r=n===`revision`?String(k.f.xcomment||``).trim():``;if(n===`revision`&&r.length<3)return K(`اكتب الملاحظات والتعديلات المطلوبة قبل الإرسال.`,`Write the required comments and changes before sending.`);try{await F(`xset`,{id:t.id,st:n,comment:r}),J(),G(`تم تحديث حالة الاختبار وإشعار المعلم.`,`Exam status updated and the teacher was notified.`),Q()}catch(e){P(e)}},R.s.memos=()=>{if(!Ht())return Ut([`مذكرات الطلاب`,`Student Notes`],m(`اضغط لمراجعة واعتماد مذكرات هذا الفصل`,`Tap to review and approve this semester’s notes`));let e=A(),t=j(),n=0,r=0;return M().forEach(i=>Dn(i.id,e).forEach(a=>{n++,Tn(i.id,a,e,t)&&r++})),`${W(`مذكرات الطلاب`,`Student Notes`,m(`المذكرات فصلية. الأخضر: تم الرفع. الأزرق: معتمدة ومتاحة لولي الأمر. اضغط المادة للمعاينة والاعتماد.`,`Notes are per semester. Green: uploaded. Blue: approved and shared with the parent. Tap a subject to preview and approve.`))}<div class="row sp">${Bt()}<div class="row"><span class="bd c-green">${m(`مذكرات مرفوعة من المطلوب: `,`Required notes uploaded: `)}${r} / ${n}</span>${U(`mreqOpen`,m(`تحديد المذكرات المطلوبة لكل طالب`,`Set required notes per student`),{cls:`p`,ic:`check`})}</div></div>${Wt()}${An(`memoOpen`)}`},L.mreqOpen=()=>{let e=A();k.mq={},M().forEach(t=>k.mq[t.id]=[...Dn(t.id,e)]),q(()=>`${X(m(`المذكرات المطلوبة لكل طالب — `,`Required notes per student — `)+A())}<p class="sm mut">${m(`ضع علامة على المواد المطلوب رفع مذكرة لها لكل طالب. التحديد واحد للعام ويُطبَّق على الفصول الثلاثة: تُطلب مذكرة لكل مادة محددة في كل فصل. يظهر لمعلم التعليم العام المواد المحددة فقط.`,`Tick the subjects that need notes for each student. The choice is set once for the year and applies to all three semesters: a note is required for each ticked subject every semester. General education teachers see only the ticked subjects.`)}</p><div class="tw"><table><thead><tr><th>${m(`الطالب`,`Student`)}</th>${y.map(e=>`<th class="n">${h(b(e))}</th>`).join(``)}<th class="n">${m(`العدد`,`Count`)}</th></tr></thead><tbody>${M().map(e=>`<tr><td>${h(e.name)}<div class="xs mut">${h(x(e.grade,e.section))}</div></td>${y.map(t=>`<td class="n"><input type="checkbox" data-mq="${e.id}" data-k="${t}"${k.mq[e.id].includes(t)?` checked`:``}></td>`).join(``)}<td class="n b" id="mqc_${e.id}">${k.mq[e.id].length}</td></tr>`).join(``)}</tbody></table></div><div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`mreqSave`,m(`حفظ`,`Save`),{cls:`p`})}</div>`,!0)},L.mreqSave=async()=>{let e=A();try{let t={};for(let e of M())t[e.id]=y.filter(t=>(k.mq[e.id]||[]).includes(t));await F(`mreqSave`,{year:e,map:t}),J(),G(`تم حفظ المذكرات المطلوبة.`,`Required notes saved.`),Q()}catch(e){P(e)}},L.memoApprove=async()=>{let{sid:e,sj:t,sem:n}=k.memo,r=(Tn(e,t,A(),n)||{}).id,i=(D.mrev.get(r)||{}).approved;try{await F(`memoApprove`,{id:r,on:!i}),Y(),Q()}catch(e){P(e)}};let Un=()=>{let e;do e=String(Math.floor(1e5+Math.random()*9e5));while(M().some(t=>t.parentCode===e));return e};R.s.students=()=>`${W(`الطلاب وأولياء الأمور`,`Students & Parents`,m(`رمز الدخول يربط ولي الأمر بأبنائه؛ استخدم الرمز نفسه للإخوة.`,`The access code links a parent to their children; use the same code for siblings.`))}
  <div class="row">${U(`stuForm`,m(`إضافة طالب`,`Add student`),{cls:`p`,ic:`plus`})}</div>
  ${H([m(`اسم الطالب`,`Student`),m(`الصف`,`Grade`),m(`الشعبة`,`Section`),m(`ولي الأمر`,`Parent`),m(`رمز دخول ولي الأمر`,`Parent access code`),m(`الإجراءات`,`Actions`)],M().map(e=>[`<span class="b">${h(e.name)}</span>`,h(fe(e.grade)),+e.section?e.section:`<span class="bd c-red">${m(`غير محددة`,`Not set`)}</span>`,h(e.parentName||`—`),e.parentCode?`<span class="ltr b">${h(e.parentCode)}</span>`:e.parentCodeSet?`<span class="bd c-green">${m(`محفوظ`,`Saved`)}</span>`:`<span class="mut">${m(`لم يُصدر`,`Not issued`)}</span>`,`<div class="row">${U(`stuFiles`,m(`ملفات الطالب`,`Student files`),{cls:`s`,ic:`file`,d:{id:e.id}})}${U(`stuForm`,m(`تعديل`,`Edit`),{cls:`s`,ic:`edit`,d:{id:e.id}})}${U(`stuDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),m(`لا يوجد طلاب. أضف أول طالب.`,`No students. Add the first one.`))}`,L.stuForm=e=>{let t=e.id?Ne(e.id):null;k.sid=e.id||null,k.f={...k.f,sn:t?t.name:``,sg:t?t.grade:``,ss:t&&t.section||``,spn:t&&t.parentName||``,spc:t&&t.parentCode||``,sclr:!1},q(()=>`${X(k.sid?m(`تعديل بيانات الطالب`,`Edit student`):m(`إضافة طالب`,`Add student`))}<div class="fg">${B(m(`اسم الطالب`,`Student name`),Lt(`sn`),`w`)}${B(m(`الصف`,`Grade`),It(`sg`,V.grade()))}${B(m(`الشعبة`,`Section`),It(`ss`,V.sec(),{ph:m(`غير محددة`,`Not set`)}))}${B(m(`اسم ولي الأمر`,`Parent name`),Lt(`spn`))}${B(m(`رمز دخول ولي الأمر`,`Parent access code`),`<div class="row" style="flex-wrap:nowrap"><input type="text" class="ltr" data-f="spc" value="${h(z(`spc`))}">${U(`stuCode`,m(`توليد`,`Generate`),{cls:`s`})}</div>`)}</div>${(()=>{let e=k.sid?Ne(k.sid):null;return l||!e||e.parentCode||!(e.parentCodeSet||k.f.sclr)?``:`<p class="xs mut">${k.f.sclr?m(`سيُلغى رمز ولي الأمر عند الحفظ.`,`The parent code will be removed when you save.`):m(`لهذا الطالب رمز محفوظ ولا يُعرض لحمايته. اترك الحقل فارغًا لإبقائه، أو اكتب رمزًا جديدًا ليحل محله.`,`This student has a saved code that is not shown, to protect it. Leave the field empty to keep it, or type a new code to replace it.`)}</p>${k.f.sclr?``:`<div class="row">${U(`stuClr`,m(`إلغاء الرمز المحفوظ`,`Remove the saved code`),{cls:`s d`})}</div>`}`})()}<div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`stuSave`,m(`حفظ`,`Save`),{cls:`p`})}</div>`)};let Wn=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return e})();function Gn(e){let t=4294967295;for(let n=0;n<e.length;n++)t=Wn[(t^e[n])&255]^t>>>8;return(t^4294967295)>>>0}function Kn(e){let t=new TextEncoder,n=new Date,r=n.getFullYear()-1980<<9|n.getMonth()+1<<5|n.getDate(),i=[],a=[],o=0;for(let n of e){let e=t.encode(n.name),s=Gn(n.data),c=n.data.length,l=new DataView(new ArrayBuffer(30)),u=new DataView(new ArrayBuffer(46));l.setUint32(0,67324752,!0),l.setUint16(4,20,!0),l.setUint16(6,2048,!0),l.setUint16(12,r,!0),l.setUint32(14,s,!0),l.setUint32(18,c,!0),l.setUint32(22,c,!0),l.setUint16(26,e.length,!0),u.setUint32(0,33639248,!0),u.setUint16(4,20,!0),u.setUint16(6,20,!0),u.setUint16(8,2048,!0),u.setUint16(14,r,!0),u.setUint32(16,s,!0),u.setUint32(20,c,!0),u.setUint32(24,c,!0),u.setUint16(28,e.length,!0),u.setUint32(42,o,!0),i.push(new Uint8Array(l.buffer),e,n.data),a.push(new Uint8Array(u.buffer),e),o+=30+e.length+c}let s=a.reduce((e,t)=>e+t.length,0),c=new DataView(new ArrayBuffer(22));return c.setUint32(0,101010256,!0),c.setUint16(8,e.length,!0),c.setUint16(10,e.length,!0),c.setUint32(12,s,!0),c.setUint32(16,o,!0),new Blob([...i,...a,new Uint8Array(c.buffer)],{type:`application/zip`})}let qn=()=>+(z(`fsem`)||j());function Jn(e,t,n){let r=[];for(let i of D.memos.values())if(String(i.studentId)===String(e)&&i.year===t&&+(i.sem||1)===n){let e=!!(D.mrev.get(i.id)||{}).approved;r.push({kind:`memo`,sj:i.subject,f:vt(i).file,teacher:vt(i).teacher,ok:e,st:e?m(`معتمدة`,`Approved`):m(`بانتظار اعتمادك`,`Awaiting your approval`),ap:e,pdl:i.parentDl||``})}for(let i of yt(t,n))if(String(i.studentId)===String(e)){let e=I(i);r.push({kind:`exam`,sj:i.subject,f:vt(i).file,teacher:i.teacher,ok:e===`ready`,st:w(he,e)})}return r.sort((e,t)=>e.kind===t.kind?y.indexOf(e.sj)-y.indexOf(t.sj):e.kind===`memo`?-1:1)}function Yn(){let e=k.fsid,t=A(),n=qn(),r=Jn(e,t,n),i=r.filter(e=>!e.f.removed),a=i.filter(e=>e.ok),o=a.filter(e=>e.kind===`memo`&&!e.pdl).length,s=a.reduce((e,t)=>e+(t.f.size||0),0),c=e=>e.kind===`memo`?m(`مذكرة`,`Notes`):m(`اختبار نهاية الفصل`,`Final exam`),l=e=>e.f.removed?`<span class="bd c-gray">${m(`حُذف الملف لتوفير المساحة`,`File removed to save space`)}</span>`:e.ok?`<span class="bd c-green">${h(e.st)} — ${m(`يمكن حذف ملفه`,`file can be removed`)}</span>`:`<span class="bd c-amber">${h(e.st)} — ${m(`قيد العمل، لا يُحذف الآن`,`in progress, not removed now`)}</span>`,u=e=>e.kind===`memo`?e.ap?e.pdl?`<span class="bd c-green">${m(`نزّلها يوم `,`Downloaded on `)}${h(g(e.pdl))}</span>`:`<span class="bd c-amber">${m(`لم ينزّلها بعد`,`Not downloaded yet`)}</span>`:`<span class="xs mut">${m(`لم تُتح له بعد`,`Not shared yet`)}</span>`:`<span class="mut">—</span>`;return`${X(m(`ملفات الطالب: `,`Student files: `)+N(e))}
  <div class="fg">${B(m(`الفصل الدراسي`,`Semester`),It(`fsem`,V.sem(),{ph:!1,re:!0,val:n}))}<div class="f"><span>${m(`العام الدراسي`,`School year`)}</span><b>${h(t)}</b></div></div>
  ${H([m(`النوع`,`Type`),m(`المادة`,`Subject`),m(`الملف`,`File`),m(`الحالة`,`Status`),m(`ولي الأمر`,`Parent`),``],r.map(e=>[h(c(e)),h(b(e.sj)),`${h(e.f.name)}<br><span class="xs mut">${v(e.f.size||0)} — ${h(e.teacher)}</span>`,l(e),u(e),e.f.removed?``:sn(e.f)]),m(`لا توجد مذكرات أو اختبارات مرفوعة لهذا الطالب في هذا الفصل.`,`No notes or exams uploaded for this student this semester.`))}
  ${i.length?`<div class="card col"><h3>${m(`1. احفظ نسخة عندك`,`1. Keep a copy`)}</h3><p class="sm mut">${m(`ينزّل الملفات الحالية (${i.length}) في ملف مضغوط واحد.`,`Downloads the current files (${i.length}) in one ZIP file.`)}</p><div class="row">${U(`stuZip`,k.zipBusy?m(`جارٍ تجهيز الملف…`,`Preparing…`):m(`تنزيل كل ملفات الطالب (ZIP)`,`Download all student files (ZIP)`),{cls:`p`,ic:`dl`,dis:!!k.zipBusy})}</div></div>`:``}
  ${a.length?`<div class="card col" style="border-color:var(--red)"><h3>${m(`2. حذف الملفات وإبقاء السجل`,`2. Remove the files, keep the records`)}</h3>
  <p class="sm">${m(`يحذف ${a.length} ملف (${v(s)}): المذكرات المعتمدة والاختبارات الجاهزة للتسليم فقط. يبقى السجل كاملاً في تقرير المعلم وتقاريرك، ولا تُرسل إشعارات. لا يمكن استرجاع الملفات المحذوفة.`,`Removes ${a.length} file(s) (${v(s)}): approved notes and exams ready for Academic Affairs only. Records stay complete in teacher and platform reports; no notifications are sent. Removed files cannot be recovered.`)}</p>
  ${o?`<p class="sm" style="color:var(--red)">${m(`تنبيه: ${o} مذكرة لم ينزّلها ولي الأمر بعد.`,`Warning: the parent has not downloaded ${o} note(s) yet.`)}</p>`:``}
  <div class="fg">${tr(`fpw`)}<div class="f"><span>&nbsp;</span>${U(`stuFree`,m(`حذف الملفات وإبقاء السجل`,`Remove files, keep records`),{cls:`d`,ic:`trash`})}</div></div></div>`:``}`}L.stuFiles=e=>{k.fsid=e.id,k.f.fsem=String(j()),k.f.fpw=``,k.zipBusy=!1,q(Yn,!0)};let Xn=e=>String(e).replace(/[\\/:*?"<>|]+/g,`-`).trim();L.stuZip=async()=>{let e=A(),t=qn(),n=Jn(k.fsid,e,t).filter(e=>!e.f.removed);if(n.length){k.zipBusy=!0,Y();try{let r=new Set,i=[];for(let e of n){let t=Xn(`${e.kind===`memo`?m(`مذكرة`,`Notes`):m(`اختبار`,`Exam`)} ${b(e.sj)}`),n=t+`.`+e.f.ext,a=2;for(;r.has(n);)n=`${t} (${a++}).${e.f.ext}`;r.add(n),i.push({name:n,data:new Uint8Array(await(await Ye(e.f)).arrayBuffer())})}await Xe(Xn(`${N(k.fsid)} — ${S(t)} ${e}`)+`.zip`,Kn(i))}catch{K(`تعذّر تجهيز الملف المضغوط. حاول مرة أخرى.`,`Could not prepare the ZIP file. Try again.`)}k.zipBusy=!1,Y()}},L.stuFree=()=>{let e=String(z(`fpw`));if(!e)return K(`اكتب رمز الحماية الصحيح لتأكيد الحذف.`,`Type the correct security code to confirm.`);let t=A(),n=qn(),r=N(k.fsid);Z(m(`حذف ملفات «${r}» في ${S(n)} ${t} مع إبقاء السجل؟ تأكد أنك نزّلت نسخة منها. لا يمكن استرجاع الملفات بعد الحذف.`,`Remove the files of “${r}” for ${S(n)} ${t} and keep the records? Make sure you downloaded a copy. Removed files cannot be recovered.`),async()=>{let r=await F(`stuFilesFree`,{sid:+k.fsid,year:t,sem:n,password:e});k.f.fpw=``,Y(),G(`حُذف ${r.memos+r.exams} ملف ووُفّرت ${v(r.bytes)}.`,`Removed ${r.memos+r.exams} file(s), freed ${v(r.bytes)}.`)},m(`حذف الملفات`,`Remove files`))},L.stuCode=()=>{k.f.spc=Un(),Y()},L.stuClr=()=>{k.f.sclr=!0,k.f.spc=``,Y()},L.stuSave=async()=>{let e=k.f,t=String(e.sn||``).trim();if(t.length<3||!e.sg)return K(`اكتب اسم الطالب واختر الصف.`,`Type the student name and choose the grade.`);try{await F(`stuSave`,{...k.sid?{id:k.sid}:{},name:t,grade:+e.sg,section:+e.ss||0,parentName:String(e.spn||``).trim(),parentCode:String(e.spc||``).trim(),...e.sclr&&!String(e.spc||``).trim()?{clearCode:!0}:{}}),J(),G(`تم حفظ بيانات الطالب.`,`Student saved.`),Q()}catch(e){P(e)}},L.stuDel=e=>Z(m(`حذف الطالب «${N(e.id)}» من القوائم؟ تبقى سجلاته السابقة محفوظة في الأرشيف.`,`Remove “${N(e.id)}” from the lists? Earlier records stay in the archive.`),async()=>{await F(`stuDel`,{id:e.id}),G(`حُذف الطالب من القوائم.`,`Student removed from the lists.`)},m(`حذف`,`Delete`)),R.s.teachers=()=>`${W(`المعلمون`,`Teachers`,l?m(`تظهر هذه الأسماء في قائمة الدخول وفي قوائم المنصة.`,`These names appear in the sign-in list and across the platform.`):m(`يدخل كل معلم برمز شخصي من 6 أرقام. يظهر الرمز مرة واحدة عند توليده، فاطبعه أو سلّمه للمعلم مباشرة.`,`Each teacher signs in with a personal 6-digit code. A code is shown once when it is made, so print it or hand it to the teacher straight away.`))}
  ${l?``:(()=>{let e=Me().filter(e=>!e.hasCode).length;return`<div class="card col"><h2>${m(`الرموز الشخصية للمعلمين`,`Teachers’ personal codes`)}</h2><p class="sm mut">${e?m(`${e} معلم بلا رمز بعد، ولا يستطيعون الدخول حتى يستلموا رموزهم.`,`${e} teacher(s) have no code yet and cannot sign in until they get one.`):m(`لكل المعلمين رموز. توليد رمز جديد لمعلم يخرجه من المنصة ويُلغي رمزه القديم.`,`Every teacher has a code. A new code for a teacher signs them out and ends their old code.`)}</p>${e?`<div class="row">${U(`tCodeMissing`,m(`توليد رموز لمن ليس له رمز`,`Make codes for teachers without one`),{cls:`p`,ic:`plus`})}</div>`:``}</div>`})()}
  <div class="card"><div class="fg">${B(m(`اسم المعلم`,`Teacher name`),Lt(`tn`))}${B(m(`التخصص`,`Subject`),Lt(`ts`))}<div class="f"><span>&nbsp;</span>${U(`tAdd`,m(`إضافة معلم`,`Add teacher`),{cls:`p`,ic:`plus`})}</div></div></div>
  ${l?H([m(`اسم المعلم`,`Teacher`),m(`التخصص`,`Subject`),``],Me().map(e=>[h(e.name),h(ue(e.subject)||`—`),U(`tDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})]),m(`لا يوجد معلمون في القائمة.`,`No teachers in the list.`)):H([m(`اسم المعلم`,`Teacher`),m(`التخصص`,`Subject`),m(`الرمز الشخصي`,`Personal code`),``],Me().map(e=>[h(e.name),h(ue(e.subject)||`—`),e.hasCode?`<span class="bd c-green">${m(`مُسلَّم`,`Issued`)}</span>`:`<span class="bd c-red">${m(`بلا رمز`,`No code`)}</span>`,`<div class="row">${U(`tCodeOne`,e.hasCode?m(`رمز جديد`,`New code`):m(`توليد رمز`,`Make code`),{cls:`s`,d:{id:e.id}})}${U(`tDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),m(`لا يوجد معلمون في القائمة.`,`No teachers in the list.`))}`;function Zn(e){k.tcodes=e,q(()=>`${X(m(`الرموز الجديدة`,`New codes`))}<p class="sm mut">${m(`لن تظهر هذه الرموز مرة أخرى. اطبع القائمة أو انسخها الآن، وسلّم كل معلم رمزه وحده.`,`These codes will not be shown again. Print or copy the list now, and give each teacher only their own code.`)}</p>${H([m(`اسم المعلم`,`Teacher`),m(`التخصص`,`Subject`),m(`الرمز`,`Code`)],(k.tcodes||[]).map(e=>[h(e.name),h(ue(e.subject)||`—`),`<span class="ltr b">${h(e.code)}</span>`]),``)}<div class="row" style="justify-content:flex-end">${U(`tCodesCopy`,m(`نسخ القائمة`,`Copy list`),{cls:`s`})}${U(`tCodesPrint`,m(`طباعة`,`Print`),{cls:`s`})}${U(`close`,m(`تم`,`Done`),{cls:`p`})}</div>`,!0)}L.tCodeOne=e=>{let t=D.teachers.get(e.id)||{},n=async()=>{try{Zn((await F(`tCode`,{id:e.id})).codes)}catch(e){P(e)}};if(!t.hasCode)return n();Z(m(`رمز جديد لـ«${t.name}»؟ يتوقف رمزه القديم ويخرج من المنصة حتى يدخل بالرمز الجديد.`,`New code for “${t.name}”? Their old code stops working and they are signed out until they use the new one.`),n,m(`رمز جديد`,`New code`))},L.tCodeMissing=async()=>{try{Zn((await F(`tCode`,{missing:!0})).codes)}catch(e){P(e)}},L.tCodesCopy=async()=>{try{await navigator.clipboard.writeText((k.tcodes||[]).map(e=>`${e.name}\t${e.code}`).join(`
`)),G(`نُسخت القائمة.`,`List copied.`)}catch{K(`تعذّر النسخ؛ استخدم الطباعة.`,`Could not copy; use Print instead.`)}},L.tCodesPrint=()=>{let e=window.open(``,`_blank`);if(!e)return K(`اسمح بالنوافذ المنبثقة للطباعة.`,`Allow pop-ups to print.`);e.document.write(`<html dir="rtl"><head><meta charset="utf-8"><title>${m(`رموز المعلمين`,`Teacher codes`)}</title><style>body{font-family:sans-serif}div{border:1px dashed #999;padding:12px;margin:8px 0;page-break-inside:avoid}b{font-size:22px;letter-spacing:3px}</style></head><body>${(k.tcodes||[]).map(e=>`<div>${h(e.name)}<br>${m(`رمزك الشخصي لدخول منصة دعم`,`Your personal Daam sign-in code`)}: <b dir="ltr">${h(e.code)}</b></div>`).join(``)}</body></html>`),e.document.close(),e.print()},L.tAdd=async()=>{let e=String(z(`tn`)).trim().replace(/\s+/g,` `);if(e.length<3)return K(`اكتب اسم المعلم.`,`Type the teacher name.`);if(Me().some(t=>t.name===e))return K(`هذا الاسم موجود في القائمة.`,`This name is already in the list.`);try{await F(`tAdd`,{name:e,subject:String(z(`ts`)).trim()}),k.f.tn=``,k.f.ts=``,G(`أضيف المعلم.`,`Teacher added.`),Q()}catch(e){P(e)}},L.tDel=e=>Z(m(`حذف «${(D.teachers.get(e.id)||{}).name}» من قائمة المعلمين؟ تبقى اختباراته السابقة محفوظة.`,`Remove “${(D.teachers.get(e.id)||{}).name}” from the teacher list? Their earlier exams stay saved.`),async()=>{await F(`tDel`,{id:e.id})},m(`حذف`,`Delete`)),R.s.settings=()=>`${W(`الإعدادات`,`Settings`)}${cr()}${l?``:`<div class="card col"><h2>${m(`رموز دخول معلمي التعليم العام`,`General education teacher sign-in codes`)}</h2><p class="sm mut">${m(`لكل معلم رمز شخصي يُولَّد من صفحة المعلمين.`,`Each teacher has a personal code, made on the Teachers page.`)}</p><div class="row">${U(`goTeachers`,m(`فتح صفحة المعلمين`,`Open the Teachers page`),{cls:`s`})}</div></div>`}${l?`<div class="card col"><h2>${m(`كلمة مرور معلمي التربية الخاصة`,`Special education password`)}</h2><div class="fg">${B(m(`كلمة المرور الحالية`,`Current password`),`<input type="password" class="ltr" data-f="pwo" autocomplete="off" value="${h(z(`pwo`))}">`)}${B(m(`كلمة المرور الجديدة (6 أحرف على الأقل)`,`New password (at least 6 characters)`),`<input type="password" class="ltr" data-f="pwn" autocomplete="off" value="${h(z(`pwn`))}">`)}<div class="f"><span>&nbsp;</span>${U(`pwChange`,m(`تغيير كلمة المرور`,`Change password`),{cls:`p`})}</div></div></div>`:``}
  <div class="card col"><h2>${m(`العام والفصل الدراسي الحالي`,`Current academic year and semester`)}</h2><p class="sm mut">${m(`يحددان ما يظهر افتراضيًا لجميع المستخدمين، وما يراه ولي الأمر من أنشطة واستبيان.`,`These set what everyone sees by default, and which activities and survey parents see.`)}</p><div class="fg">${B(m(`العام الدراسي`,`Academic year`),It(`cy`,V.year(),{val:z(`cy`,Ae()),ph:!1}))}${(()=>{let e=D.settings.get(`main`)||{},t=k.f.cauto==null?e.auto!==!1:k.f.cauto;return`${B(m(`الفصل الدراسي`,`Semester`),t?`<input type="text" value="${h(S(je())+` — `+m(`تلقائي`,`automatic`))}" disabled>`:It(`cs`,V.sem(),{val:z(`cs`,e.manualSem||je()),ph:!1}))}</div>
  <label class="chk ${t?`on`:``}"><input type="checkbox" data-cauto="1"${t?` checked`:``}>${m(`تحديد الفصل الحالي تلقائيًا حسب التقويم الأكاديمي`,`Set the current semester automatically from the academic calendar`)}</label>
  <p class="xs mut">${m(`التقويم الأكاديمي 2026-2027: الفصل الأول من 24 أغسطس 2026، والثاني من 4 يناير 2027، والثالث من 12 أبريل 2027. ألغِ التحديد لاختيار الفصل يدويًا؛ يبقى اختيارك حتى تغيّره أو تعيد التحديد التلقائي.`,`Academic calendar 2026-2027: first semester from 24 August 2026, second from 4 January 2027, third from 12 April 2027. Untick to choose the semester by hand; your choice stays until you change it or turn automatic back on.`)}</p>`})()}<div class="row">${U(`setSave`,m(`حفظ`,`Save`),{cls:`p`})}</div></div>
  <div class="card col"><h2>${m(`التنبيه الصوتي والنطق`,`Sound and voice alerts`)}</h2><div class="row"><label class="chk ${ke.sound?`on`:``}"><input type="checkbox" data-pref="sound"${ke.sound?` checked`:``}>${m(`نغمة التنبيه`,`Alert chime`)}</label><label class="chk ${ke.voice?`on`:``}"><input type="checkbox" data-pref="voice"${ke.voice?` checked`:``}>${m(`النطق الصوتي للإشعار`,`Read notifications aloud`)}</label>${U(`testSnd`,m(`تجربة الصوت`,`Test sound`),{ic:`snd`})}</div><p class="xs mut">${m(`يعمل الصوت بعد أول ضغطة داخل المنصة، ويتبع إعدادات المتصفح والجهاز.`,`Sound works after your first tap in the platform and follows browser and device settings.`)}</p></div>
  <div class="card col" style="border-color:var(--red)"><h2>${m(`بدء التشغيل الفعلي: حذف بيانات التجربة`,`Going live: delete test data`)}</h2><p class="sm mut">${m(`يحذف كل ما أُدخل أثناء التجربة ويُبقي أسماء الطلاب والمعلمين ورموز أولياء الأمور والإعدادات. استخدمه مرة واحدة قبل مشاركة المنصة مع المعلمين.`,`Deletes everything entered while testing and keeps student and teacher names, parent codes and settings. Use it once before sharing the platform with teachers.`)}</p><div class="fg">${tr(`wpw`)}<div class="f"><span>&nbsp;</span>${U(`wipe`,m(`حذف كل بيانات التجربة`,`Delete all test data`),{cls:`d`,ic:`trash`})}</div></div></div>`,L.goTeachers=()=>$t(`teachers`),L.pwChange=async()=>{try{await F(`pwChange`,{old:String(z(`pwo`)),password:String(z(`pwn`))}),k.f.pwo=``,k.f.pwn=``,G(`تم تغيير كلمة المرور.`,`The password was changed.`),Q()}catch(e){P(e)}},L.setSave=async()=>{let e=D.settings.get(`main`)||{},t=k.f.cauto==null?e.auto!==!1:!!k.f.cauto;try{await F(`setSave`,{year:z(`cy`,Ae()),sem:+z(`cs`,e.manualSem||je()),auto:t}),k.f.cauto=null,k.year=null,k.sem=null,G(`تم حفظ الإعدادات.`,`Settings saved.`),Q()}catch(e){P(e)}},L.memoDel=()=>{let{sid:e,sj:t,sem:n}=k.memo,r=(Tn(e,t,A(),n)||{}).id;Z(m(`حذف مذكرة ${b(t)} للطالب ${N(e)} بجميع نسخها نهائيًا؟`,`Permanently delete the ${b(t)} notes for ${N(e)}, with all versions?`),async()=>{await F(`memoDel`,{id:r}),G(`حُذفت المذكرة.`,`Notes deleted.`),Y()},m(`حذف`,`Delete`))},L.wipe=()=>{let e=String(z(`wpw`));if(!e)return K(`اكتب رمز الحماية الصحيح لتأكيد الحذف.`,`Type the correct security code to confirm.`);Z(m(`سيُحذف نهائيًا كل ما أُدخل للتجربة: الجدولات، الاختبارات، المذكرات، طلبات الدعم، متطلبات الطلاب، الأنشطة والمشاركات، الاستبيانات، الإشعارات وسجل الإنجاز. تبقى أسماء الطلاب والمعلمين والإعدادات. لا يمكن التراجع.`,`Everything entered while testing will be permanently deleted: schedules, exams, notes, support requests, student requirements, activities and submissions, surveys, notifications and the achievement log. Student and teacher names and settings are kept. This cannot be undone.`),async()=>{Yt(m(`جارٍ حذف بيانات التجربة…`,`Deleting test data…`),``,null,15e3),await F(`wipe`,{password:e}),k.f.wpw=``,mt=new Set,G(`تم حذف جميع بيانات التجربة. المنصة جاهزة للتشغيل الفعلي.`,`All test data was deleted. The platform is ready for real use.`)},m(`حذف كل بيانات التجربة`,`Delete all test data`))},L.testSnd=()=>{tt(),nt(2),rt(m(`هذا اختبار للتنبيه الصوتي في منصة دعم`,`This is a test of the Daam voice alert`))};let Qn={lib:[`مكتبة الأدوات والاستعارة`,`Tool library and loans`],req:[`طلبات الدعم الفوري`,`Instant support requests`],sched:[`جدولات الاختبارات`,`Exam schedules`],exam:[`مراجعة الاختبارات`,`Exam review`],reqs:[`متطلبات الطلاب`,`Student requirements`],memo:[`مذكرات الطلاب`,`Student notes`],parent:[`أولياء الأمور`,`Parents`],admin:[`إدارة البيانات`,`Data management`]},$n={loan_set:`lib`,loan_out:`lib`,loan_return:`lib`,loan_del:`lib`,shelf_set:`lib`,lib_hide:`lib`,req_status:`req`,req_del:`req`,sched_status:`sched`,exam_status:`exam`,exam_del:`exam`,req_save:`reqs`,req_bulk:`reqs`,memo_approve:`memo`,memo_del:`memo`,mreq_save:`memo`,act_del:`parent`,sub_del:`parent`,act_save:`parent`,act_review:`parent`,survey_save:`parent`,survey_reopen:`parent`,remind:`parent`,stu_save:`admin`,stu_del:`admin`,t_add:`admin`,t_del:`admin`,settings:`admin`,arch_del:`admin`,arch_bulk:`admin`,files_free:`admin`,wipe:`admin`,pw_set:`admin`,pw_change:`admin`,template_set:`admin`,part_set:`req`,part_del:`req`,prompt_save:`admin`,tcode:`admin`,t_code:`admin`};function er(e){let t=e.p||{},n=t.subject?b(t.subject):``,r=t.grade?x(t.grade,t.section):``,i=t.student?N(t.student):``,a=t.sem?S(t.sem):``;switch(e.type){case`req_status`:return m(`${w(_e,t.rt)} للطالب ${i} (طلب ${t.teacher}): ${w(ve,t.status)}`,`${w(_e,t.rt)} for ${i} (requested by ${t.teacher}): ${w(ve,t.status)}`)+(t.action?m(` — الإجراء: `,` — Action: `)+t.action:``)+(t.outcome?m(` — النتيجة: `,` — Outcome: `)+t.outcome:``);case`req_del`:return m(`حذف طلب ${w(_e,t.rt)} للطالب ${i} (طلب ${t.teacher})`,`Deleted the ${w(_e,t.rt)} request for ${i} (requested by ${t.teacher})`);case`sched_status`:return m(`جدولة ${C(t.xt)} في ${n} — ${r} (${t.teacher}): ${w(ge,t.status)}`,`Schedule for ${C(t.xt)} in ${n} — ${r} (${t.teacher}): ${w(ge,t.status)}`);case`exam_status`:return m(`اختبار ${n} — ${a} — ${r} (${t.teacher}): ${w(he,t.status)}`,`${n} exam — ${a} — ${r} (${t.teacher}): ${w(he,t.status)}`)+(t.comment?m(` — الملاحظات: `,` — Comments: `)+t.comment:``);case`exam_del`:return m(`حذف اختبار ${n} — ${a} — ${r} (${t.teacher})`,`Deleted the ${n} exam — ${a} — ${r} (${t.teacher})`);case`req_save`:return m(`تحديد متطلبات الطالب ${i} — ${a} ${t.year}: ${t.n} اختبارات مطلوبة`,`Set requirements for ${i} — ${a} ${t.year}: ${t.n} exams required`);case`req_bulk`:return t.what===`teachers_clear`?m(`إلغاء إسناد المعلمين من الجدول المدرسي: يرفع كل معلم اختبارات طلابه بنفسه`,`Cleared the teachers assigned from the timetable: each teacher uploads their own students’ exams`):t.what===`teachers`?m(`تحديد المعلم المسؤول عن كل اختبار مطلوب من الجدول المدرسي (الصفوف 1–10)`,`Set the responsible teacher for each required exam from the school timetable (grades 1–10)`):m(`تحديد الاختبارات المطلوبة لطلاب الصفوف 1–10 (الفصول الثلاثة) — ${t.year}: ${t.n} اختبارًا مطلوبًا`,`Set required exams for grades 1–10 (all three semesters) — ${t.year}: ${t.n} exams required`);case`memo_approve`:return t.on?m(`اعتماد مذكرة ${n} للطالب ${i} وإتاحتها لولي الأمر`,`Approved ${n} notes for ${i} and shared them with the parent`):m(`إلغاء اعتماد مذكرة ${n} للطالب ${i}`,`Withdrew approval of ${n} notes for ${i}`);case`mreq_save`:return m(`تحديد المذكرات المطلوبة للطلاب — ${t.year}: ${t.n} مذكرة مطلوبة`,`Set required notes for students — ${t.year}: ${t.n} notes required`);case`memo_del`:return m(`حذف مذكرة ${n} للطالب ${i}`,`Deleted ${n} notes for ${i}`);case`act_del`:return m(`حذف نشاط أسري: `,`Deleted family activity: `)+t.title;case`sub_del`:return m(`حذف مشاركة ولي أمر الطالب ${i} في نشاط «${t.title}»`,`Deleted the submission from the parent of ${i} for “${t.title}”`);case`act_save`:return(t.edit?m(`تعديل نشاط أسري: `,`Edited family activity: `):m(`إضافة نشاط أسري: `,`Added family activity: `))+t.title+` — `+a;case`act_review`:return(t.status===`approved`?m(`اعتماد مشاركة ولي أمر الطالب `,`Approved the submission from the parent of `):m(`طلب استكمال من ولي أمر الطالب `,`Asked for completion from the parent of `))+i+m(` في نشاط «`,` for “`)+t.title+m(`»`,`”`);case`survey_save`:return m(`إعداد أو تحديث استبيان الرضا — ${a}`,`Prepared or updated the satisfaction survey — ${a}`);case`survey_reopen`:return m(`إعادة فتح الاستبيان لولي أمر الطالب ${i}`,`Reopened the survey for the parent of ${i}`);case`remind`:return m(`إرسال تذكير لولي أمر الطالب ${i}`,`Sent a reminder to the parent of ${i}`);case`stu_save`:return m(`إضافة أو تعديل بيانات الطالب `,`Added or edited student `)+t.name;case`stu_del`:return m(`حذف الطالب من القوائم: `,`Removed student from lists: `)+t.name;case`t_add`:return m(`إضافة معلم: `,`Added teacher: `)+t.name;case`t_del`:return m(`حذف معلم من القائمة: `,`Removed teacher from the list: `)+t.name;case`arch_del`:return t.kind===`exam`?m(`حذف نهائي من الأرشيف: اختبار ${n} — ${a} — ${r} (${t.teacher}) — ${t.year}`,`Permanently deleted from the archive: ${n} exam — ${a} — ${r} (${t.teacher}) — ${t.year}`):m(`حذف نهائي من الأرشيف: جدولة ${C(t.xt)} في ${n} — ${r} (${t.teacher}) بتاريخ ${g(t.date)}`,`Permanently deleted from the archive: ${C(t.xt)} schedule in ${n} — ${r} (${t.teacher}) on ${g(t.date)}`);case`files_free`:return m(`حذف ملفات ${N(t.student)} — ${S(t.sem)} ${t.year} مع إبقاء السجل: ${t.memos} مذكرة و${t.exams} اختبار (${v(t.bytes||0)})`,`Removed the files of ${N(t.student)} — ${S(t.sem)} ${t.year}, records kept: ${t.memos} note(s) and ${t.exams} exam(s) (${v(t.bytes||0)})`);case`arch_bulk`:return m(`حذف نتائج الأرشيف المعروضة: ${t.exams} اختبار و${t.schedules} جدولة`,`Deleted the archive results shown: ${t.exams} exam(s) and ${t.schedules} schedule(s)`);case`template_set`:return m(`تحديث ${ar(t.key)}: ${t.name}`,`Updated the ${ar(t.key)}: ${t.name}`);case`pw_set`:return m(`تحديد كلمة مرور معلمي التربية الخاصة`,`Set the special education password`);case`pw_change`:return m(`تغيير كلمة مرور معلمي التربية الخاصة`,`Changed the special education password`);case`wipe`:return m(`حذف بيانات التجربة قبل التشغيل الفعلي`,`Deleted the test data before going live`);case`loan_set`:return m(`${t.status===`approved`?`اعتماد`:`اعتذار عن`} طلب استعارة ${t.n} أداة (${g(t.from)} — ${g(t.to)}) — ${t.teacher}`,`${t.status===`approved`?`Approved`:`Declined`} a loan of ${t.n} tool(s) (${g(t.from)} — ${g(t.to)}) — ${t.teacher}`);case`loan_out`:return m(`تسليم ${t.n} أداة إلى ${t.teacher} (الإرجاع ${g(t.to)})`,`Handed ${t.n} tool(s) to ${t.teacher} (due ${g(t.to)})`);case`loan_return`:return m(`استلام ${t.n} أداة من ${t.teacher}: ${t.ok?`سليمة`:`مع ملاحظة — `+(t.comment||``)}${t.late?` (بعد الموعد)`:``}`,`Received ${t.n} tool(s) back from ${t.teacher}: ${t.ok?`good condition`:`with a note — `+(t.comment||``)}${t.late?` (late)`:``}`);case`loan_del`:return m(`حذف طلب استعارة ${t.n} أداة — ${t.teacher}`,`Deleted a loan of ${t.n} tool(s) — ${t.teacher}`);case`lib_hide`:return/s/.test(t.key)?m(`${t.hidden?`حذف`:`إعادة`} ${Lr(t.key)}`,`${t.hidden?`Removed`:`Restored`} ${Lr(t.key)}`):m(`${t.hidden?`حذف`:`إعادة`} الدولاب ${String(t.key).slice(1)}`,`${t.hidden?`Removed`:`Restored`} cabinet ${String(t.key).slice(1)}`);case`shelf_set`:return m(`${t.restored?`استعادة الصورة الأصلية`:`تغيير صورة`} ${Lr(t.key)}`,`${t.restored?`Restored the original photo of`:`Replaced the photo of`} ${Lr(t.key)}`);case`part_set`:return m(`${t.status===`approved`?`اعتماد`:`اعتذار عن`} شراكة: ${ct(t.pt,t.title)} — ${i} (طلب ${t.teacher})`,`${t.status===`approved`?`Approved`:`Declined`} partnership: ${ct(t.pt,t.title)} — ${i} (requested by ${t.teacher})`);case`part_del`:return m(`حذف شراكة: ${ct(t.pt,t.title)} — ${i} (${t.teacher})`,`Deleted partnership: ${ct(t.pt,t.title)} — ${i} (${t.teacher})`);case`prompt_save`:return t.reset?m(`استعادة الأمر الأصلي لـ«أمر متطلبات منصة دعم»`,`Restored the original Daam requirements prompt`):m(`تحديث «أمر متطلبات منصة دعم» ونشره للمعلمين`,`Updated the Daam requirements prompt for teachers`);case`tcode`:return m(`تغيير رمز دخول معلمي التعليم العام`,`Changed the general education teacher sign-in code`);case`t_code`:return m(`توليد رموز شخصية لـ ${t.n||0} معلم`,`Made personal codes for ${t.n||0} teacher(s)`);case`settings`:return t.auto?m(`تحديث العام الحالي: ${t.year} — الفصل تلقائي حسب التقويم الأكاديمي`,`Updated current year: ${t.year} — semester set automatically from the academic calendar`):m(`تحديث العام والفصل الحالي: ${t.year} — ${S(t.sem)}`,`Updated current year and semester: ${t.year} — ${S(t.sem)}`)}return e.type}let tr=e=>B(m(`رمز الحماية للتأكيد`,`Security code to confirm`),`<input type="password" class="ltr" data-f="${e}" autocomplete="off" value="${h(z(e))}">`),nr=()=>`<div class="row">${l?``:U(`repPrint`,m(`طباعة`,`Print`),{ic:`print`})}${U(`repXlsx`,m(`تنزيل Excel`,`Download Excel`),{ic:`dl`})}${U(`repPdf`,m(`تنزيل PDF`,`Download PDF`),{cls:`p`,ic:`dl`})}</div>`;$.t.push([`report`,`chart`,`تقريري`,`My Report`]);let rr=[{key:`iep`,ic:`form`,ar:`قالب الخطة التربوية الفردية`,en:`Individual Education Plan (IEP) template`,dAr:`يكتب فيه المعلم الخطة التربوية الفردية للطالب.`,dEn:`The teacher writes the student's individual education plan in this template.`,fmt:`Word`},{key:`exam`,ic:`file`,ar:`قالب الاختبار المعتمد`,en:`Approved exam template`,dAr:`القالب الرسمي لاختبار نهاية الفصل لطلبة أصحاب الهمم؛ يُستخدم كما هو دون تغيير تصميمه.`,dEn:`The official end-of-semester exam template for Students of Determination; use it as it is, without changing its design.`,fmt:`PowerPoint`}],ir=[`docx`,`pptx`,`xlsx`,`pdf`],ar=e=>{let t=rr.find(t=>t.key===e);return t?m(t.ar,t.en):e},or=e=>D.templates.get(e),sr=e=>`<p class="xs mut">${h(e.file.name)} — ${v(e.file.size)} — ${m(`آخر تحديث: `,`Last updated: `)}${g(e.at)}${e.by?` — `+h(e.by):``}</p>`;$.t.push([`templates`,`file`,`القوالب المعتمدة`,`Approved Templates`]),R.t.templates=()=>`${W(`القوالب المعتمدة`,`Approved Templates`,m(`نزّل القالب وعدّل عليه في Word أو PowerPoint كما هو، دون تغيير تصميمه. يحدّث معلم التربية الخاصة هذه القوالب عند الحاجة، فنزّل أحدث نسخة في كل مرة.`,`Download the template and edit it in Word or PowerPoint as it is, without changing its design. The special education teacher updates these templates when needed, so download the latest version each time.`))}
  <div class="sgrid">${rr.map(e=>{let t=or(e.key);return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${E(e.ic)} ${h(m(e.ar,e.en))}</h3><span class="bd c-blue">${e.fmt}</span></div><p class="sm">${h(m(e.dAr,e.dEn))}</p>${t?sr(t)+`<div class="row">${U(`tplDl`,m(`تنزيل القالب`,`Download template`),{cls:`p`,ic:`dl`,d:{k:e.key}})}</div>`:`<p class="sm mut">${m(`لم يرفع معلم التربية الخاصة هذا القالب بعد.`,`The special education teacher has not uploaded this template yet.`)}</p>`}</div>`}).join(``)}</div>`,L.tplDl=async e=>{let t=or(e.k);if(t){Yt(m(`جارٍ تجهيز الملف…`,`Preparing the file…`));try{await Xe(t.file.name,await Ye(t.file))}catch(e){P(e)}}};let cr=()=>`<div class="card col"><h2>${m(`القوالب المعتمدة لمعلمي التعليم العام`,`Approved templates for general education teachers`)}</h2><p class="sm mut">${m(`ما ترفعه هنا يظهر فورًا لجميع المعلمين في «القوالب المعتمدة» ويحل محل النسخة السابقة. الصيغ المسموحة: Word وPowerPoint وExcel وPDF حتى 20 ميجابايت.`,`What you upload here appears at once for every teacher under “Approved Templates” and replaces the previous version. Allowed formats: Word, PowerPoint, Excel and PDF, up to 20 MB.`)}</p>
  ${rr.map(e=>{let t=or(e.key);return`<div class="card col" style="gap:8px;padding:14px"><h3>${h(m(e.ar,e.en))}</h3>${t?sr(t)+`<div class="row">${U(`tplDl`,m(`تنزيل النسخة الحالية`,`Download current version`),{cls:`s`,ic:`dl`,d:{k:e.key}})}</div>`:`<p class="sm mut">${m(`لم يُرفع بعد.`,`Not uploaded yet.`)}</p>`}${zt(`tpl_`+e.key,`.docx,.pptx,.xlsx,.pdf`,m(`اختر ملف القالب الجديد`,`Choose the new template file`))}<div class="row">${U(`tplUp`,k.tplBusy===e.key?m(`جارٍ الرفع…`,`Uploading…`):t?m(`استبدال القالب`,`Replace template`):m(`رفع القالب`,`Upload template`),{cls:`p`,ic:`up`,d:{k:e.key},dis:!!k.tplBusy})}</div></div>`}).join(``)}</div>`;L.tplUp=async e=>{let t=k.files[`tpl_`+e.k];if(!t)return K(`اختر ملف القالب أولًا.`,`Choose the template file first.`);k.tplBusy=e.k,Q();try{let n=await Je(t,ir,`template`);await F(`templateSet`,{key:e.k,fileId:n}),k.files[`tpl_`+e.k]=null,G(`تم نشر القالب للمعلمين.`,`The template is now published for teachers.`)}catch(e){P(e)}k.tplBusy=null,Q()},$.t.push([`prompt`,`copy`,`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`]);let lr=()=>k.plang||p,ur=()=>D.prompt&&D.prompt.get(`prompt`)||null,dr=e=>{let t=ur();return t&&t[e]||(e===`ar`?`# أمر متطلبات منصة دعم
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
`)},fr=()=>dr(lr()),pr=()=>{let e=ur();return e?`<p class="xs mut">${m(`آخر تحديث للأمر: `,`Prompt last updated: `)}${_(e.at)} — ${h(e.by)}</p>`:``},mr=()=>`<div class="row">${U(`promptCopy`,m(`نسخ الأمر`,`Copy prompt`),{cls:`p`,ic:`copy`})}${U(`promptDl`,m(`تنزيل الأمر كملف`,`Download as a file`),{ic:`dl`})}</div>`,hr=()=>{let e=[[`blue`,`file`,m(`الخطة التربوية الفردية`,`Individual Education Plan (IEP)`),m(`خطة الطالب للفصل الدراسي: الأهداف والمهارات المطلوب تدريسها وقياسها.`,`The student’s plan for the semester: the objectives and skills to teach and assess.`),``],[`green`,`book`,m(`كتاب المادة`,`Subject textbook`),m(`كتاب المادة للفصل الحالي، وهو المرجع لمحتوى المذكرة وأسئلة الاختبار. في اللغة الإنجليزية: إن لم تكن ملتزماً بالكتاب، أرفق أوراق العمل والتدريبات التي تدرّسها بدلاً منه.`,`The current semester’s textbook, the reference for the notes and the exam questions. In English: if you do not follow the textbook, attach the worksheets and exercises you teach with instead.`),``],[`amber`,`up`,m(`قالب الاختبار المعتمد`,`Approved exam template`),m(`ملف PowerPoint من «القوالب المعتمدة» في المنصة، يُستخدم كما هو دون تغيير تصميمه.`,`The PowerPoint file from “Approved templates” on the platform, used as it is without changing its design.`),U(`go`,m(`فتح القوالب المعتمدة`,`Open approved templates`),{cls:`s`,ic:`dl`,d:{view:`templates`}})]];return`<div class="card col" style="gap:10px"><h2>${m(`أرفق هذه الملفات الثلاثة مع الأمر في محادثة Claude`,`Attach these three files with the prompt in the Claude chat`)}</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px">${e.map(([e,t,n,r,i],a)=>`<div class="col" style="gap:6px;background:var(--${e}-b);color:var(--ink);border-radius:12px;padding:14px;border-inline-start:5px solid var(--${e})"><div class="row" style="gap:8px;color:var(--${e})"><span class="b" style="font-size:1.4rem">${a+1}</span>${E(t)}<span class="b" style="font-size:1.05rem">${n}</span></div><span class="sm">${r}</span>${i}</div>`).join(``)}</div>
  <p class="sm" style="background:var(--soft);border-radius:10px;padding:10px 12px;margin:0">${E(`print`)} <span class="b">${m(`عند طباعة الاختبار:`,`When printing the exam:`)}</span> ${m(`اختر «شرائح بملء الصفحة» وفعّل «ملاءمة للورق»، ولا تطبع أكثر من شريحة في الورقة، حتى يبقى خط السؤال 24 والبدائل 22.`,`choose “Full Page Slides” and turn on “Scale to Fit Paper”, and never print more than one slide per sheet, so questions stay 24 pt and options 22 pt.`)}</p>
  <p class="xs mut">${m(`إذا كانت الخطة التربوية الفردية للعام كاملاً، يُعدّ Claude متطلبات الفصول المتبقية فقط، فصلاً بعد فصل.`,`If the individual education plan covers the whole year, Claude prepares only the remaining semesters, one semester at a time.`)}</p>
  <p class="xs mut">${m(`لا تكتب اسم الطالب أو بياناته الشخصية داخل محادثة Claude.`,`Do not type the student’s name or personal details in the Claude chat.`)}</p></div>`};R.t.prompt=()=>{let e=lr();return`${W(`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`,m(`انسخ الأمر والصقه في محادثة جديدة مع Claude، وأرفق معه الملفات الثلاثة التالية. سيُعدّ لك Claude المذكرة التعليمية واختبار نهاية الفصل والاختبارين التكوينيين الأول والثاني، وفي آخر كل اختبار نموذج إجابته.`,`Copy the prompt into a new chat with Claude and attach the three files below. Claude will prepare the study notes, the end-of-semester exam and formative exams 1 and 2, each exam ending with its answer key.`))}
  ${hr()}
  <div class="row sp"><div class="row"><span class="sm mut">${m(`لغة الأمر:`,`Prompt language:`)}</span>${[[`ar`,`العربية`],[`en`,`English`]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="plang" data-val="${t}">${n}</button>`).join(``)}</div>${mr()}</div>
  ${pr()}<div class="card"><pre class="prompt" dir="${e===`ar`?`rtl`:`ltr`}" lang="${e}">${h(fr())}</pre></div>
  ${mr()}`},$.s.push([`prompt`,`copy`,`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`]),R.s.prompt=()=>{let e=lr();k.pe=k.pe||{},k.pe[e]??(k.pe[e]=dr(e));let t=[`ar`,`en`].some(e=>k.pe[e]!=null&&k.pe[e]!==dr(e));return`${W(`أمر متطلبات منصة دعم`,`Daam Requirements Prompt`,m(`عدّل نص الأمر ثم اضغط «حفظ ونشر للمعلمين»، فيظهر الأمر الجديد فورًا في صفحة الأمر عند جميع معلمي التعليم العام.`,`Edit the prompt, then press “Save and publish to teachers”; every general education teacher sees the new prompt right away.`))}
  <div class="row sp"><div class="row"><span class="sm mut">${m(`لغة الأمر:`,`Prompt language:`)}</span>${[[`ar`,`العربية`],[`en`,`English`]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="plang" data-val="${t}">${n}</button>`).join(``)}</div>${mr()}</div>
  ${pr()}${ur()?``:`<p class="xs mut">${m(`المعروض الآن هو الأمر الأصلي للمنصة.`,`This is the platform’s original prompt.`)}</p>`}
  <div class="card col"><textarea data-pe="${e}" dir="${e===`ar`?`rtl`:`ltr`}" lang="${e}" style="min-height:55vh;font-size:.9rem;line-height:1.8">${h(k.pe[e])}</textarea>
  <p class="xs mut">${m(`يُحفظ النصّان العربي والإنجليزي معًا. إذا عدّلت أحدهما فقط يبقى الآخر كما هو.`,`The Arabic and English texts are saved together; the one you did not change stays as it is.`)}</p>
  <div class="row">${U(`promptSave`,m(`حفظ ونشر للمعلمين`,`Save and publish to teachers`),{cls:`p`,ic:`check`})}${t?U(`promptUndo`,m(`تجاهل التعديلات`,`Discard changes`)):``}${ur()?U(`promptReset`,m(`استعادة الأمر الأصلي`,`Restore the original prompt`),{cls:`s d`}):``}</div></div>`},L.promptSave=()=>{let e=k.pe||{},t=String(e.ar==null?dr(`ar`):e.ar).trim(),n=String(e.en==null?dr(`en`):e.en).trim();if(!t||!n)return K(`لا يمكن حفظ أمر فارغ.`,`The prompt cannot be empty.`);Z(m(`نشر هذا الأمر لجميع معلمي التعليم العام؟`,`Publish this prompt to every general education teacher?`),async()=>{await F(`promptSet`,{ar:t===`# أمر متطلبات منصة دعم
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

**The final goal:** to produce complete study notes, an end-of-semester exam and two formative exams that match the individual education plan, the subject textbook and the general guidelines for exams of students of determination, while fully keeping the school's official approved exam template, giving the student a comfortable and clear reading experience, and keeping file sizes small so they are easy to share and upload to the Daam platform.`?``:n}),k.pe={},G(`تم حفظ الأمر، ويظهر الآن للمعلمين.`,`Prompt saved; teachers now see it.`),Q()},m(`نشر`,`Publish`))},L.promptUndo=()=>{k.pe={},Q()},L.promptReset=()=>Z(m(`استعادة الأمر الأصلي للمنصة وحذف التعديلات المحفوظة؟ سيظهر الأمر الأصلي للمعلمين.`,`Restore the platform’s original prompt and remove the saved changes? Teachers will see the original prompt.`),async()=>{await F(`promptSet`,{ar:``,en:``}),k.pe={},G(`تمت استعادة الأمر الأصلي.`,`The original prompt was restored.`),Q()},m(`استعادة`,`Restore`)),L.promptCopy=async()=>{let e=fr(),t=()=>G(`تم نسخ الأمر. الصقه في محادثة جديدة مع Claude وأرفق الملفات الثلاثة.`,`Prompt copied. Paste it into a new chat with Claude and attach the three files.`);try{return await navigator.clipboard.writeText(e),t()}catch{}let n=document.createElement(`textarea`);n.value=e,n.setAttribute(`readonly`,``),n.style.cssText=`position:fixed;top:0;opacity:0`,document.body.appendChild(n),n.select();let r=!1;try{r=document.execCommand(`copy`)}catch{r=!1}n.remove(),r?t():K(`تعذّر النسخ تلقائيًا. حدّد النص وانسخه يدويًا.`,`Could not copy automatically. Select the text and copy it manually.`)},L.promptDl=()=>Xe(lr()===`ar`?`أمر-متطلبات-منصة-دعم.md`:`daam-requirements-prompt.md`,new Blob([`﻿`+fr()],{type:`text/markdown;charset=utf-8`}));let gr=[`home`,`memos`,`upload`,`log`,`sched`,`support`,`partner`,`lib`,`templates`,`prompt`,`report`];$.t.sort((e,t)=>gr.indexOf(e[0])-gr.indexOf(t[0])),R.t.report=()=>{let e=A(),t=t=>t>=e.slice(0,4)+`-08-01`&&t<e.slice(5)+`-08-01`,n=[...D.requests.values()].filter(e=>e.teacher===O.name&&t(e.at)),r=vn(e),i=_n(e),a=[];[...D.memos.values()].filter(t=>t.year===e).forEach(e=>e.versions.forEach(t=>{t.teacher===O.name&&a.push({m:e,v:t})}));let o=[...D.partners.values()].filter(t=>t.year===e),s=[...D.loans.values()].filter(t=>t.year===e),c={ln:m(`استعارة أدوات`,`Tool loan`),pt:m(`شراكة`,`Partnership`),rq:m(`طلب دعم فوري`,`Instant support request`),ex:m(`اختبار نهاية فصل مرفوع`,`Final exam uploaded`),sc:m(`جدولة اختبار تكويني`,`Formative exam schedule`),mm:m(`مذكرة مراجعة مرفوعة`,`Review notes uploaded`)},l=[...s.map(e=>[e.from,[c.ln,e.items.map(e=>e.name).join(`، `)+(e.studentId?` — `+N(e.studentId):``),g(e.from),w(Ar,Fr(e))+(e.docAt?m(` — موثقة بالصور`,` — documented with photos`):``)]]),...o.map(e=>[e.date,[c.pt,`${ct(e.type,e.title)} — ${N(e.studentId)}`,g(e.date),w(ot,e.status)]]),...n.map(e=>[e.at,[c.rq,`${w(_e,e.type)} — ${N(e.studentId)}`,g(e.at),w(ve,Dt(e))]]),...r.map(e=>[e.at,[c.ex,`${b(e.subject)} — ${S(e.sem)} — ${Pe(e)}`,g(e.at),w(he,I(e))]]),...i.map(e=>[e.at,[c.sc,`${C(e.type)} — ${b(e.subject)} — ${S(e.sem)} — ${x(e.grade,e.section)} — ${g(e.date)}`,g(e.at),w(ge,Et(e))]]),...a.map(({m:e,v:t})=>[t.at,[c.mm,`${b(e.subject)} — ${S(e.sem||1)} — ${N(e.studentId)}`,g(t.at),(D.mrev.get(e.id)||{}).approved?m(`معتمدة`,`Approved`):m(`تم الرفع`,`Uploaded`)]])].sort((e,t)=>e[0]<t[0]?1:-1).map(e=>e[1]);return k.rep={title:m(`تقرير المعلم: `,`Teacher report: `)+O.name+` — `+e,sum:[[m(`طلبات الدعم الفوري`,`Instant support requests`),n.length],[m(`اختبارات رفعتها`,`Exams uploaded`),r.length],[m(`اختبارات جدولتها`,`Exams scheduled`),i.length],[m(`مذكرات رفعتها`,`Notes uploaded`),a.length],[m(`شراكات منفذة`,`Partnerships carried out`),o.filter(e=>e.status===`done`).length],[m(`استعارات أدوات`,`Tool loans`),s.filter(e=>![`new`,`declined`].includes(e.status)).length],[m(`استعارات موثقة بالصور`,`Loans documented with photos`),s.filter(e=>e.docAt).length]],head:[m(`النوع`,`Type`),m(`التفاصيل`,`Details`),m(`التاريخ`,`Date`),m(`الحالة`,`Status`)],rows:l},`${W(`تقريري`,`My Report`,m(`ملخص ما قدمته على المنصة خلال العام الدراسي، جاهز للتنزيل والطباعة.`,`A summary of what you did on the platform this academic year, ready to download and print.`))}${Bt()}${nr()}${Sr(k.rep)}`},$.s.splice(7,0,[`myrep`,`award`,`تقرير إنجازي`,`My Achievement Report`]);let _r=`إعداد المنصة`,vr=[`إسلام المغبون`,`مروة أبو جاموس`],yr=e=>String(e||``).replace(/[أإآ]/g,`ا`).replace(/ة/g,`ه`).replace(/ى/g,`ي`).replace(/\s+/g,` `).trim();R.s.myrep=()=>{let e=[_r,...vr],t=vr.find(e=>yr(e)===yr(O.name)),n=[...D.alog.values()],r=z(`q_who`,t||vr[0]),i=z(`q_from`),a=z(`q_to`),o=z(`q_cat`),s=n.filter(e=>yr(e.by)===yr(r)&&(!i||e.at.slice(0,10)>=i)&&(!a||e.at.slice(0,10)<=a)&&(!o||$n[e.type]===o)).sort((e,t)=>e.at<t.at?1:-1),c=e=>s.filter(t=>$n[t.type]===e).length;return k.rep={title:m(`تقرير إنجاز معلم التربية الخاصة: `,`Special education teacher achievement report: `)+(r===_r?m(`إعداد المنصة`,`Platform setup`):r)+(i||a?` (${i?g(i):`…`} — ${a?g(a):`…`})`:``),sum:[[m(`إجمالي الإجراءات`,`Total actions`),s.length],...Object.keys(Qn).map(e=>[m(Qn[e][0],Qn[e][1]),c(e)]).filter(e=>e[1]||!o)],head:[m(`التاريخ والوقت`,`Date and time`),m(`المعلم`,`Teacher`),m(`المجال`,`Area`),m(`الإجراء`,`Action`)],rows:s.map(e=>[_(e.at),e.by,m(Qn[$n[e.type]][0],Qn[$n[e.type]][1]),er(e)])},`${W(`تقرير إنجازي`,`My Achievement Report`,m(`كل إجراء يُسجَّل باسم من قام به، فتقرير كل معلم مستقل عن الآخر. يبدأ التسجيل من تاريخ إضافة هذه الخاصية.`,`Every action is recorded under the name of the person who did it, so each teacher’s report is separate. Recording starts from the date this feature was added.`))}
  <div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">${B(m(`المعلم`,`Teacher`),`<select data-f="q_who" data-re="1">${e.map(e=>Ft(e,e===_r?m(`إعداد المنصة`,`Platform setup`):e===t?e+m(` (أنا)`,` (me)`):e,r)).join(``)}</select>`)}${B(m(`من تاريخ`,`From`),`<input type="date" data-f="q_from" data-re="1" value="${h(i)}">`)}${B(m(`إلى تاريخ`,`To`),`<input type="date" data-f="q_to" data-re="1" value="${h(a)}">`)}${B(m(`المجال`,`Area`),It(`q_cat`,Object.keys(Qn).map(e=>[e,m(Qn[e][0],Qn[e][1])]),{ph:m(`كل المجالات`,`All areas`),re:1}))}</div></div>
  ${nr()}${Sr(k.rep)}`};let br=[[`r1`,`الاختبارات المستلمة`,`Received exams`],[`r2`,`الاختبارات غير المستلمة`,`Not received`],[`r3`,`الاختبارات قيد التعديل`,`Under revision`],[`r4`,`الجاهزة للتسليم للشؤون الأكاديمية`,`Ready for Academic Affairs`],[`r5`,`ملخص متطلبات كل طالب`,`Requirements per student`]];function xr(e){let t=z(`q_year`,A()),n=e=>z(`q_`+e),r=n(`sem`)?[+n(`sem`)]:[1,2,3],i=M().filter(e=>(!n(`student`)||e.id===n(`student`))&&(!n(`grade`)||+e.grade==+n(`grade`))&&(!n(`section`)||+e.section==+n(`section`))),a=e=>wt(e).map(e=>e.name).join(`، `)||`—`,o={t:m(`المعلم`,`Teacher`),st:m(`الطلاب المرتبطون`,`Linked students`),sj:m(`المادة`,`Subject`),cl:m(`الصف والشعبة`,`Class`),sm:m(`الفصل الدراسي`,`Semester`),s:m(`الحالة`,`Status`)};if(e===`r1`){let e=Vn(),t=0;return e.forEach(e=>t+=wt(e).length),{title:m(`تقرير الاختبارات المستلمة`,`Received exams report`),sum:[[m(`ملفات اختبارات مستلمة`,`Exam files received`),e.length],[m(`متطلبات طلاب استوفيت`,`Student requirements met`),t],[m(`معلمون سلّموا`,`Teachers who submitted`),new Set(e.map(e=>e.teacher)).size]],head:[o.t,m(`الطلاب الذين استوفيت متطلباتهم`,`Students whose requirement is met`),o.sj,o.cl,o.sm,m(`تاريخ الرفع`,`Uploaded`),o.s],rows:e.map(e=>[e.teacher,a(e),b(e.subject),Pe(e),S(e.sem),g(vt(e).at),w(he,I(e))])}}if(e===`r2`){let e=[],a=new Set;return r.forEach(r=>i.forEach(i=>Ct(i,t,r).items.forEach(o=>{let s=Tt(i,o.subject,t,r);!o.exam&&(!n(`subject`)||o.subject===n(`subject`))&&(!n(`teacher`)||s===n(`teacher`))&&(a.add(i.id),e.push([i.name,x(i.grade,i.section),b(o.subject),s||m(`غير محدد`,`Not set`),S(r)]))}))),{title:m(`تقرير الاختبارات غير المستلمة`,`Not received exams report`),sum:[[m(`اختبارات مطلوبة لم تُستلم`,`Required exams not received`),e.length],[m(`طلاب لديهم اختبارات غير مستلمة`,`Students with exams outstanding`),a.size]],head:[m(`الطالب`,`Student`),o.cl,m(`المادة التي لم يُرفع اختبارها`,`Subject with no exam uploaded`),m(`المعلم المسؤول عن التسليم`,`Teacher responsible`),o.sm],rows:e}}if(e===`r3`){let e=Vn(`revision`);return{title:m(`تقرير الاختبارات قيد التعديل`,`Exams under revision report`),sum:[[m(`اختبارات تحتاج إلى تعديل`,`Exams needing revision`),e.length],[m(`أُعيد رفعها`,`Re-uploaded`),e.filter(e=>I(e)===`resub`).length]],head:[o.t,o.st,o.sj,o.cl,m(`ملاحظات التعديل المطلوبة`,`Requested changes`),m(`تاريخ طلب التعديل`,`Revision requested`),m(`هل أعاد المعلم الرفع؟`,`Re-uploaded by teacher?`)],rows:e.map(e=>{let t=D.xrev.get(e.id)||{};return[e.teacher,a(e),b(e.subject),Pe(e),t.comment||`—`,g(t.revAt||t.at),I(e)===`resub`?m(`نعم`,`Yes`):m(`لا`,`No`)]})}}if(e===`r4`){let e=Vn(`ready`);return{title:m(`تقرير الاختبارات الجاهزة للتسليم للشؤون الأكاديمية`,`Exams ready for Academic Affairs report`),sum:[[m(`اختبارات جاهزة`,`Exams ready`),e.length]],head:[o.t,o.st,o.sj,o.cl,o.sm,m(`تاريخ انتهاء المراجعة`,`Review completed`)],rows:e.map(e=>[e.teacher,a(e),b(e.subject),Pe(e),S(e.sem),g((D.xrev.get(e.id)||{}).readyAt)])}}let s=[],c=0,l=0,u=0;return r.forEach(e=>i.forEach(r=>{let i=Ct(r,t,e);(i.required||n(`sem`)!==``)&&(c+=i.required,l+=i.ready,u+=i.uploaded,s.push([r.name,x(r.grade,r.section),S(e),i.subs.map(b).join(`، `)||`—`,i.required,i.uploaded,i.awaiting+i.received,i.review,i.revision,i.ready,i.remaining,i.pct+`%`]))})),{title:m(`ملخص متطلبات الاختبارات لكل طالب`,`Exam requirements summary per student`),sum:[[m(`إجمالي المطلوب`,`Total required`),c],[m(`المرفوع`,`Uploaded`),u],[m(`الجاهز للتسليم`,`Ready`),l],[m(`نسبة الإنجاز (الجاهز ÷ المطلوب)`,`Completion (ready ÷ required)`),(c?Math.round(l/c*100):0)+`%`]],head:[m(`الطالب`,`Student`),o.cl,o.sm,m(`المواد المطلوبة`,`Required subjects`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`المستلم`,`Received`),m(`قيد المراجعة`,`Under review`),m(`يحتاج تعديل`,`Needs revision`),m(`جاهز للتسليم`,`Ready`),m(`غير المستلم`,`Not received`),m(`نسبة الإنجاز`,`Completion`)],rows:s}}R.s.reports=()=>{let e=k.tab||`r1`,t=xr(e);return k.rep=t,`${W(`تقارير متابعة الاختبارات | Exam Tracking Reports`,`Exam Tracking Reports | تقارير متابعة الاختبارات`,m(`المطلوب يُحسب من قائمة متطلبات الطلاب، والمستلم من الملفات المرفوعة فعليًا. الملف الواحد يُعد مرة واحدة ولو غطى عدة طلاب.`,`Required counts come from the student requirements list; received counts come from files actually uploaded. One file is counted once even when it covers several students.`))}
  <div class="tabs">${br.map(([t,n,r])=>`<button class="tab ${e===t?`on`:``}" data-act="setv" data-k="tab" data-val="${t}">${h(m(n,r))}</button>`).join(``)}</div>
  ${Bn([`year`,`sem`,`subject`,`teacher`,`student`,`grade`,`section`,...e===`r1`?[`status`]:[]])}
  <div class="row">${l?``:U(`repPrint`,m(`طباعة`,`Print`),{ic:`print`})}${U(`repXlsx`,m(`تصدير Excel`,`Export to Excel`),{ic:`dl`})}${U(`repPdf`,m(`تصدير PDF`,`Export to PDF`),{ic:`dl`})}</div>
  ${Sr(t)}`};let Sr=e=>`<div class="paper col" id="paper"><div class="row sp"><div><h2>${h(e.title)}</h2><p class="sm mut">${m(`مجمع زايد التعليمي – سهيلة | قسم التربية الخاصة`,`Zayed Education Complex – Suhaila | Special Education Department`)} — ${_(re())}</p></div></div><div class="kv">${e.sum.map(([e,t])=>`<div><b>${h(t)}</b><span class="sm mut">${h(e)}</span></div>`).join(``)}</div>${H(e.head,e.rows.map(e=>e.map(h)),m(`لا توجد بيانات مطابقة لهذه التصفية.`,`No data matches these filters.`))}</div>`;async function Cr(e,t){let n=[[t.title],...t.sum.map(([e,t])=>[e,t]),[],t.head,...t.rows];if(window.XLSX){let r=window.XLSX,i=r.utils.aoa_to_sheet(n),a=r.utils.book_new();i[`!cols`]=t.head.map(()=>({wch:24})),p===`ar`&&(a.Workbook={Views:[{RTL:!0}]}),r.utils.book_append_sheet(a,i,`Report`),await Xe(e+`.xlsx`,new Blob([r.write(a,{type:`array`,bookType:`xlsx`})]))}else await Xe(e+`.csv`,new Blob([`﻿`+n.map(e=>e.map(e=>`"`+String(e??``).replace(/"/g,`""`)+`"`).join(`,`)).join(`
`)]))}L.repXlsx=()=>Cr(`daam-report`,k.rep),L.repPrint=()=>{try{window.print()}catch{K(`الطباعة غير متاحة في هذا العرض. استخدم تصدير PDF.`,`Printing is not available in this view. Use Export to PDF.`)}},L.repPdf=async()=>{let e=d(`#paper`);if(!window.html2canvas||!window.jspdf||!e)return K(`تصدير PDF غير متاح الآن. جرّب الطباعة أو تصدير Excel.`,`PDF export is not available right now. Try Print or Export to Excel.`);Yt(m(`جارٍ تجهيز ملف PDF…`,`Preparing the PDF…`));try{let t=await window.html2canvas(e,{scale:2,backgroundColor:`#ffffff`}),n=new window.jspdf.jsPDF({orientation:`l`,unit:`pt`,format:`a4`}),r=n.internal.pageSize.getWidth()-40,i=n.internal.pageSize.getHeight()-40,a=r/t.width,o=Math.floor(i/a);for(let e=0;e<t.height;e+=o){let i=document.createElement(`canvas`);i.width=t.width,i.height=Math.min(o,t.height-e);let s=i.getContext(`2d`);s.fillStyle=`#fff`,s.fillRect(0,0,i.width,i.height),s.drawImage(t,0,-e),e&&n.addPage(),n.addImage(i.toDataURL(`image/jpeg`,.9),`JPEG`,20,20,r,i.height*a)}await Xe(`daam-report.pdf`,n.output(`blob`))}catch{K(`تعذّر إنشاء ملف PDF.`,`The PDF could not be created.`)}};function wr(){let e=z(`q_year`,`all`),t=e=>z(`q_`+e),n=t(`type`),r=String(t(`text`)||``).trim().toLowerCase(),i=t(`status`),a=n=>(e===`all`||n.year===e)&&(!t(`sem`)||+n.sem==+t(`sem`))&&(!t(`subject`)||n.subject===t(`subject`))&&(!t(`teacher`)||n.teacher===t(`teacher`))&&(!t(`grade`)||+n.grade==+t(`grade`))&&(!t(`section`)||+n.section==+t(`section`));return{ex:n===`formative`?[]:[...D.exams.values()].filter(e=>a(e)&&(!i||(i===`revision`?[`revision`,`resub`].includes(I(e)):I(e)===i))&&(!t(`student`)||M().some(n=>n.id===t(`student`)&&+n.grade==+e.grade&&+n.section==+e.section&&xt(n.id,e.year,e.sem).includes(e.subject)))&&(!r||(e.teacher+` `+e.versions.map(e=>e.file.name).join(` `)).toLowerCase().includes(r))),sc:n===`final`||i||t(`student`)?[]:[...D.schedules.values()].filter(e=>a(e)&&(!r||e.teacher.toLowerCase().includes(r)))}}R.s.archive=()=>{let e=z(`q_year`,`all`),t=e=>z(`q_`+e),{ex:n,sc:r}=wr(),i=[...n.map(e=>[e.at,[h(e.year),h(S(e.sem)),h(C(`final`)),h(b(e.subject)),h(Pe(e)),h(e.teacher),g(e.at),e.deleted?`<span class="bd c-gray">${m(`محذوف`,`Deleted`)}</span>`:T(he,I(e)),`${e.versions.length} ${m(`نسخة`,`version(s)`)}`,`<div class="row">${U(`examHist`,m(`النسخ والسجل`,`Versions and history`),{cls:`s`,ic:`clock`,d:{id:e.id}})}${U(`archDel`,m(`حذف نهائي`,`Delete permanently`),{cls:`s d`,ic:`trash`,d:{kind:`exam`,id:e.id}})}</div>`]]),...r.map(e=>[e.at,[h(e.year),h(S(e.sem)),h(C(e.type)),h(b(e.subject)),h(x(e.grade,e.section)),h(e.teacher),g(e.date),T(ge,Et(e)),`—`,U(`archDel`,m(`حذف نهائي`,`Delete permanently`),{cls:`s d`,ic:`trash`,d:{kind:`sched`,id:e.id}})]])].sort((e,t)=>e[0]<t[0]?1:-1).map(e=>e[1]),a=n.length+r.length?`<div class="card col" style="border-color:var(--red)"><h2>${m(`حذف نتائج الأرشيف المعروضة`,`Delete the archive results shown`)}</h2><p class="sm mut">${m(`يحذف نهائيًا كل ما يطابق التصفية الحالية: ${n.length} اختبار و${r.length} جدولة، مع كل النسخ والملفات وسجل المراجعة. لا تُرسل إشعارات للمعلمين. لا يمكن التراجع.`,`Permanently deletes everything matching the current filters: ${n.length} exam(s) and ${r.length} schedule(s), with every version, file and review history. Teachers are not notified. This cannot be undone.`)}</p><div class="fg">${tr(`apw`)}<div class="f"><span>&nbsp;</span>${U(`archBulk`,m(`حذف النتائج المعروضة`,`Delete the results shown`),{cls:`d`,ic:`trash`})}</div></div></div>`:``;return`${W(`الأرشيف الإلكتروني`,`Electronic Archive`,m(`كل الاختبارات والجدولات والنسخ السابقة لجميع الأعوام. لا يُحذف شيء عند بدء عام جديد.`,`Every exam, schedule and earlier version across all years. Nothing is removed when a new year starts.`))}
  <div class="card"><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${B(m(`العام الدراسي`,`Academic year`),`<select data-f="q_year" data-re="1">${Ft(`all`,m(`كل الأعوام`,`All years`),e)}${ce.map(t=>Ft(t,t,e)).join(``)}</select>`)}${B(m(`نوع الاختبار`,`Exam type`),It(`q_type`,[[`final`,m(`اختبارات نهاية الفصل`,`End-of-semester exams`)],[`formative`,m(`الاختبارات التكوينية (جدولة)`,`Formative assessments (schedules)`)]],{ph:m(`كل الأنواع`,`All types`),re:1}))}${B(m(`بحث باسم المعلم أو الملف`,`Search teacher or file name`),`<input type="search" data-f="q_text" data-re="1" value="${h(t(`text`))}">`)}</div></div>
  ${Bn([`sem`,`subject`,`teacher`,`student`,`grade`,`section`,`status`])}
  ${t(`student`)?`<div class="row">${U(`reqLog`,m(`سجل متطلبات هذا الطالب في كل الفصول`,`This student’s requirement log across semesters`),{ic:`clock`,d:{sid:t(`student`)}})}</div>`:``}
  ${H([m(`العام`,`Year`),m(`الفصل`,`Semester`),m(`النوع`,`Type`),m(`المادة`,`Subject`),m(`الصف والشعبة`,`Class`),m(`المعلم`,`Teacher`),m(`التاريخ`,`Date`),m(`الحالة`,`Status`),m(`النسخ`,`Versions`),``],i,m(`لا توجد نتائج مطابقة.`,`No matching results.`))}
  ${a}`},L.archDel=e=>{let t=e.kind===`exam`?D.exams.get(e.id):D.schedules.get(e.id);if(!t)return;let n=e.kind===`exam`?m(`اختبار ${b(t.subject)} — ${S(t.sem)} — ${Pe(t)} (${t.teacher}) — ${t.year}`,`the ${b(t.subject)} exam — ${S(t.sem)} — ${Pe(t)} (${t.teacher}) — ${t.year}`):m(`جدولة ${C(t.type)} في ${b(t.subject)} — ${Pe(t)} (${t.teacher}) بتاريخ ${g(t.date)}`,`the ${C(t.type)} schedule in ${b(t.subject)} — ${Pe(t)} (${t.teacher}) on ${g(t.date)}`);Z(m(`حذف ${n} نهائيًا؟ `,`Permanently delete ${n}? `)+(e.kind===`exam`?m(`ستُحذف كل النسخ والملفات وسجل المراجعة. لا يمكن التراجع.`,`Every version, file and the review history will be removed. This cannot be undone.`):m(`ستُحذف الجدولة وحالتها. لا يمكن التراجع.`,`The schedule and its status will be removed. This cannot be undone.`)),async()=>{await F(`archDel`,{kind:e.kind,id:e.id}),G(`حُذف نهائيًا من الأرشيف.`,`Permanently deleted from the archive.`)},m(`حذف نهائي`,`Delete permanently`))},L.archBulk=()=>{let{ex:e,sc:t}=wr(),n=String(z(`apw`));if(!n)return K(`اكتب رمز الحماية لتأكيد الحذف.`,`Type the security code to confirm.`);Z(m(`سيُحذف نهائيًا ${e.length} اختبار و${t.length} جدولة مطابقة للتصفية الحالية، مع كل النسخ والملفات وسجل المراجعة. لن تُرسل إشعارات. لا يمكن التراجع.`,`${e.length} exam(s) and ${t.length} schedule(s) matching the current filters will be permanently deleted, with every version, file and review history. No notifications are sent. This cannot be undone.`),async()=>{let r=await F(`archBulk`,{examIds:e.map(e=>e.id),schedIds:t.map(e=>e.id),password:n});k.f.apw=``,G(`حُذف ${r.exams} اختبار و${r.schedules} جدولة.`,`Deleted ${r.exams} exam(s) and ${r.schedules} schedule(s).`)},m(`حذف نهائي`,`Delete permanently`))},R.s.acts=()=>{let e=A(),t=j(),n=k.tab||`def`,r=[...D.acts.values()].filter(n=>n.year===e&&+n.sem===t).sort((e,t)=>e.at<t.at?-1:1),i=[...D.psub.values()].filter(e=>r.some(t=>t.id===e.actId)).sort((e,t)=>e.at<t.at?1:-1),a;if(n===`def`){let e=k.atg||`all`;a=`<div class="card col"><h2>${k.edit?m(`تعديل النشاط`,`Edit activity`):m(`نشاط جديد`,`New activity`)} — ${h(S(t))}</h2><p class="sm mut">${m(`المطلوب نشاطان إلى ثلاثة في كل فصل. المحدد حاليًا: ${r.filter(e=>e.active!==!1).length}`,`Two to three activities are expected each semester. Currently set: ${r.filter(e=>e.active!==!1).length}`)}</p>
    <div class="fg">${B(m(`عنوان النشاط`,`Activity title`),Lt(`at`),`w`)}${B(m(`وصف مختصر يوضح المطلوب من ولي الأمر`,`Short description of what the parent should do`),Rt(`ad`),`w`)}${B(m(`تاريخ بدء النشاط`,`Start date`),Lt(`as`,`date`))}${B(m(`آخر موعد للتنفيذ`,`Due date`),Lt(`ae`,`date`))}</div>
    <div class="f"><span>${m(`الطلاب المستهدفون`,`Target students`)}</span><div class="row"><label class="chk ${e===`all`?`on`:``}"><input type="checkbox" data-tg="all"${e===`all`?` checked`:``}>${m(`جميع الطلاب`,`All students`)}</label>${e===`all`?``:M().map(t=>`<label class="chk ${e.includes(t.id)?`on`:``}"><input type="checkbox" data-tg="${t.id}"${e.includes(t.id)?` checked`:``}>${h(t.name)}</label>`).join(``)}</div></div>
    <div class="row">${U(`actSave`,k.edit?m(`حفظ التعديل`,`Save changes`):m(`إضافة النشاط وإشعار أولياء الأمور`,`Add activity and notify parents`),{cls:`p`})}${k.edit?U(`actCancel`,m(`إلغاء`,`Cancel`)):``}</div></div>
    ${H([m(`النشاط`,`Activity`),m(`البدء`,`Start`),m(`آخر موعد`,`Due`),m(`المستهدفون`,`Targets`),m(`الحالة`,`Status`),``],r.map(e=>[`<span class="b">${h(e.title)}</span><div class="sm mut">${h(e.desc)}</div>`,g(e.start),g(e.due),e.targets===`all`?m(`جميع الطلاب`,`All students`):(e.targets||[]).map(e=>h(N(e))).join(`، `),e.active===!1?`<span class="bd c-gray">${m(`موقوف`,`Stopped`)}</span>`:`<span class="bd c-green">${m(`فعّال`,`Active`)}</span>`,`<div class="row">${U(`actEdit`,m(`تعديل`,`Edit`),{cls:`s`,d:{id:e.id}})}${U(`actToggle`,e.active===!1?m(`تفعيل`,`Activate`):m(`إيقاف`,`Stop`),{cls:`s`,d:{id:e.id}})}${U(`actDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div>`]),m(`لم تُحدد أنشطة لهذا الفصل بعد.`,`No activities set for this semester yet.`))}`}else if(n===`subs`)a=i.length?`<div class="sgrid">${i.map(e=>{let t=D.acts.get(e.actId),n=kt(t,e.studentId),r=D.arev.get(e.id)||{};return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${h(t.title)}</h3>${T(At,n)}</div><p class="sm">${h(N(e.studentId))} — <span class="mut">${h(e.parent||``)} — ${_(e.at)}</span></p><div class="thumbs">${e.photos.map(e=>`<figure><img alt="" loading="lazy" ${e.kind===`asset`?`src="/_blob/${h(e.ref)}"`:`data-lazy="${on(e)}"`} data-act="viewfile" data-k="${on(e)}" style="cursor:pointer"></figure>`).join(``)}</div>${r.note&&n===`more`?`<p class="sm note">${h(r.note)}</p>`:``}<div class="row">${n===`approved`?``:U(`actRev`,m(`اعتماد المشاركة`,`Approve submission`),{cls:`s p`,ic:`check`,d:{id:e.id,st:`approved`}})}${U(`actMore`,m(`طلب استكمال`,`Ask to complete`),{cls:`s`,d:{id:e.id}})}${U(`subDel`,m(`حذف المشاركة`,`Delete submission`),{cls:`s d`,ic:`trash`,d:{id:e.id}})}</div></div>`}).join(``)}</div>`:`<div class="empty">${m(`لم تصل مشاركات من أولياء الأمور في هذا الفصل بعد.`,`No parent submissions this semester yet.`)}</div>`;else{let n=r.filter(e=>e.active!==!1),o=M(),s=o.map(n=>{let r=jt(n.id,e,t);return[n.name,x(n.grade,n.section),r.total,r.sent,r.ok,r.pct+`%`]}),c=o.filter(n=>jt(n.id,e,t).sent>0).length,l=i.filter(e=>kt(D.acts.get(e.actId),e.studentId)===`approved`).length,u=0,ee=0;o.forEach(n=>{let r=jt(n.id,e,t);u+=r.total,ee+=r.sent}),k.rep={title:m(`متابعة أنشطة أولياء الأمور — `,`Parent activities follow-up — `)+S(t)+` `+e,sum:[[m(`أنشطة محددة`,`Activities set`),n.length],[m(`أولياء أمور أرسلوا`,`Parents who sent`),c],[m(`مشاركات معتمدة`,`Approved submissions`),l],[m(`مشاركات لم تُرسل`,`Not sent yet`),u-ee]],head:[m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`الأنشطة`,`Activities`),m(`أُرسلت`,`Sent`),m(`معتمدة`,`Approved`),m(`نسبة الإنجاز`,`Completion`)],rows:s},a=`${Kt(k.rep.sum.map(([e,t],n)=>[t,e,[`pri`,`blue`,`green`,`red`][n],{act:`noop`}]))}<div class="row">${U(`repXlsx`,m(`تصدير Excel`,`Export to Excel`),{ic:`dl`})}${U(`actPdf`,k.pdfBusy?m(`جارٍ إنشاء الملف…`,`Creating the file…`):m(`تصدير PDF للتوثيق (بالصور)`,`Export PDF with photos`),{cls:`p`,ic:`print`,dis:k.pdfBusy})}<span class="xs mut">${m(`يشمل الفصول الثلاثة للعام ${e}`,`Covers all three semesters of ${e}`)}</span></div>${H([...k.rep.head,``],o.map((n,r)=>{let i=jt(n.id,e,t);return[...s[r].map(h),`<div class="row">${i.total&&i.ok===i.total?U(`cert`,m(`شهادة الشكر`,`Certificate`),{cls:`s p`,ic:`award`,d:{sid:n.id,sem:t}}):``}${i.total&&i.sent<i.total?U(`remind`,m(`تذكير ولي الأمر`,`Remind parent`),{cls:`s`,ic:`bell`,d:{sid:n.id}}):``}</div>`]}))}`}return`${W(`أنشطة أولياء الأمور`,`Parent Activities`)}${Bt()}${Gt()}<div class="row">${[[`def`,m(`تحديد الأنشطة`,`Set activities`)],[`subs`,m(`مراجعة المشاركات`,`Review submissions`)+(i.filter(e=>kt(D.acts.get(e.actId),e.studentId)===`sent`).length?` (${i.filter(e=>kt(D.acts.get(e.actId),e.studentId)===`sent`).length})`:``)],[`follow`,m(`لوحة المتابعة`,`Follow-up`)]].map(([e,t])=>`<button class="chk ${n===e?`on`:``}" data-act="setv" data-k="tab" data-val="${e}">${h(t)}</button>`).join(``)}</div>${a}`},L.noop=()=>{},L.actPdf=async()=>{k.pdfBusy=!0,Q(),Yt(m(`جارٍ تجهيز ملف PDF بالصور… قد يستغرق ذلك دقيقة.`,`Preparing the PDF with photos… this can take a minute.`),``,null,9e3);try{if(e.pdfInPage)await Xe(`parent-activities-${A()}.pdf`,await e.pdfInPage({get:(e,t)=>D[e].get(String(t)),all:e=>[...D[e].values()],getBlob:Ye,name:O.name},A(),p));else{let e=await ze(`actPdf`,{year:A(),lang:p});await Xe(e.file.name,await Ye(e.file))}G(`تم إنشاء ملف PDF.`,`The PDF was created.`)}catch(e){P(e)}k.pdfBusy=!1,Q()},L.actDel=e=>{let t=D.acts.get(e.id);Z(m(`حذف نشاط «${t.title}» نهائيًا مع جميع مشاركات أولياء الأمور وصورهم فيه؟`,`Permanently delete “${t.title}” with all parent submissions and photos for it?`),async()=>{await F(`actDel`,{id:e.id}),k.edit===e.id&&(k.edit=null,k.f={}),G(`حُذف النشاط.`,`Activity deleted.`)},m(`حذف`,`Delete`))},L.subDel=e=>{let t=D.psub.get(e.id);Z(m(`حذف مشاركة ولي أمر الطالب ${N(t.studentId)} وصورها نهائيًا؟`,`Permanently delete the submission and photos from the parent of ${N(t.studentId)}?`),async()=>{await F(`subDel`,{id:e.id}),G(`حُذفت المشاركة.`,`Submission deleted.`)},m(`حذف`,`Delete`))},L.actEdit=e=>{let t=D.acts.get(e.id);k.edit=e.id,k.tab=`def`,k.f={at:t.title,ad:t.desc,as:t.start,ae:t.due},k.atg=t.targets===`all`?`all`:[...t.targets],Q(),window.scrollTo(0,0)},L.actCancel=()=>{k.edit=null,k.f={},k.atg=`all`,Q()},L.actToggle=e=>F(`actToggle`,{id:e.id}).then(Q).catch(P),L.actSave=async()=>{let e=k.f,t=String(e.at||``).trim(),n=k.atg||`all`;if(t.length<3||!e.ae)return K(`اكتب عنوان النشاط وحدد آخر موعد للتنفيذ.`,`Type the activity title and set the due date.`);if(n!==`all`&&!n.length)return K(`اختر طالبًا واحدًا على الأقل.`,`Choose at least one student.`);try{await F(`actSave`,{...k.edit?{id:k.edit}:{},title:t,desc:String(e.ad||``).trim(),start:e.as||``,due:e.ae,targets:n,year:A(),sem:j()}),k.edit=null,k.f={},k.atg=`all`,G(`تم حفظ النشاط.`,`Activity saved.`),Q()}catch(e){P(e)}};async function Tr(e,t,n){await F(`actReview`,{id:e,st:t,note:n||``}),Q()}L.actRev=e=>Tr(e.id,e.st).then(()=>G(`تم اعتماد المشاركة.`,`Submission approved.`)).catch(P),L.actMore=e=>{k.amid=e.id,k.f.amnote=``,q(()=>`${X(m(`طلب استكمال النشاط`,`Ask to complete the activity`))}${B(m(`وضّح الملاحظات لولي الأمر`,`Explain what is needed`),Rt(`amnote`))}<div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`actMoreSend`,m(`إرسال`,`Send`),{cls:`p`})}</div>`)},L.actMoreSend=()=>{let e=String(k.f.amnote||``).trim();if(e.length<3)return K(`اكتب الملاحظات.`,`Write the comments.`);Tr(k.amid,`more`,e).then(J).catch(P)},L.remind=e=>F(`remind`,{sid:e.sid}).then(()=>G(`أُرسل التذكير لولي الأمر.`,`Reminder sent to the parent.`)).catch(P);let Er=e=>[...D.pans.values()].filter(t=>t.surveyId===e.id&&Ne(t.studentId));R.s.surveys=()=>{let e=A(),t=j(),n=Mt(e,t),r=e+`_`+t;(k.svKey!==r||n&&!k.sv||!n&&k.sv)&&(k.svKey=r,k.sv=n?JSON.parse(JSON.stringify(n)):null);let i=`${W(`استبيان رضا ولي الأمر عن الخدمات المقدمة`,`Parent Satisfaction Survey`)}${Bt()}${Gt()}`;if(!n)return`${i}<div class="empty">${m(`لم يُعد استبيان لهذا الفصل بعد.`,`No survey has been prepared for this semester yet.`)}<div style="margin-top:10px">${U(`svNew`,m(`إعداد استبيان هذا الفصل`,`Prepare this semester’s survey`),{cls:`p`,ic:`plus`})}</div></div>`;let a=k.sv,o=Er(n),s=M().filter(e=>e.active!==!1&&Nt(n,e.id)),c=s.filter(n=>Pt(n.id,e,t)===`done`),l=[];o.forEach(e=>e.answers.forEach(e=>l.push(e.v)));let u=l.length?l.reduce((e,t)=>e+t,0)/l.length:0,ee={};o.forEach(e=>e.answers.forEach(e=>{let t=e.q.ar;(ee[t]=ee[t]||{q:e.q,c:[0,0,0,0,0]}).c[5-e.v]++}));let te=[`green`,`blue`,`gray`,`orange`,`red`];return k.rep={title:m(`نتائج استبيان رضا أولياء الأمور — `,`Parent satisfaction survey results — `)+S(t)+` `+e,sum:[[m(`أولياء أمور مستهدفون`,`Parents targeted`),s.length],[m(`استبيانات مكتملة`,`Completed`),c.length],[m(`لم تُستكمل`,`Not completed`),s.length-c.length],[m(`نسبة المشاركة`,`Participation`),(s.length?Math.round(c.length/s.length*100):0)+`%`],[m(`متوسط الرضا من 5`,`Average satisfaction out of 5`),u.toFixed(2)]],head:[m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`ولي الأمر`,`Parent`),m(`التاريخ`,`Date`),...n.questions.map(e=>m(e.ar,e.en||e.ar)),m(`الملاحظات والمقترحات`,`Comments and suggestions`)],rows:o.map(e=>{let t=Ne(e.studentId);return[t.name,x(t.grade,t.section),e.parent||``,g(e.at),...n.questions.map(t=>{let n=e.answers.find(e=>e.q.ar===t.ar);return n?m(ye[5-n.v][0],ye[5-n.v][1]):``}),e.comment||``]})},`${i}
  <div class="card col"><h2>${m(`إعداد الاستبيان`,`Survey setup`)}</h2><div class="row"><label class="chk ${a.open?`on`:``}"><input type="checkbox" data-svo="1"${a.open?` checked`:``}>${m(`متاح لأولياء الأمور`,`Open to parents`)}</label><label class="row sm">${m(`تاريخ الإتاحة`,`Opens on`)}<input type="date" data-svd="1" value="${h(a.openDate||``)}" style="width:auto"></label></div>
  ${(()=>{let e=a.targets||`all`;return`<div class="f"><span>${m(`أولياء الأمور المستهدفون (حسب الطالب)`,`Parents who get the survey (by student)`)}</span><div class="row"><label class="chk ${e===`all`?`on`:``}"><input type="checkbox" data-svtg="all"${e===`all`?` checked`:``}>${m(`جميع أولياء الأمور`,`All parents`)}</label>${e===`all`?``:M().filter(e=>e.active!==!1).map(t=>`<label class="chk ${e.includes(t.id)?`on`:``}"><input type="checkbox" data-svtg="${t.id}"${e.includes(t.id)?` checked`:``}>${h(t.name)}</label>`).join(``)}</div></div>`})()}
  <div class="col" style="gap:8px">${a.questions.map((e,t)=>`<div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span class="b" style="padding-top:9px">${t+1}</span><div class="grow col" style="gap:5px"><input type="text" data-sq="${t}" data-l="ar" value="${h(e.ar)}" placeholder="${m(`نص السؤال بالعربية`,`Question in Arabic`)}"><input type="text" class="ltr" data-sq="${t}" data-l="en" value="${h(e.en||``)}" placeholder="${m(`نص السؤال بالإنجليزية (اختياري)`,`Question in English (optional)`)}"></div>${U(`svQdel`,``,{cls:`s d`,ic:`trash`,d:{i:t}})}</div>`).join(``)}</div>
  <div class="row">${U(`svQadd`,m(`إضافة سؤال`,`Add question`),{ic:`plus`})}${U(`svSave`,m(`حفظ الاستبيان`,`Save survey`),{cls:`p`})}</div><p class="xs mut">${m(`تعديل الأسئلة لا يغيّر الإجابات المحفوظة سابقًا؛ كل إجابة تُحفظ مع نص سؤالها.`,`Editing questions does not change answers already saved; each answer is stored with its question text.`)}</p></div>
  <h2>${m(`متابعة الاستبيان`,`Survey follow-up`)}</h2>${Kt(k.rep.sum.map(([e,t],n)=>[t,e,[`pri`,`green`,`red`,`blue`,`gold`][n],{act:`noop`}]))}
  <div class="row">${U(`repXlsx`,m(`تصدير النتائج إلى Excel`,`Export results to Excel`),{ic:`dl`})}</div>
  <div class="card col"><h2>${m(`تحليل نتائج كل سؤال`,`Results per question`)}</h2>${Object.values(ee).length?Object.values(ee).map(e=>{let t=e.c.reduce((e,t)=>e+t,0),n=e.c.reduce((e,t,n)=>e+t*(5-n),0)/t;return`<div><div class="row sp sm"><span class="b">${h(m(e.q.ar,e.q.en||e.q.ar))}</span><span>${n.toFixed(2)} / 5</span></div><div class="dist">${e.c.map((e,n)=>`<i class="c-${te[n]}" style="width:${e/t*100}%;background:var(--${te[n]})" title="${h(m(ye[n][0],ye[n][1]))}: ${e}"></i>`).join(``)}</div><div class="xs mut">${e.c.map((e,t)=>`${h(m(ye[t][0],ye[t][1]))}: ${e}`).join(` | `)}</div></div>`}).join(``):`<p class="mut">${m(`لا توجد إجابات بعد.`,`No answers yet.`)}</p>`}</div>
  <div class="card col"><h2>${m(`ملاحظات ومقترحات أولياء الأمور`,`Parent comments and suggestions`)}</h2>${o.filter(e=>e.comment).map(e=>`<p class="sm"><span class="b">${h(N(e.studentId))}:</span> ${h(e.comment)}</p>`).join(``)||`<p class="mut">${m(`لا توجد ملاحظات مكتوبة.`,`No written comments.`)}</p>`}</div>
  ${H([m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`حالة الاستبيان`,`Survey status`),``],s.map(n=>{let r=Pt(n.id,e,t);return[h(n.name),h(x(n.grade,n.section)),r===`done`?`<span class="bd c-green">${m(`تم الاستكمال`,`Completed`)}</span>`:`<span class="bd c-gray">${m(`لم يُستكمل`,`Not completed`)}</span>`,r===`done`?U(`svReopen`,m(`إعادة فتح الاستبيان له`,`Reopen for this parent`),{cls:`s`,d:{sid:n.id}}):U(`remind`,m(`تذكير ولي الأمر`,`Remind parent`),{cls:`s`,ic:`bell`,d:{sid:n.id}})]}))}`},L.svNew=async()=>{try{await F(`svNew`,{year:A(),sem:j(),questions:be.map(([e,t])=>({ar:e,en:t}))}),k.sv=null,Q()}catch(e){P(e)}},L.svQadd=()=>{k.sv.questions.push({ar:``,en:``}),Q()},L.svQdel=e=>{k.sv.questions.splice(+e.i,1),Q()},L.svSave=async()=>{let e=k.sv,t=e.questions.map(e=>({ar:String(e.ar||``).trim(),en:String(e.en||``).trim()})).filter(e=>e.ar);if(!t.length)return K(`أضف سؤالًا واحدًا على الأقل.`,`Add at least one question.`);let n=e.targets||`all`;if(n!==`all`&&!n.length)return K(`اختر ولي أمر طالب واحد على الأقل.`,`Choose at least one student’s parent.`);try{await F(`svSave`,{id:e.id,open:!!e.open,openDate:e.openDate||``,questions:t,targets:n}),k.sv=null,G(`تم حفظ الاستبيان.`,`Survey saved.`),Q()}catch(e){P(e)}},L.svReopen=e=>{F(`svReopen`,{surveyId:Mt(A(),j()).id,sid:e.sid}).then(()=>{G(`أُعيد فتح الاستبيان لولي الأمر.`,`Survey reopened for this parent.`),Q()}).catch(P)},$.t.push([`partner`,`users`,`شراكة`,`Partnership`]),$.t.sort((e,t)=>gr.indexOf(e[0])-gr.indexOf(t[0])),$.s.splice($.s.findIndex(e=>e[0]===`support`)+1,0,[`partner`,`users`,`الشراكات`,`Partnerships`]),$.p.splice($.p.findIndex(e=>e[0]===`memos`)+1,0,[`partner`,`users`,`مشاركات ابني`,`My Child’s Participation`]);let Dr=e=>`<div class="thumbs">${(e.photos||[]).map(e=>`<figure><img alt="" loading="lazy" data-lazy="${on(e)}" data-act="viewfile" data-k="${on(e)}" style="cursor:pointer"></figure>`).join(``)}</div>`,Or=(e,t)=>`<div class="card col" style="gap:8px"><div class="row sp"><h3>${h(ct(e.type,e.title))}</h3>${T(ot,e.status)}</div>
  <p class="sm">${T(at,e.type)} <span class="b">${h(N(e.studentId))}</span> — ${g(e.date)}${O.role===`t`?``:` — `+h(e.teacher)}</p>
  ${e.details?`<p class="sm">${h(e.details)}</p>`:``}${e.decisionNote?`<p class="sm note">${m(`ملاحظة التربية الخاصة: `,`Special education note: `)}${h(e.decisionNote)}</p>`:``}
  ${e.status===`done`?`${Dr(e)}${e.doneNote?`<p class="sm">${h(e.doneNote)}</p>`:``}`:``}${t?`<div class="row">${t}</div>`:``}</div>`;R.t.partner=()=>{let e=[...D.partners.values()].sort((e,t)=>e.date<t.date?1:-1),t=k.f,n=M().filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(e=>[e.id,e.name+` — `+x(e.grade,e.section)]);return`${W(`شراكة`,`Partnership`,m(`اطلب مشاركة طالب من طلاب التربية الخاصة في نشاط مدرسي. يعتمدها معلم التربية الخاصة، وبعد التنفيذ ترفع 3 صور فيصل الخبر لولي الأمر.`,`Ask for a special education student to take part in a school activity. The special education teacher approves it; after it is done you upload 3 photos and the parent is told.`))}
  <div class="card col"><h2>${m(`طلب شراكة جديد`,`New partnership request`)}</h2><p class="sm mut">${m(`اختر نوع الشراكة:`,`Choose the partnership type:`)}</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${Object.keys(at).map(e=>{let n=at[e][2],r=t.ptype===e;return`<button data-act="ptPick" data-val="${e}" aria-pressed="${r}" style="cursor:pointer;font:inherit;border-radius:14px;padding:16px 10px;min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:var(--${n}-b);color:var(--${n});border:${r?`3px solid var(--`+n+`)`:`3px solid transparent`};${r?`box-shadow:0 0 0 3px var(--card) inset`:``}"><span style="transform:scale(1.5)">${E(st[e])}</span><span style="font-weight:700;text-align:center;line-height:1.3">${h(w(at,e))}</span>${r?`<span class="xs">✓ ${m(`تم الاختيار`,`Selected`)}</span>`:``}</button>`}).join(``)}</div>
  ${t.ptype?`<div class="fg" style="margin-top:12px">
  ${B(m(`ابحث عن الطالب`,`Search for the student`),`<input type="search" data-f="pq" data-re="1" value="${h(z(`pq`))}" placeholder="${m(`اكتب جزءًا من الاسم`,`Type part of the name`)}">`)}${B(m(`الطالب`,`Student`),It(`psid`,n.filter(([,e])=>!z(`pq`)||e.includes(String(z(`pq`)).trim()))))}
  ${B(t.ptype===`other`?m(`عنوان الشراكة`,`Partnership title`):m(`عنوان مختصر (اختياري)`,`Short title (optional)`),Lt(`ptitle`))}${B(m(`التاريخ المقترح`,`Planned date`),Lt(`pdate`,`date`))}
  ${B(m(`تفاصيل (اختياري)`,`Details (optional)`),Rt(`pdet`),`w`)}</div>
  <div class="row">${U(`partNew`,m(`إرسال الطلب لمعلم التربية الخاصة`,`Send to the special education teacher`),{cls:`p`,ic:`check`})}</div>`:``}</div>
  <h2>${m(`طلباتي`,`My requests`)}</h2>
  ${e.length?`<div class="sgrid">${e.map(e=>Or(e,[e.status===`approved`?U(`partDoneOpen`,m(`رفع صور التنفيذ (3 صور)`,`Upload photos (3)`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``,e.status===`done`?``:U(`partCancel`,m(`سحب الطلب`,`Withdraw`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))).join(``)}</div>`:`<div class="empty">${m(`لم ترسل أي طلب شراكة بعد.`,`You have not sent any partnership request yet.`)}</div>`}`},L.ptPick=e=>{k.f.ptype=e.val,Q()},L.partNew=async()=>{let e=k.f,t=String(e.ptitle||``).trim();if(!e.psid||!e.ptype||!e.pdate)return K(`اختر الطالب ونوع الشراكة والتاريخ.`,`Choose the student, the partnership type and the date.`);if(e.ptype===`other`&&t.length<3)return K(`اكتب عنوان الشراكة.`,`Type the partnership title.`);try{await F(`partNew`,{sid:+e.psid,type:e.ptype,title:t,date:e.pdate,details:String(e.pdet||``).trim()}),k.f={},G(`أُرسل الطلب إلى معلم التربية الخاصة. الحالة: بانتظار الموافقة.`,`Request sent to the special education teacher. Status: awaiting approval.`),Q()}catch(e){P(e)}},L.partCancel=e=>Z(m(`سحب طلب الشراكة؟`,`Withdraw this partnership request?`),async()=>{await F(`partCancel`,{id:e.id}),G(`سُحب الطلب.`,`Request withdrawn.`)},m(`سحب`,`Withdraw`)),L.partDoneOpen=e=>{k.ptid=e.id,k.pph=[null,null,null],k.f.pnote=``,q(()=>{let e=D.partners.get(k.ptid),t=k.pph.filter(Boolean).length;return`${X(m(`رفع صور التنفيذ — `,`Upload photos — `)+ct(e.type,e.title)+` — `+N(e.studentId))}
  <div class="row sp sm"><span>${m(`مطلوب 3 صور لما نفّذته مع الطالب`,`3 photos of what you did with the student are required`)}</span><span class="b">${t} / 3</span></div>
  <div class="slots">${k.pph.map((e,t)=>e?`<figure class="slot on"><img alt="" src="${e.url}"><button data-act="pphDel" data-i="${t}" aria-label="${m(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-pph="${t}" hidden><b>+</b><span>${m(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></label>`).join(``)}</div>
  ${B(m(`ملاحظة عن مشاركة الطالب (اختياري) — تصل لولي الأمر`,`Note about the student’s participation (optional) — the parent sees it`),Rt(`pnote`))}
  <div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`partDoneSend`,k.sending?m(`جارٍ الإرسال…`,`Sending…`):m(`إرسال وإبلاغ ولي الأمر`,`Send and tell the parent`),{cls:`p`,ic:`up`,dis:t<3||k.sending})}</div>`})},L.pphDel=e=>{k.pph[+e.i]=null,Y()},L.partDoneSend=async()=>{if(k.pph.some(e=>!e))return P({code:`photos_required3`});k.sending=!0,Y();try{let e=[];for(let t of k.pph)e.push(await Je(t.file,[`jpg`,`jpeg`,`png`,`webp`],`partner`));await F(`partDone`,{id:k.ptid,fileIds:e,note:String(k.f.pnote||``).trim()}),k.sending=!1,J(),G(`تم رفع الصور، وأُبلغ معلم التربية الخاصة وولي الأمر.`,`Photos uploaded; the special education teacher and the parent were told.`),Q()}catch(e){k.sending=!1,Y(),P(e)}},R.s.partner=()=>{let e=k.st||`new`,t=[...D.partners.values()],n=t.filter(t=>e===`all`||t.status===e).sort((t,n)=>t.date<n.date?e===`new`?-1:1:e===`new`?1:-1),r=[[`new`,w(ot,`new`)],[`approved`,w(ot,`approved`)],[`done`,w(ot,`done`)],[`declined`,w(ot,`declined`)],[`all`,m(`الكل`,`All`)]];return`${W(`الشراكات`,`Partnerships`,m(`طلبات معلمي التعليم العام لمشاركة طلاب التربية الخاصة في الأنشطة المدرسية. اعتمد الطلب أو اعتذر عنه مع ذكر السبب.`,`Requests from general education teachers to include special education students in school activities. Approve or decline with a reason.`))}
  <div class="row">${r.map(([n,r])=>`<button class="chk ${e===n?`on`:``}" data-act="setv" data-k="st" data-val="${n}">${h(r)} (${n===`all`?t.length:t.filter(e=>e.status===n).length})</button>`).join(``)}</div>
  ${n.length?`<div class="sgrid">${n.map(e=>Or(e,[e.status===`new`||e.status===`declined`?U(`partApprove`,m(`اعتماد`,`Approve`),{cls:`s p`,ic:`check`,d:{id:e.id}}):``,e.status===`new`||e.status===`approved`?U(`partDecline`,m(`اعتذار`,`Decline`),{cls:`s`,d:{id:e.id}}):``,U(`partDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))).join(``)}</div>`:`<div class="empty">${m(`لا توجد شراكات في هذه القائمة.`,`No partnerships in this list.`)}</div>`}`},L.partApprove=e=>F(`partSet`,{id:e.id,st:`approved`,note:``}).then(()=>{G(`اعتُمدت الشراكة وأُبلغ المعلم.`,`Partnership approved; the teacher was told.`),Q()}).catch(P),L.partDecline=e=>{k.ptid=e.id,k.f.pdn=``,q(()=>`${X(m(`الاعتذار عن الشراكة`,`Decline the partnership`))}${B(m(`سبب الاعتذار (يصل للمعلم)`,`Reason (sent to the teacher)`),Rt(`pdn`))}<div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`partDeclineSend`,m(`إرسال`,`Send`),{cls:`p`})}</div>`)},L.partDeclineSend=()=>{let e=String(k.f.pdn||``).trim();if(e.length<3)return K(`اكتب سبب الاعتذار.`,`Write the reason.`);F(`partSet`,{id:k.ptid,st:`declined`,note:e}).then(()=>{J(),G(`أُرسل الاعتذار للمعلم.`,`The teacher was told.`),Q()}).catch(P)},L.partDel=e=>Z(m(`حذف هذه الشراكة وصورها نهائيًا؟`,`Delete this partnership and its photos for good?`),async()=>{await F(`partDel`,{id:e.id}),G(`حُذفت الشراكة.`,`Partnership deleted.`)},m(`حذف`,`Delete`)),R.p.partner=()=>{let e=Ur();if(!e)return Gr();let t=[...D.partners.values()].filter(t=>t.studentId===e.id).sort((e,t)=>e.date<t.date?1:-1),n=[...D.loans.values()].filter(t=>t.studentId===e.id).sort((e,t)=>e.from<t.from?1:-1);return`${W(`مشاركات ابني`,`My Child’s Participation`,e.name)}${Wr()}${t.length?`<div class="sgrid">${t.map(e=>Or(e)).join(``)}</div>`:`<div class="empty">${m(`ستظهر هنا مشاركات ابنك في الأنشطة المدرسية مع صورها.`,`Your child’s participation in school activities will appear here with photos.`)}</div>`}
  ${n.length?`<h2>${m(`أدوات تعليمية استخدمها ابنك`,`Learning tools your child used`)}</h2><div class="sgrid">${n.map(e=>zr(e)).join(``)}</div>`:``}`},xe.lib=`M4 3v18M20 3v18M4 9h16M4 15h16M4 21h16`;let kr={c1s1:new URL(new URL(`c1s1-VPFoy_Hz.jpg`,import.meta.url).href,``+import.meta.url).href,c1s2:new URL(new URL(`c1s2-zcEC05GS.jpg`,import.meta.url).href,``+import.meta.url).href,c1s3:new URL(new URL(`c1s3-DzDtQSoH.jpg`,import.meta.url).href,``+import.meta.url).href,c1s4:new URL(new URL(`c1s4-Bkt6pJ1T.jpg`,import.meta.url).href,``+import.meta.url).href,c1s5:new URL(new URL(`c1s5-NmSINXrg.jpg`,import.meta.url).href,``+import.meta.url).href,c2s1:new URL(new URL(`c2s1-_AI2yRFm.jpg`,import.meta.url).href,``+import.meta.url).href,c2s2:new URL(new URL(`c2s2-DGD17DvI.jpg`,import.meta.url).href,``+import.meta.url).href,c2s3:new URL(new URL(`c2s3-qmeC3caG.jpg`,import.meta.url).href,``+import.meta.url).href,c2s4:new URL(new URL(`c2s4-BiYpnpbH.jpg`,import.meta.url).href,``+import.meta.url).href,c2s5:new URL(new URL(`c2s5-C5sIU0c9.jpg`,import.meta.url).href,``+import.meta.url).href,c3s1:new URL(new URL(`c3s1-ZfwIAtyz.jpg`,import.meta.url).href,``+import.meta.url).href,c3s2:new URL(new URL(`c3s2-DrrCsRZL.jpg`,import.meta.url).href,``+import.meta.url).href,c3s3:new URL(new URL(`c3s3-BK-gbmxk.jpg`,import.meta.url).href,``+import.meta.url).href,c3s4:new URL(new URL(`c3s4-B3fNx-HE.jpg`,import.meta.url).href,``+import.meta.url).href,c3s5:new URL(new URL(`c3s5-wO2LKJlB.jpg`,import.meta.url).href,``+import.meta.url).href},Ar={new:[`بانتظار موافقة التربية الخاصة`,`Awaiting special education approval`,`amber`],approved:[`معتمد — جاهز للاستلام`,`Approved — ready to collect`,`blue`],declined:[`معتذر عنه`,`Declined`,`red`],out:[`مستعار`,`On loan`,`violet`],late:[`متأخر عن موعد الإرجاع`,`Overdue`,`red`],returned:[`تم الإرجاع`,`Returned`,`green`]},jr=()=>c(),Mr=(e,t)=>new Date(Date.parse(e+`T00:00:00Z`)+t*864e5).toISOString().slice(0,10),Nr=(e,t)=>D.libhide.has(`c`+e)||t!=null&&D.libhide.has(`c${e}s${t}`),Pr=()=>[1,2,3].filter(e=>!Nr(e)),Fr=e=>e.status===`out`&&e.to<jr()?`late`:e.status,Ir=(e,t)=>m(`الدولاب ${e} — الرف ${t}`,`Cabinet ${e} — Shelf ${t}`),Lr=e=>{let t=/^c(\d)s(\d)$/.exec(e||``);return t?Ir(t[1],t[2]):e};function Rr(e){let t=D.shelves.get(e),n=`width:100%;border-radius:10px;cursor:zoom-in;display:block;background:var(--line)`;return t&&t.file?`<img alt="${h(Lr(e))}" loading="lazy" data-lazy="${on(t.file)}" data-act="viewfile" data-k="${on(t.file)}" style="${n};min-height:120px">`:`<img alt="${h(Lr(e))}" loading="lazy" src="${kr[e]}" data-act="shelfZoom" data-k="${e}" style="${n}">`}L.shelfZoom=e=>q(()=>`${X(Lr(e.k))}<img alt="" src="${kr[e.k]}" style="width:100%;border-radius:10px">`,!0);let zr=(e,t)=>{let n=O.role===`p`?``:Fr(e),r=[`out`,`returned`].includes(e.status)||O.role===`p`;return`<div class="card col" style="gap:8px"><div class="row sp"><h3>${m(`استعارة`,`Loan`)}: ${g(e.from)} — ${g(e.to)}</h3>${n?T(Ar,n):``}</div>
  <p class="sm">${O.role===`t`?``:`<span class="b">${h(e.teacher)}</span> — `}${e.studentId?m(`الطالب: `,`Student: `)+`<span class="b">${h(N(e.studentId))}</span>`:m(`دون ربط بطالب`,`No student linked`)}</p>
  <ul class="sm" style="margin:0;padding-inline-start:20px">${e.items.map(e=>`<li><span class="b">${h(e.name)}</span> — ${h(Ir(e.c,e.s))}</li>`).join(``)}</ul>
  ${e.purpose&&O.role!==`p`?`<p class="sm">${m(`الغرض: `,`Purpose: `)}${h(e.purpose)}</p>`:``}
  ${O.role===`p`?``:`<p class="xs mut">${E(`check`)} ${m(`تعهّد المعلم بإرجاع الأدوات سليمة في الموعد المحدد.`,`The teacher promised to return the tools in good condition on time.`)}</p>`}
  ${e.decisionNote?`<p class="sm note">${m(`ملاحظة التربية الخاصة: `,`Special education note: `)}${h(e.decisionNote)}</p>`:``}
  ${e.status===`returned`?`<p class="sm ${e.returnOk===!1?`note`:``}">${e.returnOk===!1?m(`أُرجعت مع ملاحظة: `,`Returned with a note: `)+h(e.returnNote):m(`أُرجعت الأدوات سليمة`,`The tools came back in good condition`)} — ${g(e.returnedAt)}</p>`:``}
  ${e.docAt?`${Dr(e)}${e.docNote?`<p class="sm">${h(e.docNote)}</p>`:``}`:r?`<p class="xs mut">${m(`لم يُوثَّق استخدام الأدوات بالصور بعد.`,`The use of the tools has not been documented with photos yet.`)}</p>`:``}
  ${t?`<div class="row">${t}</div>`:``}</div>`};$.t.push([`lib`,`lib`,`مكتبة أدوات التربية الخاصة`,`Special Education Tool Library`]),$.t.sort((e,t)=>gr.indexOf(e[0])-gr.indexOf(t[0])),R.t.lib=()=>{let e=Pr(),t=e.includes(+k.cab)?+k.cab:e[0],n=k.f,r=k.cart||=[],i=jr(),a=z(`lfrom`)||``,o=[...D.loans.values()].sort((e,t)=>e.at<t.at?1:-1),s=[...D.lbusy.values(),...o.filter(e=>[`approved`,`out`].includes(e.status))].flatMap(e=>e.items.map(t=>({...t,from:e.from,to:e.to}))).sort((e,t)=>e.c-t.c||e.s-t.s),c=M().filter(e=>e.active!==!1).sort((e,t)=>e.grade-t.grade||e.section-t.section||e.name.localeCompare(t.name,`ar`)).map(e=>[e.id,e.name+` — `+x(e.grade,e.section)]);return`${W(`مكتبة أدوات التربية الخاصة`,`Special Education Tool Library`,m(`استعرض الأدوات التعليمية واطلب استعارتها بسهولة.`,`Browse the learning tools and ask to borrow them easily.`))}
  <div class="note sm">${m(`اختر الدولاب، واضغط على صورة الرف لتكبيرها، ثم اكتب اسم الأداة كما يظهر في الصورة واضغط «أضف للطلب». يمكنك جمع أدوات من أكثر من رف في طلب واحد. أقصى مدة للاستعارة 3 أيام، وبعد استخدام الأداة ترفع من صورة إلى 3 صور توثّق استخدامها.`,`Choose a cabinet and tap a shelf photo to enlarge it, then type the tool name as shown and press “Add to request”. One request can hold tools from several shelves. A loan lasts at most 3 days; after using the tools you upload 1 to 3 photos of them in use.`)}</div>
  ${r.length?`<div class="card col" style="border:2px solid var(--pri);gap:10px"><h2>${m(`طلب الاستعارة`,`Loan request`)} <span class="bd c-blue">${r.length}</span></h2>
  <div class="col" style="gap:6px">${r.map((e,t)=>`<div class="row sp" style="border:1px solid var(--line);border-radius:10px;padding:6px 10px"><span><span class="b">${h(e.name)}</span> — <span class="sm mut">${h(Ir(e.c,e.s))}</span></span>${U(`cartDel`,m(`حذف`,`Remove`),{cls:`s d`,ic:`trash`,d:{i:t}})}</div>`).join(``)}</div>
  <div class="fg">${B(m(`تاريخ الاستلام`,`Collection date`),`<input type="date" data-f="lfrom" data-re="1" min="${i}" value="${h(a)}">`)}${B(m(`تاريخ الإرجاع (حتى 3 أيام)`,`Return date (up to 3 days)`),`<input type="date" data-f="lto" min="${h(a||i)}" max="${a?Mr(a,3):``}" value="${h(z(`lto`))}">`)}
  ${B(m(`الطالب (اختياري)`,`Student (optional)`),It(`lsid`,c,{ph:m(`دون ربط بطالب`,`No student`)}))}${B(m(`الغرض من الاستعارة (اختياري)`,`Purpose (optional)`),Lt(`lpur`))}</div>
  <p class="xs mut">${m(`عند ربط الطلب بطالب تصل صور توثيق الاستخدام لولي أمره في «مشاركات ابني». احرص أن تُظهر الصور هذا الطالب فقط.`,`When a student is linked, the photos of the tools in use reach their parent under “My child’s participation”. Make sure the photos show only this student.`)}</p>
  <label class="row sm" style="gap:8px;cursor:pointer"><input type="checkbox" data-f="lpledge" data-re="1" ${n.lpledge?`checked`:``} style="width:auto"> <span class="b">${m(`أتعهد بإرجاع الأدوات سليمة في الموعد المحدد.`,`I promise to return the tools in good condition on time.`)}</span></label>
  <div class="row">${U(`loanNew`,m(`إرسال الطلب لمعلم التربية الخاصة`,`Send to the special education teacher`),{cls:`p`,ic:`check`,dis:!n.lpledge})}${U(`cartClear`,m(`إفراغ الطلب`,`Clear the request`),{cls:`s`})}</div></div>`:``}
  ${s.length?`<div class="card"><h2>${m(`أدوات مستعارة حاليًا`,`Tools on loan now`)}</h2><ul class="sm" style="margin:0;padding-inline-start:20px">${s.map(e=>`<li><span class="b">${h(e.name)}</span> — ${h(Ir(e.c,e.s))} — ${m(`حتى `,`until `)}${g(e.to)}</li>`).join(``)}</ul></div>`:``}
  ${t?`<div class="row">${e.map(e=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="cab" data-val="${e}">${E(`lib`)} ${m(`الدولاب `,`Cabinet `)}${e}</button>`).join(``)}</div>
  <div class="sgrid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,440px),1fr))">${[1,2,3,4,5].filter(e=>!Nr(t,e)).map(e=>{let n=`c${t}s${e}`;return`<div class="card col" style="gap:8px"><h3>${h(Ir(t,e))}</h3>${Rr(n)}
    <div class="row" style="flex-wrap:nowrap;gap:8px"><input type="text" data-f="tn_${n}" value="${h(z(`tn_`+n))}" placeholder="${h(m(`اسم الأداة كما يظهر في الصورة`,`Tool name as shown in the photo`))}" style="flex:1;min-width:0">${U(`cartAdd`,m(`أضف للطلب`,`Add to request`),{cls:`s p`,ic:`plus`,d:{k:n}})}</div></div>`}).join(``)||`<div class="empty">${m(`لا توجد أرفف في هذا الدولاب حاليًا.`,`This cabinet has no shelves right now.`)}</div>`}</div>`:`<div class="empty">${m(`لا توجد أدوات متاحة في المكتبة حاليًا.`,`No tools are available in the library right now.`)}</div>`}
  <h2>${m(`طلباتي`,`My requests`)}</h2>
  ${o.length?`<div class="sgrid">${o.map(e=>zr(e,[[`out`,`returned`].includes(e.status)&&!e.docAt?U(`loanDocOpen`,m(`توثيق الاستخدام بالصور`,`Document the use with photos`),{cls:`s p`,ic:`up`,d:{id:e.id}}):``,[`new`,`approved`].includes(e.status)?U(`loanCancel`,m(`سحب الطلب`,`Withdraw`),{cls:`s d`,ic:`trash`,d:{id:e.id}}):``,e.status===`declined`?U(`loanCancel`,m(`حذف الطلب`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}}):``].join(``))).join(``)}</div>`:`<div class="empty">${m(`لم ترسل أي طلب استعارة بعد.`,`You have not sent any loan request yet.`)}</div>`}`},L.cartAdd=e=>{let t=String(k.f[`tn_`+e.k]||``).trim(),n=/^c(\d)s(\d)$/.exec(e.k);if(t.length<2)return K(`اكتب اسم الأداة كما يظهر في صورة الرف.`,`Type the tool name as shown in the shelf photo.`);(k.cart=k.cart||[]).push({c:+n[1],s:+n[2],name:t}),k.f[`tn_`+e.k]=``,G(`أُضيفت الأداة إلى طلب الاستعارة أعلى الصفحة.`,`The tool was added to the loan request at the top of the page.`),Q()},L.cartDel=e=>{k.cart.splice(+e.i,1),Q()},L.cartClear=()=>{k.cart=[],Q()},L.loanNew=async()=>{let e=k.f,t=String(e.lfrom||``),n=String(e.lto||``),r=jr();if(!k.cart||!k.cart.length)return K(`أضف أداة واحدة على الأقل.`,`Add at least one tool.`);if(!t||!n)return K(`حدّد تاريخ الاستلام وتاريخ الإرجاع.`,`Choose the collection and return dates.`);if(t<r||n<t)return P({code:`loan_dates`});if(n>Mr(t,3))return P({code:`loan_too_long`});if(!e.lpledge)return K(`ضع علامة على التعهد بإرجاع الأدوات سليمة.`,`Tick the promise to return the tools in good condition.`);try{await F(`loanNew`,{items:k.cart,from:t,to:n,purpose:String(e.lpur||``).trim(),sid:e.lsid?+e.lsid:null,pledge:!0}),k.cart=[],[`lfrom`,`lto`,`lpur`,`lsid`,`lpledge`].forEach(e=>delete k.f[e]),G(`أُرسل الطلب إلى معلم التربية الخاصة. الحالة: بانتظار الموافقة.`,`Request sent to the special education teacher. Status: awaiting approval.`),Q()}catch(e){P(e)}},L.loanCancel=e=>Z(m(`سحب طلب الاستعارة؟`,`Withdraw this loan request?`),async()=>{await F(`loanCancel`,{id:e.id}),G(`سُحب الطلب.`,`Request withdrawn.`)},m(`سحب`,`Withdraw`)),L.loanDocOpen=e=>{k.lnid=e.id,k.pph=[null,null,null],k.f.lnote=``,q(()=>{let e=D.loans.get(k.lnid),t=k.pph.filter(Boolean).length;return e?`${X(m(`توثيق استخدام الأدوات`,`Document the use of the tools`))}
  <p class="sm">${h(e.items.map(e=>e.name).join(`، `))}${e.studentId?` — `+h(N(e.studentId)):``}</p>
  <div class="row sp sm"><span>${m(`أضف من صورة إلى 3 صور لاستخدام الأدوات`,`Add 1 to 3 photos of the tools in use`)}</span><span class="b">${t} / 3</span></div>
  <div class="slots">${k.pph.map((e,t)=>e?`<figure class="slot on"><img alt="" src="${e.url}"><button data-act="pphDel" data-i="${t}" aria-label="${m(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-pph="${t}" hidden><b>+</b><span>${m(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></label>`).join(``)}</div>
  ${e.studentId?`<p class="xs mut">${m(`تصل الصور والملاحظة لولي أمر الطالب. احرص أن تُظهر الصور هذا الطالب فقط.`,`The photos and note reach the student’s parent. Make sure they show only this student.`)}</p>`:``}
  ${B(m(`ملاحظة عن استخدام الأداة (اختياري)`,`Note about how the tool was used (optional)`),Rt(`lnote`))}
  <div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`loanDocSend`,k.sending?m(`جارٍ الإرسال…`,`Sending…`):m(`إرسال التوثيق`,`Send`),{cls:`p`,ic:`up`,dis:t<1||k.sending})}</div>`:``})},L.loanDocSend=async()=>{let e=k.pph.filter(Boolean);if(!e.length)return P({code:`photos_required1`});k.sending=!0,Y();try{let t=[];for(let n of e)t.push(await Je(n.file,[`jpg`,`jpeg`,`png`,`webp`],`loan`));await F(`loanDoc`,{id:k.lnid,fileIds:t,note:String(k.f.lnote||``).trim()}),k.sending=!1,J(),G(`تم توثيق استخدام الأدوات، وأُبلغ معلم التربية الخاصة.`,`The use of the tools was documented and special education was told.`),Q()}catch(e){k.sending=!1,Y(),P(e)}},$.s.splice($.s.findIndex(e=>e[0]===`partner`)+1,0,[`lib`,`lib`,`مكتبة الأدوات والاستعارة`,`Tool Library & Loans`]),R.s.lib=()=>{let e=k.ltab||`req`,t=`<div class="row">${[[`req`,m(`طلبات الاستعارة`,`Loan requests`)],[`shelves`,m(`صور الأرفف`,`Shelf photos`)]].map(([t,n])=>`<button class="chk ${e===t?`on`:``}" data-act="setv" data-k="ltab" data-val="${t}">${h(n)}</button>`).join(``)}</div>`,n=W(`مكتبة الأدوات والاستعارة`,`Tool Library & Loans`,m(`طلبات معلمي التعليم العام لاستعارة أدوات التربية الخاصة: وافق على الطلب، ثم سجّل التسليم والإرجاع وحالة الأدوات. ومن «صور الأرفف» تغيّر صورة أي رف عند تغيير ترتيبه.`,`General education teachers’ requests to borrow special education tools: approve, then record hand-over, return and condition. Under “Shelf photos” you can replace the photo of any shelf.`));if(e===`shelves`)return`${n}${t}<p class="sm mut">${m(`حذف رف أو دولاب يخفيه عن المعلمين فقط، وتبقى طلبات الاستعارة السابقة وتقاريرها كما هي، ويمكنك إعادته في أي وقت.`,`Removing a shelf or cabinet only hides it from teachers; earlier loans and reports stay as they are, and you can bring it back at any time.`)}</p>${[1,2,3].map(e=>{let t=Nr(e);return`<div class="row sp" style="margin-top:14px"><h2>${m(`الدولاب `,`Cabinet `)}${e}${t?` <span class="bd c-red">${m(`محذوف — لا يراه المعلمون`,`Removed — hidden from teachers`)}</span>`:``}</h2>${U(`libHide`,t?m(`إعادة الدولاب`,`Restore the cabinet`):m(`حذف الدولاب`,`Remove the cabinet`),{cls:t?`s p`:`s d`,ic:t?`check`:`trash`,d:{k:`c`+e,h:t?``:`1`}})}</div><div class="sgrid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,380px),1fr));${t?`opacity:.5`:``}">${[1,2,3,4,5].map(t=>{let n=`c${e}s${t}`,r=D.shelves.get(n),i=D.libhide.has(n);return`<div class="card col" style="gap:8px;${i?`opacity:.55`:``}"><div class="row sp"><h3>${h(Ir(e,t))}</h3>${i?`<span class="bd c-red">${m(`محذوف`,`Removed`)}</span>`:``}</div>${Rr(n)}<div class="row">${U(`libHide`,i?m(`إعادة الرف`,`Restore the shelf`):m(`حذف الرف`,`Remove the shelf`),{cls:i?`s p`:`s d`,ic:i?`check`:`trash`,d:{k:n,h:i?``:`1`}})}<label class="btn s">${E(`up`)}${m(`تغيير الصورة`,`Replace photo`)}<input type="file" accept="image/*" data-shelf="${n}" hidden></label>${r?U(`shelfReset`,m(`استعادة الصورة الأصلية`,`Restore the original photo`),{cls:`s`,d:{k:n}}):``}</div>${r?`<p class="xs mut">${m(`غُيّرت في `,`Replaced on `)}${g(r.at)} — ${h(r.by)}</p>`:``}</div>`}).join(``)}</div>`}).join(``)}`;let r=k.st||`new`,i=[...D.loans.values()],a=e=>e===`all`?i.length:i.filter(t=>Fr(t)===e).length,o=i.filter(e=>r===`all`||Fr(e)===r).sort((e,t)=>e.from<t.from?r===`new`?-1:1:r===`new`?1:-1);return`${n}${t}
  <div class="row">${[`new`,`approved`,`out`,`late`,`returned`,`declined`].map(e=>[e,w(Ar,e)]).concat([[`all`,m(`الكل`,`All`)]]).map(([e,t])=>`<button class="chk ${r===e?`on`:``}" data-act="setv" data-k="st" data-val="${e}">${h(t)} (${a(e)})</button>`).join(``)}</div>
  ${o.length?`<div class="sgrid">${o.map(e=>{let t=Fr(e);return zr(e,[t===`new`||t===`declined`?U(`loanApprove`,m(`موافقة`,`Approve`),{cls:`s p`,ic:`check`,d:{id:e.id}}):``,t===`new`||t===`approved`?U(`loanDecline`,m(`اعتذار`,`Decline`),{cls:`s`,d:{id:e.id}}):``,t===`approved`?U(`loanOut`,m(`تم التسليم`,`Handed over`),{cls:`s p`,ic:`out`,d:{id:e.id}}):``,t===`out`||t===`late`?U(`loanRetOpen`,m(`تم الإرجاع`,`Returned`),{cls:`s p`,ic:`check`,d:{id:e.id}}):``,U(`loanDel`,m(`حذف`,`Delete`),{cls:`s d`,ic:`trash`,d:{id:e.id}})].join(``))}).join(``)}</div>`:`<div class="empty">${m(`لا توجد طلبات في هذه القائمة.`,`No requests in this list.`)}</div>`}`},L.libHide=e=>{let t=!!e.h,n=/s/.test(e.k)?Lr(e.k):m(`الدولاب `,`cabinet `)+e.k.slice(1),r=async()=>{await F(`libHide`,{key:e.k,hidden:t}),G(t?`تم الحذف، ولم يعد يظهر للمعلمين.`:`تمت الإعادة، وصار يظهر للمعلمين.`,t?`Removed; teachers no longer see it.`:`Restored; teachers can see it again.`)};if(!t)return r().catch(P);Z(m(`حذف ${n} من المكتبة؟ لن يظهر للمعلمين، وتبقى الطلبات السابقة، ويمكنك إعادته لاحقًا.`,`Remove ${n} from the library? Teachers will not see it; earlier loans stay, and you can bring it back later.`),r,m(`حذف`,`Remove`))},L.shelfReset=e=>Z(m(`استعادة الصورة الأصلية لهذا الرف؟`,`Restore the original photo of this shelf?`),async()=>{await F(`shelfSet`,{key:e.k,fileId:null}),G(`استُعيدت الصورة الأصلية.`,`The original photo is back.`)},m(`استعادة`,`Restore`)),L.loanApprove=e=>F(`loanSet`,{id:e.id,st:`approved`,note:``}).then(()=>{G(`تمت الموافقة وأُبلغ المعلم ليستلم الأدوات.`,`Approved; the teacher was told to collect the tools.`),Q()}).catch(P),L.loanDecline=e=>{k.lnid=e.id,k.f.ldn=``,q(()=>`${X(m(`الاعتذار عن طلب الاستعارة`,`Decline the loan request`))}${B(m(`سبب الاعتذار (يصل للمعلم)`,`Reason (sent to the teacher)`),Rt(`ldn`))}<div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`loanDeclineSend`,m(`إرسال`,`Send`),{cls:`p`})}</div>`)},L.loanDeclineSend=()=>{let e=String(k.f.ldn||``).trim();if(e.length<3)return K(`اكتب سبب الاعتذار.`,`Write the reason.`);F(`loanSet`,{id:k.lnid,st:`declined`,note:e}).then(()=>{J(),G(`أُرسل الاعتذار للمعلم.`,`The teacher was told.`),Q()}).catch(P)},L.loanOut=e=>F(`loanOut`,{id:e.id}).then(()=>{G(`سُجّل تسليم الأدوات للمعلم.`,`Hand-over recorded.`),Q()}).catch(P),L.loanRetOpen=e=>{k.lnid=e.id,k.f.lrn=``,q(()=>{let e=D.loans.get(k.lnid);return e?`${X(m(`تسجيل إرجاع الأدوات`,`Record the return`))}<p class="sm">${h(e.teacher)} — ${h(e.items.map(e=>e.name).join(`، `))}</p>${B(m(`ملاحظة عن حالة الأدوات (مطلوبة إذا لم تكن سليمة، وتصل للمعلم)`,`Note on the condition (required if not in good condition; sent to the teacher)`),Rt(`lrn`))}<div class="row" style="justify-content:flex-end">${U(`close`,m(`إلغاء`,`Cancel`))}${U(`loanRetBad`,m(`أُرجعت مع ملاحظة`,`Returned with a note`),{cls:`s`})}${U(`loanRetOk`,m(`أُرجعت سليمة`,`Returned in good condition`),{cls:`p`,ic:`check`})}</div>`:``})};let Br=e=>{let t=String(k.f.lrn||``).trim();if(!e&&t.length<3)return K(`اكتب ملاحظة عن حالة الأدوات.`,`Write a note on the condition of the tools.`);F(`loanReturn`,{id:k.lnid,ok:e,note:t}).then(()=>{J(),G(`سُجّل إرجاع الأدوات وأُبلغ المعلم.`,`Return recorded; the teacher was told.`),Q()}).catch(P)};L.loanRetOk=()=>Br(!0),L.loanRetBad=()=>Br(!1),L.loanDel=e=>Z(m(`حذف طلب الاستعارة وصوره نهائيًا؟`,`Delete this loan request and its photos for good?`),async()=>{await F(`loanDel`,{id:e.id}),G(`حُذف الطلب.`,`Request deleted.`)},m(`حذف`,`Delete`)),$.s.splice($.s.findIndex(e=>e[0]===`reports`)+1,0,[`platrep`,`chart`,`تقرير المنصة`,`Platform Report`]);let Vr=(e,t)=>t?Math.round(e/t*100)+`%`:`—`;function Hr(){let e=A(),t=k.psem||`all`,n=t===`all`?[1,2,3]:[+t],r=t=>!!t&&t>=e.slice(0,4)+`-08-01`&&t<e.slice(5)+`-08-01`,i=t=>s(e,String(t).slice(0,10))||0,a=e=>t===`all`||i(e)===+t,o=M().filter(e=>e.active!==!1),c=n.map(t=>{let n=0,r=0,i=0,a=0;return o.forEach(o=>{let s=Ct(o,e,t);n+=s.required,r+=s.uploaded,i+=s.ready,a+=s.revision}),[S(t),n,r,n-r,a,i,Vr(i,n)]}),l=n.map(t=>{let n=0,r=0,i=0;return o.forEach(a=>Dn(a.id,e).forEach(o=>{n++;let s=Tn(a.id,o,e,t);s&&(r++,(D.mrev.get(s.id)||{}).approved&&i++)})),[S(t),n,r,i,Vr(r,n)]}),u=[...D.schedules.values()].filter(t=>t.year===e&&n.includes(+t.sem)),ee=[`f1`,`f2`,`other`].map(e=>{let t=u.filter(t=>t.type===e);return[C(e),t.length,t.filter(e=>Et(e)!==`new`).length,t.filter(e=>Et(e)===`done`).length]}),te=[...D.requests.values()].filter(e=>r(e.at)&&a(e.at)),ne=Object.keys(_e).map(e=>{let t=te.filter(t=>t.type===e);return[w(_e,e),t.length,t.filter(e=>Dt(e)===`completed`).length]}),d=[...D.partners.values()].filter(n=>n.year===e&&(t===`all`||+n.sem==+t)),f=Object.keys(at).map(e=>{let t=d.filter(t=>t.type===e);return[w(at,e),t.length,t.filter(e=>e.status===`approved`).length,t.filter(e=>e.status===`done`).length,t.filter(e=>e.status===`declined`).length]}).filter(e=>e[1]),p=n.map(t=>{let n=0,r=0,i=0,a=0;o.forEach(o=>{let s=jt(o.id,e,t);n+=s.total,r+=s.sent,i+=s.ok,s.total&&s.ok===s.total&&a++});let s=Mt(e,t),c=s?o.filter(e=>!s.targets||s.targets===`all`||s.targets.includes(e.id)):[],l=s?Er(s):[],u=[];return l.forEach(e=>e.answers.forEach(e=>u.push(e.v))),[S(t),[...D.acts.values()].filter(n=>n.year===e&&+n.sem===t).length,n,r,i,a,s?c.length:`—`,s?l.length:`—`,u.length?(u.reduce((e,t)=>e+t,0)/u.length).toFixed(2):`—`]}),h=[...D.loans.values()].filter(n=>n.year===e&&(t===`all`||+n.sem==+t)),re=h.filter(e=>[`out`,`returned`].includes(e.status)),ie=[1,2,3].map(e=>{let t=t=>t.reduce((t,n)=>t+n.items.filter(t=>+t.c===e).length,0);return[m(`الدولاب `,`Cabinet `)+e,t(h),t(re),t(h.filter(e=>e.status===`returned`)),t(h.filter(e=>e.docAt))]}),g={};re.forEach(e=>e.items.forEach(e=>{let t=e.name.trim()+` — `+Ir(e.c,e.s);g[t]=(g[t]||0)+1}));let _=Object.entries(g).sort((e,t)=>t[1]-e[1]).slice(0,10),v={},ae=(e,t)=>{e&&(v[e]=v[e]||{ex:0,me:0,sc:0,rq:0,pt:0,ln:0})[t]++};yt(e).filter(e=>n.includes(+e.sem)).forEach(e=>ae(e.teacher,`ex`)),[...D.memos.values()].filter(t=>t.year===e&&n.includes(+(t.sem||1))).forEach(e=>[...new Set(e.versions.map(e=>e.teacher))].forEach(e=>ae(e,`me`))),u.forEach(e=>ae(e.teacher,`sc`)),te.forEach(e=>ae(e.teacher,`rq`)),d.filter(e=>e.status===`done`).forEach(e=>ae(e.teacher,`pt`)),re.forEach(e=>ae(e.teacher,`ln`));let y=Object.entries(v).map(([e,t])=>[e,t.ex,t.me,t.sc,t.rq,t.pt,t.ln,t.ex+t.me+t.sc+t.rq+t.pt+t.ln]).sort((e,t)=>t[7]-e[7]),oe=o.map(t=>{let r=0,i=0,a=0,o=0;return n.forEach(n=>{let s=Ct(t,e,n);r+=s.required,i+=s.uploaded,Dn(t.id,e).forEach(r=>{a++,Tn(t.id,r,e,n)&&o++})}),[t.name,x(t.grade,t.section),`${i} / ${r}`,`${o} / ${a}`,d.filter(e=>e.studentId===t.id&&e.status===`done`).length,h.filter(e=>e.studentId===t.id&&e.docAt).length,te.filter(e=>e.studentId===t.id).length]}),se=(e,t)=>e.reduce((e,n)=>e+(+n[t]||0),0),ce=[[m(`طلاب التربية الخاصة`,`Special education students`),o.length],[m(`معلمون شاركوا على المنصة`,`Teachers who took part`),y.length],[m(`اختبارات نهاية فصل مرفوعة`,`Final exams uploaded`),se(c,2)+` / `+se(c,1)],[m(`اختبارات جاهزة للتسليم`,`Exams ready to hand in`),se(c,5)],[m(`مذكرات مرفوعة`,`Notes uploaded`),se(l,2)+` / `+se(l,1)],[m(`مذكرات معتمدة لأولياء الأمور`,`Notes approved for parents`),se(l,3)],[m(`اختبارات تكوينية مجدولة`,`Formative exams scheduled`),u.length],[m(`طلبات دعم فوري`,`Instant support requests`),te.length],[m(`شراكات منفذة`,`Partnerships carried out`),d.filter(e=>e.status===`done`).length],[m(`مشاركات أولياء أمور معتمدة`,`Approved parent submissions`),se(p,4)],[m(`استعارات أدوات (الموثقة بالصور)`,`Tool loans (documented with photos)`),`${re.length} (${h.filter(e=>e.docAt).length})`]],b=[{t:m(`اختبارات نهاية الفصل`,`End-of-semester exams`),h:[m(`الفصل`,`Semester`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`غير المستلم`,`Not received`),m(`قيد التعديل`,`Under revision`),m(`الجاهز`,`Ready`),m(`نسبة الإنجاز`,`Completion`)],r:c},{t:m(`مذكرات المراجعة`,`Review notes`),h:[m(`الفصل`,`Semester`),m(`المطلوب`,`Required`),m(`المرفوع`,`Uploaded`),m(`المعتمد`,`Approved`),m(`نسبة الرفع`,`Upload rate`)],r:l},{t:m(`الاختبارات التكوينية المجدولة`,`Scheduled formative exams`),h:[m(`النوع`,`Type`),m(`المجدول`,`Scheduled`),m(`تم الاستلام`,`Received`),m(`تم التنفيذ`,`Carried out`)],r:ee},{t:m(`طلبات الدعم الفوري`,`Instant support requests`),h:[m(`النوع`,`Type`),m(`الطلبات`,`Requests`),m(`المكتملة`,`Completed`)],r:ne},{t:m(`الشراكات (دمج الطلاب في الأنشطة المدرسية)`,`Partnerships (including students in school activities)`),h:[m(`النوع`,`Type`),m(`الطلبات`,`Requests`),m(`معتمدة`,`Approved`),m(`منفذة`,`Carried out`),m(`معتذر عنها`,`Declined`)],r:f},{t:m(`مكتبة أدوات التربية الخاصة: الأدوات المستعارة`,`Special education tool library: tools borrowed`),h:[m(`الدولاب`,`Cabinet`),m(`أدوات طُلبت`,`Tools requested`),m(`أدوات سُلّمت`,`Tools handed over`),m(`أدوات أُرجعت`,`Tools returned`),m(`أدوات موثق استخدامها`,`Tools with documented use`)],r:ie},{t:m(`أكثر الأدوات استعارة`,`Most borrowed tools`),h:[m(`الأداة ومكانها`,`Tool and place`),m(`مرات الاستعارة`,`Times borrowed`)],r:_},{t:m(`أولياء الأمور: الأنشطة والشهادات والاستبيان`,`Parents: activities, certificates and survey`),h:[m(`الفصل`,`Semester`),m(`الأنشطة`,`Activities`),m(`المشاركات المتوقعة`,`Expected submissions`),m(`المرسلة`,`Sent`),m(`المعتمدة`,`Approved`),m(`شهادات مستحقة`,`Certificates earned`),m(`مستهدفو الاستبيان`,`Survey targets`),m(`أكملوا الاستبيان`,`Completed survey`),m(`متوسط الرضا من 5`,`Average satisfaction / 5`)],r:p},{t:m(`مشاركة المعلمين`,`Teacher participation`),h:[m(`المعلم`,`Teacher`),m(`اختبارات`,`Exams`),m(`مذكرات`,`Notes`),m(`جدولات`,`Schedules`),m(`طلبات دعم`,`Support requests`),m(`شراكات منفذة`,`Partnerships done`),m(`استعارات أدوات`,`Tool loans`),m(`الإجمالي`,`Total`)],r:y},{t:m(`ملخص كل طالب`,`Per-student summary`),h:[m(`الطالب`,`Student`),m(`الصف والشعبة`,`Class`),m(`الاختبارات (المرفوع / المطلوب)`,`Exams (uploaded / required)`),m(`المذكرات (المرفوع / المطلوب)`,`Notes (uploaded / required)`),m(`شراكات منفذة`,`Partnerships done`),m(`أدوات استُخدمت معه`,`Tools used with them`),m(`طلبات دعم`,`Support requests`)],r:oe}];return{title:m(`تقرير منصة دعم — قسم التربية الخاصة`,`Daam Platform Report — Special Education Department`)+` — `+e+` — `+(t===`all`?m(`الفصول الثلاثة`,`All three semesters`):S(+t)),kpis:ce,secs:b}}R.s.platrep=()=>{let e=Hr(),t=k.psem||`all`;return`${W(`تقرير المنصة`,`Platform Report`,m(`شاهد شامل على ما أُنجز على منصة دعم: الاختبارات والمذكرات والاختبارات التكوينية والدعم الفوري والشراكات ومكتبة الأدوات وأولياء الأمور ومشاركة المعلمين وكل طالب. جاهز للطباعة وتنزيل PDF وExcel.`,`A complete record of what was done on the Daam platform: exams, notes, formative exams, instant support, partnerships, parents, teacher participation and every student. Ready to print and download as PDF or Excel.`))}
  <div class="row sp">${Bt()}<div class="row">${[[`all`,m(`الفصول الثلاثة`,`All semesters`)],[`1`,S(1)],[`2`,S(2)],[`3`,S(3)]].map(([e,n])=>`<button class="chk ${t===e?`on`:``}" data-act="setv" data-k="psem" data-val="${e}">${h(n)}</button>`).join(``)}</div></div>
  <div class="row">${l?``:U(`repPrint`,m(`طباعة`,`Print`),{ic:`print`})}${U(`platXlsx`,m(`تنزيل Excel`,`Download Excel`),{ic:`dl`})}${U(`repPdf`,m(`تنزيل PDF`,`Download PDF`),{cls:`p`,ic:`dl`})}</div>
  <div class="paper col" id="paper"><div><h2>${h(e.title)}</h2><p class="sm mut">${m(`مجمع زايد التعليمي – سهيلة | قسم التربية الخاصة`,`Zayed Education Complex – Suhaila | Special Education Department`)} — ${_(re())}</p></div>
  <div class="kv">${e.kpis.map(([e,t])=>`<div><b>${h(t)}</b><span class="sm mut">${h(e)}</span></div>`).join(``)}</div>
  ${e.secs.map((e,t)=>`<h3 style="margin:14px 0 6px">${t+1}. ${h(e.t)}</h3>${H(e.h,e.r.map(e=>e.map(e=>h(e))),m(`لا توجد بيانات بعد.`,`No data yet.`))}`).join(``)}</div>`},L.platXlsx=async()=>{let e=Hr();if(!window.XLSX)return K(`تصدير Excel غير متاح الآن.`,`Excel export is not available right now.`);let t=window.XLSX,n=t.utils.book_new(),r=(e,r,i)=>{let a=t.utils.aoa_to_sheet(r);a[`!cols`]=Array(i).fill({wch:22}),t.utils.book_append_sheet(n,a,e.slice(0,31))};p===`ar`&&(n.Workbook={Views:[{RTL:!0}]}),r(m(`الملخص`,`Summary`),[[e.title],[],...e.kpis],2),e.secs.forEach((e,t)=>r(`${t+1} ${e.t}`.replace(/[\\/?*:[\]]/g,` `),[[e.t],e.h,...e.r],e.h.length)),await Xe(`daam-platform-report.xlsx`,new Blob([t.write(n,{type:`array`,bookType:`xlsx`})]))};let Ur=()=>{let e=Fe();return e.find(e=>e.id===k.kid)||e[0]},Wr=()=>{let e=Fe();return e.length>1?`<label class="row sm"><span class="mut">${m(`الطالب`,`Student`)}</span><select data-v="kid" style="width:auto">${e.map(e=>Ft(e.id,e.name,Ur().id)).join(``)}</select></label>`:``},Gr=()=>`<div class="empty">${m(`لا يوجد طالب مرتبط بهذا الرمز حاليًا. تواصل مع معلم التربية الخاصة.`,`No student is linked to this code right now. Contact the special education teacher.`)}</div>`;R.p.home=()=>{let e=Ur();if(!e)return Gr();let t=Ae(),n=je(),r=jt(e.id,t,n),i=Pt(e.id,t,n),a=Ot(e.id,t,n).filter(t=>[`none`,`more`].includes(kt(t,e.id)));return`${W(`مرحبًا بك`,`Welcome`,O.name)}${Wr()}
  <div class="card col"><div class="row sp"><div><h2>${h(e.name)}</h2><p class="mut sm">${h(x(e.grade,e.section))} — ${h(S(n))} ${h(t)}</p></div></div>
  <div><div class="row sp sm"><span>${m(`إنجاز الأنشطة الفصلية`,`Semester activities completed`)}</span><span class="b">${r.ok} / ${r.total} — ${r.pct}%</span></div><div class="bar"><i style="width:${r.pct}%"></i></div></div>
  <div class="row sp sm"><span>${m(`الاستبيان الفصلي`,`Semester survey`)}</span>${i===`done`?`<span class="bd c-green">${m(`تم الاستكمال`,`Completed`)}</span>`:i===`open`?`<span class="bd c-amber">${m(`متاح — لم يُستكمل`,`Open — not completed`)}</span>`:`<span class="bd c-gray">${m(`غير متاح حاليًا`,`Not open yet`)}</span>`}</div></div>
  <div class="card col"><h2>${m(`المطلوب منك الآن`,`What needs your attention`)}</h2>${a.map(e=>`<div class="row sp"><span>${E(`heart`)} ${h(e.title)} <span class="xs mut">${m(`آخر موعد`,`due`)} ${g(e.due)}</span></span>${U(`pAct`,m(`إضافة صور النشاط`,`Add activity photos`),{cls:`s p`,d:{id:e.id}})}</div>`).join(``)}${i===`open`?`<div class="row sp"><span>${E(`form`)} ${m(`استبيان رضا ولي الأمر`,`Parent satisfaction survey`)}</span>${U(`go`,m(`الإجابة عن الاستبيان`,`Answer the survey`),{cls:`s p`,d:{view:`survey`}})}</div>`:``}${!a.length&&i!==`open`?`<p class="mut">${m(`لا توجد مهام مطلوبة الآن. شكرًا لتعاونكم.`,`Nothing is needed right now. Thank you for your cooperation.`)}</p>`:``}</div>
  <div class="card"><h2>${m(`الإشعارات`,`Notifications`)}</h2>${an(5)?`<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden">${an(5)}</div>`:`<p class="mut">${m(`لا توجد إشعارات جديدة.`,`No new notifications.`)}</p>`}</div>`};let Kr=()=>[,,].fill(null),qr=e=>(k.slots=k.slots||{})[e]||(k.slots[e]=Kr()),Jr=(e,t)=>{let n=kt(e,t.id),r=D.arev.get(e.id+`_`+t.id)||{},i=D.psub.get(e.id+`_`+t.id),a=n===`none`||k.resend&&k.resend[e.id]&&n!==`approved`,o=qr(e.id),s=o.filter(Boolean).length,c=a?o.map((t,n)=>t?`<figure class="slot on"><img alt="" src="${t.url}"><button data-act="slotDel" data-id="${e.id}" data-i="${n}" aria-label="${m(`حذف الصورة`,`Remove photo`)}">×</button><figcaption>${m(`صورة `,`Photo `)}${n+1}</figcaption></figure>`:`<label class="slot"><input type="file" accept="image/*" data-slot="${e.id}" data-i="${n}" hidden><b>+</b><span>${m(`اضغط للإضافة`,`Tap to add`)}</span><figcaption>${m(`صورة `,`Photo `)}${n+1}</figcaption></label>`).join(``):(i?i.photos:[]).map((e,t)=>`<figure class="slot on"><img alt="" data-lazy="${on(e)}" data-act="viewfile" data-k="${on(e)}" style="cursor:pointer"><figcaption>${m(`صورة `,`Photo `)}${t+1}</figcaption></figure>`).join(``);return`<div class="card col" style="gap:8px" id="act_${e.id}"><div class="row sp"><h3>${h(e.title)}</h3>${T(At,n)}</div><p class="sm">${h(e.desc)}</p><p class="xs mut">${h(S(e.sem))} — ${m(`آخر موعد للتنفيذ: `,`Due: `)}${g(e.due)}</p>${n===`more`&&r.note?`<p class="note">${h(r.note)}</p>`:``}
  <div class="row sp sm"><span>${m(`مطلوب صورتان لهذا النشاط`,`2 photos are required for this activity`)}</span><span class="b">${a?s:i?i.photos.length:0} / ${a||!i?2:Math.max(2,i.photos.length)}</span></div>
  <div class="slots">${c}</div>
  ${a?`<div class="row">${U(`slotSend`,k.sending===e.id?m(`جارٍ الإرسال…`,`Sending…`):m(`إرسال النشاط`,`Send activity`),{cls:`p`,ic:`up`,d:{id:e.id},dis:s<2||k.sending===e.id})}${n===`none`?``:U(`slotCancel`,m(`إلغاء`,`Cancel`),{d:{id:e.id}})}</div>${s<2?`<p class="xs mut">${m(`يُفعَّل الإرسال بعد إضافة الصورتين`,`Sending is enabled once both photos are added`)}</p>`:``}`:n===`approved`?``:`<div class="row">${U(`slotResend`,m(`تعديل الصور وإعادة الإرسال`,`Change photos and resend`),{cls:n===`more`?`p`:``,ic:`edit`,d:{id:e.id}})}</div>`}</div>`};R.p.acts=()=>{let e=Ur();if(!e)return Gr();let t=Ae(),n=j(),r=Ot(e.id,t,n);return`${W(`أنشطة أسرتي`,`My Family Activities`,e.name)}${Wr()}${Gt()}${r.length?`<div class="sgrid">${r.map(t=>Jr(t,e)).join(``)}</div>`:`<div class="empty">${m(`لا توجد أنشطة محددة في هذا الفصل بعد.`,`No activities set for this semester yet.`)}</div>`}`},L.pAct=e=>{let t=D.acts.get(e.id);$t(`acts`,t?{sem:t.sem}:null),setTimeout(()=>{let t=document.getElementById(`act_`+e.id);t&&t.scrollIntoView({block:`start`,behavior:`smooth`})},50)},L.slotDel=e=>{qr(e.id)[+e.i]=null,Q()},L.slotResend=e=>{k.resend=k.resend||{},k.resend[e.id]=!0,k.slots[e.id]=Kr(),Q()},L.slotCancel=e=>{k.resend&&(k.resend[e.id]=!1),k.slots&&(k.slots[e.id]=Kr()),Q()},L.slotSend=async e=>{let t=Ur(),n=qr(e.id);if(n.some(e=>!e))return P({code:`photos_required`});k.sending=e.id,Q();try{let r=[];for(let e of n)r.push(await Je(e.file,[`jpg`,`jpeg`,`png`,`webp`],`photo`));await F(`pActSend`,{actId:e.id,sid:t.id,fileIds:r}),k.slots[e.id]=Kr(),k.resend&&(k.resend[e.id]=!1),k.sending=null,Q(),q(()=>`${X(m(`شكرًا لكم`,`Thank you`))}<p>${m(`تم إرسال النشاط بنجاح. نشكر لكم مشاركتكم وتعاونكم مع قسم التربية الخاصة.`,`The activity was sent. Thank you for taking part and working with the Special Education Department.`)}</p><div class="row" style="justify-content:flex-end">${U(`close`,m(`إغلاق`,`Close`),{cls:`p`})}</div>`)}catch(e){k.sending=null,Q(),P(e)}},R.p.survey=()=>{let e=Ur();if(!e)return Gr();let t=Ae(),n=je(),r=Mt(t,n),i=Pt(e.id,t,n),a=`${W(`استبيان رضا ولي الأمر عن الخدمات المقدمة`,`Parent Satisfaction Survey`,e.name+` — `+S(n))}${Wr()}`;if(i===`done`)return`${a}<div class="card col" style="text-align:center"><span class="bd c-green" style="align-self:center">${m(`تم الاستكمال`,`Completed`)}</span><p>${m(`شكرًا وتقديرًا لمشاركتكم؛ رأيكم يساعدنا على تحسين الخدمات المقدمة لابنكم.`,`Thank you. Your view helps us improve the services your child receives.`)}</p></div>`;if(i!==`open`)return`${a}<div class="empty">${m(`استبيان هذا الفصل غير متاح حاليًا. سيصلك إشعار عند فتحه.`,`This semester’s survey is not open yet. You will be notified when it opens.`)}</div>`;let o=k.ans||{};return`${a}<div class="card col">${r.questions.map((e,t)=>`<div class="col" style="gap:6px"><span class="b">${t+1}. ${h(m(e.ar,e.en||e.ar))}</span><div class="likert">${ye.map((e,n)=>`<label class="${o[t]===5-n?`on`:``}"><input type="radio" name="q${t}" data-ans="${t}" value="${5-n}"${o[t]===5-n?` checked`:``}>${h(m(e[0],e[1]))}</label>`).join(``)}</div></div>`).join(``)}
  ${B(m(`ما مقترحاتك أو ملاحظاتك لتحسين الخدمات المقدمة لابنك؟ (اختياري)`,`What suggestions or comments do you have to improve your child’s services? (optional)`),Rt(`svc`))}<div class="row">${U(`pSurveySend`,m(`إرسال الاستبيان`,`Send survey`),{cls:`p`})}</div></div>`},L.pSurveySend=async()=>{let e=Ur(),t=Mt(Ae(),je()),n=k.ans||{};if(t.questions.some((e,t)=>!n[t]))return K(`أجب عن جميع الأسئلة قبل الإرسال.`,`Answer every question before sending.`);try{await F(`pSurveySend`,{sid:e.id,answers:t.questions.map((e,t)=>n[t]),comment:String(k.f.svc||``).trim()}),k.ans={},k.f={},G(`شكرًا لكم. تم إرسال الاستبيان.`,`Thank you. The survey was sent.`),Q()}catch(e){P(e)}},R.p.memos=()=>{let e=Ur();if(!e)return Gr();let t=[...D.memos.values()].filter(t=>t.studentId===e.id&&(D.mrev.get(t.id)||{}).approved).sort((e,t)=>(e.year<t.year?1:e.year>t.year?-1:(t.sem||1)-(e.sem||1))||y.indexOf(e.subject)-y.indexOf(t.subject));return`${W(`مذكرات المراجعة`,`Review Notes`,e.name)}${Wr()}${H([m(`المادة`,`Subject`),m(`الفصل الدراسي`,`Semester`),m(`العام`,`Year`),m(`الملف`,`File`),m(`التاريخ`,`Date`),``],t.map(e=>{let t=e.versions[e.versions.length-1];return[h(b(e.subject)),h(S(e.sem||1)),h(e.year),h(t.file.name),g(t.at),`<div class="row">${sn(t.file)}</div>`]}),m(`لا توجد مذكرات متاحة بعد.`,`No notes available yet.`))}`},R.p.cert=()=>{let e=Ur();if(!e)return Gr();let t=Ae();return`${W(`شهادة الشكر والتقدير`,`Certificate of Appreciation`,e.name)}${Wr()}<div class="sgrid">${[1,2,3].map(n=>{let r=jt(e.id,t,n),i=r.total&&r.ok===r.total;return`<div class="card col" style="gap:8px"><h3>${h(S(n))}</h3><div class="bar"><i style="width:${r.pct}%"></i></div><p class="sm mut">${r.total?m(`اعتُمد ${r.ok} من ${r.total} أنشطة`,`${r.ok} of ${r.total} activities approved`):m(`لا توجد أنشطة في هذا الفصل`,`No activities this semester`)}</p>${i?U(`cert`,m(`عرض الشهادة وتنزيلها`,`View and download certificate`),{cls:`p`,ic:`award`,d:{sid:e.id,sem:n}}):`<p class="xs mut">${m(`تصدر الشهادة بعد اعتماد جميع أنشطة الفصل.`,`The certificate is issued once all semester activities are approved.`)}</p>`}</div>`}).join(``)}</div>`};function Yr(e,t,n,r,i,a){let o=String(t).split(` `),s=``;for(let t of o){let o=s?s+` `+t:t;e.measureText(o).width>i&&s?(e.fillText(s,n,r),r+=a,s=t):s=o}return s&&e.fillText(s,n,r),r+a}function Xr(e,t,n){let r=e.width=1600,i=e.height=1130,a=e.getContext(`2d`),o=O.role===`p`?Ae():A(),s=p===`ar`;a.fillStyle=`#fff`,a.fillRect(0,0,r,i),a.strokeStyle=`#1f7f74`,a.lineWidth=14,a.strokeRect(30,30,r-60,i-60),a.strokeStyle=`#b98a2f`,a.lineWidth=3,a.strokeRect(54,54,r-108,i-108);let c=d(`#logoimg`);try{if(c&&c.complete){let e=760*c.naturalHeight/c.naturalWidth;a.drawImage(c,(r-760)/2,90,760,e)}}catch{}a.direction=s?`rtl`:`ltr`,a.textAlign=`center`,a.fillStyle=`#1f7f74`,a.font=`700 84px "Readex Pro","IBM Plex Sans Arabic",sans-serif`,a.fillText(s?`شهادة شكر وتقدير`:`Certificate of Appreciation`,r/2,330),a.fillStyle=`#17302e`,a.font=`400 34px "IBM Plex Sans Arabic",sans-serif`;let l=Yr(a,s?`يتقدم قسم التربية الخاصة في مجمع زايد التعليمي – سهيلة بخالص الشكر والتقدير إلى`:`The Special Education Department at Zayed Education Complex – Suhaila extends its sincere thanks and appreciation to`,r/2,420,1250,52);a.fillStyle=`#b98a2f`,a.font=`700 62px "Readex Pro","IBM Plex Sans Arabic",sans-serif`,a.fillText(t.parentName||(s?`ولي الأمر الكريم`:`the parent`),r/2,l+50),a.fillStyle=`#17302e`,a.font=`600 40px "IBM Plex Sans Arabic",sans-serif`,a.fillText((s?`ولي أمر الطالب: `:`Parent of: `)+t.name,r/2,l+130),a.font=`400 34px "IBM Plex Sans Arabic",sans-serif`,Yr(a,s?`تقديرًا لمشاركة الأسرة وتعاونها في تنفيذ الأنشطة الأسرية خلال ${S(n)} من العام الدراسي ${o}، مع تمنياتنا لكم ولابنكم بدوام التوفيق والنجاح.`:`in recognition of the family’s participation and cooperation in completing the family activities during the ${S(n)} of academic year ${o}, with our best wishes for continued success.`,r/2,l+215,1250,54),a.font=`600 32px "IBM Plex Sans Arabic",sans-serif`,a.fillStyle=`#1f7f74`,a.fillText(s?`مجمع زايد التعليمي – سهيلة`:`Zayed Education Complex – Suhaila`,r*(s?.74:.26),i-150),a.fillText(s?`قسم التربية الخاصة`:`Special Education Department`,r*(s?.26:.74),i-150),a.fillStyle=`#5a716e`,a.font=`400 26px "IBM Plex Sans Arabic",sans-serif`,a.fillText(g(re()),r/2,i-100)}L.cert=e=>{k.cert={sid:e.sid,sem:+e.sem},q(()=>`${X(m(`شهادة شكر وتقدير`,`Certificate of Appreciation`))}<canvas id="certcv" style="width:100%;height:auto;border:1px solid var(--line);border-radius:8px"></canvas><div class="row" style="justify-content:flex-end">${U(`certDl`,m(`تنزيل صورة`,`Download image`),{ic:`dl`,d:{t:`png`}})}${U(`certDl`,m(`تنزيل PDF للطباعة`,`Download PDF to print`),{cls:`p`,ic:`print`,d:{t:`pdf`}})}</div>`,!0);let t=()=>{let e=d(`#certcv`);e&&Xr(e,Ne(k.cert.sid),k.cert.sem)};t(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t)},L.certDl=e=>{let t=d(`#certcv`);if(t){if(e.t===`pdf`&&window.jspdf){let e=new window.jspdf.jsPDF({orientation:`l`,unit:`pt`,format:`a4`}),n=e.internal.pageSize.getWidth(),r=e.internal.pageSize.getHeight();e.addImage(t.toDataURL(`image/jpeg`,.95),`JPEG`,0,0,n,r),Xe(`certificate.pdf`,e.output(`blob`))}else t.toBlob(e=>Xe(`certificate.png`,e),`image/png`)}},document.addEventListener(`click`,e=>{tt();let t=e.target.closest(`[data-act]`);if(t){if(t.disabled)return;let n=L[t.dataset.act];if(n)try{let r=n(t.dataset,t,e);r&&r.catch&&r.catch(P)}catch(e){P(e)}}else k.drop&&!e.target.closest(`.drop`)&&(k.drop=!1,Q())}),document.addEventListener(`input`,e=>{let t=e.target,n=t.dataset;if(n.f&&(t.tagName===`TEXTAREA`||[`text`,`search`,`password`].includes(t.type))){if(k.f[n.f]=t.value,n.f===`tq`){let e=d(`#tqres`);e&&(e.innerHTML=fn())}n.re&&t.type===`search`&&(clearTimeout(k.tm),k.tm=setTimeout(()=>{Q();let e=d(`[data-f="`+n.f+`"]`);e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))},500))}else n.sq!=null&&k.sv?k.sv.questions[+n.sq][n.l]=t.value:n.pe&&(k.pe=k.pe||{},k.pe[n.pe]=t.value)}),document.addEventListener(`change`,async e=>{let t=e.target,n=t.dataset,r=!!t.closest(`#modal`),i=()=>r?Y():Q();if(n.f){if(t.type===`checkbox`?k.f[n.f]=t.checked:(t.tagName===`SELECT`||t.type===`date`)&&(k.f[n.f]=t.value),n.pick)return In(t.value),Q();n.re&&t.type!==`search`&&i()}else{if(n.v)return k[n.v]=t.value,k.edit=null,k.view===`reqs`&&k.f.rs&&In(k.f.rs),Q();if(n.file)return k.files[n.file]=t.files[0]||null,i();if(n.sub)return k.rsubs=k.rsubs||[],k.rsubs=t.checked?[...k.rsubs,n.sub]:k.rsubs.filter(e=>e!==n.sub),Q();if(n.rt)k.rteach=k.rteach||{},k.rteach[n.rt]=t.value;else{if(n.cp)return k.cp[n.cp]=n.cp===`sem`?+t.value:t.value,Rn(),Y();if(n.mq){let e=k.mq;e[n.mq]=t.checked?[...e[n.mq]||[],n.k]:(e[n.mq]||[]).filter(e=>e!==n.k);let r=document.getElementById(`mqc_`+n.mq);r&&(r.textContent=e[n.mq].length)}else if(n.cps){let e=k.cp.m;e[n.cps]=t.checked?[...e[n.cps]||[],n.k]:(e[n.cps]||[]).filter(e=>e!==n.k)}else{if(n.pref)return ke[n.pref]=t.checked,f.set(`prefs`,ke),Q();if(n.tg){if(n.tg===`all`)k.atg=t.checked?`all`:[];else{let e=k.atg===`all`?[]:k.atg||[];k.atg=t.checked?[...e,n.tg]:e.filter(e=>e!==n.tg)}return Q()}if(n.svtg){let e=k.sv.targets||`all`;if(n.svtg===`all`)k.sv.targets=t.checked?`all`:[];else{let r=e===`all`?[]:e;k.sv.targets=t.checked?[...r,n.svtg]:r.filter(e=>e!==n.svtg)}return Q()}if(n.cauto)return k.f.cauto=t.checked,Q();if(n.svo)return k.sv.open=t.checked,Q();if(n.pe)k.pe=k.pe||{},k.pe[n.pe]=t.value;else if(n.svd)k.sv.openDate=t.value;else{if(n.ans!=null)return k.ans=k.ans||{},k.ans[+n.ans]=+t.value,Q();if(n.shelf){let e=t.files[0];if(t.value=``,!e||!/^image\//.test(e.type))return;try{Yt(m(`جارٍ رفع الصورة…`,`Uploading the photo…`));let t=await $e(e),r=await Je(new File([t],n.shelf+`.jpg`,{type:`image/jpeg`}),[`jpg`,`jpeg`,`png`,`webp`],`shelf`);await F(`shelfSet`,{key:n.shelf,fileId:r}),G(`تم تغيير صورة الرف.`,`The shelf photo was replaced.`),Q()}catch(e){P(e)}}else if(n.pph!=null){let e=t.files[0];if(!e||!/^image\//.test(e.type))return;let r=await $e(e);k.pph[+n.pph]={file:r,url:`data:image/jpeg;base64,`+await qe(r)},Y(),en()}else{if(n.slot){let e=t.files[0];if(!e||!/^image\//.test(e.type))return;let r=await $e(e);return qr(n.slot)[+n.i]={file:r,url:`data:image/jpeg;base64,`+await qe(r)},Q()}if(n.photo){for(let e of[...t.files].slice(0,3-k.photos.length))/^image\//.test(e.type)&&k.photos.push({file:e,url:`data:`+e.type+`;base64,`+await qe(e)});return Y()}}}}}}}),document.addEventListener(`focusout`,()=>{Zt&&setTimeout(()=>{Zt&&Qt()},150)}),document.addEventListener(`keydown`,e=>{let t=e.target&&e.target.dataset&&e.target.dataset.f;if(e.key===`Enter`&&!O&&t===`tq`){let t=dn();t.length&&(e.preventDefault(),L.tpick({n:t[0].name}))}else if(e.target&&e.target.closest&&e.target.closest(`.rtabs`)&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)){let t=ln.map(e=>e[0]),n=t.indexOf(un()),r=e.key===`ArrowLeft`==(p===`ar`);e.preventDefault(),L.lrole({r:t[(n+(r?1:-1)+3)%3]})}else{if(e.key===`Enter`&&!O&&t){let e={pcode:`loginP`,tname2:`loginT`,tcode:`loginT`,sname:`loginS`,spw:`loginS`}[t];e&&L[e]()}e.key===`Escape`&&(Xt.length?J():k.drop&&(k.drop=!1,Q()))}}),(async function(){if(Q(),e.init){let t=await e.init();l=!0,Ee=t.canAdmin,u=t.pwSet!==!1,we=t.downloads,Te=t.tts,De=!t.db,Q()}e.onChange&&e.onChange(()=>{O?He():Ue()}),We(),O&&(await He(!0),O&&Q()),O||Ue()})()}var f={png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,webp:`image/webp`},p=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result).split(`,`)[1]),r.onerror=n,r.readAsDataURL(e)}),m=(e,t)=>e&&t&&e.at>t.at,h=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);async function re(e,t,n){let{get:r,all:i,getBlob:a,name:o}=e,s=()=>i(`students`).filter(e=>e.active!==!1);if(!window.html2canvas||!window.jspdf)throw Object.assign(Error(`pdf_unavailable`),{code:`pdf_unavailable`});let c=(e,t)=>n===`ar`?e:t,l=n===`ar`?`ar-AE-u-nu-latn`:`en-GB`,u=e=>{if(!e)return`—`;let t=new Date(e.length===10?e+`T00:00:00`:e);return isNaN(+t)?`—`:t.toLocaleDateString(l,{day:`numeric`,month:`short`,year:`numeric`})},ee=[`الأول`,`الثاني`,`الثالث`],te=[`الأول`,`الثاني`,`الثالث`,`الرابع`,`الخامس`,`السادس`,`السابع`,`الثامن`,`التاسع`,`العاشر`,`الحادي عشر`,`الثاني عشر`],ne=e=>c(`الفصل الدراسي `+ee[e-1],[`First`,`Second`,`Third`][e-1]+` Semester`),d=(e,t)=>c(`الصف `+(te[e-1]||e),`Grade `+e)+` / `+(+t?c(`شعبة `+t,`Section `+t):c(`الشعبة غير محددة`,`section not set`)),re={sent:c(`تم الإرسال — بانتظار المراجعة`,`Sent — awaiting review`),approved:c(`معتمد`,`Approved`),more:c(`مطلوب استكمال`,`Needs completing`)},ie=e=>{let t=r(`arev`,e.id);return m(t,e)?t.status===`approved`?`approved`:`more`:`sent`},g=e=>r(`students`,e),_=i(`acts`).filter(e=>e.year===t),v=i(`psub`),ae=1123,y=document.createElement(`div`);y.style.cssText=`position:fixed;left:-20000px;top:0;width:794px`,y.innerHTML=`<style>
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
  .ap .e{border:1.5px dashed #d8e3e1;border-radius:10px;padding:16px;text-align:center;color:#5a716e}</style>`,document.body.appendChild(y);let oe=[],se=e=>h(c(`منصة دعم — قسم التربية الخاصة — مجمع زايد التعليمي – سهيلة — صفحة `,`Daam Platform — Special Education Department — Zayed Education Complex – Suhaila — Page `)+e),ce=()=>{let e=document.createElement(`div`);return e.className=`ap`,e.innerHTML=`<div class="ap-b"></div><div class="ap-f">${se(oe.length+1)}</div>`,y.appendChild(e),oe.push(e),e.firstChild},b=null,le=async e=>{b||=ce();let t=document.createElement(`div`);t.innerHTML=e;let n=t.firstElementChild;b.appendChild(n),await Promise.all([...n.querySelectorAll(`img`)].map(e=>e.complete?null:e.decode().catch(()=>null))),b.scrollHeight>b.clientHeight&&b.children.length>1&&(b.removeChild(n),b=ce(),b.appendChild(n))},ue=async e=>{try{return`data:`+(f[e.ext]||`image/jpeg`)+`;base64,`+await p(await a(e))}catch{return``}};try{let e=(document.getElementById(`logoimg`)||{}).src||``;b=ce(),await le(`<div class="ap-cover"><img src="${e}" alt=""><h1>${h(c(`تقرير أنشطة أولياء الأمور`,`Parent Activities Report`))}</h1><div class="d">${h(c(`قسم التربية الخاصة`,`Special Education Department`))}</div><p>${h(c(`العام الدراسي `,`Academic year `)+t)}</p><p>${h(c(`إعداد: `,`Prepared by: `)+o)}</p><p class="m">${h(u(new Date().toISOString()))}</p></div>`);let n=[1,2,3].map(e=>{let t=_.filter(t=>+t.sem===e),n=v.filter(e=>t.some(t=>t.id===e.actId));return[t.length,new Set(n.map(e=>e.studentId)).size,n.length,n.filter(e=>ie(e)===`approved`).length]}),r=[0,1,2,3].map(e=>n.reduce((t,n)=>t+n[e],0));b=ce(),await le(`<div><h2>${h(c(`ملخص العام الدراسي`,`Year summary`))}</h2><table><thead><tr>${[c(`الفصل الدراسي`,`Semester`),c(`أنشطة محددة`,`Activities set`),c(`أولياء أمور مشاركون`,`Parents taking part`),c(`مشاركات مرسلة`,`Submissions sent`),c(`مشاركات معتمدة`,`Submissions approved`)].map(e=>`<th>${h(e)}</th>`).join(``)}</tr></thead><tbody>${n.map((e,t)=>`<tr><td>${h(ne(t+1))}</td>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}<tr class="t"><td>${h(c(`الإجمالي`,`Total`))}</td>${r.map(e=>`<td>${e}</td>`).join(``)}</tr></tbody></table></div>`);let i=s().length;for(let e of[1,2,3]){b=ce(),await le(`<h2>${h(ne(e))}</h2>`);let t=_.filter(t=>+t.sem===e).sort((e,t)=>e.at<t.at?-1:1);t.length||await le(`<p class="e">${h(c(`لا توجد أنشطة محددة في هذا الفصل`,`No activities were set this semester`))}</p>`);for(let e of t){let t=v.filter(t=>t.actId===e.id&&g(t.studentId)).sort((e,t)=>g(e.studentId).name.localeCompare(g(t.studentId).name,`ar`)),n=e.targets===`all`?i:(e.targets||[]).length;await le(`<div class="ap-a"><h3>${h(e.title)}${e.active===!1?` <span class="m">(${h(c(`موقوف`,`Stopped`))})</span>`:``}</h3>${e.desc?`<p>${h(e.desc)}</p>`:``}<p class="m">${h(c(`الفترة: `,`Period: `)+u(e.start)+` — `+u(e.due))}</p><div class="bg"><span>${h(c(`المستهدفون`,`Targeted`))}: ${n}</span><span>${h(c(`شاركوا`,`Took part`))}: ${t.length}</span><span class="ok">${h(c(`معتمدة`,`Approved`))}: ${t.filter(e=>ie(e)===`approved`).length}</span></div></div>`),t.length||await le(`<p class="m">${h(c(`لم تصل مشاركات في هذا النشاط.`,`No submissions for this activity.`))}</p>`);for(let e of t){let t=g(e.studentId),n=ie(e),r=await Promise.all((e.photos||[]).map(ue));await le(`<div class="ap-s"><div class="w"><b>${h(t.name)}</b><span>${h(d(t.grade,t.section))}</span><span class="st st-${n}">${h(re[n])}</span><span>${h(u(e.at))}</span></div><div class="ph">${r.map(e=>e?`<img src="${e}" alt="">`:`<div></div>`).join(``)}</div></div>`)}}}document.fonts&&document.fonts.ready&&await document.fonts.ready;let a=new window.jspdf.jsPDF({orientation:`p`,unit:`pt`,format:`a4`}),l=a.internal.pageSize.getWidth(),ee=a.internal.pageSize.getHeight();for(let e=0;e<oe.length;e++){let t=await window.html2canvas(oe[e],{scale:2,backgroundColor:`#ffffff`,width:794,height:ae});e&&a.addPage(),a.addImage(t.toDataURL(`image/jpeg`,.9),`JPEG`,0,0,l,ee)}return a.output(`blob`)}finally{y.remove()}}var ie=`https://fmghricxauhjtsgicutv.supabase.co/functions/v1/daam?forceFunctionRegion=ap-northeast-1`,g=`daam.staffToken`,_={get(){try{return localStorage.getItem(g)}catch{return null}},set(e){try{e?localStorage.setItem(g,e):localStorage.removeItem(g)}catch{}}},v=e=>Object.assign(Error(e),{code:e}),ae=new Set([`sync`,`publicInfo`,`login`,`logout`,`fileBegin`,`fileChunk`,`fileGet`]),y=null;async function oe(e,t){if(e===`sync`&&y&&Date.now()-y.at<3e3){let e=y.snap;return y=null,e}let n=_.get(),r=!!n&&!ae.has(e),i;try{i=await fetch(ie,{method:`POST`,headers:{"content-type":`application/json`,...n?{"x-daam-staff":n}:{}},body:JSON.stringify({op:e,data:t??{},...r?{withSync:!0}:{}})})}catch{throw v(`network`)}let a;try{a=await i.json()}catch{throw v(`server`)}if(!a||!a.ok)throw v(a&&a.code||`server`);return y=a.snap?{snap:a.snap,at:Date.now()}:null,e===`login`&&_.set(a.result.token),e===`logout`&&_.set(null),a.result}oe.pollMs=2e4,oe.pdfInPage=re,d(oe);