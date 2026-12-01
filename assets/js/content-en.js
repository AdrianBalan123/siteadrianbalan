// English version of the main pages (Home, About, Services, Contact, Privacy).
// Translated from assets/js/content.js and the Romanian page texts; articles stay in Romanian.
// After a change here, run: node scripts/genereaza.mjs

export const ROLE_EN = 'Clinical psychologist';

export const WHATSAPP_TEXT_EN = "Hello! I'm writing from balanadrian.ro and would like more information about a session.";

export const TOPICS_EN = ['Depression', 'Anxiety', 'Trauma', 'Relationships', 'Sexuality', 'Identity'];

export const HOME_EN = {
  title: 'Adrian Bălan, clinical psychologist in Timișoara',
  description: 'Clinical psychologist in Timișoara: therapy for depression, anxiety, ADHD and trauma, psychological assessments, support for LGBTQIA+ people. Call 0720 754 920.',
  h1: 'From symptom to solution. Clinical psychology explained in plain words.',
  from: 'From',
  symptom: 'symptom',
  to: 'to',
  solution: 'solution.',
  sub: 'Clinical psychology explained in plain words.',
  lead: 'Thorough clinical assessments and specialised psychotherapeutic guidance for your personal journey or as a couple. No needless jargon, just clear steps towards your wellbeing.',
  howHelp: 'How I can help',
  more: 'More about me',
};

export const ABOUT_EN = {
  title: 'About me | Adrian Bălan, psychologist in Timișoara',
  description: 'Adrian Bălan, clinical psychologist in Timișoara. An integrative approach (CBT and experiential psychotherapies) in a safe, inclusive, non-judgemental space.',
  tags: ['CBT and experiential therapies', 'Teenagers and adults', 'Integrative approach'],
  h1: 'About me',
  lead: 'My name is Adrian Bălan and I am a clinical psychologist, dedicated to understanding people in depth and the way they relate to themselves, to others and to the world.',
  quote: 'I firmly believe that every person carries within the resources needed for healing, meaning and transformation, and my role is to create the safe, containing and empathic setting in which these processes can take place.',
  who: 'I work with teenagers and adults facing depression, anxiety, trauma, sexuality, relationship and identity difficulties.',
  orWhatsapp: 'or message me on WhatsApp',
  howH: 'How I work',
  how: [
    'My approach is integrative, combining elements of cognitive behavioural therapy (CBT) with experiential psychotherapies, adapted to the needs and pace of each client. At the heart of my practice is an authentic therapeutic relationship, built on empathy, trust and deep respect for each person’s unique experience.',
    'I believe in a therapeutic process that respects diversity and individuality, whatever someone’s orientation, gender identity, personal history or lifestyle. In my practice I create a safe, inclusive and non-judgemental space where anyone can explore, gently and bravely, their own emotions, fears, wishes and limits.',
  ],
  values: [
    ['heart', 'The therapeutic relationship', 'Built on empathy, trust and deep respect for each person’s experience.'],
    ['clock', 'Your pace', 'The approach adapts to the needs and pace of each client, without pressure.'],
    ['shield', 'No judgement', 'Whatever your orientation, gender identity, personal history or lifestyle.'],
  ],
  essenceH: 'In essence',
  essence: 'My mission is to help people understand themselves, accept themselves and rebuild their relationship with themselves. Therapy is not only about “fixing” a problem, but about discovering a more authentic way of living: with meaning, with care and with greater inner freedom.',
  reviewsH: 'What people I have worked with say',
  reviewsLead: 'A few thoughts from clients after their sessions, translated from Romanian.',
  reviewsNote: 'To protect confidentiality, the reviews are anonymous.',
};

