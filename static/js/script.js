
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. TRANSLATION DATA
    // =====================================

    const translations = {

        // ENGLISH
        en: {
            navHome: "Home",
            navAssistant: "AI Assistant",
            navTools: "Study Tools",
            navProgress: "My Progress",
            navGetStarted: "Get Started",
            navPhoto: "Photo Learning",
            navPdf: "PDF Learning",
            navPlanner: "Study Planner",
            heroLabel: "AI-Powered Multilingual Learning",
            heroTitle: "Learn Without Language Barriers.",
            heroDescription: "Your language should never limit your knowledge. Learn, understand and practice with AI-powered multilingual education.",
            getStarted: "Get Started",
            exploreFeatures: "Explore Features",

            visualTitle: "Learn Smarter",
            visualDescription: "Knowledge in your language.",

            featuresLabel: "WHAT WE OFFER",
            featuresTitle: "Everything You Need to Learn Better",
            featuresDescription: "Powerful learning tools designed to make education easier and more accessible.",

            feature1Title: "AI Learning Assistant",
            feature1Desc: "Ask questions and understand difficult concepts in your preferred language.",

            feature2Title: "Lecture to Notes",
            feature2Desc: "Transform classroom lectures into structured learning notes.",

            feature3Title: "Photo/PDF to Learning",
            feature3Desc: "Turn educational documents and photos into easy-to-understand content.",

            feature4Title: "AI Notes and Explanations",
            feature4Desc: "Get simplified explanations and organized study notes.",

            feature5Title: "AI Quiz Generator",
            feature5Desc: "Practice your knowledge with automatically generated quizzes.",

            feature6Title: "Smart Study Planner",
            feature6Desc: "Organize your study sessions and manage your learning goals.",

            feature7Title: "Student Progress Tracker",
            feature7Desc: "Track learning progress and identify areas for improvement.",

            feature8Title: "Multilingual and Voice Features",
            feature8Desc: "Experience accessible learning across multiple languages.",

            comingSoon: "Coming Soon",

            howLabel: "SIMPLE LEARNING",
            howTitle: "How BhashaBridge Works",
            howDescription: "A simple journey from learning material to better understanding.",

            step1Title: "01. Upload",
            step1Desc: "Provide your learning material.",

            step2Title: "02. Understand",
            step2Desc: "Understand concepts in your language.",

            step3Title: "03. Practice",
            step3Desc: "Practice and test your knowledge.",

            step4Title: "04. Improve",
            step4Desc: "Work towards your learning goals.",

            whyLabel: "OUR PURPOSE",
            whyTitle: "Why Choose BhashaBridge?",
            whyDescription: "Education should be accessible to everyone, regardless of the language they speak.",

            whyCard1Title: "Language Freedom",
            whyCard1Desc: "Learn in Gujarati, Hindi and English.",

            whyCard2Title: "Student Focused",
            whyCard2Desc: "Designed around student learning needs.",

            whyCard3Title: "Accessible Education",
            whyCard3Desc: "Making learning easier for everyone.",

            ctaTitle: "Your Learning. Your Language. Your Future.",
            ctaDescription: "Start your journey towards smarter learning.",
            ctaButton: "Explore BhashaBridge",

            footerTagline: "Learn Without Language Barriers."
        },

        // GUJARATI
        gu: {
            navHome: "હોમ",
            navAssistant: "AI સહાયક",
            navTools: "અભ્યાસ સાધનો",
            navProgress: "મારી પ્રગતિ",
            navGetStarted: "શરૂ કરો",
            navPhoto: "ફોટો દ્વારા શિક્ષણ",
            navPdf: "PDF દ્વારા શિક્ષણ",
            navPlanner: "અભ્યાસ આયોજન",
            heroLabel: "AI આધારિત બહુભાષી શિક્ષણ",
            heroTitle: "ભાષાના અવરોધ વિના શીખો.",
            heroDescription: "તમારી ભાષા તમારા જ્ઞાનની મર્યાદા ન બનવી જોઈએ. AI આધારિત બહુભાષી શિક્ષણ સાથે શીખો, સમજો અને અભ્યાસ કરો.",
            getStarted: "શરૂ કરો",
            exploreFeatures: "સુવિધાઓ જાણો",

            visualTitle: "વધુ સારી રીતે શીખો",
            visualDescription: "તમારી ભાષામાં જ્ઞાન મેળવો.",

            featuresLabel: "અમારી સુવિધાઓ",
            featuresTitle: "વધુ સારી રીતે શીખવા માટે જરૂરી બધું",
            featuresDescription: "શિક્ષણને સરળ અને દરેક માટે સુલભ બનાવવા માટે શક્તિશાળી અભ્યાસ સાધનો.",

            feature1Title: "AI લર્નિંગ સહાયક",
            feature1Desc: "પ્રશ્નો પૂછો અને તમારી પસંદગીની ભાષામાં મુશ્કેલ વિષયો સમજો.",

            feature2Title: "વ્યાખ્યાનમાંથી નોંધો",
            feature2Desc: "વર્ગખંડના વ્યાખ્યાનોને વ્યવસ્થિત અભ્યાસ નોંધોમાં ફેરવો.",

            feature3Title: "ફોટો/PDF માંથી શિક્ષણ",
            feature3Desc: "શૈક્ષણિક દસ્તાવેજો અને ફોટાને સરળતાથી સમજી શકાય તેવી સામગ્રીમાં ફેરવો.",

            feature4Title: "AI નોંધો અને સમજૂતીઓ",
            feature4Desc: "સરળ સમજૂતીઓ અને વ્યવસ્થિત અભ્યાસ નોંધો મેળવો.",

            feature5Title: "AI ક્વિઝ જનરેટર",
            feature5Desc: "આપમેળે તૈયાર થયેલી ક્વિઝ દ્વારા તમારા જ્ઞાનનો અભ્યાસ કરો.",

            feature6Title: "સ્માર્ટ અભ્યાસ આયોજન",
            feature6Desc: "તમારા અભ્યાસના સમયનું આયોજન કરો અને લક્ષ્યો સંભાળો.",

            feature7Title: "વિદ્યાર્થી પ્રગતિ ટ્રેકર",
            feature7Desc: "તમારી અભ્યાસ પ્રગતિ તપાસો અને સુધારાની જરૂરિયાત ઓળખો.",

            feature8Title: "બહુભાષી અને વોઇસ સુવિધાઓ",
            feature8Desc: "અનેક ભાષાઓમાં સરળ અને સુલભ શિક્ષણનો અનુભવ મેળવો.",

            comingSoon: "ટૂંક સમયમાં આવશે",

            howLabel: "સરળ શિક્ષણ",
            howTitle: "BhashaBridge કેવી રીતે કાર્ય કરે છે?",
            howDescription: "અભ્યાસ સામગ્રીથી વધુ સારી સમજણ સુધીની સરળ સફર.",

            step1Title: "01. અપલોડ કરો",
            step1Desc: "તમારી અભ્યાસ સામગ્રી આપો.",

            step2Title: "02. સમજો",
            step2Desc: "તમારી ભાષામાં વિષયો સમજો.",

            step3Title: "03. અભ્યાસ કરો",
            step3Desc: "અભ્યાસ કરો અને તમારા જ્ઞાનની કસોટી કરો.",

            step4Title: "04. સુધારો કરો",
            step4Desc: "તમારા અભ્યાસના લક્ષ્યો તરફ આગળ વધો.",

            whyLabel: "અમારો હેતુ",
            whyTitle: "BhashaBridge શા માટે પસંદ કરવું?",
            whyDescription: "વ્યક્તિ કઈ ભાષા બોલે છે તે ધ્યાનમાં લીધા વિના શિક્ષણ દરેક માટે સુલભ હોવું જોઈએ.",

            whyCard1Title: "ભાષાની સ્વતંત્રતા",
            whyCard1Desc: "ગુજરાતી, હિન્દી અને અંગ્રેજીમાં શીખો.",

            whyCard2Title: "વિદ્યાર્થી કેન્દ્રિત",
            whyCard2Desc: "વિદ્યાર્થીઓની અભ્યાસ જરૂરિયાતોને ધ્યાનમાં રાખીને બનાવેલું.",

            whyCard3Title: "સુલભ શિક્ષણ",
            whyCard3Desc: "દરેક માટે શિક્ષણને વધુ સરળ બનાવવું.",

            ctaTitle: "તમારું શિક્ષણ. તમારી ભાષા. તમારું ભવિષ્ય.",
            ctaDescription: "સ્માર્ટ શિક્ષણ તરફની તમારી સફર શરૂ કરો.",
            ctaButton: "BhashaBridge જાણો",

            footerTagline: "ભાષાના અવરોધ વિના શીખો."
        },

        // HINDI
        hi: {
            navHome: "होम",
            navAssistant: "AI सहायक",
            navTools: "अध्ययन उपकरण",
            navProgress: "मेरी प्रगति",
            navGetStarted: "शुरू करें",
            navPhoto: "फोटो से शिक्षा",
            navPdf: "PDF से शिक्षा",
            navPlanner: "अध्ययन योजनाकार",
            heroLabel: "AI आधारित बहुभाषी शिक्षा",
            heroTitle: "भाषा की बाधाओं के बिना सीखें।",
            heroDescription: "आपकी भाषा आपके ज्ञान की सीमा नहीं बननी चाहिए। AI आधारित बहुभाषी शिक्षा के साथ सीखें, समझें और अभ्यास करें।",
            getStarted: "शुरू करें",
            exploreFeatures: "सुविधाएँ जानें",

            visualTitle: "बेहतर तरीके से सीखें",
            visualDescription: "अपनी भाषा में ज्ञान प्राप्त करें।",

            featuresLabel: "हमारी सुविधाएँ",
            featuresTitle: "बेहतर सीखने के लिए आपको जो चाहिए",
            featuresDescription: "शिक्षा को आसान और सभी के लिए सुलभ बनाने वाले शक्तिशाली अध्ययन उपकरण।",

            feature1Title: "AI लर्निंग सहायक",
            feature1Desc: "प्रश्न पूछें और अपनी पसंदीदा भाषा में कठिन विषयों को समझें।",

            feature2Title: "लेक्चर से नोट्स",
            feature2Desc: "कक्षा के व्याख्यानों को व्यवस्थित अध्ययन नोट्स में बदलें।",

            feature3Title: "फोटो/PDF से शिक्षा",
            feature3Desc: "शैक्षिक दस्तावेज़ों और तस्वीरों को आसानी से समझ आने वाली सामग्री में बदलें।",

            feature4Title: "AI नोट्स और स्पष्टीकरण",
            feature4Desc: "सरल स्पष्टीकरण और व्यवस्थित अध्ययन नोट्स प्राप्त करें।",

            feature5Title: "AI क्विज़ जनरेटर",
            feature5Desc: "स्वचालित रूप से तैयार क्विज़ के साथ अपने ज्ञान का अभ्यास करें।",

            feature6Title: "स्मार्ट अध्ययन योजनाकार",
            feature6Desc: "अपने अध्ययन सत्रों को व्यवस्थित करें और अपने लक्ष्य पूरे करें।",

            feature7Title: "छात्र प्रगति ट्रैकर",
            feature7Desc: "अपनी अध्ययन प्रगति देखें और सुधार के क्षेत्रों की पहचान करें।",

            feature8Title: "बहुभाषी और वॉइस सुविधाएँ",
            feature8Desc: "कई भाषाओं में सुलभ शिक्षा का अनुभव प्राप्त करें।",

            comingSoon: "जल्द आ रहा है",

            howLabel: "आसान शिक्षा",
            howTitle: "BhashaBridge कैसे काम करता है?",
            howDescription: "अध्ययन सामग्री से बेहतर समझ तक का आसान सफर।",

            step1Title: "01. अपलोड करें",
            step1Desc: "अपनी अध्ययन सामग्री दें।",

            step2Title: "02. समझें",
            step2Desc: "अपनी भाषा में विषयों को समझें।",

            step3Title: "03. अभ्यास करें",
            step3Desc: "अभ्यास करें और अपने ज्ञान की जाँच करें।",

            step4Title: "04. सुधार करें",
            step4Desc: "अपने अध्ययन लक्ष्यों की ओर आगे बढ़ें।",

            whyLabel: "हमारा उद्देश्य",
            whyTitle: "BhashaBridge क्यों चुनें?",
            whyDescription: "शिक्षा सभी के लिए सुलभ होनी चाहिए, चाहे वे कोई भी भाषा बोलते हों।",

            whyCard1Title: "भाषा की स्वतंत्रता",
            whyCard1Desc: "गुजराती, हिंदी और अंग्रेज़ी में सीखें।",

            whyCard2Title: "छात्र केंद्रित",
            whyCard2Desc: "छात्रों की अध्ययन आवश्यकताओं को ध्यान में रखकर बनाया गया।",

            whyCard3Title: "सुलभ शिक्षा",
            whyCard3Desc: "सभी के लिए सीखना आसान बनाना।",

            ctaTitle: "आपकी शिक्षा। आपकी भाषा। आपका भविष्य।",
            ctaDescription: "बेहतर शिक्षा की ओर अपनी यात्रा शुरू करें।",
            ctaButton: "BhashaBridge देखें",

            footerTagline: "भाषा की बाधाओं के बिना सीखें।"
        }

    };


    // =====================================
    // 2. LANGUAGE SWITCHING
    // =====================================

    const languageSelector = document.querySelector("#languageSelector");

    function changeLanguage(language) {

        // Use English if an unsupported language is selected
        if (!translations[language]) {
            language = "en";
        }

        // Find all elements having data-i18n
        const elements = document.querySelectorAll("[data-i18n]");

        elements.forEach(function (element) {

            const key = element.getAttribute("data-i18n");

            if (translations[language][key] !== undefined) {
                element.textContent = translations[language][key];
            }

        });

        // Update page language
        document.documentElement.lang = language;

        // Save selected language
        localStorage.setItem("bhashaBridgeLanguage", language);

    }

    // Read previously saved language
    const savedLanguage = localStorage.getItem("bhashaBridgeLanguage") || "en";

    if (languageSelector) {

        languageSelector.value = savedLanguage;

        languageSelector.addEventListener("change", function () {
            changeLanguage(this.value);
        });

    }

    // Apply language when page loads
    changeLanguage(savedLanguage);


    // =====================================
    // 3. MOBILE MENU
    // =====================================

    const menuButton = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    // Connect mobile menu button with navigation menu
    menuButton.setAttribute("aria-controls", "navMenu");
    if (menuButton && navMenu) {

        menuButton.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            const isOpen = navMenu.classList.contains("active");

            menuButton.setAttribute("aria-expanded", isOpen);

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close menu after clicking a navigation link
        const navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

                menuButton.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

    }


    // =====================================
    // 4. SMOOTH SCROLLING
    // =====================================

    const allLinks = document.querySelectorAll('a[href^="#"]');

    allLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (targetId === "#") {
                return;
            }

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 5. SUCCESS MESSAGE
    // =====================================


    // =====================================
    // 6. PDF UPLOAD AND TEXT EXTRACTION
    // =====================================

    const pdfFileInput = document.querySelector("#pdfFile");
    const fileNameDisplay = document.querySelector("#fileName");
    // Store extracted PDF text for other learning tools
    let latestExtractedPdfText = "";

    if (pdfFileInput && fileNameDisplay) {

        // Create Upload Button
        const uploadButton = document.createElement("button");

        uploadButton.type = "button";
        uploadButton.className = "primary-button";
        uploadButton.textContent = "Upload and Extract Text";
        uploadButton.disabled = true;
        uploadButton.style.marginTop = "15px";

        // Create Result Container
        const resultContainer = document.createElement("div");

        resultContainer.id = "pdfResult";
        // STEP 12.11.9 - Make PDF extraction updates accessible
resultContainer.setAttribute("aria-live", "polite");
resultContainer.setAttribute("aria-atomic", "true");
resultContainer.setAttribute("role", "status");
        resultContainer.style.marginTop = "20px";
        resultContainer.style.padding = "15px";
        resultContainer.style.borderRadius = "10px";
        resultContainer.style.whiteSpace = "pre-wrap";
        resultContainer.style.overflowWrap = "anywhere";

        // Add elements to the PDF section
        fileNameDisplay.insertAdjacentElement(
            "afterend",
            uploadButton
        );

        uploadButton.insertAdjacentElement(
            "afterend",
            resultContainer
        );

        // Detect Selected PDF
        pdfFileInput.addEventListener("change", function () {

            const file = this.files[0];

            resultContainer.textContent = "";
            latestExtractedPdfText = "";
            if (!file) {

                fileNameDisplay.textContent = "No file selected";
                uploadButton.disabled = true;

                return;
            }

            if (!file.name.toLowerCase().endsWith(".pdf")) {

                fileNameDisplay.textContent = "Only PDF files are allowed.";
                uploadButton.disabled = true;

                return;
            }

            if (file.size > 10 * 1024 * 1024) {

                fileNameDisplay.textContent = "PDF must be smaller than 10 MB.";
                uploadButton.disabled = true;

                return;
            }

            fileNameDisplay.textContent = "Selected: " + file.name;

            uploadButton.disabled = false;

        });

        // Upload PDF and Extract Text
        uploadButton.addEventListener("click", async function () {

            const file = pdfFileInput.files[0];

            if (!file) {
                return;
            }

            const formData = new FormData();

            formData.append("pdf", file);

            uploadButton.disabled = true;
            uploadButton.textContent = "Processing PDF...";

            resultContainer.textContent = "Please wait. Reading your PDF...";

            try {

                const response = await fetch("/api/extract-text", {
                    method: "POST",
                    body: formData
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "PDF processing failed.");
                }

                resultContainer.textContent = "";

                const successMessage = document.createElement("h3");

                successMessage.textContent = "PDF Text Extracted Successfully!";

                const extractedText = document.createElement("pre");

                extractedText.textContent = data.extracted_text;
                // Make extracted text available to the Notes Generator
                latestExtractedPdfText = data.extracted_text;
                extractedText.style.whiteSpace = "pre-wrap";
                extractedText.style.overflowWrap = "anywhere";
                extractedText.style.fontFamily = "inherit";

                resultContainer.appendChild(successMessage);

                resultContainer.appendChild(extractedText);


                // Create AI explanation language selector
                const languageLabel = document.createElement("p");
                languageLabel.textContent = "Choose Explanation Language:";

                const languageSelector = document.createElement("select");
                languageSelector.id = "explanationLanguage";
                languageSelector.style.padding = "10px";
                languageSelector.style.margin = "10px 0";
                languageSelector.style.borderRadius = "8px";

                const languages = [
                    { value: "English", text: "English" },
                    { value: "Gujarati", text: "ગુજરાતી (Gujarati)" },
                    { value: "Hindi", text: "हिन्दी (Hindi)" }
               ];

               languages.forEach(function(language) {
                    const option = document.createElement("option");
                    option.value = language.value;
                    option.textContent = language.text;
                    languageSelector.appendChild(option);
           });

           // Create AI explanation button
           const explainButton = document.createElement("button");
           explainButton.type = "button";
           explainButton.className = "primary-button";
           explainButton.textContent = "Generate AI Explanation";
           explainButton.style.margin = "10px";

           // Create explanation result area
           const explanationResult = document.createElement("div");

           // Apply professional AI explanation card styling
           explanationResult.className = "ai-explanation-card";

            
          // Format AI explanation for better readability
         function displayFormattedExplanation(markdown) {

             explanationResult.innerHTML = "";
             
         // Create professional AI card header
             const cardHeader = document.createElement("div");
             cardHeader.className = "ai-explanation-header";

             const cardTitle = document.createElement("h2");
             cardTitle.textContent = "✨ BhashaBridge AI Learning Assistant";

             const statusLabel = document.createElement("span");
             statusLabel.className = "ai-generated-label";
             statusLabel.textContent = "✓ AI Generated";

             cardHeader.appendChild(cardTitle);
             cardHeader.appendChild(statusLabel);

             explanationResult.appendChild(cardHeader);
             
        
// =====================================
// SARVAM AI TEXT-TO-SPEECH CONTROLS
// =====================================

const speechControls = document.createElement("div");
speechControls.className = "speech-controls";
speechControls.style.margin = "15px 0";
speechControls.style.display = "flex";
speechControls.style.gap = "10px";
speechControls.style.flexWrap = "wrap";

// Listen Button
const listenButton = document.createElement("button");
listenButton.type = "button";
listenButton.className = "primary-button";
listenButton.textContent = "🔊 Listen";
listenButton.setAttribute("aria-label", "Listen to AI explanation");

// Pause / Resume Button
const pauseButton = document.createElement("button");
pauseButton.type = "button";
pauseButton.className = "secondary-button";
pauseButton.textContent = "⏸ Pause / Resume";
pauseButton.setAttribute("aria-label", "Pause or resume speech");

// Stop Button
const stopButton = document.createElement("button");
stopButton.type = "button";
stopButton.className = "secondary-button";
stopButton.textContent = "⏹ Stop";
stopButton.setAttribute("aria-label", "Stop speech playback");

// Speech Status
const speechStatus = document.createElement("span");

speechStatus.setAttribute("role", "status");
speechStatus.setAttribute("aria-live", "polite");
speechStatus.setAttribute("aria-atomic", "true");

speechStatus.style.fontSize = "13px";
// Add buttons to controls
speechControls.appendChild(listenButton);
speechControls.appendChild(pauseButton);
speechControls.appendChild(stopButton);
speechControls.appendChild(speechStatus);

explanationResult.appendChild(speechControls);

// Audio variables
let currentSpeechAudio = null;
let currentAudioUrl = null;

// Stop and clean up previous audio
function cleanupSpeechAudio() {

    if (currentSpeechAudio) {
        currentSpeechAudio.pause();
        currentSpeechAudio.currentTime = 0;
        currentSpeechAudio = null;
    }

    if (currentAudioUrl) {
        URL.revokeObjectURL(currentAudioUrl);
        currentAudioUrl = null;
    }
}

// =====================================
// LISTEN BUTTON - SARVAM AI
// =====================================

listenButton.addEventListener("click", async function() {

    // Remove Markdown formatting
    const cleanText = markdown
        .replace(/^#{1,6}\s+/gm, "")
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .replace(/^\s*[-*]\s+/gm, "")
        .replace(/^---+$/gm, "")
        .replace(/[`*_]/g, "")
        .replace(/\s+/g, " ")
        .trim();

    if (!cleanText) {
        speechStatus.textContent = "No text available for speech.";
        return;
    }

    if (cleanText.length > 2500) {
        speechStatus.textContent =
            "Text is too long. Maximum 2500 characters.";
        return;
    }

    // Stop previous audio
    cleanupSpeechAudio();

    listenButton.disabled = true;
    speechStatus.textContent = "Generating speech...";

    try {

        // Request speech from Flask backend
        const response = await fetch("/api/text-to-speech", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: cleanText,
                language: languageSelector.value
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Speech generation failed."
            );
        }

        if (!result.audio_base64) {
            throw new Error("No audio received from Sarvam AI.");
        }

        // Convert Base64 audio into a playable audio file
        const binaryAudio = atob(result.audio_base64);
        const audioBytes = new Uint8Array(binaryAudio.length);

        for (let i = 0; i < binaryAudio.length; i++) {
            audioBytes[i] = binaryAudio.charCodeAt(i);
        }

        const audioBlob = new Blob(
            [audioBytes],
            { type: result.audio_type || "audio/wav" }
        );

        currentAudioUrl = URL.createObjectURL(audioBlob);

        currentSpeechAudio = new Audio(currentAudioUrl);

        // Audio completed
        currentSpeechAudio.onended = function() {
            speechStatus.textContent = "Speech completed.";
            cleanupSpeechAudio();
        };

        // Audio error
        currentSpeechAudio.onerror = function() {
            speechStatus.textContent = "Audio playback failed.";
            cleanupSpeechAudio();
        };

        // Play audio
        await currentSpeechAudio.play();

        speechStatus.textContent = "Playing...";

    } catch (error) {

        speechStatus.textContent = error.message;

        console.error("Sarvam TTS Error:", error);

        cleanupSpeechAudio();

    } finally {

        listenButton.disabled = false;

    }
});

// =====================================
// PAUSE / RESUME BUTTON
// =====================================

pauseButton.addEventListener("click", async function() {

    if (!currentSpeechAudio) {
        speechStatus.textContent = "No speech is playing.";
        return;
    }

    if (currentSpeechAudio.paused) {

        try {
            await currentSpeechAudio.play();
            speechStatus.textContent = "Resumed.";
        } catch (error) {
            speechStatus.textContent = "Could not resume audio.";
        }

    } else {

        currentSpeechAudio.pause();
        speechStatus.textContent = "Paused.";

    }

});

// =====================================
// STOP BUTTON
// =====================================

stopButton.addEventListener("click", function() {

    cleanupSpeechAudio();

    speechStatus.textContent = "Speech stopped.";

});

const lines = markdown.split("\n");

lines.forEach(function(line) {

    line = line.trim();

    if (!line) {
        return;
    }

    let element;

         // Remove horizontal separators
           if (/^---+$/.test(line)) {
           return;
         }

         // Format all Markdown headings
         const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);

        if (headingMatch) {
          const headingLevel = headingMatch[1].length;

          element = document.createElement("h" + headingLevel);

          line = headingMatch[2];
        }


        // Format bullet points
        else if (line.startsWith("* ") || line.startsWith("- ")) {
            element = document.createElement("p");
            line = "• " + line.substring(2);
        }
        else {
            element = document.createElement("p");
        }

        // Format bold text safely
        const parts = line.split(/(\*\*.*?\*\*)/g);

        parts.forEach(function(part) {

            if (part.startsWith("**") && part.endsWith("**")) {

                const bold = document.createElement("strong");
                bold.textContent = part.slice(2, -2);
                element.appendChild(bold);

            } else {

                element.appendChild(
                    document.createTextNode(part)
                );

            }

        });

        explanationResult.appendChild(element);

    });
}


           explanationResult.id = "aiExplanationResult";
           explanationResult.style.marginTop = "15px";
           explanationResult.style.whiteSpace = "pre-wrap";
           // STEP 12.11.4 - Make AI explanation updates accessible
           explanationResult.setAttribute("aria-live", "polite");
           explanationResult.setAttribute("aria-atomic", "true");
           // Add controls to the result container
           resultContainer.appendChild(languageLabel);
           resultContainer.appendChild(languageSelector);
           resultContainer.appendChild(explainButton);
           resultContainer.appendChild(explanationResult);
           

// =====================================
// AI QUIZ GENERATOR BUTTON
// =====================================

const quizButton = document.createElement("button");

quizButton.type = "button";
quizButton.className = "primary-button";
quizButton.textContent = "Generate AI Quiz";
quizButton.style.marginTop = "20px";

const quizResult = document.createElement("div");
quizResult.id = "aiQuizResult";
quizResult.style.marginTop = "20px";
// STEP 12.11.3 - Make quiz updates accessible
quizResult.setAttribute("aria-live", "polite");
quizResult.setAttribute("aria-atomic", "true");
// Add quiz button and result area
resultContainer.appendChild(quizButton);
resultContainer.appendChild(quizResult);


// =====================================
// GENERATE QUIZ USING GEMINI AI
// =====================================

quizButton.addEventListener("click", async function () {

    const pdfText = latestExtractedPdfText;
    const selectedLanguage = languageSelector.value;

    if (!pdfText.trim()) {
        quizResult.textContent = "Please upload and extract a PDF or photo first.";
        return;
    }

    quizButton.disabled = true;
    quizButton.textContent = "Generating Quiz...";

    quizResult.textContent =
        "Please wait. Gemini AI is preparing your quiz...";

    try {

        const response = await fetch("/api/generate-quiz", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                extracted_text: pdfText,
                language: selectedLanguage
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Quiz generation failed."
            );
        }

       
quizResult.innerHTML = "";

const quizHeading = document.createElement("h2");
quizHeading.textContent = "📝 Your AI Generated Quiz";
quizHeading.style.marginBottom = "20px";

quizResult.appendChild(quizHeading);

// Display each generated question
result.questions.forEach(function(question, index) {

    const questionCard = document.createElement("div");

    questionCard.style.padding = "20px";
    questionCard.style.marginBottom = "18px";
    questionCard.style.border = "1px solid #e5e7eb";
    questionCard.style.borderRadius = "12px";
    questionCard.style.background = "#ffffff";

    const questionTitle = document.createElement("h3");

questionTitle.textContent =
    "Question " + (index + 1) + ": " + question.question;

// Give each question an accessible group name
questionTitle.id = "bh-question-title-" + index;

questionCard.setAttribute("role", "group");

questionCard.setAttribute(
    "aria-labelledby",
    questionTitle.id
);

questionCard.appendChild(questionTitle);
    // Display four selectable options
    question.options.forEach(function(option, optionIndex) {

        const optionLabel = document.createElement("label");

        optionLabel.style.display = "block";
        optionLabel.style.padding = "10px";
        optionLabel.style.marginTop = "8px";
        optionLabel.style.cursor = "pointer";

        const radio = document.createElement("input");

radio.type = "radio";
radio.name = "bh-question-" + index;
radio.value = option;

radio.setAttribute(
    "aria-label",
    "Question " + (index + 1) + ", option: " + option
);

radio.style.marginRight = "10px";
        optionLabel.appendChild(radio);
        optionLabel.appendChild(
            document.createTextNode(option)
        );

        questionCard.appendChild(optionLabel);
    });

    quizResult.appendChild(questionCard);
          

// Create Submit Quiz button
const submitQuizButton = document.createElement("button");

// Remove previously created Submit Quiz button
const existingSubmitButton =
    quizResult.querySelector(".quiz-submit-button");

if (existingSubmitButton) {
    existingSubmitButton.remove();
}
submitQuizButton.type = "button";
submitQuizButton.className = "primary-button quiz-submit-button";
submitQuizButton.textContent = "Submit Quiz";
submitQuizButton.style.marginTop = "20px";

// Add Submit button to quiz
quizResult.appendChild(submitQuizButton);


// =====================================
// QUIZ SUBMISSION AND SCORE EVALUATION
// =====================================

submitQuizButton.addEventListener("click", function () {
// Prevent submitting the same quiz more than once
if (submitQuizButton.disabled) {
    return;
}

submitQuizButton.disabled = true;
    let score = 0;
    let incorrectAnswers = 0;
    let unansweredAnswers = 0;
    // Check each question
    result.questions.forEach(function(question, index) {

        const selectedOption = quizResult.querySelector(
            'input[name="bh-question-' + index + '"]:checked'
        );

        const questionCards = quizResult.querySelectorAll(":scope > div");
        const questionCard = questionCards[index];

        const feedback = document.createElement("p");

feedback.setAttribute("role", "status");
feedback.setAttribute("aria-live", "polite");
feedback.setAttribute("aria-atomic", "true");

feedback.style.marginTop = "12px";
feedback.style.padding = "10px";
feedback.style.borderRadius = "8px";

        if (!selectedOption) {
            
            unansweredAnswers++;

            feedback.textContent =
                "Not answered. Correct answer: " +
                question.correct_answer;

        } else if (selectedOption.value === question.correct_answer) {

            score++;

            feedback.textContent =
                "✓ Correct answer! " + question.explanation;

        } else {
            incorrectAnswers++;
            feedback.textContent =
                "✗ Incorrect. Correct answer: " +
                question.correct_answer +
                ". " + question.explanation;
        }

        questionCard.appendChild(feedback);
    });

    // Display final score
    const scoreResult = document.createElement("h2");

scoreResult.setAttribute("role", "status");
scoreResult.setAttribute("aria-live", "polite");
scoreResult.setAttribute("aria-atomic", "true");

scoreResult.textContent =
    "Your Score: " + score + " / " + result.questions.length;
    // Style the quiz score display
scoreResult.style.textAlign = "center";
scoreResult.style.fontSize = "28px";
scoreResult.style.fontWeight = "bold";
scoreResult.style.marginTop = "20px";
scoreResult.style.marginBottom = "15px";
scoreResult.style.padding = "15px";
scoreResult.style.borderRadius = "12px";
scoreResult.style.backgroundColor = "#f0f4ff";
scoreResult.style.color = "#263b80";
    scoreResult.style.marginTop = "25px";
    scoreResult.style.padding = "18px";
    scoreResult.style.textAlign = "center";
    scoreResult.style.borderRadius = "10px";

    quizResult.appendChild(scoreResult);
    // Move keyboard focus to the quiz score after submission
scoreResult.setAttribute("tabindex", "-1");
scoreResult.focus();
    // Display answer summary
const summaryResult = document.createElement("p");

summaryResult.textContent =
    "Correct Answers: " + score +
    " | Incorrect Answers: " + incorrectAnswers +
    " | Unanswered: " + unansweredAnswers;

summaryResult.style.textAlign = "center";
summaryResult.style.marginTop = "12px";
summaryResult.style.fontSize = "16px";

quizResult.appendChild(summaryResult);

// Calculate quiz percentage
const percentage = Math.round(
    (score / result.questions.length) * 100
);

// Save quiz result for Student Progress Tracker
let quizHistory = [];

try {
    quizHistory = JSON.parse(
        localStorage.getItem("bhashaBridgeQuizHistory")
    ) || [];

    if (!Array.isArray(quizHistory)) {
        quizHistory = [];
    }
} catch (error) {
    quizHistory = [];
}

quizHistory.push({
    score: score,
    total: result.questions.length,
    percentage: percentage,
    date: new Date().toLocaleString()
});

localStorage.setItem(
    "bhashaBridgeQuizHistory",
    JSON.stringify(quizHistory)
);
// Refresh Student Progress Tracker
updateStudentProgressTracker();
// Display percentage
const percentageResult = document.createElement("p");

percentageResult.textContent =
    "Percentage: " + percentage + "%";

percentageResult.style.textAlign = "center";
percentageResult.style.fontWeight = "bold";
percentageResult.style.fontSize = "18px";

quizResult.appendChild(percentageResult);

// Display performance message
const performanceMessage = document.createElement("p");

if (percentage === 100) {
    performanceMessage.textContent =
        "Excellent! Outstanding work!";
} else if (percentage >= 80) {
    performanceMessage.textContent =
        "Great job!";
} else if (percentage >= 60) {
    performanceMessage.textContent =
        "Good effort! Keep practising.";
} else {
    performanceMessage.textContent =
        "Keep learning. You can improve!";
}
// Apply colors based on quiz performance
if (percentage >= 80) {

    // Excellent performance
    scoreResult.style.backgroundColor = "#e6f7ec";
    scoreResult.style.color = "#187a3d";

    performanceMessage.style.color = "#187a3d";

} else if (percentage >= 60) {

    // Good progress
    scoreResult.style.backgroundColor = "#e6f0ff";
    scoreResult.style.color = "#2457a6";

    performanceMessage.style.color = "#2457a6";

} else {

    // Needs improvement
    scoreResult.style.backgroundColor = "#fff0df";
    scoreResult.style.color = "#b85c00";

    performanceMessage.style.color = "#b85c00";
}

performanceMessage.style.fontWeight = "bold";
performanceMessage.style.padding = "8px";
performanceMessage.style.borderRadius = "8px";
performanceMessage.style.textAlign = "center";
performanceMessage.style.fontSize = "16px";

quizResult.appendChild(performanceMessage);

    // Disable all answer options
    const allOptions = quizResult.querySelectorAll('input[type="radio"]');

    allOptions.forEach(function(option) {
        option.disabled = true;
    });

    // Disable Submit button
    submitQuizButton.disabled = true;
    submitQuizButton.textContent = "Quiz Submitted";
    // Create Try Another Quiz button
    // Remove any previously created Try Another Quiz button
const existingTryAnotherButton =
    quizResult.querySelector(".quiz-try-again-button");

if (existingTryAnotherButton) {
    existingTryAnotherButton.remove();
}
const tryAnotherQuizButton = document.createElement("button");

tryAnotherQuizButton.type = "button";
tryAnotherQuizButton.className =
    "primary-button quiz-try-again-button";
tryAnotherQuizButton.textContent = "Try Another Quiz";
tryAnotherQuizButton.style.marginTop = "15px";
tryAnotherQuizButton.style.marginLeft = "10px";

// Add Try Another Quiz button
quizResult.appendChild(tryAnotherQuizButton);

// Generate a fresh quiz when clicked
tryAnotherQuizButton.addEventListener("click", function () {

    // Clear previous quiz and results
    quizResult.innerHTML = "";

    // Generate another quiz using the existing button
    quizButton.click();

});
});

});


    }
    catch (error) {

    console.error("Quiz generation failed:", error);

    quizResult.innerHTML = "";

    const errorMessage = document.createElement("p");

    errorMessage.textContent =
        "Sorry! We couldn't generate your quiz right now. Please try again.";

    errorMessage.style.color = "#b85c00";
    errorMessage.style.backgroundColor = "#fff0df";
    errorMessage.style.padding = "15px";
    errorMessage.style.borderRadius = "10px";
    errorMessage.style.textAlign = "center";
    errorMessage.style.fontWeight = "bold";

    quizResult.appendChild(errorMessage);

}
    finally {

        quizButton.disabled = false;
        quizButton.textContent = "Generate AI Quiz";

    }

});


         // Generate AI Explanation using Gemini API
            explainButton.addEventListener("click", async function() {

                const selectedLanguage = languageSelector.value;
                const pdfText = latestExtractedPdfText;

                explainButton.disabled = true;
                explainButton.textContent = "Generating Explanation...";

                explanationResult.textContent =
                   "Please wait. Gemini AI is preparing your explanation...";

                try {

                    const response = await fetch("/api/explain", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                  },
                      body: JSON.stringify({
                          extracted_text: pdfText,
                          language: selectedLanguage
                 })
                 });

                    const result = await response.json();

                      if (!response.ok) {
                           throw new Error(result.message || "AI explanation failed.");
                 }

                  displayFormattedExplanation(result.explanation);

                }
                catch (error) {

                  explanationResult.textContent =
                      "Error: " + error.message;

                }
                finally {

                        explainButton.disabled = false;
                        explainButton.textContent = "Generate AI Explanation";

               }

             });


                    }

             catch (error) {

                resultContainer.textContent = "Error: " + error.message;

            }

            finally {

                uploadButton.disabled = false;
                uploadButton.textContent = "Upload and Extract Text";

            }

        });

    }
    

    // =====================================
    // 7. AI NOTES GENERATOR
    // =====================================

    const generateNotesButton =
        document.querySelector("#generateNotesButton");

    const notesFormat =
        document.querySelector("#notesFormat");

    const notesLanguage =
        document.querySelector("#notesLanguage");

    const notesResult =
        document.querySelector("#notesResult");


    if (
        generateNotesButton &&
        notesFormat &&
        notesLanguage &&
        notesResult
    ) {

        generateNotesButton.addEventListener("click", async function () {

            // Check whether PDF text is available
            if (!latestExtractedPdfText.trim()) {

                notesResult.style.display = "block";

                notesResult.textContent =
                    "Please upload and extract a PDF or photo first.";

                return;
            }

            // Read selected options
            const selectedFormat = notesFormat.value;
            const selectedLanguage = notesLanguage.value;

            // Disable button while processing
            generateNotesButton.disabled = true;

            generateNotesButton.textContent =
                "Preparing Notes...";

            notesResult.style.display = "block";

            notesResult.textContent =
                "Please wait. Preparing your study notes...";

            try {

                // Send request to Flask backend
                const response = await fetch("/api/generate-notes", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        extracted_text: latestExtractedPdfText,
                        language: selectedLanguage,
                        format: selectedFormat
                    })
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Notes generation failed."
                    );
                }

                // Clear previous notes
                notesResult.innerHTML = "";

                // Display notes heading
                const heading = document.createElement("h2");

                heading.textContent =
                    selectedFormat === "short"
                        ? "Short Study Notes"
                        : "Detailed Study Notes";

                notesResult.appendChild(heading);

                // Display selected language
                const languageInfo = document.createElement("p");

                languageInfo.textContent =
                    "Selected Language: " + result.language;

                notesResult.appendChild(languageInfo);
                
                // Display AI generation status
                const previewInfo = document.createElement("p");

                previewInfo.textContent =
                    "Your study notes are ready!";

                notesResult.appendChild(previewInfo);

                // Display formatted AI notes safely
                const notesLines = result.notes.split("\n");

                notesLines.forEach(function (line) {

                    line = line.trim();

                    if (!line) {
                        return;
                    }

                    let notesElement;

                    // Format headings
                    const headingMatch =
                        line.match(/^(#{1,3})\s+(.*)$/);

                    if (headingMatch) {

                        const headingLevel =
                            headingMatch[1].length;

                        notesElement = document.createElement(
                            "h" + headingLevel
                        );

                        notesElement.textContent =
                            headingMatch[2];

                    }

                    // Format bullet points
                    else if (
                        line.startsWith("* ") ||
                        line.startsWith("- ")
                    ) {

                        notesElement =
                            document.createElement("p");

                        notesElement.textContent =
                            "• " + line.substring(2);

                    }

                    // Format normal paragraphs
                    else {

                        notesElement =
                            document.createElement("p");

                        notesElement.textContent = line;

                    }

                    notesResult.appendChild(notesElement);

                });


                // Prepare downloadable and copyable content
                const generatedNotesText = notesResult.innerText;

                // Create Copy Notes button
                const copyNotesButton = document.createElement("button");

                copyNotesButton.type = "button";
                copyNotesButton.className = "primary-button";
                copyNotesButton.textContent = "Copy Notes";
                copyNotesButton.style.marginTop = "15px";

                copyNotesButton.addEventListener("click", async function () {

                    try {

                        await navigator.clipboard.writeText(
                            generatedNotesText
                        );

                        copyNotesButton.textContent =
                            "Copied Successfully!";

                    } catch (error) {

                        copyNotesButton.textContent = "Copy Failed";

                    }

                });

                // Create Download Notes button
                const downloadNotesButton =
                    document.createElement("button");

                downloadNotesButton.type = "button";
                downloadNotesButton.className = "primary-button";
                downloadNotesButton.textContent = "Download Notes";
                downloadNotesButton.style.marginTop = "15px";
                downloadNotesButton.style.marginLeft = "10px";

                downloadNotesButton.addEventListener("click", function () {

                    const blob = new Blob(
                        [generatedNotesText],
                        { type: "text/plain;charset=utf-8" }
                    );

                    const downloadURL = URL.createObjectURL(blob);

                    const downloadLink = document.createElement("a");

                    downloadLink.href = downloadURL;
                    downloadLink.download =
                           "BhashaBridge_" +
                           selectedFormat.charAt(0).toUpperCase() +
                           selectedFormat.slice(1) +
                           "_" +
                           selectedLanguage +
                           "_Notes.txt";

                    downloadLink.click();

                    URL.revokeObjectURL(downloadURL);

                });

                // Add buttons to notes result
                notesResult.appendChild(copyNotesButton);
                notesResult.appendChild(downloadNotesButton);

            } catch (error) {

                console.error("Notes generation failed:", error);

                notesResult.textContent =
                    "Sorry! We couldn't prepare your notes right now. Please try again.";

            } finally {

                generateNotesButton.disabled = false;

                generateNotesButton.textContent =
                    "Generate AI Notes";

            }

        });

    }

    
// =====================================
// 8. SMART STUDY PLANNER
// =====================================

const dailyStudyTarget =
    document.querySelector("#dailyStudyTarget");

const studySubject =
    document.querySelector("#studySubject");

const studyTask =
    document.querySelector("#studyTask");

const studyDuration =
    document.querySelector("#studyDuration");

const addStudyTaskButton =
    document.querySelector("#addStudyTaskButton");

const studyTaskList =
    document.querySelector("#studyTaskList");

const clearStudyTasksButton =
    document.querySelector("#clearStudyTasksButton");

const studyProgressText =
    document.querySelector("#studyProgressText");

const studyProgressFill =
    document.querySelector("#studyProgressFill");

const studyTimeText =
    document.querySelector("#studyTimeText");
// Restore saved daily study target
const savedStudyTarget =
    localStorage.getItem("bhashaBridgeDailyTarget");

if (savedStudyTarget) {
    dailyStudyTarget.value = savedStudyTarget;
}
// Restore previously saved study tasks
let studyTasks = [];

try {

    studyTasks = JSON.parse(
        localStorage.getItem("bhashaBridgeStudyTasks")
    ) || [];

} catch (error) {

    studyTasks = [];

}


// Check that planner elements exist
if (
    dailyStudyTarget &&
    studySubject &&
    studyTask &&
    studyDuration &&
    addStudyTaskButton &&
    studyTaskList &&
    studyProgressText &&
    studyProgressFill &&
    studyTimeText
    && clearStudyTasksButton
) {

    // Update study progress
    function updateStudyProgress() {

        const totalTasks = studyTasks.length;

        const completedTasks = studyTasks.filter(
            function (task) {
                return task.completed;
            }
        );

        const completedCount = completedTasks.length;

        const completedMinutes = completedTasks.reduce(
            function (total, task) {
                return total + task.duration;
            },
            0
        );

        const targetMinutes =
            Number(dailyStudyTarget.value) || 0;

        const progressPercentage = totalTasks === 0
            ? 0
            : Math.round(
                (completedCount / totalTasks) * 100
            );

        studyProgressText.textContent =
            completedCount + " of " + totalTasks +
            " tasks completed (" + progressPercentage + "%)";

        studyProgressFill.style.width =
            progressPercentage + "%";
        studyProgressFill.parentElement.setAttribute(
    "aria-valuenow",
    progressPercentage
);
        studyTimeText.textContent =
            "Completed study time: " +
            completedMinutes + " / " +
            targetMinutes + " minutes";

    }


    // Display all study tasks
    function displayStudyTasks() {

        studyTaskList.innerHTML = "";
        // Save study tasks in browser storage
localStorage.setItem(
    "bhashaBridgeStudyTasks",
    JSON.stringify(studyTasks)
);
// Refresh Student Progress Tracker
updateStudentProgressTracker();
        if (studyTasks.length === 0) {

            studyTaskList.textContent =
                "No study tasks added yet.";

            updateStudyProgress();

            return;
        }

        studyTasks.forEach(function (task) {

            const taskCard = document.createElement("div");

            taskCard.className = "study-task-item";

            if (task.completed) {
                taskCard.classList.add("study-task-completed");
            }

            const taskDetails = document.createElement("div");

            taskDetails.className = "study-task-details";

            const subjectHeading = document.createElement("h4");

            subjectHeading.textContent = task.subject;

            const taskDescription = document.createElement("p");

            taskDescription.textContent = task.name;

            const durationText = document.createElement("p");

            durationText.textContent =
                "Study Duration: " + task.duration + " minutes";

            taskDetails.appendChild(subjectHeading);
            taskDetails.appendChild(taskDescription);
            taskDetails.appendChild(durationText);

            const completionLabel = document.createElement("label");

            const completionCheckbox =
                document.createElement("input");

            completionCheckbox.type = "checkbox";

            completionCheckbox.checked = task.completed;
            completionCheckbox.setAttribute(
    "aria-label",
    "Mark study task as complete: " + task.name
);
            completionCheckbox.addEventListener(
                "change",
                function () {

                    task.completed = completionCheckbox.checked;

                    displayStudyTasks();

                }
            );

            const checkboxText = document.createElement("span");

            checkboxText.textContent =
                task.completed ? "Completed" : "Mark Complete";

            completionLabel.appendChild(completionCheckbox);
            completionLabel.appendChild(checkboxText);

            taskCard.appendChild(taskDetails);
            taskCard.appendChild(completionLabel);
            
            // Create Delete Task button
            const deleteTaskButton =
                document.createElement("button");

            deleteTaskButton.type = "button";
            deleteTaskButton.textContent = "Delete";
            deleteTaskButton.setAttribute(
            "aria-label",
            "Delete study task: " + task.name
            );
            deleteTaskButton.className = "primary-button";

            deleteTaskButton.style.backgroundColor = "#dc3545";
            deleteTaskButton.style.marginTop = "10px";

            deleteTaskButton.addEventListener("click", function () {

                // Remove selected task
                studyTasks = studyTasks.filter(
                    function (item) {
                        return item !== task;
                    }
                );

                // Refresh task list and saved progress
                displayStudyTasks();

            });

            taskCard.appendChild(deleteTaskButton);

            studyTaskList.appendChild(taskCard);

        });

        updateStudyProgress();

    }


    // Add a new study task
    addStudyTaskButton.addEventListener(
        "click",
        function () {

            const subject = studySubject.value.trim();

            const taskName = studyTask.value.trim();

            const duration = Number(studyDuration.value);

            if (!subject || !taskName || !studyDuration.value) {

                alert("Please fill in all study task fields.");

                return;
            }

            if (
                !Number.isInteger(duration) ||
                duration < 1 ||
                duration > 1440
            ) {

                alert("Please enter a valid duration between 1 and 1440 minutes.");

                return;
            }

            studyTasks.push({
                subject: subject,
                name: taskName,
                duration: duration,
                completed: false
            });

            studySubject.value = "";

            studyTask.value = "";

            studyDuration.value = "";

            displayStudyTasks();

        }
    );


    // Update progress when daily target changes
    dailyStudyTarget.addEventListener(
        "input",
        function () {

            const target = Number(dailyStudyTarget.value);

            if (
                Number.isInteger(target) &&
                target >= 1 &&
                target <= 1440
            ) {
                localStorage.setItem(
                "bhashaBridgeDailyTarget",
                String(target)
               );
                updateStudyProgress();
            }

        }
    );
     
    // Clear all study tasks
    clearStudyTasksButton.addEventListener(
        "click",
        function () {

            if (studyTasks.length === 0) {
                alert("There are no study tasks to clear.");
                return;
            }

            const confirmClear = confirm(
                "Are you sure you want to delete all study tasks?"
            );

            if (confirmClear) {

                studyTasks = [];

                displayStudyTasks();

            }

        }
    );
    // Initial planner display
    displayStudyTasks();
}
/* =========================================
   STEP 9.4 - STUDENT PROGRESS TRACKER
========================================= */

// Select Progress Tracker elements
var totalQuizzesElement =
    document.querySelector("#totalQuizzes");

var averageQuizScoreElement =
    document.querySelector("#averageQuizScore");

var completedStudyTasksElement =
    document.querySelector("#completedStudyTasks");

var totalStudyTimeElement =
    document.querySelector("#totalStudyTime");

var overallProgressTextElement =
    document.querySelector("#overallProgressText");

var overallProgressFillElement =
    document.querySelector("#overallProgressFill");

var quizHistoryListElement =
    document.querySelector("#quizHistoryList");

var quizPerformanceChart =
    document.querySelector("#quizPerformanceChart");

// Refresh all Student Progress Tracker information
function updateStudentProgressTracker() {

    if (
        !totalQuizzesElement ||
        !averageQuizScoreElement ||
        !completedStudyTasksElement ||
        !totalStudyTimeElement ||
        !overallProgressTextElement ||
        !overallProgressFillElement ||
        !quizHistoryListElement
    ) {
        return;
    }

    // Read the latest saved quiz history
    let progressQuizHistory = [];

    try {

        progressQuizHistory = JSON.parse(
            localStorage.getItem("bhashaBridgeQuizHistory")
        ) || [];

        if (!Array.isArray(progressQuizHistory)) {
            progressQuizHistory = [];
        }

    } catch (error) {

        progressQuizHistory = [];

    }

    // Read the latest study tasks
    const progressStudyTasks =
        Array.isArray(studyTasks) ? studyTasks : [];

    // Calculate quiz statistics
    const totalQuizzes = progressQuizHistory.length;

    const averageQuizScore = totalQuizzes > 0
        ? Math.round(
            progressQuizHistory.reduce(function (sum, quiz) {
                return sum + Number(quiz.percentage || 0);
            }, 0) / totalQuizzes
        )
        : 0;

    // Calculate completed study tasks
    const completedTasks = progressStudyTasks.filter(
        function (task) {
            return task.completed === true;
        }
    );

    const completedTaskCount = completedTasks.length;

    // Calculate total study time
    const totalStudyMinutes = completedTasks.reduce(
        function (sum, task) {
            return sum + Number(task.duration || 0);
        },
        0
    );

    // Calculate task completion percentage
    const taskCompletionPercentage =
        progressStudyTasks.length > 0
            ? Math.round(
                (completedTaskCount / progressStudyTasks.length) * 100
            )
            : 0;

    // Update statistic cards
    totalQuizzesElement.textContent = totalQuizzes;

    averageQuizScoreElement.textContent =
        averageQuizScore + "%";

    completedStudyTasksElement.textContent =
        completedTaskCount;

    totalStudyTimeElement.textContent =
        totalStudyMinutes + " min";

    // Calculate overall learning progress
    const availableProgressScores = [];

    if (totalQuizzes > 0) {
        availableProgressScores.push(averageQuizScore);
    }

    if (progressStudyTasks.length > 0) {
        availableProgressScores.push(taskCompletionPercentage);
    }

    const overallProgress = availableProgressScores.length > 0
        ? Math.round(
            availableProgressScores.reduce(function (sum, value) {
                return sum + value;
            }, 0) / availableProgressScores.length
        )
        : 0;

    overallProgressFillElement.style.width =
        overallProgress + "%";
    overallProgressFillElement.setAttribute(
    "aria-valuenow",
    overallProgress
);
    overallProgressTextElement.textContent =
        availableProgressScores.length > 0
            ? "Your overall learning progress is " +
              overallProgress + "%."
            : "Start learning to track your progress.";

    // Display recent quiz history
    quizHistoryListElement.innerHTML = "";

    if (progressQuizHistory.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent =
            "No quiz history available yet.";

        quizHistoryListElement.appendChild(emptyMessage);

    } else {

        const recentQuizzes = progressQuizHistory
            .slice(-5)
            .reverse();

        recentQuizzes.forEach(function (quiz) {

            const historyItem =
                document.createElement("div");

            historyItem.className = "quiz-history-item";

            const dateText = document.createElement("p");

            dateText.textContent =
                quiz.date || "Date unavailable";

            const scoreText = document.createElement("p");

            scoreText.className = "quiz-history-score";

            scoreText.textContent =
                Number(quiz.score || 0) +
                "/" +
                Number(quiz.total || 0) +
                " (" +
                Number(quiz.percentage || 0) +
                "%)";

            historyItem.appendChild(dateText);
            historyItem.appendChild(scoreText);

            quizHistoryListElement.appendChild(historyItem);

        });

    }

    // STEP 9.7 - QUIZ PERFORMANCE CHART
    if (quizPerformanceChart) {

        quizPerformanceChart.innerHTML = "";

        if (progressQuizHistory.length === 0) {

            const emptyChartMessage =
                document.createElement("p");

            emptyChartMessage.textContent =
                "Complete a quiz to see your performance chart.";

            quizPerformanceChart.appendChild(emptyChartMessage);

        } else {

            const chartQuizzes =
                progressQuizHistory.slice(-5);

            chartQuizzes.forEach(function (quiz, index) {

                const barWrapper =
                    document.createElement("div");

                barWrapper.className =
                    "quiz-chart-bar-wrapper";

                const percentage = Math.min(
                    100,
                    Math.max(0, Number(quiz.percentage) || 0)
                );

                const percentageLabel =
                    document.createElement("span");

                percentageLabel.className =
                    "quiz-chart-percentage";

                percentageLabel.textContent =
                    percentage + "%";

                const bar =
                    document.createElement("div");

                bar.className = "quiz-chart-bar";

bar.style.height =
    Math.max(4, percentage) + "%";

bar.setAttribute("role", "img");

bar.setAttribute(
    "aria-label",
    "Quiz " + (index + 1) + " score: " + percentage + " percent"
);

                const chartLabel =
                    document.createElement("span");

                chartLabel.className =
                    "quiz-chart-label";

                chartLabel.textContent =
                    "Quiz " + (index + 1);

                barWrapper.appendChild(percentageLabel);
                barWrapper.appendChild(bar);
                barWrapper.appendChild(chartLabel);

                quizPerformanceChart.appendChild(barWrapper);

            });

        }

    }

}

// Display saved progress when the page loads
updateStudentProgressTracker();

/* END STEP 9.4 */

// STEP 11.3.3 - AI LEARNING ASSISTANT

const assistantLanguage = document.getElementById("assistantLanguage");
const assistantQuestion = document.getElementById("assistantQuestion");
const askAssistantButton = document.getElementById("askAssistantButton");
const assistantAnswer = document.getElementById("assistantAnswer");

if (
    assistantLanguage &&
    assistantQuestion &&
    askAssistantButton &&
    assistantAnswer
) {
    askAssistantButton.addEventListener("click", async function () {

        const question = assistantQuestion.value.trim();
        const language = assistantLanguage.value;

        if (!question) {
            assistantAnswer.textContent = "Please enter your question first.";
            assistantQuestion.focus();
            return;
        }

        askAssistantButton.disabled = true;
        askAssistantButton.textContent = "Generating Answer...";

        assistantAnswer.textContent = "Please wait. Your AI tutor is preparing an answer...";

        try {

            const response = await fetch("/api/ask-question", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: question,
                    language: language
                })
            });

            const result = await response.json();

            if (!response.ok || result.status !== "success") {
                throw new Error(
                    result.message || "Unable to generate an answer."
                );
            }

            assistantAnswer.textContent = result.answer;

        } catch (error) {

            console.error("AI Assistant Error:", error);

            assistantAnswer.textContent =
                "Sorry, we could not generate an answer. Please try again later.";

        } finally {

            askAssistantButton.disabled = false;
            askAssistantButton.textContent = "Ask AI Assistant";

        }

    });
}

// END STEP 11.3.3

// =====================================
// STEP 11.4.8 - LECTURE AUDIO FILE SELECTION
// =====================================

const lectureAudioFile = document.getElementById("lectureAudioFile");
const lectureAudioFileName = document.getElementById("lectureAudioFileName");

if (lectureAudioFile && lectureAudioFileName) {

    lectureAudioFile.addEventListener("change", function () {

        const selectedFile = lectureAudioFile.files[0];

        if (selectedFile) {
            lectureAudioFileName.textContent = selectedFile.name;
        } else {
            lectureAudioFileName.textContent =
                "No lecture recording selected";
        }

    });

}

// END STEP 11.4.8

// =====================================
// STEP 11.4.9 - LECTURE TRANSCRIPTION
// =====================================

const transcribeLectureButton =
    document.getElementById("transcribeLectureButton");

const lectureLanguage =
    document.getElementById("lectureLanguage");

const lectureTranscriptResult =
    document.getElementById("lectureTranscriptResult");

if (transcribeLectureButton) {

    transcribeLectureButton.addEventListener("click", async function () {

        const audioFile = lectureAudioFile.files[0];

        if (!audioFile) {
            lectureTranscriptResult.textContent =
                "Please select a lecture recording first.";
            return;
        }

        const formData = new FormData();

        formData.append("audio", audioFile);
        formData.append("language", lectureLanguage.value);

        transcribeLectureButton.disabled = true;

        lectureTranscriptResult.textContent =
            "Your lecture is being converted into text. Please wait...";

        try {

            const response = await fetch("/api/transcribe-lecture", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (!response.ok || data.status !== "success") {
                throw new Error(
                    data.message || "Lecture transcription failed."
                );
            }

            lectureTranscriptResult.textContent =
                data.transcript;

            // Save transcript for the next notes-generation step
            window.bhashaBridgeLectureTranscript = data.transcript;

            const generateLectureNotesButton =
                document.getElementById("generateLectureNotesButton");

            if (generateLectureNotesButton) {
                generateLectureNotesButton.disabled = false;
            }

        } catch (error) {

            lectureTranscriptResult.textContent =
                error.message || "Unable to transcribe the lecture.";

        } finally {

            transcribeLectureButton.disabled = false;

        }

    });

}

// END STEP 11.4.9

// =====================================
// STEP 11.4.10 - GENERATE LECTURE NOTES
// =====================================

const generateLectureNotesButton =
    document.getElementById("generateLectureNotesButton");

const lectureNotesLanguage =
    document.getElementById("lectureNotesLanguage");

const lectureNotesFormat =
    document.getElementById("lectureNotesFormat");

const lectureNotesResult =
    document.getElementById("lectureNotesResult");

if (generateLectureNotesButton) {

    generateLectureNotesButton.addEventListener("click", async function () {

        const transcript =
            window.bhashaBridgeLectureTranscript || "";

        if (!transcript.trim()) {

            lectureNotesResult.textContent =
                "Please transcribe a lecture before generating notes.";

            return;
        }

        // The existing AI Notes API accepts up to 20,000 characters.
        if (transcript.length > 20000) {

            lectureNotesResult.textContent =
                "This lecture transcript is longer than the current notes-generation limit of 20,000 characters. We will improve long-lecture support in a later development step.";

            return;
        }

        const selectedLanguage = lectureNotesLanguage.value;
        const selectedFormat = lectureNotesFormat.value;

        generateLectureNotesButton.disabled = true;

        generateLectureNotesButton.textContent =
            "Generating Lecture Notes...";

        lectureNotesResult.textContent =
            "Please wait. Gemini AI is preparing your lecture notes...";

        try {

            const response = await fetch("/api/generate-notes", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    extracted_text: transcript,
                    language: selectedLanguage,
                    format: selectedFormat

                })

            });

            const result = await response.json();

            if (!response.ok || result.status !== "success") {

                throw new Error(
                    result.message || "Lecture notes generation failed."
                );

            }

            lectureNotesResult.textContent =
                result.notes;

        } catch (error) {

            lectureNotesResult.textContent =
                "Error: " + error.message;

        } finally {

            generateLectureNotesButton.disabled = false;

            generateLectureNotesButton.textContent =
                "Generate Lecture Notes";

        }

    });

}

// END STEP 11.4.10

// =====================================
// STEP 11.5.6 - PHOTO TO LEARNING
// =====================================

// Get photo upload elements
const learningImageFile = document.getElementById("learningImageFile");
const learningImageFileName = document.getElementById("learningImageFileName");
const extractImageTextButton = document.getElementById("extractImageTextButton");
const imageTextResult = document.getElementById("imageTextResult");

// Show selected photo name
if (learningImageFile && learningImageFileName) {
    learningImageFile.addEventListener("change", function () {
        const selectedImage = learningImageFile.files[0];
        
        if (selectedImage) {
            learningImageFileName.textContent = selectedImage.name;
        } else {
            learningImageFileName.textContent = "No photo selected";
        }
    });
}

// Extract text from the selected photo
if (extractImageTextButton) {
    extractImageTextButton.addEventListener("click", async function () {

        const selectedImage = learningImageFile.files[0];
        // Clear previous extracted text when selecting a new photo
latestExtractedPdfText = "";
window.bhashaBridgeImageText = "";
        if (!selectedImage) {
            imageTextResult.textContent = "Please select a photo first.";
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(selectedImage.type)) {
            imageTextResult.textContent =
                "Please select a JPG, JPEG, PNG or WEBP image.";
            return;
        }

        if (selectedImage.size > 10 * 1024 * 1024) {
            imageTextResult.textContent =
                "Image size must not exceed 10 MB.";
            return;
        }

        const formData = new FormData();
        formData.append("image", selectedImage);

        extractImageTextButton.disabled = true;
        extractImageTextButton.textContent = "Extracting Text...";

        imageTextResult.textContent =
            "Please wait. AI is reading your photo...";

        try {
            const response = await fetch("/api/extract-image-text", {
                method: "POST",
                body: formData
            });

            const result = await response.json();

            if (!response.ok || result.status !== "success") {
                throw new Error(
                    result.message || "Text extraction failed."
                );
            }

            window.bhashaBridgeImageText = result.extracted_text;
            // Make photo text available to the existing Notes and Quiz Generators
            latestExtractedPdfText = result.extracted_text;
            imageTextResult.textContent = result.extracted_text;

        } catch (error) {
            imageTextResult.textContent =
                error.message || "Unable to extract text. Please try again.";

        } finally {
            extractImageTextButton.disabled = false;
            extractImageTextButton.textContent = "Extract Text from Photo";
        }
    });
}

// END STEP 11.5.6

// Display recent quiz history
    console.log("BhashaBridge JavaScript loaded successfully!");

});
