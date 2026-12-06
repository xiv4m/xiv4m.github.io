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
          { label: "Network Access", value: "Disabled (No INTERNET permission)" },
          { label: "Ads & Analytics", value: "None" },
          { label: "Local Encryption", value: "Android Keystore AES-256-GCM" }
        ],
        sections: [
          {
            id: "introduction",
            title: "1. Introduction",
            paragraphs: [
              "This Privacy Policy explains how SQRIX (package name: com.xiv4m.sqrix), developed by XIV4M (Shivam Kumar), handles information when you use the SQRIX Android application.",
              "SQRIX is engineered as an offline-first utility for scanning, creating, and managing QR codes and barcodes. Its Android manifest explicitly removes network access permissions and contains no advertising, analytics, or crash-telemetry SDKs."
            ]
          },
          {
            id: "information-we-collect",
            title: "2. Information We Collect",
            paragraphs: [
              "SQRIX does not require user accounts, sign-in credentials, names, email addresses, or personal profiles, and it does not collect or transmit personal data to XIV4M servers.",
              "All data handled by the application stays on your device unless you explicitly choose to share, export, or open content in another app:"
            ],
            bullets: [
              "Scanned QR and barcode payloads, format types, content categories, scan timestamps, duplicate scan counts, and any optional custom labels, favorites, or notes you add—stored locally only when Scan History is enabled and Private Scan Mode is off.",
              "Application preferences (such as theme mode, sound/vibration toggles, default camera selection, motion settings, and history preferences), stored locally in Android DataStore.",
              "User-selected image URIs when you manually pick an image from your gallery for decoding or as a custom center logo in QR creation—processed strictly in memory on your device.",
              "Clipboard text only when you explicitly invoke the clipboard-reading action inside the app."
            ]
          },
          {
            id: "qr-scanning-and-camera",
            title: "3. QR Code Scanning and Camera Permission",
            paragraphs: [
              "Live scanning uses Android CameraX together with the bundled offline Google ML Kit Barcode Scanning library (with ZXing fallback for gallery images). Camera frames are analyzed strictly in volatile memory on your device to detect QR codes and supported barcodes.",
              "SQRIX does not capture, store, or transmit raw camera photos or video streams. Camera access (android.permission.CAMERA) is optional and requested at runtime only when you choose to scan with the camera; gallery image scanning and QR creation remain usable if camera permission is denied."
            ]
          },
          {
            id: "qr-code-creation",
            title: "4. QR Code Creation",
            paragraphs: [
              "When you create QR codes or barcodes in SQRIX (including Text, URL, Wi-Fi, Contact, Phone, Email, Social Media, or advanced barcode formats), all encoding and visual rendering run locally on your device using ZXing.",
              "If you choose to save a generated code to your gallery, SQRIX writes the PNG image to your device's Pictures/SQRIX directory via Android MediaStore. If you export SVG, PDF, or ZIP files, SQRIX writes to the destination you select via Android's document picker or temporarily prepares the file in the app's private cache (cache/exports/) strictly for manual sharing through Android's Share Sheet."
            ]
          },
          {
            id: "qr-scanning-history",
            title: "5. QR Scanning History",
            paragraphs: [
              "When \"Save scan history\" is enabled in Settings (and \"Private scan mode\" is disabled), SQRIX saves decoded scan records locally in an on-device Room database so you can search, filter, favorite, label, annotate, or revisit past scans.",
              "To protect sensitive scan contents (such as Wi-Fi passphrases, URLs, or personal notes), decoded payloads and user notes are encrypted before persistence using Android Keystore AES-256-GCM (AES/GCM/NoPadding). A SHA-256 hash of the format and payload is stored locally alongside metadata (code format, content category, scan count, and timestamps) to detect duplicate scans without storing plaintext payloads in the index.",
              "If you turn on Private Scan Mode or disable Save Scan History in Settings, new scans are not written to the local history database."
            ]
          },
          {
            id: "qr-code-templates",
            title: "6. QR Code Templates",
            paragraphs: [
              "SQRIX includes built-in input templates (Text, URL, Wi-Fi, Contact, Phone, Email, and Social Media presets) and visual style templates (such as Classic Minimal, Obsidian, Midnight, Modern Grid, Glass, and Social Identity). All template configurations are bundled inside the application and applied locally on-device without fetching remote templates or logging which templates you use."
            ]
          },
          {
            id: "local-storage-and-processing",
            title: "7. Local Data Storage and Processing",
            paragraphs: [
              "All barcode decoding, local URL safety inspection (checking for non-HTTPS schemes, raw IP hosts, Punycode/IDN homographs, '@' userinfo deception, and known shorteners), code generation, history encryption, and preference storage occur locally inside SQRIX's private Android app sandbox.",
              "Android Auto Backup and cloud extraction are explicitly disabled in the app manifest (android:allowBackup=\"false\", android:fullBackupContent=\"false\", and data_extraction_rules.xml) so local databases and preferences are excluded from cloud backup extraction.",
              "When copying sensitive values such as revealed Wi-Fi passphrases to the clipboard, SQRIX marks the clipboard item with Android's sensitive-content flag (android.content.extra.IS_SENSITIVE) on Android 13 and newer."
            ]
          },
          {
            id: "internet-and-third-party-services",
            title: "8. Internet Access and Third-Party Services",
            paragraphs: [
              "SQRIX's AndroidManifest.xml explicitly removes android.permission.INTERNET and android.permission.ACCESS_NETWORK_STATE at build time. The application cannot open network sockets, send telemetry, or connect to remote APIs on its own.",
              "The app integrates no advertising networks, ad mediation SDKs, Firebase/Google Analytics, crash reporting services, or remote update checkers. Note that SQRIX uses bundled offline libraries (AndroidX CameraX, Google ML Kit Barcode Scanning offline model, ZXing Core, AndroidX Room, and DataStore), all executing locally on your device.",
              "External interactions happen only when you explicitly tap an action button—for example, opening a scanned URL in your web browser, running an online barcode lookup (which opens DuckDuckGo in your browser), dialing a phone number, composing an email or SMS, saving a contact or calendar event, launching Wi-Fi settings, or opening an official XIV4M link from the About screen. Once handed off to an external app or website, that third-party service's own privacy policy applies."
            ]
          },
          {
            id: "data-sharing-and-disclosure",
            title: "9. Data Sharing and Disclosure",
            paragraphs: [
              "XIV4M does not sell, rent, trade, or share your data with third parties, because SQRIX does not collect or transmit user data to XIV4M.",
              "Data leaves the app sandbox only when you explicitly initiate an export or share action—such as sharing text or a generated PNG/SVG/PDF/ZIP file via Android's system Share Sheet (served strictly from cache/exports/ through a private, non-exported FileProvider) or launching an external app intent from a scan result."
            ]
          },
          {
            id: "data-retention-and-deletion",
            title: "10. Data Retention and Deletion",
            paragraphs: [
              "Local scan history and preferences remain on your device only for as long as you choose to keep them. You have full control over deletion at any time:"
            ],
            bullets: [
              "Delete individual items directly from the Scan History screen.",
              "Clear all saved history records, or use Settings → Delete All Local Data, which permanently erases the Room history database, encrypted notes, custom labels, temporary export cache (cache/exports/), active in-memory results, and resets all DataStore preferences.",
              "Uninstalling SQRIX removes the app's private sandbox database, preferences, and cache from your device. Files you explicitly exported to Pictures/SQRIX or other user-chosen folders remain in your device storage until you delete them manually."
            ]
          },
          {
            id: "app-permissions",
            title: "11. App Permissions",
            paragraphs: [
              "SQRIX requests only the minimum Android permissions required for its core utility features:"
            ],
            bullets: [
              "Camera (android.permission.CAMERA — runtime, optional): Used solely to preview and scan QR codes and barcodes in real time. Gallery image scanning and QR creation work even if denied.",
              "Vibrate (android.permission.VIBRATE — normal install-time): Used solely for optional double-pulse haptic scan confirmation, which can be toggled off in Settings.",
              "Quick Settings Tile (android.permission.BIND_QUICK_SETTINGS_TILE): Allows Android System UI to display the optional SQRIX Quick Settings scanner shortcut.",
              "Image Selection & Document Export: Uses Android's system Photo Picker (PickVisualMedia / GetContent fallback) and Storage Access Framework (CreateDocument) so SQRIX only accesses the specific image or destination file you select—without requesting broad storage read/write permissions."
            ]
          },
          {
            id: "childrens-privacy",
            title: "12. Children's Privacy",
            paragraphs: [
              "SQRIX is a general-purpose utility application and is not specifically directed at children under 13 (or the applicable age of digital consent in your region). Because SQRIX operates offline without accounts, analytics, or server-side collection, XIV4M does not knowingly collect personal information from children."
            ]
          },
          {
            id: "data-security",
            title: "13. Data Security",
            paragraphs: [
              "SQRIX implements multiple layers of defense-in-depth on your device: zero internet permissions at the manifest level, hardware-backed Android Keystore AES-256-GCM encryption for stored payloads and notes, strict manual confirmation before executing any scanned URL, Wi-Fi, contact, or communication action, local structural URL risk checks, disabled Android cloud backups, private non-exported FileProvider sharing, and redacted diagnostic logging (SecureLogger suppresses debug/warning logs in release builds and never logs decoded payloads, passwords, or notes)."
            ]
          },
          {
            id: "your-privacy-rights",
            title: "14. Your Privacy Rights",
            paragraphs: [
              "Because your scan history, preferences, and generated codes reside locally under your control rather than on XIV4M servers, you can inspect, modify, disable persistence (via Private Scan Mode or turning off Save Scan History), export, or permanently delete your local data directly within the app at any time. If you have questions about how SQRIX processes information locally or need assistance, you can reach out through the official XIV4M channels listed below."
            ]
          },
          {
            id: "changes-to-this-policy",
            title: "15. Changes to This Privacy Policy",
            paragraphs: [
              "If future versions of SQRIX introduce new features, permissions, or network-connected services, this Privacy Policy will be updated to reflect those changes accurately before or alongside the release, and the effective date at the top of this page will be revised accordingly."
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
