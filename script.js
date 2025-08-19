const paragraphs = [ 
  // مصفوفة فيها مجموعة فقرات جاهزة للعرض 
  'JavaScript is a high-level, interpreted programming language that is primarily used for building interactive and dynamic web pages. It runs on the client side, meaning it is executed on the user\'s web browser.',
  'One of the key features of JavaScript is its ability to manipulate and modify the content of web pages in real-time. This enables developers to create engaging user experiences by dynamically updating the page without requiring a full refresh.',
  'JavaScript is often used alongside HTML and CSS to create modern, interactive websites. HTML provides the structure, CSS handles the styling, and JavaScript handles the behavior and functionality.',
  'Dino Code Academy is an online learning platform that offers courses in various programming languages, including JavaScript and Android app development. It provides a comprehensive curriculum and interactive coding exercises to help learners build practical skills.',
  'JavaScript is known for its flexibility and extensive libraries and frameworks. It has a vast ecosystem of tools and resources that make it easier for developers to create complex applications efficiently.',
  'Android Studio is the official integrated development environment (IDE) for Android app development. It provides a rich set of tools and features, including a code editor, visual layout editor, and emulator, to streamline the development process.',
  'Dino Code Academy offers hands-on projects and coding challenges to reinforce learning and practical application of JavaScript and Android development concepts. These projects help learners build real-world experience and showcase their skills.',
  'JavaScript frameworks like AngularJS and Vue.js are popular choices for building robust web applications. They provide a structured approach to development, with features like data binding, component-based architecture, and powerful routing capabilities.',
  'Android offers a wide range of features and APIs that allow developers to access device hardware and sensors, integrate with other apps, and create immersive user experiences. It supports multi-threading, push notifications, and advanced graphics rendering.',
  'Dino Code Academy curriculum covers a comprehensive range of topics in JavaScript, Android app development, and other programming languages. It caters to beginners as well as intermediate and advanced learners, providing a learning path suitable for different skill levels.'
];

const item = document.getElementById("items");     // بمسك العنصر اللي المفروض يدخل منه المستخدم الرقم (عدد الفقرات)
const dataContainer = document.getElementById("data"); // بمسك العنصر اللي هيعرض فيه الفقرات (container الـ HTML)

// دالة shuffle عشان تخلط مصفوفة العناصر بترتيب عشوائي (Fisher-Yates shuffle)
function shuffle(array){

  let currentIndex = array.length; // بنبدأ من طول المصفوفة، وهنقلل الواحد واحد
  let randomIndex;                 // متغير مؤقت هيحط فيه الفهرس العشوائي

  while(currentIndex!=0){         // لحد ما نوصل لبداية المصفوفة
    randomIndex = Math.floor(Math.random() * currentIndex); // اختار فهرس عشوائي من [0 .. currentIndex-1]
    currentIndex--;               // نقص 1 من currentIndex (بنجهز العنصر اللي هنتبادل معاه)

    // swap: بدل بين العنصر في currentIndex والعنصر في randomIndex
    [array[currentIndex],array[randomIndex]] = [
      array[randomIndex], array[currentIndex]
    ];
  }
  
  return array; // رجّع المصفوفة نفسها بعد الخلط (ملاحظة: الدالة بتعدّل المصفوفة الأصلية)
}

function generate() {

  if (item.value == 0) {                        // لو القيمة المدخلة بالظبط "0" (== بيحول النوع تلقائياً)
    alert("The value cannot be zero");          // ننبّه المستخدم إن الصفر مش مسموح
  } else if (item.value > paragraphs.length){   // لو المستخدم طلب عدد أكبر من عدد الفقرات الموجودة
    const randomIndex = Math.floor(Math.random() * paragraphs.length); // اختار فقرة عشوائية
    dataContainer.innerHTML = `${paragraphs[randomIndex]}`; // اعرض الفقرة العشوائية في الحاوية
  } else {
    // الحالة الطبيعية: المستخدم طلب عدد سليم (1..paragraphs.length)

    const shuffleParagraphs = paragraphs; // هنا بنحط مرجع للمصفوفة الأصلية (مش نسخة)، خلي بالك ده مش نسخ
    shuffle(paragraphs);                  // بنخلط المصفوفة (هتغيّر المصفوفة الأصلية لأن احنا مرجعناها مباشرة)

    const selectedParagraphs = shuffleParagraphs.slice(0,item.value); 
    // بنقص من المصفوفة المخلطة أول N عناصر حسب قيمة المستخدم
    // ملاحظة: item.value هو نص (string)، لكن slice يشتغل لأن JS هيحول النوع تلقائياً
    // الأفضل تحويل للقيمة لرقم ب parseInt(item.value,10)

    const paragraphsHTML = selectedParagraphs.map(paragraphs => `<p>${paragraphs}</p>`).join("");
    // بنحوّل كل فقرة لعنصر <p> وبنربطهم في سترينج واحد
    // ملاحظة: داخل ال-map المتغير اتسَمّى "paragraphs" برضه — يفضل تسميته "paragraph" بدلًا من اسم المصفوفة

    dataContainer.innerHTML = paragraphsHTML; // نعرض الـ HTML الناتج في الحاوية
  }
}
