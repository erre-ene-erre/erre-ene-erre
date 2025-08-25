import { gsap } from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

import { useState } from "react";

import Logo from "./Logo"

export default function Main(){

    const projects = [
        "https://limbospace.ch",
        "https://decriminalisedfutures.org",
        "https://ykra.ch",
        "https://unseen-guests.org",
        "https://adrianuskundert.com",
        "https://acreageplanning.com.au/",
        "https://ceciliamoyarivera.com/",
        "https://thirdshelfjournal.com/",
        "https://widefield.ch/",
        "https://hannanjones.com/",
        "https://performingborders.live/ejournal/rallying-the-commons/",
        "https://transmissiongallery.org/",
        "https://rhubaba.org/",
        "https://ayladmyterko.com/",
        "https://nuesslinuessli.ch/",
        "https://annadiehl.ch/",
        "https://cpress.ch/",
        "https://r-h-s.ch/",
        "https://diegrosseumordnung.ch/"
    ]

    const [randomProject, setRandomProject] = useState(projects[Math.floor(Math.random() * projects.length)])

    function getRandomProject(){
        let newProject;
        do {
            newProject = projects[Math.floor(Math.random() * projects.length)];
        } while (newProject === randomProject) 
            setRandomProject(newProject)
        }
    function projectClick(e){
        e.preventDefault()
        window.open(randomProject, "_blank")
        getRandomProject()
    }

    return (
        <main>
            <Logo />
            <h2>Website under construction</h2>
             <h3>( Meanwhile, explore a random project from my portfolio <a href={randomProject} onClick={projectClick}>here</a> )</h3>        
        </main>
    )
}