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
function Terminal(
    props: {
        children: ReactNode;
        command: string;
        typeDelay: number;
        preTypeDelay: number;
        postTypeDelay: number;
    } & SectionProps
) {
    return props.showFull ? (
        <section>
            <h2 className="text-prompt font-semibold">
                ❯ <TypeIt
                    className={props.showOutput ? "[&>.ti-cursor]:invisible!" : undefined}
                    options={{
                        startDelay: props.preTypeDelay,
                        speed: props.typeDelay,
                        lifeLike: true,
                        cursor: true,
                        cursorChar: "█",
                        afterComplete: () => setTimeout(
                            () => props.setShowOutput(true),
                            props.postTypeDelay
                        ),
                    }}
                >
                    {props.command}
                </TypeIt>
            </h2>
            {props.showOutput ? props.children : null}
        </section>
    ) : null;
}

function Folder(props: {heading: ReactNode, items: ReactNode[]}) {
    return ( <>
        <h3 className="mt-1.5">{props.heading}</h3>
        <ul>
            {props.items.map((item, index) => {
                const isLast = index === props.items.length - 1;

                return (
                    <li key={index}>{isLast ? "└─ " : "├─ "}{item}</li>
                );
            })}
        </ul>
    </> )
}

function Link(props: {href: string, children: ReactNode}) {
    return (
        <a
            className="underline decoration-dotted decoration-2 underline-offset-2 decoration-neutral-500 transition hover:decoration-solid hover:decoration-neutral-400"
            href={props.href} target="_blank" rel="noopener noreferrer"
        >{props.children}</a>
    );
}

function LinkIcon(props: {name: string, href: string, iconSrc: string}) {
    return (
        <Link href={props.href}>
            <img className="w-8 h-auto" src={props.iconSrc} alt={props.name} title={props.name}/>
        </Link>
    );
}

// function Highlight(props: {children: ReactNode}) {
//     return (
//         <mark className="bg-print text-background font-semibold">{props.children}</mark>
//     );
// }

// PAGE SECTIONS ↓ -------------- ↓ -------------- ↓
function Loader(props: {hide: boolean; setHide: Dispatch<SetStateAction<boolean>>}) {
    return !props.hide ? (
        <div className="fixed inset-0 flex flex-col items-center justify-center">
            <p>Booting...</p>
            <TypeIt
                className="text-nowrap w-[19ch]"
                options={{
                    speed: 25,
                    lifeLike: true,
                    cursor: false,
                    startDelay: 500,
                    afterComplete: ()=> setTimeout(
                        ()=> props.setHide(true),
                        500
                    )
                }}
                aria-hidden
            >
                {"█".repeat(18)}
            </TypeIt>
            <span className="font-pixel fixed invisible">ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789</span>
        </div>
    ) : null;
}

function Whoami(props: SectionProps) {
    return (
        <Terminal command="whoami" typeDelay={60} preTypeDelay={500} postTypeDelay={300} {...props}>
            <h1 className="font-pixel text-4xl my-5">Noah Sausen</h1>
            <p>I'm a high school student in New York coding robots, websites, and software.
                I also do live sound design and <Link href="https://flipper.net">pentesting</Link>.</p>
        </Terminal>
    );
}

function Experience(props: SectionProps) {
    return (
        <Terminal command="experience" typeDelay={50} preTypeDelay={1000} postTypeDelay={400} {...props}>
            <Folder
                heading={<Link href="https://jellyfishbbhs.com">FTC Team 4654 Jellyfish</Link>}
                items={["Software Officer (26-27)", "Programmer"]}
            />
            <Folder
                heading={<Link href="https://www.summertech.net">SummerTech</Link>}
                items={["Counselor-in-Training (2026)", "Python/Java/Web Teacher"]}
            />
            <Folder
                heading={<Link href="https://www.instagram.com/bbhstheater">Blind Brook Theatre</Link>}
                items={["Sound Designer / Technician"]}
            />
        </Terminal>
    );
}

function Stack(props: SectionProps) {
  return (
      <Terminal command="stack" typeDelay={40} preTypeDelay={700} postTypeDelay={500} {...props}>
          <Folder heading="Languages"
                  items={["Java", "Python", "JavaScript/TypeScript", "HTML/CSS"]}
          />
          <Folder heading="Frameworks"
                  items={["FTC RobotCore", "React/Vite/Next.js", "Tailwind CSS"]}
          />
          <Folder heading="Tools"
                  items={["Git", "JetBrains IDEs", "MacOS/Linux/Windows"]}
          />
      </Terminal>
  );
}

function Projects(props: SectionProps) {
    return (
        <Terminal command="projects" typeDelay={45} preTypeDelay={600} postTypeDelay={300} {...props}>
            <Folder heading={<Link href="https://remarks-app.vercel.app">Remarks</Link>}
                    items={["A simple text-based social media service, built with a React frontend, Express backend, MongoDB Atlas, and JWT."]}
            />
        </Terminal>
  );
}

function Contact(props: SectionProps) {
    return (
        <Terminal command="contact" typeDelay={40} preTypeDelay={400} postTypeDelay={450} {...props}>
            <div className="mt-3.5 flex gap-7 items-center flex-wrap">
                <LinkIcon name="Email" iconSrc={emailIcon} href="mailto:noahsausen@gmail.com"/>
                <LinkIcon name="GitHub" iconSrc={githubIcon} href="https://github.com/noahsausen"/>
                <LinkIcon name="LinkedIn" iconSrc={linkedinIcon} href="https://www.linkedin.com/in/noahsausen"/>
                <LinkIcon name="Instagram" iconSrc={instagramIcon} href="https://www.instagram.com/noahsausen"/>
                <LinkIcon name="Discord" iconSrc={discordIcon} href="https://discord.com/users/990740976043704370"/>
            </div>
        </Terminal>
    );
}
