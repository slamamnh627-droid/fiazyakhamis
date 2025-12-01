// ===============================================
// 1. البيانات الشاملة والمقسمة حسب أجزاء الفصول (8 أجزاء)
// ===============================================

const playlistURL = "https://youtube.com/playlist?list=PLjxcZu-28F583q1u10mGS7pI2CCeEyxP8";

const lectureLinks = [
    { topic: "المنهج الكامل", title: "قائمة التشغيل الكاملة لفيزياء الخامس العلمي", url: playlistURL },
    { topic: "الفصل الأول: المتجهات", title: "شرح المتجهات والإحداثيات القطبية والكارتيزية", url: playlistURL },
    { topic: "الفصل الثاني: الحركة", title: "شرح الحركة الخطية والدائرية", url: playlistURL },
    { topic: "الفصل الثالث: قوانين نيوتن", title: "شرح القوة والحركة وقوانين نيوتن", url: playlistURL },
    { topic: "الفصل الرابع: الشغل والطاقة", title: "شرح الشغل والطاقة وحفظ الطاقة", url: playlistURL }
];

const sectionsData = {
    // الفصل الأول: المتجهات
    "Ch1-1": {
        name: "1-1: الإحداثيات والتحليل",
        assignments: [
            { id: 101, question: "حوّل النقطة الكارتيزية (4, 3) إلى الصورة القطبية.", answer: "الإحداثيات القطبية: r = جذر(4² + 3²) = 5 وحدات. و الزاوية θ ≈ 37°. الإحداثيات هي (5, 37°)." },
            { id: 102, question: "جد المركبتين الأفقية والعمودية لمتجه قوة مقداره 100 نيوتن يميل بزاوية 30° عن الأفق.", answer: "المركبة الأفقية (x): Fx = 100 × جتا(30°) ≈ 86.6 نيوتن.<br>المركبة العمودية (y): Fy = 100 × جا(30°) = 50 نيوتن." }
        ],
        quiz: [
            { id: 101, question: "المحور الشاقولي في الإحداثيات الكارتيزية هو:", options: ["r", "x", "y", "θ"], correct: "y" }, 
            { id: 102, question: "الكمية القياسية تُحدد بواسطة:", options: ["الاتجاه فقط", "المقدار فقط", "المقدار والاتجاه"], correct: "المقدار فقط" }
        ],
        textbook: `
        **ملخص الجزء 1 من الفصل 1: الإحداثيات والتحليل**
        <p>الملزمة تبدأ بشرح أنظمة الإحداثيات وهي: **1. الكارتيزية (س، ص)** و **2. القطبية (نق، زاوية)**.</p>
        <p><strong>قوانين التحويل:</strong></p>
        <ul>
            <li>من قطبية إلى كارتيزية: س = نق × جتا(الزاوية) و ص = نق × جا(الزاوية)</li>
            <li>من كارتيزية إلى قطبية: نق = جذر(س² + ص²) و ظا(الزاوية) = ص / س</li>
        </ul>
        <p><strong>تحليل المتجه:</strong> هو تحليل المتجه إلى مركبتين متعامدتين (أفقية وعمودية).</p>
        `
    },
    "Ch1-2": {
        name: "1-2: جمع وضرب المتجهات",
        assignments: [
            { id: 103, question: "متجه A مقداره 6 ومتجه B مقداره 8. إذا كانا متعامدين، فما محصلتهما؟", answer: "المحصلة R = جذر(A² + B²) = جذر(6² + 8²) = 10 وحدات." },
            { id: 104, question: "متجه A (5 وحدات) ومتجه B (3 وحدات) وبينهما زاوية 60°. ما قيمة حاصل ضربهما النقطي؟", answer: "الضرب النقطي A · B = A × B × جتا(الزاوية) = 5 × 3 × جتا(60°) = 7.5." }
        ],
        quiz: [
            { id: 103, question: "يكون حاصل الضرب الاتجاهي لمتجهين صفراً إذا كانت الزاوية بينهما:", options: ["90°", "60°", "180°", "45°"], correct: "180°" },
            { id: 104, question: "يستخدم لجمع المتجهات التي لا تقع على خط واحد:", options: ["طريقة المثلث", "طريقة المتوازي", "طريقة تحليل المتجهات", "كل ما سبق"], correct: "طريقة تحليل المتجهات" }
        ],
        textbook: `
        **ملخص الجزء 2 من الفصل 1: الجمع والضرب**
        <p><strong>جمع المتجهات:</strong> يتم تحليل المتجهات ثم جمع المركبات (X مع X و Y مع Y) ثم إيجاد المحصلة R = جذر(Rx² + Ry²).</p>
        <p><strong>الضرب النقطي (القياسي):</strong> A · B = A × B × جتا(الزاوية). الناتج كمية قياسية (مثل الشغل).</p>
        <p><strong>الضرب الاتجاهي (المتجهي):</strong> A × B = A × B × جا(الزاوية). الناتج كمية متجهة (مثل العزم).</p>
        `
    },
    // الفصل الثاني: الحركة
    "Ch2-1": {
        name: "2-1: الحركة الخطية والإزاحة",
        assignments: [
            { id: 201, question: "جسم انطلق من السكون بتعجيل ثابت 2 م/ث². ما سرعته بعد 4 ثواني؟", answer: "نستخدم: السرعة النهائية = السرعة الابتدائية + التعجيل × الزمن. السرعة النهائية = 0 + 2 × 4 = 8 م/ث." }
        ],
        quiz: [
            { id: 201, question: "وحدة قياس التعجيل في النظام الدولي هي:", options: ["متر", "متر/ثانية", "متر/ثانية²", "كغم"], correct: "متر/ثانية²" }
        ],
         textbook: `
        **ملخص الجزء 1 من الفصل 2: الحركة الخطية**
        <p><strong>الإزاحة (Δس):</strong> هي كمية متجهة تمثل التغير في موقع الجسم، تقاس بالمتر (م).</p>
        <p><strong>السرعة (ع):</strong> ع = التغير في الإزاحة / التغير في الزمن.</p>
        <p><strong>التعجيل (ت):</strong> ت = التغير في السرعة / التغير في الزمن.</p>
        <p><strong>معادلات الحركة بتعجيل ثابت:</strong><br>1. ع_نهائية = ع_ابتدائية + ت × ز<br>2. Δس = ع_ابتدائية × ز + 1/2 × ت × ز²</p>
        `
    },
    "Ch2-2": {
        name: "2-2: الحركة الدائرية والمقذوفات",
        assignments: [
            { id: 202, question: "ما هو قانون السرعة الزاوية؟", answer: "السرعة الزاوية (ω) هي: التغير في الإزاحة الزاوية / التغير في الزمن، وتقاس بوحدة راديان/ثانية." }
        ],
        quiz: [
            { id: 202, question: "في الحركة الدائرية المنتظمة، يكون التعجيل:", options: ["صفراً", "باتجاه المركز", "باتجاه المماس", "متغيراً"], correct: "باتجاه المركز" }
        ],
         textbook: `
        **ملخص الجزء 2 من الفصل 2: الحركة الدائرية**
        <p><strong>السرعة الزاوية (ω):</strong> المعدل الزمني للتغير في الإزاحة الزاوية.</p>
        <p><strong>القوة المركزية (ق_م):</strong> هي القوة المسؤولة عن إبقاء الجسم في مسار دائري. قانونها: ق_م = (الكتلة × السرعة²) / نصف القطر</p>
        <p><strong>التعجيل المركزي (ت_م):</strong> يكون دائماً باتجاه مركز الدوران. ت_م = السرعة² / نصف القطر</p>
        `
    },
     // الفصل الثالث: قوانين نيوتن
    "Ch3-1": {
        name: "3-1: قوانين نيوتن والقوة",
        assignments: [
            { id: 301, question: "ما القوة اللازمة لتحريك جسم كتلته 10 كغم بتعجيل 5 م/ث²؟", answer: "من قانون نيوتن الثاني: القوة = الكتلة × التعجيل = 10 × 5 = 50 نيوتن." }
        ],
        quiz: [
            { id: 301, question: "القانون الذي يصف القصور الذاتي هو:", options: ["نيوتن الأول", "نيوتن الثاني", "نيوتن الثالث", "قانون الجذب العام"], correct: "نيوتن الأول" }
        ],
        textbook: `
        **ملخص الجزء 1 من الفصل 3: قوانين نيوتن**
        <p><strong>القانون الأول (القصور الذاتي):</strong> يبقى الجسم على حالته الحركية ما لم تؤثر فيه قوة خارجية.</p>
        <p><strong>القانون الثاني:</strong> القوة المحصلة = الكتلة × التعجيل (ق = ك × ت)</p>
        <p><strong>القانون الثالث:</strong> لكل فعل رد فعل مساوٍ له في المقدار ومعاكس له في الاتجاه.</p>
        `
    },
    "Ch3-2": {
        name: "3-2: القوى والاحتكاك",
        assignments: [
            { id: 302, question: "جسم وزنه 40 نيوتن على سطح أفقي. إذا كان معامل الاحتكاك السكوني 0.25، فما هي قوة الاحتكاك السكوني القصوى؟", answer: "قوة الاحتكاك السكوني = معامل الاحتكاك السكوني × القوة العمودية. القوة العمودية = 40 نيوتن. قوة الاحتكاك = 0.25 × 40 = 10 نيوتن." }
        ],
        quiz: [
            { id: 302, question: "القوة التي تعيق الحركة عند التماس بين سطحين هي:", options: ["قوة الجاذبية", "القوة العمودية", "قوة الاحتكاك", "قوة الشد"], correct: "قوة الاحتكاك" }
        ],
        textbook: `
        **ملخص الجزء 2 من الفصل 3: الاحتكاك**
        <p><strong>قوة الاحتكاك:</strong> قوة تظهر بين سطوح الأجسام المتلامسة وتعيق الحركة.</p>
        <p><strong>قانون الاحتكاك:</strong> قوة الاحتكاك ≤ معامل الاحتكاك × القوة العمودية.</p>
        <p>معامل الاحتكاك السكوني (μس) يكون أكبر من معامل الاحتكاك الانزلاقي (μك).</p>
        `
    },
    // الفصل الرابع: الشغل والطاقة
    "Ch4-1": {
        name: "4-1: الشغل والطاقة الحركية",
        assignments: [
            { id: 401, question: "احسب الشغل المنجز بواسطة قوة مقدارها 20 نيوتن سحبت جسماً مسافة 5 أمتار بزاوية 60° مع اتجاه الإزاحة.", answer: "الشغل = القوة × الإزاحة × جتا(الزاوية) = 20 × 5 × 0.5 = 50 جول." }
        ],
        quiz: [
            { id: 401, question: "متى يكون الشغل المنجز صفراً؟", options: ["القوة موازية للإزاحة", "القوة عمودية على الإزاحة", "السرعة صفر"], correct: "القوة عمودية على الإزاحة" }
        ],
        textbook: `
        **ملخص الجزء 1 من الفصل 4: الشغل والطاقة الحركية**
        <p><strong>الشغل (W):</strong> W = ق × ف × جتا(الزاوية). وحدة قياسه هي **الجول** (J).</p>
        <p><strong>الطاقة الحركية (ط_ح):</strong> ط_ح = 1/2 × الكتلة × السرعة²</p>
        <p><strong>نظرية الشغل والطاقة:</strong> الشغل الكلي المنجز على جسم يساوي التغير في طاقته الحركية.</p>
        `
    },
    "Ch4-2": {
        name: "4-2: القدرة وحفظ الطاقة",
        assignments: [
            { id: 402, question: "ما القدرة اللازمة لإنجاز شغل مقداره 100 جول خلال زمن قدره 5 ثواني؟", answer: "القدرة = الشغل / الزمن = 100 / 5 = 20 واط." }
        ],
        quiz: [
            { id: 402, question: "وفقاً لقانون حفظ الطاقة، الطاقة الكلية لنظام معزول:", options: ["تتغير", "تزداد", "تبقى ثابتة", "تتناقص"], correct: "تبقى ثابتة" }
        ],
        textbook: `
        **ملخص الجزء 2 من الفصل 4: القدرة وحفظ الطاقة**
        <p><strong>القدرة (P):</strong> هي المعدل الزمني لإنجاز الشغل، P = الشغل / الزمن. وحدتها هي **الواط** (W).</p>
        <p><strong>الطاقة الكامنة (ط_ك):</strong> الطاقة المخزونة بسبب الموضع. ط_ك = الكتلة × التعجيل الأرضي × الارتفاع.</p>
        <p><strong>قانون حفظ الطاقة:</strong> الطاقة الكلية (الطاقة الحركية + الكامنة) لنظام معزول تبقى ثابتة.</p>
        `
    }
};

