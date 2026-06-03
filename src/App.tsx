/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent } from 'react';
import { jsPDF } from 'jspdf';
import { 
  Building2, 
  User, 
  MapPin, 
  Calendar, 
  Clock, 
  Check, 
  Send, 
  FileText, 
  Sparkles, 
  ArrowRight, 
  Phone, 
  Mail, 
  Award, 
  Briefcase, 
  GraduationCap, 
  FileCheck, 
  Lock, 
  Unlock, 
  Download, 
  Copy, 
  RefreshCcw, 
  Languages, 
  HelpCircle,
  MessageSquare,
  ChevronRight,
  ShieldCheck,
  CreditCard,
  Plus,
  Trash2,
  AlertCircle
} from 'lucide-react';
import { 
  GccCountry, 
  SelectedLanguage, 
  CvSchema, 
  ChatMessage, 
  PersonalInfo, 
  WorkExperience, 
  Education 
} from './types';
import { 
  GCC_COUNTRIES, 
  JOB_CATEGORIES, 
  DEFAULT_CV_STATE, 
  CHAT_GREETINGS 
} from './data';

const TRANSLATIONS: Record<SelectedLanguage, Record<string, string>> = {
  Amharic: {
    subtitle: "ሥรา ፈላጊ ኢትዮጵያውያን በባህረ ሰላጤው አገራት (GCC) ለመቀጠር የሚያግዝ ፕሮፌሽናል እንግሊዝኛ ሲቪ እና የሽፋን ደብዳቤ ማመንጫ",
    premiumUnlocked: "ፕሪሚየም ተከፍቷል",
    unlockCost: "ለመክፈት 70 ብር",
    step1Header: "1. መድረሻ ሀገር እና የሚፈልጉትን የሥራ መደብ ይምረጡ (Choose Target)",
    gccDestination: "የባህረ ሰላጤው (GCC) መድረሻ ሀገር",
    jobCategory: "የሥራ መደብ ዘርፍ",
    otherJobPlaceholder: "ሌላ ከሆነ / እዚህ ይጻፉ",
    step2Header: "2. የሲቪ መረጃዎችን ይሙሉ (Populate CV)",
    applyChanges: "ማስተካከያዎችን አዘምን",
    profileDobTab: "ግል መገለጫ (Profile & DOB)",
    jobsTab: "የሥራ ልምድ (Jobs)",
    studyTab: "ትምህርት (Study)",
    skillsTab: "ክህሎቶች (Skills)",
    fullNameLabel: "ሙሉ ስም (በፓስፖርት ላይ እንዳለው)",
    dobLabel: "የትውልድ ቀን",
    phoneLabel: "የስልክ ቁጥር",
    emailLabel: "ኢሜይል (አማራጭ)",
    passportLabel: "የፓስፖርት ሁኔታ / ማብቂያ ቀን",
    currentCityLabel: "አሁን የሚኖሩበት ከተማ (ኢትዮጵያ)",
    maritalLabel: "የጋብቻ ሁኔታ",
    religionLabel: "ሃይማኖት (ለባህረ ሰላጤው ሀገራት አማራጭ)",
    fitnessLabel: "የአካል ብቃት እና የጤና ሁኔታ",
    fitnessHelper: "💡 የባህረ ሰላጤው ሀገራት አሰሪዎች የአካል ብቃትን ትልቅ ቦታ ይሰጣሉ።",
    addedExperience: "የተጨመሩ የሥራ ልምዶች",
    addPastExperience: "የሥራ ልምድ ጨምር",
    jobTitlePlaceholder: "የሥራ መደብ (ለምሳሌ፡ ሾፌር)",
    employerPlaceholder: "የቀድሞ አሰሪ / የኩባንያ ስም",
    aiOptimize: "በባህረ ሰላጤው አማካሪ አሻሽል",
    renderLocally: "ማስተካከያውን እዚህ አዘምን",
    optimizing: "በማሻሻል ላይ...",
    advisorHeader: "አማካሪ ረዳት (Interactive Advisor)",
    advisorHelper: "በመረጡት ቋንቋ ያወራል",
    chatPlaceholder: "ስለ ስራዎ ወይም ስልጠናዎ መረጃ ይጻፉ...",
    canvasHeader: "ቀጥተኛ የሲቪ ማሳያ ገጽ (Interactive CV Canvas)",
    canvasHelper: "የሲቪው ለውጥ እዚህ ላይ ወዲያውኑ ይታያል",
    attachLetter: "የሽፋን ደብዳቤ አያይዝ (+50 ብር)",
    removeLetter: "ደብዳቤውን አስወግድ",
    customizeLetter: "ደብዳቤውን አብጅ",
    watermarkText: "⚠️ የሙከራ እይታ — ሙሉ ሲቪውን ለማውረድ 70 ብር ይክፈሉ ⚠️",
    pdfLocked: "ሙሉው የፒዲኤፍ (PDF) ኮፒ ተቆልፏል",
    pdfLockedHelper: "የእንግሊዘኛ ሲቪዎ በባህረ ሰላጤው አገራት የቅጥር መመሪያ መሰረት ተዘጋጅቷል። አሁኑኑ በመክፈት ንጹህ የሲቪ ኮፒ፣ ህትመት እና ፒዲኤፍ (PDF) ያግኙ።",
    instantVerify: "ክፍያውን አረጋግጥ እና ክፈት",
    unlockedSuccess: "✨ ሲቪው በተሳካ ሁኔታ ተከፍቷል",
    unlockedHelper: "ለቀጥታ ህትመት እና አገልግሎት ዝግጁ የሆነ ንጹህ ሲቪ።",
    copyJson: "JSON ኮፒ",
    printPdf: "ፒዲኤፍ (PDF) አውርድ",
    paymentDetailsTitle: "📱 የቴሌብር ክፍያ ዝርዝር (TeleBirr)",
    confirmPaidButton: "ክፍያ ፈጽሜያለሁ አረጋግጥ",
    receiptCodeLabel: "የቴሌብር የስራ ቁጥር (Transaction Ref)",
    skipPaymentTest: "ክፍያውን ዝለል",
    smartGuide: "ብልህ መመሪያ:",
    verifyingReceipt: "ደረሰኝ በማረጋገጥ ላይ...",
    unlockHeader: "ሙሉ ሲቪውን እና ደብዳቤውን ይክፈቱ",
    paymentDue: "ክፍያ የሚጠበቅበት ጠቅላላ መጠን:",
    typing: "አማካሪው በመጻፍ ላይ ነው...",
    unlockCvFormatHelper: "ለቀጥታ ህትመት የሚሆን ንጹህ ፒዲኤፍ (PDF) አቀማመጥ እና ኮፒ የሚደረግ መደበኛ ጄሰን (JSON) ያግኙ።",
    priceTitle: "የባህረ ሰላጤው (GCC) ፕሮፌሽናል እንግሊዝኛ ሲቪ:",
    priceLetterTitle: "የሽፋን ደብዳቤ ማያያዣ (ተጨማሪ):",
    totalDue: "ጠቅላላ የሚከፈልበት መጠን:",
    telebirrStep1: "1. የቴሌብር (telebirr) ተንቀሳቃሽ መተግበሪያዎን ይክፈቱ",
    telebirrStep2: "2. የሚከተለውን የስልክ ቁጥር በመጠቀም ትክክለኛውን ክፍያ ይላኩ:",
    telebirrStep3: "3. በማስታወሻ (Receipt Ref) ላይ ሙሉ ስምዎን ይጻፉ:",
    telebirrInstructionHelper: "ከከፈሉ በኋላ፣ የተሳካለትን የግብይት መለያ (Transaction ID) ከታች በማስገባት በቅጽበት ሲቪዎን መክፈትና ማረጋገጥ ይችላሉ።",
    transactionInputLabel: "የቴሌብር የግብይት ማረጋገጫ ቁጥር (Transaction Ref)",
    confirmPaid: "ክፍያ ፈጽሜያለሁ አረጋግጥ",
    skipPayment: "ክፍያ አልፍ (ለሙከራ)",
    passportPhotoStamp: "ማሳሰቢያ፡ ፓስፖርት ፎቶ ከተጠየቀ መዘጋጀት ይችላል",
    coverLetterDraftTitle: "የሽፋን ደብዳቤ (ረቂቅ)",
    customizingLetter: "ለባህረ ሰላጤው ሀገራት የተዘጋጀ የሽፋን ደብዳቤ እያዘጋጀ ነው...",
    generatedWithLetter: "በአማርኛ የተቀመጠ የሽፋን ደብዳቤ በኢትዮሲቪ የተዘጋጀ",
    howToUseHeader: "የአጠቃቀም መመሪያ (How to Use)",
    howToUseSubtitle: "በ 5 ቀላል እርምጃዎች ፕሮፌሽናል ሲቪዎን ያዘጋጁ",
    howToUseStep1: "1. መድረሻ ሀገር መምረጥ፦ መጀመሪያ የሚሄዱበትን የባህረ ሰላጤው (GCC) ሀገር እና የስራ ዘርፍ ይምረጡ።",
    howToUseStep2: "2. መረጃዎችን መሙላት፦ የግል፣ የተሞክሮ፣ የትምህርትና ክህሎት መረጃዎችን በቅጹ ላይ ያስገቡ።",
    howToUseStep3: "3. በባህረ ሰላጤው አማካሪ ማሻሻል (GCC Advisor)፦ 'GCC Advisor' ቁልፍን በመጫን ሲቪዎን ወደ ፕሮፌሽናል እንግሊዝኛ እንዲቀይረው ያድርጉ።",
    howToUseStep4: "4. ከአማካሪው ጋር መወያየት፦ በመረጡት ቋንቋ ከአማካሪው ጋር በመጻጻፍ ሲቪዎን ማሻሻልና ምክሮችን ማግኘት ይችላሉ።",
    howToUseStep5: "5. መክፈትና ማውረድ፦ ክፍያውን በመፈጸም (ወይም በክፍያ ዘዴው መሞከሪያ) ንጹህ ፒዲኤፍ (PDF) ማውረድ እና ጄሰን ኮፒ ማድረግ ይችላሉ።",
    hideInstructions: "መመሪያውን ደብቅ",
    showInstructions: "የአጠቃቀም መመሪያውን አሳይ"
  },
  Oromo: {
    subtitle: "Itoophiyaa keessaa namoota bahanii hojjetaniif professional CV afaan Ingiliffaa fi xalayaa seensaa qopheessaa",
    premiumUnlocked: "PREMIUM BANAMEERA",
    unlockCost: "BANUUF 70 BIRR",
    step1Header: "1. Biyya Ergamuu fi Hojii Barbaaddan Filadhaa (Choose Target)",
    gccDestination: "Biyya Galaana Arabbaa (GCC) Filatame",
    jobCategory: "Gosa Hojii",
    otherJobPlaceholder: "Yoo kan biroo ta'e / asitti barreessi",
    step2Header: "2. Odeeffannoo CV Guutaa (Populate CV)",
    applyChanges: "Fooyya'iinsa Ilaali",
    profileDobTab: "Odeeffannoo Dhuunfaa (Profile & DOB)",
    jobsTab: "Muuxannoo Hojii (Jobs)",
    studyTab: "Barnoota (Study)",
    skillsTab: "Dandeettii (Skills)",
    fullNameLabel: "Maqaa Guutuu (Akka Paaspoortii)",
    dobLabel: "Guyyaa Dhalootaa",
    phoneLabel: "Lakkoofsa Bilbilaa",
    emailLabel: "Imeelii (Filannoo)",
    passportLabel: "Haala Paaspoortii / Guyyaa Itti Darbu",
    currentCityLabel: "Magaalaa Amma Jraattan (Itoophiyaa)",
    maritalLabel: "Haala Fuudhaa fi Heerumaa",
    religionLabel: "Amana (Kallattii Biyyoota Arabbaatiif)",
    fitnessLabel: "Fayyaa fi Jabina Qaamaa",
    fitnessHelper: "💡 Hojjettoonni Arabbaa fayyaa qaamaatiif iddoo guddaa kennu.",
    addedExperience: "Muuxannoowwan Hojii Dabalaman",
    addPastExperience: "Muuxannoo Hojii Dabali",
    jobTitlePlaceholder: "Gosa Hojii (Fakkeenya: Shofeera)",
    employerPlaceholder: "Hojjechiisaa Duraanii / Maqaa Dhaabbataa",
    locationPlaceholder: "Bakka (Fakkeenya: Finfinnee)",
    datesPlaceholder: "Bara Hojii (Fakkeenya: 2021 - 2023)",
    dutiesPlaceholder: "Hojiiwwan Tarreessi",
    dutiesHelper: "Mesmaroota gargaritiin addaan baasi. Gargaaraan afaan Ingiliffaa bareedaatti jijjiira.",
    addToCv: "CV-tti Dabali",
    addedEducation: "Odeeffannoo Barnootaa Dabalan",
    addEducationHeading: "Barnoota ykn Waraqaa Ragaa Dabali",
    certificatePlaceholder: "Barnoota/Waraqaa Ragaa (Fakkeenya: Kutaa 10/12)",
    gradYearPlaceholder: "Bara Eebbifame",
    schoolPlaceholder: "Maqaa Mana Barnootaa / Dhaabbataa",
    addStudy: "Barnoota Dabali",
    languagesLabel: "Afaan Dubbattu (Komaadhaan addaan baasi)",
    specialSkillsLabel: "Dandeettii Addaa (Komaadhaan addaan baasi)",
    licenseLabel: "Hayyama Konkolaachisummaa",
    referencesLabel: "Waraqaa Ragaa Namoota Beekamanii (References)",
    renderLocally: "Fooyya'iinsa Haaromsi",
    aiOptimize: "Gorsa GCC AI",
    optimizing: "Haaromsaa jira...",
    advisorHeader: "Gargaaraa Advisor (Interactive Advisor)",
    advisorHelper: "Afaan ati filatteen dubbata",
    chatPlaceholder: "Waa'ee hojii fi leenjii keetii barreessi...",
    canvasHeader: "Ilaalcha CV (Interactive CV Canvas)",
    canvasHelper: "Fooyya'iinsi CV dafee asitti mul'ata",
    attachLetter: "Xalayaa Seensaa Dabali (+50 Birr)",
    removeLetter: "Xalayichaan asii balleessi",
    customizeLetter: "Xalayaa sirreessi",
    watermarkText: "⚠️ Ilaalcha Qofa — CV guutuu banuuf 70 Birr kaffalaa ⚠️",
    pdfLocked: "Paakijjiin PDF Cufameera",
    pdfLockedHelper: "CV'n keessan akka seera biyyoota Arabbaatti qophaayeera. Kaffaluun qulqullinaan argadhaa.",
    instantVerify: "Kaffaltii mirkaneessi ulaagaa bani",
    unlockedSuccess: "✨ CV guutummaatti banameera",
    unlockedHelper: "CV qulqulluu qophaaye print gochuuf qophiidha.",
    copyJson: "JSON Copy",
    printPdf: "PDF Buusi",
    paymentDetailsTitle: "📱 Odeeffannoo Kaffaltii TeleBirr",
    confirmPaidButton: "Kaffaleera Mirkaneessi",
    receiptCodeLabel: "Lakkoofsa Kaffaltii TeleBirr (Ref Number) barreessi",
    skipPaymentTest: "Kaffalicha Darbi",
    smartGuide: "Gorsa AI:",
    verifyingReceipt: "Mirkaneessaa jira...",
    unlockHeader: "CV fi Xalayaa Banadhu",
    paymentDue: "Kafaltii Guutuu:",
    typing: "Barreessaa jira...",
    unlockCvFormatHelper: "Ilaalcha PDF qulqulluu fi JSON copy ta'u akka salphaatti argadhu.",
    priceTitle: "CV Ingiliffaa GCC Professional:",
    priceLetterTitle: "Xalayaa Seensaa Dabaluu (Dabalaata):",
    totalDue: "Kaffaltii Walii-galaa:",
    telebirrStep1: "1. Appii bilbilaa telebirr keessan banaa",
    telebirrStep2: "2. Kaffaltii sirrii bilbila kanaan ergaa:",
    telebirrStep3: "3. Yaadannoo (Receipt Ref) irratti maqaa keessan guutuu barreessaa:",
    telebirrInstructionHelper: "Erga kaffaltanii booda, lakk kaffaltii (Transaction ID) gaditti galchuun daqiiqaa tokkotti CV keessan banachuu dandeessu.",
    transactionInputLabel: "Lakk Kaffaltii TeleBirr (Transaction Ref)",
    confirmPaid: "Kaffaltii Mirkaneessi",
    skipPayment: "Kaffalicha Darbi (Mee yaali)",
    passportPhotoStamp: "Hubachiisa: Suuraan paaspoortii yoo gaafatame qophaa'uu danda'a.",
    coverLetterDraftTitle: "Xalayaa Seensaa (Draft)",
    customizingLetter: "Xalayaa seensaa biyyoota Galaana Arabbaatiif qophaa'e qopheessaa jira...",
    generatedWithLetter: "EthioCV Cover Letter Generator kanaan qophaa'e",
    howToUseHeader: "Qajeelfama Fayyadamaa (How to Use)",
    howToUseSubtitle: "Tarkaanfiiwwan salphaa 5'n CV keessan qopheessaa",
    howToUseStep1: "1. Keeyyata Filadhaa: Biyya Galaana Arabbaa (GCC) fi gosa hojii keessan filadhaa.",
    howToUseStep2: "2. Odeeffannoo Guutaa: Odeeffannoo dhuunfaa, muuxannoo hojii, barnootaa fi dandeettiiwwan keessan guutaa.",
    howToUseStep3: "3. GCC Advisor: 'GCC Advisor' cuqaasuun hojii keessan gara Ingiliffaa professional-tti akka jijjiiru taassisaa.",
    howToUseStep4: "4. Advisor Wajjin Dubbadha: Afaan filataniin gargaaraa wajjin haasa'uun gorsa dabalataa argadhaa.",
    howToUseStep5: "5. Banaatii Buufadhaa: Kaffaltii mirkaneessuun PDF qulqulluu fi JSON gargar baasaa buufadhaa.",
    hideInstructions: "Qajeelfama Dhoksi",
    showInstructions: "Qajeelfama Agarsiisi"
  },
  Somali: {
    subtitle: "Soo saarida CV Ingiriis ah oo tayo leh iyo warqadda faahfaahinta musharaxa ee wadamada Khaliijka (GCC)",
    premiumUnlocked: "PREMIUM MA FURAN YAHAY",
    unlockCost: "70 BIRR KU FUR",
    step1Header: "1. Dooro Dalka iyo Shaqada Aad Rabto (Choose Target)",
    gccDestination: "Dalka Khaliijka ee Bartilmaameedka ah",
    jobCategory: "Nooca Shaqada",
    otherJobPlaceholder: "Haddii kale / halkan ku qor",
    step2Header: "2. Buuxi Macluumaadka CV-ga (Populate CV)",
    applyChanges: "Cusbooneysii isbedelada",
    profileDobTab: "Macluumaadka Shaqsiga (Profile & DOB)",
    jobsTab: "Khibradaha Shaqo (Jobs)",
    studyTab: "Waxbarashada (Study)",
    skillsTab: "Xirfadaha (Skills)",
    fullNameLabel: "Magaca oo Buuxa (Sida Baasaboorka)",
    dobLabel: "Taariikhda dhalashada",
    phoneLabel: "Nambarka Taleefanka",
    emailLabel: "Imeelka (Ikhtiyaari)",
    passportLabel: "Xaaladda Baasaboorka / Taariikhda dhicitaanka",
    currentCityLabel: "Magaalada Hadda (Ethiopia)",
    maritalLabel: "Xaaladda Guurka",
    religionLabel: "Diinta (Ikhtiyaari u ah Khaliijka)",
    fitnessLabel: "Xaalada Caafimaadka iyo Jirka",
    fitnessHelper: "💡 Codsadeyaasha caafimaadka qaba ayay muhiimad siiyaan loo shaqeeyayaasha Khaliijka.",
    addedExperience: "Khibradaha lagu daray",
    addPastExperience: "Ku dar Khibrad Shaqo",
    jobTitlePlaceholder: "Nooca shaqada (Tusaale: Darawal)",
    employerPlaceholder: "Shirkadii hore / Magaca Loo-shaqeeyaha",
    locationPlaceholder: "Goobta (Tusaale: Addis Ababa)",
    datesPlaceholder: "Taariikhda (Tusaale: 2021 - 2023)",
    dutiesPlaceholder: "Waajibaadka shaqada (sariir kasta ku qor xariiq)",
    dutiesHelper: "Kala saar xariiq kasta. Gemini AI ayaa u qaabeyn doona si sax ah.",
    addToCv: "Ku dar CV-ga",
    addedEducation: "Waxbarashada Lagu Daray",
    addEducationHeading: "Ku dar Shahaado ama Aqoonsi",
    certificatePlaceholder: "Shahaadada/Heerka (Tusaale: Dugsiga Sare)",
    gradYearPlaceholder: "Sannadkii Qalin-jabinta",
    schoolPlaceholder: "Magaca Dugsiga ama Jaamacadda",
    addStudy: "Ku dar Waxbarasho",
    languagesLabel: "Luuqadaha (ku kala saar kooma)",
    specialSkillsLabel: "Xirfadaha Gaarka ah (ku kala saar kooma)",
    licenseLabel: "Xaaladda Shatiga Darawalnimada",
    referencesLabel: "Warqadaha tixraaca (References)",
    renderLocally: "Halkan ku cusbooneysii",
    aiOptimize: "La-taliyaha GCC AI",
    optimizing: "Waa la cusbooneysiinayaa...",
    advisorHeader: "La-taliyaha (Interactive Advisor)",
    advisorHelper: "Wuxuu ku hadlaa luuqadaada",
    chatPlaceholder: "Ku qor faahfaahinta shaqadaada halkan...",
    canvasHeader: "Muuqaalka CV-ga (Interactive CV Canvas)",
    canvasHelper: "Isbeddelka CV-ga wuxuu ka muuqanayaa halkan",
    attachLetter: "Ku dar Warqadda Codsiga (+50 Birr)",
    removeLetter: "Ka saar warqadda",
    customizeLetter: "Hagaaji warqadda",
    watermarkText: "⚠️ Muuqalka Tijaabada ah — bixi 70 Birr si aad u rartid ⚠️",
    pdfLocked: "Nuqulka saxda ah waa xiran yahay",
    pdfLockedHelper: "CV-gaaga Ingiriisiga ah waxaa loo hagaajiyay si waafaqsan shuruucda wadamada Khaliijka. Fure hadda si aad u hesho nuqul nadiif ah.",
    instantVerify: "Xaqiiji Kaffaladda Fur",
    unlockedSuccess: "✨ CV waa la furay",
    unlockedHelper: "CV qalabaysan oo u diyaar ah daabacaad.",
    copyJson: "Nuqul JSON",
    printPdf: "Soo degso PDF",
    paymentDetailsTitle: "📱 Macluumaadka TeleBirr",
    confirmPaidButton: "Xaqiiji Bixinta",
    receiptCodeLabel: "Geli Tixraaca TeleBirr",
    skipPaymentTest: "Ka bood Kaffaladda",
    smartGuide: "Talooyinka AI:",
    verifyingReceipt: "Waa la xaqiijinayaa...",
    unlockHeader: "Fure CV iyo Warqadda",
    paymentDue: "Wadarta Guud:",
    typing: "Qorayaa...",
    unlockCvFormatHelper: "Hel qaab PDF oo nadiif ah oo diyaar u ah daabacaad iyo JSON caadi ah jid kasta oo lacag la'aan ah.",
    priceTitle: "CV Ingiriisi ah oo loogu talagalay Khaliijka:",
    priceLetterTitle: "Warqadda Codsiga (Dheeraad):",
    totalDue: "Wadarta Guud ee Kaffaladda:",
    telebirrStep1: "1. Fur app-kaaga telebirr",
    telebirrStep2: "2. Ku dir kaffaladda saxda ah nambarkan hoose:",
    telebirrStep3: "3. Ku qor magacaaga buuxa meesha farriinta (Receipt Ref):",
    telebirrInstructionHelper: "Markaad bixiso kaffaladda, waxaad isla markiiba furi kartaa CV-gaaga adoo geliya nambarka tixraaca (Transaction ID).",
    transactionInputLabel: "Tixraaca Kaffaladda TeleBirr (Transaction Ref)",
    confirmPaid: "Xaqiiji Kaffaladda",
    skipPayment: "Ka bood Kaffaladda (Tijaabo)",
    passportPhotoStamp: "Fadlan ogow: Sawirka Baasaboorka waa la diyaarin karaa haddii loo baahdo.",
    coverLetterDraftTitle: "Warqadda Codsiga (Qabyo)",
    customizingLetter: "Warqad ku habboon wadamada Khaliijka ayaa la diyaarinayaa...",
    generatedWithLetter: "Waxaa soo diyaariyay EthioCV Cover Letter Generator",
    howToUseHeader: "Hagaajinta Isticmaalka (How to Use)",
    howToUseSubtitle: "U diyaari CV-gaaga si xirfadaysan 5 tallaabo oo fudud",
    howToUseStep1: "1. Dooro Waddanka: Dooro waddanka Khaliijka ee aad u socoto iyo qaybta shaqadaada.",
    howToUseStep2: "2. Geli Macluumaadka: Ku dar Macluumaadka Gaarka ah, Khibradda, Waxbarashada, iyo Xirfadaha.",
    howToUseStep3: "3. GCC Advisor: Guji 'GCC Advisor' si uu ugu beddelo CV-gaaga Ingiriis xirfadaysan.",
    howToUseStep4: "4. Kala Sheekayso Advisor: Isticmaal qaybta wada sheekaysiga hoose si aad u hesho talooyin luuqadaada ah.",
    howToUseStep5: "5. Fure oo Soo Deji: Ku bixi kaffaladda si aad u soo dejiso PDF nadiif ah ama u koobiyeyso JSON.",
    hideInstructions: "Qari Tilmaamaha",
    showInstructions: "Muuji Tilmaamaha"
  },
  Tigrinya: {
    subtitle: "ንኢትዮጵያውያን ስራሕ ተደለይቲ ናብ ሃገራት ወሽመጥ ዓረብ (GCC) ዝሕግዝ ፕሮፌሽናል እንግሊዝኛ ሲቪን ሽፋን ደብዳቤን መመንጨዊ",
    premiumUnlocked: "ፕሪሚየም ተኸፊቱ እዩ",
    unlockCost: "ንመኽፋት 70 ብር",
    step1Header: "1. መድረኽ ሃገርን ዝደለይዎ ዓይነት ስራሕን ይምረጹ (Choose Target)",
    gccDestination: "መድረኽ ሃገር ወሽመጥ ዓረብ (GCC)",
    jobCategory: "ዓይነት ስራሕ",
    otherJobPlaceholder: "ካልእ እንተኾይኑ / ኣብዚ ጽሓፉ",
    step2Header: "2. ናይ ሲቪ ሓበሬታታት ይመልኡ (Populate CV)",
    applyChanges: "ን can ክርኣይ ኣደስ",
    profileDobTab: "ውልቀ መገለጺ (Profile & DOB)",
    jobsTab: "ናይ ስራሕ ልምዲ (Jobs)",
    studyTab: "ትምህርቲ (Study)",
    skillsTab: "ክእለታት (Skills)",
    fullNameLabel: "ምሉእ ስም (ከምቲ ኣብ ፓስፖርት ዘሎ)",
    dobLabel: "ዕለት ልደት",
    phoneLabel: "ቁጽሪ ተሌፎን",
    emailLabel: "ኢመይል (ኣማራጺ)",
    passportLabel: "ኩነታት ፓስፖርት / መወዳእታ ዕለት",
    currentCityLabel: "ሕጂ ዝነብሩሉ ከተማ (ኢትዮጵያ)",
    maritalLabel: "ኩነታት መውስቦ",
    religionLabel: "ሃይማኖት (ንሃገራት ዓረብ ኣማራጺ)",
    fitnessLabel: "ናይ ኣካል ብቕዓትን ጥዕናን",
    fitnessHelper: "💡 ቀጠርቲ ሃገራት ዓረብ ንጥዕናን የአካል ብቕዓትን ዓብዪ ቆላሕታ ይህቡ።",
    addedExperience: "ዝተውስኹ ናይ ስራሕ ልምድታት",
    addPastExperience: "ናይ ስራሕ ልምዲ ወስኽ",
    jobTitlePlaceholder: "ዓይነት ስራሕ (ንኣብነት፡ ዘዋሪ)",
    employerPlaceholder: "ናይ ቀደም ኣስራሒ / ስም ኩባንያ",
    locationPlaceholder: "ቦታ (ንኣብነት፡ ኣዲስ ኣበባ)",
    datesPlaceholder: "ናይ ስራሕ ዓመታት (ንኣብነት፡ 2021 - 2023)",
    dutiesPlaceholder: "ዝርዝር ስራሓት (ኣብ ነፍሲ ወከፍ መስመር ሓደ)",
    dutiesHelper: "ኣብ ነፍሲ ወከፍ መስመር ፈላልይዎ። ጀሚኒ AI ብጽቡቕ እንግሊዝኛ ክሰርዓልኩም እዩ።",
    addToCv: "ናብ ሲቪ ወስኽ",
    addedEducation: "ዝተወሰኹ ናይ ትምህርቲ ሓበሬታታት",
    addEducationHeading: "ትምህርቲ ወይ ምስክር ወረቐት ወስኽ",
    certificatePlaceholder: "ምስክር ወረቐት/ዲግሪ (ንኣብነት፡ ናይ 10/12 ክፍል መወዳእታ)",
    gradYearPlaceholder: "ዝተመረቀሉ ዓመት",
    schoolPlaceholder: "ስም ቤት ትምህርቲ / ትካል",
    addStudy: "ትምህርቲ ወስኽ",
    languagesLabel: "ዝዛረብዎም ቋንቋታት (ብኮማ ዝተፈላለዩ)",
    specialSkillsLabel: "ፍሉይ ክእለታት (ብኮማ ዝተፈላለዩ)",
    licenseLabel: "ኩነታት መንጃ ፍቓድ",
    referencesLabel: "ናይ መወከሲ ሓበሬታ (References)",
    renderLocally: "ሓበሬታታት ኣደስ",
    aiOptimize: "ብሓጋዚ ኽፈት",
    optimizing: "ኣብ ምምሕያሽ...",
    advisorHeader: "ሓጋዚ (Interactive Advisor)",
    advisorHelper: "ብዝመረጽዎ ቋንቋ ይዛረብ",
    chatPlaceholder: "ብዛዕባ ስራሕኩም ወይ ስልጠናኹም ጽሓፉ...",
    canvasHeader: "ናይ ሲቪ መርኣዪ ገጽ (Interactive CV Canvas)",
    canvasHelper: "ናይ ሲቪ ለውጢ ብቐጥታ ኣብዚ ክርአ ይኽእል",
    attachLetter: "ሽፋን ደብዳቤ ወስኽ (+50 ብር)",
    removeLetter: "ደብዳቤ ኣውጽእ",
    customizeLetter: "ደብዳቤ ኣመሓይሽ",
    watermarkText: "⚠️ ናይ ፈተነ ጥራይ — ምሉእ ንምውራድ 70 ብር ይኽፈሉ ⚠️",
    pdfLocked: "ምሉእ ናይ PDF ኮፒ ተዓጽዩ እዩ",
    pdfLockedHelper: "ናይ እንግሊዝኛ ሲቪኹም ከም ጠለብ ሃገራት ዓረብ ተዳልዩ እዩ። ሕጂ ክፈቱ እሞ ጽፉፍ ፒዲኤፍ (PDF) ረኽቡ።",
    instantVerify: "ክፍሊት ኣረጋግጽ ቁልፊ ኽፈት",
    unlockedSuccess: "✨ ሲቪ ብዓወት ተኸፊቱ እዩ",
    unlockedHelper: "ንምሕታም ዝተደላደለ ጽፉፍ ሲቪ።",
    copyJson: "JSON ቅዳሕ",
    printPdf: "PDF ኣውርድ",
    paymentDetailsTitle: "📱 ናይ ቴሌብር ክፍሊት ሓበሬታ",
    confirmPaidButton: "ከፊለ ኣረጋግጽ",
    receiptCodeLabel: "ናይ ቴሌብር ቁጽሪ ክፍሊት (Ref Number) ጽሓፉ",
    skipPaymentTest: "ክፍሊት ሕለፎ",
    smartGuide: "ናይ ምኽሪ:",
    verifyingReceipt: "የረጋግጽ ኣሎ...",
    unlockHeader: "ሲቪን ሽፋን ደብዳቤን ክፈት",
    paymentDue: "ምሉእ ክፍሊት:",
    typing: "ጽሕፈት ላይ...",
    unlockCvFormatHelper: "ንምሕታም ዝኸውን ጽፉፍ ፒዲኤፍ (PDF) ኣቀማምጣን ኮፒ ዝግበር ጄሰን (JSON) ረኽቡ።",
    priceTitle: "ናይ ሃገራት ወሽመጥ ዓረብ (GCC) ፍሉይ ሲቪ:",
    priceLetterTitle: "ሽፋን ደብዳቤ መተሓሓዚ (ተወሳኺ)፦",
    totalDue: "ጠቕላላ ዝኽፈል ክፍሊት፦",
    telebirrStep1: "1. ናይ ቴሌብር (telebirr) ተንቀሳቓሲ መተግበሪኹም ክፈቱ",
    telebirrStep2: "2. ነዚ ዝስዕብ ቁጽሪ ተሌፎን ተጠቂምኩም ትክክለኛ ክፍሊት ስደዱ፦",
    telebirrStep3: "3. ኣብ መዘኻኸሪ (Receipt Ref) ምሉእ ስምኩም ጽሓፉ፦",
    telebirrInstructionHelper: "ክፍሊት ምስ ፈጸምኩም፣ ናይቲ ዝተዓወተ ክፍሊት መለለይ (Transaction ID) ብምእታው ሲቪኹም ብቕጽበት ክትከፍቱ ትኽእሉ ኢኹም፤",
    transactionInputLabel: "ናይ ቴሌብር ክፍሊት መረጋገጺ ቁጽሪ (Transaction Ref)",
    confirmPaid: "ከፊለ ኣረጋግጽ",
    skipPayment: "ክፍሊት ሕለፎ (ንፈተነ)",
    passportPhotoStamp: "መተሓሳሰቢ፦ ምስሊ ፓስፖርት እንተድኣ ተሓቲቱ ክዳሎ ይኽእል እዩ",
    coverLetterDraftTitle: "ሽፋን ደብዳቤ (ረቂቕ)",
    customizingLetter: "ንሃገራት ወሽመጥ ዓረብ ዝተዳለወ ሽፋን ደብዳቤ የዳልው ኣሎ...",
    generatedWithLetter: "በኢትዮሲቪ ሽፋን ደብዳቤ መመንጨዊ ዝተዳለወ",
    howToUseHeader: "መምርሒ ኣጠቓቕማ (How to Use)",
    howToUseSubtitle: "ብ 5 ቀለልቲ ስጉምትታት ፍሉይ እንግሊዝኛ ሲቪ የዳልዉ",
    howToUseStep1: "1. ዕላማ የነጽሩ፦ መጀመርታ ዝኸዱላ ሃገረ ወሽመጥ ዓረብ (GCC)ን ናይ ስራሕ ዓውድን ይምረጡ።",
    howToUseStep2: "2. ሓበሬታ ይምልኡ፦ ናይ ውልቀ፣ ተመኩሮ ስራሕ፣ ትምህርትን ክህሎትን ሓበሬታታት ኣብቲ ቅጺ የእትዉ።",
    howToUseStep3: "3. ብ GCC Advisor ኣመሓይሹ፦ 'GCC Advisor' ጠዊቕኩም ንሲቪኹም ናብ ፕሮፌሽናል እንግሊዝኛ ብሉጽ ክገብሮ ይግበሩ።",
    howToUseStep4: "4. ምስ ኣማኻሪ ይማኸሩ፦ በቲ ዝመረጽክምዎ ቋንቋ ምስቲ ኣማኻሪ ብምጽሓፍ ዝለዓለ ምኽርታት ርኸቡ።",
    howToUseStep5: "5. ክፈቱን ኣውርዱን፦ ክፍሊት ብምፍጻም ጽሬቱ ዝሓለወ ፒዲኤፍ (PDF) ኣውርዱን ጄሰንን ቅድሕቲ ግበሩ።",
    hideInstructions: "መምርሒ ሓቢእ",
    showInstructions: "መምርሒ ኣርኢ"
  },
  English: {
    subtitle: "Professional English CV & Cover letter generator tailored for Ethiopian applicants",
    premiumUnlocked: "PREMIUM UNLOCKED",
    unlockCost: "70 BIRR TO UNLOCK",
    step1Header: "1. Choose target Country & Desired Job",
    gccDestination: "GCC Destination Target",
    jobCategory: "Job Category",
    otherJobPlaceholder: "If \"Other\" / Enter Custom",
    step2Header: "2. Populate CV sections",
    applyChanges: "APPLY CHANGES",
    profileDobTab: "Profile & DOB",
    jobsTab: "Jobs",
    studyTab: "Study",
    skillsTab: "Skills",
    fullNameLabel: "Full Name (As in Passport)",
    dobLabel: "Date of Birth",
    phoneLabel: "Phone Number",
    emailLabel: "Email address (Optional)",
    passportLabel: "Passport Validity / Status",
    currentCityLabel: "Current City (Ethiopia)",
    maritalLabel: "Marital Status",
    religionLabel: "Religion (Optional for Gulf)",
    fitnessLabel: "Physical Fitness / Health Statement",
    fitnessHelper: "💡 GCC employers deeply prioritize candidate fitness remarks for labor & support tasks.",
    addedExperience: "Added Job Experience",
    addPastExperience: "Add Past Job Experience",
    jobTitlePlaceholder: "Job Title (e.g. Driver)",
    employerPlaceholder: "Employer / Company Name",
    locationPlaceholder: "Location (e.g. Addis Ababa)",
    datesPlaceholder: "Dates (e.g. 2021 - 2023)",
    dutiesPlaceholder: "Bullet duties (one line each)",
    dutiesHelper: "Separated by separate lines. Gemini will automatically rewrite them into action verbs afterwards.",
    addToCv: "ADD TO CV",
    addedEducation: "Added Education",
    addEducationHeading: "Add Education / Certification",
    certificatePlaceholder: "Certificate/Degree (e.g. Secondary Certificate)",
    gradYearPlaceholder: "Grad Year",
    schoolPlaceholder: "Institution / School Name",
    addStudy: "ADD STUDY",
    languagesLabel: "Languages Spoken (comma-separated)",
    specialSkillsLabel: "Specialized Skills / Keywords (comma-separated)",
    licenseLabel: "Driving License Status",
    referencesLabel: "References Text",
    renderLocally: "Render locally",
    aiOptimize: "GCC Advisor",
    optimizing: "Optimizing Gcc...",
    advisorHeader: "Interactive Advisor",
    advisorHelper: "Speaks your active language",
    chatPlaceholder: "Give details about your work or training...",
    canvasHeader: "Interactive CV Canvas",
    canvasHelper: "Live preview update reflects instantly",
    attachLetter: "Attach Cover Letter (+50 Birr)",
    removeLetter: "Remove letter",
    customizeLetter: "Customize Letter",
    watermarkText: "⚠️ Watermarked Preview — Pay 70 Birr to Unlock pristine layout ⚠️",
    pdfLocked: "Pristine PDF Copy Locked",
    pdfLockedHelper: "Your English CV is perfectly formatted by GCC HR guidelines. Unlock now to instantly view clean COPY, PRINT, and PDF-Optimized layout.",
    instantVerify: "Instant Premium Verification",
    unlockedSuccess: "✨ Premium CV Unlocked & Verified",
    unlockedHelper: "Clean copy & layout optimized for direct use / print.",
    copyJson: "Copy JSON",
    printPdf: "Print PDF",
    paymentDetailsTitle: "📱 Payment Details (ቀጥተኛ ክፍያ)",
    confirmPaidButton: "Confirm Paid",
    receiptCodeLabel: "TeleBirr Transaction Ref or Receipt code (e.g. TX-817294)",
    skipPaymentTest: "Skip Payment",
    smartGuide: "Smart Guide:",
    verifyingReceipt: "Verifying Receipt...",
    unlockHeader: "Unlock Pristine GCC CV Format",
    paymentDue: "Total Amount Due:",
    typing: "Advisor typing...",
    unlockCvFormatHelper: "Get premium access to directly copy clean JSON data or print-optimized PDF outputs with zero watermarks.",
    priceTitle: "Professional GCC Standard English CV:",
    priceLetterTitle: "Tailored Cover Letter Attachment (Extra):",
    totalDue: "Total Amount Payable:",
    telebirrStep1: "1. Open your telebirr mobile application",
    telebirrStep2: "2. Remit the exact amount to the following merchant/phone number:",
    telebirrStep3: "3. Enter your full passport name in the remarks fields (Receipt Ref):",
    telebirrInstructionHelper: "Once you make the payment, you can instantly unlock your premium format by adding your Transaction ID above.",
    transactionInputLabel: "TeleBirr Transaction ID (Receipt Reference)",
    confirmPaid: "Confirm Payment Sent",
    skipPayment: "Skip Payment (Sandbox)",
    passportPhotoStamp: "Note: Passport size photo can be attached if requested.",
    coverLetterDraftTitle: "Cover Letter (Draft)",
    customizingLetter: "We are crafting a highly professional cover letter optimized for GCC employers...",
    generatedWithLetter: "Prepared with EthioCV Cover Letter Generator",
    howToUseHeader: "Quick Instructions (How to Use)",
    howToUseSubtitle: "Create your professional Gulf-ready CV and Cover Letter in 5 simple steps",
    howToUseStep1: "1. Target GCC & Role: Select your target Arab Gulf country (Saudi, UAE, Qatar, etc.) and job category.",
    howToUseStep2: "2. Populate CV Data: Fill in passport details, study certificates, work years, and job duties in the tabs.",
    howToUseStep3: "3. Run Advisor Optimization: Click 'GCC Advisor'. Gemini will translate and polish all details into professional, HR-grade English.",
    howToUseStep4: "4. Consult Advisor: Chat with the Interactive Advisor in your native language (Amharic, Oromo, etc.) at any time.",
    howToUseStep5: "5. Unlock & Download: Sandbox/telebirr pay to export watermarked CVs instantly to gorgeous clean PDF printouts.",
    hideInstructions: "Hide Guide",
    showInstructions: "Show Guide"
  }
};

