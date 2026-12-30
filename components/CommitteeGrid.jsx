"use client";
import {useEffect,useState} from "react";
import {useSearchParams} from "next/navigation";
import {Download,X,User,GraduationCap} from "lucide-react";
import {committees} from "@/lib/data";
import Reveal from "@/components/Reveal";
import CommitteeTile from "@/components/CommitteeTile";
import {iconFor} from "@/components/committeeIcons";

export default function CommitteeGrid(){
 const q=useSearchParams().get("c");
 const [sel,setSel]=useState(null);
 const [showComingSoon, setShowComingSoon] = useState(false);
 const [isDiesIrae, setIsDiesIrae] = useState(false);

useEffect(() => {
  document.documentElement.classList.toggle("dies-irae-mode", isDiesIrae);
  return () => document.documentElement.classList.remove("dies-irae-mode");
}, [isDiesIrae]);

const closeModal = () => {
  if (sel?.id === "flagcom") setIsDiesIrae(false);
  setSel(null);
};
 const handleViewDetails = (c) => {
  if (c.id === "bestofbest") {
    setShowComingSoon(c.id);
  } else {
    setSel(c);
  }
};
 useEffect(() => {
  if (q === "bestofbest") {
    setShowComingSoon(q);
    setSel(null);
  } else {
    setSel(committees.find(c => c.id === q) || null);
  }
}, [q]);
 useEffect(()=>{const f=e=>{if(e.key==="Escape"){setSel(null);setIsDiesIrae(false);}};addEventListener("keydown",f);return()=>removeEventListener("keydown",f)},[]);
 const SelIcon=sel?iconFor(sel):null;
 return(<>
  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
   {committees.map((c,i)=>(
    <Reveal key={c.id} delay={(i%4)*90}>
     <CommitteeTile committee={c} onViewDetails={handleViewDetails} onReveal={(id) => setIsDiesIrae(id === "flagcom")} isDiesIrae={isDiesIrae}/>
    </Reveal>
   ))}
  </div>
  {sel&&<div className="fixed inset-0 z-[60] flex items-end justify-center anim-fade bg-ink-900/80 p-0 sm:items-center sm:p-4" onClick={closeModal} role="dialog" aria-modal="true">
   <div onClick={e=>e.stopPropagation()} className="anim-sheet max-h-[92vh] w-full max-w-2xl overflow-y-auto border-2 border-gold bg-paper">
    <div className="kasavu-band"/>
    <div className="p-6 sm:p-8">
     <div className="relative">
      <button aria-label="Close" onClick={closeModal} className="absolute right-0 top-0 rounded-sm border-2 border-ink/20 p-1.5 transition hover:bg-ink/5"><X size={18}/></button>
      <div className="flex items-start gap-4 pr-10">
       <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-gold bg-ink text-gold-light"><SelIcon size={28} strokeWidth={1.6}/></div>
       <div><h2 className="text-3xl font-bold">{sel.abbr}</h2><p className="text-ink/70">{sel.name}</p>
        <p className="label-mono mt-1 inline-flex items-center gap-1.5 border border-ink/20 px-2 py-1"><GraduationCap size={13} className="text-stamp"/>{sel.level}</p></div>
      </div>
     </div>
     <h3 className="label-mono mt-6 text-stamp">Agenda</h3><p className="mt-1 text-sm leading-relaxed">{sel.agenda}</p>
     <h3 className="label-mono mt-6 text-stamp">Executive Board</h3>
     
      <div className="mt-3 flex flex-wrap justify-center gap-4">
        {sel.board.map((member, i) => {
          const name = typeof member === "string" ? member : member.name;
          const photo = typeof member === "string" ? null : member.photo;
          const role = (typeof member === "object" && member.role) || "";

          return (
            <div
              key={i}
              className="w-[calc(33.333%_-_0.75rem)] min-w-[90px] text-center"
            >
              {photo ? (
                <div className="mx-auto h-16 w-16 overflow-hidden rounded-full border-2 border-gold bg-paper-dark">
                  <img
                    src={photo}
                    alt={name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-gold bg-paper-dark text-ink/40">
                  <User size={26} />
                </div>
              )}
              {role && (
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-stamp">
                  {role}
                </p>
              )}
              <p className={role ? "mt-0.5 text-sm italic" : "mt-2 text-sm italic"}>
                {name}
              </p>
            </div>
          );
        })}
      </div>
     
<div className="mt-8 grid gap-3">
  <a href="#" className="btn-gold"><Download size={18}/>Background Guide</a>
</div>
    </div>
   </div></div>}
{showComingSoon && (
  <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-900/80 p-4 backdrop-blur-sm transition-opacity">
    <div className="relative w-full max-w-sm border-2 border-gold-light bg-paper p-8 text-center shadow-2xl">
      <h3 className="mb-3 font-serif text-3xl font-bold text-gold-light">
  {showComingSoon === "flagcom" ? "Committee X" : "Coming Soon!"}
</h3>
      <img 
            src="/images/popup.jpeg" 
            alt="Coming Soon Surprise" 
            className="mx-auto mb-4 h-48 w-auto object-contain drop-shadow-lg" 
          />
      <p className="mb-6 leading-relaxed text-ink/80">
  {showComingSoon === "flagcom" 
    ? "The agenda and details of Committee X will be revealed closer to the conference."
    : "👀?"}
</p>
      <button 
        onClick={() => setShowComingSoon(false)}
        className="border border-ink bg-ink px-6 py-2 font-mono text-sm font-semibold tracking-widest text-paper transition-colors hover:bg-paper hover:text-ink"
      >
        CLOSE
      </button>
    </div>
  </div>
)}
 </>);
}