// ===============================================
// 2. منطق مساعد الذكاء الاصطناعي (أكثر ذكاءً وشمولية)
// ===============================================

const aiKnowledgeBase = [
    { keywords: ["قانون الشغل", "شغل", "ماهو الشغل"], response: "قانون الشغل (W) هو: W = ق × ف × جتا(الزاوية). حيث ق هي القوة، ف هي الإزاحة، ويُقاس الشغل بوحدة **الجول** (J)." },
    { keywords: ["تعريف المتجه", "كمية متجهة"], response: "المتجه هو كمية فيزيائية تحدد بالكامل من خلال **مقدارها واتجاهها**. مثال: **القوة، السرعة، التعجيل**." },
    { keywords: ["تعريف السرعة", "قانون السرعة"], response: "السرعة المتجهة هي المعدل الزمني لتغير **الإزاحة**، وهي كمية متجهة. وحدتها متر/ثانية (م/ث)." },
    { keywords: ["تعريف التعجيل", "قانون التعجيل"], response: "التعجيل هو المعدل الزمني لتغير السرعة. قانون التعجيل الثابت: ت = (ع_نهائية - ع_ابتدائية) / الزمن. يقاس بوحدة **متر/ثانية مربع** (م/ث²)." },
    { keywords: ["قانون نيوتن الثاني", "نيوتن الثاني", "القوة والكتلة"], response: "قانون نيوتن الثاني: **القوة المحصلة المؤثرة على جسم تساوي حاصل ضرب كتلة الجسم في تعجيله (ق = ك × ت)**." },
    { keywords: ["قانون نيوتن الثالث", "نيوتن الثالث"], response: "قانون نيوتن الثالث: **لكل فعل رد فعل مساوٍ له في المقدار ومعاكس له في الاتجاه** (قوتا الفعل ورد الفعل تؤثران على جسمين مختلفين)." },
    { keywords: ["الطاقة الحركية", "قانون الطاقة الحركية"], response: "الطاقة الحركية (ط_ح) هي الطاقة التي يمتلكها الجسم نتيجة لحركته. قانونها هو: ط_ح = 1/2 × ك × ع² حيث ك الكتلة و ع السرعة." },
    { keywords: ["قانون حفظ الطاقة", "حفظ الطاقة"], response: "ينص قانون حفظ الطاقة على أن **الطاقة الكلية لنظام معزول تبقى ثابتة**." },
    { keywords: ["الزخم", "قانون الزخم", "كمية الحركة"], response: "الزخم الخطي (خ) هو حاصل ضرب كتلة الجسم في سرعته (خ = ك × ع). وهو كمية متجهة ووحدته كغم · م/ث." },
    { keywords: ["القدرة", "ماهي القدرة", "قانون القدرة"], response: "القدرة (P) هي المعدل الزمني لإنجاز الشغل، P = الشغل / الزمن. وحدتها هي **الواط** (W)." },
    { keywords: ["احتكاك", "قوة الاحتكاك"], response: "قوة الاحتكاك هي قوة تظهر بين سطحين متلامسين تعيق الحركة. قانونها يعتمد على القوة العمودية ومعامل الاحتكاك (μ): قوة الاحتكاك = μ × القوة العمودية." },
    { keywords: ["قانون الجاذبية", "جاذبية"], response: "قانون الجذب العام لنيوتن: كل جسمين يتجاذبان بقوة تتناسب طرديًا مع حاصل ضرب كتلتيهما وعكسيًا مع مربع المسافة بين مركزيهما." },
    { keywords: ["احسب", "كم", "ناتج", "حل"], response: "أنا نموذج تعليمي تجريبي، لا يمكنني إجراء العمليات الحسابية المعقدة مباشرة. لكن يمكنني تزويدك **بالقانون الصحيح** والخطوات اللازمة للحل. ما هو القانون الذي تريد استخدامه؟" },
    { keywords: ["مرحبا", "اهلا", "هلا"], response: "أهلاً بكِ مجدداً يا آمنة! أنا جاهز للمساعدة في أي مفهوم أو قانون فيزياء. سأجيبكِ بأسرع ما يمكن!" },
    { keywords: ["شكرا", "شكراً"], response: "على الرحب والسعة! أتمنى لكِ كل التوفيق في دراستكِ." },
];

