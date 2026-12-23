export const EMAIL = 'gowrishankars27@outlook.com'
export const RESUME = `${import.meta.env.BASE_URL}Gowrishankar.pdf`
export const img = (name) => `${import.meta.env.BASE_URL}images/${name}.jpg`
export const PORTRAIT = img('portrait')

export const LINKS = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'LinkedIn', value: 'gowrishankar-s', href: 'https://www.linkedin.com/in/gowrishankar-s-59a782253/', ext: true },
  { label: 'GitHub', value: 'gowrishankar2705', href: 'https://github.com/gowrishankar2705', ext: true },
  { label: 'Résumé', value: 'Download PDF', href: RESUME, download: true },
]

export const FOCUS = [
  { title: 'Machine Learning', desc: 'Pipelines for production, from cleaning data to watching models after release.',
    pts: ['End-to-end product work, from collecting data to deploying in the cloud.', 'Models that hold up in low-latency, real-time settings.', 'MLOps with Docker, CI/CD and model versioning.'] },
  { title: 'Computer Vision', desc: 'Detection, defect spotting and real-time video with YOLOv8 and OpenCV.',
    pts: ['A conveyor inspection rig that checks parts against their drawings.', 'A component detector for dense PCB images, built on Transformers and PyTorch.', 'Real-time navigation help for visually impaired people on a Raspberry Pi 4.'] },
  { title: 'NLP & Multimodal', desc: 'Speech in, speech out, with vision and language models in between.',
    pts: ['An assistant that combines speech recognition, vision and language.', 'Separate stages for transcription, response and voice, so each can be swapped.', 'Built with AssemblyAI, ElevenLabs, PyTorch and YOLOv8.'] },
  { title: 'Edge Computing', desc: 'Models squeezed onto Raspberry Pi and IoT boards without losing real-time speed.',
    pts: ['YOLO quantized to run in real time on a Raspberry Pi 4.', 'Audio and haptic cues for safe indoor navigation.', 'Distributed setups designed around low latency.'] },
  { title: 'Frontend', desc: 'Interfaces people use every day: shops, dashboards and tools around models.',
    pts: ['SwiftSports, an e-commerce prototype with product pages, cart and checkout.', 'A Flask front end for the component detector with batch upload and live camera.', 'A Streamlit dashboard for live energy monitoring.'] },
  { title: 'Software', desc: 'Backends and APIs in Python and Node.js, shipped with Git, Docker and CI/CD.',
    pts: ['Backends and APIs in Python and Node.js.', 'Integrations with AssemblyAI, ElevenLabs and the Google Sheets API.', 'Git, Docker and CI/CD behind every project.'] },
]

export const SKILLS = [
  { name: 'AI & Deep Learning', items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'YOLOv8', 'OpenCV', 'PyTorch', 'TensorFlow', 'Transformers', 'Hugging Face', 'Quantization', 'Knowledge Graphs', 'ONNX & TensorRT', 'scikit-learn', 'NumPy & Pandas', 'MLflow'] },
  { name: 'LLMs & GenAI', items: ['LLM APIs', 'RAG', 'Agents', 'LangChain & LangGraph', 'Vector databases', 'Prompt design', 'LoRA / QLoRA', 'Vision-language models', 'Diffusion models', 'LLM evaluation', 'MCP'] },
  { name: 'Engineering', items: ['Python', 'SQL', 'Node.js', 'Flask', 'FastAPI', 'Docker', 'Git & GitHub', 'Streamlit', 'Linux', 'API integration', 'CI/CD', 'MLOps'] },
  { name: 'Hardware & Data', items: ['Raspberry Pi', 'IoT', 'Sensors', 'Power BI', 'Data visualization', 'Google Sheets API', 'Edge deployment', 'Audio & haptics'] },
]

export const FILTERS = [
  ['all', 'All'],
  ['cv', 'Computer vision'],
  ['ind', 'Industrial'],
  ['edge', 'Edge AI'],
  ['nlp', 'NLP & multimodal'],
  ['web', 'Web & IoT'],
  ['res', 'Research'],
]
export const CAT_LABEL = Object.fromEntries(FILTERS)

const P = (slug, cat, title, area, status, credit, desc, tags, featured = false) =>
  ({ slug, cat, title, area, status, credit, desc, tags, featured, image: img(slug) })

