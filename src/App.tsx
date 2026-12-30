import './style.css';

import { useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import TypeIt from 'typeit-react';

import githubIcon from "./assets/github.svg";
import emailIcon from "./assets/email.svg";
import instagramIcon from "./assets/instagram.svg";
import discordIcon from "./assets/discord.svg";
import linkedinIcon from "./assets/linkedin.svg";

type SectionProps = {
    showFull: boolean;
    showOutput: boolean;
    setShowOutput: Dispatch<SetStateAction<boolean>>;
};

export default function App() {
    const [show1, setShow1] = useState(false);
    const [show2, setShow2] = useState(false);
    const [show3, setShow3] = useState(false);
    const [show4, setShow4] = useState(false);
    const [show5, setShow5] = useState(false);
    const [show6, setShow6] = useState(false);

    return ( <>
        <Loader hide={show1} setHide={setShow1} />
        <Whoami showFull={show1} showOutput={show2} setShowOutput={setShow2}/>
        <Experience showFull={show2} showOutput={show3} setShowOutput={setShow3}/>
        <Stack showFull={show3} showOutput={show4} setShowOutput={setShow4}/>
        <Projects showFull={show4} showOutput={show5} setShowOutput={setShow5}/>
        <Contact showFull={show5} showOutput={show6} setShowOutput={setShow6}/>
    </> );
}


// REUSABLE COMPONENTS ↓ -------------- ↓ -------------- ↓
function Terminal(props: {
    children: ReactNode;
    command: string;
    typeDelay: number;
    preTypeDelay: number;
    postTypeDelay: number;
} & SectionProps) {
    return props.showFull ? (
        <section className={props.showOutput ? "cursor-hidden" : ""}>
            <p><small>{/*guest@home ~ %*/}❯ <b><TypeIt options={{
                speed: props.typeDelay,
                lifeLike: true,
                cursor: true,
                cursorChar: "<span class='cursor-block'>█</span>",
                startDelay: props.preTypeDelay,
                afterComplete: () => setTimeout(() => props.setShowOutput(true), props.postTypeDelay)
            }}>{props.command}</TypeIt></b></small></p>
            {props.showOutput ? props.children : null}
        </section>
    ) : null;
}

function Link(props: {href: string, children: ReactNode}) {
    return (
        <a href={props.href} target="_blank" rel="noopener noreferrer">{props.children}</a>
    );
}

function LinkIcon(props: {href: string, iconFile: string, children: string}) {
    return (
        <Link href={props.href}><img src={props.iconFile} alt={props.children} title={props.children}/></Link>
    );
}


// PAGE SECTIONS ↓ -------------- ↓ -------------- ↓
function Loader(props: {hide: boolean; setHide: Dispatch<SetStateAction<boolean>>}) {
    return !props.hide ? (
        <div id="loader">
            <p>Booting...</p>
            <TypeIt options={{
                speed: 25,
                lifeLike: true,
                cursor: false,
                startDelay: 500,
                afterComplete: () => setTimeout(() => props.setHide(true), 500)
            }}>██████████████████</TypeIt>
            <span id="preloader" aria-hidden="true">ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789</span>
        </div>
    ) : null;
}

function Whoami(props: SectionProps) {
    return (
        <Terminal command="whoami" typeDelay={60} preTypeDelay={500} postTypeDelay={300} {...props}>
            <h1 id="name">Noah Sausen</h1>
            <p>I'm a high school student in New York coding robots, websites, and software.
                I also do live sound design and <Link href="https://flipper.net">pentesting</Link>.</p>
        </Terminal>
    );
}

function Experience(props: SectionProps) {
    return (
        <Terminal command="experience" typeDelay={50} preTypeDelay={1000} postTypeDelay={400} {...props}>
            <hr/>
            <Link href="https://jellyfishbbhs.com">FTC Team 4654 Jellyfish</Link>
            <p>├─ Software Officer (26-27)</p>
            <p>└─ Programmer</p>
            <hr/>
            <Link href="https://www.summertech.net">SummerTech</Link>
            <p>├─ Counselor-in-Training (2026)</p>
            <p>└─ Python/Java/Web Teacher</p>
            <hr/>
            <Link href="https://www.instagram.com/bbhstheater">Blind Brook Theatre</Link>
            <p>└─ Sound Designer / Technician</p>
        </Terminal>
    );
}

function Stack(props: SectionProps) {
  return (
      <Terminal command="stack" typeDelay={40} preTypeDelay={700} postTypeDelay={500} {...props}>
          <hr/>
          <p>Languages</p>
          <p>├─ Java</p>
          <p>├─ Python</p>
          <p>├─ TypeScript/JavaScript</p>
          <p>└─ HTML/CSS</p>
          <hr/>
          <p>Frameworks</p>
          <p>├─ FTC RobotCore</p>
          <p>└─ React</p>
          <hr/>
          <p>Tools</p>
          <p>├─ Git</p>
          <p>├─ JetBrains IDEs</p>
          <p>└─ MacOS/Linux/Windows</p>
      </Terminal>
  );
}

function Projects(props: SectionProps) {
    return (
        <Terminal command="projects" typeDelay={45} preTypeDelay={600} postTypeDelay={300} {...props}>
            <hr/>
            <Link href="https://remarks-app.vercel.app">Remarks</Link>
            <p>└─ A simple text-based social media service, built with a React frontend, Express backend, MongoDB Atlas, and JWT.</p>
        </Terminal>
  );
}

function Contact(props: SectionProps) {
    return (
        <Terminal command="contact" typeDelay={40} preTypeDelay={400} postTypeDelay={450} {...props}>
            <div id="contact">
                <LinkIcon iconFile={emailIcon} href="mailto:noahsausen@gmail.com">Email</LinkIcon>
                <LinkIcon iconFile={githubIcon} href="https://github.com/noahsausen">GitHub</LinkIcon>
                <LinkIcon iconFile={linkedinIcon} href="https://www.linkedin.com/in/noahsausen">LinkedIn</LinkIcon>
                <LinkIcon iconFile={instagramIcon} href="https://www.instagram.com/noahsausen">Instagram</LinkIcon>
                <LinkIcon iconFile={discordIcon} href="https://discord.com/users/990740976043704370">Discord</LinkIcon>
            </div>
        </Terminal>
    );
}

// function Footer() {
//   return (
//       <p id="footer">&copy; {new Date().getFullYear()} Noah Sausen &bull; Built with React</p>
//   );
// }
