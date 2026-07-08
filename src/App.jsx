import { useState, useRef, useEffect } from "react";

const NAVY  = "#0D1B3E";
const TEAL  = "#1A9E8F";
const AMBER = "#F4A623";
const RUST  = "#C0392B";
const GREEN = "#1A6B3A";
const BLUE  = "#1D4ED8";
const GREY  = "#F0F4F8";
const WHITE = "#FFFFFF";
const MID   = "#64748B";

function TASSLogo({ size = "md", theme = "light" }) {
  const s = { sm:{the:9,main:18,sub:16,tag:9,rW:16,rH:1.5,gap:2}, md:{the:11,main:24,sub:22,tag:11,rW:22,rH:2,gap:3}, lg:{the:14,main:32,sub:29,tag:13,rW:28,rH:2,gap:4} }[size]||{the:11,main:24,sub:22,tag:11,rW:22,rH:2,gap:3};
  const navy=theme==="dark"?"#fff":NAVY, tag=theme==="dark"?"rgba(255,255,255,0.5)":"#6B7FA3", tagB=theme==="dark"?"rgba(255,255,255,0.75)":"#3D4F6B";
  return (
    <div style={{display:"inline-flex",flexDirection:"column",alignItems:"center",gap:s.gap,userSelect:"none"}}>
      <div style={{display:"flex",alignItems:"center",gap:7}}>
        <div style={{width:s.rW,height:s.rH,background:TEAL,borderRadius:99}}/><span style={{color:TEAL,fontSize:s.the,fontWeight:800,letterSpacing:"0.25em",textTransform:"uppercase",lineHeight:1}}>THE</span><div style={{width:s.rW,height:s.rH,background:TEAL,borderRadius:99}}/>
      </div>
      <div style={{color:navy,fontSize:s.main,fontWeight:900,letterSpacing:"-0.01em",textTransform:"uppercase",lineHeight:1,marginTop:-1}}>APPRENTICESHIP</div>
      <div style={{color:TEAL,fontSize:s.sub,fontWeight:900,letterSpacing:"-0.01em",textTransform:"uppercase",lineHeight:1,marginTop:-3}}>SUCCESS SYSTEM™</div>
      <div style={{width:"70%",height:s.rH,background:TEAL,borderRadius:99}}/>
      <div style={{color:tag,fontSize:s.tag,letterSpacing:"0.16em",textTransform:"uppercase",fontWeight:400,marginTop:1}}>Stop Guessing.{" "}<strong style={{fontWeight:800,color:tagB}}>Start Securing.</strong></div>
    </div>
  );
}

const TABS = [
  {id:"home",      icon:"🏠", label:"Home"},
  {id:"sector",    icon:"💻", label:"Sector"},
  {id:"pathways",  icon:"📋", label:"Pathways"},
  {id:"technical", icon:"🔧", label:"Technical"},
  {id:"certs",     icon:"🏆", label:"Certs"},
  {id:"github",    icon:"🐙", label:"GitHub"},
  {id:"apply",     icon:"📝", label:"Apply"},
  {id:"mjs",       icon:"🏛️",  label:"MyJobScot"},
  {id:"cv",        icon:"📄", label:"CV"},
  {id:"star",      icon:"⭐", label:"STAR"},
  {id:"interview", icon:"🎤", label:"Interview"},
  {id:"coach",     icon:"🤖", label:"AI Coach"},
];

function PageHeader({icon,title,subtitle}){
  return (
    <div style={{marginBottom:22}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
        <span style={{fontSize:22}}>{icon}</span>
        <h2 style={{color:NAVY,fontSize:20,fontWeight:900,margin:0,letterSpacing:"-0.02em"}}>{title}</h2>
      </div>
      <div style={{height:3,width:40,background:AMBER,borderRadius:2,marginBottom:8}}/>
      {subtitle&&<p style={{color:MID,fontSize:13,lineHeight:1.6,margin:0}}>{subtitle}</p>}
    </div>
  );
}

function Card({children,style={}}){
  return <div style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:12,padding:16,marginBottom:12,boxShadow:"0 1px 4px rgba(0,0,0,0.04)",...style}}>{children}</div>;
}

function InfoBox({text,type="tip"}){
  const s={tip:{bg:"#FFFBEB",border:AMBER,col:"#92400E"},info:{bg:"#EFF6FF",border:TEAL,col:"#1A5276"},success:{bg:"#F0FDF4",border:GREEN,col:"#14532D"},warning:{bg:"#FEF2F2",border:RUST,col:"#7F1D1D"},blue:{bg:"#EFF6FF",border:BLUE,col:"#1E3A8A"}}[type]||{bg:"#FFFBEB",border:AMBER,col:"#92400E"};
  return <div style={{background:s.bg,borderLeft:`4px solid ${s.border}`,borderRadius:8,padding:"10px 13px",marginBottom:14}}><p style={{color:s.col,fontSize:13,lineHeight:1.65,margin:0}}>{text}</p></div>;
}

