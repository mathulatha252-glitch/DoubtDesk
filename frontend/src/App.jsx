
import { useState, useEffect } from 'react'
import './App.css'
import Chatbot from './Chatbot'

const API = 'https://doubtdesk-0hw5.onrender.com'

const translations = {
  English: {
    dashboard:'Dashboard',about:'About DoubtDesk',explore:'Explore Doubts',doubts:'Doubts',
    settings:'Settings',ask:'Ask a Doubt',logout:'Logout',welcome:'Welcome',
    learningSpace:'YOUR LEARNING SPACE',learnTogether:'Learn together.',growTogether:'Grow together.',
    askQuestion:'Ask a Question',aboutPlatform:'ABOUT OUR PLATFORM',whatIs:'What is DoubtDesk?',
    preferredLanguage:'Preferred Language',saveLanguage:'Language preference saved successfully!',
    saving:'Saving language...',totalDoubts:'Total Doubts',totalAnswers:'Total Answers',
    acceptedAnswers:'Accepted Answers',totalUpvotes:'Total Upvotes',newDoubt:'Ask a New Doubt',
    title:'Doubt Title',description:'Description',topics:'Topics / Tags',post:'Post Doubt',
    search:'Search',reset:'Reset',latest:'Latest',mostAnswered:'Most Answered',
    mostUpvoted:'Most Upvoted',addAnswer:'Add Answer',communityAnswers:'Community Answers',
    noDoubts:'No doubts found',
    aiSuggested:'AI Suggested Answer',generateAIAnswer:'Generate AI Answer',
    generateAITags:'Generate AI Tags',aiGeneratedTags:'AI Generated Tags',
    open:'Open',solved:'Solved',answers:'Answers',upvotes:'Upvotes',
    edit:'Edit',delete:'Delete',accept:'Accept',acceptedAnswer:'Accepted Answer',
    saveChanges:'Save Changes',cancel:'Cancel',saveAnswer:'Save Answer',
    editAnswer:'Edit your answer...',addAnswerPrompt:'Enter your answer:',
    similarChecking:'Checking for similar doubts...',similarFound:'Similar Doubts Found!',
    similarDescription:'These questions may already have been asked. Check them before posting.',
    searchPlaceholder:'Search by title, description or tag...',
    questionPlaceholder:'What would you like to know?',
    descriptionPlaceholder:'Explain your doubt in detail...',
    tagsPlaceholder:'Example: Java, Python, HTML',
    sort:'Sort:',allTopics:'All Topics',questionCount:'Questions',
    mainMenu:'MAIN MENU',keepLearning:'Keep learning!',
    keepLearningText:'Every question is a step towards knowledge.',
    studentCommunity:'STUDENT COMMUNITY',
    welcomeText:'Have a question? Share it with the community. Knowledge grows when we help each other.',
    learnShare:'Learn smarter. Share knowledge. Grow together.',
    smartCommunity:'Your Smart AI-Powered Learning Community',
    aboutDescription:'DoubtDesk is an AI-powered student learning platform designed to make learning easier and more collaborative. It allows students to ask academic questions, explore existing doubts, and receive support from fellow students with the help of AI.',
    aiAssistance:'AI Assistance',aiAssistanceText:'Get AI-generated suggested answers and relevant tags.',
    smartDiscovery:'Smart Discovery',smartDiscoveryText:'Find similar questions and explore existing discussions.',
    peerLearning:'Peer Learning',peerLearningText:'Ask questions and learn through community answers.',
    knowledgeSharing:'Knowledge Sharing',knowledgeSharingText:'Upvote helpful answers and accept the best solution.',
    ourMission:'Our Mission',missionText:'To create a supportive learning environment where every question leads to better understanding.',
    personalPreferences:'PERSONAL PREFERENCES',chooseLanguage:'Choose your preferred website language.',
    questionsShared:'Questions shared',knowledgeShared:'Knowledge shared',
    questionsSolved:'Questions solved',communitySupport:'Community support',
    shareKnowledge:'SHARE YOUR KNOWLEDGE',describeQuestion:'Describe your question and let the community help.',
    separateTags:'Separate multiple tags with commas.',
    communityQuestions:'COMMUNITY QUESTIONS',discoverQuestions:'Discover questions and share what you know.',
    trySearch:'Try another search or be the first to ask a question!',
    editTitle:'Edit Doubt Title',editDescription:'Edit Description',editTopics:'Edit Topics / Tags',
    general:'General',accountChecking:'Checking your account...',
    createAccount:'Create Account',welcomeBack:'Welcome back!',
    joinCommunity:'Join the student learning community.',
    signInContinue:'Sign in to continue to your learning space.',
    yourName:'Your name',emailAddress:'Email address',password:'Password',
    pleaseWait:'Please wait...',signIn:'Sign In',alreadyAccount:'Already have an account?',
    newToDoubtDesk:'New to DoubtDesk?',studentFooter:'Student Learning Community',
    accountCreated:'Account created successfully! Please login.',
    authFailed:'Authentication failed',loginTokenMissing:'Login token was not received.',
    aiAnswerSuccess:'AI Answer generated successfully!',
    aiTagsSuccess:'AI Tags generated successfully!',
    aiAnswerFailed:'AI answer generation failed',aiTagsFailed:'AI tags generation failed',
    searchFailed:'Search failed',tagFilterFailed:'Tag filter failed',
    similarFailed:'Similar doubt check failed',postSuccess:'Doubt posted successfully!',
    postFailed:'Failed to post doubt',answerEmpty:'Answer cannot be empty',
    answerUpdated:'Answer updated successfully!',editAnswerFailed:'Failed to edit answer',
    deleteAnswerConfirm:'Are you sure you want to delete this answer?',
    deleteAnswerFailed:'Failed to delete answer',upvoteFailed:'Failed to upvote',
    acceptFailed:'Failed to accept answer',requiredFields:'Title and description are required',
    updateFailed:'Failed to update doubt',updateSuccess:'Doubt updated successfully!',
    deleteDoubtConfirm:'Are you sure you want to delete this doubt?',
    deleteDoubtFailed:'Failed to delete doubt',deleteSuccess:'Doubt deleted successfully!',
    footer:'Learn • Ask • Grow'
  },

  Tamil: {
    dashboard:'முகப்புப் பலகை',about:'DoubtDesk பற்றி',explore:'கேள்விகளை ஆராயுங்கள்',doubts:'கேள்விகள்',
    settings:'அமைப்புகள்',ask:'கேள்வி கேளுங்கள்',logout:'வெளியேறு',welcome:'வரவேற்கிறோம்',
    learningSpace:'உங்கள் கற்றல் இடம்',learnTogether:'ஒன்றாகக் கற்போம்.',growTogether:'ஒன்றாக வளர்வோம்.',
    askQuestion:'கேள்வி கேளுங்கள்',aboutPlatform:'எங்கள் தளத்தைப் பற்றி',whatIs:'DoubtDesk என்றால் என்ன?',
    preferredLanguage:'விருப்பமான மொழி',saveLanguage:'மொழி விருப்பம் வெற்றிகரமாக சேமிக்கப்பட்டது!',
    saving:'சேமிக்கப்படுகிறது...',totalDoubts:'மொத்த கேள்விகள்',totalAnswers:'மொத்த பதில்கள்',
    acceptedAnswers:'ஏற்றுக்கொள்ளப்பட்ட பதில்கள்',totalUpvotes:'மொத்த ஆதரவு வாக்குகள்',
    newDoubt:'புதிய கேள்வி கேளுங்கள்',title:'கேள்வியின் தலைப்பு',description:'விளக்கம்',
    topics:'தலைப்புகள் / குறிச்சொற்கள்',post:'கேள்வியை பதிவிடு',search:'தேடு',reset:'மீட்டமை',
    latest:'சமீபத்தியவை',mostAnswered:'அதிக பதில்கள்',mostUpvoted:'அதிக வாக்குகள்',
    addAnswer:'பதில் சேர்',communityAnswers:'சமூகத்தின் பதில்கள்',noDoubts:'கேள்விகள் எதுவும் இல்லை',
    aiSuggested:'AI பரிந்துரைத்த பதில்',generateAIAnswer:'AI பதிலை உருவாக்கு',
    generateAITags:'AI குறிச்சொற்களை உருவாக்கு',aiGeneratedTags:'AI உருவாக்கிய குறிச்சொற்கள்',
    open:'திறந்துள்ளது',solved:'தீர்க்கப்பட்டது',answers:'பதில்கள்',upvotes:'ஆதரவு வாக்குகள்',
    edit:'திருத்து',delete:'நீக்கு',accept:'ஏற்றுக்கொள்',acceptedAnswer:'ஏற்றுக்கொள்ளப்பட்ட பதில்',
    saveChanges:'மாற்றங்களைச் சேமி',cancel:'ரத்து செய்',saveAnswer:'பதிலைச் சேமி',
    editAnswer:'உங்கள் பதிலைத் திருத்தவும்...',addAnswerPrompt:'உங்கள் பதிலை உள்ளிடவும்:',
    similarChecking:'ஒத்த கேள்விகளைச் சரிபார்க்கிறது...',similarFound:'ஒத்த கேள்விகள் கண்டறியப்பட்டன!',
    similarDescription:'இந்தக் கேள்விகள் ஏற்கனவே கேட்கப்பட்டிருக்கலாம். பதிவிடுவதற்கு முன் சரிபார்க்கவும்.',
    searchPlaceholder:'தலைப்பு, விளக்கம் அல்லது குறிச்சொல் மூலம் தேடுங்கள்...',
    questionPlaceholder:'நீங்கள் என்ன தெரிந்துகொள்ள விரும்புகிறீர்கள்?',
    descriptionPlaceholder:'உங்கள் கேள்வியை விரிவாக விளக்கவும்...',
    tagsPlaceholder:'உதாரணம்: Java, Python, HTML',
    sort:'வரிசைப்படுத்து:',allTopics:'அனைத்து தலைப்புகள்',questionCount:'கேள்விகள்',
    mainMenu:'முக்கிய மெனு',keepLearning:'தொடர்ந்து கற்றுக்கொள்ளுங்கள்!',
    keepLearningText:'ஒவ்வொரு கேள்வியும் அறிவை நோக்கிய ஒரு படியாகும்.',
    studentCommunity:'மாணவர் சமூகம்',
    welcomeText:'கேள்வி உள்ளதா? சமூகத்துடன் பகிர்ந்து கொள்ளுங்கள். ஒருவருக்கொருவர் உதவும்போது அறிவு வளரும்.',
    learnShare:'சிறப்பாகக் கற்போம். அறிவைப் பகிர்வோம். ஒன்றாக வளர்வோம்.',
    smartCommunity:'AI உதவியுடன் கூடிய உங்கள் கற்றல் சமூகம்',
    aboutDescription:'DoubtDesk என்பது மாணவர்கள் எளிதாகவும் ஒன்றாகவும் கற்க உதவும் AI அடிப்படையிலான தளமாகும். மாணவர்கள் கேள்விகளைக் கேட்கவும், ஏற்கனவே உள்ள கேள்விகளைப் பார்க்கவும், AI உதவியுடன் மற்ற மாணவர்களிடமிருந்து பதில்களைப் பெறவும் இது உதவுகிறது.',
    aiAssistance:'AI உதவி',aiAssistanceText:'AI உருவாக்கிய பரிந்துரைக்கப்பட்ட பதில்களையும் குறிச்சொற்களையும் பெறுங்கள்.',
    smartDiscovery:'ஸ்மார்ட் தேடல்',smartDiscoveryText:'ஒத்த கேள்விகளைக் கண்டறிந்து ஏற்கனவே உள்ள விவாதங்களைப் பாருங்கள்.',
    peerLearning:'மாணவர் கற்றல்',peerLearningText:'கேள்விகளைக் கேட்டு சமூகத்தின் பதில்கள் மூலம் கற்றுக்கொள்ளுங்கள்.',
    knowledgeSharing:'அறிவுப் பகிர்வு',knowledgeSharingText:'பயனுள்ள பதில்களுக்கு வாக்களித்து சிறந்த பதிலை ஏற்றுக்கொள்ளுங்கள்.',
    ourMission:'எங்கள் நோக்கம்',missionText:'ஒவ்வொரு கேள்வியும் சிறந்த புரிதலுக்கு வழிவகுக்கும் ஆதரவான கற்றல் சூழலை உருவாக்குவது.',
    personalPreferences:'தனிப்பட்ட விருப்பங்கள்',chooseLanguage:'உங்களுக்கு விருப்பமான இணையதள மொழியைத் தேர்ந்தெடுக்கவும்.',
    questionsShared:'பகிரப்பட்ட கேள்விகள்',knowledgeShared:'பகிரப்பட்ட அறிவு',
    questionsSolved:'தீர்க்கப்பட்ட கேள்விகள்',communitySupport:'சமூக ஆதரவு',
    shareKnowledge:'உங்கள் அறிவைப் பகிருங்கள்',describeQuestion:'உங்கள் கேள்வியை விளக்குங்கள். சமூகம் உதவும்.',
    separateTags:'பல குறிச்சொற்களை கமாவால் பிரிக்கவும்.',
    communityQuestions:'சமூகக் கேள்விகள்',discoverQuestions:'கேள்விகளைக் கண்டறிந்து உங்களுக்குத் தெரிந்ததைப் பகிருங்கள்.',
    trySearch:'வேறு தேடலை முயற்சிக்கவும் அல்லது முதல் கேள்வியைக் கேளுங்கள்!',
    editTitle:'கேள்வியின் தலைப்பைத் திருத்து',editDescription:'விளக்கத்தைத் திருத்து',editTopics:'தலைப்புகளைத் திருத்து',
    general:'பொது',accountChecking:'உங்கள் கணக்கு சரிபார்க்கப்படுகிறது...',
    createAccount:'கணக்கை உருவாக்கு',welcomeBack:'மீண்டும் வரவேற்கிறோம்!',
    joinCommunity:'மாணவர் கற்றல் சமூகத்தில் இணையுங்கள்.',
    signInContinue:'உங்கள் கற்றல் இடத்திற்குச் செல்ல உள்நுழையுங்கள்.',
    yourName:'உங்கள் பெயர்',emailAddress:'மின்னஞ்சல் முகவரி',password:'கடவுச்சொல்',
    pleaseWait:'காத்திருக்கவும்...',signIn:'உள்நுழை',alreadyAccount:'ஏற்கனவே கணக்கு உள்ளதா?',
    newToDoubtDesk:'DoubtDesk-க்கு புதியவரா?',studentFooter:'மாணவர் கற்றல் சமூகம்',
    accountCreated:'கணக்கு வெற்றிகரமாக உருவாக்கப்பட்டது! உள்நுழையவும்.',
    authFailed:'அங்கீகாரம் தோல்வியடைந்தது',loginTokenMissing:'உள்நுழைவு டோக்கன் கிடைக்கவில்லை.',
    aiAnswerSuccess:'AI பதில் வெற்றிகரமாக உருவாக்கப்பட்டது!',
    aiTagsSuccess:'AI குறிச்சொற்கள் வெற்றிகரமாக உருவாக்கப்பட்டன!',
    aiAnswerFailed:'AI பதிலை உருவாக்க முடியவில்லை',aiTagsFailed:'AI குறிச்சொற்களை உருவாக்க முடியவில்லை',
    searchFailed:'தேடல் தோல்வியடைந்தது',tagFilterFailed:'குறிச்சொல் வடிகட்டி தோல்வியடைந்தது',
    similarFailed:'ஒத்த கேள்விகளைச் சரிபார்க்க முடியவில்லை',postSuccess:'கேள்வி வெற்றிகரமாக பதிவிடப்பட்டது!',
    postFailed:'கேள்வியை பதிவிட முடியவில்லை',answerEmpty:'பதில் காலியாக இருக்கக்கூடாது',
    answerUpdated:'பதில் வெற்றிகரமாக புதுப்பிக்கப்பட்டது!',editAnswerFailed:'பதிலைத் திருத்த முடியவில்லை',
    deleteAnswerConfirm:'இந்தப் பதிலை நீக்க விரும்புகிறீர்களா?',
    deleteAnswerFailed:'பதிலை நீக்க முடியவில்லை',upvoteFailed:'வாக்களிக்க முடியவில்லை',
    acceptFailed:'பதிலை ஏற்க முடியவில்லை',requiredFields:'தலைப்பும் விளக்கமும் அவசியம்',
    updateFailed:'கேள்வியைப் புதுப்பிக்க முடியவில்லை',updateSuccess:'கேள்வி வெற்றிகரமாக புதுப்பிக்கப்பட்டது!',
    deleteDoubtConfirm:'இந்தக் கேள்வியை நீக்க விரும்புகிறீர்களா?',
    deleteDoubtFailed:'கேள்வியை நீக்க முடியவில்லை',deleteSuccess:'கேள்வி வெற்றிகரமாக நீக்கப்பட்டது!',
    footer:'கற்போம் • கேட்போம் • வளர்வோம்'
  },

  Hindi: {
    dashboard:'डैशबोर्ड',about:'DoubtDesk के बारे में',explore:'प्रश्न देखें',doubts:'प्रश्न',
    settings:'सेटिंग्स',ask:'प्रश्न पूछें',logout:'लॉग आउट',welcome:'स्वागत है',
    learningSpace:'आपका सीखने का स्थान',learnTogether:'मिलकर सीखें।',growTogether:'मिलकर आगे बढ़ें।',
    askQuestion:'प्रश्न पूछें',aboutPlatform:'हमारे प्लेटफ़ॉर्म के बारे में',whatIs:'DoubtDesk क्या है?',
    preferredLanguage:'पसंदीदा भाषा',saveLanguage:'भाषा की पसंद सफलतापूर्वक सहेजी गई!',
    saving:'सहेजा जा रहा है...',totalDoubts:'कुल प्रश्न',totalAnswers:'कुल उत्तर',
    acceptedAnswers:'स्वीकृत उत्तर',totalUpvotes:'कुल वोट',newDoubt:'नया प्रश्न पूछें',
    title:'प्रश्न का शीर्षक',description:'विवरण',topics:'विषय / टैग',post:'प्रश्न पोस्ट करें',
    search:'खोजें',reset:'रीसेट',latest:'नवीनतम',mostAnswered:'सबसे अधिक उत्तर',
    mostUpvoted:'सबसे अधिक वोट',addAnswer:'उत्तर जोड़ें',communityAnswers:'समुदाय के उत्तर',
    noDoubts:'कोई प्रश्न नहीं मिला',
    aiSuggested:'AI द्वारा सुझाया गया उत्तर',generateAIAnswer:'AI उत्तर बनाएं',
    generateAITags:'AI टैग बनाएं',aiGeneratedTags:'AI द्वारा बनाए गए टैग',
    open:'खुला है',solved:'हल किया गया',answers:'उत्तर',upvotes:'वोट',
    edit:'संपादित करें',delete:'हटाएं',accept:'स्वीकार करें',acceptedAnswer:'स्वीकृत उत्तर',
    saveChanges:'बदलाव सहेजें',cancel:'रद्द करें',saveAnswer:'उत्तर सहेजें',
    editAnswer:'अपना उत्तर संपादित करें...',addAnswerPrompt:'अपना उत्तर लिखें:',
    similarChecking:'मिलते-जुलते प्रश्न खोजे जा रहे हैं...',similarFound:'मिलते-जुलते प्रश्न मिले!',
    similarDescription:'ये प्रश्न पहले पूछे गए हो सकते हैं। पोस्ट करने से पहले देखें।',
    searchPlaceholder:'शीर्षक, विवरण या टैग से खोजें...',
    questionPlaceholder:'आप क्या जानना चाहते हैं?',
    descriptionPlaceholder:'अपने प्रश्न को विस्तार से समझाएं...',
    tagsPlaceholder:'उदाहरण: Java, Python, HTML',sort:'क्रम:',
    allTopics:'सभी विषय',questionCount:'प्रश्न',
    mainMenu:'मुख्य मेनू',keepLearning:'सीखते रहें!',
    keepLearningText:'हर सवाल ज्ञान की ओर एक कदम है।',
    studentCommunity:'छात्र समुदाय',
    welcomeText:'कोई सवाल है? समुदाय के साथ साझा करें। एक-दूसरे की मदद करने से ज्ञान बढ़ता है।',
    learnShare:'बेहतर सीखें। ज्ञान साझा करें। साथ बढ़ें।',
    smartCommunity:'आपका स्मार्ट AI-संचालित शिक्षण समुदाय',
    aboutDescription:'DoubtDesk एक AI-संचालित छात्र शिक्षण मंच है जो सीखने को आसान और सहयोगात्मक बनाता है। छात्र प्रश्न पूछ सकते हैं, पुराने प्रश्न देख सकते हैं और AI की मदद से अन्य छात्रों से सहायता प्राप्त कर सकते हैं।',
    aiAssistance:'AI सहायता',aiAssistanceText:'AI द्वारा बनाए गए सुझाव और संबंधित टैग प्राप्त करें।',
    smartDiscovery:'स्मार्ट खोज',smartDiscoveryText:'मिलते-जुलते प्रश्न खोजें और चर्चाएँ देखें।',
    peerLearning:'सहपाठी शिक्षा',peerLearningText:'प्रश्न पूछें और समुदाय के उत्तरों से सीखें।',
    knowledgeSharing:'ज्ञान साझा करना',knowledgeSharingText:'उपयोगी उत्तरों को वोट दें और सबसे अच्छा उत्तर स्वीकार करें।',
    ourMission:'हमारा उद्देश्य',missionText:'ऐसा सहयोगी शिक्षण वातावरण बनाना जहाँ हर प्रश्न बेहतर समझ की ओर ले जाए।',
    personalPreferences:'व्यक्तिगत प्राथमिकताएँ',chooseLanguage:'अपनी पसंदीदा वेबसाइट भाषा चुनें।',
    questionsShared:'साझा किए गए प्रश्न',knowledgeShared:'साझा किया गया ज्ञान',
    questionsSolved:'हल किए गए प्रश्न',communitySupport:'समुदाय का समर्थन',
    shareKnowledge:'अपना ज्ञान साझा करें',describeQuestion:'अपना प्रश्न बताएं और समुदाय से सहायता प्राप्त करें।',
    separateTags:'कई टैग को कॉमा से अलग करें।',
    communityQuestions:'समुदाय के प्रश्न',discoverQuestions:'प्रश्न खोजें और अपना ज्ञान साझा करें।',
    trySearch:'दूसरी खोज करें या पहला प्रश्न पूछें!',
    editTitle:'प्रश्न का शीर्षक संपादित करें',editDescription:'विवरण संपादित करें',editTopics:'विषय संपादित करें',
    general:'सामान्य',accountChecking:'आपका खाता जाँचा जा रहा है...',
    createAccount:'खाता बनाएं',welcomeBack:'वापसी पर स्वागत है!',
    joinCommunity:'छात्र शिक्षण समुदाय से जुड़ें।',
    signInContinue:'अपने शिक्षण स्थान पर जाने के लिए साइन इन करें।',
    yourName:'आपका नाम',emailAddress:'ईमेल पता',password:'पासवर्ड',
    pleaseWait:'कृपया प्रतीक्षा करें...',signIn:'साइन इन',alreadyAccount:'पहले से खाता है?',
    newToDoubtDesk:'DoubtDesk पर नए हैं?',studentFooter:'छात्र शिक्षण समुदाय',
    accountCreated:'खाता सफलतापूर्वक बनाया गया! कृपया लॉगिन करें।',
    authFailed:'प्रमाणीकरण विफल हुआ',loginTokenMissing:'लॉगिन टोकन प्राप्त नहीं हुआ।',
    aiAnswerSuccess:'AI उत्तर सफलतापूर्वक बनाया गया!',
    aiTagsSuccess:'AI टैग सफलतापूर्वक बनाए गए!',
    aiAnswerFailed:'AI उत्तर नहीं बन सका',aiTagsFailed:'AI टैग नहीं बन सके',
    searchFailed:'खोज विफल हुई',tagFilterFailed:'टैग फ़िल्टर विफल हुआ',
    similarFailed:'मिलते-जुलते प्रश्न जाँचने में विफल',
    postSuccess:'प्रश्न सफलतापूर्वक पोस्ट किया गया!',postFailed:'प्रश्न पोस्ट नहीं हो सका',
    answerEmpty:'उत्तर खाली नहीं हो सकता',answerUpdated:'उत्तर सफलतापूर्वक अपडेट हुआ!',
    editAnswerFailed:'उत्तर संपादित नहीं हो सका',
    deleteAnswerConfirm:'क्या आप यह उत्तर हटाना चाहते हैं?',
    deleteAnswerFailed:'उत्तर हटाया नहीं जा सका',upvoteFailed:'वोट नहीं किया जा सका',
    acceptFailed:'उत्तर स्वीकार नहीं किया जा सका',
    requiredFields:'शीर्षक और विवरण आवश्यक हैं',
    updateFailed:'प्रश्न अपडेट नहीं हो सका',updateSuccess:'प्रश्न सफलतापूर्वक अपडेट हुआ!',
    deleteDoubtConfirm:'क्या आप यह प्रश्न हटाना चाहते हैं?',
    deleteDoubtFailed:'प्रश्न हटाया नहीं जा सका',deleteSuccess:'प्रश्न सफलतापूर्वक हटाया गया!',
    footer:'सीखें • पूछें • बढ़ें'
  },

  Malayalam: {
    dashboard:'ഡാഷ്ബോർഡ്',about:'DoubtDesk-നെ കുറിച്ച്',explore:'ചോദ്യങ്ങൾ കാണുക',doubts:'ചോദ്യങ്ങൾ',
    settings:'ക്രമീകരണങ്ങൾ',ask:'ചോദ്യം ചോദിക്കുക',logout:'ലോഗ് ഔട്ട്',welcome:'സ്വാഗതം',
    learningSpace:'നിങ്ങളുടെ പഠന ഇടം',learnTogether:'ഒരുമിച്ച് പഠിക്കാം.',growTogether:'ഒരുമിച്ച് വളരാം.',
    askQuestion:'ചോദ്യം ചോദിക്കുക',aboutPlatform:'ഞങ്ങളുടെ പ്ലാറ്റ്ഫോമിനെ കുറിച്ച്',
    whatIs:'DoubtDesk എന്താണ്?',preferredLanguage:'ഇഷ്ടപ്പെട്ട ഭാഷ',
    saveLanguage:'ഭാഷാ മുൻഗണന വിജയകരമായി സംരക്ഷിച്ചു!',saving:'സംരക്ഷിക്കുന്നു...',
    totalDoubts:'ആകെ ചോദ്യങ്ങൾ',totalAnswers:'ആകെ ഉത്തരങ്ങൾ',
    acceptedAnswers:'അംഗീകരിച്ച ഉത്തരങ്ങൾ',totalUpvotes:'ആകെ വോട്ടുകൾ',
    newDoubt:'പുതിയ ചോദ്യം ചോദിക്കുക',title:'ചോദ്യത്തിന്റെ തലക്കെട്ട്',description:'വിവരണം',
    topics:'വിഷയങ്ങൾ / ടാഗുകൾ',post:'ചോദ്യം പോസ്റ്റ് ചെയ്യുക',search:'തിരയുക',
    reset:'പുനഃസജ്ജമാക്കുക',latest:'ഏറ്റവും പുതിയത്',mostAnswered:'കൂടുതൽ ഉത്തരങ്ങൾ',
    mostUpvoted:'കൂടുതൽ വോട്ടുകൾ',addAnswer:'ഉത്തരം ചേർക്കുക',
    communityAnswers:'കമ്മ്യൂണിറ്റി ഉത്തരങ്ങൾ',noDoubts:'ചോദ്യങ്ങളൊന്നും കണ്ടെത്തിയില്ല',
    aiSuggested:'AI നിർദ്ദേശിച്ച ഉത്തരം',generateAIAnswer:'AI ഉത്തരം സൃഷ്ടിക്കുക',
    generateAITags:'AI ടാഗുകൾ സൃഷ്ടിക്കുക',aiGeneratedTags:'AI സൃഷ്ടിച്ച ടാഗുകൾ',
    open:'തുറന്നിരിക്കുന്നു',solved:'പരിഹരിച്ചു',answers:'ഉത്തരങ്ങൾ',upvotes:'വോട്ടുകൾ',
    edit:'തിരുത്തുക',delete:'നീക്കം ചെയ്യുക',accept:'അംഗീകരിക്കുക',
    acceptedAnswer:'അംഗീകരിച്ച ഉത്തരം',saveChanges:'മാറ്റങ്ങൾ സംരക്ഷിക്കുക',
    cancel:'റദ്ദാക്കുക',saveAnswer:'ഉത്തരം സംരക്ഷിക്കുക',
    editAnswer:'നിങ്ങളുടെ ഉത്തരം തിരുത്തുക...',addAnswerPrompt:'നിങ്ങളുടെ ഉത്തരം നൽകുക:',
    similarChecking:'സമാനമായ ചോദ്യങ്ങൾ പരിശോധിക്കുന്നു...',similarFound:'സമാനമായ ചോദ്യങ്ങൾ കണ്ടെത്തി!',
    similarDescription:'ഈ ചോദ്യങ്ങൾ മുമ്പ് ചോദിച്ചിട്ടുണ്ടാകാം. പോസ്റ്റ് ചെയ്യുന്നതിന് മുമ്പ് പരിശോധിക്കുക.',
    searchPlaceholder:'തലക്കെട്ട്, വിവരണം അല്ലെങ്കിൽ ടാഗ് ഉപയോഗിച്ച് തിരയുക...',
    questionPlaceholder:'നിങ്ങൾക്ക് എന്താണ് അറിയേണ്ടത്?',
    descriptionPlaceholder:'നിങ്ങളുടെ ചോദ്യം വിശദമായി വിവരിക്കുക...',
    tagsPlaceholder:'ഉദാഹരണം: Java, Python, HTML',sort:'ക്രമീകരിക്കുക:',
    allTopics:'എല്ലാ വിഷയങ്ങളും',questionCount:'ചോദ്യങ്ങൾ',
    mainMenu:'പ്രധാന മെനു',keepLearning:'പഠനം തുടരുക!',
    keepLearningText:'ഓരോ ചോദ്യവും അറിവിലേക്കുള്ള ഒരു ചുവടുവയ്പ്പാണ്.',
    studentCommunity:'വിദ്യാർത്ഥി സമൂഹം',
    welcomeText:'ഒരു ചോദ്യമുണ്ടോ? സമൂഹവുമായി പങ്കിടുക. പരസ്പരം സഹായിക്കുമ്പോൾ അറിവ് വളരുന്നു.',
    learnShare:'മികച്ച രീതിയിൽ പഠിക്കാം. അറിവ് പങ്കിടാം. ഒരുമിച്ച് വളരാം.',
    smartCommunity:'AI സഹായത്തോടെയുള്ള നിങ്ങളുടെ പഠന സമൂഹം',
    aboutDescription:'DoubtDesk പഠനം എളുപ്പവും സഹകരണപരവുമാക്കാൻ രൂപകൽപ്പന ചെയ്ത AI അധിഷ്ഠിത വിദ്യാർത്ഥി പഠന പ്ലാറ്റ്‌ഫോമാണ്. ചോദ്യങ്ങൾ ചോദിക്കാനും നിലവിലുള്ള ചോദ്യങ്ങൾ കണ്ടെത്താനും AI സഹായത്തോടെ മറ്റ് വിദ്യാർത്ഥികളിൽ നിന്ന് പിന്തുണ നേടാനും ഇത് സഹായിക്കുന്നു.',
    aiAssistance:'AI സഹായം',aiAssistanceText:'AI സൃഷ്ടിച്ച നിർദ്ദേശിത ഉത്തരങ്ങളും അനുബന്ധ ടാഗുകളും നേടുക.',
    smartDiscovery:'സ്മാർട്ട് തിരയൽ',smartDiscoveryText:'സമാന ചോദ്യങ്ങൾ കണ്ടെത്തുകയും ചർച്ചകൾ കാണുകയും ചെയ്യുക.',
    peerLearning:'സഹപാഠി പഠനം',peerLearningText:'ചോദ്യങ്ങൾ ചോദിച്ച് കമ്മ്യൂണിറ്റി ഉത്തരങ്ങളിലൂടെ പഠിക്കുക.',
    knowledgeSharing:'അറിവ് പങ്കിടൽ',knowledgeSharingText:'ഉപകാരപ്രദമായ ഉത്തരങ്ങൾക്ക് വോട്ട് ചെയ്യുകയും മികച്ച ഉത്തരം അംഗീകരിക്കുകയും ചെയ്യുക.',
    ourMission:'ഞങ്ങളുടെ ലക്ഷ്യം',missionText:'ഓരോ ചോദ്യവും മികച്ച അറിവിലേക്ക് നയിക്കുന്ന പിന്തുണയുള്ള പഠന അന്തരീക്ഷം സൃഷ്ടിക്കുക.',
    personalPreferences:'വ്യക്തിഗത മുൻഗണനകൾ',chooseLanguage:'നിങ്ങൾക്ക് ഇഷ്ടപ്പെട്ട വെബ്‌സൈറ്റ് ഭാഷ തിരഞ്ഞെടുക്കുക.',
    questionsShared:'പങ്കിട്ട ചോദ്യങ്ങൾ',knowledgeShared:'പങ്കിട്ട അറിവ്',
    questionsSolved:'പരിഹരിച്ച ചോദ്യങ്ങൾ',communitySupport:'കമ്മ്യൂണിറ്റി പിന്തുണ',
    shareKnowledge:'നിങ്ങളുടെ അറിവ് പങ്കിടുക',describeQuestion:'നിങ്ങളുടെ ചോദ്യം വിശദീകരിക്കുക. കമ്മ്യൂണിറ്റി സഹായിക്കും.',
    separateTags:'ഒന്നിലധികം ടാഗുകൾ കോമ ഉപയോഗിച്ച് വേർതിരിക്കുക.',
    communityQuestions:'കമ്മ്യൂണിറ്റി ചോദ്യങ്ങൾ',discoverQuestions:'ചോദ്യങ്ങൾ കണ്ടെത്തുകയും അറിവ് പങ്കിടുകയും ചെയ്യുക.',
    trySearch:'മറ്റൊരു തിരയൽ ശ്രമിക്കുക അല്ലെങ്കിൽ ആദ്യ ചോദ്യം ചോദിക്കുക!',
    editTitle:'ചോദ്യത്തിന്റെ തലക്കെട്ട് തിരുത്തുക',editDescription:'വിവരണം തിരുത്തുക',
    editTopics:'വിഷയങ്ങൾ തിരുത്തുക',general:'പൊതുവായത്',
    accountChecking:'നിങ്ങളുടെ അക്കൗണ്ട് പരിശോധിക്കുന്നു...',
    createAccount:'അക്കൗണ്ട് സൃഷ്ടിക്കുക',welcomeBack:'വീണ്ടും സ്വാഗതം!',
    joinCommunity:'വിദ്യാർത്ഥി പഠന സമൂഹത്തിൽ ചേരുക.',
    signInContinue:'നിങ്ങളുടെ പഠന ഇടത്തിലേക്ക് പ്രവേശിക്കാൻ സൈൻ ഇൻ ചെയ്യുക.',
    yourName:'നിങ്ങളുടെ പേര്',emailAddress:'ഇമെയിൽ വിലാസം',password:'പാസ്‌വേഡ്',
    pleaseWait:'ദയവായി കാത്തിരിക്കുക...',signIn:'സൈൻ ഇൻ',alreadyAccount:'ഇതിനകം അക്കൗണ്ട് ഉണ്ടോ?',
    newToDoubtDesk:'DoubtDesk-ൽ പുതുതാണോ?',studentFooter:'വിദ്യാർത്ഥി പഠന സമൂഹം',
    accountCreated:'അക്കൗണ്ട് വിജയകരമായി സൃഷ്ടിച്ചു! ദയവായി ലോഗിൻ ചെയ്യുക.',
    authFailed:'അംഗീകാരം പരാജയപ്പെട്ടു',loginTokenMissing:'ലോഗിൻ ടോക്കൺ ലഭിച്ചില്ല.',
    aiAnswerSuccess:'AI ഉത്തരം വിജയകരമായി സൃഷ്ടിച്ചു!',
    aiTagsSuccess:'AI ടാഗുകൾ വിജയകരമായി സൃഷ്ടിച്ചു!',
    aiAnswerFailed:'AI ഉത്തരം സൃഷ്ടിക്കാൻ കഴിഞ്ഞില്ല',aiTagsFailed:'AI ടാഗുകൾ സൃഷ്ടിക്കാൻ കഴിഞ്ഞില്ല',
    searchFailed:'തിരയൽ പരാജയപ്പെട്ടു',tagFilterFailed:'ടാഗ് ഫിൽട്ടർ പരാജയപ്പെട്ടു',
    similarFailed:'സമാന ചോദ്യങ്ങൾ പരിശോധിക്കാൻ കഴിഞ്ഞില്ല',
    postSuccess:'ചോദ്യം വിജയകരമായി പോസ്റ്റ് ചെയ്തു!',postFailed:'ചോദ്യം പോസ്റ്റ് ചെയ്യാൻ കഴിഞ്ഞില്ല',
    answerEmpty:'ഉത്തരം ശൂന്യമായിരിക്കരുത്',answerUpdated:'ഉത്തരം വിജയകരമായി പുതുക്കി!',
    editAnswerFailed:'ഉത്തരം തിരുത്താൻ കഴിഞ്ഞില്ല',
    deleteAnswerConfirm:'ഈ ഉത്തരം നീക്കം ചെയ്യണോ?',
    deleteAnswerFailed:'ഉത്തരം നീക്കം ചെയ്യാൻ കഴിഞ്ഞില്ല',upvoteFailed:'വോട്ട് ചെയ്യാൻ കഴിഞ്ഞില്ല',
    acceptFailed:'ഉത്തരം അംഗീകരിക്കാൻ കഴിഞ്ഞില്ല',
    requiredFields:'തലക്കെട്ടും വിവരണവും ആവശ്യമാണ്',
    updateFailed:'ചോദ്യം പുതുക്കാൻ കഴിഞ്ഞില്ല',updateSuccess:'ചോദ്യം വിജയകരമായി പുതുക്കി!',
    deleteDoubtConfirm:'ഈ ചോദ്യം നീക്കം ചെയ്യണോ?',
    deleteDoubtFailed:'ചോദ്യം നീക്കം ചെയ്യാൻ കഴിഞ്ഞില്ല',deleteSuccess:'ചോദ്യം വിജയകരമായി നീക്കം ചെയ്തു!',
    footer:'പഠിക്കുക • ചോദിക്കുക • വളരുക'
  },

  French: {
    dashboard:'Tableau de bord',about:'À propos de DoubtDesk',explore:'Explorer les questions',
    doubts:'Questions',settings:'Paramètres',ask:'Poser une question',logout:'Déconnexion',
    welcome:'Bienvenue',learningSpace:'VOTRE ESPACE D’APPRENTISSAGE',
    learnTogether:'Apprenons ensemble.',growTogether:'Grandissons ensemble.',
    askQuestion:'Poser une question',aboutPlatform:'À PROPOS DE NOTRE PLATEFORME',
    whatIs:'Qu’est-ce que DoubtDesk ?',preferredLanguage:'Langue préférée',
    saveLanguage:'Préférence linguistique enregistrée !',saving:'Enregistrement...',
    totalDoubts:'Total des questions',totalAnswers:'Total des réponses',
    acceptedAnswers:'Réponses acceptées',totalUpvotes:'Total des votes',
    newDoubt:'Poser une nouvelle question',title:'Titre de la question',
    description:'Description',topics:'Sujets / Tags',post:'Publier la question',
    search:'Rechercher',reset:'Réinitialiser',latest:'Plus récentes',
    mostAnswered:'Plus de réponses',mostUpvoted:'Plus de votes',
    addAnswer:'Ajouter une réponse',communityAnswers:'Réponses de la communauté',
    noDoubts:'Aucune question trouvée',
    aiSuggested:'Réponse suggérée par l’IA',generateAIAnswer:'Générer une réponse IA',
    generateAITags:'Générer des tags IA',aiGeneratedTags:'Tags générés par l’IA',
    open:'Ouverte',solved:'Résolue',answers:'Réponses',upvotes:'Votes',
    edit:'Modifier',delete:'Supprimer',accept:'Accepter',
    acceptedAnswer:'Réponse acceptée',saveChanges:'Enregistrer les modifications',
    cancel:'Annuler',saveAnswer:'Enregistrer la réponse',
    editAnswer:'Modifier votre réponse...',addAnswerPrompt:'Saisissez votre réponse :',
    similarChecking:'Recherche de questions similaires...',similarFound:'Questions similaires trouvées !',
    similarDescription:'Ces questions ont peut-être déjà été posées. Vérifiez avant de publier.',
    searchPlaceholder:'Rechercher par titre, description ou tag...',
    questionPlaceholder:'Que souhaitez-vous savoir ?',
    descriptionPlaceholder:'Expliquez votre question en détail...',
    tagsPlaceholder:'Exemple : Java, Python, HTML',sort:'Trier :',
    allTopics:'Tous les sujets',questionCount:'Questions',
    mainMenu:'MENU PRINCIPAL',keepLearning:'Continuez à apprendre !',
    keepLearningText:'Chaque question est un pas vers la connaissance.',
    studentCommunity:'COMMUNAUTÉ ÉTUDIANTE',
    welcomeText:'Une question ? Partagez-la avec la communauté. Le savoir grandit lorsque nous nous aidons.',
    learnShare:'Apprenons mieux. Partageons nos connaissances. Grandissons ensemble.',
    smartCommunity:'Votre communauté d’apprentissage intelligente avec IA',
    aboutDescription:'DoubtDesk est une plateforme éducative basée sur l’IA, conçue pour rendre l’apprentissage plus simple et collaboratif. Les étudiants peuvent poser des questions, explorer les discussions et recevoir de l’aide grâce à l’IA.',
    aiAssistance:'Assistance IA',aiAssistanceText:'Obtenez des réponses suggérées et des tags générés par IA.',
    smartDiscovery:'Recherche intelligente',smartDiscoveryText:'Trouvez des questions similaires et explorez les discussions.',
    peerLearning:'Apprentissage entre pairs',peerLearningText:'Posez des questions et apprenez grâce aux réponses.',
    knowledgeSharing:'Partage des connaissances',knowledgeSharingText:'Votez pour les réponses utiles et acceptez la meilleure solution.',
    ourMission:'Notre mission',missionText:'Créer un environnement d’apprentissage solidaire où chaque question mène à une meilleure compréhension.',
    personalPreferences:'Préférences personnelles',chooseLanguage:'Choisissez la langue de votre site.',
    questionsShared:'Questions partagées',knowledgeShared:'Connaissances partagées',
    questionsSolved:'Questions résolues',communitySupport:'Soutien communautaire',
    shareKnowledge:'PARTAGEZ VOS CONNAISSANCES',describeQuestion:'Décrivez votre question et laissez la communauté vous aider.',
    separateTags:'Séparez plusieurs tags par des virgules.',
    communityQuestions:'QUESTIONS DE LA COMMUNAUTÉ',
    discoverQuestions:'Découvrez des questions et partagez vos connaissances.',
    trySearch:'Essayez une autre recherche ou posez la première question !',
    editTitle:'Modifier le titre',editDescription:'Modifier la description',
    editTopics:'Modifier les sujets / tags',general:'Général',
    accountChecking:'Vérification de votre compte...',
    createAccount:'Créer un compte',welcomeBack:'Bon retour !',
    joinCommunity:'Rejoignez la communauté étudiante.',
    signInContinue:'Connectez-vous pour accéder à votre espace.',
    yourName:'Votre nom',emailAddress:'Adresse e-mail',password:'Mot de passe',
    pleaseWait:'Veuillez patienter...',signIn:'Se connecter',
    alreadyAccount:'Vous avez déjà un compte ?',newToDoubtDesk:'Nouveau sur DoubtDesk ?',
    studentFooter:'Communauté étudiante',
    accountCreated:'Compte créé avec succès ! Veuillez vous connecter.',
    authFailed:'Échec de l’authentification',loginTokenMissing:'Jeton de connexion non reçu.',
    aiAnswerSuccess:'Réponse IA générée avec succès !',
    aiTagsSuccess:'Tags IA générés avec succès !',
    aiAnswerFailed:'Échec de la génération de réponse IA',aiTagsFailed:'Échec de la génération des tags IA',
    searchFailed:'Échec de la recherche',tagFilterFailed:'Échec du filtre par tag',
    similarFailed:'Échec de la vérification des questions similaires',
    postSuccess:'Question publiée avec succès !',postFailed:'Échec de la publication',
    answerEmpty:'La réponse ne peut pas être vide',answerUpdated:'Réponse mise à jour !',
    editAnswerFailed:'Impossible de modifier la réponse',
    deleteAnswerConfirm:'Voulez-vous supprimer cette réponse ?',
    deleteAnswerFailed:'Impossible de supprimer la réponse',upvoteFailed:'Échec du vote',
    acceptFailed:'Impossible d’accepter la réponse',
    requiredFields:'Le titre et la description sont obligatoires',
    updateFailed:'Échec de la mise à jour',updateSuccess:'Question mise à jour !',
    deleteDoubtConfirm:'Voulez-vous supprimer cette question ?',
    deleteDoubtFailed:'Impossible de supprimer la question',
    deleteSuccess:'Question supprimée avec succès !',footer:'Apprendre • Demander • Grandir'
  },

  German: {
    dashboard:'Dashboard',about:'Über DoubtDesk',explore:'Fragen entdecken',doubts:'Fragen',
    settings:'Einstellungen',ask:'Eine Frage stellen',logout:'Abmelden',welcome:'Willkommen',
    learningSpace:'DEIN LERNBEREICH',learnTogether:'Gemeinsam lernen.',
    growTogether:'Gemeinsam wachsen.',askQuestion:'Eine Frage stellen',
    aboutPlatform:'ÜBER UNSERE PLATTFORM',whatIs:'Was ist DoubtDesk?',
    preferredLanguage:'Bevorzugte Sprache',
    saveLanguage:'Spracheinstellung erfolgreich gespeichert!',saving:'Wird gespeichert...',
    totalDoubts:'Fragen insgesamt',totalAnswers:'Antworten insgesamt',
    acceptedAnswers:'Akzeptierte Antworten',totalUpvotes:'Stimmen insgesamt',
    newDoubt:'Neue Frage stellen',title:'Fragentitel',description:'Beschreibung',
    topics:'Themen / Tags',post:'Frage veröffentlichen',search:'Suchen',
    reset:'Zurücksetzen',latest:'Neueste',mostAnswered:'Meiste Antworten',
    mostUpvoted:'Meiste Stimmen',addAnswer:'Antwort hinzufügen',
    communityAnswers:'Community-Antworten',noDoubts:'Keine Fragen gefunden',
    aiSuggested:'Von KI vorgeschlagene Antwort',generateAIAnswer:'KI-Antwort erstellen',
    generateAITags:'KI-Tags erstellen',aiGeneratedTags:'Von KI erstellte Tags',
    open:'Offen',solved:'Gelöst',answers:'Antworten',upvotes:'Stimmen',
    edit:'Bearbeiten',delete:'Löschen',accept:'Akzeptieren',
    acceptedAnswer:'Akzeptierte Antwort',saveChanges:'Änderungen speichern',
    cancel:'Abbrechen',saveAnswer:'Antwort speichern',
    editAnswer:'Antwort bearbeiten...',addAnswerPrompt:'Gib deine Antwort ein:',
    similarChecking:'Ähnliche Fragen werden gesucht...',similarFound:'Ähnliche Fragen gefunden!',
    similarDescription:'Diese Fragen wurden möglicherweise bereits gestellt. Prüfe sie vor dem Veröffentlichen.',
    searchPlaceholder:'Nach Titel, Beschreibung oder Tag suchen...',
    questionPlaceholder:'Was möchtest du wissen?',
    descriptionPlaceholder:'Beschreibe deine Frage ausführlich...',
    tagsPlaceholder:'Beispiel: Java, Python, HTML',sort:'Sortieren:',
    allTopics:'Alle Themen',questionCount:'Fragen',
    mainMenu:'HAUPTMENÜ',keepLearning:'Lerne weiter!',
    keepLearningText:'Jede Frage ist ein Schritt zum Wissen.',
    studentCommunity:'STUDENTENGEMEINSCHAFT',
    welcomeText:'Hast du eine Frage? Teile sie mit der Gemeinschaft. Gemeinsam wachsen wir durch gegenseitige Hilfe.',
    learnShare:'Besser lernen. Wissen teilen. Gemeinsam wachsen.',
    smartCommunity:'Deine intelligente KI-gestützte Lerngemeinschaft',
    aboutDescription:'DoubtDesk ist eine KI-gestützte Lernplattform, die das Lernen einfacher und gemeinschaftlicher macht. Studierende können Fragen stellen, vorhandene Fragen entdecken und mithilfe von KI Unterstützung erhalten.',
    aiAssistance:'KI-Unterstützung',aiAssistanceText:'Erhalte KI-generierte Antwortvorschläge und passende Tags.',
    smartDiscovery:'Intelligente Suche',smartDiscoveryText:'Finde ähnliche Fragen und entdecke bestehende Diskussionen.',
    peerLearning:'Gemeinsames Lernen',peerLearningText:'Stelle Fragen und lerne durch Antworten der Gemeinschaft.',
    knowledgeSharing:'Wissensaustausch',knowledgeSharingText:'Bewerte hilfreiche Antworten und akzeptiere die beste Lösung.',
    ourMission:'Unsere Mission',missionText:'Eine unterstützende Lernumgebung schaffen, in der jede Frage zu einem besseren Verständnis führt.',
    personalPreferences:'Persönliche Einstellungen',chooseLanguage:'Wähle deine bevorzugte Website-Sprache.',
    questionsShared:'Geteilte Fragen',knowledgeShared:'Geteiltes Wissen',
    questionsSolved:'Gelöste Fragen',communitySupport:'Unterstützung der Gemeinschaft',
    shareKnowledge:'TEILE DEIN WISSEN',describeQuestion:'Beschreibe deine Frage und lass dir von der Gemeinschaft helfen.',
    separateTags:'Trenne mehrere Tags mit Kommas.',
    communityQuestions:'FRAGEN DER GEMEINSCHAFT',
    discoverQuestions:'Entdecke Fragen und teile dein Wissen.',
    trySearch:'Versuche eine andere Suche oder stelle die erste Frage!',
    editTitle:'Fragentitel bearbeiten',editDescription:'Beschreibung bearbeiten',
    editTopics:'Themen / Tags bearbeiten',general:'Allgemein',
    accountChecking:'Dein Konto wird überprüft...',
    createAccount:'Konto erstellen',welcomeBack:'Willkommen zurück!',
    joinCommunity:'Werde Teil der Lerngemeinschaft.',
    signInContinue:'Melde dich an, um deinen Lernbereich zu öffnen.',
    yourName:'Dein Name',emailAddress:'E-Mail-Adresse',password:'Passwort',
    pleaseWait:'Bitte warten...',signIn:'Anmelden',
    alreadyAccount:'Du hast bereits ein Konto?',newToDoubtDesk:'Neu bei DoubtDesk?',
    studentFooter:'Studentische Lerngemeinschaft',
    accountCreated:'Konto erfolgreich erstellt! Bitte anmelden.',
    authFailed:'Authentifizierung fehlgeschlagen',loginTokenMissing:'Anmeldetoken nicht erhalten.',
    aiAnswerSuccess:'KI-Antwort erfolgreich erstellt!',
    aiTagsSuccess:'KI-Tags erfolgreich erstellt!',
    aiAnswerFailed:'KI-Antwort konnte nicht erstellt werden',aiTagsFailed:'KI-Tags konnten nicht erstellt werden',
    searchFailed:'Suche fehlgeschlagen',tagFilterFailed:'Tag-Filter fehlgeschlagen',
    similarFailed:'Ähnliche Fragen konnten nicht geprüft werden',
    postSuccess:'Frage erfolgreich veröffentlicht!',postFailed:'Frage konnte nicht veröffentlicht werden',
    answerEmpty:'Die Antwort darf nicht leer sein',answerUpdated:'Antwort erfolgreich aktualisiert!',
    editAnswerFailed:'Antwort konnte nicht bearbeitet werden',
    deleteAnswerConfirm:'Möchtest du diese Antwort löschen?',
    deleteAnswerFailed:'Antwort konnte nicht gelöscht werden',upvoteFailed:'Abstimmung fehlgeschlagen',
    acceptFailed:'Antwort konnte nicht akzeptiert werden',
    requiredFields:'Titel und Beschreibung sind erforderlich',
    updateFailed:'Frage konnte nicht aktualisiert werden',
    updateSuccess:'Frage erfolgreich aktualisiert!',
    deleteDoubtConfirm:'Möchtest du diese Frage löschen?',
    deleteDoubtFailed:'Frage konnte nicht gelöscht werden',
    deleteSuccess:'Frage erfolgreich gelöscht!',footer:'Lernen • Fragen • Wachsen'
  }
}


