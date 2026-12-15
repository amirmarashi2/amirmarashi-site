export type ResumeContent = {
  lang: 'fa' | 'en';
  htmlLang: string;
  name: string;
  role: string;
  location: string;
  kicker: string;
  summary: string;
  printLabel: string;
  switchLabel: string;
  switchHref: string;
  nav: { services: string; course: string; resume: string; cases: string; blog: string; contact: string };
  sections: {
    profile: string;
    expertise: string;
    projects: string;
    training: string;
    languages: string;
    contact: string;
  };
  contact: { label: string; value: string; href: string }[];
  expertise: { title: string; items: string[] }[];
  projects: {
    id: string;
    title: string;
    client: string;
    challenge: string;
    solution: string;
    result: string;
    metrics: string[];
  }[];
  projectLabels: { challenge: string; solution: string; result: string };
  training: string[];
  languages: { name: string; level: string }[];
  footerNote: string;
};

const CONTACT = {
  phone: { fa: '۰۹۳۰۷۸۶۸۸۱۸', en: '+98 930 786 8818', href: 'tel:+989307868818' },
  email: { value: 'amirmarashi2013@gmail.com', href: 'mailto:amirmarashi2013@gmail.com' },
  telegram: { value: 't.me/amirmarashi', href: 'https://t.me/amirmarashi' },
  linkedin: {
    value: 'linkedin.com/in/amirhosseinmarashi',
    href: 'https://www.linkedin.com/in/amirhosseinmarashi/',
  },
  github: { value: 'github.com/amirmarashi2', href: 'https://github.com/amirmarashi2' },
  site: { value: 'amirmarashi.ir', href: 'https://amirmarashi.ir' },
};

