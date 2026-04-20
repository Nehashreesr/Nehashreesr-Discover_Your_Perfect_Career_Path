import { Map, CheckCircle2, Circle, ArrowDown } from "lucide-react";

const DOMAIN_ROADMAPS: Record<string, { title: string; steps: { label: string; description: string }[] }> = {
  "Web Development": {
    title: "Web Development",
    steps: [
      { label: "HTML, CSS & JavaScript", description: "Master the building blocks of the web" },
      { label: "Responsive Design & Accessibility", description: "Build for all devices and users" },
      { label: "Frontend Framework (React/Vue/Angular)", description: "Build dynamic, interactive UIs" },
      { label: "Backend & APIs (Node.js/Django)", description: "Server-side logic and RESTful APIs" },
      { label: "Databases & Authentication", description: "Data persistence and user management" },
      { label: "Deployment & DevOps", description: "CI/CD pipelines and cloud hosting" },
    ],
  },
  "Data Science": {
    title: "Data Science",
    steps: [
      { label: "Python & Statistics", description: "Core programming and math foundations" },
      { label: "Data Wrangling (Pandas, NumPy)", description: "Clean, transform, and explore data" },
      { label: "Data Visualization", description: "Tell stories with Matplotlib, Seaborn, Tableau" },
      { label: "Machine Learning Basics", description: "Regression, classification, clustering" },
      { label: "Advanced ML & Deep Learning", description: "Neural networks and model optimization" },
      { label: "MLOps & Deployment", description: "Production pipelines and model serving" },
    ],
  },
  "Machine Learning": {
    title: "Machine Learning",
    steps: [
      { label: "Math Foundations", description: "Linear algebra, calculus, probability" },
      { label: "Python & Data Processing", description: "NumPy, Pandas, Scikit-learn basics" },
      { label: "Supervised Learning", description: "Regression, decision trees, SVMs" },
      { label: "Unsupervised Learning", description: "Clustering, dimensionality reduction" },
      { label: "Deep Learning (TensorFlow/PyTorch)", description: "CNNs, RNNs, Transformers" },
      { label: "Research & Production", description: "Paper reading, experiment tracking, deployment" },
    ],
  },
  "Artificial Intelligence": {
    title: "Artificial Intelligence",
    steps: [
      { label: "Programming & Math", description: "Python, linear algebra, probability" },
      { label: "Machine Learning Fundamentals", description: "Core ML algorithms and concepts" },
      { label: "Deep Learning", description: "Neural networks, CNNs, RNNs" },
      { label: "NLP & Computer Vision", description: "Language and image understanding" },
      { label: "Reinforcement Learning", description: "Agent-based learning and decision making" },
      { label: "AI Ethics & Deployment", description: "Responsible AI and production systems" },
    ],
  },
  "Cloud Computing": {
    title: "Cloud Computing",
    steps: [
      { label: "Linux & Networking Basics", description: "OS fundamentals and TCP/IP" },
      { label: "Cloud Provider (AWS/Azure/GCP)", description: "Core services: compute, storage, networking" },
      { label: "Infrastructure as Code", description: "Terraform, CloudFormation" },
      { label: "Containers & Orchestration", description: "Docker, Kubernetes" },
      { label: "Security & Compliance", description: "IAM, encryption, best practices" },
      { label: "Architecture & Certification", description: "Design patterns and professional certs" },
    ],
  },
  "DevOps": {
    title: "DevOps",
    steps: [
      { label: "Linux & Scripting", description: "Shell scripting and system administration" },
      { label: "Version Control (Git)", description: "Branching, merging, collaboration" },
      { label: "CI/CD Pipelines", description: "Jenkins, GitHub Actions, GitLab CI" },
      { label: "Containers (Docker)", description: "Containerization and image management" },
      { label: "Orchestration (Kubernetes)", description: "Scaling and managing containers" },
      { label: "Monitoring & Observability", description: "Prometheus, Grafana, logging" },
    ],
  },
  "Cybersecurity": {
    title: "Cybersecurity",
    steps: [
      { label: "Networking & OS Fundamentals", description: "TCP/IP, Linux, Windows internals" },
      { label: "Security Principles", description: "CIA triad, threat modeling, risk assessment" },
      { label: "Ethical Hacking", description: "Penetration testing, vulnerability scanning" },
      { label: "Web & App Security", description: "OWASP Top 10, secure coding" },
      { label: "Incident Response & Forensics", description: "Detection, analysis, containment" },
      { label: "Compliance & Certifications", description: "CISSP, CEH, SOC2, ISO 27001" },
    ],
  },
  "Mobile Development": {
    title: "Mobile Development",
    steps: [
      { label: "Programming Fundamentals", description: "Dart/Kotlin/Swift basics" },
      { label: "UI/UX for Mobile", description: "Mobile design patterns and guidelines" },
      { label: "Framework (Flutter/React Native)", description: "Cross-platform development" },
      { label: "State Management & APIs", description: "App architecture and backend integration" },
      { label: "Native Features", description: "Camera, GPS, notifications, storage" },
      { label: "Publishing & Analytics", description: "App Store, Play Store, crash reporting" },
    ],
  },
  "UI/UX Design": {
    title: "UI/UX Design",
    steps: [
      { label: "Design Principles", description: "Color theory, typography, layout" },
      { label: "User Research", description: "Personas, surveys, user interviews" },
      { label: "Wireframing & Prototyping", description: "Figma, Sketch, Adobe XD" },
      { label: "Interaction Design", description: "Micro-interactions and animations" },
      { label: "Usability Testing", description: "A/B testing, heuristic evaluation" },
      { label: "Design Systems", description: "Component libraries and style guides" },
    ],
  },
  "Blockchain": {
    title: "Blockchain",
    steps: [
      { label: "Cryptography Basics", description: "Hashing, public-key crypto, digital signatures" },
      { label: "Blockchain Fundamentals", description: "Consensus, distributed ledgers" },
      { label: "Smart Contracts (Solidity)", description: "Ethereum, EVM, contract development" },
      { label: "DApp Development", description: "Web3.js, Ethers.js, frontend integration" },
      { label: "DeFi & Tokenomics", description: "Protocols, liquidity, token standards" },
      { label: "Security & Auditing", description: "Smart contract vulnerabilities, audits" },
    ],
  },
  "Embedded Systems": {
    title: "Embedded Systems",
    steps: [
      { label: "C/C++ Programming", description: "Low-level programming fundamentals" },
      { label: "Microcontrollers (Arduino/STM32)", description: "Hardware interfacing basics" },
      { label: "RTOS & Interrupts", description: "Real-time operating systems" },
      { label: "Communication Protocols", description: "UART, SPI, I2C, CAN" },
      { label: "PCB Design & Sensors", description: "Hardware design and sensor integration" },
      { label: "Testing & Certification", description: "Debugging, compliance, production" },
    ],
  },
  "Robotics": {
    title: "Robotics",
    steps: [
      { label: "Math & Physics", description: "Kinematics, dynamics, control theory" },
      { label: "Programming (Python/C++)", description: "Core programming for robotics" },
      { label: "ROS (Robot Operating System)", description: "Framework for robot software" },
      { label: "Sensors & Actuators", description: "LiDAR, cameras, motor control" },
      { label: "Computer Vision & SLAM", description: "Perception and mapping" },
      { label: "Autonomous Systems", description: "Path planning and decision making" },
    ],
  },
  "IoT": {
    title: "IoT",
    steps: [
      { label: "Electronics & Microcontrollers", description: "Arduino, ESP32, Raspberry Pi" },
      { label: "Networking Protocols", description: "MQTT, CoAP, BLE, WiFi" },
      { label: "Cloud Integration", description: "AWS IoT, Azure IoT Hub" },
      { label: "Data Processing", description: "Edge computing, stream processing" },
      { label: "Security", description: "Device security, encryption, OTA updates" },
      { label: "End-to-End IoT Projects", description: "Full solutions from sensor to dashboard" },
    ],
  },
  "Database Administration": {
    title: "Database Administration",
    steps: [
      { label: "SQL Fundamentals", description: "Queries, joins, subqueries" },
      { label: "Database Design", description: "Normalization, ER diagrams, indexing" },
      { label: "RDBMS (PostgreSQL/MySQL)", description: "Administration and optimization" },
      { label: "NoSQL (MongoDB/Redis)", description: "Document, key-value, graph databases" },
      { label: "Performance Tuning", description: "Query optimization, caching" },
      { label: "Backup & High Availability", description: "Replication, failover, disaster recovery" },
    ],
  },
  "Networking": {
    title: "Networking",
    steps: [
      { label: "OSI Model & TCP/IP", description: "Network layers and protocols" },
      { label: "Routing & Switching", description: "VLANs, OSPF, BGP" },
      { label: "Network Security", description: "Firewalls, VPNs, IDS/IPS" },
      { label: "Wireless Networking", description: "WiFi, cellular, mesh networks" },
      { label: "Cloud Networking", description: "VPC, load balancers, CDN" },
      { label: "Certifications (CCNA/CCNP)", description: "Industry-recognized credentials" },
    ],
  },
  "Game Development": {
    title: "Game Development",
    steps: [
      { label: "Programming (C#/C++)", description: "Core language for game engines" },
      { label: "Game Engine (Unity/Unreal)", description: "Game development frameworks" },
      { label: "2D/3D Graphics", description: "Sprites, models, shaders, lighting" },
      { label: "Game Physics & AI", description: "Collision, pathfinding, behavior trees" },
      { label: "Multiplayer & Networking", description: "Online gameplay and sync" },
      { label: "Publishing & Monetization", description: "Platforms, stores, analytics" },
    ],
  },
};