function displayMessage(message, sender) {
    const area = document.getElementById('ai-response-area');
    const div = document.createElement('div');
    
    if (sender === 'user') {
        div.className = 'ai-message user-message';
        div.textContent = message;
    } else { 
        div.className = 'ai-message bot-message';
        // استخدام innerHTML لعرض الرموز الرياضية النظيفة و <br>
        div.innerHTML = `<i class="fas fa-robot"></i> ${message}`; 
    }
    
    area.appendChild(div);
    area.scrollTop = area.scrollHeight;
}

function getAIResponse(query) {
    const trimmedQuery = query.trim();
    if (trimmedQuery === '') {
        return "الرجاء كتابة سؤال واضح لأتمكن من المساعدة.";
    }

    // إزالة كلمات الاستفهام والتعريف للمطابقة الأفضل
    const normalizedQuery = trimmedQuery.toLowerCase().replace(/[؟\?]/g, ' ').replace(/هو|ماهو|ما هي|ماذا|ما|عرف/g, ' ').trim(); 

    for (const item of aiKnowledgeBase) {
        // تحقق من احتواء الكلمات المفتاحية
        const keywordsMatched = item.keywords.some(keyword => normalizedQuery.includes(keyword.toLowerCase()));
        if (keywordsMatched) {
            return item.response;
        }
    }

    // استجابة افتراضية
    return `أعتذر، لم أجد إجابة دقيقة لسؤالك عن "**${trimmedQuery}**" في قاعدة معلوماتي الحالية. يرجى محاولة السؤال عن تعريف أو قانون محدد في منهج الخامس العلمي أو الفيزياء العامة.`;
}