// The reviews, translated from Romanian (the originals are in content.js)
export const TESTIMONIALS_EN = [
  'I recommend Mr Adrian, the psychologist, wholeheartedly! He is a wonderful person, inspires trust and has a rare kind of empathy! Thank you!',
  'I confidently recommend Mr Adrian Bălan, an empathic and professional psychologist. I felt comfortable and understood from the very first session. He creates a safe and open space where it is easy to talk, free of judgement. I recommend him with great confidence, especially to young people who want a therapist they can easily connect with and feel at ease with.',
  'I recommend Mr Adrian Bălan with complete confidence. Our meetings have helped me enormously to understand myself better and to accept myself as I am. He has a calm and warm presence that makes me feel safe and truly able to relax during sessions. Conversations always flow naturally, without pressure, and the way he listens and guides me helps me open up more and process my emotions more easily. He is an empathic and attentive professional who offers real, genuine support in a gentle and encouraging way.',
  'I warmly recommend Mr Adrian Bălan. I was very surprised both by how fluid the dialogue is and by the calm, professional way Adrian helps me re-evaluate my experiences. In other words, a lovely person with whom you really feel you can talk freely about absolutely anything: a friend who gives you specialised feedback.',
  'I had a very good experience with Mr Adrian Bălan. He is calm, patient and empathic. He helped me understand better what I feel and why I react in certain ways. In sessions I felt listened to and safe. He explains things clearly and helps you find practical solutions to your problems. I confidently recommend him to anyone who needs emotional support and clarity in life!',
  'I am very grateful to Mr Adrian Bălan for the professionalism he showed at every session. Thanks to him, I have come to understand myself better, to be kinder to myself and to take real steps towards balance. Each meeting brought me more clarity and confidence, and his way of guiding me helped me see things from a new perspective. I have learned to accept myself, to be more patient with myself and to value every small step forward. His constant support made the whole journey easier and more hopeful.',
];

export const SERVICES_EN_PAGE = {
  title: 'Services | Adrian Bălan, psychologist in Timișoara',
  description: 'Therapy for depression, anxiety, ADHD and trauma, psychological assessments, counselling for identity affirmation, psychoeducation and crisis intervention, in Timișoara.',
  h1: 'Services',
  ask: 'Ask me about this service',
};

// Same order and ids as SERVICES in content.js
export const SERVICES_EN = [
  {
    summary: 'Depression, anxiety, ADHD, trauma, emotional regulation and sexuality.',
    title: 'Psychological intervention and emotional support',
    intro: 'I offer evidence-based interventions for depression, anxiety, ADHD, trauma and difficulties with emotional regulation, supporting clients as they reconnect with themselves and rediscover a sense of personal meaning.',
    items: ['Depression and anxiety', 'Managing ADHD', 'Managing trauma and post-traumatic stress', 'Emotional support for LGBTQIA+ people', 'Managing sexual dysfunctions'],
    note: 'I also work with people facing difficulties related to sexuality, from questions about gender identity or sexual orientation to sexual dysfunctions, emotional blocks or difficulties in intimate life. Each of these topics is approached with respect, sensitivity and professionalism, in a safe and confidential setting.',
  },
  {
    summary: 'Practical tools for stress, burnout and emotions.',
    title: 'Psychoeducation and coping strategies',
    intro: 'I believe that understanding your own emotional mechanisms is the first step towards change. Through psychoeducation, I give clients and their families clear information and practical tools for managing stress, preventing burnout, regulating emotions and developing a kinder relationship with themselves.',
    items: ['Education on managing ADHD, anxiety, depression and trauma', 'Information on mental health for LGBTQIA+ people', 'Adaptation and coping strategies for stress and burnout', 'Education for families and partners supporting people with ADHD', 'Helping partners and families understand how depression, anxiety or trauma affect relationships'],
  },
  {
    summary: 'ADHD, depression, anxiety, trauma and personality.',
    title: 'Comprehensive psychological assessments',
    intro: 'I carry out clinical assessments and psychodiagnostics with standardised, scientifically validated instruments, to identify and clarify ADHD, depressive, anxiety or trauma-related disorders, to explore personality structure, and I provide psychological assessments and reports for the Assessment Committee for Adults with Disabilities. Assessment is a careful and empathic process, meant not only to reach a diagnosis but to offer understanding and direction.',
    items: ['ADHD assessment: attention and concentration tests, self-report questionnaires and clinical observation', 'Assessment for depression and anxiety: standardised tests, clinical questionnaires and semi-structured interviews', 'Assessment of psychological trauma: questionnaires and interviews to identify post-traumatic stress and other effects of trauma', 'General mental health assessment: inventories and psychometric tests for mood and anxiety disorders', 'Exploring personality structure', 'Psychological assessment and report for the Assessment Committee for Adults with Disabilities'],
  },
  {
    summary: 'Counselling and psychological reports for LGBTQIA+ people.',
    title: 'Counselling and assessment for identity affirmation',
    intro: 'LGBTQIA+ people going through identity affirmation can benefit from emotional counselling, psychoeducation, assessment and a psychological report for starting gender transition. I approach this work with deep respect for the authenticity of each personal journey, accompanying clients with empathy, discretion and constant support.',
    items: ['Emotional support and psychoeducation during identity affirmation', 'Psychological assessment and report for starting gender transition'],
  },
  {
    summary: 'Immediate support for stabilisation and suicide prevention.',
    title: 'Crisis intervention and suicide prevention',
    intro: 'In times of emotional crisis, I offer immediate support for emotional stabilisation and for reducing suicide risk, creating a safe space in which the person can be listened to, understood and held. Intervention at such moments aims not only to ease suffering, but also to reconnect the person with their own resources and with ongoing therapeutic support.',
    items: ['Support for suicide prevention', 'Managing episodes of emotional crisis'],
    note: 'If your life or someone else’s is in immediate danger, call 112.',
  },
];

