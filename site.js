// Copyright 2026 Tucano contributors.
//
// Tucano's home page: Portuguese in the HTML, English here, picked from the
// browser's language (or the EN/PT button, remembered). The download for the
// visitor's system is highlighted. Text is only ever set with textContent.

(function () {
  'use strict';

  // Never inside someone else's page (clickjacking)
  if (window.top !== window.self) {
    document.body.textContent = '';
    return;
  }

  var EN = {
    navFeatures: 'Features',
    navCompare: 'Compare',
    navFaq: 'FAQ',
    navDownload: 'Download',
    heroEyebrow: 'Free · Open source · No subscription',
    heroTitle: 'Your calls, no limits.',
    heroLead:
      'Chat, voice and video calls and screen sharing with sound, for gaming and hanging out with friends. Everything unlocked, nothing to pay, and your conversations stay yours.',
    dlWindows: 'Download for Windows',
    dlWindowsSub: 'Windows 10 and 11 · 64-bit',
    dlLinux: 'Download for Linux',
    dlLinuxSub: 'AppImage · runs on any distro',
    heroFine: 'Updates itself. You sign in with a Matrix account, which you can create for free in the app.',
    mockText: 'Text',
    mockVoice: 'Voice',
    mockWatch: '2 watching',
    famTitle: 'Coming from Discord? You already know how to use it.',
    famLead: 'It works the way you are used to. The difference is what comes with it.',
    fam1a: 'Servers',
    fam1b: 'Spaces',
    fam2a: 'Text and voice channels',
    fam2b: 'Text and voice rooms',
    fam3a: 'Invite link',
    fam3b: 'Invite link, with asking to join',
    fam4a: 'In-game overlay',
    fam4b: 'Overlay, and far more customizable',
    fam5a: 'Going live',
    fam5b: 'Screen sharing with sound, for free',
    featTitle: 'What only Tucano has',
    f1t: 'Two calls at once',
    f1p: 'Talk in one call and just listen to another, each with its own volume. Swap them with one click.',
    f2t: 'Screen sharing with sound, in high quality',
    f2p: 'Share your screen with the game or movie sound, encoded by your graphics card. No subscription to unlock quality. On Linux too.',
    f3t: 'Watch only what you want',
    f3p: 'Shared screens only load when you open them. And everyone sees who is watching each one.',
    f4t: 'Deafened, but hearing the screen',
    f4p: 'Deafened the call? You still hear the sound of the screen you are watching.',
    f5t: 'Your overlay, your way',
    f5p: 'Who is in the call over your game or desktop. Pick the position, colors, transparency, size, who shows and a shortcut.',
    f6t: 'See who is in a call before joining',
    f6p: 'The room list shows who is in each call, who is talking, who is muted and who is sharing their screen.',
    f7t: 'End-to-end encryption',
    f7p: 'Encrypted private messages and calls: only the people in the conversation can read and hear them.',
    f8t: 'Your account is yours',
    f8p: 'Tucano uses Matrix, an open network: no company owns your account. It works in other Matrix apps, and you can even run your own server.',
    f9t: 'Made together with its users',
    f9p: 'Updates itself, shows what changed in every version and has a button to report a bug straight to the people who make it.',
    cmpTitle: 'Tucano or Discord?',
    c1: 'Price',
    c1t: 'Free, everything unlocked',
    c1d: 'Free, with extras in Nitro (paid)',
    c2: 'High-quality screen sharing',
    c2t: 'Free',
    c2d: 'Above 720p only with Nitro',
    c3: 'Two calls at once',
    c4: 'End-to-end encrypted messages',
    c5: 'Open source',
    c6: 'An account no company controls',
    c7: 'In-game overlay',
    c7t: 'Yes, very customizable',
    c8: 'Phone and Mac',
    c8t: 'Not yet (use Element on your phone)',
    yes: 'Yes',
    no: 'No',
    cmpNote:
      'Compared with free Discord, as of December 2026. Discord is a trademark of Discord Inc.; Tucano is not affiliated with it.',
    stepsTitle: 'Get started in 3 steps',
    s1t: 'Download and install',
    s1p: 'One click on Windows. On Linux, just make the AppImage executable.',
    s2t: 'Create your account',
    s2p: 'For free, in the app. Already have a Matrix or Element account? Sign in with it.',
    s3t: 'Bring your friends',
    s3p: 'Send an invite link. Anyone without Tucano lands on a page that offers the download.',
    faqTitle: 'FAQ',
    q1: 'Is it really free?',
    a1: 'Yes. No subscription, no paid plan, no ads. The code is open: anyone can check what the app does.',
    q2: 'Do my friends need Tucano?',
    a2: 'To get everything, yes. But since it is Matrix, people on other Matrix apps (like Element) can also chat and join calls with you.',
    q3: 'Does the overlay work in every game?',
    a3: 'It works with games in a window or in "borderless fullscreen". In exclusive fullscreen the game covers the overlay, because Tucano injects nothing into games (and never risks the anti-cheat).',
    q4: 'Is there a phone or Mac version?',
    a4: 'Not yet. For now it is for Windows and Linux. On your phone you can use Element with the same account.',
    q5: 'Windows said the app is unknown. Is it safe?',
    a5: 'The warning shows because the installer does not have a paid digital signature yet. Click "More info", then "Run anyway". Tucano\'s code is open and can be checked.',
    ctaTitle: 'Ready to hop in a call?',
    ctaLead: 'Download Tucano and bring your friends.',
    allVersions: 'All versions and what is new',
    footer: 'Tucano is built on Cinny and Element Call, open source projects, and uses the Matrix network.',
  };
  var TITLE = { pt: 'Tucano: suas calls, sem limites', en: 'Tucano: your calls, no limits' };
  var KEY = 'tucano.siteLang';

  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-t]'));
  // The Portuguese text, as written in the HTML
  var PT = {};
  nodes.forEach(function (node) {
    var key = node.getAttribute('data-t');
    if (!(key in PT)) PT[key] = node.textContent;
  });

  function saved() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  var lang = saved() || (/^pt\b/i.test(navigator.language || '') ? 'pt' : 'en');
  var button = document.getElementById('lang');

  function apply() {
    var dict = lang === 'en' ? EN : PT;
    nodes.forEach(function (node) {
      var text = dict[node.getAttribute('data-t')];
      if (typeof text === 'string') node.textContent = text;
    });
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    document.title = TITLE[lang];
    button.textContent = lang === 'en' ? 'PT' : 'EN';
    button.setAttribute('aria-label', lang === 'en' ? 'Ver em português' : 'View in English');
  }

  button.addEventListener('click', function () {
    lang = lang === 'en' ? 'pt' : 'en';
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {
      /* private mode: just this visit */
    }
    apply();
  });

  apply();

  // Highlight the download for this computer
  var ua = navigator.userAgent || '';
  var os = /Windows/i.test(ua) ? 'windows' : /Linux/i.test(ua) && !/Android/i.test(ua) ? 'linux' : '';
  if (os) {
    ['hero-', 'cta-'].forEach(function (prefix) {
      var el = document.getElementById(prefix + os);
      if (el) {
        el.classList.add('recommended');
        // First, for the visitor's system
        el.parentNode.insertBefore(el, el.parentNode.firstChild);
      }
    });
  }
})();
