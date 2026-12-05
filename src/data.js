export const EMAIL = 'gowrishankars27@outlook.com'
export const RESUME = 'https://gowrishankar2705.github.io/gowrishankar/Gowrishankar.pdf'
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
