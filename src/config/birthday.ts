export interface PhotoItem {
  id: number;
  src: string;
  caption: string;
  date: string;
  rotation: number;
}

export interface TimelineMemory {
  id: string;
  category: string;
  title: string;
  date: string;
  description: string;
  photo: string;
}

export interface ReasonCard {
  id: number;
  title: string;
  emoji: string;
  message: string;
}

/**
 * Editable Birthday Configuration for Dayuu
 * -----------------------------------------
 * Update captions, dates, love letter paragraphs, timeline memories,
 * music details, and reasons below anytime!
 */
export const birthdayConfig = {
  recipient: 'Dayuu',
  websiteTitle: 'FOR MY DAYUU ❤️',
  tagline: 'A Little Universe Made Just for You.',
  birthdayDateISO: '2026-11-30T00:00:00',
  birthdayDisplayDate: '30 NOVEMBER 2026',

  openingScreen: {
    greeting: 'Hey Dayuu... ❤️',
    subtitle: 'I have created a little world just for you.',
    buttonText: 'OPEN YOUR SURPRISE 💌',
  },

  hero: {
    headlineLine1: 'HAPPY BIRTHDAY',
    headlineLine2: 'MY DAYUU! ❤️',
    subtitle:
      'Today is all about you, your smile, and the happiness you bring.',
    celebrationBadge: "It's Your Special Day! ✨",
    afterBirthdayBadge: 'Forever Celebrating You ❤️',
  },

  /**
   * 30 Personal Photographs
   * Place your 30 photos in: public/images/photo-01.jpg ... photo-30.jpg
   * Edit each caption and date below!
   */
  photos: [
    { id: 1, src: '/images/photo-01.jpg', caption: 'A moment I will always treasure ❤️', date: 'Memory #01', rotation: -2.5 },
    { id: 2, src: '/images/photo-02.jpg', caption: 'Your smile lights up everything ✨', date: 'Memory #02', rotation: 2.0 },
    { id: 3, src: '/images/photo-03.jpg', caption: 'Pure happiness in one frame 🌸', date: 'Memory #03', rotation: -1.5 },
    { id: 4, src: '/images/photo-04.jpg', caption: 'My favorite view in the world 💕', date: 'Memory #04', rotation: 2.8 },
    { id: 5, src: '/images/photo-05.jpg', caption: 'Little moments that mean everything 🌙', date: 'Memory #05', rotation: -2.0 },
    { id: 6, src: '/images/photo-06.jpg', caption: 'Golden hour, golden heart ✨', date: 'Memory #06', rotation: 1.5 },
    { id: 7, src: '/images/photo-07.jpg', caption: 'The kind of joy only you bring 💫', date: 'Memory #07', rotation: -2.8 },
    { id: 8, src: '/images/photo-08.jpg', caption: 'Forever my favorite memory 🌹', date: 'Memory #08', rotation: 2.2 },
    { id: 9, src: '/images/photo-09.jpg', caption: 'Laughter I never want to forget 😊', date: 'Memory #09', rotation: -1.2 },
    { id: 10, src: '/images/photo-10.jpg', caption: 'Every second with you is magic ✨', date: 'Memory #10', rotation: 2.6 },
    { id: 11, src: '/images/photo-11.jpg', caption: 'Sweetest chapter of my life 📖', date: 'Memory #11', rotation: -2.2 },
    { id: 12, src: '/images/photo-12.jpg', caption: 'Just being ourselves together ❤️', date: 'Memory #12', rotation: 1.8 },
    { id: 13, src: '/images/photo-13.jpg', caption: 'Warmth, love, and endless smiles 🌟', date: 'Memory #13', rotation: -2.6 },
    { id: 14, src: '/images/photo-14.jpg', caption: 'Held close in my heart always 💖', date: 'Memory #14', rotation: 2.4 },
    { id: 15, src: '/images/photo-15.jpg', caption: 'Unforgettable day, unforgettable you 🌸', date: 'Memory #15', rotation: -1.8 },
    { id: 16, src: '/images/photo-16.jpg', caption: 'Sunshine wrapped in a person ☀️', date: 'Memory #16', rotation: 2.1 },
    { id: 17, src: '/images/photo-17.jpg', caption: 'Another reason to smile today 💕', date: 'Memory #17', rotation: -2.4 },
    { id: 18, src: '/images/photo-18.jpg', caption: 'A quiet little piece of heaven 🌙', date: 'Memory #18', rotation: 1.4 },
    { id: 19, src: '/images/photo-19.jpg', caption: 'Captured magic in time ✨', date: 'Memory #19', rotation: -2.1 },
    { id: 20, src: '/images/photo-20.jpg', caption: 'You make ordinary days shine 💫', date: 'Memory #20', rotation: 2.7 },
    { id: 21, src: '/images/photo-21.jpg', caption: 'Still my favorite person ❤️', date: 'Memory #21', rotation: -1.6 },
    { id: 22, src: '/images/photo-22.jpg', caption: 'Softest memories, deepest love 🌹', date: 'Memory #22', rotation: 2.3 },
    { id: 23, src: '/images/photo-23.jpg', caption: 'Smiling just looking at this 😊', date: 'Memory #23', rotation: -2.7 },
    { id: 24, src: '/images/photo-24.jpg', caption: 'Together feels like home 🏡', date: 'Memory #24', rotation: 1.9 },
    { id: 25, src: '/images/photo-25.jpg', caption: 'Brighter than every star ✨', date: 'Memory #25', rotation: -1.9 },
    { id: 26, src: '/images/photo-26.jpg', caption: 'Always grateful for you 💖', date: 'Memory #26', rotation: 2.5 },
    { id: 27, src: '/images/photo-27.jpg', caption: 'A memory worth framing forever 🖼️', date: 'Memory #27', rotation: -2.3 },
    { id: 28, src: '/images/photo-28.jpg', caption: 'Love in its purest form 💕', date: 'Memory #28', rotation: 1.7 },
    { id: 29, src: '/images/photo-29.jpg', caption: 'Here is to many more moments 🥂', date: 'Memory #29', rotation: -2.0 },
    { id: 30, src: '/images/photo-30.jpg', caption: 'Happy Birthday, My Dayuu ❤️', date: '30 Nov 2026', rotation: 2.2 },
  ] as PhotoItem[],

  
loveLetter: {
  heading: 'A Letter From My Heart 💌',
  buttonText: 'OPEN MY HEART ❤️',
  message: ` WORDS FROM THE SOUL ✨

A LETTER WRITTEN WITH LOVE 💌

To My Dearest Dayuu, ❤️

My Dearest Dayuu,

I wish I could put my heart into words and let you see just how special you are to me. Maybe then you would understand how much happiness your existence brings into my little world.

You are not just someone who makes me smile. You are someone who makes ordinary moments feel extraordinary. Your beautiful smile, your adorable expressions, your silly talks, your laughter, and even your smallest habits have a special place in my heart.

Sometimes, it's not the big things that make life beautiful. It's the little moments, unexpected conversations, endless laughter, silly arguments, and memories that we never want to forget. And somehow, every little thing connected to you becomes precious to me.

If I could freeze one thing in time, it would be every beautiful moment that has you in it. ❤️

On your birthday, I wish you more than just happiness.

I wish you mornings filled with hope, nights filled with peace, dreams that turn into reality, success beyond your imagination, and a heart that never loses its beautiful smile.

May you always find reasons to laugh, courage to chase your dreams, strength to overcome every difficulty, and people who remind you how precious you truly are.

I hope life gives you everything your beautiful heart deserves. And whenever you feel low, I hope you remember that you are someone incredibly special.

And if I ever get to write our story a thousand times, I would still want you to be a part of every single chapter. ❤️

I don't know what the future has planned for us, but I know that the memories we create, the laughter we share, and the little moments we cherish will always mean something beautiful to me.

Thank you for being the wonderful person you are.

Thank you for all the smiles, memories, and little moments.

And most importantly, thank you for being YOU.

You are my favorite notification, my favorite smile, my favorite memory, and one of my favorite reasons to be happy. 🥹❤️

Today is your day, Dayuu. So smile a little brighter, laugh a little louder, make a thousand wishes, and remember that you deserve all the magic this world has to offer.

HAPPY BIRTHDAY, MY DAYUU! 🎂❤️

May your life always be as beautiful as your smile, as bright as your dreams, and as magical as the happiness you bring into my world.

 One Last Thing, My Dayuu... ❤️

No matter how many times I say it, those three little words will never be enough to express what's in my heart.

I LOVEEEE YOUUUUU, MY DAYUUUU! ❤️🥹😘

More than words can explain, more than this little letter can express, and more than you could ever imagine.

YOU ARE MY TODAY, MY FAVORITE MEMORY, AND MY MOST BEAUTIFUL TOMORROW. ❤️

If someday you forget how special you are, come back to this letter and read it again.

Because these aren't just words written for your birthday.

These are little pieces of my heart, written just for YOU. ❤️

With endless love and the warmest wishes,

Forever, Your Person. ❤️



♡ ━━━━━━━━━━━━━━━━━━━ ♡

**P.S. Dayuu, you will always be a beautiful chapter in my story. And this is just the beginning... ✨**

# I LOVEEEE YOUUUUU! ❤️`
},


  timeline: {
    heading: 'Our Story, Our Memories.',
    subtitle: 'Edit these special chapters in src/config/birthday.ts with your own dates and stories.',
    memories: [
      {
        id: 'first-meeting',
        category: 'First Meeting',
        title: 'The Day Our Paths Crossed',
        date: 'Edit Date Here',
        description:
          'Add the story of how we first met — the moment everything quietly began.',
        photo: '/images/photo-31.jpg',
      },
      {
        id: 'first-conversation',
        category: 'First Conversation',
        title: 'When Words Started Flowing',
        date: 'Edit Date Here',
        description:
          'Add your favorite memory from our very first conversation and how effortless it felt.',
        photo: '/images/photo-32.jpg',
      },
      {
        id: 'funny-moments',
        category: 'Funny Moments',
        title: 'Endless Inside Jokes & Laughter',
        date: 'Edit Date Here',
        description:
          'Write about the funniest moments and laughs that still make us smile instantly.',
        photo: '/images/photo-33.jpg',
      },
      {
        id: 'beautiful-memories',
        category: 'Beautiful Memories',
        title: 'Moments Close to My Heart',
        date: 'Edit Date Here',
        description:
          'Describe a calm, heartwarming memory that you never want to fade.',
        photo: '/images/photo-34.jpg',
      },
      {
        id: 'special-adventures',
        category: 'Special Adventures',
        title: 'Exploring the World Together',
        date: 'Edit Date Here',
        description:
          'Add the details of your favorite trip, walk, or spontaneous adventure together.',
        photo: '/images/photo-35.jpg',
      },
      {
        id: 'favorite-photographs',
        category: 'Favorite Photographs',
        title: 'Frames Full of Love',
        date: 'Edit Date Here',
        description:
          'Share why this photograph holds such a special place in your heart.',
        photo: '/images/photo-36.jpg',
      },
      {
        id: 'dreams-for-future',
        category: 'Dreams for the Future',
        title: 'Everything Yet to Come',
        date: '30 November 2026 & Beyond',
        description:
          'All the birthdays, milestones, laughter, and dreams waiting for us ahead.',
        photo: '/images/photo-37.jpg',

      },

{
  id: 'thousand-little-moments',
  category: 'Everyday Memories',
  title: 'A Thousand Little Moments',
  date: 'Every Moment With You',
  description:
    'Even the simplest moments become magical when they are with you. Every smile, every conversation, and every little memory is something I wish to keep forever.',
  photo: '/images/photo-38.jpg',
},
{
  id: 'favorite-kind-of-forever',
  category: 'Unbreakable Bond',
  title: 'My Favorite Kind of Forever',
  date: 'Forever & Always',
  description:
    'You are not just a beautiful part of my life; you are the person who makes every chapter worth reading. No matter what tomorrow brings, you will always be special to me.',
  photo: '/images/photo-39.jpg',
},
{
  id: 'little-things-i-adore',
  category: 'Everything I Adore',
  title: 'A Million Little Things I Love',
  date: 'Every Single Day',
  description:
    'Your cute expressions, your adorable habits, your random talks, and even the tiniest things you do make me smile. I hope you never stop being the wonderful YOU.',
  photo: '/images/photo-40.jpg',
},
{
  id: 'dreams-we-will-create',
  category: 'Our Future Dreams',
  title: 'A Future Full of Beautiful Memories',
  date: 'Our Tomorrow',
  description:
    'So many sunsets to watch, places to explore, dreams to chase, birthdays to celebrate, and countless beautiful memories waiting for us. This is only the beginning.',
  photo: '/images/photo-41.jpg',
},
{
  id: 'my-forever-dayuu',
  category: 'My Forever Person',
  title: 'In Every Lifetime, Still You',
  date: '30 November 2026 & Beyond',
  description:
    'If life gave me a thousand chances to choose my favorite person, I would find you in every single one. You will always be my most beautiful story, Dayuu. ❤️',
  photo: '/images/photo-42.jpg',
},

    ] as TimelineMemory[],
  },


music: {
  heading: 'Every Love Story Has a Melody... Ours Has These Songs 🎶',
  subtitle: 'Three beautiful Kannada melodies, carrying a thousand feelings from my heart to you, Dayuu. ❤️',

  songs: [
    {
      id: 1,
      songTitle: 'Yeno Yeno Agide',
      artist: 'Kannada Love Song ❤️',
      src: '/music/song-01.mpeg',
    },
    {
      id: 2,
      songTitle: 'Ninna Kanda kshana',
      artist: 'Kunal Ganjawala',
      src: '/music/song-02.mpeg',
    },
    {
      id: 3,
      songTitle: 'Jagave Neenu Gelathiye',
      artist: 'Sid Sriram',
      src: '/music/song-03.mpeg',
    },
    {
  id: 4,
  songTitle: 'Kannina Paribhashe',
  artist: 'Kannada Love Song ❤️',
  src: '/music/song-04.mpeg',
},
  ],

  note: `Some feelings are too beautiful to explain in words...
Some emotions are easier to express through music.

Every time these melodies play, I hope you remember one thing, Dayuu...

YOU ARE THE MOST BEAUTIFUL FEELING MY HEART HAS EVER KNOWN. ❤️🎶`,
},


cake: {
  heading: "Tonight, Every Star Shines Just for You, My Love! 🌙✨",

  subtitle: "My sweetest Dayuu, close those beautiful eyes, take a deep breath, and make a wish. Don't wish for something small... wish for everything your heart has ever dreamed of. As you blow these candles, may every little dream find its way to you. And remember, somewhere in this beautiful universe, there's a heart that wishes for your happiness every single day. 🥹❤️",

  name: "MY HEART'S FAVOURITE PERSON — DAYUU 💍❤️",

  buttonText: "Make Your Wish, My Forever Princess 🕯️💗",

  instruction: "Close your eyes, make your sweetest wish, and let your heart believe. ❤️✨",

  wishReveal: "If I could make one wish tonight, it would be to keep seeing your smile forever. ❤️✨",

  finalMessage: "If the universe gave me one wish tonight, I wouldn't ask for a thousand stars, a million dreams or all the treasures in the world. I would ask for one simple thing: may that beautiful smile of yours never disappear. May your heart always feel loved, your eyes always sparkle with happiness, and every dream you carry quietly inside come true. You deserve a love as endless as the sky and a happiness that never finds an ending. ❤️",

  completionMessage: "And just like that, the little flames have gone out... but my love for you will never fade, never grow dim, and never run out. If I could, I would put a candle in the sky for every reason I adore you. You are my favourite hello, my sweetest thought, my most beautiful memory, and the dream I never want to wake up from. HAPPY BIRTHDAY, MY DAYUU! I LOVE YOU BEYOND FOREVER. 🥹💗🌙",

  replayText: "One More Wish, One More Beautiful Memory With You 💞",
},

secretGift: {
  heading: 'A Little Piece of My Heart, Wrapped Just for You 💝',

  buttonText: 'OPEN YOUR HEARTFELT SURPRISE 🎀',

  message: `My Dearest Dayuu, ❤️

If I could give you one gift that would last forever, I wouldn't choose diamonds, flowers, or anything money could ever buy.

I would give you a little window into my heart, so you could see yourself through my eyes.

You would see the most beautiful smile, the sweetest soul, the most precious person, and someone whose happiness means more to me than words could ever explain.

If I could wrap up every smile you've ever brought to my face, every beautiful thought of you, and every little reason I adore you, it would be the biggest gift in the universe.

You are not just a beautiful part of my story, Dayuu. You are one of the reasons my story feels so special. 🥹❤️

And here's my little promise...

No matter how many birthdays pass, I hope you never forget how precious you are, how deeply you deserve to be loved, and how beautifully you make this world brighter just by being YOU.

So here's your surprise, my princess...

Not just a gift, but a thousand unspoken feelings wrapped in these little words.

If I had to choose again, in a thousand different lifetimes, my heart would still find a reason to adore you.

YOU ARE MY FAVOURITE GIFT FROM THIS BEAUTIFUL UNIVERSE. 💗

Happy Birthday, My Dayuu! 🎂

I LOVE YOU MORE THAN WORDS, MORE THAN DISTANCE, MORE THAN TIME... AND A LITTLE MORE WITH EVERY HEARTBEAT. ❤️🥹

Forever yours. 💍`
},


 

reasonsHeading: 'If Only You Could See Yourself Through My Heart... ❤️',

reasons: [
  {
    id: 1,
    title: 'The Smile I Wish I Could Keep Forever',
    emoji: '🥹',
    message: `Dayuu, I don't think you will ever understand what your smile does to me. Even on my worst days, just remembering that beautiful smile somehow makes everything feel okay. Sometimes I catch myself smiling for no reason, and then I realize... I was thinking about you again. If I could ask the universe for one thing, it would be to never let that smile disappear from your face. ❤️`,
  },
  {
    id: 2,
    title: 'The Way You Give Me Butterflies',
    emoji: '🦋',
    message: `It's funny how one person can make your heart behave so differently. Your little expressions, your cute reactions, the way you talk... I don't know how you do it, but you still give me those butterflies. And honestly, I never want that feeling to go away. You make my heart feel like it's falling in love for the very first time, again and again. 🥹`,
  },
  {
    id: 3,
    title: 'A Sound My Heart Never Gets Tired Of',
    emoji: '🎶',
    message: `I wish I could save your laughter somewhere and play it whenever the world feels a little too heavy. There is something so special about hearing you laugh. I don't even need to be the reason behind it every time; just knowing that you are genuinely happy is enough to make my heart happy too. I hope you laugh like that a million more times. ❤️`,
  },
  {
    id: 4,
    title: 'The Heart I Wish I Could Protect',
    emoji: '🌷',
    message: `I wish you could see how precious your heart is. You deserve gentleness when life gets difficult, warmth when you feel lonely, and happiness even on the most ordinary days. I wish I could take away every little thing that makes you sad and replace it with reasons to smile. You deserve to be loved in all the little ways your heart understands. 🤍`,
  },
  {
    id: 5,
    title: 'My Favourite Kind of Happiness',
    emoji: '💗',
    message: `You know what I love most? It's that you don't even have to do anything special. Your presence, your name appearing on my screen, a random conversation, or even a tiny memory of you can change my entire mood. I never knew a person could become such a beautiful part of someone's everyday happiness until you became a part of mine. ❤️`,
  },
  {
    id: 6,
    title: 'Even Your Imperfections Feel Precious',
    emoji: '🧸',
    message: `I don't want some perfect version of you. I want the real you. Your random moods, your silly moments, your stubbornness, your little mistakes, your laughter and even the days when you don't feel like smiling. You never have to be perfect to be special to me. Being yourself is already more than enough. ❤️`,
  },
  {
    id: 7,
    title: 'If I Had To Choose Again...',
    emoji: '🌙',
    message: `Imagine meeting a billion people, hearing a billion stories and seeing a billion beautiful things. Somehow, my heart would still search for that one familiar smile of yours. I don't know how many times life lets us begin again, but in every version of my favourite story, I would want to find you somewhere in it. 💞`,
  },
  {
    id: 8,
    title: 'All The Little Dreams I Have For You',
    emoji: '🌠',
    message: `I hope you get everything you quietly wish for when nobody is watching. I hope the dreams you are afraid to say aloud become your reality. I hope you always feel confident, beautiful, strong and loved. And whenever life gets difficult, I hope you remember that you are capable of so much more than you imagine. Your happiness is a wish I will always carry in my heart. ❤️`,
  },
  {
    id: 9,
    title: 'If Only I Could Live Those Moments Again',
    emoji: '📸',
    message: `Sometimes I wish I could pause time in the middle of our happiest moments. Not because I don't want the future, but because some moments feel too beautiful to let go of. Every little memory with you has become something I quietly hold close. And if I ever get the chance to experience them again, I would choose those moments without a second thought. 🥹`,
  },
  {
    id: 10,
    title: 'After Everything, It Will Always Be You',
    emoji: '❤️',
    message: `And now, after writing all these reasons, I still feel like I haven't said enough. How do I explain that you are the person behind so many of my smiles? How do I describe a feeling that grows even when there are no words?

I don't love you because of ten reasons. These are just ten little ways I tried to explain a feeling that is much bigger than all of them.

Dayuu, you don't have to do anything to earn a special place in my heart. You already have one.

And if there is one thing I want you to remember, it is this:

YOU ARE SO, SO SPECIAL TO ME.

I LOVE YOU, MORE THAN THESE WORDS COULD EVER HOLD. ❤️🥹`,
  },
] as ReasonCard[],

finalCelebration: {
  headingLine1: 'TO MY FAVORITE PERSON,',
  headingLine2: 'MY DAYUU ❤️',

  message: `May your life always be filled with happiness, love, beautiful memories, and dreams that come true.

You deserve every beautiful thing in this world.

Happy Birthday, Dayuu!

Forever special. Forever loved. ❤️

And if you ever wonder how much you mean to me, remember this...

In a universe full of billions of people, my heart has its own favourite person.

And that will always be YOU. ❤️🥹

I didn't need a thousand reasons to choose you. My heart chose you first, and every day since then, it keeps finding a thousand more.

If I could make one wish for your birthday, it would be that you always see yourself as beautifully as I see you.

May you never run out of reasons to smile, dreams to chase, or happiness to experience.

No matter how many birthdays come and go, I hope this little corner of the internet reminds you that someone is incredibly happy that YOU exist.

HAPPY BIRTHDAY, MY DAYUU! ❤️🎂`,

  buttonText: 'EXPERIENCE OUR STORY AGAIN',

},
};