export const PROJECTS = [
  P('inspection', 'cv', 'Visual Inspection System for Manufacturing', 'Computer vision', 'Complete', 'Homa Appliances',
    'A plug-and-play conveyor device that compares each part with its 2D drawing. Vision measures the dimensions, checks them against the blueprint and rejects defective parts, cutting manual inspection errors.',
    ['YOLOv8', 'OpenCV', 'Python', 'Hardware', 'Real-time CV'], true),
  P('navigation', 'edge', 'Object Navigation for the Visually Impaired', 'Edge AI + computer vision', 'Complete', 'Jainath Ponnala',
    'YOLO quantized to run in real time on a Raspberry Pi 4, with audio and haptic feedback that guides people safely indoors.',
    ['YOLO', 'Raspberry Pi', 'Python', 'Edge AI', 'Haptics'], true),
  P('assistant', 'nlp', 'Multimodal AI Assistant', 'Multimodal AI', 'Deployed', 'Jukka Aalho',
    'One assistant that listens, sees and replies. Speech recognition, computer vision and NLP sit in separate stages for transcription, response and voice.',
    ['NLP', 'AssemblyAI', 'ElevenLabs', 'PyTorch', 'YOLOv8']),
  P('components', 'cv', 'Electronic Component Detector', 'AI web app', 'Live', 'Alexandre Debiève',
    'Transformers and PyTorch classify parts in dense PCB images. A Flask app adds batch uploads, a live camera and confidence filtering for repair work.',
    ['Deep Learning', 'Flask', 'Transformers', 'OpenCV', 'PyTorch'], true),
  P('energy', 'web', 'Real-Time Energy Monitoring Dashboard', 'Dashboard', 'Complete', 'Matthew Henry',
    'A Streamlit dashboard reading live energy data from Google Sheets, with automatic polling, alert thresholds and exportable summaries.',
    ['Python', 'Streamlit', 'Google Sheets API', 'Data viz']),
  P('crop-drone', 'res', 'Crop Disease Detection Drone', 'Research', 'Complete', 'Fridi Antrack',
    'Fine-tuned a drone-based disease detection model with agricultural researchers. It found pathogens 80% more accurately than manual inspection.',
    ['Computer Vision', 'Drone', 'Python', 'Agriculture'], true),
  P('ar-nav', 'web', 'Indoor Navigation with AR', 'Mobile AR', 'Deployed', 'Allen Y',
    'An Android AR app that guides students around a college campus. Lateness from getting lost dropped by 75%.',
    ['Android', 'AR', 'Mobile UX']),
  P('swiftsports', 'web', 'SwiftSports E-Commerce', 'E-commerce', 'Prototype', 'Ryan Waring',
    'A sportswear store prototype with product pages, cart management and checkout.',
    ['HTML/CSS', 'JavaScript', 'Node.js']),
  P('parking', 'web', 'Smart Parking System', 'IoT + mobile', 'Prototype', 'Benjamin Cheng',
    'IoT sensors in each bay feed a mobile app that shows free slots in real time.',
    ['IoT', 'Mobile', 'Real-time']),
  P('inventory', 'nlp', 'NLP Inventory Automation', 'NLP + web', 'Project', 'Lance Chang',
    'Reads inventory requests written in plain language, updates stock records and triggers reorders. Staff manage it from a web dashboard.',
    ['NLP', 'Automation', 'Python', 'Web']),
  P('cargo-port', 'ind', 'Autonomous Cargo Drone for Ports', 'Logistics', 'Project', 'Albert Stoynov',
    'A drone that moves cargo around a port, built to navigate safely between container stacks and loading points.',
    ['Autonomous drone', 'Navigation', 'Logistics']),
  P('anomaly', 'cv', 'Self-Learning Anomaly Detection', 'Industrial inspection', 'Project', 'Simon Kadula',
    'Vision models that flag unusual patterns on a production line and keep learning from new examples.',
    ['Anomaly detection', 'Continual learning', 'Computer Vision']),
  P('drowsiness', 'cv', 'Night-Vision Drowsiness Detection', 'Driver safety', 'Project', 'Samuele Errico Piccarini',
    'Watches for signs of drowsiness at night and alerts the driver. Designed for Indian roads and driving conditions.',
    ['Night vision', 'Driver safety', 'Computer Vision']),
  P('fencing', 'ind', 'Virtual Fencing for Machinery', 'Industrial safety', 'Project', 'PJ Wallace',
    'Detects people near machinery in real time and blocks the machine from starting while someone is in the danger zone.',
    ['Person detection', 'Safety', 'Real-time CV']),
  P('maintenance', 'ind', 'Predictive Maintenance from Visual Cues', 'Industrial safety', 'Project', 'Tim Mossholder',
    'Reads visual signs of wear on machines so maintenance can be planned before something breaks.',
    ['Predictive maintenance', 'Computer Vision', 'Industrial AI']),
].map((p, i) => ({ ...p, num: String(i + 1).padStart(2, '0') }))

