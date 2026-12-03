// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE TO MAKE THE PORTFOLIO YOURS
//  Every section of the site reads from here.
//  Names, dates and projects below are EXAMPLES — replace them.
//  Images go in /public (e.g. /public/projects/robot.jpg → '/projects/robot.jpg').
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Leomar Buladaco',
  initials: 'LB',
  role: 'Hardware & Software Developer',
  // The sidebar types these one after another (typing, erasing, looping).
  roles: ['Hardware Developer', 'Software Developer'],
  title: 'Computer Engineering Student',
  headline:
    "Computer Engineering Student passionate about solving real-world problems through hardware and software.",
  location: 'Davao City, Philippines',
  status: 'Open to opportunities', // set to '' to hide the status chip
  email: 'leomarbuladacotrans1@gmail.com',
  resume: '/resume.pdf', // used only if `resumes` below is empty
  // The Résumé button opens a picker: visitors choose a version, preview it and download it.
  // Drop the PDFs into /public with these names (or change the paths). A missing file shows
  // "not uploaded yet" instead of an error. icon: 'code' | 'cpu' | 'circuit'.
  resumes: [
    {
      id: 'software',
      label: 'Software',
      focus: 'Web apps, APIs and databases',
      icon: 'code',
      file: '/BULADACO_RESUME_SOFTWARE.pdf',
    },
    {
      id: 'embedded',
      label: 'Embedded',
      focus: 'Firmware, microcontrollers, RTOS and IoT',
      icon: 'cpu',
      file: '/BULADACO_RESUME_EMBEDDEDSYSTEMENGINEER.pdf',
    },
    {
      id: 'electronics',
      label: 'Electronics',
      focus: 'Circuit design, PCB layout and bench work',
      icon: 'circuit',
      file: '/BULADACO_RESUME_HARDWARE.pdf',
    },
  ],
  avatar: '/avatar.jpg', // small round photo in the sidebar — '' shows your initials
  // Hero portrait (the <morning-shades> scene: sunglasses on in light mode, off in dark).
  // Use a square photo with a TRANSPARENT background, face centred, eyes ~40% from the top
  // so the sunglasses land on them. Set to '' to hide.
  portrait: '/portrait.webp',
  // The hero portrait hangs on a lanyard as an ID badge. Edit the text here; set idCard to null
  // to go back to a plain framed portrait.
  idCard: {
    org: 'ICpEP',
    orgFull: 'Institute of Computer Engineers of the Philippines',
    type: 'Student Member',
    school: 'HCDC',
    batch: '2023 — 2027',
    lanyard: 'ICpEP', // printed along the strap
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/Leo-Code19' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leomar-buladaco' },
  ],
}

export const about = {
  paragraphs: [
    "I'm a computer engineering student who likes working where software meets hardware. My interest in engineering started with a simple curiosity about how physical devices and code communicate to perform real-world tasks. Today, I enjoy tackling practical, hands-on problems—whether that means wiring up microcontrollers, debugging circuits, or developing responsive web applications that make complex systems easy to use.",
    'Right now, I am in my 4th year of Computer Engineering, where I am currently building a web-based Outcomes-Based Education (OBE) system as my design project for Holy Cross of Davao College (HCDC). Working on this platform has sharpened my skills in turning institutional needs into reliable, structured software. ',
  ],
  focus: [
    {
      icon: 'code',
      title: 'Software',
      text: 'Web apps, tools and services — from the UI to the database.',
    },
    {
      icon: 'cpu',
      title: 'Embedded & firmware',
      text: 'Microcontroller code, real-time logic and device communication.',
    },
    {
      icon: 'circuit',
      title: 'Hardware & electronics',
      text: 'Schematics, PCB layout, prototyping and bench testing.',
    },
  ],
}

