import { Linkedin, Github, Mail } from "lucide-react";

const Team = () => {
  const team = [
    {
      name: "Anmol Verma",
      role: "Founder & Developer",
      skills: "Full Stack, UI/UX Design, MERN",
      bio: "Building scalable solutions that matter.",
      linkedin: "https://www.linkedin.com/in/anmol-verma-23760125a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app ",
      github: "https://github.com/vanmol10",
      email: "vanmol608@gmail.com",
      gradient: "from-green-500 to-teal-600"
    },
    {
      name: "Ritika Chaudhary",
      role: "Co-Founder & Project Lead",
      skills: "React, SQL, Machine Learning",
      bio: "Turning ideas into interactive experiences.",
      linkedin: "https://www.linkedin.com/in/ritika-chaudhary-rc",
      github: "https://github.com/ritika-chaudhary-21",
      email: "chaudhary.ritika.2105@gmail.com",
      gradient: "from-blue-500 to-purple-600"
    }  
  ];

  return (
    <section id="team" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Meet Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Team</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The creative minds behind Quantum Loop
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="group glass-effect rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Avatar with Gradient */}
                <div className={`h-64 bg-gradient-to-br ${member.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border-4 border-white/30 flex items-center justify-center text-6xl font-bold text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                </div>

                {/* Member Info */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-2">{member.role}</p>
                    <p className="text-sm text-muted-foreground">{member.skills}</p>
                  </div>

                  <p className="text-muted-foreground italic">"{member.bio}"</p>

                  {/* Social Links */}
                  <div className="flex gap-3 pt-4 border-t border-border/50">
                    <a
                      href={member.linkedin}
                      className="p-2 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-lg transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={member.github}
                      className="p-2 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-lg transition-colors"
                      aria-label="GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="p-2 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-lg transition-colors"
                      aria-label="Email"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
