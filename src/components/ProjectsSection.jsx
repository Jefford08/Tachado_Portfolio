import { ArrowRight, ExternalLink } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Labubu E-Commerce",
        description: "A prototype e-commerce product card that highlights a collectible toy (Labubu).",
        image:"projects/Project1.png",
        Url:"https://www.figma.com/design/qg2peM36bIaMj8WTfGaJYW/Untitled?node-id=0-1&t=d5SJZYs6gVp1CQBW-1",

    },
     {
        id: 2,
        title: "Music Player Design",
        description: "a prototype music player that displays a song recommendation, playback controls, and interactive options.",
        image:"projects/Project2.png",
        Url:"https://www.figma.com/design/xysuGtwK3mtvJhdHmoha1G/Untitled?t=d5SJZYs6gVp1CQBW-1",

    },
     {
        id: 3,
        title: "Pixelites",
        description: "A high-fidelity prototype educational game app to help people enjoy while learning.",
        image:"projects/Pixelites.png",
        Url:"https://www.figma.com/design/B97MkEkFZbnAQSWqph8zsT/PIXELITES?node-id=0-1&t=H8nh3MGL8UQ5lBB1-1",

    },
     {
        id: 4,
        title: "Rappel",
        description: "A prototype remote-set alarm clock app that have unique features like sending alarm to others .",
        image:"projects/Rappel.png",
        Url:"https://www.figma.com/design/s3BD4SO7OBcsIIq325Eznf/Rappel?node-id=0-1&t=RDnXIJyolGuRx0wg-1",

    },
     {
        id: 5,
        title: "Awesometodos",
        description: "A full stack web app using MERN stack with simple but functional design for organizing task.",
        image:"projects/Awesometodos.png",
        Url:"https://awesometodosapp-s2r3.onrender.com/",

    },
     {
        id: 6,
        title: "Kwill",
        description: "A quail farm management web app built with Node.js, Express, EJS and PostgreSQL for tracking eggs, flock, feed, sales and reports.",
        image:"projects/Kwill.png",
        Url:"https://kwill-alpha.vercel.app",

    },
];

export const ProjectsSection = () => {
    return ( <section id="projects" className="py-24 relative">
        <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            {" "}
             Featured <spam className="text-primary"> Projects </spam>

        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Here are some my projects in school.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, key) => (
                <div key={key} className="group bg-box rounded:lg overflow-hidden shadow-xs card-hover">
            <div className="h-48 overflow-hidden">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>

            <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                    </div>

            <h3 className="text-xl font-semibold mb-1"> {project.title} </h3>
            <p className="text-muted-foreground text-sm mb-4"> {project.description}</p>
            <div className="flex justify-between items-center">
                <div className="flex space-x-3">
                    <a href={project.Url}
                    target="_blank"
                     className="text-foreground/80 hover:text-primary transition-colors duration-300">
                        <ExternalLink size={20} />
                    </a>
            </div>
            </div>
             </div>
              </div>
            ))}

        </div>
           

           
        </div>
    </section>
);
};