interface DomainRoadmapProps {
  selectedInterests: string[];
}

const DomainRoadmap = ({ selectedInterests }: DomainRoadmapProps) => {
  const roadmaps = selectedInterests
    .map((interest) => DOMAIN_ROADMAPS[interest])
    .filter(Boolean);

  if (roadmaps.length === 0) return null;

  return (
    <div className="card-elevated rounded-2xl p-6 md:p-8 transition-shadow animate-fade-up">
      <div className="flex items-center gap-3 mb-6">
        <Map className="h-5 w-5 text-primary" />
        <h2 className="font-display text-xl font-bold">Learning Roadmap</h2>
        <span className="text-sm text-muted-foreground">
          ({roadmaps.length} {roadmaps.length === 1 ? "domain" : "domains"})
        </span>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {roadmaps.map((roadmap) => (
          <div key={roadmap.title} className="space-y-1">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">
              {roadmap.title}
            </h3>
            <div className="relative">
              {roadmap.steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-4 relative">
                  {/* Vertical line */}
                  <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 border-2 border-primary text-primary shrink-0">
                      <span className="text-xs font-bold">{idx + 1}</span>
                    </div>
                    {idx < roadmap.steps.length - 1 && (
                      <div className="w-0.5 h-full min-h-[32px] bg-border" />
                    )}
                  </div>
                  {/* Content */}
                  <div className="pb-6">
                    <p className="font-semibold text-sm text-foreground">{step.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DomainRoadmap;