// Tech stack — grouped rows. Add, remove or rename groups freely.
export const stack = [
  { group: 'Languages', items: ['C#','C++', 'Python', 'JavaScript', 'TypeScript'] },
  { group: 'Software & web', items: ['React', 'Django', 'Angular', 'PostgreSQL', 'Git', 'Linux', 'Docker'] },
  { group: 'Embedded', items: ['Arduino', 'ESP32 / ESP-IDF', 'STM32', 'FreeRTOS', 'I²C · SPI · UART', 'MQTT'] },
  { group: 'Hardware & EDA', items: ['KiCad', 'Eagle', 'AutoCad', 'Proteus', 'Fusion360', 'PacketTracer'] },
  { group: 'Lab & tools', items: ['Oscilloscope', 'Logic analyzer', 'Multimeter', 'Soldering (SMD / THT)',] },
]

// The stack is shown as little IC chips. Each chip prints a short symbol — set your own here
// (anything not listed gets one automatically, e.g. "Python" → "Py").
// To show a logo instead, put an image in /public/logos/ and map it in stackLogos,
// e.g. 'React': '/logos/react.svg'. Logos are shown in one colour to match the site.
export const stackSymbols = {
  'C#': 'C#',
  'C++': 'C++',
  JavaScript: 'JS',
  TypeScript: 'TS',
  Angular: 'Ng',
  PostgreSQL: 'Pg',
  Linux: 'Lx',
  Docker: 'Dk',
  'ESP32 / ESP-IDF': 'E32',
  STM32: 'ST',
  FreeRTOS: 'RT',
  'I²C · SPI · UART': 'I²C',
  MQTT: 'MQ',
  AutoCad: 'AC',
  Fusion360: 'F3',
  PacketTracer: 'PT',
  Oscilloscope: 'Osc',
  'Logic analyzer': 'LA',
  Multimeter: 'Ω',
  'Soldering (SMD / THT)': 'Sn',
}
export const stackLogos = {}

// ── SOFTWARE PROJECTS ────────────────────────────────────────
// featured: true gives the tag an inverted "featured" chip.
export const softwareProjects = [
  {
    id: 'Software Design Project',
    title: 'Log and Inventory Management System for Water Refilling Station',
    year: '2025',
    category: 'Web app',
    featured: true,
    summary: 'Full-stack water refilling station log, inventory management, and IoT tank monitoring system.',
    description:
      'Water refilling stations often rely on manual logging, making it difficult to track inventory levels, monitor tank water levels, and analyze sales in real time. As the full-stack developer, I built an end-to-end management platform with a React frontend and Django backend, incorporating JWT-secured REST APIs and MQTT-connected IoT tank sensors for automated telemetry and real-time analytics.',
    highlights: [
      'Developed a full-stack water refilling station management system using React and Django.',
      'Implemented order processing, inventory tracking with low-stock alerts, and secure REST APIs with JWT authentication.',
      'Integrated MQTT-based IoT tank sensors and built real-time analytics dashboards for sales and refill monitoring.',
    ],
    tags: ['React', 'Django', 'MQTT', 'SQLite', 'REST API', 'JWT'],
    image: '/CLEAAR.png',
    links: [
      { label: 'Code', href: 'https://github.com/your-username/iot-dashboard' },
      { label: 'Live', href: 'https://example.com' },
    ],
  },
  {
    id: '2D Game Engine',
    title: 'SPACE IMPACT REMAKE (PYGAME) MOBILE',
    year: '2024',
    category: 'Game Development',
    summary: 'Mobile-adapted remake of the classic Space Impact arcade shooter built with Python and Pygame.',
    description:
      'To recreate the nostalgic experience of the classic Space Impact mobile game while practicing modular game architecture, I built an arcade shooter from scratch using Python and Pygame. As the sole developer, I designed the core gameplay loop—including player controls, enemy waves, collision detection, health tracking, and audio—using object-oriented programming to keep entities decoupled and ensure smooth performance.',
    highlights: [
      'Remade Space Impact using Python and Pygame with shooting, enemies, collision, and scoring mechanics.',
      'Developed player movement, health system, level progression, and sound integration using existing assets.',
      'Applied object-oriented programming to structure game components and optimize performance.',
    ],
    tags: ['Python', 'Pygame', 'Game Development'],
    image: '/PYGAME.png',
    links: [{ label: 'Code', href: 'https://github.com/your-username/attendance-cv' }],
  },
  {
    id: 'Mobile App',
    title: 'GroSEEry',
    year: '2024',
    category: 'Mobile',
    summary: 'Fresh produce e-commerce application for browsing fruits and vegetables, managing carts, and placing orders.',
    description: 'Shopping for fresh fruits and vegetables requires an intuitive way to browse items, manage carts, and submit orders smoothly. I built GroSEEry using Python and Tkinter, designing a user-friendly GUI and core ordering workflows to deliver an interactive application (noting "(MOBILE)" in the title and "desktop application" in the third bullet).',
    highlights: [
      'Developed GroSEEry, a fruits and vegetables e-commerce application using Tkinter and Python.',
      'Designed and implemented a user-friendly GUI for product browsing, cart management, and ordering features.',
      'Applied software development and problem-solving skills to create an interactive and functional application.',
    ],
    tags: ['Tkinter', 'Python', 'GUI Development'],
    image: '/GroSEEry1.png',
    links: [{ label: 'Code', href: 'https://github.com/your-username/ble-app' }],
  },
  {
    id: 'Desktop App',
    title: 'BrainByte - Quiz Game Engine',
    year: '2026',
    category: 'Game Development',
    featured: true,
    summary: 'Desktop quiz engine built with WPF and Microsoft SQL Server for managing and taking quizzes.',
    description: 'Creating and administering structured quizzes often benefits from a responsive desktop interface backed by reliable relational storage. I built a quiz engine using WPF and an MSSQL database, handling question/quiz data persistence, quiz delivery, and score/result tracking in a clean desktop application.',
    highlights: [
      'Built a desktop quiz engine using WPF (C#/.NET) and Microsoft SQL Server (MSSQL).',
      'Designed relational database tables to store quizzes, questions, answer choices, and attempt results.',
      'Implemented interactive quiz taking, answer validation, and scoring/results tracking in the WPF UI.',
    ],
    tags: ['C#', 'WPF', 'MSSQL', 'Desktop Development', '.NET'],
    image: '/BrainByte.png',
    links: [{ label: 'Code', href: 'https://github.com/your-username/serial-tool' }],
  },
]