export const CONTACT_EN = {
  title: 'Contact and appointments | Adrian Bălan, psychologist in Timișoara',
  description: 'Contact and appointments on 0720 754 920, by phone, on WhatsApp or through the form. Practice at Strada Aristide Demetriade nr. 1/3, Timișoara.',
  h1: 'Contact and appointments',
  mapTitle: 'Map: the practice at Strada Aristide Demetriade 1/3, Timișoara',
};

// Privacy page body (HTML). Placeholders {phone}, {tel} and {wa} are filled in by the template.
export const PRIVACY_EN = {
  title: 'Privacy | Adrian Bălan, psychologist in Timișoara',
  description: 'How your data is handled on the site and in the practice: professional confidentiality, no cookies, anonymous statistics, your rights under the GDPR.',
  h1: 'Privacy',
  lead: 'How your information is handled, both on this site and in the practice.',
  body: `<h2>What we discuss stays between us</h2>
<p>Everything you share in sessions is confidential. As a psychologist, I have a legal and ethical duty to keep professional secrecy. The only exceptions are those provided for by law, for example when there is a serious and imminent risk to your life or someone else’s.</p>
<h2>What data the site collects</h2>
<p>The site uses no cookies, no advertising, no tracking services from other companies and has no user accounts.</p>
<p>To know which articles are useful, the site counts visits anonymously: which page was opened, from what type of device, where the visit came from (for example Google) and a few clicks (for example on the WhatsApp button). IP addresses are not stored. Unique visitors are counted with a code that changes every day, so they cannot be recognised from one day to the next or identified. The data is kept for at most 13 months.</p>
<p>The contact form sends nothing to a server: what you fill in is put into a message that you send yourself, from the WhatsApp app. WhatsApp messages are end-to-end encrypted.</p>
<p>Your settings in the accessibility menu (language, dark mode, text size and the like) are kept only in your own browser.</p>
<h2>The data you send me</h2>
<p>Your name, phone number and what you write to me by phone or WhatsApp are used only to reply to you and to arrange an appointment. I do not sell them or pass them on to anyone.</p>
<h2>External services</h2>
<ul>
<li><strong>Hosting</strong> is provided by Vercel. Like any server, it may log technical data (for example IP address and browser type) needed for operation and security.</li>
<li><strong>Anonymous visit statistics</strong> are stored with Upstash, in a data centre in the European Union (Frankfurt).</li>
<li><strong>The map</strong> on the Contact page is provided by Google Maps. When it loads, Google may use its own cookies.</li>
<li><strong>The share buttons</strong> on articles open WhatsApp or Facebook only if you press them.</li>
</ul>
<h2>Your rights</h2>
<p>Under the General Data Protection Regulation (GDPR), you have the right to ask for access to your data, to have it corrected or deleted, to restrict processing, to object to processing and to receive it in a portable format. If you have a complaint, you can contact the Romanian National Supervisory Authority for Personal Data Processing (<a href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer">dataprotection.ro</a>).</p>
<p>For any question or request about your data, call me on <a href="tel:{tel}">{phone}</a> or message me on <a href="{wa}" target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>`,
};