export const resume: Record<'fa' | 'en', ResumeContent> = {
  fa: {
    lang: 'fa',
    htmlLang: 'fa',
    name: 'سید امیرحسین مرعشی‌زاده',
    role: 'مهندس شبکه، امنیت و زیرساخت IT',
    location: 'اهواز، خوزستان — پشتیبانی حضوری در خوزستان و آنلاین سراسر کشور',
    kicker: '[ RESUME ] — 2026',
    summary:
      'به کسب‌وکارها کمک می‌کنم شبکه‌ای سریع، بدون قطعی و امن داشته باشند. تخصص من استقرار فایروال‌های سازمانی FortiGate و pfSense، کانفیگ تجهیزات سیسکو و میکروتیک، سرور و مجازی‌سازی و مراکز تلفن اینترنتی است. پروژه‌ها را با اصول استاندارد پیش می‌برم و در پایان، مستندات کامل و دسترسی‌های مدیریتی را بدون قفل‌گذاری تحویل می‌دهم.',
    printLabel: 'چاپ / ذخیره PDF',
    switchLabel: 'English',
    switchHref: '/en/resume/',
    nav: {
      services: 'خدمات',
      course: 'دوره',
      resume: 'رزومه',
      cases: 'پرونده‌ها',
      blog: 'وبلاگ',
      contact: 'تماس',
    },
    sections: {
      profile: 'خلاصه',
      expertise: 'تخصص‌ها',
      projects: 'نمونه‌پروژه‌ها',
      training: 'آموزش و دوره‌ها',
      languages: 'زبان‌ها',
      contact: 'راه ارتباطی',
    },
    contact: [
      { label: 'تلفن / واتساپ', value: CONTACT.phone.fa, href: CONTACT.phone.href },
      { label: 'ایمیل', value: CONTACT.email.value, href: CONTACT.email.href },
      { label: 'تلگرام', value: CONTACT.telegram.value, href: CONTACT.telegram.href },
      { label: 'لینکدین', value: CONTACT.linkedin.value, href: CONTACT.linkedin.href },
      { label: 'گیت‌هاب', value: CONTACT.github.value, href: CONTACT.github.href },
      { label: 'وب‌سایت', value: CONTACT.site.value, href: CONTACT.site.href },
    ],
    expertise: [
      {
        title: 'فایروال و امنیت شبکه',
        items: [
          'FortiGate (FortiOS) و pfSense',
          'سیاست‌های امنیتی و کنترل ترافیک کاربران',
          'فیلترینگ وب و کنترل دسترسی',
          'تانل SSL-VPN و IPsec',
          'IPS/IDS و فایروال میکروتیک',
        ],
      },
      {
        title: 'روتینگ و سوییچینگ',
        items: [
          'سوییچ‌های Cisco Catalyst',
          'روتربورد MikroTik RouterOS',
          'پروتکل‌های روتینگ OSPF و BGP',
          'جداسازی ترافیک با VLAN (802.1Q)',
          'Port Security، Load Balancing و QoS',
        ],
      },
      {
        title: 'سرور و مجازی‌سازی',
        items: [
          'لینوکس (Debian / Ubuntu) و ویندوز سرور',
          'Active Directory، GPO و دومین کنترلر',
          'هایپروایزر ESXi و Proxmox',
          'بکاپ خودکار و Disaster Recovery',
        ],
      },
      {
        title: 'مرکز تلفن و ویپ',
        items: [
          'مرکز تلفن Issabel',
          'تلفن‌های IP Grandstream',
          'خطوط SIP Trunk و داخلی‌ها',
          'منوی صوتی IVR، صف پاسخگویی و ضبط مکالمات',
        ],
      },
      {
        title: 'پایش و اتوماسیون',
        items: [
          'مانیتورینگ Zabbix و PRTG',
          'اسکریپت‌های بکاپ‌گیری دوره‌ای',
          'پایش لحظه‌ای پهنای باند و سلامت تجهیزات',
          'اتوماسیون با Python و Ansible',
        ],
      },
    ],
    projects: [
      {
        id: 'CASE-01',
        title: 'امن‌سازی شبکه اداری و دورکاری امن با فایروال FortiGate',
        client: 'مجموعه تجاری-صنعتی با بیش از ۱۰۰ کلاینت و پرسنل دورکار',
        challenge:
          'شرکت فایروال اختصاصی نداشت: مصرف بی‌رویه اینترنت، کندی نرم‌افزارهای مالی و خطر ورود بدافزار وجود داشت و کارشناسان هم باید از منزل به سیستم‌ها وصل می‌شدند.',
        solution:
          'فایروال سازمانی FortiGate نصب و راه‌اندازی شد، پالیسی‌های دسترسی بر اساس دپارتمان‌ها تعریف شد، فیلترینگ ترافیک مزاحم فعال شد و دسترسی دورکاران با SSL-VPN برقرار گردید.',
        result:
          'دسترسی‌های غیرمجاز کامل قطع شد، سرعت اینترنت برای کارهای اداری برگشت و دورکاری ۱۰۰٪ ایمن و پایدار فراهم شد.',
        metrics: ['دورکاری ۱۰۰٪ رمزنگاری‌شده', 'پالیسی جدا برای هر دپارتمان', 'کنترل کامل پهنای باند'],
      },
      {
        id: 'CASE-02',
        title: 'اتصال پایدار ۳ شعبه و کارخانه به دفتر مرکزی اهواز',
        client: 'شرکت پخش و بازرگانی صنعتی در استان خوزستان',
        challenge:
          'شعبه‌های شهرستان به دلیل قطعی‌های پیاپی اینترنت محلی، مدام ارتباطشان با سیستم حسابداری و انبارداری مرکزی قطع می‌شد و فاکتورزدن ساعت‌ها متوقف می‌ماند.',
        solution:
          'روی روترهای میکروتیک، تانل‌های امن Site-to-Site با WireGuard و IPsec پیاده‌سازی شد و مکانیزم سوئیچ خودکار روی اینترنت سیم‌کارتی پشتیبان (4G Failover) اضافه گردید.',
        result:
          'قطعی ارتباط سیستم انبار به صفر رسید؛ به محض قطع شدن خط اصلی، روتر در کمتر از ۲ ثانیه و بدون متوجه شدن پرسنل روی خط پشتیبان سوئیچ می‌کند.',
        metrics: ['پایداری اتصال بیش از ۹۹.۸٪', 'سوئیچ به خط رزرو کمتر از ۲ ثانیه'],
      },
      {
        id: 'CASE-03',
        title: 'راه‌اندازی مرکز تماس ویپ با ۵۰ داخلی فعال و صف پاسخگویی',
        client: 'مرکز خدمات پس از فروش و پشتیبانی مشتریان',
        challenge:
          'هزینه‌های بالای خطوط سنتی، اشغال بودن مدام خطوط در ساعات پیک و نبود امکان نظارت بر کیفیت پاسخگویی تلفنی پرسنل.',
        solution:
          'مرکز تلفن اینترنتی Issabel روی سرور مجازی مستقر شد، تلفن‌های Grandstream برای پرسنل کانفیگ شد و منوی صوتی چندسطحی، صف هوشمند و ضبط خودکار تمام مکالمات راه‌اندازی گردید.',
        result:
          'هزینه‌های تلفنی ۷۰٪ کاهش پیدا کرد، معطلی مشتریان پشت خط از بین رفت و مدیریت امکان بررسی فایل صوتی تمام مکالمات را پیدا کرد.',
        metrics: ['کاهش ۷۰٪ هزینه مکالمات', '۵۰ داخلی همزمان فعال', 'ضبط ۱۰۰٪ مکالمات'],
      },
      {
        id: 'CASE-04',
        title: 'جداسازی امنیتی شبکه اداری با سوییچ‌های سیسکو و فایروال pfSense',
        client: 'دفتر فنی مهندسی با ۶۰ کاربر',
        challenge:
          'تمام سیستم‌ها و وای‌فای مهمانان در یک شبکه باز قرار داشتند؛ دسترسی مهمانان به فایل‌های حساس مالی و حسابداری ممکن بود و ترافیک هرز سرعت شبکه را پایین آورده بود.',
        solution:
          'ساختار VLAN لایه ۲ و ۳ روی سوییچ‌های سیسکو طراحی شد، ترافیک مهمانان با پرتال ورود اختصاصی جدا شد و فایروال pfSense برای مدیریت و کنترل پهنای باند مستقر گردید.',
        result:
          'بخش مالی و فایل‌سرورها کامل ایزوله شد، سرعت تبادل فایل در شبکه داخلی دو برابر شد و امنیت اطلاعات محرمانه تأمین گردید.',
        metrics: ['ایزوله‌سازی ۱۰۰٪ بخش مالی', 'کاهش ۸۰٪ ترافیک برودکست'],
      },
    ],
    projectLabels: { challenge: 'چالش', solution: 'راهکار', result: 'نتیجه' },
    training: [
      'دوره‌های تخصصی فایروال‌های سازمانی FortiGate و pfSense',
      'سوییچینگ و روتینگ سیسکو و میکروتیک',
      'سرورهای مجازی ESXi و Proxmox',
      'مرکز تلفن اینترنتی Issabel و تلفن‌های VoIP',
    ],
    languages: [
      { name: 'فارسی', level: 'زبان مادری' },
      { name: 'انگلیسی', level: 'حرفه‌ای — مکاتبات و مستندات فنی' },
    ],
    footerNote: 'این رزومه با دکمه‌ی «چاپ / ذخیره PDF» قابل تبدیل به فایل PDF است.',
  },

  en: {
    lang: 'en',
    htmlLang: 'en',
    name: 'Seyed Amir Hossein Marashi Zadeh',
    role: 'Network, Security & IT Infrastructure Engineer',
    location: 'Ahvaz, Khuzestan, Iran — on-site in Khuzestan, remote nationwide',
    kicker: '[ RESUME ] — 2026',
    summary:
      'I help businesses run networks that are fast, always-on and secure. My focus is enterprise firewalls (FortiGate and pfSense), Cisco and MikroTik configuration, servers and virtualization, and VoIP telephony. I follow standard engineering practice and hand over full documentation and administrative access with no lock-in.',
    printLabel: 'Print / Save PDF',
    switchLabel: 'فارسی',
    switchHref: '/resume/',
    nav: {
      services: 'Services',
      course: 'Course',
      resume: 'Resume',
      cases: 'Cases',
      blog: 'Blog',
      contact: 'Contact',
    },
    sections: {
      profile: 'Profile',
      expertise: 'Expertise',
      projects: 'Selected projects',
      training: 'Training',
      languages: 'Languages',
      contact: 'Contact',
    },
    contact: [
      { label: 'Phone / WhatsApp', value: CONTACT.phone.en, href: CONTACT.phone.href },
      { label: 'Email', value: CONTACT.email.value, href: CONTACT.email.href },
      { label: 'Telegram', value: CONTACT.telegram.value, href: CONTACT.telegram.href },
      { label: 'LinkedIn', value: CONTACT.linkedin.value, href: CONTACT.linkedin.href },
      { label: 'GitHub', value: CONTACT.github.value, href: CONTACT.github.href },
      { label: 'Website', value: CONTACT.site.value, href: CONTACT.site.href },
    ],
    expertise: [
      {
        title: 'Firewall & Network Security',
        items: [
          'FortiGate (FortiOS) and pfSense',
          'Security policies and user traffic control',
          'Web filtering and access control',
          'SSL-VPN and IPsec tunnels',
          'IPS/IDS and MikroTik firewall',
        ],
      },
      {
        title: 'Routing & Switching',
        items: [
          'Cisco Catalyst switches',
          'MikroTik RouterOS routerboards',
          'OSPF and BGP routing protocols',
          'Traffic segmentation with VLAN (802.1Q)',
          'Port Security, Load Balancing and QoS',
        ],
      },
      {
        title: 'Servers & Virtualization',
        items: [
          'Linux (Debian / Ubuntu) and Windows Server',
          'Active Directory, GPO and secondary domain controllers',
          'ESXi and Proxmox hypervisors',
          'Automated backups and Disaster Recovery',
        ],
      },
      {
        title: 'VoIP Telephony',
        items: [
          'Issabel PBX',
          'Grandstream IP phones',
          'SIP trunks and extensions',
          'Multi-level IVR, call queues and call recording',
        ],
      },
      {
        title: 'Monitoring & Automation',
        items: [
          'Zabbix and PRTG monitoring',
          'Scheduled backup scripts',
          'Real-time bandwidth and device health monitoring',
          'Automation with Python and Ansible',
        ],
      },
    ],
    projects: [
      {
        id: 'CASE-01',
        title: 'Office security and secure remote work with a FortiGate firewall',
        client: 'Commercial-industrial group — 100+ clients and remote staff',
        challenge:
          'The company had no dedicated firewall: bandwidth was being abused, financial apps were slow, malware risk was real, and engineers needed remote access from home.',
        solution:
          'Deployed an enterprise FortiGate, defined access policies per department, enabled web filtering for distracting traffic and set up remote access over SSL-VPN.',
        result:
          'Unauthorized access was cut off completely, internet speed came back for business apps, and fully secure remote work was in place.',
        metrics: ['100% encrypted remote access', 'Per-department policies', 'Bandwidth under control'],
      },
      {
        id: 'CASE-02',
        title: '3 branches and a factory connected to the Ahvaz head office',
        client: 'Industrial distribution company, Khuzestan',
        challenge:
          'Frequent local internet outages kept cutting branches off from the central accounting and warehouse systems, and invoicing stopped for hours.',
        solution:
          'Built secure site-to-site tunnels on MikroTik routers with WireGuard and IPsec, and added automatic failover to a backup cellular (4G) line.',
        result:
          'Warehouse connectivity outages dropped to zero. When the main line goes down, the router fails over to the backup line in under 2 seconds, without users noticing.',
        metrics: ['99.8%+ link uptime', '<2s failover to backup line'],
      },
      {
        id: 'CASE-03',
        title: 'VoIP contact center with 50 active extensions and a call queue',
        client: 'After-sales service and customer support center',
        challenge:
          'High cost of traditional phone lines, lines constantly busy at peak hours, and no way to monitor call quality.',
        solution:
          'Deployed an Issabel PBX on a virtual server, configured Grandstream IP phones, and set up a multi-level IVR, smart queue and automatic recording of every call.',
        result:
          'Telephony costs dropped by 70%, customers stopped waiting on hold, and management could review the recording of any call.',
        metrics: ['70% lower call costs', '50 concurrent extensions', '100% of calls recorded'],
      },
      {
        id: 'CASE-04',
        title: 'Secure segmentation with Cisco switches and a pfSense firewall',
        client: 'Engineering office — 60 users',
        challenge:
          'Every system and the guest Wi-Fi sat on one flat network. Guests could reach sensitive finance files, and broadcast traffic was slowing the network down.',
        solution:
          'Designed a Layer 2/3 VLAN structure on Cisco switches, separated guest traffic behind its own login portal, and deployed pfSense for control and bandwidth management.',
        result:
          'Finance and file servers are fully isolated, internal file transfers are twice as fast, and confidential data is secured.',
        metrics: ['100% isolated finance segment', '80% less broadcast traffic'],
      },
    ],
    projectLabels: { challenge: 'Challenge', solution: 'Solution', result: 'Result' },
    training: [
      'Enterprise firewall training — FortiGate and pfSense',
      'Cisco and MikroTik switching and routing',
      'Virtualization — ESXi and Proxmox',
      'Issabel VoIP PBX and IP telephony',
    ],
    languages: [
      { name: 'Persian', level: 'Native' },
      { name: 'English', level: 'Professional — correspondence and technical documentation' },
    ],
    footerNote: 'Use the “Print / Save PDF” button to export this resume as a PDF.',
  },
};
