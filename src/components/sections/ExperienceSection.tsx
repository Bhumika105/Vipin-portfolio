import { Badge } from "@/components/ui/badge";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Full Stack & AI Engineer",
    company: "Tierney's",
    location: "Ireland",
    period: "07/2024 - Present",
    description: [
      "Developed user interfaces utilizing the BeMusic template, effectively reusing its components",
      "Integrated a Python Gradio application for AI audio generation, embedding it within the website",
      "Added multiple user types and implemented comprehensive authorization mechanisms",
      "Created UI components, uploaded them to AWS Amplify Studio, and optimized the AWS Amplify components"
    ],
    skills: ["React", "Next.js", "Python", "Gradio", "AWS Amplify", "AI/ML"]
  },
  {
    role: "FrontEnd Heavy Full Stack Developer",
    company: "Cognizant",
    location: "Ireland",
    period: "11/2021 - 05/2024",
    description: [
      "Contributed to the development of an admin side using React/Next.js and Laravel framework to manage feedbacks",
      "Implemented real-time chat functionality using Web Sockets, Laravel Queue, Pusher, Laravel Echo, and Twilio for SMS",
      "Upgraded frontend architecture using Next.js and utilized Redis and DataDog for managing data at scale",
      "Participated in Docker containerization and led successful migration to AWS EC2, including complex socket.io components"
    ],
    skills: ["React", "Next.js", "Laravel", "WebSocket", "Twilio", "Stripe", "Docker", "AWS EC2", "Redis", "DataDog"]
  },
  {
    role: "Senior Next.js & Web3 Developer",
    company: "Acton BV",
    location: "Netherlands",
    period: "12/2020 - 10/2021",
    description: [
      "Worked as a lead developer for core user experiences including customer and admin sides",
      "Used Next.js and T3 stack (TypeScript, Tailwind, TRPC), Prisma and TRPC for ORM and GraphQL",
      "Developed Web3 features with Wagmi.js, created smart contracts using Solidity with Remix, and deployed NFT contracts with Hardhat",
      "Constructed scalable APIs and managed complex databases using Moralis and MongoDB, implementing account abstraction"
    ],
    skills: ["Next.js", "TypeScript", "Web3", "Wagmi.js", "Solidity", "Hardhat", "Prisma", "TRPC", "GraphQL", "IPFS", "Pinata"]
  },
  {
    role: "Frontend & Web3 Developer",
    company: "Danapay",
    location: "Africa-Europe",
    period: "06/2018 - 10/2020",
    description: [
      "Developed complex frontend interfaces for admin and customer sides using React.js, Redux, and MUI",
      "Created Danapay token using Solidity in EVM-compatible chains and Layer2 Polygon blockchain",
      "Implemented complex mathematical algorithms for token concentration and KYC using zero-knowledge technology",
      "Built and launched smart contracts for token exchange systems and implemented wallet integration with Danapay Bridge using GSN"
    ],
    skills: ["React.js", "Redux", "MUI", "Solidity", "Web3.js", "Ether.js", "Polygon", "Jest", "Husky", "SonarCloud"]
  },
  {
    role: "Full Stack Developer Intern",
    company: "The Studio Bridge",
    location: "India",
    period: "06/2016 - 03/2018",
    description: [
      "Collaborated with designers to create responsive interfaces using React.js, Tailwind CSS, TypeScript, and antD",
      "Developed backend using Node.js/Express for hotel booking and real estate projects focusing on REST APIs and payments",
      "Utilized ArcGIS and PostGIS to integrate Google Maps functionality for seamless display of event locations",
      "Gained deep understanding of blockchain fundamentals, cryptography, governance, and OpenZeppelin smart contracts"
    ],
    skills: ["React.js", "Node.js", "Express", "Tailwind CSS", "TypeScript", "Socket.io", "ArcGIS", "PostGIS", "Blockchain", "OpenZeppelin"]
  }
];

export function ExperienceSection() {
  return (
    <section 
      id="experience" 
      className="py-20"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">Experience</h2>
        <div className="max-w-3xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className="relative pl-8 border-l-2 border-primary/20 group"
            >
              <div className="absolute -left-2.5 top-0 w-4 h-4 rounded-full bg-primary group-hover:scale-150 transition-transform"></div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                <h3 className="text-xl font-semibold">{exp.role}</h3>
                <span className="text-muted-foreground">@ {exp.company}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <span>{exp.period}</span>
                <span>•</span>
                <span>{exp.location}</span>
              </div>
              <ul className="mb-3 space-y-2">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