// ── HARDWARE & ELECTRONICS PROJECTS ──────────────────────────
// `specs` shows as a small key/value table on each card.
export const hardwareProjects = [
  {
    id: 'Robotics',
    title: '5-DOF Robotic Arm',
    year: '2026',
    category: 'Robotics · Embedded',
    featured: true,
    summary: 'A 5-axis robotic arm with a ESP32 controller, inverse kinematics and smooth servo motion.',
    description:
      'Describe the mechanical design, the control electronics, the kinematics and how you tested accuracy and repeatability. Mention anything you would change.',
    highlights: [
      'Designed and 3D-printed the arm in CAD', 
      'Inverse kinematics for 5 joints', 
      'Smooth trajectory planning'
    ],
    specs: [
      { k: 'MCU', v: 'ESP32-WROOM-32' },
      { k: 'Actuators', v: '5× MG996R servo motors · 1× stepper motor' },
      { k: 'Power', v: '5v 10amps Power Supply · 11.1v 2250mah Li-po battery' },
    ],
    tags: ['Kinematics', 'Servo Control', 'PWM', 'CAD'],
    image: '',
    links: [
      { label: 'Files', href: 'https://github.com/your-username/robotics' },
      { label: 'Demo', href: 'https://youtube.com' },
    ],
  },
  {
    id: 'MazeSolver',
    title: '2D Maze Solver & Line Follower Robot',
    year: '2026',
    category: 'Robotics · Control',
    featured: true,
    summary: 'A small robot that follows lines and solves 2D mazes, steered by a tuned PID controller.',
    description:
      'Explain the chassis and sensor layout, how the PID loop turns sensor error into motor speeds, and the maze-solving strategy (e.g. left-hand rule or path shortening). Describe how you tuned Kp, Ki and Kd and what you would change.',
    highlights: ['PID control for stable path tracking', 'Real-time line detection and obstacle navigation', 'Tuned PID gains for speed, precision and reliability'],
    specs: [
      { k: 'MCU', v: 'Arduino / ESP32' },
      { k: 'Sensors', v: 'IR line array + ultrasonic' },
      { k: 'Drive', v: '2× DC motors, H-bridge driver' },
    ],
    tags: ['PID', 'Line Following', 'Maze Solving', 'Sensors'],
    image: '/Linefollower1.jpg',
    links: [{ label: 'Code', href: 'https://github.com/your-username/fpga-cpu' }],
  },
  {
    id: 'BalancingTable',
    title: 'Arduino Balancing Table Maze',
    year: '2025',
    category: 'Embedded · Control',
    featured: false,
    summary: 'A tilting maze table driven by servos. The player steers the ball with a joystick and an ultrasonic sensor tracks where it is.',
    description:
      'Explain how the servos tilt the table, how joystick and button inputs map to tilt angles, and how the ultrasonic sensor reads the ball position. Cover the circuit, the C++ firmware, the bugs you tracked down and what you would improve.',
    highlights: ['Servo-driven tilt control', 'Joystick and button user input', 'Ultrasonic ball-position sensing'],
    specs: [
      { k: 'MCU', v: 'Arduino Uno' },
      { k: 'Actuators', v: '2× servo motors (X/Y tilt)' },
      { k: 'Sensors', v: 'Ultrasonic (HC-SR04), joystick' },
    ],
    tags: ['Arduino', 'C++', 'Servo Control', 'Ultrasonic'],
    image: '/Gravityshift.jpg',
    links: [{ label: 'Video', href: 'https://youtube.com' }],
  },
  {
    id: 'StereoAmp',
    title: 'Stereo Audio Amplifier',
    year: '2025',
    category: 'Analog · Audio',
    featured: false,
    summary: 'A two-channel audio amplifier with 3-band tone control (bass, mid, treble) and volume control, driving a pair of speakers.',
    description:
      'Explain the signal path from input through the tone-control stage to the power amplifier and speakers. Describe how you picked components, how you laid out the circuit to keep noise low, how you tested sound quality and what you would improve.',
    highlights: ['3-band tone control plus volume', 'Stereo output to two speakers', 'Tested and tuned for sound quality and control response'],
    specs: [
      { k: 'Amplifier', v: '25C5200 (×2)' },
      { k: 'PreAmplifier', v: 'UA741 (×2)' },
      { k: 'Tone stage', v: 'Op-amp, bass / mid / treble' },
      { k: 'Power', v: '12V DC' },
    ],
    tags: ['Analog Circuits', 'Audio', 'Op-Amps', 'Signal Processing'],
    image: '/elecs.jpg',
    links: [{ label: 'Write-up', href: 'https://example.com' }],
  },
]