const JOB_TRANSLATIONS: Record<SelectedLanguage, Record<string, string>> = {
  Amharic: {
    security: "የጥበቃ ሠራተኛ (Security Guard)",
    driver: "አሽከርካሪ / ሾፌር (Driver)",
    nurse: "ነርስ / የሕክምና ረዳት (Nurse)",
    accountant: "ሒሳብ ሹም / አካውንታንት (Accountant)",
    sales: "የሽያጭ ተወካይ / ሱቅ ሽያጭ (Sales Representative)",
    cleaner: "የጽዳት አካል / ክሊነር (Cleaner)",
    construction: "የኮንስትራክሽን ግንባታ ረዳት (Construction)",
    electrician: "ኤሌክትሪሻን / የኤሌክትሪክ ባለሙያ (Electrician)",
    plumber: "ቧንቧ ሠራተኛ / ፕላምበር (Plumber)",
    cook: "ዋና ምግብ አብሳይ / ረዳት (Cook/Chef Assistant)",
    hospitality: "የሆቴል እና ሆስፒታሊቲ ሠራተኛ (Hotel & Hospitality)",
    domestic: "የቤት ሠራተኛ / ሞግዚት (Domestic Helper)",
    it: "የአይቲ እና ኮምፒውተር ቴክኒሻን (IT Tech)",
    teacher: "የመጀመሪያ ደረጃ መምህር (Primary Teacher)",
    other: "ሌላ ልዩ የሙያ ዘርፍ (Other)"
  },
  Oromo: {
    security: "Eegduu / Wardiyyaa (Security Guard)",
    driver: "Konkolaachisaa (Driver)",
    nurse: "Narsi / Gargaaraa Yaalaa (Nurse)",
    accountant: "Herreegaa (Accountant)",
    sales: "Daldalaa / Gurgurtaan Maamilootaa (Sales Rep)",
    cleaner: "Qulqulleessituu / Cleaner (Cleaner)",
    construction: "Hojjetaa Ijaarsaa (Construction)",
    electrician: "Elektiriishinii / Hayyuu Elektirikii (Electrician)",
    plumber: "Hojjetaa Boombaa (Plumber)",
    cook: "Kookii / Gargaaraa Kookii (Cook/Chef)",
    hospitality: "Hojjetaa Hoteelaa (Hospitality)",
    domestic: "Hojjetaa Manaa / Housekeeper (Domestic Helper)",
    it: "Teknishaan Kompiutaraa (IT)",
    teacher: "Barsiisaa Sadarkaa Tokkoffaa (Teacher)",
    other: "Kan Biroo (Other)"
  },
  Somali: {
    security: "Waardiyaha (Security Guard)",
    driver: "Darawal (Driver)",
    nurse: "Kalkaaliye Caafimaad (Nurse)",
    accountant: "Xisaabiye (Accountant)",
    sales: "Wakiilka Iibka (Sales)",
    cleaner: "Cadeeye / Nadiifiye (Cleaner)",
    construction: "Shaqaalaha Dhismaha (Construction)",
    electrician: "Koronto yaqaan (Electrician)",
    plumber: "Tuubiste (Plumber)",
    cook: "Kugga / Caawiyaha Cuntada (Cook)",
    hospitality: "Shaqaalaha Hudheelka (Hospitality)",
    domestic: "Kaaliyaha Guriga / Adeege (Domestic Helper)",
    it: "Farsamada IT (IT Tech)",
    teacher: "Macalinka Dugsiga Hoose (Teacher)",
    other: "Shaqo Kale (Other)"
  },
  Tigrinya: {
    security: "ሓላው ህንጻ / ጥበቃ (Security Guard)",
    driver: "መዘውር / ሾፌር (Driver)",
    nurse: "ነርስ / ሓጋዚ ሕክምና (Nurse)",
    accountant: "ሒሳብ ተቖጻጻሪ / አካውንታንት (Accountant)",
    sales: "ወኪል መሸጣ (Sales)",
    cleaner: "ሠራሕተኛ ጽሬት / ክሊነር (Cleaner)",
    construction: "ሓጋዚ ህንጻ / ኮንስትራክሽን (Construction)",
    electrician: "ኤሌክትሪሻን (Electrician)",
    plumber: "ፕላምበር / ሰራሕተኛ ቧንቧ (Plumber)",
    cook: "ክሽነ / ሓጋዚ ኮኪ (Cook)",
    hospitality: "ሰራሕተኛ ሆቴል (Hospitality)",
    domestic: "ሰራሕተኛ ገዛ (Domestic Helper)",
    it: "ባለሙያ ኮምፒውተር / IT (IT)",
    teacher: "መምህር መባእታ ደረጃ (Teacher)",
    other: "ካልእ ፍሉይ ሞያ (Other)"
  },
  English: {
    security: "Security Guard (حارس أمن)",
    driver: "Driver (Light / Heavy Cargo) (سائق)",
    nurse: "Staff Nurse / Medical Assistant (ممرض)",
    accountant: "Accountant (محاسب)",
    sales: "Sales Representative / Retail (مندوب مبيعات)",
    cleaner: "Professional Cleaner / Custodian (عامل نظافة)",
    construction: "Construction Support Specialist (عامل بناء)",
    electrician: "Electrician (كهربائي)",
    plumber: "Plumber (سباك)",
    cook: "Head Cook / Chef Assistant (طباخ)",
    hospitality: "Hotel & Hospitality Staff (موظፍ فندق)",
    domestic: "Domestic Helper / Housekeeper (عاملة منزلية)",
    it: "IT & Computer Technician (تقنية معلومات)",
    teacher: "Primary School Teacher (مدرس)",
    other: "Other Specialized Worker (عامل متخصص)"
  }
};

