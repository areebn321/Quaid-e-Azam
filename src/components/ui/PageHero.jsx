export default function PageHero({ eyebrow,title,description,children }) {
  return (
    <header className="page-hero museum-texture" style={{position:"relative",overflow:"hidden"}}>
      <div aria-hidden="true" style={{position:"absolute",right:"-120px",top:"80px",width:"420px",height:"420px",border:"1px solid var(--line)",borderRadius:"50%",opacity:.42}} />
      <div className="container-wide" style={{display:"grid",gridTemplateColumns:"1.35fr .65fr",gap:"50px",alignItems:"end"}}>
        <div>
          <div className="eyebrow" style={{marginBottom:18}}>{eyebrow}</div>
          <h1 className="serif" style={{fontSize:"clamp(48px,7vw,92px)",lineHeight:.94,letterSpacing:"-0.045em",margin:0,maxWidth:900}}>{title}</h1>
          {description && <p style={{maxWidth:680,fontSize:"clamp(17px,2vw,21px)",lineHeight:1.7,color:"var(--muted)",margin:"24px 0 0"}}>{description}</p>}
        </div>
        {children}
      </div>
      <style>{`@media(max-width:760px){.page-hero .container-wide{grid-template-columns:1fr!important}}`}</style>
    </header>
  );
}
