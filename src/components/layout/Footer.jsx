"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const navigate=(id)=>document.getElementById(id)?.scrollIntoView({behavior:"smooth",block:"start"});
  const linkStyle={display:"block",margin:"10px 0",color:"var(--muted)"};
  return (
    <footer id="footer" className="museum-texture" style={{borderTop:"1px solid var(--line)",background:"var(--surface-strong)",padding:"72px 0 28px"}}>
      <div className="container-wide">
        <div style={{display:"grid",gridTemplateColumns:"1.5fr 1fr 1fr 1fr",gap:"40px"}}>
          <div>
            <div className="serif" style={{fontSize:22,letterSpacing:"0.08em",marginBottom:16}}>JINNAH LEGACY</div>
            <p style={{color:"var(--muted)",lineHeight:1.8,maxWidth:330}}>Dedicated to the life, vision, and enduring legacy of Quaid-e-Azam Muhammad Ali Jinnah.</p>
          </div>
          <div><div className="eyebrow" style={{marginBottom:18}}>Explore</div>
            {[["Biography","biography"],["Timeline","timeline"],["Movement","movement"],["Speeches","speeches"]].map(([l,id])=><a key={id} href={`#${id}`} onClick={(e)=>{e.preventDefault();navigate(id)}} style={linkStyle}>{l}</a>)}
          </div>
          <div><div className="eyebrow" style={{marginBottom:18}}>Archive</div>
            {[["Gallery","gallery"],["Documents","archives"],["Vision","vision"],["Legacy","legacy"]].map(([l,id])=><a key={id} href={`#${id}`} onClick={(e)=>{e.preventDefault();navigate(id)}} style={linkStyle}>{l}</a>)}
          </div>
          <div><div className="eyebrow" style={{marginBottom:18}}>Authoritative sources</div>
            <a className="source-link" href="https://fromjinnahtoquaid.gov.pk/" target="_blank" rel="noopener noreferrer" style={{display:"block",margin:"12px 0"}}>Quaid-i-Azam Academy</a>
            <a className="source-link" href="https://pid.gov.pk/site/profile/1" target="_blank" rel="noopener noreferrer" style={{display:"block",margin:"12px 0"}}>Government of Pakistan</a>
            <a className="source-link" href="https://na.gov.pk/en/content.php?id=74" target="_blank" rel="noopener noreferrer" style={{display:"block",margin:"12px 0"}}>National Assembly</a>
          </div>
        </div>
        <div style={{marginTop:48,paddingTop:24,borderTop:"1px solid var(--line)",display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:"20px",color:"var(--muted)",fontSize:13}}>
          <span>Educational digital archive · <a href="#competition" onClick={(e)=>{e.preventDefault();navigate("competition")}} className="source-link">Build for Quaid</a></span>
          <button className="focus-ring" onClick={()=>navigate("home")} aria-label="Back to top" style={{width:42,height:42,border:"1px solid var(--line)",borderRadius:"50%",display:"grid",placeItems:"center",color:"var(--ink)",background:"var(--surface)"}}><ArrowUp size={17}/></button>
        </div>
      </div>
      <style>{`@media(max-width:800px){footer .container-wide>div:first-child{grid-template-columns:1fr 1fr!important}@media(max-width:520px){footer .container-wide>div:first-child{grid-template-columns:1fr!important}}`}</style>
    </footer>
  );
}