function sendQuery() {
    const input = document.getElementById('user-query');
    const query = input.value;
    
    if (query.trim() === '') return;

    displayMessage(query, 'user');
    
    input.value = ''; 
    setTimeout(() => {
        const response = getAIResponse(query);
        displayMessage(response, 'bot');
    }, 500);
}

function handleQueryEnter(event) {
    if (event.key === 'Enter') {
        sendQuery();
    }
}

// ===============================================
// 3. الدوال الأساسية للمحتوى والتنقل (المصححة والكاملة)
// ===============================================

let userAnswers = {};
let currentQuizQuestions = [];

function loadLectures() {
    const list = document.getElementById('lecture-list');
    list.innerHTML = '';
    
    lectureLinks.forEach(lecture => {
        const div = document.createElement('div');
        div.className = 'lecture-card';
        div.innerHTML = `
            <h4><i class="fas fa-file-video"></i> ${lecture.title}</h4>
            <p><strong>الموضوع:</strong> ${lecture.topic}</p>
            <a href="${lecture.url}" target="_blank"><i class="fab fa-youtube"></i> انقر للمشاهدة على يوتيوب </a>
        `;
        list.appendChild(div);
    });
    
    const note = document.createElement('p');
    note.className = 'section-description';
    note.innerHTML = '<strong>ملاحظة:</strong> جميع الروابط توجه إلى قائمة التشغيل الكاملة لتتمكن من التنقل بين محاضرات المواضيع المختلفة بسهولة.';
    list.appendChild(note);
}

