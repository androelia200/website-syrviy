// الوصول للعناصر
const alerts = document.getElementById("alerts");
const mainAlertCard = document.getElementById("mainAlert");
const rescueIcon = document.getElementById("rescueIcon");

// دالة إظهار الرسائل في اللوحة
function showAlert(message) {
    if (alerts) {
        alerts.innerText = message;
        alerts.style.display = "block";
        // إخفاء التنبيه بعد 4 ثوانٍ
        setTimeout(() => { alerts.style.display = "none"; }, 4000);
    } else {
        // في حال عدم وجود عنصر alerts، نستخدم التنبيه العادي
        alert(message);
    }
}

// دالة الإنذار الصوتي (Siren)
// 1. تعريف الصوت في بداية الملف ليكون جاهزاً (Global Variable)


function triggerAlarm() {
    // إظهار نص التنبيه في اللوحة
    showAlert("⚠️ تحذير: تم تفعيل إنذار الطوارئ!");

    // 2. تشغيل الصوت مباشرة عند الضغط
    alarmSound.currentTime = 0; // يبدأ من البداية في كل مرة تضغطي فيها
    alarmSound.loop = true;    // يكرر الصوت
    
    // محاولة التشغيل
    alarmSound.play().catch(error => {
        console.log("حدث خطأ بسيط في التشغيل، جربي الضغط مرة أخرى.");
    });

    // إيقاف الصوت تلقائياً بعد 6 ثوانٍ
    setTimeout(() => {
        alarmSound.pause();
    }, 6000);
}

// دالة إطلاق العوامة
function dropBuoy() {
    showAlert("🛟 تم إرسال عوامة إنقاذ!");
    console.log("Buoy Launched");
}

// دالة توجيه المنقذ للموقع
function sendRescue() {
    showAlert("📍 تم التوجيه للموقع.. المنقذ في الطريق!");
    
    // تحريك أيقونة المنقذ على الخريطة (إذا كانت موجودة)
    if (rescueIcon) {
        rescueIcon.style.left = "60%"; // مثال لمكان الخطر في ممر B
        rescueIcon.style.top = "50%";
        rescueIcon.style.transition = "all 2s ease"; // حركة ناعمة
    }
}

// دالة إرسال الدرون (إضافية)
function sendDrone() {
    showAlert("🚀 جاري إطلاق الطائرة بدون طيار (الدرون)...");
}
// استدعاء الملف من جهازك مباشرة
const alarmSound = new Audio('5.mp3'); 

function triggerAlarm() {
    // إظهار رسالة التنبيه في اللوحة
    showAlert("⚠️ تحذير: تم تفعيل إنذار الطوارئ!");

    // تشغيل الصوت
    alarmSound.currentTime = 0; 
    alarmSound.loop = true; 
    alarmSound.play().catch(error => {
        console.log("يجب الضغط على الصفحة أولاً لتفعيل الصوت");
    });

    // إضافة تأثير بصري (وميض) من الـ CSS عند تشغيل الصوت
    document.body.classList.add('alarm-active');

    // إيقاف الإنذار والوميض بعد 6 ثوانٍ
    setTimeout(() => {
        alarmSound.pause();
        document.body.classList.remove('alarm-active');
    }, 6000);
}