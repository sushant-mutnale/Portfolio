import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "Medium AI Agent",
    category: "AI / Automation",
    tools: "Python, LLM agents, prompt design, tool usage, orchestration",
    image: "/images/Meduim_Ai_Agent.png",
    link: "https://github.com/sushant-mutnale/Meduim_AI_Agent",
  },
  {
    title: "Discord Moltbot Mini",
    category: "Backend / Bot",
    tools: "Python, Discord APIs, event-driven design, backend integrations",
    image: "/images/discordbot.png",
    link: "https://github.com/sushant-mutnale/Dicord-Moltbot-mini",
  },
  {
    title: "YOLOv8 Attendance System",
    category: "Computer Vision",
    tools: "Python, YOLOv8, OpenCV, face recognition, camera pipeline",
    image: "/images/SmartAttendenceSystem.png",
    link: "https://github.com/sushant-mutnale/YOLOv8-Attendance-System",
  },
  {
    title: "OpenEnv Customer Support",
    category: "AI / Agent Architecture",
    tools: "LLM integration, state design, workflow automation, agent architecture",
    image: "/images/CustmerSuppot.png",
    link: "https://github.com/sushant-mutnale/openenv-customer-support",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up (optional, good practice)
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.title}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