function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [authChecking, setAuthChecking] = useState(true)
  const [activeSection, setActiveSection] = useState('home')
  const [loggedInName, setLoggedInName] = useState('')

  const [showSignup, setShowSignup] = useState(false)
  const [authName, setAuthName] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [preferredLanguage, setPreferredLanguage] = useState('English')
  const [languageMessage, setLanguageMessage] = useState('')
  const [languageLoading, setLanguageLoading] = useState(false)
  const [authMessage, setAuthMessage] = useState('')
  const [authLoading, setAuthLoading] = useState(false)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [message, setMessage] = useState('')
  const [similarDoubts, setSimilarDoubts] = useState([])
  const [checkingSimilar, setCheckingSimilar] = useState(false)

  const [doubts, setDoubts] = useState([])
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('latest')

  const [editingDoubtId, setEditingDoubtId] = useState('')
  const [editTitle, setEditTitle] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editTags, setEditTags] = useState('')

  const [editingAnswerId, setEditingAnswerId] = useState('')
  const [editAnswerText, setEditAnswerText] = useState('')

  const t = (key) =>
    translations[preferredLanguage]?.[key] ||
    translations.English[key] ||
    key

  useEffect(() => {
    const sectionIds = ['home', 'about', 'ask', 'doubts', 'settings']

    const updateActiveSection = () => {
      let currentSection = 'home'
      sectionIds.forEach(id => {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= 180) {
          currentSection = id
        }
      })
      setActiveSection(currentSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [token, authChecking])

  const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  })

  useEffect(() => {
    const verifyLogin = async () => {
      const savedToken = localStorage.getItem('token')

      if (!savedToken) {
        setAuthChecking(false)
        return
      }

      try {
        const response = await fetch(`${API}/auth/me`, {
          headers: { Authorization: `Bearer ${savedToken}` }
        })
        const data = await response.json()

        if (response.ok) {
          setToken(savedToken)
          setLoggedInName(data.name || 'Student')
          if (data.preferredLanguage) {
            setPreferredLanguage(data.preferredLanguage)
          }
        } else {
          localStorage.removeItem('token')
          setToken('')
        }
      } catch (error) {
        console.error('Login verification failed:', error)
        localStorage.removeItem('token')
        setToken('')
      } finally {
        setAuthChecking(false)
      }
    }

    verifyLogin()
  }, [])

  const fetchDoubts = async () => {
    try {
      const response = await fetch(`${API}/doubts`, {
        headers: getAuthHeaders()
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch doubts')
      }

      setDoubts(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Fetch doubts error:', error)
    }
  }

  useEffect(() => {
    if (token && !authChecking) fetchDoubts()
  }, [token, authChecking])

  const handleAuth = async (e) => {
    e.preventDefault()
    setAuthMessage('')
    setAuthLoading(true)

    try {
      const endpoint = showSignup ? 'signup' : 'login'
      const response = await fetch(`${API}/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: authName,
          email: authEmail,
          password: authPassword,
          preferredLanguage
        })
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || t('authFailed'))
      }

      if (showSignup) {
        setAuthMessage(t('accountCreated'))
        setShowSignup(false)
        setAuthPassword('')
        setAuthName('')
      } else {
        if (!data.token) throw new Error(t('loginTokenMissing'))

        localStorage.setItem('token', data.token)
        setToken(data.token)
        setLoggedInName(data.name || authEmail)

        if (data.preferredLanguage) {
          setPreferredLanguage(data.preferredLanguage)
        }
        setAuthPassword('')
        setAuthMessage('')
      }
    } catch (error) {
      setAuthMessage(error.message)
    } finally {
      setAuthLoading(false)
    }
  }

  const handleLanguageChange = async (newLanguage) => {
    setLanguageLoading(true)
    setLanguageMessage('')

    try {
      const response = await fetch(`${API}/auth/language`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ preferredLanguage: newLanguage })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Language update failed')
      }

      setPreferredLanguage(data.preferredLanguage || newLanguage)
      setLanguageMessage(
        translations[newLanguage]?.saveLanguage || 'Language saved!'
      )
    } catch (error) {
      setLanguageMessage(error.message)
    } finally {
      setLanguageLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken('')
    setLoggedInName('')
    setDoubts([])
    setSearch('')
    setMessage('')
    setAuthMessage('')
    setAuthPassword('')
    setAuthName('')
    setPreferredLanguage('English')
    setShowSignup(false)
  }

  const handleGenerateAIAnswer = async (doubtId) => {
    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/generate-ai-answer`,
        { method: 'POST', headers: getAuthHeaders() }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('aiAnswerFailed'))

      alert(t('aiAnswerSuccess'))
      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  const handleGenerateAITags = async (doubtId) => {
    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/generate-ai-tags`,
        { method: 'POST', headers: getAuthHeaders() }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('aiTagsFailed'))

      alert(t('aiTagsSuccess'))
      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  const handleSearch = async () => {
    if (!search.trim()) {
      fetchDoubts()
      return
    }

    try {
      const response = await fetch(
        `${API}/doubts/search?keyword=${encodeURIComponent(search)}`,
        { headers: getAuthHeaders() }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('searchFailed'))

      setDoubts(Array.isArray(data) ? data : [])
    } catch (error) {
      alert(error.message)
    }
  }

  const handleTagFilter = async (tag) => {
    try {
      const response = await fetch(
        `${API}/doubts/tag/${encodeURIComponent(tag)}`,
        { headers: getAuthHeaders() }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('tagFilterFailed'))

      setDoubts(Array.isArray(data) ? data : [])
    } catch (error) {
      alert(error.message)
    }
  }

  const checkSimilarDoubts = async () => {
    if (!title.trim() && !description.trim()) {
      setSimilarDoubts([])
      return
    }

    try {
      setCheckingSimilar(true)

      const params = new URLSearchParams({ title, description })
      const response = await fetch(
        `${API}/doubts/similar?${params.toString()}`,
        { headers: getAuthHeaders() }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('similarFailed'))

      setSimilarDoubts(
        Array.isArray(data.similarDoubts)
          ? data.similarDoubts
          : Array.isArray(data) ? data : []
      )
    } catch (error) {
      console.error('Similar doubt check error:', error)
    } finally {
      setCheckingSimilar(false)
    }
  }

  useEffect(() => {
    if (!token || (!title.trim() && !description.trim())) {
      setSimilarDoubts([])
      setCheckingSimilar(false)
      return
    }

    const timer = setTimeout(checkSimilarDoubts, 700)
    return () => clearTimeout(timer)
  }, [title, description, token])

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(`${API}/doubts`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          title,
          description,
          tags: tags.split(',').map(tag => tag.trim()).filter(Boolean)
        })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('postFailed'))

      setMessage(t('postSuccess'))
      setTitle('')
      setDescription('')
      setTags('')
      setSimilarDoubts([])
      await fetchDoubts()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const handleAddAnswer = async (doubtId) => {
    const text = window.prompt(t('addAnswerPrompt'))
    if (!text?.trim()) return

    try {
      const response = await fetch(`${API}/doubts/${doubtId}/answers`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ text: text.trim() })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Failed to add answer')

      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  const handleEditAnswer = async (doubtId, answerId) => {
    const text = editAnswerText.trim()

    if (!text) {
      alert(t('answerEmpty'))
      return
    }

    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/answers/${answerId}`,
        {
          method: 'PUT',
          headers: getAuthHeaders(),
          body: JSON.stringify({ text })
        }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('editAnswerFailed'))

      setEditingAnswerId('')
      setEditAnswerText('')
      await fetchDoubts()
      alert(t('answerUpdated'))
    } catch (error) {
      alert(error.message)
    }
  }

  const handleDeleteAnswer = async (doubtId, answerId) => {
    if (!window.confirm(t('deleteAnswerConfirm'))) return

    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/answers/${answerId}`,
        { method: 'DELETE', headers: getAuthHeaders() }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('deleteAnswerFailed'))

      if (editingAnswerId === answerId) {
        setEditingAnswerId('')
        setEditAnswerText('')
      }

      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  const handleUpvote = async (doubtId, answerId) => {
    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/answers/${answerId}/upvote`,
        { method: 'POST', headers: getAuthHeaders() }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('upvoteFailed'))

      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  const handleAccept = async (doubtId, answerId) => {
    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/answers/${answerId}/accept`,
        { method: 'POST', headers: getAuthHeaders() }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('acceptFailed'))

      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  const getCurrentUserId = () => {
    try {
      const payload = token.split('.')[1]
      if (!payload) return ''

      const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
      const decoded = JSON.parse(window.atob(base64))

      return decoded.id || decoded._id || decoded.userId || ''
    } catch {
      return ''
    }
  }

  const isOwnDoubt = (doubt) => {
    const ownerId = doubt.postedBy?._id || doubt.postedBy

    return Boolean(ownerId) &&
      String(ownerId) === String(getCurrentUserId())
  }

  const isOwnAnswer = (answer) => {
    const ownerId = answer.answeredBy?._id || answer.answeredBy

    return Boolean(ownerId) &&
      String(ownerId) === String(getCurrentUserId())
  }

  const handleEditStart = (doubt) => {
    setEditingDoubtId(doubt._id)
    setEditTitle(doubt.title || '')
    setEditDescription(doubt.description || '')
    setEditTags((doubt.tags || []).join(', '))
  }

  const handleCancelEdit = () => {
    setEditingDoubtId('')
    setEditTitle('')
    setEditDescription('')
    setEditTags('')
  }

  const handleEditStartAnswer = (answer) => {
    setEditingAnswerId(answer._id)
    setEditAnswerText(answer.text || '')
  }

  const handleCancelEditAnswer = () => {
    setEditingAnswerId('')
    setEditAnswerText('')
  }

  const handleUpdateDoubt = async (e, doubtId) => {
    e.preventDefault()

    if (!editTitle.trim() || !editDescription.trim()) {
      alert(t('requiredFields'))
      return
    }

    try {
      const response = await fetch(`${API}/doubts/${doubtId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          title: editTitle.trim(),
          description: editDescription.trim(),
          tags: editTags.split(',').map(tag => tag.trim()).filter(Boolean)
        })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('updateFailed'))

      handleCancelEdit()
      setMessage(t('updateSuccess'))
      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  const handleDeleteDoubt = async (doubtId) => {
    if (!window.confirm(t('deleteDoubtConfirm'))) return

    try {
      const response = await fetch(`${API}/doubts/${doubtId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || t('deleteDoubtFailed'))

      if (editingDoubtId === doubtId) handleCancelEdit()

      setMessage(t('deleteSuccess'))
      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  const totalAnswers = doubts.reduce(
    (sum, doubt) => sum + (doubt.answers?.length || 0), 0
  )

  const acceptedAnswers = doubts.reduce(
    (sum, doubt) =>
      sum + (doubt.answers?.filter(answer => answer.accepted).length || 0), 0
  )

  const totalUpvotes = doubts.reduce(
    (sum, doubt) =>
      sum + (doubt.answers?.reduce(
        (answerSum, answer) => answerSum + (answer.upvotes || 0), 0
      ) || 0), 0
  )

  const sortedDoubts = [...doubts].sort((a, b) => {
    if (sortBy === 'answered') {
      return (b.answers?.length || 0) - (a.answers?.length || 0)
    }

    if (sortBy === 'upvotes') {
      const votesA = (a.answers || []).reduce((s, x) => s + (x.upvotes || 0), 0)
      const votesB = (b.answers || []).reduce((s, x) => s + (x.upvotes || 0), 0)
      return votesB - votesA
    }

    return new Date(b.createdAt) - new Date(a.createdAt)
  })

  if (authChecking) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>DoubtDesk</h2>
          <p>{t('accountChecking')}</p>
        </div>
      </div>
    )
  }

  if (!token) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-brand">
            <span className="brand-icon">D</span>
            <h1>Doubt<span>Desk</span></h1>
          </div>

          <p className="auth-intro">
            {t('learnTogether')} {t('growTogether')}
          </p>

          <h2>{showSignup ? t('createAccount') : t('welcomeBack')}</h2>

          <p className="auth-description">
            {showSignup ? t('joinCommunity') : t('signInContinue')}
          </p>

          <form className="auth-form" onSubmit={handleAuth}>
            {showSignup && (
              <input
                type="text"
                placeholder={t('yourName')}
                value={authName}
                onChange={e => setAuthName(e.target.value)}
                required
              />
            )}

            {showSignup && (
              <select
                value={preferredLanguage}
                onChange={e => setPreferredLanguage(e.target.value)}
                required
              >
                <option value="English">English</option>
                <option value="Tamil">தமிழ் (Tamil)</option>
                <option value="Hindi">हिन्दी (Hindi)</option>
                <option value="Malayalam">മലയാളം (Malayalam)</option>
                <option value="French">Français (French)</option>
                <option value="German">Deutsch (German)</option>
              </select>
            )}

            <input
              type="email"
              placeholder={t('emailAddress')}
              value={authEmail}
              onChange={e => setAuthEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder={t('password')}
              value={authPassword}
              onChange={e => setAuthPassword(e.target.value)}
              required
            />

            <button
              type="submit"
              className="primary-button auth-submit"
              disabled={authLoading}
            >
              {authLoading
                ? t('pleaseWait')
                : showSignup ? t('createAccount') : t('signIn')}
            </button>
          </form>

          {authMessage && <p className="auth-message">{authMessage}</p>}

          <p className="auth-switch">
            {showSignup ? t('alreadyAccount') : t('newToDoubtDesk')}

            <button
              type="button"
              onClick={() => {
                setShowSignup(!showSignup)
                setAuthMessage('')
                setAuthPassword('')
              }}
            >
              {showSignup ? t('signIn') : t('createAccount')}
            </button>
          </p>

          <p className="auth-footer">
            © 2026 DoubtDesk · {t('studentFooter')}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <a href="#home" className="brand">
          <span className="brand-icon">D</span>
          <span>Doubt<span className="brand-light">Desk</span></span>
        </a>

        <p className="sidebar-label">{t('mainMenu')}</p>

        <nav className="sidebar-nav">
          <a href="#home" className={`nav-item ${activeSection === 'home' ? 'active' : ''}`}>
            <span>▦</span> {t('dashboard')}
          </a>

          <a href="#about" className={`nav-item ${activeSection === 'about' ? 'active' : ''}`}>
            <span>✦</span> {t('about')}
          </a>

          <a href="#doubts" className={`nav-item ${activeSection === 'doubts' ? 'active' : ''}`}>
            <span>☷</span> {t('explore')}
          </a>

          <a href="#settings" className={`nav-item ${activeSection === 'settings' ? 'active' : ''}`}>
            <span>⚙</span> {t('settings')}
          </a>

          <a href="#ask" className={`nav-item ${activeSection === 'ask' ? 'active' : ''}`}>
            <span>＋</span> {t('ask')}
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span className="help-icon">✦</span>
            <h4>{t('keepLearning')}</h4>
            <p>{t('keepLearningText')}</p>
          </div>

          <button type="button" className="sidebar-auth" onClick={handleLogout}>
            ↪ {t('logout')}
          </button>
        </div>
      </aside>

      <div className="main-panel">
        <header className="topbar">
          <div>
            <p className="topbar-small">{t('studentCommunity')}</p>
            <h2>{t('dashboard')}</h2>
          </div>

          <div className="topbar-right">
            <span className="online-dot"></span>
            <span className="user-name">
              {t('welcome')}, {loggedInName}
            </span>

            <button type="button" className="top-login" onClick={handleLogout}>
              {t('logout')}
            </button>
          </div>
        </header>

        <main className="dashboard-content">
          <section className="welcome-banner" id="home">
            <div>
              <span className="welcome-label">{t('learningSpace')}</span>

              <h1>
                {t('learnTogether')}<br />
                {t('growTogether')}
              </h1>

              <p>{t('welcomeText')}</p>

              <a href="#ask" className="banner-button">
                + {t('askQuestion')}
              </a>
            </div>

            <div className="banner-art" aria-hidden="true">
              <div className="art-circle">?</div>
              <div className="art-bubble bubble-one">✦</div>
              <div className="art-bubble bubble-two">Aa</div>
              <div className="art-bubble bubble-three">✓</div>
            </div>
          </section>

          <section className="panel about-panel" id="about">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{t('aboutPlatform')}</span>
                <h2>{t('whatIs')}</h2>
                <p>{t('learnShare')}</p>
              </div>
              <div className="heading-icon">✦</div>
            </div>

            <div className="about-content">
              <h3>{t('smartCommunity')}</h3>
              <p>{t('aboutDescription')}</p>

              <div className="about-features">
                <div>
                  <span>🤖</span>
                  <h4>{t('aiAssistance')}</h4>
                  <p>{t('aiAssistanceText')}</p>
                </div>

                <div>
                  <span>🔍</span>
                  <h4>{t('smartDiscovery')}</h4>
                  <p>{t('smartDiscoveryText')}</p>
                </div>

                <div>
                  <span>💬</span>
                  <h4>{t('peerLearning')}</h4>
                  <p>{t('peerLearningText')}</p>
                </div>

                <div>
                  <span>⭐</span>
                  <h4>{t('knowledgeSharing')}</h4>
                  <p>{t('knowledgeSharingText')}</p>
                </div>
              </div>

              <div className="about-mission">
                <strong>{t('ourMission')}</strong>
                <p>{t('missionText')}</p>
              </div>
            </div>
          </section>

          <section className="panel" id="settings">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{t('personalPreferences')}</span>
                <h2>{t('settings')}</h2>
                <p>{t('chooseLanguage')}</p>
              </div>
              <div className="heading-icon">⚙</div>
            </div>

            <div className="ask-form">
              <label htmlFor="preferredLanguage">
                {t('preferredLanguage')}
              </label>

              <select
                id="preferredLanguage"
                value={preferredLanguage}
                disabled={languageLoading}
                onChange={e => handleLanguageChange(e.target.value)}
              >
                <option value="English">English</option>
                <option value="Tamil">தமிழ் (Tamil)</option>
                <option value="Hindi">हिन्दी (Hindi)</option>
                <option value="Malayalam">മലയാളം (Malayalam)</option>
                <option value="French">Français (French)</option>
                <option value="German">Deutsch (German)</option>
              </select>

              {languageLoading && (
                <p className="feedback-message">{t('saving')}</p>
              )}

              {languageMessage && (
                <p className="feedback-message">{languageMessage}</p>
              )}
            </div>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon purple-icon">☷</div>
              <div>
                <p>{t('totalDoubts')}</p>
                <h2>{doubts.length}</h2>
                <span>{t('questionsShared')}</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon blue-icon">✉</div>
              <div>
                <p>{t('totalAnswers')}</p>
                <h2>{totalAnswers}</h2>
                <span>{t('knowledgeShared')}</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green-icon">✓</div>
              <div>
                <p>{t('acceptedAnswers')}</p>
                <h2>{acceptedAnswers}</h2>
                <span>{t('questionsSolved')}</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange-icon">⬆</div>
              <div>
                <p>{t('totalUpvotes')}</p>
                <h2>{totalUpvotes}</h2>
                <span>{t('communitySupport')}</span>
              </div>
            </div>
          </section>

          <section className="panel ask-panel" id="ask">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{t('shareKnowledge')}</span>
                <h2>{t('newDoubt')}</h2>
                <p>{t('describeQuestion')}</p>
              </div>
              <div className="heading-icon">✎</div>
            </div>

            <form className="ask-form" onSubmit={handleSubmit}>
              <label>{t('title')}</label>

              <input
                type="text"
                placeholder={t('questionPlaceholder')}
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />

              {checkingSimilar && (
                <div className="similar-doubts-loading">
                  {t('similarChecking')}
                </div>
              )}

              {!checkingSimilar && similarDoubts.length > 0 && (
                <div className="similar-doubts">
                  <h3>⚠️ {t('similarFound')}</h3>
                  <p>{t('similarDescription')}</p>

                  {similarDoubts.map(doubt => (
                    <div className="similar-doubt-card" key={doubt._id}>
                      <h4>{doubt.title}</h4>
                      <p>{doubt.description}</p>

                      {doubt.tags?.length > 0 && (
                        <span>{doubt.tags.join(', ')}</span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <label>{t('description')}</label>

              <textarea
                placeholder={t('descriptionPlaceholder')}
                value={description}
                onChange={e => setDescription(e.target.value)}
                required
              />

              <label>{t('topics')}</label>

              <input
                type="text"
                placeholder={t('tagsPlaceholder')}
                value={tags}
                onChange={e => setTags(e.target.value)}
              />

              <div className="form-footer">
                <span>{t('separateTags')}</span>

                <button type="submit" className="primary-button">
                  {t('post')}
                </button>
              </div>

              {message && <p className="feedback-message">{message}</p>}
            </form>
          </section>

          <section className="panel doubts-panel" id="doubts">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{t('communityQuestions')}</span>
                <h2>{t('explore')}</h2>
                <p>{t('discoverQuestions')}</p>
              </div>

              <span className="question-count">
                {doubts.length} {t('questionCount')}
              </span>
            </div>

            <div className="search-row">
              <div className="search-input-wrap">
                <span>⌕</span>

                <input
                  type="text"
                  placeholder={t('searchPlaceholder')}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') handleSearch()
                  }}
                />
              </div>

              <button
                type="button"
                className="primary-button"
                onClick={handleSearch}
              >
                {t('search')}
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  setSearch('')
                  fetchDoubts()
                }}
              >
                {t('reset')}
              </button>
            </div>

            <div className="filter-sort-row">
              <div className="tag-filters">
                {[
                  { value: 'All Topics', label: t('allTopics') },
                  { value: 'Java', label: 'Java' },
                  { value: 'Python', label: 'Python' },
                  { value: 'HTML', label: 'HTML' },
                  { value: 'Programming', label: 'Programming' }
                ].map(tag => (
                  <button
                    key={tag.value}
                    type="button"
                    className="filter-chip"
                    onClick={() => {
                      if (tag.value === 'All Topics') {
                        setSearch('')
                        fetchDoubts()
                      } else {
                        handleTagFilter(tag.value)
                      }
                    }}
                  >
                    {tag.label}
                  </button>
                ))}
              </div>

              <div className="sort-box">
                <label htmlFor="sortDoubts">{t('sort')}</label>

                <select
                  id="sortDoubts"
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                >
                  <option value="latest">{t('latest')}</option>
                  <option value="answered">{t('mostAnswered')}</option>
                  <option value="upvotes">{t('mostUpvoted')}</option>
                </select>
              </div>
            </div>

            <div className="doubt-list">
              {sortedDoubts.length === 0 ? (
                <div className="empty-state">
                  <div>☷</div>
                  <h3>{t('noDoubts')}</h3>
                  <p>{t('trySearch')}</p>
                </div>
              ) : (
                sortedDoubts.map(doubt => (
                  <article className="doubt-card" key={doubt._id}>
                    <div className="doubt-card-header">
                      <div className="doubt-tags">
                        {(doubt.tags?.length ? doubt.tags : [t('general')]).map((tag, index) => (
                          <span className="category-chip" key={`${tag}-${index}`}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      <span className={
                        doubt.answers?.some(a => a.accepted)
                          ? 'solved-status'
                          : 'open-status'
                      }>
                        {doubt.answers?.some(a => a.accepted)
                          ? `✓ ${t('solved')}`
                          : `● ${t('open')}`}
                      </span>
                    </div>

                    {editingDoubtId === doubt._id ? (
                      <form
                        className="ask-form doubt-edit-form"
                        onSubmit={e => handleUpdateDoubt(e, doubt._id)}
                      >
                        <label>{t('editTitle')}</label>

                        <input
                          value={editTitle}
                          onChange={e => setEditTitle(e.target.value)}
                          required
                        />

                        <label>{t('editDescription')}</label>

                        <textarea
                          value={editDescription}
                          onChange={e => setEditDescription(e.target.value)}
                          required
                        />

                        <label>{t('editTopics')}</label>

                        <input
                          value={editTags}
                          onChange={e => setEditTags(e.target.value)}
                          placeholder={t('tagsPlaceholder')}
                        />

                        <div className="form-footer">
                          <button type="submit" className="primary-button">
                            {t('saveChanges')}
                          </button>

                          <button
                            type="button"
                            className="secondary-button"
                            onClick={handleCancelEdit}
                          >
                            {t('cancel')}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <h3>{doubt.title}</h3>
                        <p className="doubt-description">{doubt.description}</p>

                        {doubt.aiSuggestedAnswer && (
                          <div className="ai-answer-box">
                            <h4>✨ {t('aiSuggested')}</h4>
                            <p>{doubt.aiSuggestedAnswer}</p>
                          </div>
                        )}

                        <div className="ai-action-buttons">
                          <button
                            type="button"
                            className="secondary-button"
                            onClick={() => handleGenerateAIAnswer(doubt._id)}
                          >
                            ✨ {t('generateAIAnswer')}
                          </button>

                          <button
                            type="button"
                            className="secondary-button"
                            onClick={() => handleGenerateAITags(doubt._id)}
                          >
                            🤖 {t('generateAITags')}
                          </button>
                        </div>

                        {doubt.aiGeneratedTags?.length > 0 && (
                          <div className="ai-tags-box">
                            <strong>🤖 {t('aiGeneratedTags')}:</strong>

                            {doubt.aiGeneratedTags.map((tag, index) => (
                              <span className="category-chip" key={index}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {isOwnDoubt(doubt) && (
                          <div className="doubt-owner-actions">
                            <button
                              type="button"
                              className="secondary-button"
                              onClick={() => handleEditStart(doubt)}
                            >
                              ✎ {t('edit')}
                            </button>

                            <button
                              type="button"
                              className="delete-button"
                              onClick={() => handleDeleteDoubt(doubt._id)}
                            >
                              🗑 {t('delete')}
                            </button>
                          </div>
                        )}
                      </>
                    )}

                    <div className="doubt-meta">
                      <span>
                        💬 {doubt.answers?.length || 0} {t('answers')}
                      </span>

                      <span>
                        ⬆ {(doubt.answers || []).reduce(
                          (sum, answer) => sum + (answer.upvotes || 0), 0
                        )} {t('upvotes')}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="answer-button"
                      onClick={() => handleAddAnswer(doubt._id)}
                    >
                      + {t('addAnswer')}
                    </button>

                    {doubt.answers?.length > 0 && (
                      <div className="answers-section">
                        <h4>{t('communityAnswers')}</h4>

                        {doubt.answers.map(answer => (
                          <div className="answer-card" key={answer._id}>
                            {editingAnswerId === answer._id ? (
                              <div className="answer-edit-form">
                                <textarea
                                  value={editAnswerText}
                                  onChange={e => setEditAnswerText(e.target.value)}
                                  placeholder={t('editAnswer')}
                                  required
                                />

                                <div className="answer-actions">
                                  <button
                                    type="button"
                                    className="primary-button"
                                    onClick={() => handleEditAnswer(doubt._id, answer._id)}
                                  >
                                    {t('saveAnswer')}
                                  </button>

                                  <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={handleCancelEditAnswer}
                                  >
                                    {t('cancel')}
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="answer-content">
                                  <p>{answer.text}</p>

                                  {answer.accepted && (
                                    <span className="accepted-label">
                                      ✓ {t('acceptedAnswer')}
                                    </span>
                                  )}
                                </div>

                                <div className="answer-actions">
                                  <button
                                    type="button"
                                    className="upvote-button"
                                    onClick={() => handleUpvote(doubt._id, answer._id)}
                                  >
                                    ⬆ {answer.upvotes || 0}
                                  </button>

                                  {isOwnDoubt(doubt) && !answer.accepted && (
                                    <button
                                      type="button"
                                      className="accept-button"
                                      onClick={() => handleAccept(doubt._id, answer._id)}
                                    >
                                      ✓ {t('accept')}
                                    </button>
                                  )}

                                  {isOwnAnswer(answer) && (
                                    <>
                                      <button
                                        type="button"
                                        className="secondary-button"
                                        onClick={() => handleEditStartAnswer(answer)}
                                      >
                                        ✎ {t('edit')}
                                      </button>

                                      <button
                                        type="button"
                                        className="delete-button"
                                        onClick={() => handleDeleteAnswer(doubt._id, answer._id)}
                                      >
                                        🗑 {t('delete')}
                                      </button>
                                    </>
                                  )}
                                </div>
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                ))
              )}
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 DoubtDesk</span>
            <span>{t('footer')}</span>
          </footer>
        </main>
      </div>

      <Chatbot token={token} />
    </div>
  )
}

export default App