export const ROLES = [
  {
    title: 'Engineer', co: 'Forge Innovation and Ventures', when: 'Jul 2026 – Present', where: 'Coimbatore, TN',
    pts: [
      'Design and deploy AI/ML models for low-latency, real-time data.',
      'Lead AI products end to end, from data collection to cloud deployment.',
      'Run MLOps: Docker, CI/CD and model version control.',
      'Mentor and advise student startups and early-stage founders.',
      'Use edge computing to build fast, distributed systems.',
      'Build knowledge bases and knowledge graphs for retrieval.',
      'Test and bring in new AI, edge and product engineering tools.',
    ],
  },
  {
    title: 'Forge Fellow', co: 'Forge Innovation and Ventures', when: 'Jul 2025 – Jun 2026', where: 'Coimbatore, TN',
    pts: [
      'Designed and deployed AI/ML models for low-latency, real-time data.',
      'Led AI product development from data collection to cloud deployment.',
      'Set up Docker and CI/CD for model versioning.',
      'Turned startup ideas into working products through design, testing and iteration.',
      'Built low-latency edge systems for distributed applications.',
      'Built knowledge bases and knowledge graphs for structured search.',
      'Wrote technical courses and learning material for learners and teams.',
    ],
  },
]

/* ---------- Certificates (from the "My Certificate" Drive folder) ---------- */
export const CERT_GROUPS = [
  ['all', 'All'],
  ['ai', 'Data & AI'],
  ['xr', 'AR / XR'],
  ['unity', 'Unity & C#'],
  ['android', 'Android'],
  ['workshop', 'Workshops'],
]
const cv = (code) => `https://coursera.org/verify/${code}`
const C = (id, group, title, issuer, via, date, sort, extra = {}) => ({
  id, group, title, issuer, via, date, sort,
  thumb: `${import.meta.env.BASE_URL}certs/thumb/${id}.jpg`,
  full: `${import.meta.env.BASE_URL}certs/full/${id}.jpg`,
  ...extra,
})

