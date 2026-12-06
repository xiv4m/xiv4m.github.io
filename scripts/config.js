const XIV4M_CONFIG = {
  name: "SHIVAM KUMAR",
  handle: "xiv4m",
  roles: [
    "IT Systems & ICTSM Trainee",
    "Hardware & Electronics Hobbyist",
    "Cyber Security & Linux",
    "Music Producer & Sound Designer"
  ],
  bio: "Systems technician & ICTSM trainee. Experienced with computer hardware maintenance, networking, Linux environments, and electronic audio composition.",
  
  birthDate: "2003-05-15", 

  avatars: {
    photo: "assets/photo.jpg",
    logo: "assets/the-mask-cover.jpg"
  },

  monkeytype: {
    username: "xiv4m",
    fallbackWpm: 88,
    fallbackAcc: 97,
    fallbackTests: 350
  },

  education: [
    {
      institution: "Homi J. Bhabha ITI",
      degree: "ICTSM Trade",
      status: "Currently Pursuing",
      badge: "Systems & Hardware",
      icon: "fa-solid fa-screwdriver-wrench",
      logo: "assets/iti-logo.jpg",
      desc: "Hardware assembly, networking, OS deployments, and system maintenance."
    },
    {
      institution: "DSEU (Ambedkar Shakarpur)",
      degree: "Diploma in ECE",
      status: "2nd Year (Dropped Out)",
      badge: "Electronics & Circuits",
      icon: "fa-solid fa-microchip",
      logo: "assets/dseu-logo.png",
      desc: "Microcontrollers, embedded circuits, and electronic fundamentals."
    },
    {
      institution: "CRAW Cyber Security",
      degree: "Diploma in Cyber Security",
      status: "Completed",
      badge: "Offensive Security",
      icon: "fa-solid fa-shield-halved",
      logo: "assets/craw-logo.png",
      desc: "Network penetration, vulnerability assessment, and Kali Linux."
    },
    {
      institution: "CBSE Board",
      degree: "10th & 12th (Arts)",
      status: "Completed",
      badge: "Humanities & Arts",
      icon: "fa-solid fa-graduation-cap",
      logo: "assets/cbse-logo.png",
      desc: "Secondary schooling & senior secondary (10+2) in Arts stream from CBSE."
    }
  ],

  experience: [
    {
      role: "Technical Support Assistant",
      company: "Bank of Baroda",
      period: "Operations Support",
      tag: "Banking Systems",
      icon: "fa-solid fa-building-columns",
      logo: "assets/bob-logo.png",
      desc: "On-site hardware diagnostics, branch workstations, and technical troubleshooting."
    },
    {
      role: "Computer Operator & Citizen Services",
      company: "MCD Office (Laxmi Nagar)",
      period: "Public Services Support",
      tag: "Municipal Operations",
      icon: "fa-solid fa-id-card",
      logo: "assets/mcd-logo.svg",
      desc: "Digital citizen applications, pension records, and voter ID filing operations."
    }
  ],

  projects: [
    {
      title: "Drone Camera Hardware & Firmware Analysis",
      badge: "Firmware / Hardware",
      desc: "XR872 Wi-Fi module inspection, UART serial dumps, and UDP JPEG stream capture.",
      tech: ["C", "UART", "XR872 Wi-Fi", "UDP Packets"],
      link: "https://github.com/xiv4m/Reverse-Engineering-E88-Pro-Drone-Camera-XR872-Wi-Fi-Module-"
    },
    {
      title: "Kali Linux Update Utility",
      badge: "Shell Script",
      desc: "Automated Bash utility to clean, update, and maintain Kali Linux installations.",
      tech: ["Bash", "Linux", "Automation"],
      link: "https://github.com/xiv4m/kali-update"
    },
    {
      title: "LinkShare Music & Releases Hub",
      badge: "Web / Next.js",
      desc: "Modern web portal presenting released singles, remix projects, and streaming links.",
      tech: ["Next.js", "React", "Vercel"],
      link: "https://xiv4m.vercel.app/"
    }
  ],

  tracks: [
    {
      title: "The Mask",
      artist: "XIV4M",
      cover: "assets/the-mask-cover.jpg",
      link: "https://xiv4m.vercel.app/song/the-mask"
    },
    {
      title: "Nadiyon Paar (XIV4M Remix)",
      artist: "XIV4M",
      cover: "https://img.youtube.com/vi/Qto_RyN3dTo/maxresdefault.jpg",
      link: "https://www.youtube.com/@xiv4m"
    },
    {
      title: "Cyber Pulse",
      artist: "XIV4M",
      cover: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop",
      link: "https://open.spotify.com/artist/4MywdvMv2aeH1O7CM5Gb9U"
    }
  ],

  apps: [
    {
      name: "SQRIX",
      slug: "sqrix",
      icon: "/assets/sqrix-icon.svg",
      category: "QR Code Scanner & QR Code Creator",
      platform: "Android",
      releaseStatus: "internal-testing", // "released" | "internal-testing" | "coming-soon"
      googlePlayUrl: null, // Set official Google Play URL when releaseStatus is "released"
      privacyPolicyUrl: "/app/sqrix/privacy-policy",
      packageName: "com.xiv4m.sqrix",
      featured: true,
      tagline: "Fast scanning, batch capture, custom generation, and saved QR history in one focused Android utility.",
      description: "SQRIX is an Android application designed to make scanning, creating, and managing QR codes simple and convenient.",
      highlights: [
        { label: "Platform", value: "Android" },
        { label: "Category", value: "QR Scanner & Creator" },
        { label: "Release Stage", value: "Internal Testing" },
        { label: "Developer", value: "XIV4M" }
      ],
      features: [
        {
          id: "qr-scanner",
          title: "QR Scanner",
          description: "Quickly scan QR codes.",
          detail: "Instant camera detection with clear visual framing for everyday links, text, and payloads.",
          icon: "fa-solid fa-qrcode",
          tag: "SCAN"
        },
        {
          id: "multiple-qr-scanning",
          title: "Multiple QR Scanning",
          description: "Scan multiple QR codes in a convenient workflow.",
          detail: "Capture consecutive codes in a single continuous session without restarting the camera.",
          icon: "fa-solid fa-layer-group",
          tag: "BATCH"
        },
        {
          id: "qr-code-creator",
          title: "QR Code Creator",
          description: "Generate your own QR codes.",
          detail: "Turn URLs, contact notes, Wi-Fi details, or plain text into clean, ready-to-share QR codes.",
          icon: "fa-solid fa-wand-magic-sparkles",
          tag: "CREATE"
        },
        {
          id: "qr-history",
          title: "QR History",
          description: "Save and revisit previously scanned QR codes.",
          detail: "Keep an organized local log of scanned codes so important records remain one tap away.",
          icon: "fa-solid fa-clock-rotate-left",
          tag: "HISTORY"
        },
        {
          id: "qr-templates",
          title: "QR Templates",
          description: "Create QR codes using different templates.",
          detail: "Start faster with structured layouts tailored for common sharing and utility formats.",
          icon: "fa-solid fa-shapes",
          tag: "TEMPLATES"
        }
      ],
      previewModes: [
        {
          id: "scan",
          label: "Scanner",
          icon: "fa-solid fa-qrcode",
          heading: "Instant QR Detection",
          subtext: "Camera viewfinder locks onto codes with zero extra steps.",
          sampleMeta: "HTTPS://XIV4M.GITHUB.IO",
          sampleState: "Ready to scan"
        },
        {
          id: "batch",
          label: "Batch",
          icon: "fa-solid fa-layer-group",
          heading: "Continuous Batch Queue",
          subtext: "Scan multiple QR codes back-to-back in one workflow.",
          sampleMeta: "3 CODES CAPTURED IN SESSION",
          sampleState: "Queue active"
        },
        {
          id: "create",
          label: "Creator",
          icon: "fa-solid fa-plus",
          heading: "Custom QR Generator",
          subtext: "Build clean QR codes for links, text, and everyday sharing.",
          sampleMeta: "HIGH CONTRAST MATRIX",
          sampleState: "Export ready"
        },
        {
          id: "history",
          label: "History",
          icon: "fa-solid fa-clock-rotate-left",
          heading: "Saved Scan Log",
          subtext: "Revisit previously scanned QR codes anytime you need them.",
          sampleMeta: "RECENTLY SCANNED",
          sampleState: "Saved locally"
        },
        {
          id: "templates",
          label: "Templates",
          icon: "fa-solid fa-shapes",
          heading: "Structured Templates",
          subtext: "Create QR codes faster using purpose-built templates.",
          sampleMeta: "URL • TEXT • WI-FI • CONTACT",
          sampleState: "4 presets"
        }
      ],
      privacyPolicy: {
        effectiveDate: "December 6, 2026",
        appVersionNote: "v1.0.0 (com.xiv4m.sqrix)",
        developerName: "XIV4M (Shivam Kumar)",
        supportEmail: null, // Placeholder: Set verified developer support email before Play Store submission
        contactChannels: [
          { label: "Official Website", value: "xiv4m.github.io", href: "https://xiv4m.github.io/" },
          { label: "GitHub", value: "github.com/xiv4m", href: "https://github.com/xiv4m" },
          { label: "YouTube", value: "youtube.com/@xiv4m", href: "https://www.youtube.com/@xiv4m" },
          { label: "Instagram", value: "instagram.com/its.shivam.2003", href: "https://www.instagram.com/its.shivam.2003/" }
        ],
        summaryFacts: [
          { label: "Package ID", value: "com.xiv4m.sqrix" },
          { label: "Advertising", value: "Google AdMob Native Ads (23.6.0)" },
          { label: "Consent Control", value: "Google UMP SDK (3.1.0)" },
          { label: "Local Encryption", value: "Android Keystore AES-256-GCM" }
        ],
        sections: [
          {
            id: "introduction",
            title: "1. Introduction",
            paragraphs: [
              "This Privacy Policy explains how SQRIX (package name: com.xiv4m.sqrix), developed by XIV4M (Shivam Kumar), handles information when you use the SQRIX Android application.",
              "SQRIX is engineered around local-first QR code and barcode scanning, creation, and AES-256-GCM encrypted history storage on your device. To support free distribution, SQRIX integrates the Google Mobile Ads SDK (23.6.0) for non-intrusive Native Advanced advertisements on the Home screen and eligible QR Scan Result screens, together with Google's User Messaging Platform (UMP) SDK (3.1.0) for regional privacy consent management."
            ]
          },
          {
            id: "information-we-collect",
            title: "2. Data Collected by SQRIX and Third-Party SDKs",
            paragraphs: [
              "SQRIX does not require user accounts, sign-in credentials, names, or user profiles, and XIV4M does not collect or store your personal data or scanned QR/barcode contents on developer-operated servers.",
              "Data handled inside the application falls into two distinct categories:"
            ],
            bullets: [
              "Local App Data You Create or Inspect (On-Device Only): Scanned QR and barcode payloads, format types, timestamps, duplicate counts, custom labels, favorites, and personal notes saved locally only when Save Scan History is enabled and Private Scan Mode is off; local DataStore preferences (theme, sound/vibration toggles, default camera, motion settings); user-selected gallery images decoded in volatile memory; and clipboard text only when you explicitly tap the clipboard inspection action.",
              "Advertising & Consent Data Processed by Google Mobile Ads SDK (23.6.0) and UMP SDK (3.1.0): Subject to regional consent requirements and your UMP privacy choices, Google's SDKs may collect or receive the Android Advertising ID (AD_ID), app set / device identifiers, IP address (including IP-derived approximate location), network connection status, ad impressions/views/clicks, and SDK performance or crash diagnostics."
            ]
          },
          {
            id: "purpose-of-processing",
            title: "3. Purpose of Data Processing",
            paragraphs: [
              "Data on your device and through integrated third-party SDKs is processed strictly for the following purposes:"
            ],
            bullets: [
              "Core Utility Functionality: On-device camera/image barcode decoding, local QR and barcode generation, optional AES-256-GCM encrypted local scan history, and local URL risk checks.",
              "Advertising Delivery & Measurement (Google Mobile Ads): Loading and displaying Native Advanced ads on the Home screen and eligible Scan Result screens, capping frequency, preventing invalid traffic and fraud, and measuring ad interactions.",
              "Consent Management (Google UMP): Determining applicable regional privacy rules, presenting consent forms when required, honoring consent withdrawals, and storing your consent state."
            ]
          },
          {
            id: "qr-scanning-and-camera",
            title: "4. QR Code Scanning and Camera Permission",
            paragraphs: [
              "Live scanning uses Android CameraX together with the bundled Google ML Kit Barcode Scanning library (with ZXing support for image decoding). Camera frames are analyzed in volatile memory on your device to detect QR codes and supported barcodes.",
              "SQRIX does not capture, store, or transmit raw camera photos or video streams, and never loads advertisements inside the camera preview or multi-QR target selector. Camera access (android.permission.CAMERA) is optional and requested at runtime only when scanning with the camera; image scanning and QR creation remain usable if denied."
            ]
          },
          {
            id: "qr-code-creation",
            title: "5. QR Code Creation and Exports",
            paragraphs: [
              "When you create QR codes or barcodes in SQRIX (including Text, URL, Wi-Fi, Contact, Phone, Email, Social Media presets, or advanced 1D/2D formats), encoding and rendering run locally on your device using ZXing.",
              "If you save a generated code to your gallery, SQRIX writes the PNG file to Pictures/SQRIX via Android MediaStore. Exported SVG, PDF, or ZIP files are written only to the folder you pick via Android's document picker or temporarily staged in the app's private cache (cache/exports/) strictly for manual sharing through Android's Share Sheet."
            ]
          },
          {
            id: "qr-scanning-history",
            title: "6. Local Storage, Scan History, and Encryption",
            paragraphs: [
              "When \"Save scan history\" is enabled in Settings (and \"Private scan mode\" is off), SQRIX saves decoded scan records locally in an on-device Room database inside your private app sandbox.",
              "Decoded payloads and personal notes are encrypted before persistence using hardware-backed Android Keystore AES-256-GCM (AES/GCM/NoPadding). Duplicate detection uses a local SHA-256 digest of the format and payload rather than a plaintext index.",
              "Android Auto Backup and cloud extraction are disabled in the app manifest (android:allowBackup=\"false\", android:fullBackupContent=\"false\", and data_extraction_rules.xml), and copied Wi-Fi passwords are flagged as sensitive clipboard content (android.content.extra.IS_SENSITIVE) on Android 13+."
            ]
          },
          {
            id: "advertising-and-admob",
            title: "7. Advertising (Google Mobile Ads SDK 23.6.0)",
            paragraphs: [
              "SQRIX integrates the Google Mobile Ads SDK (com.google.android.gms:play-services-ads:23.6.0) using internet connectivity solely for advertising and consent flows. Native Advanced advertisements appear in two controlled placements: one card on the Home screen (between Tools and Recent Scans), and one card below all decoded data, copy buttons, manual actions, and history controls on eligible QR Scan Result screens.",
              "To keep SQRIX fast, private, and comfortable to use, SQRIX enforces strict safeguards on advertising requests:"
            ],
            bullets: [
              "Zero Scanned Payload Targeting: Decoded QR/barcode contents, scanned URLs, Wi-Fi credentials, contact cards, clipboard values, and personal notes are NEVER passed to Google Mobile Ads as custom targeting parameters.",
              "Sensitive Result & Private Mode Suppression: Result screen advertisements are completely suppressed when Private Scan Mode is active and whenever viewing sensitive result types (Wi-Fi networks and Contact/vCard results).",
              "Result Ad Frequency Cap: Eligible Result screen ad loading is limited to at most one request every three minutes (with duplicate-request guards on screen redraws and repeat views of the same result).",
              "Non-Blocking Fallback: If consent does not permit ads, the device is offline, or an ad request fails/returns no fill, no blank card container or placeholder is shown and scanner/result usability is unaffected."
            ],
            links: [
              {
                label: "Google Mobile Ads Android Privacy & Data Disclosure Guide",
                href: "https://developers.google.com/admob/android/privacy"
              }
            ]
          },
          {
            id: "consent-management-ump",
            title: "8. Consent Management (Google UMP SDK 3.1.0)",
            paragraphs: [
              "SQRIX uses Google's User Messaging Platform SDK (com.google.android.ump:user-messaging-platform:3.1.0) to check consent requirements on app launch and present regional consent messages where required by applicable privacy laws (such as GDPR in the EEA/UK/Switzerland and applicable US state regulations).",
              "Mobile Ads initialization and ad loading respect ConsentInformation.canRequestAds(). No ads are requested before required consent conditions are met. If UMP encounters a network or configuration error, SQRIX logs only a non-sensitive diagnostic code in debug builds and allows normal offline scanning, creation, and history access without blocking the user.",
              "Whenever regional privacy regulations apply (PrivacyOptionsRequirementStatus.REQUIRED), you can revisit, modify, or withdraw your advertising consent preferences at any time inside the app under Settings -> Ad Privacy Choices. Withdrawing consent immediately stops new ad requests and clears loaded advertisements."
            ]
          },
          {
            id: "data-sharing-and-disclosure",
            title: "9. Data Sharing and Third-Party Links",
            paragraphs: [
              "XIV4M does not sell, rent, or trade your personal data, and scanned QR/barcode contents never leave your device unless you explicitly initiate an action.",
              "Advertising-related identifiers, IP-derived approximate location, ad interactions, and diagnostics collected by Google Mobile Ads SDK are processed by Google and participating ad partners in accordance with your consent choices and Google's policies. Additionally, external actions happen only when you tap an action button (opening URLs, running browser lookups, dialing, emailing, sending SMS, saving contacts/events, opening Wi-Fi settings, tapping an ad, or opening XIV4M links from About), at which point the receiving third-party app or website's privacy policy governs."
            ],
            links: [
              {
                label: "Google Privacy & Terms — Advertising",
                href: "https://policies.google.com/technologies/ads"
              },
              {
                label: "How Google Uses Information From Sites or Apps That Use Our Services",
                href: "https://policies.google.com/technologies/partner-sites"
              }
            ]
          },
          {
            id: "data-retention-and-deletion",
            title: "10. Data Retention and Deletion",
            paragraphs: [
              "Local scan history and preferences remain strictly on your device only for as long as you keep them. You have full control over deletion and consent at any time:"
            ],
            bullets: [
              "Delete individual scan entries directly from Scan History, enable Private Scan Mode to prevent recording new scans, or use Settings -> Delete All Local Data to permanently wipe the Room history database, encrypted notes, custom labels, temporary export caches (cache/exports/), and DataStore preferences.",
              "Uninstalling SQRIX deletes its private sandbox database, preferences, and caches. Files you explicitly exported to Pictures/SQRIX remain in your device storage until you remove them.",
              "Manage or withdraw personalized advertising consent anytime via Settings -> Ad Privacy Choices (when required by region) and reset or opt out of Advertising ID personalization in your Android device's Google/Privacy settings."
            ]
          },
          {
            id: "app-permissions",
            title: "11. App Permissions",
            paragraphs: [
              "SQRIX declares only the Android permissions needed for its core utility features and integrated advertising/consent SDKs:"
            ],
            bullets: [
              "Camera (android.permission.CAMERA — runtime, optional): Used solely for real-time QR/barcode camera scanning.",
              "Vibrate (android.permission.VIBRATE — normal): Used for optional haptic scan confirmation.",
              "Network Access (android.permission.INTERNET, android.permission.ACCESS_NETWORK_STATE): Used by Google Mobile Ads (23.6.0) and UMP (3.1.0) to check consent status and load eligible advertisements.",
              "Advertising ID & AdServices (com.google.android.gms.permission.AD_ID, ACCESS_ADSERVICES_AD_ID, ACCESS_ADSERVICES_ATTRIBUTION, ACCESS_ADSERVICES_TOPICS): Merged by Google Mobile Ads SDK for ad delivery, attribution, and fraud prevention subject to your consent and Android privacy settings.",
              "Quick Settings Tile (android.permission.BIND_QUICK_SETTINGS_TILE): Supports launching the scanner directly from Android Quick Settings.",
              "Image Selection & Document Export: Uses Android's system Photo Picker and Storage Access Framework without requesting broad storage read/write permissions."
            ]
          },
          {
            id: "childrens-privacy",
            title: "12. Children's Privacy",
            paragraphs: [
              "SQRIX is a general-purpose utility application and is not specifically directed at children under 13 (or the applicable age of digital consent in your jurisdiction). XIV4M does not knowingly collect personal information from children or run user accounts. Where required by regional consent rules, ad requests are gated by UMP consent verification."
            ]
          },
          {
            id: "data-security",
            title: "13. Data Security",
            paragraphs: [
              "SQRIX protects your locally handled data through multiple layers: hardware-backed Android Keystore AES-256-GCM encryption for stored payloads and notes, strict manual confirmation before opening scanned URLs or launching Wi-Fi/contact/communication intents, local structural URL inspection, disabled Android cloud backups (allowBackup=\"false\"), private non-exported FileProvider sharing, redacted release logging via SecureLogger, and strict isolation of decoded payloads from advertising requests."
            ]
          },
          {
            id: "your-privacy-rights",
            title: "14. Your Privacy Rights",
            paragraphs: [
              "Because scanned contents, notes, and history stay encrypted locally under your control, you can inspect, edit, disable saving (via Private Scan Mode), export, or delete all local app data anytime directly inside SQRIX. For regional advertising privacy rights, you can review or withdraw consent using Settings -> Ad Privacy Choices (where applicable) or Android's Advertising ID controls, and consult Google's privacy resources linked above."
            ]
          },
          {
            id: "changes-to-this-policy",
            title: "15. Changes to This Privacy Policy",
            paragraphs: [
              "If future releases of SQRIX introduce new features, permissions, or SDK changes, this Privacy Policy will be updated before or alongside those changes, with the effective date updated at the top of this page."
            ]
          },
          {
            id: "contact-information",
            title: "16. Contact Information",
            paragraphs: [
              "SQRIX is developed and maintained by XIV4M (Shivam Kumar). For questions regarding this Privacy Policy or the SQRIX application, please use the official XIV4M channels listed below."
            ]
          }
        ]
      }
    }
  ]
};
