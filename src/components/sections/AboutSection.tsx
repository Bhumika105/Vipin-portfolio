import { Badge } from "@/components/ui/badge";
import { Code, Cpu, Database, Globe, Smartphone, GraduationCap, BookOpen, Server, CpuIcon, Cloud } from "lucide-react";

export function AboutSection() {
  const skills = [
    { 
      name: "Frontend", 
      icon: <Code className="h-6 w-6" />, 
      items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"] 
    },
    { 
      name: "Backend", 
      icon: <Server className="h-6 w-6" />, 
      items: ["Node.js", "Express", "Python", "Java", "C#", ".NET"] 
    },
    { 
      name: "Blockchain", 
      icon: <Globe className="h-6 w-6" />, 
      items: ["Solidity", "Web3.js", "Ethereum", "Hardhat", "IPFS", "Wagmi"] 
    },
    { 
      name: "AI/ML", 
      icon: <Cpu className="h-6 w-6" />, 
      items: ["TensorFlow", "PyTorch", "NLP", "Computer Vision", "HuggingFace", "Gradio"] 
    },
    { 
      name: "Cloud & DevOps", 
      icon: <Cloud className="h-6 w-6" />, 
      items: ["AWS", "Docker", "Kubernetes", "CI/CD", "GitHub Actions", "Helm"] 
    },
    { 
      name: "Database & Tools", 
      icon: <Database className="h-6 w-6" />, 
      items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Prisma", "GraphQL"] 
    },
  ];

  return (
    <section 
      id="about" 
      className="py-20 bg-muted/50"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">About Me</h2>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Professional Summary
              </h3>
              <p className="text-lg mb-6">
                I'm a Senior Full Stack & AI Engineer with 8+ years of experience building scalable web applications and implementing cutting-edge solutions in blockchain and AI. 
                My expertise spans React, Next.js, Node.js, Python, and blockchain ecosystems including EVM, Polygon, and Cardano.
              </p>
              <p className="text-lg">
                Known for identifying growth opportunities and navigating complex challenges, I'm a creative, detail-oriented problem solver who loves learning. 
                Currently seeking new opportunities to contribute my skills to forward-thinking teams.
              </p>
            </div>
            
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Education
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium">MSc in Business Analytics</h4>
                  <p className="text-muted-foreground">University of Galway</p>
                  <p className="text-sm text-muted-foreground">2018 - 2019 | Galway, Ireland</p>
                </div>
                <div>
                  <h4 className="font-medium">Bachelor of Computer Engineering</h4>
                  <p className="text-muted-foreground">University of Galway</p>
                  <p className="text-sm text-muted-foreground">2015 - 2018 | Galway, Ireland</p>
                </div>
              </div>
            </div>
          </div>
          
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <CpuIcon className="h-5 w-5 text-primary" />
            Technical Skills
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <div key={skill.name} className="rounded-lg border p-6 bg-card hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    {skill.icon}
                  </div>
                  <h4 className="text-lg font-medium">{skill.name}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <Badge key={item} variant="outline" className="text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
