export const projects = [
  {
    id: 'devhub',
    title: 'DevHub – Real-Time Encrypted Chat Platform',
    category: 'Web',
    tech: ['React', 'Node', 'Express', 'MongoDB', 'Redis', 'Kafka', 'Socket.IO', 'JWT', 'AWS'],
    pitch:
      'Secure, low-latency real-time chat with end-to-end encryption and smart feeds.',
    highlights: [
      'Secure auth (JWT + cookie sessions) with schema validations for data integrity.',
      'REST APIs + automated email workflows (welcome/reminders/alerts) via Nodemailer & cron.',
      'Low-latency duplex chat using WebSockets/Socket.IO over a single TCP connection.',
      'Deployed on AWS (EC2, S3, CloudFront); encrypted conversation history in MongoDB.',
      'End-to-end encryption (AES + RSA). Smart feed uses Jaccard & Cosine similarity.',
    ],
    links: { 
      live: 'https://dev-connect-website-4a3fi9fe0-harshs-projects-b853f303.vercel.app/login',
      github: 'https://github.com/harsh-85293/Dev-Connect-Website' 
    },
  },
  {
    id: 'ai-med',
    title: 'AI-Powered Multi-class Medical Diagnosis Assistant',
    category: 'AI',
    tech: ['Python', 'PyTorch', 'ResNet50', 'Streamlit'],
    pitch:
      'Multi-class chest X-ray diagnosis with Grad-CAM explainability, deployed on Streamlit.',
    highlights: [
      'Trained on 100k+ chest X-rays across 8 diseases (Pneumonia, COVID-19, TB, Lung Cancer).',
      "Focal loss, class balancing, augmentation, early stopping → ~92% accuracy (~60 epochs).",
      'Grad-CAM heatmaps for explainability; deployed on Streamlit Cloud.',
    ],
    links: {
      live: 'https://medical-diagonastic-assistance.streamlit.app/',
      github: 'https://github.com/harsh-85293/Medical-Diagonastic-Assistance',
    },
  },
  {
    id: 'devops-mern',
    title: 'End-to-End DevOps for MERN',
    category: 'DevOps',
    tech: ['Terraform', 'AWS', 'Jenkins', 'Docker', 'Kubernetes', 'Helm', 'ArgoCD'],
    pitch: 'Infrastructure-as-code and GitOps pipeline for a MERN stack with observability.',
    highlights: [
      'Provisioned AWS infra + EKS via Terraform (reproducible IaC).',
      'CI with Jenkins (build, test, containerize, push artifacts).',
      'GitOps CD with ArgoCD; traffic via NGINX Ingress + Route 53.',
      'Monitoring: Prometheus metrics + Grafana dashboards.',
    ],
    links: { github: 'https://github.com/harsh-85293/containerize-mern-stack-application' },
  },
]