export const CERTS = [
  // Specializations
  C('ar-xr-for-everybody', 'xr', 'Extended Reality for Everybody', 'University of Michigan', 'Coursera', 'Mar 2025', '2025-03-09',
    { spec: 3, note: 'Specialization covering XR technology, interaction design and building apps with WebXR, Unity and Unreal.' }),
  C('cs-specialization', 'unity', 'C# Programming for Unity Game Development', 'University of Colorado System', 'Coursera', 'Feb 2025', '2025-02-28',
    { spec: 4, note: 'Specialization in C# and object-oriented programming for Unity games, from first scripts to full game systems.' }),
  C('an-specialization', 'android', 'Android App Development', 'Vanderbilt University', 'Coursera', 'Oct 2024', '2024-10-29',
    { spec: 5, note: 'Specialization in Java for Android, app components, maintainable app engineering and a capstone app.' }),

  // AR / XR
  C('ar-webxr-unity-unreal', 'xr', 'Developing AR/VR/MR/XR Apps with WebXR, Unity & Unreal', 'University of Michigan', 'Coursera', 'Mar 2025', '2025-03-09', { verify: cv('COTV7WBIC58A') }),
  C('ar-ux-interaction', 'xr', 'User Experience & Interaction Design for AR/VR/MR/XR', 'University of Michigan', 'Coursera', 'Feb 2025', '2025-02-28', { verify: cv('9IXOAQGQG14A') }),
  C('ar-indoor-navigation', 'xr', 'Indoor Navigation System Using Augmented Reality', 'Kumaraguru College of Technology', 'Coursera', 'Oct 2024', '2024-10-29', { verify: cv('AVU38QM8CM0U') }),
  C('ar-intro-xr', 'xr', 'Intro to AR/VR/MR/XR: Technologies, Applications & Issues', 'University of Michigan', 'Coursera', 'Oct 2024', '2024-10-19', { verify: cv('43ZXC7LQF00K') }),

  // Unity & C#
  C('cs-intermediate-oop-unity', 'unity', 'Intermediate Object-Oriented Programming for Unity Games', 'University of Colorado System', 'Coursera', 'Feb 2025', '2025-02-28', { verify: cv('TETXXNY4YYG6') }),
  C('cs-class-development', 'unity', 'C# Class Development', 'University of Colorado System', 'Coursera', 'Feb 2025', '2025-02-27', { verify: cv('7LUR7I3GUKWS') }),
  C('cs-more-csharp-unity', 'unity', 'More C# Programming and Unity', 'University of Colorado System', 'Coursera', 'Jan 2025', '2025-01-23', { verify: cv('OU0GNMJ2PZCN') }),
  C('cs-intro-csharp-unity', 'unity', 'Introduction to C# Programming and Unity', 'University of Colorado System', 'Coursera', 'Jan 2025', '2025-01-23', { verify: cv('GHL2NOLSCSTM') }),

  // Android
  C('an-mooc', 'android', 'Capstone MOOC for Android App Development', 'Vanderbilt University', 'Coursera', 'Oct 2024', '2024-10-29', { verify: cv('XV7LV67B2GQ8') }),
  C('an-maintainable-apps', 'android', 'Engineering Maintainable Android Apps', 'Vanderbilt University', 'Coursera', 'Oct 2024', '2024-10-15', { verify: cv('2684Y946FJ5O') }),
  C('an-components-services', 'android', 'Android App Components: Services, Local IPC and Content Providers', 'Vanderbilt University', 'Coursera', 'Oct 2024', '2024-10-01', { verify: cv('E9376ZF7G8FO') }),
  C('an-app-components', 'android', 'Android App Components: Intents, Activities and Broadcast Receivers', 'Vanderbilt University', 'Coursera', 'Sep 2024', '2024-09-21', { verify: cv('DUFE4L1H98K1') }),
  C('an-java-for-android', 'android', 'Java for Android', 'Vanderbilt University', 'Coursera', 'Sep 2024', '2024-09-04', { verify: cv('BTY8FHV91876') }),

  // Data & AI
  C('ot-power-bi', 'ai', 'Data Visualization with Power BI', 'Great Learning Academy', null, 'Jul 2024', '2024-07-15', { verify: 'https://www.mygreatlearning.com/certificate/SDUHKGYO' }),
  C('ot-ibm-ml', 'ai', 'Machine Learning with Python (ML0101EN)', 'IBM', 'Cognitive Class', 'Jun 2024', '2024-06-20', { verify: 'https://courses.cognitiveclass.ai/certificates/b55dfbd94d2247eb8a3396bd8ac2b3ba' }),
  C('ot-cisco', 'ai', 'Data Analytics Essentials', 'Cisco Networking Academy', null, 'Jun 2024', '2024-06-12'),
  C('ot-accenture', 'ai', 'Data Analytics and Visualization Job Simulation', 'Accenture', 'Forage', 'Dec 2023', '2023-12-31'),
  C('ot-reinforcement', 'ai', 'Reinforcement Learning with Python', 'Great Learning Academy', null, 'Oct 2023', '2023-10-15', { verify: 'https://www.mygreatlearning.com/certificate/EXWOBNNE' }),

  // Workshops
  C('ot-fullstack', 'workshop', 'Full Stack Development with React', 'Kumaraguru School of Innovation', 'Rampex Technologies', 'Aug 2023', '2023-08-05',
    { note: 'Six-day training programme, 31 July to 5 August 2023.' }),
  C('ot-iot', 'workshop', 'IoT Application Development', 'Kumaraguru School of Innovation', 'Innovate Solutions', 'Jul 2023', '2023-07-28',
    { note: 'Two-day workshop with assessments, Certificate of Merit.' }),
]
