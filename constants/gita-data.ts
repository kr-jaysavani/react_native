export interface Verse {
    chapter: number;
    verse: number;
    sanskrit: string;
    transliteration: string;
    english: string;
    commentary: string;
  }
  
  export interface Chapter {
    number: number;
    title: string;
    titleSanskrit: string;
    verseCount: number;
    description: string;
  }
  
  export const chapters: Chapter[] = [
    {
      number: 1,
      title: "The Distress of Arjuna",
      titleSanskrit: "Arjuna Vishada Yoga",
      verseCount: 47,
      description: "Arjuna's moral dilemma on the battlefield of Kurukshetra",
    },
    {
      number: 2,
      title: "The Eternal Reality of the Soul",
      titleSanskrit: "Sankhya Yoga",
      verseCount: 72,
      description: "Krishna explains the immortality of the soul and the path of knowledge",
    },
    {
      number: 3,
      title: "The Path of Action",
      titleSanskrit: "Karma Yoga",
      verseCount: 43,
      description: "The importance of performing one's duty without attachment to results",
    },
    {
      number: 4,
      title: "The Path of Knowledge",
      titleSanskrit: "Jnana Yoga",
      verseCount: 42,
      description: "The divine nature of knowledge and the destruction of doubt",
    },
    {
      number: 5,
      title: "The Path of Renunciation",
      titleSanskrit: "Karma Sannyasa Yoga",
      verseCount: 29,
      description: "True renunciation through selfless action",
    },
    {
      number: 6,
      title: "The Path of Meditation",
      titleSanskrit: "Dhyana Yoga",
      verseCount: 47,
      description: "The practice of meditation and self-control",
    },
    {
      number: 7,
      title: "Knowledge and Wisdom",
      titleSanskrit: "Jnana Vijnana Yoga",
      verseCount: 30,
      description: "Understanding the nature of the Supreme and material reality",
    },
    {
      number: 8,
      title: "The Path to the Supreme",
      titleSanskrit: "Aksara Brahma Yoga",
      verseCount: 28,
      description: "The imperishable Brahman and reaching the supreme goal",
    },
    {
      number: 9,
      title: "The Royal Secret",
      titleSanskrit: "Raja Vidya Raja Guhya Yoga",
      verseCount: 34,
      description: "The most confidential knowledge and devotional service",
    },
    {
      number: 10,
      title: "The Divine Manifestations",
      titleSanskrit: "Vibhuti Yoga",
      verseCount: 42,
      description: "The infinite glories and opulences of the Supreme",
    },
    {
      number: 11,
      title: "The Universal Form",
      titleSanskrit: "Vishvarupa Darshana Yoga",
      verseCount: 55,
      description: "Krishna reveals his cosmic, universal form to Arjuna",
    },
    {
      number: 12,
      title: "The Path of Devotion",
      titleSanskrit: "Bhakti Yoga",
      verseCount: 20,
      description: "The path of devotional service and its superiority",
    },
    {
      number: 13,
      title: "Nature, the Enjoyer, and Consciousness",
      titleSanskrit: "Ksetra Ksetrajna Vibhaga Yoga",
      verseCount: 35,
      description: "The field, the knower of the field, and knowledge",
    },
    {
      number: 14,
      title: "The Three Modes of Nature",
      titleSanskrit: "Gunatraya Vibhaga Yoga",
      verseCount: 27,
      description: "Understanding the three gunas - goodness, passion, and ignorance",
    },
    {
      number: 15,
      title: "The Supreme Person",
      titleSanskrit: "Purushottama Yoga",
      verseCount: 20,
      description: "The supreme personality and the eternal tree of existence",
    },
    {
      number: 16,
      title: "Divine and Demoniac Natures",
      titleSanskrit: "Daivasura Sampad Vibhaga Yoga",
      verseCount: 24,
      description: "The qualities of divine and demonic personalities",
    },
    {
      number: 17,
      title: "The Three Divisions of Faith",
      titleSanskrit: "Shraddhatraya Vibhaga Yoga",
      verseCount: 28,
      description: "The three types of faith and their manifestations",
    },
    {
      number: 18,
      title: "Liberation Through Renunciation",
      titleSanskrit: "Moksha Sannyasa Yoga",
      verseCount: 78,
      description: "The perfection of renunciation and the ultimate conclusion",
    },
  ];
  
  export const sampleVerses: Verse[] = [
    {
      chapter: 2,
      verse: 47,
      sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि।।",
      transliteration: "karmaṇy-evādhikāras te mā phaleṣu kadācana, mā karma-phala-hetur bhūr mā te saṅgo 'stvakarmaṇi",
      english: "You have a right to perform your prescribed duty, but you are not entitled to the fruits of action. Never consider yourself the cause of the results of your activities, and never be attached to not doing your duty.",
      commentary: "This verse teaches the essence of Karma Yoga - performing one's duty without attachment to results. It liberates us from anxiety about outcomes while maintaining focus on right action.",
    },
    {
      chapter: 2,
      verse: 20,
      sanskrit: "न जायते म्रियते वा कदाचिन्नायं भूत्वा भविता वा न भूयः। अजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे।।",
      transliteration: "na jāyate mriyate vā kadācin nāyaṁ bhūtvā bhavitā vā na bhūyaḥ, ajo nityaḥ śāśvato 'yaṁ purāṇo na hanyate hanyamāne śarīre",
      english: "For the soul there is neither birth nor death at any time. It has not come into being, does not come into being, and will not come into being. It is unborn, eternal, ever-existing and primeval. It is not slain when the body is slain.",
      commentary: "This profound verse reveals the eternal nature of the soul. Understanding our true identity as the immortal soul, distinct from the temporary body, is the foundation of spiritual wisdom.",
    },
    {
      chapter: 3,
      verse: 27,
      sanskrit: "प्रकृतेः क्रियमाणानि गुणैः कर्माणि सर्वशः। अहङ्कारविमूढात्मा कर्ताहमिति मन्यते।।",
      transliteration: "prakṛteḥ kriyamāṇāni guṇaiḥ karmāṇi sarvaśaḥ, ahaṅkāra-vimūḍhātmā kartāham iti manyate",
      english: "All activities are carried out by the three modes of material nature. But in ignorance, the soul, deluded by false ego, thinks itself to be the doer.",
      commentary: "This verse exposes the illusion of ego. By understanding that actions are performed by nature's modes, we can transcend false identification and act with true freedom.",
    },
    {
      chapter: 6,
      verse: 5,
      sanskrit: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत्। आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः।।",
      transliteration: "uddhared ātmanātmānaṁ nātmānam avasādayet, ātmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ",
      english: "One must deliver oneself with the help of one's mind, and not degrade oneself. The mind is the friend of the conditioned soul, and its enemy as well.",
      commentary: "This verse emphasizes self-responsibility in spiritual progress. The mind can be our greatest ally or our worst enemy - the choice is ours through discipline and awareness.",
    },
    {
      chapter: 9,
      verse: 22,
      sanskrit: "अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते। तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम्।।",
      transliteration: "ananyāś cintayanto māṁ ye janāḥ paryupāsate, teṣāṁ nityābhiyuktānāṁ yoga-kṣemaṁ vahāmy aham",
      english: "To those who are constantly devoted and who worship Me with love, I give the understanding by which they can come to Me.",
      commentary: "This beautiful verse assures divine protection and guidance for sincere devotees. When we dedicate ourselves fully, the Supreme takes personal responsibility for our welfare.",
    },
    {
      chapter: 18,
      verse: 66,
      sanskrit: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज। अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः।।",
      transliteration: "sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja, ahaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ",
      english: "Abandon all varieties of religion and just surrender unto Me. I shall deliver you from all sinful reactions. Do not fear.",
      commentary: "The ultimate conclusion of the Gita - complete surrender to the Divine. This verse offers the highest assurance of liberation and freedom from all suffering.",
    },
  ];
  
  export function getChapterVerses(chapterNumber: number): Verse[] {
    return sampleVerses.filter((v) => v.chapter === chapterNumber);
  }
  
  export function getDailyVerse(): Verse {
    const today = new Date();
    const dayOfYear = Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
    );
    return sampleVerses[dayOfYear % sampleVerses.length];
  }
  
  export function getTotalVerseCount(): number {
    return chapters.reduce((sum, ch) => sum + ch.verseCount, 0);
  }
  