import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Download, ImagePlus, Music2, CalendarDays, MapPin, Sparkles, Zap, Type, Palette } from 'lucide-react';
import './style.css';

function App() {
  const [title, setTitle] = useState('NOITE DE PAREDÃO');
  const [subtitle, setSubtitle] = useState('A FESTA VAI TREMER!');
  const [dj, setDj] = useState('DJ VITINHO');
  const [date, setDate] = useState('SÁBADO • 22H');
  const [place, setPlace] = useState('LOCAL DO EVENTO');
  const [accent, setAccent] = useState('#ff3b30');
  const [photo, setPhoto] = useState('');
  const fileRef = useRef(null);

  const themes = [{label:'Fogo',color:'#ff3b30'},{label:'Elétrico',color:'#a855f7'},{label:'Dourado',color:'#f5b82e'},{label:'Neon',color:'#06d6d6'}];
  function upload(e) { const file=e.target.files && e.target.files[0]; if(file) setPhoto(URL.createObjectURL(file)); }

  function download() {
    const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
    canvas.width=1080; canvas.height=1350;
    const bg=ctx.createLinearGradient(0,0,1080,1350); bg.addColorStop(0,'#09090b'); bg.addColorStop(1,'#241018');
    ctx.fillStyle=bg; ctx.fillRect(0,0,1080,1350);
    ctx.fillStyle=accent; ctx.globalAlpha=.18;
    for(let i=0;i<12;i++){ctx.beginPath();ctx.arc((i*173)%1080,(i*251)%1350,120,0,Math.PI*2);ctx.fill();}
    ctx.globalAlpha=1;
    const draw=()=>{ctx.textAlign='center';ctx.shadowColor=accent;ctx.shadowBlur=35;ctx.fillStyle='#fff';ctx.font='900 46px Arial';ctx.fillText('★ EVENTO ESPECIAL ★',540,170);ctx.fillStyle=accent;ctx.font='900 112px Impact,Arial';wrap(ctx,title.toUpperCase(),540,420,930,115);ctx.shadowBlur=15;ctx.fillStyle='#fff';ctx.font='900 48px Arial';ctx.fillText(subtitle.toUpperCase(),540,720);ctx.fillStyle=accent;ctx.font='900 78px Impact,Arial';ctx.fillText(dj.toUpperCase(),540,930);ctx.fillStyle='#fff';ctx.font='bold 42px Arial';ctx.fillText(date.toUpperCase(),540,1080);ctx.font='bold 34px Arial';ctx.fillText(place.toUpperCase(),540,1160);ctx.shadowBlur=0;ctx.fillStyle=accent;ctx.fillRect(100,1220,880,8);ctx.fillStyle='#fff';ctx.font='bold 25px Arial';ctx.fillText('PREPARE-SE PARA UMA NOITE INESQUECÍVEL',540,1285);const a=document.createElement('a');a.download='arte-paredao.png';a.href=canvas.toDataURL('image/png');a.click();};
    if(photo){const img=new Image();img.onload=()=>{ctx.save();ctx.globalAlpha=.5;ctx.drawImage(img,0,0,1080,1350);ctx.restore();draw();};img.src=photo;}else draw();
    function wrap(c,text,x,y,max,line){let row='',yy=y;for(const word of text.split(' ')){const test=row+word+' ';if(c.measureText(test).width>max&&row){c.fillText(row.trim(),x,yy);row=word+' ';yy+=line;}else row=test;}c.fillText(row.trim(),x,yy);}
  }

  return <main className="app">
    <header className="topbar"><a className="brand" href="#"><span className="brand-icon"><Zap size={19}/></span>PAREDÃO<span className="brand-light">STUDIO</span></a><span className="top-tag">CRIADOR DE ARTES</span></header>
    <section className="intro"><div className="eyebrow"><Sparkles size={15}/> SUA FESTA, SUA IDENTIDADE</div><h1>Faça barulho.<br/><em>Crie sua arte.</em></h1><p>Monte um flyer de paredão com a sua cara e baixe pronto para compartilhar.</p></section>
    <section className="workspace">
      <div className="editor panel"><div className="panel-head"><div><span className="step">01 / PERSONALIZE</span><h2>Dados do evento</h2></div><span className="live-dot">AO VIVO</span></div>
        <label className="field"><span><Type size={14}/> TÍTULO PRINCIPAL</span><input value={title} onChange={e=>setTitle(e.target.value)} maxLength={34}/></label>
        <label className="field"><span>CHAMADA</span><input value={subtitle} onChange={e=>setSubtitle(e.target.value)} maxLength={42}/></label>
        <label className="field"><span><Music2 size={14}/> DJ / ATRAÇÃO</span><input value={dj} onChange={e=>setDj(e.target.value)} maxLength={26}/></label>
        <div className="two-fields"><label className="field"><span><CalendarDays size={14}/> DATA</span><input value={date} onChange={e=>setDate(e.target.value)} maxLength={24}/></label><label className="field"><span><MapPin size={14}/> LOCAL</span><input value={place} onChange={e=>setPlace(e.target.value)} maxLength={24}/></label></div>
        <div className="field"><span><Palette size={14}/> IDENTIDADE DE COR</span><div className="swatches">{themes.map(t=><button key={t.label} className={'swatch '+(accent===t.color?'selected':'')} style={{'--swatch':t.color}} onClick={()=>setAccent(t.color)} title={t.label} aria-label={t.label}/>)}</div></div>
        <div className="field"><span>IMAGEM DE FUNDO (OPCIONAL)</span><button className="upload" onClick={()=>fileRef.current?.click()}><ImagePlus size={17}/>{photo?'Trocar imagem':'Adicionar sua imagem'}<small>JPG ou PNG</small></button><input ref={fileRef} type="file" accept="image/*" hidden onChange={upload}/></div>
        <button className="download" onClick={download}><Download size={18}/> BAIXAR ARTE EM PNG</button><p className="hint">A arte é exportada em alta resolução (1080 × 1350 px).</p>
      </div>
      <div className="preview-wrap"><div className="preview-heading"><div><span className="step">02 / PRÉVIA</span><h2>Sua arte</h2></div><span className="format">4:5 • INSTAGRAM</span></div>
        <div className="poster" style={{'--accent':accent,backgroundImage:photo?'linear-gradient(180deg,rgba(5,5,8,.35),rgba(5,5,8,.88)),url("'+photo+'")':undefined}}>
          <div className="poster-grain"/><div className="poster-top"><span>★ EVENTO ESPECIAL ★</span><span className="poster-line"/></div>
          <div className="poster-main"><div className="poster-kicker">PREPARE O CORAÇÃO</div><h3>{title||'SEU EVENTO'}</h3><div className="poster-sub">{subtitle||'A FESTA VAI TREMER!'}</div></div>
          <div className="poster-bottom"><div className="dj-label">ATRAÇÃO CONFIRMADA</div><div className="dj-name">{dj||'SEU DJ'}</div><div className="poster-info"><span><CalendarDays size={14}/>{date||'DATA'}</span><span><MapPin size={14}/>{place||'LOCAL'}</span></div><div className="poster-footer">SOM NO TALO • ENERGIA LÁ EM CIMA</div></div>
        </div><div className="preview-note"><Sparkles size={15}/> A prévia atualiza enquanto você edita.</div>
      </div>
    </section><footer>FEITO PRA QUEM GOSTA DE SOM ALTO. <span>© PAREDÃO STUDIO</span></footer>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);