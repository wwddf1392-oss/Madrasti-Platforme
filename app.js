const pages = {
  home:["الرئيسية",""],
  chat:["الدردشة","تواصل مع زملائك ومدرسيك داخل بيئة تعليمية آمنة."],
  exams:["الاختبارات","ستظهر هنا الاختبارات المتاحة ونتائج محاولاتك بعد ربط النظام."],
  notes:["الملازم","مكتبتك الدراسية: تصفح الملازم حسب المرحلة والمادة."],
  grades:["الدرجات","ستظهر درجاتك ومعدلاتك وسجل تقدمك الدراسي هنا."],
  homework:["الواجبات","تابع واجباتك ومواعيد التسليم وحالة الإنجاز."],
  notifications:["التنبيهات","لا توجد تنبيهات جديدة حالياً."],
  absence:["الغيابات","سيظهر سجل الحضور والغياب بعد ربط بيانات المدرسة."],
  behavior:["السلوك","تابع نقاط السلوك والملاحظات والتقدير."],
  settings:["الإعدادات","إعدادات الحساب والمظهر والخصوصية."],
  profile:["الملف الشخصي","بيانات حسابك المسجلة في منصة مدرستي."]
};
const overlay=document.getElementById("pageOverlay");
const title=document.getElementById("pageTitle");
const content=document.getElementById("pageContent");
const toast=document.getElementById("toast");
let toastTimer;
function showToast(message){
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove("show"),2300);
}
function openPage(key){
  if(key==="home"){closePage();return;}
  const data=pages[key]||["القسم",""];
  title.textContent=data[0];
  const icons={chat:"☏",exams:"☑",notes:"▤",grades:"▥",homework:"▦",notifications:"♧",absence:"♟",behavior:"★",settings:"⚙",profile:"👤"};
  let extra="";
  if(key==="settings"){
    extra='<div class="action-row"><button class="action-btn secondary" id="themeBtn">تبديل المظهر</button><button class="action-btn" id="aboutBtn">حول التطبيق</button></div>';
  }else if(key==="profile"){
    extra='<div class="profile-details"><div><small>البريد الإلكتروني</small><b id="profileEmail">—</b></div><div><small>معرّف الحساب</small><b id="profileUid">—</b></div></div>';
  }
  content.innerHTML=`<div class="empty-state"><div class="empty-icon">${icons[key]||"✦"}</div><h3>${data[0]}</h3><p>${data[1]}</p></div>${extra}<p class="data-note" style="color:#71877d">سيتم تفعيل وظائف هذا القسم وربط بياناته في المراحل القادمة.</p>`;
  if(key==="profile" && window.MadrastiStudent){
    document.getElementById("profileEmail").textContent=window.MadrastiStudent.email||"غير متوفر";
    document.getElementById("profileUid").textContent=window.MadrastiStudent.uid||"";
  }
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden","false");
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===key));
  const themeBtn=document.getElementById("themeBtn");
  if(themeBtn)themeBtn.onclick=()=>showToast("سيتم تفعيل الوضع الليلي لاحقاً.");
  const aboutBtn=document.getElementById("aboutBtn");
  if(aboutBtn)aboutBtn.onclick=()=>showToast("مدرستي — منصتك التعليمية.");
}
function closePage(){
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden","true");
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page==="home"));
}
document.querySelectorAll("[data-page]").forEach(el=>el.addEventListener("click",()=>openPage(el.dataset.page)));
document.querySelectorAll("[data-open]").forEach(el=>el.addEventListener("click",()=>openPage(el.dataset.open)));
document.getElementById("closePage").addEventListener("click",closePage);
overlay.addEventListener("click",e=>{if(e.target===overlay)closePage();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePage();});

/* يستدعيها Android بعد تحميل الصفحة لتمرير المستخدم الذي سجّل الدخول في Firebase */
window.Madrasti={
  setStudent:function(user){
    user=user||{};
    window.MadrastiStudent=user;
    const name=(user.displayName||"").trim() || (user.email?user.email.split("@")[0]:"الطالب العزيز");
    document.getElementById("studentName").textContent=name;
    document.getElementById("studentClass").textContent=user.schoolClass||"أهلاً بك في منصة مدرستي";
    const avatar=document.querySelector(".avatar");
    avatar.textContent=name.charAt(0)||"ط";
  }
};
