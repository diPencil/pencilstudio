type Story = {
  title: [string, string];
  intro: string;
  focus: string;
  features: string[];
  tags: [string, string, string];
  steps: [string, string, string];
  choices: [string, string, string];
  heading: string;
  paragraphs: [string, string];
};

export const productStories: Record<string, { en: Story; ar: Story }> = {
  "enterprise-bms-cockpit": {
    en: {
      title: ["Executive", "BMS Cockpit"],
      intro:
        "See which projects are moving, which invoices are still open and how much work each team can take on.",
      features: [
        "Set what each department can view and edit.",
        "Compare current sales and collections as figures change.",
        "Send daily reports by WhatsApp or export them as PDFs.",
        "Track invoices against project milestones and contract dates.",
      ],
      focus: "Compare sales and collections across departments.",
      tags: ["Departments", "Invoices", "Milestones"],
      steps: ["Sales report", "Review invoices", "Daily briefing"],
      choices: ["Sales", "Finance", "Projects"],
      heading: "Why are collections trailing sales?",
      paragraphs: [
        "Your sales team marks a deal as won when the contract is signed. The first invoice might still be waiting for a delivery milestone. When those figures live in different spreadsheets, the Monday meeting starts with a search for the latest file.",
        "Open the project, check its next milestone and compare it with the invoice status. Each department sees the figures it has permission to review. The daily summary can go to management as a PDF or a WhatsApp update.",
      ],
    },
    ar: {
      title: ["لوحة إدارة الأعمال", "ومؤشرات الأداء"],
      intro:
        "تابع تقدّم المشاريع والفواتير المفتوحة وحجم العمل لدى كل فريق من شاشة واحدة.",
      features: [
        "حدّد ما يستطيع كل قسم عرضه وتعديله.",
        "قارن المبيعات بالتحصيلات مع تغيّر الأرقام خلال اليوم.",
        "أرسل التقارير اليومية عبر واتساب أو صدّرها بصيغة PDF.",
        "راجع الفواتير إلى جانب مراحل المشروع ومواعيد العقود.",
      ],
      focus: "قارن بين المبيعات والتحصيلات حسب القسم.",
      tags: ["الأقسام", "الفواتير", "التسليمات"],
      steps: ["تقرير المبيعات", "مراجعة الفواتير", "ملخص اليوم"],
      choices: ["المبيعات", "المالية", "المشاريع"],
      heading: "لماذا ارتفعت المبيعات ولم ترتفع التحصيلات؟",
      paragraphs: [
        "قد يوقّع العميل العقد اليوم، بينما ترتبط أول فاتورة بتسليم مرحلة من المشروع. عندما يحتفظ كل قسم بملف منفصل، يبدأ اجتماع الإدارة بالبحث عن آخر نسخة من الأرقام.",
        "افتح المشروع وراجع موعد التسليم التالي وحالة الفاتورة المرتبطة به. يرى كل قسم البيانات المسموح له بمراجعتها، ويصل ملخص اليوم إلى الإدارة في ملف PDF أو رسالة واتساب.",
      ],
    },
  },
  "superfeliz-suite": {
    en: {
      title: ["SuperFeliz", "Enterprise Agent"],
      intro:
        "Answer customer questions in Arabic or English and keep the conversation connected to your sales records.",
      features: [
        "Reply in English or in Egyptian, Gulf and Levantine Arabic.",
        "Update customer details in both the CRM and the connected database.",
        "Handle messages from WhatsApp, Telegram and your website.",
        "Review daily conversation reports and flag signs of customer frustration.",
      ],
      focus: "Keep customer records current across three messaging channels.",
      tags: ["Arabic", "English", "CRM sync"],
      steps: ["New question", "Choose a channel", "Update CRM"],
      choices: ["WhatsApp", "Web", "Telegram"],
      heading: "A customer asks about a product after hours",
      paragraphs: [
        "A shopper sends a WhatsApp message in Egyptian Arabic asking about a product. SuperFeliz replies in the same dialect and gathers the details your sales team needs to follow up.",
        "The conversation feeds into your CRM. When the team comes online, it can review the enquiry and pick up where the customer left off. Managers can also see which conversations need closer attention.",
      ],
    },
    ar: {
      title: ["سوبرفيليز", "للشركات"],
      intro:
        "أجب عن أسئلة العملاء بالعربية والإنجليزية واربط محادثاتهم بسجلات المبيعات.",
      features: [
        "تحدّث مع العملاء بالإنجليزية أو باللهجات المصرية والخليجية والشامية.",
        "حدّث بيانات العميل في نظام المبيعات وقاعدة البيانات المرتبطة به.",
        "تابع الرسائل الواردة من واتساب وتيليجرام وموقعك.",
        "راجع تقارير المحادثات ومؤشرات رضا العملاء عن الخدمة.",
      ],
      focus: "تابع سجل العميل عبر ثلاث قنوات للمراسلة.",
      tags: ["العربية", "الإنجليزية", "مزامنة العملاء"],
      steps: ["استفسار جديد", "اختيار القناة", "تحديث السجل"],
      choices: ["واتساب", "الموقع", "تيليجرام"],
      heading: "عميل يسأل عن منتج بعد انتهاء الدوام",
      paragraphs: [
        "يرسل العميل سؤالًا على واتساب باللهجة المصرية. يردّ عليه سوبرفيليز بنفس اللهجة ويجمع التفاصيل التي يحتاجها فريق المبيعات لمتابعة الطلب.",
        "تنتقل تفاصيل الاستفسار إلى نظام إدارة العملاء. في الصباح، يراجع الموظف المحادثة ويكملها من آخر نقطة وصل إليها العميل. ويمكن للمشرف مراجعة المحادثات التي تحتاج إلى تدخّل الفريق.",
      ],
    },
  },
  "omnichannel-commerce": {
    en: {
      title: ["Omnichannel", "Commerce Engine"],
      intro:
        "Connect your storefront to stock across warehouses and let shoppers pay in a single checkout.",
      features: [
        "Serve frequently viewed pages from a nearby cache during a sale.",
        "Offer Mada, Knet, Apple Pay, Tabby or Tamara at checkout.",
        "Sync warehouse quantities with your ERP when an order changes.",
        "Verify a phone number with a one-time code on the payment page.",
      ],
      focus: "Check availability across warehouses before taking payment.",
      tags: ["Inventory", "Payments", "Checkout"],
      steps: ["Shopping bag", "Payment method", "Order placed"],
      choices: ["Apple Pay", "Mada", "Knet"],
      heading: "The last item is in another warehouse",
      paragraphs: [
        "A customer adds an item to their bag during a sale. The closest branch has sold out, but another warehouse still has stock. The storefront uses inventory updates from your ERP to show what is available.",
        "At checkout the shopper confirms their phone number and chooses a payment method. The order then feeds back into the inventory system so the next shopper sees the updated quantity.",
      ],
    },
    ar: {
      title: ["التجارة الرقمية", "متعددة القنوات"],
      intro:
        "اربط المتجر بمخزون الفروع والمستودعات، واجمع تأكيد الهاتف والدفع في خطوة واحدة.",
      features: [
        "اعرض الصفحات الأكثر زيارة من ذاكرة مؤقتة قريبة من المتسوق وقت التخفيضات.",
        "أتح الدفع عبر مدى وكي نت وApple Pay وتابي وتمارا.",
        "زامن كميات المستودعات مع نظام إدارة الموارد عند تغيّر الطلب.",
        "تحقق من رقم الهاتف برمز مؤقت في صفحة الدفع نفسها.",
      ],
      focus: "راجع توفر المنتج في المستودعات قبل تحصيل قيمته.",
      tags: ["المخزون", "المدفوعات", "إتمام الشراء"],
      steps: ["سلة التسوق", "طريقة الدفع", "تأكيد الطلب"],
      choices: ["Apple Pay", "مدى", "كي نت"],
      heading: "آخر قطعة موجودة في مستودع آخر",
      paragraphs: [
        "يضيف العميل منتجًا إلى السلة أثناء التخفيضات. نفدت الكمية من الفرع الأقرب إليه، لكن هناك قطعة متاحة في مستودع آخر. يعرض المتجر الكميات المتاحة اعتمادًا على تحديثات نظام المخزون.",
        "يؤكد العميل رقم هاتفه ويختار وسيلة الدفع في صفحة واحدة. بعد إتمام الطلب، يتحدّث رصيد المخزون لتظهر الكمية الجديدة للعميل التالي.",
      ],
    },
  },
  "real-estate-showcase": {
    en: {
      title: ["Property showcase", "& lead management"],
      intro:
        "Let buyers compare units, check payment plans and reach a broker with a specific property in mind.",
      features: [
        "Filter units on a 3D plan and download floor plans.",
        "Distribute new enquiries to brokers in turn via WhatsApp.",
        "Calculate instalments and download a quotation with your logo.",
        "Search in Arabic or English by area and proximity to amenities.",
      ],
      focus: "Compare units and route enquiries to a sales agent.",
      tags: ["3D map", "Mortgage", "Broker routing"],
      steps: ["Explore units", "View property", "Send enquiry"],
      choices: ["Floor plan", "Location", "Payments"],
      heading: "A buyer wants to compare two apartments",
      paragraphs: [
        "One apartment overlooks the garden. The other has a larger living room. A buyer can locate both on the master plan, download the floor plans and compare the payment schedules.",
        "Once the buyer picks a unit, they can request a branded quotation. The sales team receives the enquiry through WhatsApp, with new requests distributed among available brokers in turn.",
      ],
    },
    ar: {
      title: ["عرض العقارات", "وإدارة الاستفسارات"],
      intro:
        "ساعد المشتري على مقارنة الوحدات وحساب الأقساط والتواصل مع وسيط بخصوص وحدة محددة.",
      features: [
        "اختر الوحدات من مخطط ثلاثي الأبعاد ونزّل المساقط الداخلية.",
        "وزّع الاستفسارات على الوسطاء بالتناوب عبر واتساب.",
        "احسب الأقساط ونزّل عرض سعر يحمل شعار الشركة.",
        "ابحث بالعربية أو الإنجليزية حسب المنطقة والقرب من الخدمات.",
      ],
      focus: "قارن بين الوحدات ووجّه الطلب إلى مسؤول المبيعات.",
      tags: ["خريطة تفاعلية", "تمويل", "توزيع العملاء"],
      steps: ["تصفّح الوحدات", "تفاصيل الوحدة", "طلب معاينة"],
      choices: ["المخطط", "الموقع", "الأقساط"],
      heading: "كيف يختار المشتري بين شقتين؟",
      paragraphs: [
        "تطلّ الشقة الأولى على الحديقة، وفي الثانية غرفة معيشة أوسع. يستطيع المشتري تحديد موقع كل شقة على مخطط المشروع، وتنزيل الرسم الداخلي ومقارنة جداول السداد.",
        "بعد اختيار الوحدة، يطلب المشتري عرض سعر يحمل هوية الشركة. يصل الطلب إلى الوسيط عبر واتساب، وتتوزع الاستفسارات الجديدة على فريق المبيعات بالتناوب.",
      ],
    },
  },
  "restaurant-pos-dispatch": {
    en: {
      title: ["Restaurant POS", "& kitchen orders"],
      intro:
        "Take orders at the counter or by QR code, send them to the kitchen and split the bill at the table.",
      features: [
        "Keep taking orders locally if the internet goes down.",
        "See preparation times on a colour-coded kitchen display.",
        "Accept QR orders and split a table’s bill between guests.",
        "Monitor ingredient costs and receive reminders to reorder stock.",
      ],
      focus: "Follow a ticket from the dining room to the kitchen.",
      tags: ["QR menu", "Split bills", "Stock alerts"],
      steps: ["Table order", "Kitchen queue", "Ready to serve"],
      choices: ["New", "Preparing", "Ready"],
      heading: "When the dining room fills up",
      paragraphs: [
        "A table orders from the QR menu while a cashier handles a takeaway. Both orders appear on the kitchen display. Timers help the team spot the ticket that has been waiting longest.",
        "At the end of the meal, the waiter can split the bill between guests. The manager can check ingredient costs and see which items need replenishing before the next shift.",
      ],
    },
    ar: {
      title: ["نقاط البيع", "وطلبات المطبخ"],
      intro:
        "استقبل الطلبات من الكاشير أو قائمة QR، وتابع تجهيزها في المطبخ وقسّم الحساب على الطاولة.",
      features: [
        "واصل تسجيل الطلبات محليًا عند انقطاع الإنترنت.",
        "راقب مدة تحضير كل طلب بالألوان على شاشة المطبخ.",
        "استقبل الطلبات عبر رمز QR وقسّم حساب الطاولة بين الضيوف.",
        "راجع تكلفة المكونات وتلقّ تنبيهات عند الحاجة إلى تجديد المخزون.",
      ],
      focus: "تابع الطلب من صالة المطعم إلى المطبخ.",
      tags: ["قائمة QR", "تقسيم الحساب", "تنبيه المخزون"],
      steps: ["طلب الطاولة", "شاشة المطبخ", "جاهز للتقديم"],
      choices: ["جديد", "قيد التحضير", "جاهز"],
      heading: "وقت الذروة في المطعم",
      paragraphs: [
        "يطلب ضيوف طاولة من القائمة الرقمية، وفي نفس الوقت يسجّل الكاشير طلبًا للسفري. يظهر الطلبان على شاشة المطبخ، وتوضح المؤقتات أيهما ينتظر منذ وقت أطول.",
        "بعد الوجبة، يستطيع النادل تقسيم الحساب بين الضيوف. ويراجع المدير تكلفة المكونات والتنبيهات الخاصة بالأصناف التي تحتاج إلى إعادة طلب قبل الوردية التالية.",
      ],
    },
  },
  "clinic-patient-flow": {
    en: {
      title: ["Clinic scheduling", "& patient records"],
      intro:
        "Give reception a clear appointment calendar and keep each visit, prescription and lab report in the patient record.",
      features: [
        "Check available appointments by specialist.",
        "Send WhatsApp reminders with a link to confirm a visit.",
        "Attach lab results and issue prescriptions from an encrypted record.",
        "Track insurance approvals and payments for each visit.",
      ],
      focus: "Confirm visits and keep prescriptions with each patient record.",
      tags: ["Calendar", "Reminders", "Patient files"],
      steps: ["Book a visit", "Available times", "Visit confirmed"],
      choices: ["10:00", "10:30", "11:00"],
      heading: "What happens between booking and the visit?",
      paragraphs: [
        "Reception checks the specialist’s calendar and offers the patient an open time. A WhatsApp reminder lets the patient confirm the appointment directly from the message.",
        "During the visit, the doctor can review previous prescriptions and attached lab reports. The administrative team can follow the insurance request and payment separately.",
      ],
    },
    ar: {
      title: ["مواعيد العيادة", "وملفات المرضى"],
      intro:
        "نظّم مواعيد الأطباء واجمع الزيارات والوصفات ونتائج التحاليل في ملف المريض.",
      features: [
        "راجع المواعيد المتاحة حسب الطبيب والتخصص.",
        "أرسل تذكيرًا عبر واتساب مع رابط لتأكيد الموعد.",
        "أرفق نتائج التحاليل وأصدر الوصفات من ملف المريض المشفّر.",
        "تابع موافقات التأمين ومدفوعات كل زيارة.",
      ],
      focus: "أكّد الزيارات واحفظ الوصفات في ملف كل مريض.",
      tags: ["المواعيد", "التذكير", "ملفات المرضى"],
      steps: ["حجز زيارة", "المواعيد المتاحة", "تأكيد الزيارة"],
      choices: ["10:00", "10:30", "11:00"],
      heading: "ماذا يحدث بين الحجز ودخول العيادة؟",
      paragraphs: [
        "يراجع موظف الاستقبال جدول الطبيب ويعرض على المريض المواعيد المتاحة. قبل الزيارة، تصل رسالة تذكير على واتساب يستطيع المريض تأكيد الموعد من خلالها.",
        "أثناء الكشف، يراجع الطبيب الوصفات السابقة ونتائج التحاليل المرفقة بملف المريض. ويتابع الفريق الإداري طلب موافقة التأمين وحالة السداد بشكل منفصل.",
      ],
    },
  },
  "tourism-itinerary-platform": {
    en: {
      title: ["Travel booking", "& itineraries"],
      intro:
        "Plan each day of a trip, collect deposits and send travellers their vouchers and departure instructions.",
      features: [
        "Arrange daily activities on a map.",
        "Register a group deposit and set instalment dates.",
        "Send PDF vouchers and boarding instructions via WhatsApp.",
        "Set commission tiers for partner agencies in their booking portal.",
      ],
      focus: "Track group payments and issue a voucher for each traveller.",
      tags: ["Deposits", "Vouchers", "Commissions"],
      steps: ["Plan a trip", "Itinerary", "Travel voucher"],
      choices: ["Arrival", "City tour", "Departure"],
      heading: "One itinerary for the whole group",
      paragraphs: [
        "A travel planner maps the hotel, transfers and activities for each day. Once the group agrees on the route, the planner records the deposit and schedules the remaining instalments.",
        "Travellers receive a PDF voucher and boarding instructions on WhatsApp. When a partner agency sells the trip, its commission follows the terms set in the agent portal.",
      ],
    },
    ar: {
      title: ["حجوزات السفر", "وبرامج الرحلات"],
      intro:
        "خطّط لكل يوم في الرحلة، وتابع الدفعات، وأرسل قسائم الحجز وتعليمات السفر للمسافرين.",
      features: [
        "رتّب الأنشطة على الخريطة لكل يوم من البرنامج.",
        "سجّل عربون المجموعة وحدّد مواعيد الأقساط.",
        "أرسل القسائم بصيغة PDF وتعليمات السفر عبر واتساب.",
        "حدّد شرائح عمولات الوكالات الشريكة في بوابة الحجز.",
      ],
      focus: "تابع دفعات المجموعة وأصدر قسيمة لكل مسافر.",
      tags: ["العربون", "القسائم", "العمولات"],
      steps: ["تخطيط الرحلة", "البرنامج اليومي", "قسيمة الحجز"],
      choices: ["الوصول", "جولة المدينة", "المغادرة"],
      heading: "برنامج واحد لكل أفراد المجموعة",
      paragraphs: [
        "يحدّد مسؤول الرحلات الفندق والتنقلات والأنشطة على خريطة كل يوم. وعندما توافق المجموعة على البرنامج، يسجّل العربون ويحدّد مواعيد الدفعات المتبقية.",
        "يتلقى المسافرون قسائم الحجز بصيغة PDF وتعليمات الصعود عبر واتساب. وإذا جاء الحجز من وكالة شريكة، تُحسب عمولتها وفق الشروط المسجلة في بوابة الوكلاء.",
      ],
    },
  },
  "mobile-saas-framework": {
    en: {
      title: ["Mobile apps", "& subscriptions"],
      intro:
        "Build for iOS and Android from one codebase, with sign-in, in-app purchases and notifications already connected.",
      features: [
        "Maintain one app codebase for iOS and Android.",
        "Offer Apple and Google sign-in alongside Face ID and Touch ID.",
        "Sell in-app purchases and recurring monthly subscriptions.",
        "Send notifications to a group based on how they use the app.",
      ],
      focus: "Manage access and purchases on both mobile platforms.",
      tags: ["iOS", "Android", "Notifications"],
      steps: ["Open the app", "Sign in", "Subscription active"],
      choices: ["Apple", "Google", "Face ID"],
      heading: "The first time a subscriber opens the app",
      paragraphs: [
        "A new member signs in with Apple or Google and buys a subscription through the app store. On the next visit, they can use the biometric sign-in available on their phone.",
        "Your team can send a reminder to people who signed up but have yet to subscribe. Both apps share a React Native codebase, so the team maintains the same sign-in and subscription flow across platforms.",
      ],
    },
    ar: {
      title: ["تطبيقات الجوال", "والاشتراكات"],
      intro:
        "طوّر تطبيقًا لنظامي iOS وأندرويد من قاعدة برمجية واحدة تشمل الدخول والمشتريات والإشعارات.",
      features: [
        "أدر نسختي iOS وأندرويد من قاعدة برمجية واحدة.",
        "وفّر الدخول بحساب Apple أو Google وببصمة الوجه أو الإصبع.",
        "أتح الشراء داخل التطبيق والاشتراكات الشهرية المتجددة.",
        "أرسل إشعارات إلى مجموعة محددة حسب استخدامها للتطبيق.",
      ],
      focus: "أدر الدخول والمشتريات على النظامين.",
      tags: ["iOS", "أندرويد", "الإشعارات"],
      steps: ["فتح التطبيق", "تسجيل الدخول", "اشتراك نشط"],
      choices: ["Apple", "Google", "Face ID"],
      heading: "أول زيارة للمشترك داخل التطبيق",
      paragraphs: [
        "يسجّل العضو الجديد الدخول بحساب Apple أو Google ويشتري اشتراكه من متجر التطبيقات. وفي المرة التالية، يستطيع الدخول باستخدام بصمة الإصبع أو الوجه حسب جهازه.",
        "يمكن للفريق إرسال تذكير لمن أنشأ حسابًا ولم يشترك بعد. ويعمل التطبيقان بقاعدة React Native مشتركة، فيتابع الفريق مسار التسجيل والاشتراك للنظامين من مكان واحد.",
      ],
    },
  },
  "edtech-lms-academy": {
    en: {
      title: ["Online academy", "& course delivery"],
      intro:
        "Publish protected lessons, grade quizzes and issue certificates that students can share and employers can verify.",
      features: [
        "Stream encrypted lessons with a watermark for each student.",
        "Set different types of quiz questions and grade them automatically.",
        "Issue a PDF certificate that can be checked online.",
        "Collect tuition through local payment gateways or in instalments.",
      ],
      focus: "Grade assessments and issue verifiable certificates.",
      tags: ["Video", "Quizzes", "Certificates"],
      steps: ["Course library", "Lesson plan", "Certificate issued"],
      choices: ["Lesson", "Quiz", "Results"],
      heading: "From the first lesson to a certificate",
      paragraphs: [
        "A student pays for a course and opens the first video. The stream carries a watermark tied to the student. At the end of the lesson a quiz gives them a result as soon as they submit it.",
        "Once the student completes the course, the academy issues a PDF certificate. An employer can verify it using the QR code without asking the course administrator for a copy.",
      ],
    },
    ar: {
      title: ["الأكاديمية الرقمية", "وإدارة الدورات"],
      intro:
        "انشر دروس الفيديو المحمية، وصحّح الاختبارات تلقائيًا، وأصدر شهادات يمكن التحقق منها.",
      features: [
        "اعرض الدروس ببث مشفّر وعلامة مائية خاصة بكل طالب.",
        "نوّع أسئلة الاختبار وصحّح الإجابات تلقائيًا.",
        "أصدر شهادة PDF يمكن التحقق منها عبر الإنترنت.",
        "حصّل الرسوم عبر بوابات دفع محلية أو على أقساط.",
      ],
      focus: "صحّح الاختبارات وأصدر شهادات قابلة للتحقق.",
      tags: ["الفيديو", "الاختبارات", "الشهادات"],
      steps: ["مكتبة الدورات", "خطة الدرس", "شهادة الإتمام"],
      choices: ["الدرس", "الاختبار", "النتيجة"],
      heading: "من أول درس إلى شهادة الإتمام",
      paragraphs: [
        "يدفع الطالب رسوم الدورة ويفتح أول فيديو. تظهر على البث علامة مائية مرتبطة بحسابه. وفي نهاية الدرس، يجيب عن أسئلة الاختبار ويعرف النتيجة بمجرد تسليم الإجابات.",
        "عند إتمام الدورة، تصدر الأكاديمية شهادة PDF. ويمكن لجهة العمل التحقق منها بمسح رمز QR من دون الرجوع إلى مسؤول الدورة لطلب نسخة.",
      ],
    },
  },
  "crm-workflow-automation": {
    en: {
      title: ["Sales CRM", "& lead routing"],
      intro:
        "Route enquiries from campaigns and forms to the right salesperson, then track the next call and the value of each deal.",
      features: [
        "Collect enquiries from Meta, TikTok and Google Forms.",
        "Notify an available sales representative on WhatsApp.",
        "Move deals between stages and see the forecast at each stage.",
        "Schedule follow-ups and flag deals that have gone quiet.",
      ],
      focus: "See which deals need a call and who owns the next step.",
      tags: ["Assignments", "Reminders", "Forecasts"],
      steps: ["New lead", "Lead source", "Rep notified"],
      choices: ["Meta Ads", "TikTok", "Google Forms"],
      heading: "Who is following up on the enquiry?",
      paragraphs: [
        "Someone fills out a form after seeing an ad. Their details go straight into the sales pipeline and the available representative receives a WhatsApp notification.",
        "After the call, the representative moves the deal to its next stage. Reminders bring quiet opportunities back to the team’s attention, and the sales manager can review the forecast for each stage.",
      ],
    },
    ar: {
      title: ["إدارة المبيعات", "وتوزيع العملاء"],
      intro:
        "وزّع استفسارات الإعلانات والنماذج على فريق المبيعات، وتابع موعد الاتصال التالي وقيمة كل صفقة.",
      features: [
        "اجمع الطلبات من إعلانات ميتا وتيك توك ونماذج Google.",
        "أخطر مندوب المبيعات المتاح عبر واتساب.",
        "انقل الصفقات بين المراحل وراجع التوقعات المالية لكل مرحلة.",
        "حدّد مواعيد المتابعة وتلقّ تنبيهات بالصفقات التي توقّف التواصل بشأنها.",
      ],
      focus: "حدّد الصفقات التي تحتاج إلى اتصال والمسؤول عن كل متابعة.",
      tags: ["توزيع الفرص", "التذكير", "التوقعات"],
      steps: ["طلب جديد", "مصدر الطلب", "إشعار المندوب"],
      choices: ["Meta Ads", "تيك توك", "نماذج Google"],
      heading: "من يتابع الاستفسار بعد وصوله؟",
      paragraphs: [
        "يملأ عميل محتمل نموذجًا بعد مشاهدة إعلان. تدخل بياناته إلى مسار المبيعات مباشرة ويتلقى المندوب المتاح إشعارًا على واتساب.",
        "بعد المكالمة، ينقل المندوب الصفقة إلى مرحلتها التالية. تذكّر التنبيهات الفريق بالفرص التي توقفت متابعتها، ويستطيع مدير المبيعات مراجعة الإيرادات المتوقعة لكل مرحلة.",
      ],
    },
  },
};