function Accordion({items,accent=TEAL}){
  const [open,setOpen]=useState(null);
  return (
    <div>{items.map((item,i)=>(
      <div key={i} style={{background:WHITE,border:`1px solid ${open===i?accent:"#E2E8F0"}`,borderRadius:10,overflow:"hidden",marginBottom:8,boxShadow:"0 1px 3px rgba(0,0,0,0.04)"}}>
        <button onClick={()=>setOpen(open===i?null:i)} style={{width:"100%",background:"none",border:"none",padding:"13px 15px",display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer",fontFamily:"inherit"}}>
          <span style={{color:NAVY,fontWeight:700,fontSize:14,textAlign:"left"}}>{item.title}</span>
          <span style={{color:accent,fontSize:18,flexShrink:0}}>{open===i?"−":"+"}</span>
        </button>
        {open===i&&<div style={{padding:"0 15px 15px",borderTop:"1px solid #F0F4F8"}}><div style={{paddingTop:12}}>{typeof item.content==="string"?<p style={{color:"#444",fontSize:13,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{item.content}</p>:item.content}</div></div>}
      </div>
    ))}</div>
  );
}

function ExampleToggle({weak,strong,weakLabel="✗ Weak",strongLabel="✓ Strong"}){
  const [show,setShow]=useState(null);
  return (
    <div>
      <div style={{display:"flex",gap:8,marginBottom:10}}>
        <button onClick={()=>setShow(show==="weak"?null:"weak")} style={{flex:1,padding:"9px 8px",background:show==="weak"?RUST:WHITE,border:`2px solid ${RUST}`,color:show==="weak"?WHITE:RUST,borderRadius:8,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{show==="weak"?"Hide":weakLabel}</button>
        <button onClick={()=>setShow(show==="strong"?null:"strong")} style={{flex:1,padding:"9px 8px",background:show==="strong"?GREEN:WHITE,border:`2px solid ${GREEN}`,color:show==="strong"?WHITE:GREEN,borderRadius:8,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{show==="strong"?"Hide":strongLabel}</button>
      </div>
      {show==="weak"&&<div style={{background:"#FEF2F2",borderLeft:`3px solid ${RUST}`,borderRadius:8,padding:"12px 14px",marginBottom:8}}><p style={{color:RUST,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 6px"}}>Weak — vague, no evidence</p><p style={{color:"#7F1D1D",fontSize:13,lineHeight:1.7,margin:0,fontStyle:"italic"}}>{weak}</p></div>}
      {show==="strong"&&<div style={{background:"#F0FDF4",borderLeft:`3px solid ${GREEN}`,borderRadius:8,padding:"12px 14px",marginBottom:8}}><p style={{color:GREEN,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 6px"}}>Strong — specific, evidenced</p><p style={{color:"#14532D",fontSize:13,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{strong}</p></div>}
    </div>
  );
}

function NavTabBar({options,active,onSelect}){
  return (
    <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
      {options.map((opt,i)=>{
        const id=typeof opt==="object"?opt.id:opt, label=typeof opt==="object"?opt.label:opt, isActive=active===id;
        return <button key={i} onClick={()=>onSelect(id)} style={{background:isActive?NAVY:WHITE,color:isActive?WHITE:MID,border:`1px solid ${isActive?NAVY:"#E2E8F0"}`,borderRadius:20,padding:"6px 12px",fontSize:11,fontWeight:isActive?800:400,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase",letterSpacing:0.3,whiteSpace:"nowrap"}}>{label}</button>;
      })}
    </div>
  );
}

function HomeModule({setTab}){
  const cards=[
    {id:"sector",    icon:"💻",title:"Sector Overview",       desc:"Scotland's tech scene, five MA pathways, key employers and why now is a great time to enter"},
    {id:"pathways",  icon:"📋",title:"Career Pathways",       desc:"From apprentice to CTO — Scotland salary benchmarks, progression and the Graduate Apprenticeship"},
    {id:"technical", icon:"🔧",title:"Technical Basics",      desc:"What you must know before every IT interview — hardware, networking, software and security"},
    {id:"certs",     icon:"🏆",title:"Certification Roadmap", desc:"Free and low-cost certifications mapped to each pathway — Google, CompTIA, AWS, Microsoft"},
    {id:"github",    icon:"🐙",title:"GitHub Portfolio",      desc:"How to set one up, what to put in it, and how to present it at interview"},
    {id:"apply",     icon:"📝",title:"How to Apply",          desc:"Where to find Scottish IT apprenticeships and the 7/30-day action plan"},
    {id:"mjs",       icon:"🏛️", title:"MyJobScotland",        desc:"Scottish Government, councils and NHS IT roles — how to find and apply"},
    {id:"cv",        icon:"📄",title:"CV Builder",            desc:"Three complete profiles with weak/strong examples — school leaver, graduate, career changer"},
    {id:"star",      icon:"⭐",title:"STAR Examples",         desc:"Four IT-specific worked examples — technical problem, communication, self-learning, teamwork"},
    {id:"interview", icon:"🎤",title:"Interview Prep",        desc:"Technical and competency questions with weak and strong answers"},
    {id:"coach",     icon:"🤖",title:"AI Coach",              desc:"CV feedback, mock interviews, technical knowledge checks and portfolio guidance"},
  ];
  return (
    <div>
      <div style={{background:`linear-gradient(135deg, ${NAVY} 0%, #1A3060 100%)`,borderRadius:14,padding:"32px 20px 20px",display:"flex",flexDirection:"column",alignItems:"center",gap:12,marginBottom:20}}>
        <TASSLogo size="lg" theme="dark"/>
        <a href="https://theapprenticeshipsuccesssystem.co.uk"
          style={{display:"flex",alignItems:"center",gap:6,textDecoration:"none",background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:99,padding:"5px 14px"}}>
          <span style={{fontSize:12}}>🏠</span>
          <span style={{color:"rgba(255,255,255,0.8)",fontSize:11,fontWeight:700,letterSpacing:"0.05em"}}>All Modules</span>
        </a>
      </div>
      <Card style={{borderLeft:`4px solid ${BLUE}`,background:"#EFF6FF"}}>
        <p style={{color:"#1E3A8A",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 4px"}}>Digital and IT</p>
        <p style={{color:NAVY,fontSize:14,lineHeight:1.7,margin:0}}>Scotland's dedicated preparation module for Digital Technology and IT Modern Apprenticeships. Covers all five pathways, technical interview prep, GitHub portfolio building, certification roadmap, MyJobScotland guidance and sector-specific STAR examples — with a live AI coach throughout.</p>
      </Card>
      <Card style={{borderLeft:`4px solid ${TEAL}`,background:"#EFF6FF",marginBottom:20}}>
        <p style={{color:"#1A5276",fontWeight:700,fontSize:13,margin:"0 0 4px",textTransform:"uppercase",letterSpacing:0.5}}>Start here</p>
        <p style={{color:"#1A5276",fontSize:13,lineHeight:1.65,margin:0}}>Read <strong>Sector Overview</strong> first. Then <strong>Technical Basics</strong> — the section most candidates skip and most regret. Build your <strong>GitHub Portfolio</strong> before you apply. Use the <strong>AI Coach</strong> at any stage.</p>
      </Card>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:24}}>
        {cards.map((c,i)=>(
          <button key={i} onClick={()=>setTab(c.id)} style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:12,padding:"14px 12px",textAlign:"left",cursor:"pointer",fontFamily:"inherit",boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}
            onMouseEnter={e=>e.currentTarget.style.borderColor=AMBER} onMouseLeave={e=>e.currentTarget.style.borderColor="#E2E8F0"}>
            <div style={{fontSize:20,marginBottom:6}}>{c.icon}</div>
            <p style={{color:NAVY,fontWeight:700,fontSize:13,margin:"0 0 3px",lineHeight:1.3}}>{c.title}</p>
            <p style={{color:MID,fontSize:11,lineHeight:1.4,margin:0}}>{c.desc}</p>
          </button>
        ))}
      </div>
      <div style={{textAlign:"center",color:"#AAA",fontSize:11}}><strong style={{color:TEAL}}>The Apprenticeship Success System™</strong> · tass.scot</div>
    </div>
  );
}

function SectorModule(){
  const pathways=[
    {id:"support",  icon:"🎧",name:"IT Support",          desc:"First-line helpdesk and technical support. You are the human face of IT — troubleshooting problems, resetting systems, setting up hardware and explaining solutions clearly to non-technical colleagues.",roles:"IT Support Technician, Helpdesk Analyst, Service Desk Engineer, Desktop Support Specialist",employers:"NHS Scotland, Scottish councils, schools, any large organisation"},
    {id:"software", icon:"💻",name:"Software Development",desc:"Writing, testing and maintaining code that powers applications, websites and internal systems. You work in a team using agile methods, version control and regular code reviews. Every day involves reading code, writing code and thinking through problems.",roles:"Junior Developer, Software Engineer, Web Developer, Application Developer",employers:"CGI, Sopra Steria, Skyscanner, FanDuel, Scottish Government Digital"},
    {id:"cyber",    icon:"🔒",name:"Cyber Security",      desc:"Protecting systems, networks and data from threats. You monitor security alerts, implement security measures, respond to incidents and help educate colleagues about risks. Cyber is one of the fastest-growing and best-paid pathways in Scottish IT.",roles:"Cyber Security Analyst, Security Technologist, SOC Analyst, Security Engineer",employers:"Scottish Government, defence contractors, financial services, NHS"},
    {id:"data",     icon:"📊",name:"Data Analytics",      desc:"Collecting, cleaning, analysing and visualising data to help organisations make better decisions. You work with spreadsheets, databases, Python or R, and visualisation tools like Power BI or Tableau.",roles:"Data Analyst, Business Intelligence Analyst, Junior Data Scientist",employers:"Scottish Government, NHS NSS, retailers, financial services"},
    {id:"infra",    icon:"🌐",name:"Infrastructure",       desc:"Building and maintaining the systems that everything else runs on — servers, networks, cloud platforms, storage. You configure hardware and software, manage user accounts and ensure systems are available and secure.",roles:"Network Engineer, Systems Administrator, Cloud Engineer, Infrastructure Technician",employers:"Every sector — every organisation needs infrastructure"},
  ];
  const dayInLife={
    support:["8:30 — Log in, check the helpdesk ticket queue. Prioritise urgent issues.","9:00 — First-line calls and emails: password resets, software access, printer problems.","11:00 — On-site visit to set up new laptops. Image machines, install software, configure accounts.","13:30 — Afternoon ticket queue. Document solutions for the knowledge base.","16:00 — Team briefing on upcoming maintenance window. Update asset register."],
    software:["9:00 — Scrum stand-up: share yesterday's progress, today's plan, any blockers.","9:30 — Pick up a task from the sprint backlog. Today: fix a bug in the user login flow.","11:00 — Research the root cause. Write the fix, test it locally.","14:00 — Code review: a senior engineer reviews your fix and gives feedback.","16:00 — Sprint planning preparation. Update tickets. Write up what you learned."],
    cyber:["8:30 — Review overnight security alerts from SIEM system. Flag anything unusual.","9:30 — Threat intelligence briefing: what new vulnerabilities have been announced?","11:00 — Patch management: identify systems running outdated software, schedule patches.","14:00 — Phishing simulation review. Create training materials for high-risk users.","16:00 — Incident report: document a suspicious login attempt, timeline, actions, outcome."],
    data:["9:00 — Pull last week's sales data from the database using SQL. Clean the dataset.","10:30 — Build a Power BI dashboard. Meeting with the marketing team.","13:00 — Python script: automate the weekly data extraction process.","15:00 — Present findings from last quarter's analysis to leadership.","16:30 — Update documentation. Plan next week's analysis project."],
    infra:["8:00 — Morning systems check: server health, network performance, backup completion.","9:00 — New user onboarding: create Active Directory accounts, configure email, set up VPN.","11:00 — Network troubleshooting: a department reports slow connectivity.","14:00 — Cloud migration task: migrate an on-premise file server to SharePoint.","16:00 — Patch Tuesday preparation: test Windows updates before rolling out to production."],
  };
  const [active,setActive]=useState("support");
  const p=pathways.find(x=>x.id===active)||pathways[0];
  return (
    <div>
      <PageHeader icon="💻" title="Sector Overview" subtitle="Scotland's digital and IT landscape — five pathways, key employers and why now is the right time to enter."/>
      <Card style={{borderLeft:`4px solid ${BLUE}`,background:"#EFF6FF"}}>
        <p style={{color:"#1E3A8A",fontWeight:800,fontSize:14,margin:"0 0 6px"}}>Edinburgh is the UK's second largest tech hub outside London</p>
        <p style={{color:"#1E3A8A",fontSize:13,lineHeight:1.7,margin:0}}>Scotland's digital sector employs over 100,000 people and is growing faster than the UK average. Edinburgh's financial services tech cluster, Glasgow's gaming and media tech scene, and the Scottish Government's major digital transformation programme mean sustained demand for qualified IT apprentices across all five pathways.</p>
      </Card>
      <Accordion accent={BLUE} items={[
        {title:"Scotland's key digital employers — who is actually hiring",content:"Public sector (large, stable, excellent benefits):\n• Scottish Government Digital Directorate — one of the largest IT employers in Scotland. Hires across all five pathways.\n• NHS National Services Scotland — runs the IT infrastructure for NHS Scotland. Infrastructure, support, data and cyber roles.\n• All 32 Scottish councils — most have digital apprenticeship programmes on MyJobScotland.\n• Scottish Police, Fire and Rescue — operational IT teams.\n\nLarge private sector contractors (work on public sector contracts):\n• CGI — one of the largest IT employers in Scotland. Major Scottish Government and NHS contracts.\n• Sopra Steria — public sector digital transformation work.\n• DXC Technology, Capita, Fujitsu — infrastructure and support.\n\nScottish tech companies (exciting, fast-paced):\n• Skyscanner — Edinburgh travel tech unicorn.\n• FanDuel — Edinburgh sports betting tech, significant engineering team.\n• Arnold Clark — Scotland's largest employer, significant IT team.\n• BrewDog — rapidly growing digital and data function.\n• Nucleus Financial, Administrate — Edinburgh fintech and learning tech."},
        {title:"The Graduate Apprenticeship — degree while you work",content:"The Graduate Apprenticeship (GA) in IT and Software Development is SCQF Level 10 — the same level as an honours degree.\n\nWhat it is:\n• A full university degree (BEng or BSc) completed while working full-time\n• Takes 4 years, funded by Skills Development Scotland and the employer\n• No tuition fees. No student loan. You earn a salary throughout.\n\nScottish universities offering IT Graduate Apprenticeships:\n• Edinburgh Napier, Glasgow Caledonian, Heriot-Watt, Robert Gordon, University of the Highlands and Islands\n\nThis is one of the best kept secrets in Scottish education. A degree, four years of experience, and zero debt. Most people have never heard of it."},
        {title:"Why now is a great time to enter IT in Scotland",content:"Three factors converge right now:\n\n1. The Scottish Government's Digital Strategy commits to making Scotland a leading digital nation — requiring thousands of new digital workers across the public sector over the next decade.\n\n2. The cyber security skills gap is severe. The UK has a shortfall of approximately 14,000 cyber security professionals. Qualified people are virtually guaranteed employment.\n\n3. AI and automation are not destroying IT jobs — they are changing them. Demand for people who can work with AI tools, manage data pipelines and build secure systems is growing faster than the supply of qualified people.\n\nFor anyone entering IT now, the labour market will be strong for their entire working life."},
      ]}/>
      <p style={{color:NAVY,fontWeight:800,fontSize:13,margin:"16px 0 10px",textTransform:"uppercase",letterSpacing:0.5}}>Five pathways — select yours</p>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
        {pathways.map(pw=>(
          <button key={pw.id} onClick={()=>setActive(pw.id)} style={{background:active===pw.id?NAVY:WHITE,color:active===pw.id?WHITE:MID,border:`1px solid ${active===pw.id?NAVY:"#E2E8F0"}`,borderRadius:20,padding:"6px 12px",fontSize:11,fontWeight:active===pw.id?800:400,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>
            {pw.icon} {pw.name.split(" ")[0]}
          </button>
        ))}
      </div>
      <Card>
        <p style={{color:BLUE,fontWeight:800,fontSize:15,margin:"0 0 6px"}}>{p.icon} {p.name}</p>
        <p style={{color:"#444",fontSize:13,lineHeight:1.7,margin:"0 0 12px"}}>{p.desc}</p>
        <p style={{color:TEAL,fontSize:11,fontWeight:700,textTransform:"uppercase",margin:"0 0 4px"}}>Typical roles</p>
        <p style={{color:"#444",fontSize:13,margin:"0 0 10px"}}>{p.roles}</p>
        <p style={{color:TEAL,fontSize:11,fontWeight:700,textTransform:"uppercase",margin:"0 0 8px"}}>Day in the life</p>
        {(dayInLife[active]||[]).map((item,i)=>(
          <div key={i} style={{display:"flex",gap:10,marginBottom:7,alignItems:"flex-start"}}>
            <div style={{width:5,height:5,background:BLUE,borderRadius:99,flexShrink:0,marginTop:5}}/>
            <p style={{color:"#444",fontSize:13,lineHeight:1.55,margin:0}}>{item}</p>
          </div>
        ))}
      </Card>
    </div>
  );
}

function PathwaysModule(){
  const levels=[
    {role:"MA Apprentice (SCQF Level 6)",salary:"£14,000–£20,000",time:"Age 16+, Year 1–2",note:"Employed from day one. College day release. Working towards SVQ Level 6."},
    {role:"Junior Technician or Developer (SCQF 6–7)",salary:"£20,000–£28,000",time:"Post-qualification, Years 2–4",note:"Scotland figures — not London-weighted. Strong demand across public and private sector."},
    {role:"Mid-Level Engineer or Analyst (SCQF 7–9)",salary:"£30,000–£42,000",time:"3–6 years experience",note:"With 2+ years experience or Technical MA (SCQF 8). Cyber and data roles at the higher end."},
    {role:"Senior Engineer or Lead Developer (SCQF 9–10)",salary:"£42,000–£58,000",time:"6–10 years",note:"Senior roles in Edinburgh fintech and Scottish Government can reach £60k+."},
    {role:"Graduate Apprentice (SCQF Level 10)",salary:"£22,000–£32,000 during study",time:"4 years while working",note:"Degree-equivalent. Funded. No tuition debt. Edinburgh Napier, GCU, Heriot-Watt, RGU."},
    {role:"IT Manager or Solutions Architect",salary:"£55,000–£80,000",time:"10+ years",note:"Management track. Public sector IT managers on SJC pay scale can reach £70k+."},
    {role:"CTO or Head of Engineering",salary:"£80,000–£120,000+",time:"15+ years",note:"Many Scottish tech company CTOs started as developers or apprentices. This ceiling is real."},
  ];
  const [active,setActive]=useState(0);
  const l=levels[active];
  return (
    <div>
      <PageHeader icon="📋" title="Career Pathways" subtitle="From apprentice to CTO — Scotland-specific salary benchmarks and progression timelines."/>
      <InfoBox text="These salary figures are calibrated for Scotland — not UK averages pulled up by London salaries. Scottish IT salaries are strong and growing but typically 15–20% below London equivalents." type="info"/>
      <NavTabBar options={levels.map((l,i)=>({id:i,label:i===0?"MA":i===1?"Junior":i===2?"Mid":i===3?"Senior":i===4?"Grad MA":i===5?"Manager":"CTO"}))} active={active} onSelect={setActive}/>
      <Card>
        <p style={{color:BLUE,fontWeight:800,fontSize:15,margin:"0 0 10px"}}>{l.role}</p>
        {[["Salary (Scotland)",l.salary],["Typical timeframe",l.time],["Key notes",l.note]].map(([label,val],i)=>(
          <div key={i} style={{display:"flex",gap:12,padding:"9px 0",borderBottom:i<2?"1px solid #F0F4F8":"none"}}>
            <span style={{color:MID,fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,minWidth:110,flexShrink:0}}>{label}</span>
            <span style={{color:NAVY,fontSize:13,lineHeight:1.5}}>{val}</span>
          </div>
        ))}
      </Card>
      <Accordion accent={BLUE} items={[
        {title:"Cyber Security — the fastest growth pathway",content:"Cyber is the one area in Scottish IT where the skills gap is most severe and the salary premium is most significant.\n\nWhy cyber pays more: the UK has a shortfall of approximately 14,000 qualified cyber security professionals. Every organisation has regulatory obligations around data security. A breach can cost millions.\n\nScottish cyber salary benchmarks (2025):\n• Entry (SOC Analyst, Cyber Technician): £22,000–£28,000\n• Mid (Security Analyst, Penetration Tester): £35,000–£50,000\n• Senior (Security Engineer, CISO): £55,000–£90,000+\n\nKey Scottish cyber employers: Scottish Government NCSC-certified team, financial services (Royal Bank, Lloyds Banking Group Scotland), defence contractors (Leonardo, Thales), specialist cyber firms (Quorum Cyber, Secarma)."},
        {title:"Data Analytics — the broadest employer base",content:"Every organisation that collects data needs people who can work with it. Data analytics is the most transferable of the five pathways.\n\nScottish data salary benchmarks (2025):\n• Junior Data Analyst: £22,000–£28,000\n• Data Analyst or BI Developer: £30,000–£42,000\n• Senior Data Analyst or Data Engineer: £42,000–£58,000\n\nKey tools: SQL (essential), Excel (essential), Power BI or Tableau (very common), Python (increasingly expected).\n\nKey Scottish data employers: NHS NSS, Scottish Government analytical services, Registers of Scotland, Arnold Clark, Scottish Widows, Sainsbury's Bank."},
        {title:"The Graduate Apprenticeship in detail",content:"The Graduate Apprenticeship (GA) in Software Development or IT Management is SCQF Level 10 — the same as an honours degree.\n\nHow it works:\n• Employed full-time, attend university one day per week or block release\n• Employer pays wages and tuition fees in partnership with SDS\n• Graduate with a full honours degree and 4 years of professional experience\n• No student loan. No career gap.\n\nScottish universities offering IT GAs:\n• Edinburgh Napier University — Software Development and IT Management\n• Glasgow Caledonian University — Cybersecurity and Software Development\n• Heriot-Watt University — Software Engineering\n• Robert Gordon University — Software Development\n• University of the Highlands and Islands — various digital pathways\n\nWho qualifies: anyone employed in an eligible role who meets entry requirements (typically Highers or HNC). Some GAs available to people who have completed a Level 6 MA and want to progress."},
      ]}/>
    </div>
  );
}

function TechnicalModule(){
  const [cat,setCat]=useState("hardware");
  const categories={
    hardware:{label:"Hardware",icon:"🖥️",items:[
      {q:"What is the difference between RAM and storage?",a:"RAM (Random Access Memory) is temporary memory — it holds data the computer is actively using right now. When you turn off the computer, RAM is cleared. Storage (SSD or HDD) is permanent — it holds files, the operating system and applications even when the computer is off. RAM is much faster than storage. A useful analogy: RAM is your desk (what you are working on right now), storage is your filing cabinet (where everything is kept long-term).",why:"This is the most common IT support question. If you cannot explain this clearly to a non-technical user, you cannot do first-line support."},
      {q:"A user says their computer is running slowly. What are the first three things you check?",a:"1. RAM usage — is the system running out of available memory? Check Task Manager on Windows.\n2. Startup programs — are too many applications launching at startup consuming resources?\n3. Disk space — a nearly full drive significantly slows performance.\n\nAlso check: background processes consuming CPU, malware, hardware age, and whether the issue is application-specific or system-wide.",why:"This is a real first-line support scenario. Demonstrating a systematic diagnostic approach shows you think like a technician, not a button-presser."},
      {q:"What is the difference between an SSD and an HDD?",a:"An HDD (Hard Disk Drive) uses spinning magnetic disks to store data — it is slower, cheaper and more prone to failure from physical shock. An SSD (Solid State Drive) uses flash memory with no moving parts — it is significantly faster, more durable and increasingly affordable. SSDs dramatically improve boot times and application loading. Most modern computers use SSDs.",why:"When a user complains their computer is slow, the storage type is often the culprit. Knowing the difference helps diagnose and recommend upgrades."},
    ]},
    networking:{label:"Networking",icon:"🌐",items:[
      {q:"What is an IP address?",a:"An IP address is a unique numerical label assigned to every device on a network, used to identify and communicate with that device. IPv4 addresses look like 192.168.1.1. Your home router assigns local IP addresses to your devices. Your internet provider assigns your router a public IP address visible to the internet.",why:"Every IT role involves troubleshooting network connectivity. Understanding IP addressing is fundamental."},
      {q:"What is a firewall and what does it do?",a:"A firewall is a security system that monitors and controls incoming and outgoing network traffic based on predefined security rules. It acts as a barrier between a trusted internal network and untrusted external networks like the internet. Firewalls can be hardware (a physical device) or software (running on a computer). They block unauthorised access while allowing legitimate traffic through.",why:"Firewalls are relevant to every pathway. Being unable to explain what one does at interview is a red flag."},
      {q:"What is DNS?",a:"DNS (Domain Name System) is the internet's phone book. When you type a website address like google.com, DNS translates that human-readable name into the IP address that computers use to communicate. Without DNS, you would need to memorise IP addresses for every website you visit.",why:"DNS errors are a common cause of connectivity problems. Understanding DNS helps diagnose why a user can ping an IP address but cannot access a website."},
      {q:"What is the difference between a LAN and a WAN?",a:"LAN (Local Area Network) is a network confined to a small geographic area — like an office building or home. WAN (Wide Area Network) connects multiple LANs over larger geographic areas. The internet is the world's largest WAN.",why:"Understanding network topology is fundamental to infrastructure and support roles and commonly tested at interview."},
    ]},
    software:{label:"Software",icon:"💻",items:[
      {q:"What is an operating system and what does it do?",a:"An operating system (OS) is the software that manages all hardware resources and provides services for applications. The OS sits between the hardware and the applications you use. Common operating systems: Windows (most common in business), macOS (Apple devices), Linux (servers, developers). The OS handles memory management, file systems, process scheduling, security and user interface.",why:"Any IT role requires working with multiple operating systems. Knowing the difference between Windows and Linux administration is especially important for infrastructure roles."},
      {q:"What is version control and why do software developers use it?",a:"Version control is a system that tracks changes to code over time, allowing multiple developers to work on the same codebase without overwriting each other's changes. Git is the most widely used version control system. GitHub is a platform for hosting Git repositories online. Version control allows developers to see the history of every change, revert to previous versions if something breaks, and collaborate with a team.",why:"If you want a software development role and cannot explain version control, you are not ready for interview. Git and GitHub are used in virtually every development team in the world."},
      {q:"What is agile and what is a sprint?",a:"Agile is a software development methodology that organises work into short, iterative cycles. A sprint is a fixed-length work period — typically two weeks — at the end of which working software is delivered. Teams have a daily stand-up meeting (15 minutes) to share progress and blockers. Work is tracked in a backlog — a prioritised list of features and tasks.",why:"If you are applying for any software development role, you will almost certainly work in an agile environment. Knowing what a sprint and stand-up are shows you have done your research."},
    ]},
    security:{label:"Security",icon:"🔒",items:[
      {q:"What is two-factor authentication (2FA) and why does it matter?",a:"Two-factor authentication requires two separate forms of verification: something you know (password) and something you have (phone, hardware key) or something you are (fingerprint). Even if an attacker steals a password, they cannot access the account without the second factor. 2FA significantly reduces the risk of account compromise from phishing or password breaches.",why:"2FA knowledge is relevant to every pathway. Being able to explain it clearly to a non-technical user is a core IT support skill."},
      {q:"What is phishing and how would you recognise it?",a:"Phishing is a social engineering attack where an attacker impersonates a trusted entity to trick the target into revealing credentials or clicking malicious links. Signs: unexpected sender, sense of urgency, requests for credentials, mismatched links (hover before clicking), poor spelling, generic greetings. Spear phishing is targeted phishing using personal details.",why:"Phishing is responsible for the majority of successful cyber attacks. Every IT professional needs to recognise it and help colleagues do the same."},
      {q:"What is the principle of least privilege?",a:"The principle of least privilege means giving users, systems and processes only the minimum level of access rights necessary to perform their function. A receptionist should not have administrator access to IT systems. This limits the damage that can be done if an account is compromised.",why:"Least privilege is a foundational security concept that appears in cyber, infrastructure and IT support contexts. Knowing it demonstrates genuine security awareness beyond the obvious."},
      {q:"What are the main types of malware?",a:"Malware is any software designed to damage, disrupt or gain unauthorised access to a system.\n\nMain types:\n• Virus: attaches to legitimate programs and spreads\n• Ransomware: encrypts files and demands payment for the decryption key\n• Trojan: disguises itself as legitimate software\n• Spyware: secretly monitors activity and transmits data to an attacker\n• Worm: self-replicates across networks without user action",why:"Understanding malware types is fundamental to cyber and support roles. Knowing the difference between ransomware and a virus shows genuine knowledge."},
    ]},
  };
  const cat_data=categories[cat];
  const [open,setOpen]=useState(null);
  return (
    <div>
      <PageHeader icon="🔧" title="Technical Basics" subtitle="What you must know before every IT interview — most candidates skip this section and most regret it."/>
      <InfoBox text="You do not need to be a technical expert before starting an apprenticeship. But you need baseline knowledge and genuine curiosity. These are the questions that separate prepared candidates from hopeful ones." type="warning"/>
      <NavTabBar options={Object.entries(categories).map(([k,v])=>({id:k,label:v.icon+" "+v.label}))} active={cat} onSelect={(id)=>{setCat(id);setOpen(null);}}/>
      <div>
        {cat_data.items.map((item,i)=>(
          <div key={i} style={{background:WHITE,border:`1px solid ${open===i?BLUE:"#E2E8F0"}`,borderRadius:12,overflow:"hidden",marginBottom:10,boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
            <button onClick={()=>setOpen(open===i?null:i)} style={{width:"100%",background:"none",border:"none",padding:"13px 15px",display:"flex",justifyContent:"space-between",alignItems:"flex-start",cursor:"pointer",fontFamily:"inherit",gap:12}}>
              <span style={{color:NAVY,fontWeight:700,fontSize:14,textAlign:"left",lineHeight:1.4}}>{item.q}</span>
              <span style={{color:BLUE,fontSize:18,flexShrink:0}}>{open===i?"−":"+"}</span>
            </button>
            {open===i&&(
              <div style={{padding:"0 15px 15px",borderTop:"1px solid #F0F4F8"}}>
                <div style={{background:"#EFF6FF",borderLeft:`3px solid ${BLUE}`,borderRadius:8,padding:"11px 13px",margin:"12px 0 10px"}}>
                  <p style={{color:"#1E3A8A",fontSize:13,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{item.a}</p>
                </div>
                <div style={{background:"#FFFBEB",borderLeft:`3px solid ${AMBER}`,borderRadius:8,padding:"9px 12px"}}>
                  <p style={{color:"#92400E",fontSize:12,lineHeight:1.6,margin:0}}>💡 <strong>Why this matters:</strong> {item.why}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CertsModule(){
  const certs=[
    {pathway:"IT Support",icon:"🎧",items:[
      {name:"Google IT Support Professional Certificate",provider:"Google / Coursera",cost:"Free",time:"3–6 months",level:"Beginner",desc:"Covers troubleshooting, networking, operating systems, system administration and security fundamentals. One of the most recognised entry-level IT certifications. Widely accepted by Scottish employers as evidence of initiative.",best:"First certification to get. Do this before anything else if you are targeting IT Support."},
      {name:"CompTIA A+",provider:"CompTIA",cost:"~£250 for two exams",time:"3–6 months study",level:"Entry/Mid",desc:"The industry standard IT support certification. Covers hardware, networking, troubleshooting, operating systems, security and cloud. Recognised globally. Often required or preferred for IT support roles in larger organisations.",best:"Get this after the Google certificate if you are serious about IT Support. It significantly strengthens your CV."},
    ]},
    {pathway:"Software Development",icon:"💻",items:[
      {name:"freeCodeCamp (HTML, CSS, JavaScript)",provider:"freeCodeCamp",cost:"Free",time:"300 hours per cert",level:"Beginner",desc:"Industry-respected free curriculum. Certificates are earned by completing real projects — not just watching videos. Covers responsive web design, JavaScript, front-end libraries and more.",best:"The best free starting point for software development. Do Responsive Web Design and JavaScript Algorithms first."},
      {name:"CS50x (Introduction to Computer Science)",provider:"Harvard / edX",cost:"Free (cert ~£40)",time:"12 weeks",level:"Beginner/Intermediate",desc:"Harvard's introductory computer science course — widely considered the best free introduction to programming available. Covers C, Python, SQL, web development and more.",best:"The most impressive free certificate you can put on a CV. Employers recognise it. It is hard — which is why it stands out."},
      {name:"AWS Cloud Practitioner",provider:"Amazon Web Services",cost:"~£120 for exam",time:"1–2 months study",level:"Entry",desc:"Foundational cloud computing certification from AWS, the world's largest cloud platform. Shows awareness of the technology powering most modern software.",best:"Good addition for software developers. Cloud is where modern software runs — knowing the basics is increasingly expected."},
    ]},
    {pathway:"Cyber Security",icon:"🔒",items:[
      {name:"Google Cybersecurity Professional Certificate",provider:"Google / Coursera",cost:"Free",time:"6 months",level:"Beginner",desc:"Covers security frameworks, network security, Linux, Python for security, SIEM tools and incident response. Excellent preparation for CompTIA Security+.",best:"Start here for cyber. Free, thorough, and increasingly recognised by employers."},
      {name:"CompTIA Security+",provider:"CompTIA",cost:"~£300 for exam",time:"2–4 months study",level:"Entry/Mid",desc:"The most widely recognised entry-level cyber security certification globally. Often required by Scottish Government, MOD and financial services cyber teams.",best:"The single most impactful certification for cyber security career entry. If you can only get one paid cert, get this one."},
    ]},
    {pathway:"Data Analytics",icon:"📊",items:[
      {name:"Google Data Analytics Professional Certificate",provider:"Google / Coursera",cost:"Free",time:"6 months",level:"Beginner",desc:"Covers data analysis, spreadsheets, SQL, R programming, data visualisation and Tableau. Highly regarded by employers.",best:"The best starting point for data analytics. Covers the full toolkit a junior analyst needs."},
      {name:"Microsoft Power BI Data Analyst (PL-300)",provider:"Microsoft",cost:"~£165 for exam",time:"1–3 months study",level:"Entry/Mid",desc:"Power BI is the most widely used business intelligence tool in Scottish public sector organisations. Directly relevant to NHS, council and Scottish Government data roles.",best:"Extremely practical. If you can build a Power BI dashboard, you are employable. This certificate proves you can."},
    ]},
    {pathway:"Infrastructure",icon:"🌐",items:[
      {name:"CompTIA Network+",provider:"CompTIA",cost:"~£250 for exam",time:"2–3 months study",level:"Entry",desc:"Foundational networking certification covering TCP/IP, routing, switching, wireless, troubleshooting and cloud fundamentals. The standard entry certification for infrastructure and network roles.",best:"Essential for infrastructure pathway. Get this before or alongside the apprenticeship."},
      {name:"Microsoft AZ-900 (Azure Fundamentals)",provider:"Microsoft",cost:"~£120 for exam",time:"1 month study",level:"Beginner",desc:"Foundational Microsoft Azure cloud certification. Scottish Government and NHS are heavily invested in Microsoft Azure — directly relevant to public sector infrastructure roles.",best:"Scottish public sector uses Azure extensively. This cert is directly relevant."},
    ]},
  ];
  const [pathway,setPathway]=useState("IT Support");
  const p=certs.find(c=>c.pathway===pathway)||certs[0];
  return (
    <div>
      <PageHeader icon="🏆" title="Certification Roadmap" subtitle="Free and low-cost certifications mapped to each pathway — with honest advice on what to get first."/>
      <InfoBox text="Certifications will not get you a job on their own. But they demonstrate initiative and baseline knowledge — especially valuable when you have limited formal experience." type="tip"/>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
        {certs.map(c=>(
          <button key={c.pathway} onClick={()=>setPathway(c.pathway)} style={{background:pathway===c.pathway?NAVY:WHITE,color:pathway===c.pathway?WHITE:MID,border:`1px solid ${pathway===c.pathway?NAVY:"#E2E8F0"}`,borderRadius:20,padding:"6px 12px",fontSize:11,fontWeight:pathway===c.pathway?800:400,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>
            {c.icon} {c.pathway.split(" ")[0]}
          </button>
        ))}
      </div>
      {p.items.map((cert,i)=>(
        <Card key={i}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
            <p style={{color:NAVY,fontWeight:800,fontSize:14,margin:0,lineHeight:1.3,flex:1}}>{cert.name}</p>
            <span style={{background:cert.cost==="Free"?GREEN+"18":"#EFF6FF",color:cert.cost==="Free"?GREEN:BLUE,fontSize:11,fontWeight:700,padding:"3px 8px",borderRadius:99,flexShrink:0,marginLeft:8}}>{cert.cost==="Free"?"FREE":cert.cost}</span>
          </div>
          <p style={{color:MID,fontSize:12,margin:"0 0 8px"}}>{cert.provider} · {cert.time} · {cert.level}</p>
          <p style={{color:"#444",fontSize:13,lineHeight:1.65,margin:"0 0 10px"}}>{cert.desc}</p>
          <div style={{background:"#FFFBEB",borderLeft:`3px solid ${AMBER}`,borderRadius:8,padding:"8px 11px"}}>
            <p style={{color:"#92400E",fontSize:12,lineHeight:1.6,margin:0}}>⭐ <strong>Best for:</strong> {cert.best}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}

function GitHubModule(){
  const [step,setStep]=useState(0);
  const steps=[
    {title:"Why a GitHub portfolio matters",icon:"❓",content:"In IT — specifically software development and infrastructure — a GitHub portfolio is one of the strongest signals you can send to an employer. It shows:\n\n• You can actually write code, not just claim you can\n• You are curious and self-motivated — you build things in your own time\n• You understand version control — an essential professional skill\n• You have something concrete to discuss at interview\n\nFor a school leaver with no work experience, a GitHub profile with 3–4 small projects is genuinely more impressive than a blank experience section. For a career changer, it proves commitment in a way that words alone cannot.\n\nFor IT Support and Infrastructure roles, GitHub is less critical but still worth having — it shows technical curiosity that most candidates will not demonstrate."},
    {title:"Setting up your GitHub account",icon:"🔧",content:"Step 1 — Create your account at github.com\n• Choose a professional username: firstname-lastname or firstnamelastname. Not xXgamer99Xx.\n• Add a profile photo — a clear, professional headshot\n• Write a profile bio: 'Aspiring software developer | Learning Python and JavaScript | IT apprenticeship applicant | Edinburgh'\n\nStep 2 — Create your first repository\n• Click the + button then New repository\n• Give it a clear, descriptive name: 'personal-portfolio-website' or 'python-calculator'\n• Add a README.md — this is the page people see when they view your project\n• Make it public so employers can see it\n\nStep 3 — Write a good README\nEvery project needs a README that explains:\n• What the project does\n• What technologies you used\n• How to run it\n• What you learned\n\nA well-written README signals professional communication skills alongside technical ability."},
    {title:"What projects to put on it",icon:"💡",content:"You do not need complex projects. Small, complete, well-documented projects are far better than large, unfinished ones.\n\nFor school leavers:\n• A personal website in HTML/CSS\n• A simple calculator in JavaScript\n• A to-do list app with local storage\n• A quiz game using a free API\n\nFor career changers showing initiative:\n• Anything related to your previous career — a spreadsheet tool automated in Python\n• A Google IT Support Certificate project documented in GitHub\n• A troubleshooting guide written in Markdown\n\nFor graduates with some coding background:\n• A full-stack project (front-end + back-end + database)\n• A REST API built with Python/Flask or Node.js\n• A data visualisation project using public Scottish data\n• An open source contribution (even a documentation fix)\n\nThe rule: every project should be finished, documented, and something you can explain in 2 minutes at interview."},
    {title:"How to present your GitHub at interview",icon:"🎤",content:"When the interviewer asks about projects you have worked on — this is your GitHub moment.\n\nDo:\n• Know every project on your profile inside out — what it does, what you used, what problems you solved\n• Be specific: 'I built a weather app using the OpenWeatherMap API. The main challenge was handling API rate limiting — I solved it by implementing a caching layer.'\n• Talk about what you learned, not just what you built\n• Mention the README: 'I documented the project with a README covering installation and usage'\n\nDo not:\n• Put projects on your GitHub you cannot explain\n• Have empty repositories with no README\n• Say 'I built a website' without being able to explain anything about it\n\nOn your CV:\nList it clearly: github.com/yourname\nIn your skills section: 'Version control: Git and GitHub (portfolio at github.com/yourname)'"},
    {title:"Git basics — what you need to know",icon:"📚",content:"Core concepts:\n\nRepository (repo): a folder containing your project files and their full history.\n\nCommit: a saved snapshot of your project at a point in time. Good commit messages describe what changed: 'Add login form validation' not 'update'.\n\nBranch: a separate line of development. Create a branch to work on a feature without affecting the main code.\n\nPush: upload your local commits to GitHub.\n\nPull: download changes from GitHub to your local machine.\n\nClone: copy a repository from GitHub to your computer.\n\nThe basic workflow:\n1. Make a change to your code\n2. git add . (stage the changes)\n3. git commit -m 'Describe what you changed'\n4. git push (upload to GitHub)\n\nThis is all you need to know for interview. The rest you learn on the job."},
  ];
  const s=steps[step];
  return (
    <div>
      <PageHeader icon="🐙" title="GitHub Portfolio" subtitle="How to set it up, what to put in it, and how to present it at interview — one of the most powerful differentiators in IT applications."/>
      <InfoBox text="For software development roles, a GitHub portfolio with 3–4 small projects will outperform a blank experience section every time. Build it before you apply." type="blue"/>
      <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
        {steps.map((st,i)=>(
          <button key={i} onClick={()=>setStep(i)} style={{background:step===i?NAVY:WHITE,color:step===i?WHITE:MID,border:`1px solid ${step===i?NAVY:"#E2E8F0"}`,borderRadius:20,padding:"6px 12px",fontSize:11,fontWeight:step===i?800:400,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase",whiteSpace:"nowrap"}}>
            {st.icon} {i+1}
          </button>
        ))}
      </div>
      <Card>
        <p style={{color:NAVY,fontWeight:800,fontSize:15,margin:"0 0 4px"}}>{s.icon} {s.title}</p>
        <div style={{height:2,width:28,background:AMBER,borderRadius:2,marginBottom:12}}/>
        <p style={{color:"#444",fontSize:14,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{s.content}</p>
      </Card>
      <div style={{display:"flex",gap:10}}>
        {step>0&&<button onClick={()=>setStep(s=>s-1)} style={{flex:1,padding:12,background:WHITE,border:"1px solid #E2E8F0",color:NAVY,borderRadius:8,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>← Previous</button>}
        {step<steps.length-1&&<button onClick={()=>setStep(s=>s+1)} style={{flex:1,padding:12,background:AMBER,border:"none",color:NAVY,borderRadius:8,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>Next →</button>}
      </div>
    </div>
  );
}

function ApplyModule(){
  return (
    <div>
      <PageHeader icon="📝" title="How to Apply" subtitle="Where to find Scottish IT apprenticeships and how to approach the application strategically."/>
      <Accordion accent={TEAL} items={[
        {title:"Where to find Scottish IT apprenticeships",content:"Primary portals:\n• Apprenticeships.scot — filter by Digital Technology, IT, Software Development. Set up email alerts.\n• MyJobScotland.gov.uk — all Scottish councils, Scottish Government and NHS roles.\n• s1jobs.com — private sector Scottish IT roles.\n• LinkedIn — large tech companies and consultancies often advertise here.\n\nDirect employer approaches:\n• Scottish Government Digital — check mygov.scot for digital vacancies.\n• NHS NSS — nssstaffnet.com for IT roles.\n• Each council has its own jobs page as well as posting to MyJobScotland.\n• CGI, Sopra Steria, DXC — check their Scottish careers pages directly.\n\nRecruitment calendar:\n• Scottish Government and NHS: January–April for autumn starts.\n• Large contractors: rolling recruitment year-round.\n• Councils: typically January–March for August starts.\n• Private sector tech: year-round, faster-moving than public sector."},
        {title:"The application strategy — quality over quantity",content:"A tailored application to one employer will consistently outperform five generic ones.\n\nBefore you apply anywhere:\n1. Read the full job description and person specification\n2. Identify the 5–6 most important requirements\n3. Check your CV addresses each one explicitly — using the same language where possible\n4. Research the employer — know one specific thing about their digital work\n5. Tailor your personal profile to mention the specific pathway and employer\n\nFor public sector roles (councils, Scottish Government, NHS):\n• The supporting statement is scored — address every Essential criterion with a specific example\n• The person specification is a marking scheme, not a wish list\n\nFor private sector roles:\n• CV and covering letter — the letter must mention the company by name and reference something specific\n• Speed matters — private sector roles can fill within days"},
        {title:"7/30 day action plan",content:"Days 1–7:\n• Set up GitHub account and publish one project\n• Start the Google IT Support or Google Cybersecurity certificate (free)\n• Create LinkedIn profile\n• Draft CV using the TASS CV section\n• Identify 5 target employers and save 3 real job adverts\n\nDays 8–30:\n• Continue the certificate (1 hour per day minimum)\n• Apply to 3–5 tailored applications per week\n• Build a second GitHub project\n• Practise 3 STAR interview answers\n• Set up job alerts on Apprenticeships.scot and MyJobScotland\n• Do one mock interview using the AI Coach\n• Review and update CV weekly"},
      ]}/>
    </div>
  );
}

function MJSModule(){
  const [section,setSection]=useState("overview");
  const sections={
    overview:{label:"Overview",content:"MyJobScotland is the primary recruitment portal for all 32 Scottish councils, the Scottish Government, NHS Scotland, Police Scotland and many other public sector employers.\n\nFor IT apprenticeships, MyJobScotland is essential because:\n• All council IT apprenticeships are advertised here\n• Scottish Government Digital posts all digital roles here\n• NHS National Services Scotland posts IT, data and cyber roles here\n\nKey employers for IT apprenticeships on MyJobScotland:\n• Scottish Government — digital transformation, software development, cyber\n• City of Edinburgh Council — significant IT infrastructure and support function\n• Glasgow City Council — large digital services team\n• NHS National Services Scotland — data, infrastructure, IT support\n• Registers of Scotland — data and digital roles\n• Revenue Scotland — digital tax services\n\nCreate your profile at myjobscotland.gov.uk before you start applying. An incomplete profile is screened out before a human reads your application.",tip:"Set job alerts for: IT apprentice, digital apprentice, software development, cyber security, data analyst. Set notification to immediate — not weekly."},
    statement:{label:"Supporting Statement",content:"For public sector IT applications, the supporting statement is the most important element of your application. It is scored against the person specification.\n\nHow to write it:\n1. Print the person specification and highlight every Essential criterion\n2. For each criterion, write one paragraph of evidence using STAR\n3. Use the exact language from the person specification\n4. Address them in the order they appear\n5. Keep to 500–800 words maximum\n\nIT-specific person specification criteria you will frequently see:\n• Ability to communicate technical information to non-technical audiences\n• Experience of troubleshooting technical problems\n• Ability to work as part of a team\n• Commitment to learning and development\n• Knowledge of IT systems and software\n\nFor each: have a specific example ready. Commitment to learning means mention the Google certificate. Troubleshoot technical problems means the time you fixed your family's laptop, diagnosed a network issue, or solved a coding problem.",tip:"The supporting statement is a scored exam. Treat it like one. Address every Essential criterion with a specific example. Generic statements that could apply to any job score zero."},
    edi:{label:"EDI Questions",content:"Many Scottish public sector IT applications include Equality, Diversity and Inclusion questions.\n\nTypical questions:\n• Describe how you would ensure all colleagues feel included and valued in a team.\n• How would you adapt your communication when explaining technical issues to colleagues with varying IT knowledge?\n\nFor IT-specific EDI:\n• Accessibility: mention awareness of screen readers, alt text, colour contrast in web development\n• Communication: adapting technical explanations to different audiences — a core IT skill\n• Inclusive design: building products that work for all users\n\nStrong example answer for communication:\n'When explaining a technical issue to a non-technical colleague, I would avoid jargon and use everyday analogies — for example, explaining that RAM is like a desk and storage is like a filing cabinet. I would check understanding by asking them to summarise what they have understood, rather than just asking if they have any questions, which often produces a polite no even when confusion remains. I would follow up in writing so they have a reference to return to.'",tip:"Scotland's public sector has specific Equalities duties. Demonstrating awareness of inclusive practice — especially accessibility in digital services — signals genuine sector knowledge."},
  };
  const s=sections[section];
  return (
    <div>
      <PageHeader icon="🏛️" title="MyJobScotland Guide" subtitle="Scottish Government, councils and NHS IT roles — how to find them and write a winning application."/>
      <NavTabBar options={Object.entries(sections).map(([k,v])=>({id:k,label:v.label}))} active={section} onSelect={setSection}/>
      <Card>
        <p style={{color:TEAL,fontWeight:700,fontSize:13,margin:"0 0 10px",textTransform:"uppercase"}}>{s.label}</p>
        <p style={{color:"#444",fontSize:13,lineHeight:1.75,margin:"0 0 14px",whiteSpace:"pre-line"}}>{s.content}</p>
        <div style={{background:"#FFFBEB",borderLeft:`3px solid ${AMBER}`,borderRadius:8,padding:"9px 12px"}}>
          <p style={{color:"#92400E",fontSize:13,lineHeight:1.6,margin:0}}>💡 {s.tip}</p>
        </div>
      </Card>
      <p style={{color:NAVY,fontWeight:800,fontSize:12,textTransform:"uppercase",letterSpacing:0.5,margin:"16px 0 10px"}}>Supporting statement — weak vs strong</p>
      <ExampleToggle
        weak="I am applying for this IT apprenticeship because I am passionate about technology and want to start a career in IT. I am a quick learner and I work well in a team. I have always been interested in computers and I think I would be a good fit for this role."
        strong="I am applying for this IT Support Apprenticeship because I have developed a genuine interest in technical problem-solving through two years of self-directed learning. In response to the person specification criterion 'ability to troubleshoot technical problems systematically', I draw on my experience diagnosing a recurring Wi-Fi connectivity issue at home that had stumped our internet provider's helpdesk. I identified that the problem was MAC address filtering on the router rather than a broadband fault — resolving it by resetting the router's allowed device list. I documented the solution and shared it with the provider as feedback. I have also completed 60% of the Google IT Support Professional Certificate (in progress) which has formalised my understanding of networking, hardware and operating systems. I am actively building a portfolio of self-directed learning to demonstrate my capability beyond formal qualifications."
        weakLabel="Weak statement"
        strongLabel="Strong statement"
      />
    </div>
  );
}

function CVModule(){
  const [cohort,setCohort]=useState("school");
  const [reveal,setReveal]=useState(null);
  const cvs={
    school:{label:"School Leaver (16–18)",
      profile:{
        weak:"I love computers and gaming and I want to work in IT. I am a fast learner and I am good at problem solving. I think I would be a great addition to your team.",
        strong:"Motivated 17-year-old with a strong practical interest in IT and software development, developed through two years of self-directed coding and a school computer club where I supported 12 peers with HTML and Python basics. Achieved National 5 Computing (A) and Mathematics (B). Completed 40% of the Google IT Support Professional Certificate (in progress) and have a personal website built in HTML/CSS hosted on GitHub. Seeking an IT Support apprenticeship where I can develop technical skills alongside a qualified team, with a commitment to working towards CompTIA A+ during the apprenticeship."},
      experience:{
        weak:"I like fixing computers and have helped my family with IT problems. I also did computer club at school.",
        strong:"Computer Club Volunteer, Riverside Academy (Sept 2022–June 2024)\n• Supported 12 peers weekly with HTML, Python and basic troubleshooting, adapting explanations to different confidence levels\n• Proposed and built the club's first website (HTML/CSS), adopted permanently by the teacher as the club's online presence\n• Diagnosed and resolved 4 hardware issues during the year — including a faulty RAM module in a school laptop identified through systematic elimination\n\nHome IT Support (ongoing)\n• Set up home network including router configuration, parental controls and printer network sharing for family of 4\n• Diagnosed and removed a trojan malware infection from family laptop using Malwarebytes — documented the process on GitHub\n• Configured a Raspberry Pi as a home media server — learning Linux command line, SSH and file permissions"}},
    graduate:{label:"Graduate / College Leaver (18–24)",
      profile:{
        weak:"I have just finished my HNC in Computing and I am looking for a software development apprenticeship. I have studied programming and I am ready to start work.",
        strong:"HNC Computing distinction graduate with a specialism in software development, seeking a Digital Technology Modern Apprenticeship to develop professional skills alongside a strong academic foundation. Achieved a distinction in Software Development and Web Technologies modules. Completed a final-year project building a Flask-based inventory management system using Python and SQLite — deployed on Heroku and documented on GitHub. Google IT Support Professional Certificate (completed 2024). Confident with Python, HTML/CSS, JavaScript and basic SQL. Looking to join a team where I can contribute immediately while developing towards a Graduate Apprenticeship pathway."},
      experience:{
        weak:"I did projects at college as part of my course. I made a website and a database application. I got good grades.",
        strong:"Final Year Project: Inventory Management System (Jan–Apr 2025)\n• Built a full-stack web application using Python/Flask, SQLite and Bootstrap CSS — sole developer from specification to deployment\n• Implemented user authentication, CRUD operations and a reporting dashboard with Chart.js\n• Deployed on Heroku with continuous deployment via GitHub Actions\n• Awarded distinction — available at github.com/name/inventory-app\n\nIT Helpdesk Volunteer, Eastpark School (Sept 2023–June 2024)\n• Provided weekly technical support to 15 staff members — password resets, hardware issues, software installation and network connectivity\n• Reduced average ticket resolution time from 2 days to 4 hours by creating a self-service knowledge base\n• Introduced a simple ticketing system using Google Forms and Sheets, adopted permanently by the school"}},
    changer:{label:"Career Changer (25–29)",
      profile:{
        weak:"I have been working in retail for 6 years but I want to change to IT. I have always been good with computers and I think I would be good at this. I am willing to learn.",
        strong:"Experienced retail operations supervisor with 6 years of technical and process management experience, now making a deliberate transition into IT and digital technology. Independently completed the Google IT Support Professional Certificate (Coursera, 2024) and built a data dashboard in Power BI analysing department sales data — project documented on GitHub. Bring proven communication, problem-solving and documentation skills directly transferable to IT support and infrastructure roles. Committed to completing CompTIA A+ within the first year of the apprenticeship."},
      experience:{
        weak:"I worked in retail for 6 years and managed staff and did IT-related things like using the stock system.",
        strong:"Operations Supervisor, Morrison's — Edinburgh (Mar 2018–present)\n• Administered the store's inventory management system for 3,000+ SKUs — identified and corrected a recurring data entry error reducing stock discrepancy by 18%\n• First point of contact for till system failures and EPOS issues — resolved 80% of incidents without escalation by following documented troubleshooting procedures\n• Trained 14 new colleagues on digital systems, adapting explanations to varying confidence levels\n\nSelf-Directed IT Learning (2023–present)\n• Google IT Support Professional Certificate — completed (Coursera, 2024)\n• Built Power BI dashboard from 12 months of sales data — published to GitHub as portfolio project\n• Currently building a home lab: Raspberry Pi server running Linux, practising SSH, file permissions and basic networking"}}
  };
  const c=cvs[cohort];
  return (
    <div>
      <PageHeader icon="📄" title="CV Builder" subtitle="Three complete profiles — school leaver, graduate and career changer — each with weak and strong examples."/>
      <InfoBox text="For IT roles specifically: your GitHub URL and certifications (even in progress) should appear on your CV. These two additions alone differentiate an IT CV from a generic one." type="tip"/>
      <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
        {Object.entries(cvs).map(([k,v])=>(
          <button key={k} onClick={()=>{setCohort(k);setReveal(null);}} style={{background:cohort===k?NAVY:WHITE,color:cohort===k?WHITE:MID,border:`1px solid ${cohort===k?NAVY:"#E2E8F0"}`,borderRadius:10,padding:"10px 14px",cursor:"pointer",fontFamily:"inherit",flex:1,fontWeight:700,fontSize:12}}>
            {v.label.split(" ")[0]} {v.label.split(" ")[1]}
          </button>
        ))}
      </div>
      <p style={{color:NAVY,fontWeight:700,fontSize:13,margin:"0 0 10px",textTransform:"uppercase",letterSpacing:0.5}}>Personal Profile — {c.label}</p>
      <ExampleToggle weak={c.profile.weak} strong={c.profile.strong} weakLabel="Weak profile" strongLabel="Strong profile"/>
      <p style={{color:NAVY,fontWeight:700,fontSize:13,margin:"16px 0 10px",textTransform:"uppercase",letterSpacing:0.5}}>Work and Project Experience — {c.label}</p>
      <ExampleToggle weak={c.experience.weak} strong={c.experience.strong} weakLabel="Weak experience" strongLabel="Strong experience"/>
      <Card style={{marginTop:8}}>
        <p style={{color:TEAL,fontWeight:700,fontSize:12,margin:"0 0 10px",textTransform:"uppercase"}}>IT-specific CV checklist</p>
        {["GitHub URL included on CV (e.g. github.com/yourname)","Certifications listed under Education — even in progress","Personal profile names the specific pathway (Software Development, IT Support etc.)","Skills section includes specific technologies: languages, tools, operating systems","Any personal project included as an experience entry","Every experience bullet starts with an action verb","At least one bullet quantifies an outcome (number of users, % improvement, systems managed)","ATS keywords from the job advert appear in the CV verbatim","'I' used throughout — not 'we'","CV saved as PDF with a professional filename: Firstname_Lastname_CV.pdf"].map((item,i)=>(
          <div key={i} style={{display:"flex",gap:10,marginBottom:7,alignItems:"flex-start"}}>
            <div style={{width:18,height:18,border:`2px solid ${TEAL}`,borderRadius:4,flexShrink:0,marginTop:1}}/>
            <p style={{color:"#444",fontSize:13,lineHeight:1.5,margin:0}}>{item}</p>
          </div>
        ))}
      </Card>
    </div>
  );
}

const STAR_EXAMPLES=[
  {label:"Technical problem",question:"Tell me about a time you solved a technical problem.",
   weak:"I once fixed my mum's laptop when it was running slowly. I cleaned it up and it worked better.",
   good:"My family's laptop was running very slowly. I ran a virus scan and also checked the startup programs and removed several unnecessary ones. After that it ran much better.",
   strong:"My family's laptop had been running slowly for several weeks. Rather than just running a quick scan, I approached it systematically: first I checked Task Manager to identify which processes were consuming the most resources. I found a background application was consuming 40% of CPU continuously. I also noticed the hard drive was 94% full. I researched the application, confirmed it was unnecessary, uninstalled it and moved 20GB of family photos to an external drive. Boot time reduced from 4 minutes to 45 seconds. I documented the steps in a short guide I gave to my family and posted a version on my GitHub as a troubleshooting reference. The experience taught me that systematic diagnosis is faster than trying random fixes.",
   why:"The strong answer shows a diagnostic methodology, research, quantified outcome and learning captured in documentation. These are the habits of a good IT professional — not just someone who presses buttons."},
  {label:"Communication",question:"Describe a time you explained a technical concept to someone non-technical.",
   weak:"I helped my grandad set up his email. He found it confusing but I was patient with him.",
   good:"At school I helped a teacher understand why their presentation was not displaying correctly on the projector. I explained that the laptop and projector had different resolutions and showed them how to adjust the display settings.",
   strong:"During my school computer club volunteering, a teacher approached me about a recurring issue — their classroom laptop would not connect to the school's Wi-Fi after a Windows update. I diagnosed the issue as a corrupted network driver. Rather than just fixing it and leaving, I explained it using an analogy: 'Imagine the driver is a translator between Windows and the Wi-Fi card — the update installed a translator who speaks the wrong dialect. We just need to install the right version.' I then walked them through the Device Manager process step by step, watching as they completed each action themselves. Two weeks later the same teacher came back to say they had fixed the same issue on a colleague's machine using the same method.",
   why:"The strong answer demonstrates technical knowledge, the ability to create an accessible analogy, patient teaching, and a measurable outcome — the teacher could replicate the fix independently. This shows the candidate understands the difference between giving someone a fish and teaching them to fish."},
  {label:"Self-directed learning",question:"Tell me about a time you taught yourself something new.",
   weak:"I taught myself HTML from YouTube videos and built a small website. I enjoyed learning it.",
   good:"I decided to learn Python because I kept hearing it was important for data roles. I followed a free Codecademy course and built a simple script that automated a weekly task I had been doing manually in Excel.",
   strong:"When I decided to pursue an IT apprenticeship in data analytics, I identified that SQL was the most fundamental skill I lacked. I set myself a structured 4-week plan: week 1 watching the SQLite3 tutorial series on freeCodeCamp, weeks 2–3 building increasingly complex queries on a public dataset I downloaded from the Scottish Government's statistics portal (Scottish house prices 2020–2024), week 4 building a dashboard in Google Data Studio connected to my SQLite database. The project is on my GitHub. By the end I could write multi-table JOIN queries, aggregate functions and window functions. My HNC module leader commented on the project in my feedback. What I learned is that self-directed learning works best when it has a concrete output goal — not just 'learn SQL' but 'build this specific thing by this date'.",
   why:"This answer demonstrates structured self-direction, concrete tools, a quantified output, and genuine reflection on what made the learning effective. Using Scottish public data shows awareness of the Scottish context specifically."},
  {label:"Teamwork",question:"Describe a time you worked effectively as part of a team on a technical project.",
   weak:"At school we did a group project to build a website. We split the work between us and it worked out well.",
   good:"In my HNC, our team of 4 built a web application for our final project. I was responsible for the back-end code. We communicated through a group chat and met twice a week. We delivered on time.",
   strong:"In my HNC final project, our team of 4 was tasked with building a library management system. Within the first meeting I suggested we use GitHub for version control — none of the team had used it before, so I ran a 20-minute walkthrough. I took responsibility for the database design and API layer in Python/Flask. Midway through the project, one team member fell significantly behind due to personal circumstances. Rather than wait, I reorganised our remaining tasks — taking on the simpler front-end components myself and freeing others to support the struggling colleague on their more complex parts. We delivered the project two days early. The module leader specifically noted the codebase's organisation and documentation quality.",
   why:"This answer shows leadership without formal authority, technical breadth (both back-end and front-end), and genuine problem-solving when the team was under pressure. The GitHub initiative shows exactly the kind of professional instinct IT employers are looking for at entry level."},
];

function STARModule(){
  const [active,setActive]=useState(0);
  const [tier,setTier]=useState("strong");
  const ex=STAR_EXAMPLES[active];
  const tierCol={weak:RUST,good:AMBER,strong:GREEN};
  const tierBg={weak:"#FEF2F2",good:"#FFFBEB",strong:"#F0FDF4"};
  return (
    <div>
      <PageHeader icon="⭐" title="STAR Examples" subtitle="Four IT-specific worked examples — the scenarios that appear in real Digital Technology apprenticeship interviews."/>
      <InfoBox text="Use 'I' not 'we'. Your interviewer is assessing you. Describe specifically what YOU did and what difference YOUR actions made." type="warning"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
        {[{l:"S",w:"Situation",d:"Set the scene briefly."},{l:"T",w:"Task",d:"Your specific role."},{l:"A",w:"Action",d:"What YOU did. Use 'I'."},{l:"R",w:"Result",d:"What happened? Quantify. What did you learn?"}].map((item,i)=>(
          <div key={i} style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:10,padding:12}}>
            <div style={{width:30,height:30,borderRadius:6,background:BLUE,color:WHITE,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:16,marginBottom:6}}>{item.l}</div>
            <p style={{color:NAVY,fontWeight:700,fontSize:12,margin:"0 0 3px",textTransform:"uppercase"}}>{item.w}</p>
            <p style={{color:MID,fontSize:12,margin:0}}>{item.d}</p>
          </div>
        ))}
      </div>
      <NavTabBar options={STAR_EXAMPLES.map((e,i)=>({id:i,label:e.label}))} active={active} onSelect={(id)=>{setActive(id);setTier("strong");}}/>
      <Card><p style={{color:MID,fontSize:11,textTransform:"uppercase",margin:"0 0 5px"}}>Interview question</p><p style={{color:NAVY,fontWeight:800,fontSize:15,margin:0}}>"{ex.question}"</p></Card>
      <div style={{display:"flex",gap:6,marginBottom:12}}>
        {["weak","good","strong"].map(t=>(
          <button key={t} onClick={()=>setTier(t)} style={{flex:1,padding:"8px 4px",background:tier===t?tierCol[t]:WHITE,border:`2px solid ${tierCol[t]}`,color:tier===t?(t==="good"?NAVY:WHITE):tierCol[t],borderRadius:8,fontWeight:700,fontSize:11,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>
            {t==="weak"?"✗ Weak":t==="good"?"◎ Good":"✓ Strong"}
          </button>
        ))}
      </div>
      <div style={{background:tierBg[tier],borderLeft:`3px solid ${tierCol[tier]}`,borderRadius:10,padding:14,marginBottom:12}}>
        <p style={{color:tierCol[tier],fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 8px"}}>{tier==="weak"?"Weak answer":tier==="good"?"Good answer":"Strong answer"}</p>
        <p style={{color:"#333",fontSize:14,lineHeight:1.75,margin:0,fontStyle:"italic"}}>"{ex[tier]}"</p>
      </div>
      <div style={{background:"#EFF6FF",borderLeft:`3px solid ${BLUE}`,borderRadius:8,padding:12,marginBottom:16}}>
        <p style={{color:BLUE,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 4px"}}>Coach commentary</p>
        <p style={{color:"#1E3A8A",fontSize:13,lineHeight:1.65,margin:0}}>{ex.why}</p>
      </div>
    </div>
  );
}

const INTERVIEW_QS=[
  {q:"What is the difference between RAM and storage?",tip:"A technical baseline question. Many candidates give a vague answer. Be specific and use an analogy.",weak:"RAM is for running things and storage is for keeping files. RAM is faster.",strong:"RAM is temporary memory — it holds data the processor is actively working with right now. When you close an application or turn off the computer, that data is gone. Storage is permanent — it holds your files, operating system and applications even when the computer is off. A useful analogy: RAM is your desk — the larger it is, the more you can work on simultaneously. Storage is your filing cabinet — everything goes back in there when you are done."},
  {q:"What would you do if a colleague could not connect to the company Wi-Fi?",tip:"A first-line support scenario. Show systematic thinking — not just random fixes.",weak:"I would check that Wi-Fi was turned on and maybe restart their laptop.",strong:"I would approach it systematically. First I would ask: is this affecting just them or other devices too? That tells me immediately whether it is a device issue or a network issue. If just their device: I would check the Wi-Fi adapter is enabled, forget and rejoin the network, check whether a VPN is interfering, and if needed update or reinstall the network driver. If affecting multiple devices: I would check whether the router or access point needs restarting and escalate to the network team if so. I would document the steps taken and the resolution for the knowledge base."},
  {q:"What programming languages have you used and what did you build?",tip:"Be specific. Do not claim languages you cannot demonstrate. Employers will probe.",weak:"I know HTML and I have done some Python. I am still learning.",strong:"I have used HTML and CSS to build my personal portfolio website — it is live at github.com/myname. I have used Python to write a script that reads a CSV file of my monthly expenses, calculates totals by category and outputs a summary report. I am currently working through CS50x at Harvard on edX which covers C, Python and web development — I am 40% through. I would say Python is my strongest language at this stage, but I am actively building JavaScript knowledge because I want to move into full-stack development."},
  {q:"What is two-factor authentication and why does it matter?",tip:"A security awareness question relevant to all pathways. Show you understand why, not just what.",weak:"It is when you need a password and a code sent to your phone. It makes things more secure.",strong:"Two-factor authentication requires two separate forms of verification — typically something you know, like a password, and something you have, like a mobile phone that receives a one-time code. The reason it matters is that passwords alone are increasingly insufficient — they are stolen in data breaches, guessed through social engineering or bought on the dark web. Even if an attacker has your password, they cannot access the account without the second factor. For an organisation, enforcing 2FA on all accounts significantly reduces the risk of unauthorised access."},
  {q:"Tell me about a self-directed learning project you have worked on.",tip:"This is your GitHub and certification moment. Be specific about what you built, what tools you used, what you learned.",weak:"I do a lot of learning online. I watch YouTube tutorials and I have done some coding on my own.",strong:"Over the past three months I have been working through the Google IT Support Professional Certificate on Coursera — I have completed four of the five modules. Alongside that I built a home lab using a Raspberry Pi: I installed Linux, configured SSH access and set up a simple file server using Samba. I documented the whole process in a GitHub repository with a step-by-step README. The Raspberry Pi project specifically taught me more about Linux command line, file permissions and networking than any tutorial could because I had to solve real problems when things did not work as expected."},
  {q:"Why do you want to work in IT — and why this specific pathway?",tip:"The most important question. Do not say you like computers. Connect genuine interest to the specific role.",weak:"I have always been interested in computers and technology. I think IT is a growing sector with good job prospects.",strong:"I want to work in IT support specifically because I genuinely enjoy the problem-solving aspect — the moment when you identify what has gone wrong and fix it is satisfying in a way I do not find in other work. I have realised this through the informal IT support I have done for family and through my school computer club. I chose the support pathway rather than development because I want to build a broad technical foundation first — understanding how systems fit together — before specialising. I have specifically researched the progression from support to infrastructure or cyber and I know this apprenticeship provides the SVQ Level 6 that opens those doors."},
  {q:"What questions do you have for us?",tip:"Never say none. Have at least 3 questions. IT-specific questions signal genuine sector research.",weak:"No, I think you have covered everything. Thank you.",strong:"I have three. First — what is the balance between ticket-based reactive work and proactive projects in the first six months? I want to understand how apprentices are introduced to the team's wider work. Second — I noticed on your website that you are migrating to Microsoft Azure. Is that a project apprentices will have any exposure to? Third — what does the progression pathway from IT Support into infrastructure or cyber look like in this organisation? I am thinking about the long-term and I want to understand whether internal mobility is something the team supports."},
];

function InterviewModule(){
  const [current,setCurrent]=useState(0);
  const [reveal,setReveal]=useState(null);
  const q=INTERVIEW_QS[current];
  return (
    <div>
      <PageHeader icon="🎤" title="Interview Preparation" subtitle="Technical and competency questions — weak and strong answers, and what to ask the interviewer."/>
      <InfoBox text="IT interviews often include a mix of technical and competency questions. Not knowing the answer to a technical question is fine — how you reason through it matters more than having it memorised." type="info"/>
      <NavTabBar options={INTERVIEW_QS.map((_,i)=>({id:i,label:`Q${i+1}`}))} active={current} onSelect={(id)=>{setCurrent(id);setReveal(null);}}/>
      <Card>
        <p style={{color:MID,fontSize:11,textTransform:"uppercase",margin:"0 0 5px"}}>Interview question</p>
        <p style={{color:NAVY,fontWeight:800,fontSize:15,margin:"0 0 12px"}}>"{q.q}"</p>
        <div style={{background:"#EFF6FF",borderLeft:`3px solid ${TEAL}`,borderRadius:8,padding:"9px 11px"}}>
          <p style={{color:"#1A5276",fontSize:13,lineHeight:1.6,margin:0}}>💡 <strong>Coach tip:</strong> {q.tip}</p>
        </div>
      </Card>
      <div style={{display:"flex",gap:8,marginBottom:12}}>
        <button onClick={()=>setReveal(reveal==="strong"?null:"strong")} style={{flex:1,padding:10,background:reveal==="strong"?GREEN:WHITE,border:`2px solid ${GREEN}`,color:reveal==="strong"?WHITE:GREEN,borderRadius:8,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{reveal==="strong"?"Hide":"✓ Strong"}</button>
        <button onClick={()=>setReveal(reveal==="weak"?null:"weak")} style={{flex:1,padding:10,background:reveal==="weak"?RUST:WHITE,border:`2px solid ${RUST}`,color:reveal==="weak"?WHITE:RUST,borderRadius:8,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{reveal==="weak"?"Hide":"✗ Weak"}</button>
      </div>
      {reveal==="strong"&&<div style={{background:"#F0FDF4",borderLeft:`3px solid ${GREEN}`,borderRadius:10,padding:14,marginBottom:12}}><p style={{color:GREEN,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 8px"}}>Strong Answer</p><p style={{color:"#14532D",fontSize:14,lineHeight:1.7,margin:0}}>{q.strong}</p></div>}
      {reveal==="weak"&&<div style={{background:"#FEF2F2",borderLeft:`3px solid ${RUST}`,borderRadius:10,padding:14,marginBottom:12}}><p style={{color:RUST,fontWeight:700,fontSize:11,textTransform:"uppercase",margin:"0 0 8px"}}>Weak Answer</p><p style={{color:"#7F1D1D",fontSize:14,lineHeight:1.7,margin:0}}>{q.weak}</p></div>}
      <Card>
        <p style={{color:TEAL,fontWeight:700,fontSize:12,margin:"0 0 8px",textTransform:"uppercase"}}>🎤 Practise your answer</p>
        <textarea placeholder="Type your answer here..." rows={4} style={{width:"100%",background:GREY,border:"1px solid #E2E8F0",borderRadius:8,padding:12,color:NAVY,fontSize:13,fontFamily:"inherit",resize:"vertical",boxSizing:"border-box"}}/>
        <p style={{color:MID,fontSize:12,marginTop:8,marginBottom:0}}>💡 Paste into the AI Coach for feedback.</p>
      </Card>
    </div>
  );
}

function CoachModule(){
  const [messages,setMessages]=useState([{role:"assistant",content:"I am your TASS Digital and IT Coach.\n\nI can help you with:\n• Mock interviews — technical and competency questions for all five pathways\n• CV feedback — paste your draft and I will review it section by section\n• Technical knowledge — quiz me or ask me to explain a concept\n• GitHub portfolio advice — what to build, how to present it\n• Certification guidance — which cert to get first for your pathway\n• STAR answer building — share a real experience and I will structure it\n• Supporting statements for Scottish Government or council IT roles\n\nWhat would you like to work on?"}]);
  const [input,setInput]=useState("");
  const [loading,setLoading]=useState(false);
  const bottomRef=useRef(null);
  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[messages]);
  const PROMPTS=["Run a mock IT support interview","Give feedback on my CV","Quiz me on technical basics","What certifications for cyber security?","Help me build a STAR answer about a technical problem","How do I write a supporting statement for a Scottish Government IT role?"];

  async function send(){
    if(!input.trim()||loading)return;
    const userMsg=input.trim(); setInput("");
    const newMsgs=[...messages,{role:"user",content:userMsg}];
    setMessages(newMsgs); setLoading(true);
    try{
      const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        model:"claude-sonnet-4-5-20250929",max_tokens:1000,
        system:`You are the TASS Digital and IT Apprenticeship Coach — a direct, expert careers coach helping young people (16–29) in Scotland secure Digital Technology Modern Apprenticeships.

Your approach:
- Specific and direct — no vague encouragement. Give actual next steps.
- Scotland-specific: you know the Scottish Digital Technology MA framework (SCQF Level 6, five pathways: Software Development, Cyber Security, Data Analytics, IT Support, Infrastructure), the Graduate Apprenticeship in IT (SCQF Level 10), Skills Development Scotland, Scottish employers (CGI, Sopra Steria, Skyscanner, FanDuel, Scottish Government Digital, NHS NSS, Arnold Clark), Apprenticeships.scot, MyJobScotland.
- Technically credible: you know IT fundamentals (networking, hardware, software, security), programming concepts, version control (Git/GitHub), cloud basics (AWS, Azure), and can discuss all five pathway specialisms accurately.
- Certification knowledge: Google IT Support, Google Cybersecurity, CompTIA A+, Security+, Network+, CySA+, AWS Cloud Practitioner, AZ-900, Power BI PL-300, freeCodeCamp, CS50x.
- Portfolio guidance: you know what makes a good GitHub portfolio, what projects to suggest for each cohort, how to write a good README, and how to present GitHub at interview.

When running mock interviews:
- Ask one question at a time — mix technical and competency questions
- For technical questions: accept reasonable answers and push for more depth; do not accept vague ones
- After each answer: what was strong, what was missing, then show an improved version

When reviewing CVs:
- Check for: GitHub URL, certifications listed, specific technologies named, action verbs, quantification, pathway-specific language
- IT CVs must include technologies and tools — not just generic skills

Key things to reinforce:
- GitHub portfolio before applying for development roles
- At least one certification started before applying (even free/in progress is better than nothing)
- Systematic diagnostic thinking for support and infrastructure roles
- Scotland's Graduate Apprenticeship as a pathway to degree-level qualification while working

Keep responses mobile-friendly. Use short paragraphs and bullet points.`,
        messages:newMsgs.map(m=>({role:m.role,content:m.content}))
      })});
      const data=await res.json();
      const reply=data.content?.[0]?.text||"Connection issue — please try again.";
      setMessages([...newMsgs,{role:"assistant",content:reply}]);
    }catch{setMessages([...newMsgs,{role:"assistant",content:"Connection issue — please try again."}]);}
    setLoading(false);
  }

  return (
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 180px)",minHeight:480}}>
      <div style={{background:"#EFF6FF",borderLeft:`3px solid ${TEAL}`,borderRadius:8,padding:"9px 13px",marginBottom:10}}>
        <p style={{color:"#1A5276",fontSize:13,margin:0}}>💡 Ask anything — mock interviews, CV feedback, technical explanations, GitHub advice or certification guidance.</p>
      </div>
      <div style={{display:"flex",gap:6,marginBottom:10,overflowX:"auto",paddingBottom:4}}>
        {PROMPTS.map((p,i)=><button key={i} onClick={()=>setInput(p)} style={{background:TEAL+"15",border:`1px solid ${TEAL}40`,color:TEAL,borderRadius:99,padding:"5px 11px",whiteSpace:"nowrap",fontSize:11,fontWeight:600,cursor:"pointer",flexShrink:0,fontFamily:"inherit"}}>{p}</button>)}
      </div>
      <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:12,paddingRight:4,paddingBottom:8}}>
        {messages.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
            <div style={{maxWidth:"88%",padding:"10px 14px",borderRadius:m.role==="user"?"14px 14px 4px 14px":"14px 14px 14px 4px",background:m.role==="user"?NAVY:WHITE,color:m.role==="user"?WHITE:NAVY,fontSize:13,lineHeight:1.7,whiteSpace:"pre-wrap",border:m.role==="assistant"?"1px solid #E2E8F0":"none",boxShadow:m.role==="assistant"?"0 1px 4px rgba(0,0,0,0.06)":"none"}}>{m.content}</div>
          </div>
        ))}
        {loading&&<div style={{display:"flex",justifyContent:"flex-start"}}><div style={{background:WHITE,border:"1px solid #E2E8F0",borderRadius:"14px 14px 14px 4px",padding:"11px 15px",boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}><div style={{display:"flex",gap:4}}>{[0,1,2].map(i=><div key={i} style={{width:6,height:6,background:TEAL,borderRadius:99,animation:`b 1.2s ${i*0.2}s infinite`}}/>)}</div></div></div>}
        <div ref={bottomRef}/>
      </div>
      <div style={{display:"flex",gap:8,marginTop:10}}>
        <textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}} placeholder="Ask your coach anything..." rows={3} style={{flex:1,background:WHITE,border:"1px solid #E2E8F0",borderRadius:10,padding:"10px 13px",color:NAVY,fontSize:13,fontFamily:"inherit",resize:"none",minHeight:60,boxSizing:"border-box",lineHeight:1.65}}/>
        <button onClick={send} disabled={loading||!input.trim()} style={{background:input.trim()?TEAL:"#E2E8F0",border:"none",color:input.trim()?WHITE:"#999",borderRadius:10,padding:"0 16px",cursor:input.trim()?"pointer":"default",fontSize:20}}>↑</button>
      </div>
      <style>{`@keyframes b{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-6px)}}`}</style>
    </div>
  );
}

export default function TASSDigitalIT(){
  const [tab,setTab]=useState("home");
  const current=TABS.find(t=>t.id===tab);
  return (
    <div style={{fontFamily:"'Segoe UI', system-ui, sans-serif",background:GREY,minHeight:"100vh",color:NAVY}}>
      <style>{`* { box-sizing: border-box; } ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${GREY}; } ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 4px; } textarea:focus, button:focus { outline: 2px solid ${TEAL}; outline-offset: 2px; }`}</style>
      {tab!=="home"&&(
        <div style={{background:`linear-gradient(135deg, ${NAVY} 0%, #1A3060 100%)`,padding:"12px 16px",display:"flex",alignItems:"center",gap:12,position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}}>
          <TASSLogo size="sm" theme="dark"/>
          <div style={{width:1,height:32,background:"rgba(255,255,255,0.15)",margin:"0 4px"}}/>
          <div style={{flex:1}}>
            <div style={{color:"rgba(255,255,255,0.6)",fontWeight:700,fontSize:11,textTransform:"uppercase",letterSpacing:0.5}}>Digital and IT</div>
            <div style={{color:WHITE,fontSize:13,fontWeight:700,marginTop:2}}>{current?.icon} {current?.label}</div>
          </div>
          <button onClick={()=>setTab("home")} style={{
            display:"flex",flexDirection:"column",alignItems:"center",gap:2,
            background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",
            borderRadius:8,padding:"5px 10px",cursor:"pointer",flexShrink:0,fontFamily:"inherit",
          }}>
            <span style={{fontSize:14}}>⬅️</span>
            <span style={{color:"rgba(255,255,255,0.8)",fontSize:8,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,whiteSpace:"nowrap"}}>Module</span>
          </button>
          <a href="https://theapprenticeshipsuccesssystem.co.uk" style={{
            display:"flex",flexDirection:"column",alignItems:"center",gap:2,
            textDecoration:"none",background:"rgba(255,255,255,0.1)",
            border:"1px solid rgba(255,255,255,0.2)",borderRadius:8,padding:"5px 10px",flexShrink:0,
          }}>
            <span style={{fontSize:14}}>🏠</span>
            <span style={{color:"rgba(255,255,255,0.8)",fontSize:8,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,whiteSpace:"nowrap"}}>All Modules</span>
          </a>
        </div>
      )}
      <div style={{maxWidth:640,margin:"0 auto",padding:"20px 16px 110px"}}>
        {tab==="home"      &&<HomeModule setTab={setTab}/>}
        {tab==="sector"    &&<SectorModule/>}
        {tab==="pathways"  &&<PathwaysModule/>}
        {tab==="technical" &&<TechnicalModule/>}
        {tab==="certs"     &&<CertsModule/>}
        {tab==="github"    &&<GitHubModule/>}
        {tab==="apply"     &&<ApplyModule/>}
        {tab==="mjs"       &&<MJSModule/>}
        {tab==="cv"        &&<CVModule/>}
        {tab==="star"      &&<STARModule/>}
        {tab==="interview" &&<InterviewModule/>}
        {tab==="coach"     &&<CoachModule/>}
      </div>
      <div style={{position:"fixed",bottom:0,left:0,right:0,background:WHITE,borderTop:"1px solid #E2E8F0",display:"flex",justifyContent:"center",padding:"8px 2px 12px",zIndex:100,boxShadow:"0 -2px 12px rgba(0,0,0,0.06)"}}>
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,maxWidth:52,background:"none",border:"none",cursor:"pointer",padding:"5px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
            <div style={{fontSize:13,filter:tab===t.id?"none":"grayscale(1) opacity(0.3)"}}>{t.icon}</div>
            <div style={{fontSize:6,color:tab===t.id?TEAL:"#999",fontWeight:tab===t.id?800:400,textTransform:"uppercase",letterSpacing:"0.02em"}}>{t.label.substring(0,5)}</div>
            {tab===t.id&&<div style={{width:12,height:2,background:TEAL,borderRadius:2}}/>}
          </button>
        ))}
      </div>
    </div>
  );
}