// --------------------------------------------------------------------------------
// منطق الواجبات والحلول 
// --------------------------------------------------------------------------------

function loadAssignments() {
    const selector = document.getElementById('assignment-chapter-selector');
    const list = document.getElementById('assignment-list');
    
    selector.innerHTML = '';
    list.innerHTML = `<p class="section-description">الرجاء اختيار جزء الفصل لعرض واجباته.</p>`;

    Object.keys(sectionsData).forEach(sectionKey => {
        const button = document.createElement('button');
        button.textContent = sectionsData[sectionKey].name;
        button.onclick = () => displaySectionAssignments(sectionKey, button);
        selector.appendChild(button);
    });
}

function displaySectionAssignments(sectionKey, buttonElement) {
    const list = document.getElementById('assignment-list');
    const assignments = sectionsData[sectionKey].assignments;
    const sectionName = sectionsData[sectionKey].name;

    document.querySelectorAll('#assignment-chapter-selector button').forEach(btn => btn.classList.remove('selected'));
    buttonElement.classList.add('selected');

    list.innerHTML = ''; 
    
    assignments.forEach(item => {
        const div = document.createElement('div');
        div.className = 'question-card';
        // تم استبدال \n بـ <br> في بيانات الإجابة
        const formattedAnswer = item.answer.replace(/\<br\>/g, '<br>'); 

        div.innerHTML = `
            <h4><i class="fas fa-circle-notch"></i> ${sectionName} - سؤال #${item.id}</h4>
            <p><strong>السؤال:</strong> ${item.question}</p>
            <button id="btn-assign-${item.id}" onclick="showSolution('assign-${item.id}')"><i class="fas fa-eye"></i> عرض الحل</button>
            <div id="solution-assign-${item.id}" class="hidden solution-text">
                <strong><i class="fas fa-lightbulb"></i> الحل المفصل:</strong><br>${formattedAnswer}
            </div>
        `;
        list.appendChild(div);
    });
}

