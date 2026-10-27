import { ArrowDown } from "lucide-react";
export const HeroSection = () => {
    return (
         <section id="hero"
     className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
        <div className="container max-w-4xl mx-auto text-center z-10">
            <div className="space-y-6">
                <div className="flex justify-center mb-6">
          <div className="p-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500">
         <img
            src="\projects\Picture.jpg"
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover"
    />
  </div>
</div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                    <span className="opacity-0 animate-fade-in"> Hi, I'm</span>
                    <span className="text-primary opacity-0 animate-fade-in-delay-1">
                        {" "} Jefford
                        </span>
                    <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">
                        {" "}
                         Tachado
                         </span>
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
                    A passionate 2nd-year BSIT student building skills in technology and innovation.
                    I strive to improve my skills and build projects that solve real-world problems.
                </p>
            
            <div className="pt-4 opacity-0 animate-fade-in-delay-4">
            <a href="#projects" className="cosmic-button">
                View My Work

            </a>
        </div>

        <a href="#about" className="mt-6 inline-flex flex-col items-center animate-bounce text-muted-foreground hover:text-primary transition-colors duration-300">
        <span className="text-sm mb-2"> Scroll </span>
        <ArrowDown className="h-5 w-5 text-primary" />
        </a>
        </div>
        </div>

    </section>
    );
};