export const experience = [
  {
    role: 'Software Developer Intern',
    org: 'LemonTech Solution OPC',
    location: 'Davao City',
    start: 'July 7, 2026',
    end: 'September 10, 2026',
    points: ['Building a application in .NET environment', 'Publish a Desktop Game called "BrainByte"', 'WPF, MSSQL, WinApp, C#', ],
  },
]

export const education = [
  {
    degree: 'B.S. Computer Engineering',
    school: 'Holy Cross of Davao College (HCDC)',
    period: '2023 — 2027',
    note: 'Data Structures and Algorithms,\n Object-Oriented Programming, \n Database Management Systems,\n Software Design, Electronics and Circuit Design, \n Microcontrollers and Embedded Systems, \n Digital Logic Design, \n Computer Architecture, \n Operating Systems, \n Computer Networks,  \n Circuit Analysis and Design, \n Control Systems',
  },
]

// image: a photo/scan of the certificate in /public, e.g. '/certs/ccna.jpg' (landscape works best).
// Leave it '' to show a placeholder. Clicking an image opens it larger.
export const certifications = [
  { title: 'Certificate of Completion Intern', issuer: 'LemonTech Solutions OPC', year: '2026', href: '', image: '/Cert1.jpg' },
  { title: 'Certification Name', issuer: 'Issuer', year: '20XX', href: '', image: '' },
  { title: 'Certification Name', issuer: 'Issuer', year: '20XX', href: '', image: '' },
]