function showSolution(id) {
    const solutionElement = document.getElementById(`solution-${id}`);
    const button = document.getElementById(`btn-${id}`);
    
    solutionElement.classList.toggle('hidden');
    if (solutionElement.classList.contains('hidden')) {
        button.innerHTML = '<i class="fas fa-eye"></i> عرض الحل';
    } else {
        button.innerHTML = '<i class="fas fa-eye-slash"></i> إخفاء الحل';
    }
}

// --------------------------------------------------------------------------------
// منطق الامتحانات السريعة
// --------------------------------------------------------------------------------

function loadQuiz() {
    const selector = document.getElementById('quiz-chapter-selector');
    const container = document.getElementById('quiz-container');
    const submitButton = document.getElementById('submit-quiz');
    const resultElement = document.getElementById('quiz-result');

    selector.innerHTML = '';
    
    container.innerHTML = `<p class="section-description">الرجاء اختيار جزء الفصل لبدء الامتحان.</p>`;
    container.appendChild(submitButton);
    submitButton.classList.add('hidden');
    resultElement.classList.add('hidden');
    
    Object.keys(sectionsData).forEach(sectionKey => {
        const button = document.createElement('button');
        button.textContent = sectionsData[sectionKey].name;
        button.onclick = () => displaySectionQuiz(sectionKey, button);
        selector.appendChild(button);
    });
}

function displaySectionQuiz(sectionKey, buttonElement) {
    const container = document.getElementById('quiz-container');
    const submitButton = document.getElementById('submit-quiz');
    
    document.querySelectorAll('#quiz-chapter-selector button').forEach(btn => btn.classList.remove('selected'));
    buttonElement.classList.add('selected');

    currentQuizQuestions = sectionsData[sectionKey].quiz;
    
    container.querySelectorAll('.question-card').forEach(e => e.remove());
    container.querySelector('.section-description')?.remove();
    
    submitButton.disabled = true;
    submitButton.classList.remove('hidden');
    userAnswers = {};

    currentQuizQuestions.forEach((q, index) => {
        const div = document.createElement('div');
        div.className = 'question-card';
        div.setAttribute('data-id', q.id); 
        div.innerHTML = `<p><strong>${index + 1}.</strong> ${q.question}</p>`;
        
        q.options.forEach(option => {
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `q${q.id}`;
            radio.value = option;
            radio.id = `q${q.id}-${option.replace(/\s/g, '_')}`;
            radio.onchange = () => {
                userAnswers[q.id] = option;
                checkQuizCompletion();
            };
            
            const label = document.createElement('label');
            label.htmlFor = radio.id;
            label.textContent = option;
            
            div.appendChild(radio);
            div.appendChild(label);
            div.appendChild(document.createElement('br'));
        });
        container.insertBefore(div, submitButton);
    });
}


function checkQuizCompletion() {
    const allAnswered = currentQuizQuestions.every(q => userAnswers.hasOwnProperty(q.id));
    document.getElementById('submit-quiz').disabled = !allAnswered;
}

