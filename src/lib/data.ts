import lubanELGhazal from "../assets/Screenshot 2025-11-01 081124.png";
import chatApp from "../assets/Screenshot 2025-11-01 082219.png";
import behiryPerfume from "../assets/Screenshot 2025-11-01 092351.png";
import loyaltyPoints from "../assets/walaa-points.png";
import dashboardAdmin from "../assets/main.png";
import midzilla from "../assets/midzila.png";
import ecom from "../assets/shop.png";
import shopHub from "../assets/Screenshot 2025-11-03 035424.png";
export 
const experiences = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "Quickly Egypt",
    period: "2025/04 - Present",
    description:
      "Leading development of scalable web applications using React, Node.js, and PostgreSQL. Architected microservices infrastructure serving 100K+ users.",
    highlights: [
      "Designed and developed a responsive dashboard for the Midzilla project, improving user engagement by 15% through optimized performance and intuitive design.",
      "Enhanced the Fikr gaming site, suitable for all age groups, by improving performance by 25% and resolving 4 critical issues, boosting stability for 400+ users.",
      "Created 2 interactive dashboards for Fikr, increasing administrative efficiency by 20% with real-time data visualization.",
    ],
  },
  {
    id: 2,
    role: "Frontend Developer",
    company: "Hala-Kommerce Remote Part Time",
    period: "2025/04 - Present",
    description:
      "Developed and maintained robust and interactive user interfaces for the company's core platform, primarily focusing on the Seller Portal using React.js Collaborated closely with cross-functional teams (product managers, UI/UX designers, and backend developers) to translate business requirements into high-quality, scalable frontend solutions.",
    highlights: [],
  },
  {
    id: 3,
    role: "Frontend Developer",
    company: "Pencil Design Remote Part Time",
    period: "2025/01 - 2025/04",
    description:
      "Leading development of scalable web applications using React, Node.js, and PostgreSQL. Architected microservices infrastructure serving 100K+ users.",
    highlights: [
      "Built responsive web applications using React, JavaScript, HTML, and CSS for seamless user experiences.",
      "Collaborated remotely with designers and backend developers to integrate RESTful APIs, enhancing application functionality.",
    ],
  },
];

export const projects = [
    {
      title: "Luban EL-Ghazal E-commerce",
      description:
        "I focused on creating a intuitive user experience while addressing critical business logic on the client side. My key responsibilities included:Dynamic Pricing Display & Currency Handling: Implemented the frontend logic to accurately display product prices in various currencies, dynamically adjusting based on real-time exchange rates and the user's selected country. This ensured a consistent and transparent shopping experience globally.Developed and refined the user interface for the payment gateway, ensuring a smooth and secure checkout flow. ",
      tech: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Zustand",
        "Axios",
        "TanStack Query",
        "React Hook Form",
      ],
      image: lubanELGhazal,
      liveDemo: "https://luban-alghazal.com/",
      githubLink: "https://github.com/ahmedhamdyabdellrazek/luban-alghazal",
    },
    {
      title: "Chat App",
      description:
        "Real-time Messaging: Instant sending and receiving of messages facilitated by Socket.IO. Integration with Open-AI ( gemini-flash) to display AI-powered analytics or insights related to conversations Private Chats: Dedicated one-on-one conversations between authenticated users. Online/Offline Status: Real-time display of user connection status. Responsive Design: Optimized layout and functionality across various devices (desktop, tablet, mobile). .",
      tech: [
        "Next.js (React)",
        "Socket IO",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn/ui",
      ],
      image: chatApp,
      liveDemo: "",
      githubLink: "https://github.com/ahmedhamdyabdellrazek/chat-app",
    },
    {
      title: "El-Behiry Perfume E-commerce",
      description:
        "An advanced e-commerce website, Al-Behiry, meticulously crafted using Next.js for a superior user experience. This platform features a fast, SEO-friendly, and highly interactive frontend, designed to showcase products effectively and facilitate smooth online transactions. Built with a focus on performance and scalability",
      tech: [
        "Next.js",
        "Shadcn/ui",
        "React-hook-form",
        "Zod",
        "Zustand",
        "Axios",
      ],
      image: behiryPerfume,
      liveDemo: "https://store.behiryperfume.com/",
      githubLink: "https://github.com/3brazek234/behiery-front",
    },
    {
      title: "Loyalty Points-Rewards Platform",
      description:
        "Built a rewards platform where users earn points and cashback on purchases from listed stores and restaurants using React, deployed on Vercel. Implemented login authentication and QR code scanning functionalities for seamless user interaction",
      tech: ["React", "Redux", "Bootstrap", "Vercel"],
      image: loyaltyPoints,
      liveDemo: "https://nqati.com/frontend/",
      githubLink: "",
    },
    {
      title: "Dashboard Admin Luban EL-Ghazal",
      description:
        "Built a rewards platform where users earn points and cashback on purchases from listed stores and restaurants using React, deployed on Vercel. Implemented login authentication and QR code scanning functionalities for seamless user interaction",
      tech: ["React", "Redux", "Bootstrap", "Vercel"],
      image: dashboardAdmin,
      liveDemo: "https://nqati.com/frontend/",
      githubLink: "",
    },
    {
      title: "Midzilla",
      description:
        "Midzilla is a modern e-commerce web application for digital gaming products, built with React and Vite. The platform features multi-language support (English/Arabic), a dynamic product categories carousel, customer reviews, a loyalty stars system, and a mobile app promotion section. It offers a responsive, user-friendly interface and demonstrates advanced use of React context, hooks, and component design.",
      tech: [
        "React",
        "framer-motion",
        "Tailwind CSS",
        "Tanstack Query",
        "React Router",
        "React-hook-form",
        "react-toastify",
        "swiper",
      ],
      image: midzilla,
      liveDemo: "https://midzilla-e-commerce.vercel.app/",
      githubLink: "https://github.com/3brazek234/Midzilla-",
    },
    {
      title: "SHOP CART",
      description:
        "E-commerce Frontend project using React, powered by the Platzi Fake Store API as a temporary backend.",
      tech: [
        "React",
        "javascript",
        "Zustand",
        "React Router v7",
        "React-hook-form",
        "Tanstack Query",
      ],
      image: ecom,
      liveDemo: "https://shop-cart-pearl.vercel.app/",
      githubLink: "https://github.com/3brazek234/E-commerce",
    },
        {
      title: "Shop Hub",
      description:
        "Shop Hub is a modern e-commerce web application for digital products, built with React and Vite. The platform features multi-language support (English/Arabic), a dynamic product categories carousel, customer reviews, a loyalty stars system, and a mobile app promotion section. It offers a responsive, user-friendly interface and demonstrates advanced use of React context, hooks, and component design.",
      tech: [
        "React",
        "javascript",
        "Zustand",
        "React Router v7",
        "React-hook-form",
        "Tanstack Query",
      ],
      image: shopHub,
      liveDemo: "https://e-commerce-front-rose.vercel.app/",
      githubLink: "https://github.com/3brazek234/e-commerce-front",
    },
  ];