const getTranslatedJobTitle = (jobId: string, lang: SelectedLanguage): string => {
  return JOB_TRANSLATIONS[lang]?.[jobId] || JOB_TRANSLATIONS.English[jobId] || jobId;
};

export default function App() {
  // General App configuration
  const [selectedLanguage, setSelectedLanguage] = useState<SelectedLanguage>('Amharic');
  const [showHowToUse, setShowHowToUse] = useState<boolean>(true);
  const t = (key: string): string => {
    return TRANSLATIONS[selectedLanguage]?.[key] || TRANSLATIONS.English[key] || key;
  };
  const [targetCountry, setTargetCountry] = useState<GccCountry>('saudi');
  const [targetJobId, setTargetJobId] = useState<string>('security');
  const [customJobTitle, setCustomJobTitle] = useState<string>('');
  const [wantsCoverLetter, setWantsCoverLetter] = useState<boolean>(false);
  
  // Custom cover letter parameters
  const [coverLetterCompany, setCoverLetterCompany] = useState<string>('Zamil Security Group');
  const [coverLetterTitle, setCoverLetterTitle] = useState<string>('Lead Security Guard / Assets Protection Officer');

  // Form builder data states (Starts with a beautiful fully filled example based on standard security roles)
  const [fullName, setFullName] = useState<string>(DEFAULT_CV_STATE.personalInfo.fullName);
  const [dob, setDob] = useState<string>(DEFAULT_CV_STATE.personalInfo.dateOfBirth);
  const [maritalStatus, setMaritalStatus] = useState<string>(DEFAULT_CV_STATE.personalInfo.maritalStatus);
  const [phone, setPhone] = useState<string>(DEFAULT_CV_STATE.personalInfo.phone);
  const [email, setEmail] = useState<string>(DEFAULT_CV_STATE.personalInfo.email);
  const [passportStatus, setPassportStatus] = useState<string>(DEFAULT_CV_STATE.personalInfo.passportStatus);
  const [religion, setReligion] = useState<string>(DEFAULT_CV_STATE.personalInfo.religion || 'Christian');
  const [currentCity, setCurrentCity] = useState<string>(DEFAULT_CV_STATE.personalInfo.currentCity || 'Addis Ababa');
  const [healthStatement, setHealthStatement] = useState<string>(DEFAULT_CV_STATE.personalInfo.healthStatement);

  // Lists: Work experience & Education
  const [workHistory, setWorkHistory] = useState<WorkExperience[]>(DEFAULT_CV_STATE.workExperience);
  const [educationHistory, setEducationHistory] = useState<Education[]>(DEFAULT_CV_STATE.education);

  // Raw inputs for adding new entries
  const [newJobTitle, setNewJobTitle] = useState('');
  const [newEmployer, setNewEmployer] = useState('');
  const [newJobLocation, setNewJobLocation] = useState('');
  const [newJobDates, setNewJobDates] = useState('');
  const [newJobBullets, setNewJobBullets] = useState('');

  const [newDegree, setNewDegree] = useState('');
  const [newSchool, setNewSchool] = useState('');
  const [newGradYear, setNewGradYear] = useState('');

  // Skills
  const [skillsLanguages, setSkillsLanguages] = useState<string>(DEFAULT_CV_STATE.skills.languages.join(', '));
  const [skillsTechnical, setSkillsTechnical] = useState<string>(DEFAULT_CV_STATE.skills.technicalOrSpecial.join(', '));
  const [skillsDriving, setSkillsDriving] = useState<string>(DEFAULT_CV_STATE.skills.drivingLicense);
  const [referencesText, setReferencesText] = useState<string>(DEFAULT_CV_STATE.references);

  // Built CV state compiled from Gemini or locally
  const [generatedCv, setGeneratedCv] = useState<CvSchema>(DEFAULT_CV_STATE);
  const [generatedCoverLetter, setGeneratedCoverLetter] = useState<{subject: string, content: string} | null>(null);

  // States for server status and locks
  const [isPlayingAdvisor, setIsPlayingAdvisor] = useState(false);
  const [isGeneratingCv, setIsGeneratingCv] = useState(false);
  const [isGeneratingCoverLetter, setIsGeneratingCoverLetter] = useState(false);
  const [aiTip, setAiTip] = useState<string>('Saudi Arabia requires explicit focus on shift readiness and iqama pre-check.');

  // Simulated Payment status
  const [isPaid, setIsPaid] = useState<boolean>(false);
  const [transactionCode, setTransactionCode] = useState<string>('');
  const [paymentError, setPaymentError] = useState<string>('');
  const [paymentUploading, setPaymentUploading] = useState<boolean>(false);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);

  // Counselor Advisor Chat variables
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState<string>('');
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Success indicator message toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Current selected interactive navigation tab inside builder
  const [activeFormTab, setActiveFormTab] = useState<'profile' | 'education' | 'experience' | 'skills'>('profile');

  // Triggered on country or job category changes to provide immediate helpful advisory tips on bottom of screen
  useEffect(() => {
    const selectedGcc = GCC_COUNTRIES.find(c => c.id === targetCountry);
    const selectedJob = JOB_CATEGORIES.find(j => j.id === targetJobId);
    if (selectedGcc && selectedJob) {
      setAiTip(`Optimizing profile for "${selectedJob.titleEn}" in ${selectedGcc.nameEn}. ${selectedGcc.description}`);
    }
  }, [targetCountry, targetJobId]);

  // Initial advisor greeting
  useEffect(() => {
    const currentGreetings = CHAT_GREETINGS[selectedLanguage] || CHAT_GREETINGS.Amharic;
    setChatMessages([
      {
        id: 'welcome',
        sender: 'advisor',
        text: `${currentGreetings.greeting}\n\n${currentGreetings.guidance}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [selectedLanguage]);

  // Scroll advisor chat to bottom when message arrives
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleDownloadPdf = () => {
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const primaryColor = [15, 23, 42]; // Slate 900
      const secondaryColor = [100, 116, 139]; // Slate 500
      const bodyColor = [51, 65, 85]; // Slate 700

      let currentY = 20;
      const leftMargin = 20;
      const rightMargin = 190;
      const contentWidth = 170;

      const ensureSpace = (heightNeeded: number) => {
        if (currentY + heightNeeded > 275) {
          doc.addPage();
          currentY = 20;
          return true;
        }
        return false;
      };

      const drawSectionHeader = (title: string) => {
        ensureSpace(12);
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text(title.toUpperCase(), leftMargin, currentY);
        currentY += 2;
        doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.setLineWidth(0.3);
        doc.line(leftMargin, currentY, rightMargin, currentY);
        currentY += 5;
      };

      // --- DOCUMENT HEADER ---
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(20);
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text(fullName.toUpperCase() || 'ABABE BEKELE TADESSE', 105, currentY, { align: 'center' });
      currentY += 7;

      const activeJobTitle = JOB_CATEGORIES.find(j => j.id === targetJobId)?.titleEn || customJobTitle || "Professional Security Warden";
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text(activeJobTitle.toUpperCase(), 105, currentY, { align: 'center' });
      currentY += 6;

      // Contact Line
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
      const contactInfo = `${phone || '+251 912 345678'}   |   ${email || 'ababe.bekele@outlook.com'}   |   ${currentCity || 'Addis Ababa'}, Ethiopia`;
      doc.text(contactInfo, 105, currentY, { align: 'center' });
      currentY += 8;

      // Divider
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.5);
      doc.line(leftMargin, currentY, rightMargin, currentY);
      currentY += 8;

      // --- OBJECTIVE ---
      drawSectionHeader('Professional Objective');
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
      const objText = generatedCv.professionalObjective || `Dedicated professional seeking employment in ${targetCountry}. Equipped with high reliability, work ethic, and rapid adaptability.`;
      const splitObj = doc.splitTextToSize(objText, contentWidth);
      splitObj.forEach((line: string) => {
        ensureSpace(4.5);
        doc.text(line, leftMargin, currentY);
        currentY += 4.5;
      });
      currentY += 4;

      // --- PERSONAL INFO ---
      drawSectionHeader('Personal Information');
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);

      const itemsLeft = [
        { label: 'Date of Birth:', value: generatedCv.personalInfo.dateOfBirth || dob || '12-Sep-1996' },
        { label: 'Nationality:', value: generatedCv.personalInfo.nationality || 'Ethiopian' },
        { label: 'Marital Status:', value: generatedCv.personalInfo.maritalStatus || maritalStatus || 'Single' },
      ];

      const itemsRight = [
        { label: 'Passport Status:', value: generatedCv.personalInfo.passportStatus || passportStatus || 'Yes, fully valid' },
        { label: 'Visa Readiness:', value: generatedCv.personalInfo.visaStatus || 'Ready to apply / relocate immediately' },
        { label: 'Physical Status:', value: generatedCv.personalInfo.healthStatement || healthStatement || 'Excellent health clearance' },
      ];

      let startY = currentY;
      itemsLeft.forEach(item => {
        ensureSpace(5);
        doc.setFont('Helvetica', 'bold');
        doc.text(item.label, leftMargin, currentY);
        doc.setFont('Helvetica', 'normal');
        doc.text(item.value, leftMargin + 32, currentY);
        currentY += 5;
      });

      let rightY = startY;
      itemsRight.forEach(item => {
        doc.setFont('Helvetica', 'bold');
        doc.text(item.label, 105, rightY);
        doc.setFont('Helvetica', 'normal');
        const wrappedVal = doc.splitTextToSize(item.value, 190 - 140);
        let labelY = rightY;
        wrappedVal.forEach((l: string) => {
          doc.text(l, 138, labelY);
          labelY += 4.5;
        });
        rightY = Math.max(rightY + 5, labelY);
      });

      currentY = Math.max(currentY, rightY) + 5;

      // --- WORK EXPERIENCE ---
      drawSectionHeader('Work Experience');
      if (generatedCv.workExperience.length === 0) {
        doc.setFont('Helvetica', 'italic');
        doc.setFontSize(9);
        doc.text('No work history added.', leftMargin, currentY);
        currentY += 6;
      } else {
        generatedCv.workExperience.forEach((job) => {
          ensureSpace(18);
          // Job Header
          doc.setFont('Helvetica', 'bold');
          doc.setFontSize(9);
          doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
          const employerAndTitle = `${job.jobTitle.toUpperCase()} - ${job.employerName}`;
          doc.text(employerAndTitle, leftMargin, currentY);

          // Date on the right
          doc.setFont('Helvetica', 'bold');
          doc.setFontSize(9);
          doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
          doc.text(job.dateRange, rightMargin, currentY, { align: 'right' });
          currentY += 4;

          // Location
          doc.setFont('Helvetica', 'italic');
          doc.setFontSize(8.5);
          doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
          doc.text(job.location || 'Ethiopia', leftMargin, currentY);
          currentY += 5;

          // Bullet points
          doc.setFont('Helvetica', 'normal');
          doc.setFontSize(9);
          doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
          job.bulletPoints.forEach(bullet => {
            const splitBullet = doc.splitTextToSize(bullet, 164);
            ensureSpace(splitBullet.length * 4.5 + 2);
            doc.text('- ', leftMargin + 2, currentY);
            splitBullet.forEach((l: string, i: number) => {
              doc.text(l, leftMargin + 6, currentY);
              currentY += 4.5;
            });
            currentY += 1;
          });
          currentY += 3;
        });
      }

      // --- EDUCATION ---
      drawSectionHeader('Education & Qualifications');
      if (generatedCv.education.length === 0) {
        doc.setFont('Helvetica', 'italic');
        doc.setFontSize(9);
        doc.text('No formal education context added.', leftMargin, currentY);
        currentY += 6;
      } else {
        generatedCv.education.forEach(edu => {
          ensureSpace(12);
          doc.setFont('Helvetica', 'bold');
          doc.setFontSize(9);
          doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
          doc.text(edu.degreeOrLevel, leftMargin, currentY);

          doc.setFont('Helvetica', 'bold');
          doc.text(edu.year, rightMargin, currentY, { align: 'right' });
          currentY += 4.5;

          doc.setFont('Helvetica', 'normal');
          doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
          doc.text(edu.institutionName, leftMargin, currentY);
          currentY += 7;
        });
      }

      // --- SKILLS ---
      drawSectionHeader('Skills Profile');
      ensureSpace(18);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text('Languages:', leftMargin, currentY);
      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
      doc.text(generatedCv.skills.languages.join(' | '), leftMargin + 35, currentY);
      currentY += 5;

      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text('Special Skills:', leftMargin, currentY);
      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
      const specSkillsText = generatedCv.skills.technicalOrSpecial.join(', ');
      const splitSkills = doc.splitTextToSize(specSkillsText, 130);
      splitSkills.forEach((line: string, idx: number) => {
        if (idx > 0) ensureSpace(4.5);
        doc.text(line, leftMargin + 35, currentY);
        currentY += 4.5;
      });
      if (splitSkills.length === 0) currentY += 5;

      ensureSpace(5);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text('Driving License:', leftMargin, currentY);
      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
      doc.text(generatedCv.skills.drivingLicense || 'None / Not Applicable', leftMargin + 35, currentY);
      currentY += 8;

      // --- REFERENCES ---
      ensureSpace(15);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('REFERENCES', leftMargin, currentY);
      currentY += 4;
      doc.setFont('Helvetica', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
      const parsedRefs = generatedCv.references || "Available upon request";
      const splitRefs = doc.splitTextToSize(parsedRefs, contentWidth);
      splitRefs.forEach((line: string) => {
        ensureSpace(4.5);
        doc.text(line, leftMargin, currentY);
        currentY += 4.5;
      });

      // Cover letter page if selected
      if (wantsCoverLetter) {
        doc.addPage();
        currentY = 20;

        // Cover Letter header block
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(16);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text(fullName.toUpperCase(), leftMargin, currentY);
        currentY += 5;

        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
        doc.text(`${phone || ''}  |  ${email || ''}`, leftMargin, currentY);
        currentY += 6;

        doc.setDrawColor(220, 220, 220);
        doc.setLineWidth(0.5);
        doc.line(leftMargin, currentY, rightMargin, currentY);
        currentY += 10;

        // Meta Info
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text(`DATE: ${new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}`, leftMargin, currentY);
        currentY += 5;
        doc.text('TO: Hiring Recruitment Manager', leftMargin, currentY);
        currentY += 5;
        doc.text(`COMPANY: ${coverLetterCompany || 'Al-Marai Logistics Center'}`, leftMargin, currentY);
        currentY += 5;
        doc.text(`POSITION: ${coverLetterTitle || 'Lead Security Officer'}`, leftMargin, currentY);
        currentY += 10;

        // Subject
        const subjectText = generatedCoverLetter?.subject || (targetCountry === 'ethiopia' ? `Application for ${coverLetterTitle || activeJobTitle} - Professional Selection` : `Application for immediate relocation to ${targetCountry.toUpperCase()}`);
        doc.setFont('Helvetica', 'bold');
        doc.text(`SUBJECT: ${subjectText.toUpperCase()}`, leftMargin, currentY);
        currentY += 10;

        // Content
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(bodyColor[0], bodyColor[1], bodyColor[2]);
        
        let letterBodyText = "";
        if (generatedCoverLetter?.content) {
          letterBodyText = generatedCoverLetter.content;
        } else {
          letterBodyText = targetCountry === 'ethiopia'
            ? `Dear Hiring Team,\n\nI am presenting my credentials as an Ethiopian professional seeking local employment as ${activeJobTitle}. With an active work status, solid local references, and a strict focus on professional excellence, honesty, and reliability under corporate standards, I am fully ready to support your organization's goals immediately.\n\nThank you politely,\n${fullName}`
            : `Dear Hiring Team,\n\nI am presenting my credentials as an Ethiopian candidate seeking employment in ${targetCountry.toUpperCase()} as ${activeJobTitle}. With a passport ready to apply, physically fit state, and strict focus on safety, honesty and reliability under GCC expectations, I am fully ready to support your facility operations immediately.\n\nThank you politely,\n${fullName}`;
        }

        const paragraphs = letterBodyText.split('\n');
        paragraphs.forEach((p) => {
          if (p.trim() === '') {
            currentY += 6;
          } else {
            const splitParagraphTask = doc.splitTextToSize(p, contentWidth);
            splitParagraphTask.forEach((line: string) => {
              ensureSpace(5.5);
              doc.text(line, leftMargin, currentY);
              currentY += 5.5;
            });
            currentY += 2;
          }
        });
      }

      // Save document
      const fileSuffix = targetCountry === 'ethiopia' ? 'Ethiopia_CV' : 'GCC_CV';
      doc.save(`${fullName.replace(/\s+/g, '_')}_${fileSuffix}.pdf`);
      triggerToast('🎉 Clean Premium PDF downloaded successfully!');
    } catch (err) {
      console.error('PDF Generation failed:', err);
      alert('PDF Generation failed. Please make sure that standard font inputs are correct.');
    }
  };

  // Compile local fields into active CV preview schema
  const handleUpdateLocalPreview = () => {
    const activeCv: CvSchema = {
      personalInfo: {
        fullName: fullName.toUpperCase() || 'ABABE BEKELE TADESSE',
        dateOfBirth: dob || '12-Sep-1996',
        nationality: 'Ethiopian',
        maritalStatus: maritalStatus || 'Single',
        phone: phone || '+251 912 345678',
        email: email || 'ababe.bekele@outlook.com',
        passportStatus: passportStatus || 'Yes, fully valid',
        healthStatement: healthStatement || 'Excellent physical fitness and active health clearance',
        religion: religion || 'Christian',
        currentCity: currentCity || 'Addis Ababa'
      },
      professionalObjective: generatedCv.professionalObjective || `Dedicated professional seeking employment in ${targetCountry}. Equipped with high reliability, work ethic, and rapid adaptability.`,
      workExperience: workHistory,
      education: educationHistory,
      skills: {
        languages: skillsLanguages ? skillsLanguages.split(',').map(s => s.trim()) : ['English', 'Amharic'],
        technicalOrSpecial: skillsTechnical ? skillsTechnical.split(',').map(s => s.trim()) : ['Punctual', 'Honest'],
        drivingLicense: skillsDriving || 'No'
      },
      references: referencesText || 'Available upon request'
    };
    setGeneratedCv(activeCv);
    triggerToast('CV state updated and rendered in background! 📝');
  };

  // Call API to trigger deep refinement of CV elements by Gemini API on the server
  const handleSyncGenAICv = async () => {
    setIsGeneratingCv(true);
    try {
      const activeRawData = {
        fullName,
        dateOfBirth: dob,
        maritalStatus,
        phone,
        email,
        passportStatus,
        religion,
        currentCity,
        healthStatement,
        workHistory,
        educationHistory,
        skillsLanguages: skillsLanguages.split(',').map(s => s.trim()),
        skillsTechnical: skillsTechnical.split(',').map(s => s.trim()),
        skillsDriving,
        referencesText
      };

      const selectedJob = JOB_CATEGORIES.find(j => j.id === targetJobId);
      const displayJob = targetJobId === 'other' ? (customJobTitle || 'Specialized Specialist') : (selectedJob?.titleEn || 'Security Officer');

      const response = await fetch('/api/generate-cv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cvData: activeRawData,
          targetCountry: GCC_COUNTRIES.find(c => c.id === targetCountry)?.nameEn || 'Saudi Arabia',
          jobCategory: displayJob,
          language: selectedLanguage
        })
      });

      if (!response.ok) {
        throw new Error('Server returned an error preparing AI-enhanced content.');
      }

      const parsedData: CvSchema = await response.json();
      setGeneratedCv(parsedData);
      
      // Update form fields with enriched data points returned by AI
      if (parsedData.personalInfo.fullName) setFullName(parsedData.personalInfo.fullName);
      if (parsedData.personalInfo.passportStatus) setPassportStatus(parsedData.personalInfo.passportStatus);
      if (parsedData.personalInfo.healthStatement) setHealthStatement(parsedData.personalInfo.healthStatement);
      if (parsedData.workExperience) setWorkHistory(parsedData.workExperience);
      
      triggerToast('🌟 Clean Premium CV Draft successfully optimized by Gemini AI!');
    } catch (err: any) {
      console.error(err);
      alert('AI Optimization failed temporarily. Defaulting back to locally compiled layout template.');
      handleUpdateLocalPreview();
    } finally {
      setIsGeneratingCv(false);
    }
  };

  // Generate customized professional Cover Letter matching the CV and Target Country
  const handleGenerateCoverLetter = async () => {
    if (!wantsCoverLetter) {
      setWantsCoverLetter(true);
    }
    setIsGeneratingCoverLetter(true);
    try {
      const response = await fetch('/api/generate-cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cvData: generatedCv,
          targetCountry: GCC_COUNTRIES.find(c => c.id === targetCountry)?.nameEn || 'Saudi Arabia',
          jobCategory: JOB_CATEGORIES.find(j => j.id === targetJobId)?.titleEn || customJobTitle || 'Specialized Role',
          companyName: coverLetterCompany || 'Al-Marai Logistics Center',
          companyTitle: coverLetterTitle || 'Senior Operator'
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate cover letter');
      }

      const letterData = await response.json();
      setGeneratedCoverLetter(letterData);
      triggerToast('Cover Letter customized successfully! ✉️');
    } catch (err) {
      console.error(err);
      // Fallback local cover letter
      setGeneratedCoverLetter({
        subject: `Application for job of ${JOB_CATEGORIES.find(j => j.id === targetJobId)?.titleEn || 'Specialized Worker'}`,
        content: `Dear Hiring Manager,\n\nI am writing to express my enthusiastic interest in the ${JOB_CATEGORIES.find(j => j.id === targetJobId)?.titleEn || 'Specialized Specialist'} role within your esteemed organization in ${GCC_COUNTRIES.find(c => c.id === targetCountry)?.nameEn}. As an extremely dedicated, physically resilient, and high-performance professional from Ethiopia, I guarantee extreme punctuality and honesty.\n\nThank you for considering my background.\n\nSincerely,\n${fullName}`
      });
    } finally {
      setIsGeneratingCoverLetter(false);
    }
  };

  // Callback to handle chat with counseling advisor
  const handleSendAdvisorChat = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsgText = chatInput;
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      // Gather active states so the counselor knows current CV state
      const currentCvBriefState = {
        fullName,
        phone,
        email,
        dob,
        maritalStatus,
        currentCity,
        passportStatus,
        religion,
        educationCount: educationHistory.length,
        experienceCount: workHistory.length,
        skillsLanguages,
        skillsTechnical,
        skillsDriving
      };

      const payloadMessages = chatMessages.concat(userMsg).map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const res = await fetch('/api/chat-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: payloadMessages,
          currentCvState: currentCvBriefState,
          selectedLanguage,
          targetCountry: GCC_COUNTRIES.find(c => c.id === targetCountry)?.nameEn || 'Saudi Arabia',
          jobCategory: JOB_CATEGORIES.find(j => j.id === targetJobId)?.titleEn || customJobTitle || 'General'
        })
      });

      if (!res.ok) {
        throw new Error('Advisor response timed out.');
      }

      const answer = await res.json();
      
      const advisorMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'advisor',
        text: answer.message || 'I hear you. Let me help you polish this Section.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, advisorMsg]);

      // If counselor detected form updates, apply them dynamically
      if (answer.suggestedFields) {
        const fields = answer.suggestedFields;
        if (fields.fullName) setFullName(fields.fullName);
        if (fields.phone) setPhone(fields.phone);
        if (fields.email) setEmail(fields.email);
        if (fields.dateOfBirth) setDob(fields.dateOfBirth);
        if (fields.maritalStatus) setMaritalStatus(fields.maritalStatus);
        if (fields.passportNo) setPassportStatus(`Ethiopian Passport, Valid/Renewing: ${fields.passportNo}`);
        if (fields.skillsInput) setSkillsTechnical(fields.skillsInput);
        
        triggerToast('💡 AI updated form inputs from chat! Click Apply to sync preview.');
      }

    } catch (err) {
      console.error(err);
      // Fallback helpful chatbot advice
      const fallbackMsgs: Record<SelectedLanguage, string> = {
        Amharic: 'የተቀበልኩት መረጃ በጣም ጥሩ ነው። እባክዎን በቀኝ በኩል ያለውን ቅጽ መሙላት ይጀምሩ። ስራዎን እንቀጥላለን!',
        Oromo: 'Odeeffannoon keessan gaaridha. Meeshaa bilbila keessanii ykn hojii keessan dabalataan sirreessaa.',
        Somali: 'Waan ku mahadsantahay macluumaadka. Fadlan foomka ka buuxi dhanka midig.',
        Tigrinya: 'ጽቡቕ ሓበሬታ እዩ። በጃኹም ብየማናይ ወገን ዘሎ ፎርም ምምላእ ይቐጽሉ።',
        English: 'Thank you for sharing. I recommend checking your Contact phone and passport dates on the Left panel to finalize.'
      };

      setChatMessages(prev => [...prev, {
        id: Math.random().toString(),
        sender: 'advisor',
        text: fallbackMsgs[selectedLanguage] || fallbackMsgs.English,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Verify and Process payment via TeleBirr
  const handleVerifyPaidCode = async (e: FormEvent) => {
    e.preventDefault();
    setPaymentError('');
    setPaymentUploading(true);

    const code = transactionCode.trim().toUpperCase();

    try {
      const response = await fetch('/api/verify-receipt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          transactionCode: code,
          fullName: fullName
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Verification failed. Please check the code.');
      }

      setIsPaid(true);
      setPaymentUploading(false);
      setShowPaymentModal(false);
      triggerToast('✅ Payment verified! Premium CV and Cover Letter are unlocked successfully.');
    } catch (err: any) {
      console.error('Payment verification failed:', err);
      setPaymentError(err.message || 'Unable to connect to Telebirr validation node. Please retry.');
      setPaymentUploading(false);
    }
  };

  // Helper arrays builders
  const addWorkEntry = () => {
    if (!newJobTitle || !newEmployer) return;
    const bulletArray = newJobBullets ? newJobBullets.split('\n').filter(b => b.trim()) : ['Provided reliable services', 'Ensured operations were fully compliant.'];
    const entry: WorkExperience = {
      jobTitle: newJobTitle,
      employerName: newEmployer,
      location: newJobLocation || 'Addis Ababa, Ethiopia',
      dateRange: newJobDates || 'Monthly contract',
      bulletPoints: bulletArray
    };
    setWorkHistory(prev => [...prev, entry]);
    setNewJobTitle('');
    setNewEmployer('');
    setNewJobLocation('');
    setNewJobDates('');
    setNewJobBullets('');
    triggerToast('Work experience entry added. Click Update Preview.');
  };

  const removeWorkEntry = (idx: number) => {
    setWorkHistory(prev => prev.filter((_, i) => i !== idx));
    triggerToast('Experience entry removed.');
  };

  const addEduEntry = () => {
    if (!newDegree || !newSchool) return;
    const entry: Education = {
      degreeOrLevel: newDegree,
      institutionName: newSchool,
      year: newGradYear || '2023'
    };
    setEducationHistory(prev => [...prev, entry]);
    setNewDegree('');
    setNewSchool('');
    setNewGradYear('');
    triggerToast('Education entry added.');
  };

  const removeEduEntry = (idx: number) => {
    setEducationHistory(prev => prev.filter((_, i) => i !== idx));
    triggerToast('Education entry removed.');
  };

  const handleCopyText = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy);
    triggerToast('Copied to clipboard! 📋');
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] text-slate-800 font-sans flex flex-col antialiased">
      {/* Dynamic Top Success Toast info */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-slate-900 border border-amber-500/30 text-amber-100 px-4 py-3 rounded-lg shadow-xl flex items-center space-x-2 animate-fade-in-left">
          <Sparkles className="h-5 w-5 text-amber-400 animate-pulse" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Main Header Brand banner */}
      <header className="bg-slate-900 border-b border-slate-800 shrink-0 select-none">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-amber-500 to-emerald-600 p-2.5 rounded-xl shadow-md border border-amber-400/25">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white font-serif">
                  Ethio<span className="text-amber-400">CV</span>
                </h1>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded border border-emerald-500/20">
                  GCC Optimized
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                {t('subtitle')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Multilingual Selector */}
            <div className="flex items-center space-x-2 bg-slate-800 text-slate-300 rounded-lg px-3 py-1.5 border border-slate-700">
              <Languages className="h-4 w-4 text-amber-400" />
              <select 
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value as SelectedLanguage)}
                className="bg-transparent focus:outline-none text-xs font-semibold cursor-pointer text-slate-200"
              >
                <option value="Amharic" className="bg-slate-800 text-slate-200">አማርኛ (Amharic)</option>
                <option value="Oromo" className="bg-slate-800 text-slate-200">Afaan Oromo</option>
                <option value="Somali" className="bg-slate-800 text-slate-200">Soomaali (Somali)</option>
                <option value="Tigrinya" className="bg-slate-800 text-slate-200">ትግርኛ (Tigrinya)</option>
                <option value="English" className="bg-slate-800 text-slate-200">English</option>
              </select>
            </div>

            {/* Quick Pricing status preview badge */}
            <button 
              onClick={() => { if (!isPaid) setShowPaymentModal(true); }}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                isPaid 
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                  : 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20'
              }`}
            >
              {isPaid ? (
                <>
                  <Unlock className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{t('premiumUnlocked')}</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 text-amber-400" />
                  <span>{t('unlockCost')}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main workspace splits */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
        
        {/* Localized 'How to Use' Instructional Section */}
        <div className="lg:col-span-12 bg-white rounded-xl shadow-sm border border-slate-200 p-4 transition-all duration-200">
          <div className="flex items-center justify-between border-b pb-2 mb-3">
            <button 
              onClick={() => setShowHowToUse(!showHowToUse)}
              className="flex items-center space-x-2 text-slate-800 hover:text-indigo-600 transition text-left focus:outline-none"
            >
              <HelpCircle className="h-5 w-5 text-indigo-500 shrink-0" />
              <div>
                <h2 className="text-sm font-bold tracking-tight uppercase flex items-center gap-1.5 text-slate-900">
                  <span>{t('howToUseHeader')}</span>
                </h2>
                {showHowToUse && <p className="text-[11px] text-slate-400 font-medium normal-case">{t('howToUseSubtitle')}</p>}
              </div>
            </button>
            <button 
              onClick={() => setShowHowToUse(!showHowToUse)}
              className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 transition px-2.5 py-1 rounded flex items-center space-x-1 focus:outline-none"
            >
              <span>{showHowToUse ? t('hideInstructions') : t('showInstructions')}</span>
            </button>
          </div>

          {showHowToUse && (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs text-slate-600 animate-fade-in pt-1">
              <div className="bg-indigo-50/40 p-2.5 rounded-lg border border-indigo-100/50 flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-[#111827] text-[11px] uppercase mb-1 tracking-wider text-indigo-950 font-sans">1. Roles & Country</h4>
                  <p className="text-[10.5px] leading-relaxed text-slate-500">{t('howToUseStep1')}</p>
                </div>
              </div>
              <div className="bg-emerald-50/30 p-2.5 rounded-lg border border-emerald-100/30 flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-[#111827] text-[11px] uppercase mb-1 tracking-wider text-emerald-950 font-sans">2. Populate Form</h4>
                  <p className="text-[10.5px] leading-relaxed text-slate-500">{t('howToUseStep2')}</p>
                </div>
              </div>
              <div className="bg-amber-50/40 p-2.5 rounded-lg border border-amber-100/40 flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-[#111827] text-[11px] uppercase mb-1 tracking-wider text-amber-950 font-sans">3. GCC Advisor</h4>
                  <p className="text-[10.5px] leading-relaxed text-slate-500">{t('howToUseStep3')}</p>
                </div>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200/50 flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-[#111827] text-[11px] uppercase mb-1 tracking-wider text-slate-900 font-sans">4. Interactive Advisor</h4>
                  <p className="text-[10.5px] leading-relaxed text-slate-500">{t('howToUseStep4')}</p>
                </div>
              </div>
              <div className="bg-violet-50/30 p-2.5 rounded-lg border border-violet-100/40 flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-[#111827] text-[11px] uppercase mb-1 tracking-wider text-violet-950 font-bold font-sans">5. Unlock PDF</h4>
                  <p className="text-[10.5px] leading-relaxed text-slate-500">{t('howToUseStep5')}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Left Side: Builder control desk (span 5) */}
        <section className="lg:col-span-5 flex flex-col space-y-5 h-full overflow-y-auto pr-1">
          
          {/* Step block 1: Target GCC country & Specialized role */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 shrink-0 transition-transform duration-200 hover:shadow-md">
            <h2 className="text-sm font-bold tracking-tight text-slate-900 uppercase flex items-center space-x-2 border-b pb-2 mb-3">
              <span className="w-1.5 h-3 bg-indigo-600 rounded"></span>
              <span>{t('step1Header')}</span>
            </h2>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t('gccDestination')}</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {GCC_COUNTRIES.map((ct) => (
                    <button
                      key={ct.id}
                      onClick={() => setTargetCountry(ct.id)}
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-all text-center ${
                        ct.id === 'ethiopia' ? 'col-span-2' : ''
                      } ${
                        targetCountry === ct.id
                          ? 'border-indigo-600 bg-indigo-50/50 text-indigo-950 font-semibold ring-1 ring-indigo-600/30'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className="text-xl mb-0.5" role="img" aria-label={ct.nameEn}>{ct.flag}</span>
                      <span className="text-[10px] font-bold leading-none truncate w-full">{ct.nameEn.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t('jobCategory')}</label>
                  <select 
                    value={targetJobId}
                    onChange={(e) => setTargetJobId(e.target.value)}
                    className="w-full text-xs rounded-lg border border-slate-200 bg-white p-2 font-medium text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  >
                    {JOB_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {getTranslatedJobTitle(cat.id, selectedLanguage)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t('otherJobPlaceholder')}</label>
                  <input 
                    type="text" 
                    placeholder="E.g., Forklift Driver" 
                    value={customJobTitle}
                    onChange={(e) => setCustomJobTitle(e.target.value)}
                    disabled={targetJobId !== 'other'}
                    className="w-full text-xs rounded-lg border border-slate-200 p-2 text-slate-800 focus:outline-none focus:border-indigo-500 disabled:bg-slate-50 disabled:text-slate-400"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Step block 2: Visual Dynamic Form Builder */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex-1 flex flex-col min-h-[300px]">
            <div className="flex justify-between items-center border-b pb-2 mb-3">
              <h2 className="text-sm font-bold tracking-tight text-slate-900 uppercase flex items-center space-x-2">
                <span className="w-1.5 h-3 bg-emerald-600 rounded"></span>
                <span>{t('step2Header')}</span>
              </h2>

              <button 
                onClick={handleUpdateLocalPreview}
                className="text-[10px] font-extrabold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition px-2.5 py-1 rounded"
              >
                {t('applyChanges')}
              </button>
            </div>

            {/* Sub navigation inside form */}
            <div className="flex border-b border-slate-100 text-xs text-slate-500 mb-3 justify-between bg-slate-50 p-1 rounded-lg">
              <button 
                onClick={() => setActiveFormTab('profile')}
                className={`flex-1 py-1.5 rounded-md font-bold text-center ${activeFormTab === 'profile' ? 'bg-white text-slate-950 shadow-sm' : 'hover:text-slate-800'}`}
              >
                {t('profileDobTab')}
              </button>
              <button 
                onClick={() => setActiveFormTab('experience')}
                className={`flex-1 py-1.5 rounded-md font-bold text-center ${activeFormTab === 'experience' ? 'bg-white text-slate-950 shadow-sm' : 'hover:text-slate-800'}`}
              >
                {t('jobsTab')} ({workHistory.length})
              </button>
              <button 
                onClick={() => setActiveFormTab('education')}
                className={`flex-1 py-1.5 rounded-md font-bold text-center ${activeFormTab === 'education' ? 'bg-white text-slate-950 shadow-sm' : 'hover:text-slate-800'}`}
              >
                {t('studyTab')} ({educationHistory.length})
              </button>
              <button 
                onClick={() => setActiveFormTab('skills')}
                className={`flex-1 py-1.5 rounded-md font-bold text-center ${activeFormTab === 'skills' ? 'bg-white text-slate-950 shadow-sm' : 'hover:text-slate-800'}`}
              >
                {t('skillsTab')}
              </button>
            </div>

            {/* Form body depending on inner navigation */}
            <div className="flex-1 overflow-y-auto space-y-3 max-h-[400px] pr-1 scrollbar-thin">
              
              {activeFormTab === 'profile' && (
                <div className="space-y-3 animate-fade-in text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-slate-500 mb-0.5">{t('fullNameLabel')}</label>
                      <input 
                        type="text" 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900 focus:outline-none focus:border-indigo-500"
                        placeholder="ABABE BEKELE TADESSE"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 mb-0.5">{t('dobLabel')}</label>
                      <input 
                        type="text" 
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900 focus:outline-none"
                        placeholder="12-Sep-1996"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-slate-500 mb-0.5">{t('phoneLabel')}</label>
                      <input 
                        type="text" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900 focus:outline-none"
                        placeholder="+251 912 345678"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 mb-0.5">{t('emailLabel')}</label>
                      <input 
                        type="text" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900 focus:outline-none"
                        placeholder="ababe.bekele@outlook.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-slate-500 mb-0.5">{t('passportLabel')}</label>
                      <input 
                        type="text" 
                        value={passportStatus}
                        onChange={(e) => setPassportStatus(e.target.value)}
                        className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900 focus:outline-none"
                        placeholder="E.g., Valid until Jun 2031"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 mb-0.5">{t('currentCityLabel')}</label>
                      <input 
                        type="text" 
                        value={currentCity}
                        onChange={(e) => setCurrentCity(e.target.value)}
                        className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900 focus:outline-none"
                        placeholder="Addis Ababa, Ethiopia"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-500 mb-0.5">{t('maritalLabel')}</label>
                    <select 
                      value={maritalStatus}
                      onChange={(e) => setMaritalStatus(e.target.value)}
                      className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900 bg-white"
                    >
                      <option value="Single">Single</option>
                      <option value="Married">Married</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-500 mb-0.5">{t('fitnessLabel')}</label>
                    <input 
                      type="text" 
                      value={healthStatement}
                      onChange={(e) => setHealthStatement(e.target.value)}
                      className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900 focus:outline-none"
                      placeholder="Physically fit, active, and certified in excellent health"
                    />
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {t('fitnessHelper')}
                    </p>
                  </div>
                </div>
              )}

              {activeFormTab === 'experience' && (
                <div className="space-y-4 animate-fade-in text-xs">
                  {/* List existing work entries to delete if needed */}
                  {workHistory.length > 0 && (
                    <div className="bg-slate-50 p-2 rounded-lg space-y-1">
                      <p className="font-bold text-slate-500 text-[10px] uppercase mb-1">{t('addedExperience')} ({workHistory.length})</p>
                      {workHistory.map((job, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-white p-2 rounded border border-slate-200">
                          <div>
                            <p className="font-bold text-slate-950">{job.jobTitle}</p>
                            <p className="text-[10px] text-slate-500">{job.employerName} | {job.dateRange}</p>
                          </div>
                          <button 
                            type="button" 
                            onClick={() => removeWorkEntry(idx)}
                            className="text-red-500 p-1 hover:bg-red-50 rounded"
                            title="Remove Role"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add New Work Entry Form */}
                  <div className="border border-slate-100 p-3 rounded-lg bg-indigo-50/20 space-y-2">
                    <p className="font-bold text-indigo-950 text-[11px] flex items-center gap-1">
                      <Plus className="h-4 w-4" /> {t('addPastExperience')}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-1.5">
                      <div>
                        <input 
                          type="text" 
                          placeholder={t('jobTitlePlaceholder')} 
                          value={newJobTitle}
                          onChange={(e) => setNewJobTitle(e.target.value)}
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white text-slate-900"
                        />
                      </div>
                      <div>
                        <input 
                          type="text" 
                          placeholder={t('employerPlaceholder')} 
                          value={newEmployer}
                          onChange={(e) => setNewEmployer(e.target.value)}
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <div>
                        <input 
                          type="text" 
                          placeholder={t('locationPlaceholder')} 
                          value={newJobLocation}
                          onChange={(e) => setNewJobLocation(e.target.value)}
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white text-slate-900"
                        />
                      </div>
                      <div>
                        <input 
                          type="text" 
                          placeholder={t('datesPlaceholder')} 
                          value={newJobDates}
                          onChange={(e) => setNewJobDates(e.target.value)}
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div>
                      <textarea 
                        placeholder={t('dutiesPlaceholder')} 
                        value={newJobBullets}
                        onChange={(e) => setNewJobBullets(e.target.value)}
                        rows={2}
                        className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white text-slate-900 font-mono"
                      />
                      <p className="text-[9px] text-slate-400">{t('dutiesHelper')}</p>
                    </div>

                    <button
                      type="button"
                      onClick={addWorkEntry}
                      className="w-full bg-indigo-600 text-white rounded py-1 font-bold text-[11px] hover:bg-indigo-700 transition"
                    >
                      {t('addToCv')}
                    </button>
                  </div>
                </div>
              )}

              {activeFormTab === 'education' && (
                <div className="space-y-4 animate-fade-in text-xs">
                  {/* List existing education entries to delete if needed */}
                  {educationHistory.length > 0 && (
                    <div className="bg-slate-50 p-2 rounded-lg space-y-1">
                      <p className="font-bold text-slate-500 text-[10px] uppercase mb-1">{t('addedEducation')} ({educationHistory.length})</p>
                      {educationHistory.map((edu, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-white p-2 rounded border border-slate-200">
                          <div>
                            <p className="font-bold text-slate-950">{edu.degreeOrLevel}</p>
                            <p className="text-[10px] text-slate-500">{edu.institutionName} | Year: {edu.year}</p>
                          </div>
                          <button 
                            type="button" 
                            onClick={() => removeEduEntry(idx)}
                            className="text-red-500 p-1 hover:bg-red-50 rounded"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add New Education Form */}
                  <div className="border border-slate-100 p-3 rounded-lg bg-teal-50/25 space-y-2">
                    <p className="font-bold text-slate-950 text-[11px] flex items-center gap-1">
                      <Plus className="h-4 w-4" /> {t('addEducationHeading')}
                    </p>
                    
                    <div className="grid grid-cols-3 gap-1.5">
                      <div className="col-span-2">
                        <input 
                          type="text" 
                          placeholder={t('certificatePlaceholder')} 
                          value={newDegree}
                          onChange={(e) => setNewDegree(e.target.value)}
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white text-slate-900"
                        />
                      </div>
                      <div>
                        <input 
                          type="text" 
                          placeholder={t('gradYearPlaceholder')} 
                          value={newGradYear}
                          onChange={(e) => setNewGradYear(e.target.value)}
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div>
                      <input 
                        type="text" 
                        placeholder={t('schoolPlaceholder')} 
                        value={newSchool}
                        onChange={(e) => setNewSchool(e.target.value)}
                        className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white text-slate-900"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={addEduEntry}
                      className="w-full bg-teal-600 text-white rounded py-1 font-bold text-[11px] hover:bg-teal-700 transition"
                    >
                      {t('addStudy')}
                    </button>
                  </div>
                </div>
              )}

              {activeFormTab === 'skills' && (
                <div className="space-y-3 animate-fade-in text-xs">
                  <div>
                    <label className="block font-bold text-slate-500 mb-0.5">{t('languagesLabel')}</label>
                    <input 
                      type="text" 
                      value={skillsLanguages}
                      onChange={(e) => setSkillsLanguages(e.target.value)}
                      className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900"
                      placeholder="English (Conversational), Amharic (Native), Arabic (Basic)"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-500 mb-0.5">{t('specialSkillsLabel')}</label>
                    <textarea 
                      value={skillsTechnical}
                      onChange={(e) => setSkillsTechnical(e.target.value)}
                      rows={2}
                      className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900 font-sans"
                      placeholder="Surveillance, Physical Guard Shielding, Evacuation Compliance"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-slate-500 mb-0.5">{t('licenseLabel')}</label>
                      <input 
                        type="text" 
                        value={skillsDriving}
                        onChange={(e) => setSkillsDriving(e.target.value)}
                        className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900"
                        placeholder="E.g., Dry Cargo License or None"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 mb-0.5">{t('referencesLabel')}</label>
                      <input 
                        type="text" 
                        value={referencesText}
                        onChange={(e) => setReferencesText(e.target.value)}
                        className="w-full text-xs rounded border border-slate-200 p-1.5 text-slate-900"
                        placeholder="References available upon request"
                      />
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Form Actions */}
            <div className="mt-3 pt-3 border-t space-y-2">
              <button
                type="button"
                onClick={handleSyncGenAICv}
                disabled={isGeneratingCv || isGeneratingCoverLetter}
                className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white text-xs font-extrabold py-2.5 px-4 rounded-lg transition-all transform active:scale-[0.99] flex items-center justify-center space-x-1.5 shadow-sm hover:shadow disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                <span>
                  {isGeneratingCv 
                    ? (targetCountry === 'ethiopia' ? 'Optimizing For Ethiopia...' : 'Optimizing GCC...') 
                    : (targetCountry === 'ethiopia' ? 'Optimize CV with Ethiopia AI Advisor' : 'Optimize CV with GCC AI Advisor')}
                </span>
              </button>

              <button
                type="button"
                onClick={handleUpdateLocalPreview}
                className="w-full bg-slate-100 border border-slate-200 text-slate-800 rounded-lg py-2 text-xs font-bold hover:bg-slate-200 transition-all flex items-center justify-center space-x-1.5 text-center cursor-pointer"
              >
                <RefreshCcw className="h-3.5 w-3.5 text-slate-500" />
                <span>{t('renderLocally')}</span>
              </button>
            </div>
          </div>

          {/* AI Advisor Chat Assistance panel */}
          <div className="bg-[#111827] rounded-xl shadow-sm border border-slate-800 p-4 shrink-0 flex flex-col h-[320px]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
              <div className="flex items-center space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-100 flex items-center gap-1">
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  <span>{t('advisorHeader')}</span>
                </h3>
              </div>
              <span className="text-[10px] text-slate-400">{t('advisorHelper')}</span>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto space-y-2 mb-2 pr-1 scrollbar-thin text-xs">
              {chatMessages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`p-2.5 rounded-lg max-w-[85%] whitespace-pre-line ${
                    msg.sender === 'user' 
                      ? 'bg-amber-500/10 text-amber-200 ml-auto border border-amber-500/20' 
                      : 'bg-slate-800/80 text-slate-100 mr-auto border border-slate-700/60'
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>
                  <p className="text-[8px] text-right mt-1 text-slate-400">{msg.timestamp}</p>
                </div>
              ))}
              {isChatLoading && (
                <div className="p-2.5 rounded-lg bg-slate-800 mr-auto max-w-[85%] border border-slate-700 flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                  <span className="text-[10px] text-slate-400">{t('typing')}</span>
                </div>
              )}
              <div ref={chatBottomRef}></div>
            </div>

            {/* Chat message input form */}
            <form onSubmit={handleSendAdvisorChat} className="flex space-x-2">
              <input 
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={t('chatPlaceholder')}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-lg text-xs p-2 text-slate-100 focus:outline-none focus:border-emerald-500 placeholder-slate-500 font-sans"
              />
              <button 
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 transition text-white px-3.5 py-1.5 rounded-lg flex items-center justify-center font-sans font-bold"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>

        </section>

        {/* Right Side: Interactive Real-time CV & Cover Letter Preview (span 7) */}
        <section className="lg:col-span-7 flex flex-col space-y-4 h-full overflow-hidden">
          
          {/* Header Action bar */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-3 shrink-0 flex flex-wrap justify-between items-center gap-3">
            
            <div className="flex items-center space-x-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase">{t('canvasHeader')}</h3>
                <p className="text-[10px] text-slate-400">{t('canvasHelper')}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => setWantsCoverLetter(!wantsCoverLetter)}
                className={`text-xs px-3 py-1.5 rounded-lg font-bold transition flex items-center space-x-1 border ${
                  wantsCoverLetter 
                    ? 'bg-amber-500/10 text-amber-700 border-amber-500/30' 
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{wantsCoverLetter ? t('removeLetter') : t('attachLetter')}</span>
              </button>

              {wantsCoverLetter && !generatedCoverLetter && (
                <button 
                  onClick={handleGenerateCoverLetter}
                  className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs py-1.5 px-3 rounded-lg font-bold border border-indigo-200 flex items-center gap-1 animate-pulse"
                >
                  <Sparkles className="h-3 w-3" /> {t('customizeLetter')}
                </button>
              )}
            </div>

          </div>

          {/* Clean / Watermarked CV Document frame */}
          <div className="flex-1 overflow-y-auto bg-slate-200 p-4 md:p-6 rounded-xl border border-slate-300 relative select-text">
            
            {/* Watermark layers if NOT PAID */}
            {!isPaid && (
              <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[1px] pointer-events-none z-10 select-none overflow-hidden flex flex-col justify-between p-12">
                <div className="bg-amber-500 text-slate-950 font-extrabold tracking-wider text-center text-xs py-2 px-4 shadow-xl rounded-lg border border-amber-400 uppercase opacity-95 transform -rotate-1 pointer-events-auto max-w-md mx-auto">
                  {t('watermarkText')}
                </div>
                
                <div className="grid grid-cols-2 gap-x-24 gap-y-36 opacity-[0.06] text-slate-900 font-extrabold text-2xl md:text-3xl tracking-widest text-center uppercase whitespace-nowrap transform -rotate-45">
                  <span>ETHIOARAB CV</span>
                  <span>PREVIEW ONLY</span>
                  <span>ETHIOARAB CV</span>
                  <span>PREVIEW ONLY</span>
                  <span>ETHIOARAB CV</span>
                  <span>PREVIEW ONLY</span>
                  <span>ETHIOARAB CV</span>
                  <span>PREVIEW ONLY</span>
                </div>

                {/* Centered & Twice as Big PDF Locked Box */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-950/95 text-white rounded-2xl shadow-2xl p-8 max-w-lg w-[92%] pointer-events-auto border-2 border-amber-500/80 flex flex-col items-center justify-center text-center">
                  <div className="bg-amber-500/10 p-4 rounded-full mb-3 animate-pulse border border-amber-500/20">
                    <Lock className="h-10 w-10 text-amber-500 shrink-0" />
                  </div>
                  <h3 className="text-lg md:text-xl font-extrabold text-white uppercase tracking-wider mb-2 font-sans flex items-center gap-2">
                    {t('pdfLocked')}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-6 max-w-md font-sans">
                    {t('pdfLockedHelper')}
                  </p>
                  <button 
                    onClick={() => setShowPaymentModal(true)}
                    className="w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black py-3.5 px-6 rounded-xl text-xs md:text-sm tracking-wider uppercase hover:brightness-110 active:scale-[0.98] transition-all shadow-xl flex items-center justify-center space-x-2"
                  >
                    <span>{t('instantVerify')}</span>
                    <ArrowRight className="h-4.5 w-4.5" />
                  </button>
                </div>

                <div className="h-4"></div>
              </div>
            )}

            {/* Print/Copy Tool panel once PAID */}
            {isPaid && (
              <div className="bg-emerald-900/90 text-emerald-100 p-3 rounded-lg border border-emerald-500/30 mb-4 flex justify-between items-center z-20 sticky top-0 shadow-lg text-xs">
                <div className="flex items-center space-x-2">
                  <div className="bg-emerald-500 p-1 rounded-full text-white">
                    <Check className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="font-bold">{t('unlockedSuccess')}</p>
                    <p className="text-[10px] text-emerald-300">{t('unlockedHelper')}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => handleCopyText(JSON.stringify(generatedCv, null, 2))}
                    className="bg-emerald-700 hover:bg-emerald-600 transition text-white font-semibold py-1 px-3 rounded flex items-center gap-1 text-[11px]"
                  >
                    <Copy className="h-3 w-3" />
                    <span>{t('copyJson')}</span>
                  </button>
                  <button 
                    onClick={handleDownloadPdf}
                    className="bg-slate-900 hover:bg-slate-800 transition text-white font-semibold py-1 px-3 rounded flex items-center gap-1 text-[11px]"
                  >
                    <Download className="h-3 w-3" />
                    <span>{t('printPdf')}</span>
                  </button>
                </div>
              </div>
            )}

            {/* CV Document Container Layout */}
            <div id="cv-print-area" className="bg-white min-h-[840px] shadow-sm rounded-lg p-6 md:p-8 font-serif leading-relaxed text-slate-900 relative">
              
              {/* Main header block */}
              <div className="text-center pb-6 border-b-2 border-slate-900">
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 font-sans uppercase">
                  {fullName || "ABABE BEKELE TADESSE"}
                </h2>
                <p className="text-xs uppercase font-bold tracking-wider text-slate-500 mt-1 font-sans">
                  {JOB_CATEGORIES.find(j => j.id === targetJobId)?.titleEn || customJobTitle || "Professional Security Warden"}
                </p>

                <div className="flex flex-wrap justify-center gap-y-1 gap-x-4 text-xs mt-3 text-slate-600 font-sans">
                  {phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3 text-slate-400" /> {phone}</span>}
                  {email && <span className="flex items-center gap-1"><Mail className="h-3 w-3 text-slate-400" /> {email}</span>}
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3 text-slate-400" /> {currentCity || 'Addis Ababa'}, Ethiopia</span>
                </div>
              </div>

              {/* Objective Block */}
              <div className="mt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-1 font-sans flex items-center space-x-1">
                  <span>Professional Objective</span>
                </h3>
                <p className="text-xs text-slate-700 mt-2 font-serif text-justify leading-relaxed">
                  {generatedCv.professionalObjective}
                </p>
              </div>

              {/* Personal Info grid block */}
              <div className="mt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-1 font-sans">
                  Personal Information
                </h3>
                <div className="grid grid-cols-2 gap-3 text-xs mt-2.5 font-sans">
                  <div className="grid grid-cols-2 gap-x-2">
                    <span className="text-slate-500 font-medium">Date of Birth:</span>
                    <span className="text-slate-900 font-semibold">{generatedCv.personalInfo.dateOfBirth}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-2">
                    <span className="text-slate-500 font-medium">Nationality:</span>
                    <span className="text-slate-900 font-semibold">{generatedCv.personalInfo.nationality}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-2">
                    <span className="text-slate-500 font-medium">Marital Status:</span>
                    <span className="text-slate-900 font-semibold">{generatedCv.personalInfo.maritalStatus}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-2">
                    <span className="text-slate-500 font-medium">Passport:</span>
                    <span className="text-slate-900 font-semibold">{generatedCv.personalInfo.passportStatus}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-2">
                    <span className="text-slate-500 font-medium">Visa Status:</span>
                    <span className="text-emerald-700 font-semibold">{generatedCv.personalInfo.visaStatus || 'Ready to apply / relocate immediately'}</span>
                  </div>

                  <div className="col-span-2 grid grid-cols-4 gap-x-2 border-t pt-1.5 mt-1">
                    <span className="text-slate-500 font-medium col-span-1">Physical Status:</span>
                    <span className="text-indigo-950 font-bold col-span-3">{generatedCv.personalInfo.healthStatement}</span>
                  </div>
                </div>
              </div>

              {/* Work Experience */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-1 font-sans">
                  Work Experience
                </h3>
                
                {generatedCv.workExperience.length === 0 ? (
                  <p className="text-xs text-slate-400 italic mt-2 font-sans">
                    No work history added. Add your experiences in the form to render them beautifully.
                  </p>
                ) : (
                  <div className="mt-2.5 space-y-4">
                    {generatedCv.workExperience.map((job, idx) => (
                      <div key={idx} className="text-xs">
                        <div className="flex justify-between items-start font-sans">
                          <div>
                            <span className="font-bold text-slate-950 uppercase">{job.jobTitle}</span>
                            <span className="text-slate-400 font-medium text-[11px]"> &mdash; {job.employerName}</span>
                          </div>
                          <span className="text-slate-500 text-[11px] font-bold shrink-0">{job.dateRange}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-sans italic">{job.location}</p>
                        
                        <ul className="list-disc list-inside mt-1.5 space-y-1 text-slate-700 pl-2">
                          {job.bulletPoints.map((bullet, bulletIdx) => (
                            <li key={bulletIdx} className="leading-relaxed font-serif text-slate-800 text-[11.5px] text-justify pl-1">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Education Block */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-1 font-sans">
                  Education & Qualifications
                </h3>
                {generatedCv.education.length === 0 ? (
                  <p className="text-xs text-slate-400 italic mt-2 font-sans">
                    No education added yet.
                  </p>
                ) : (
                  <div className="mt-2.5 space-y-2.5 font-sans text-xs">
                    {generatedCv.education.map((edu, idx) => (
                      <div key={idx} className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-slate-950">{edu.degreeOrLevel}</p>
                          <p className="text-slate-500 text-[11px]">{edu.institutionName}</p>
                        </div>
                        <span className="text-slate-500 text-[11px] font-bold">{edu.year}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Skills block */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-1 font-sans">
                  Professional Skills Profile
                </h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2.5 font-sans text-xs">
                  <div>
                    <span className="text-slate-500 font-medium">Languages Spoken:</span>
                    <p className="text-slate-900 font-semibold mt-0.5">
                      {generatedCv.skills.languages.join(' | ')}
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium">Special Skills Profile:</span>
                    <p className="text-slate-900 font-semibold mt-0.5">
                      {generatedCv.skills.technicalOrSpecial.join(', ')}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-500 font-medium">Driving Authorization Status:</span>
                    <p className="text-indigo-950 font-bold mt-0.5">
                      {generatedCv.skills.drivingLicense || 'None / Not Applicable'}
                    </p>
                  </div>
                </div>
              </div>

              {/* References Block */}
              <div className="mt-6 pt-3 border-t">
                <p className="text-[10px] text-slate-400 font-sans tracking-wide">
                  REFERENCES
                </p>
                <p className="text-xs text-slate-700 mt-1 italic font-serif leading-relaxed">
                  {generatedCv.references}
                </p>
              </div>

              {/* Footer Stamp */}
              <div className="mt-12 text-center border-t border-slate-100 pt-3 flex justify-between items-center text-[9px] text-slate-400 uppercase tracking-widest font-sans">
                <span>EthioCV Online Platform</span>
                <span>{t('passportPhotoStamp')}</span>
                <span>ethiocv.vercel.app</span>
              </div>

            </div>

            {/* Optional Cover Letter Document layout displayed beneath */}
            {wantsCoverLetter && (
              <div className="mt-6 bg-white shadow-sm rounded-lg p-6 md:p-8 font-serif leading-relaxed text-slate-900 relative">
                
                {/* Header info */}
                <div className="pb-4 border-b border-slate-100 font-sans">
                  <h4 className="text-lg font-bold text-slate-950">{fullName}</h4>
                  <p className="text-xs text-slate-500">{phone} | {email}</p>
                  <p className="text-[10px] text-slate-400 uppercase mt-0.5">{t('coverLetterDraftTitle')}</p>
                </div>

                <div className="mt-4 text-xs font-sans space-y-1">
                  <p className="font-bold text-slate-900">DATE: {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  <p className="font-bold text-slate-900">TO: Hiring Recruitment Manager</p>
                  <p className="text-slate-600">COMPANY: {coverLetterCompany}</p>
                  <p className="text-slate-600">POSITION: {coverLetterTitle}</p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 text-xs font-serif leading-relaxed text-justify space-y-3">
                  <p className="font-bold font-sans">SUBJECT: {generatedCoverLetter?.subject || (targetCountry === 'ethiopia' ? `Application for ${coverLetterTitle || JOB_CATEGORIES.find(j => j.id === targetJobId)?.titleEn} - Professional Selection` : `Application for immediate relocation to ${targetCountry.toUpperCase()}`)}</p>
                  
                  {isGeneratingCoverLetter ? (
                    <div className="p-3 bg-slate-50 rounded border border-dashed flex items-center justify-center space-x-2 italic text-slate-400">
                      <Sparkles className="h-4 w-4 text-amber-500 animate-spin" />
                      <span>{t('customizingLetter')}</span>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap text-slate-800 font-serif leading-relaxed">
                      {generatedCoverLetter ? generatedCoverLetter.content : (targetCountry === 'ethiopia' 
                        ? `Dear Hiring Team,\n\nI am presenting my credentials as an Ethiopian professional seeking local employment as ${JOB_CATEGORIES.find(j => j.id === targetJobId)?.titleEn}. With an active work status, solid local references, and a strict focus on professional excellence, honesty, and reliability under corporate standards, I am fully ready to support your organization's goals immediately.\n\nThank you politely,\n${fullName}`
                        : `Dear Hiring Team,\n\nI am presenting my credentials as an Ethiopian candidate seeking employment in ${targetCountry.toUpperCase()} as ${JOB_CATEGORIES.find(j => j.id === targetJobId)?.titleEn}. With a passport ready to apply, physically fit state, and strict focus on safety, honesty and reliability under GCC expectations, I am fully ready to support your facility operations immediately.\n\nThank you politely,\n${fullName}`)}
                    </p>
                  )}
                </div>

                <div className="mt-8 pt-3 border-t text-[9.5px] text-slate-400 font-sans uppercase">
                  <span>{t('generatedWithLetter')}</span>
                </div>
              </div>
            )}

          </div>

          {/* AI Advisor Context summary bottom footer bar */}
          <div className="bg-slate-900 text-slate-400 p-2 text-[10px] md:text-sm font-semibold rounded-xl flex items-center justify-center space-x-2 gap-1 px-4 select-none shrink-0 border border-slate-800">
            <ShieldCheck className="h-4.5 w-4.5 text-amber-500 animate-pulse shrink-0" />
            <span className="text-amber-300 uppercase tracking-widest text-[9.5px] font-bold">{t('smartGuide')}</span>
            <span className="text-slate-100 truncate text-[10.5px]">{aiTip}</span>
          </div>

        </section>

      </main>

      {/* Beautiful Simulated Payment instructions Modal (TeleBirr to 0946594084) */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-amber-500/25 relative animate-scale-up">
            
            <button 
              onClick={() => { setShowPaymentModal(false); setPaymentError(''); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 focus:outline-none"
            >
              <span className="text-xl font-bold">&times;</span>
            </button>

            <div className="text-center mb-4 font-sans">
              <div className="bg-amber-500/10 p-3 rounded-full w-12 h-12 mx-auto flex items-center justify-center border border-amber-500/20 mb-2">
                <CreditCard className="h-6 w-6 text-amber-500 animate-pulse" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-serif">{t('unlockHeader')}</h3>
              <p className="text-xs text-slate-500 mt-1">{t('unlockCvFormatHelper')}</p>
            </div>

            {/* Price list details */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-4 text-xs space-y-1 font-sans">
              <div className="flex justify-between font-bold">
                <span className="text-slate-600">{t('priceTitle')}</span>
                <span className="text-slate-900">70 Birr</span>
              </div>
              {wantsCoverLetter && (
                <div className="flex justify-between font-bold border-t pt-1 mt-1 text-slate-600">
                  <span>{t('priceLetterTitle')}</span>
                  <span className="text-slate-900">+50 Birr</span>
                </div>
              )}
              <div className="flex justify-between font-black text-indigo-700 border-t pt-1.5 mt-1 text-[13px]">
                <span>{t('totalDue')}</span>
                <span>{wantsCoverLetter ? '120 Birr' : '70 Birr'}</span>
              </div>
            </div>

            {/* Instruction container */}
            <div className="bg-slate-900 text-slate-100 p-4 rounded-xl text-xs space-y-2 mb-4 border border-slate-800 font-sans">
              <p className="font-bold text-amber-400 border-b border-slate-800 pb-1.5 uppercase flex items-center gap-1.5">
                <span>{t('paymentDetailsTitle')}</span>
              </p>
              <div className="space-y-1 leading-relaxed text-slate-200">
                <p>{t('telebirrStep1')}</p>
                <p>{t('telebirrStep2')}</p>
                <p className="text-center text-lg font-black text-white bg-slate-950 p-2 rounded-lg border border-slate-800 tracking-wider my-1 select-all cursor-pointer font-mono">
                  0946594084
                </p>
                <p>{t('telebirrStep3')} <span className="text-amber-300 font-bold select-all">{fullName || 'RECRUIT'}</span></p>
                <p className="text-[10.5px] text-slate-300 pt-1 border-t border-slate-800 leading-normal">{t('telebirrInstructionHelper')}</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleVerifyPaidCode} className="space-y-3 text-xs font-sans">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">{t('transactionInputLabel')}</label>
                <input 
                  type="text"
                  placeholder="E.g. TX-817294"
                  value={transactionCode}
                  onChange={(e) => setTransactionCode(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-indigo-600 uppercase font-sans font-bold"
                  required
                />
              </div>

              {paymentError && (
                <p className="text-red-600 font-semibold bg-red-50 p-2 rounded border border-red-200 flex items-center gap-1 leading-snug">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
                  <span>{paymentError}</span>
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={paymentUploading}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 transition text-white font-bold py-3 rounded-lg text-center"
                >
                  {paymentUploading ? t('verifyingReceipt') : t('confirmPaid')}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