function submitQuiz() {
    let score = 0;
    const resultElement = document.getElementById('quiz-result');
    const container = document.getElementById('quiz-container');
    
    document.getElementById('submit-quiz').classList.add('hidden');

    currentQuizQuestions.forEach(q => {
        const questionDiv = container.querySelector(`.question-card[data-id="${q.id}"]`);
        
        const correctRadioId = `q${q.id}-${q.correct.replace(/\s/g, '_')}`;
        const correctLabel = container.querySelector(`label[for="${correctRadioId}"]`);
        
        if (correctLabel) {
             correctLabel.style.fontWeight = 'bold';
             correctLabel.style.color = '#008f71';
             correctLabel.innerHTML += ' <i class="fas fa-check-circle"></i> (صحيح)';
        }
        
        if (userAnswers[q.id] === q.correct) {
            score++;
            questionDiv.style.border = '2px solid #00b894';
            questionDiv.style.boxShadow = '0 0 15px rgba(0, 184, 148, 0.4)';
        } else {
            questionDiv.style.border = '2px solid #dc3545';
        }
        
        container.querySelectorAll(`input[name="q${q.id}"]`).forEach(r => r.disabled = true);
    });

    const totalQuestions = currentQuizQuestions.length;
    const percentage = (score / totalQuestions) * 100;
    const message = score > totalQuestions * 0.75 ? 'مذهل! أنت مستعد للامتحان!' : 
                    score > totalQuestions * 0.5 ? 'جيد جداً! تحتاج لمراجعة بسيطة.' : 
                    'تحتاج لمزيد من الدراسة والمراجعة.';
    const icon = score > totalQuestions * 0.75 ? 'award' : 'redo';
    const color = score > totalQuestions * 0.5 ? '#00b894' : '#dc3545';


    resultElement.innerHTML = `
        <h3><i class="fas fa-${icon}"></i> ${message}</h3>
        <p>درجتك هي: <strong style="color: ${color}; font-size: 1.5em;">${score} من ${totalQuestions}</strong></p>
        <p>النسبة المئوية: <strong>${percentage.toFixed(2)}%</strong></p>
        <button onclick="showSection('quiz')"><i class="fas fa-sync-alt"></i> إعادة الامتحان</button>
    `;
    
    resultElement.classList.remove('hidden');
}

// --------------------------------------------------------------------------------
// منطق عارض الملزمة الجديد
// --------------------------------------------------------------------------------

function loadTextbookContent() {
    const selector = document.getElementById('textbook-selector');
    const contentArea = document.getElementById('textbook-content-area');
    selector.innerHTML = '';

    Object.keys(sectionsData).forEach(sectionKey => {
        const button = document.createElement('button');
        button.textContent = sectionsData[sectionKey].name;
        button.onclick = () => displayTextbookSection(sectionKey, button); 
        selector.appendChild(button);
    });

    contentArea.innerHTML = `<p><strong>اختر جزء الفصل من الأعلى لبدء عرض محتواه.</strong></p>`;
}

function displayTextbookSection(sectionKey, buttonElement) {
    const contentArea = document.getElementById('textbook-content-area');
    const sectionName = sectionsData[sectionKey].name;

    document.querySelectorAll('#textbook-selector button').forEach(btn => btn.classList.remove('selected'));
    buttonElement.classList.add('selected');

    // استخدام محتوى الملزمة النظيف
    const content = sectionsData[sectionKey].textbook || `**${sectionName}**: المحتوى غير متوفر حالياً. يرجى اختيار جزء آخر.`;

    contentArea.innerHTML = `<h4><i class="fas fa-bookmark"></i> محتوى الملزمة: ${sectionName}</h4>` + content;
    contentArea.scrollTop = 0; // التمرير إلى الأعلى لعرض المحتوى الجديد
}

// --------------------------------------------------------------------------------
// دالة التنقل الرئيسية
// --------------------------------------------------------------------------------

function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('nav button').forEach(btn => {
        btn.classList.remove('active-nav');
    });
    
    const targetSection = document.getElementById(sectionId);
    const targetButton = document.getElementById(`nav-${sectionId}`);
    
    if (targetSection) {
        targetSection.classList.add('active');
    }
    if (targetButton) {
        targetButton.classList.add('active-nav');
    }

    if (sectionId === 'lectures') loadLectures();
    if (sectionId === 'assignments') loadAssignments();
    if (sectionId === 'quiz') loadQuiz(); 
    if (sectionId === 'textbook-viewer') loadTextbookContent();
}

document.addEventListener('DOMContentLoaded', () => {
    showSection('lectures'); 
});