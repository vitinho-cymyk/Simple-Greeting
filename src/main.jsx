import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Download, Upload, Vote, Sparkles, Crown, Flame } from 'lucide-react';
import './style.css';

const initial = [
  { name: 'MANU GAVASSI', short: 'MANU', color: '#e879a8', image: '' },
  { name: 'FELIPE PRIOR', short: 'PRIOR', color: '#f5a623', image: '' },
  { name: 'ANA PAULA RENAULT', short: 'ANA PAULA', color: '#8c9eff', image: '' }
];

function App() {
  const [people, setPeople] = useState(initial);
  const [headline, setHeadline] = useState('O PAREDÃO');
  const [edition, setEdition] = useState('BBB 20 • O PAREDÃO HISTÓRICO');
  const [votes, setVotes] = useState([0, 0, 0]);
  const inputs = useRef([]);

  function updatePerson(index, patch) {
    setPeople(current => current.map((person, i) => i === index ? { ...person, ...patch } : person));
  }
  function upload(index, event) {
    const file = event.target.files?.[0];
    if (file) updatePerson(index, { image: URL.createObjectURL(file) });
  }
  function download() {
    const canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
    bg.addColorStop(0, '#080911'); bg.addColorStop(.52, '#171326'); bg.addColorStop(1, '#080911');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1350);
    ctx.strokeStyle = '#ffffff20'; ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(540, 520, 160 + i * 70, 0, Math.PI * 2); ctx.stroke(); }
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f6c95d'; ctx.font = 'bold 30px Arial'; ctx.fillText(edition.toUpperCase(), 540, 100);
    ctx.fillStyle = '#fff'; ctx.font = '900 112px Arial'; ctx.fillText(headline.toUpperCase(), 540, 235);
    ctx.fillStyle = '#f6c95d'; ctx.font = 'bold 30px Arial'; ctx.fillText('QUEM VOCÊ QUER QUE FIQUE?', 540, 300);
    const positions = [190, 540, 890];
    people.forEach((p, i) => {
      const x = positions[i], y = 620;
      if (p.image) {
        const img = new Image();
        img.src = p.image;
        try { ctx.save(); ctx.beginPath(); ctx.arc(x, y - 70, 145, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(img, x - 145, y - 215, 290, 290); ctx.restore(); } catch {}
      } else {
        ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(x, y - 70, 145, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#111'; ctx.font = '900 50px Arial'; ctx.fillText(p.short, x, y - 55);
      }
      ctx.strokeStyle = p.color; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(x, y - 70, 151, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '900 38px Arial'; ctx.fillText(p.name, x, 835);
      ctx.fillStyle = p.color; ctx.font = 'bold 25px Arial'; ctx.fillText('VOTE AGORA', x, 890);
    });
    ctx.fillStyle = '#f6c95d'; ctx.fillRect(110, 1010, 860, 5);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 31px Arial'; ctx.fillText('BBB • PAREDÃO TRIPLO', 540, 1090);
    ctx.font = '22px Arial'; ctx.fillStyle = '#aaa'; ctx.fillText('ARTE DE FÃ • EDIÇÃO ESPECIAL', 540, 1160);
    const a = document.createElement('a'); a.download = 'paredao-manu-prior-ana-paula.png'; a.href = canvas.toDataURL('image/png'); a.click();
  }

  return <main className="site">
    <header className="nav"><a className="logo" href="#"><span className="logo-mark"><Flame size={19}/></span> PAREDÃO <b>BBB</b></a><span className="nav-note">EDIÇÃO ESPECIAL • BBB 20</span></header>
    <section className="hero"><div className="eyebrow"><Sparkles size={15}/> UM PAREDÃO PARA A HISTÓRIA</div><h1>TRÊS NOMES.<br/><em>UMA DECISÃO.</em></h1><p>Manu Gavassi, Prior e Ana Paula Renault no mesmo pôster. Personalize as fotos e crie sua arte de fã.</p></section>
    <section className="content">
      <div className="controls">
        <div className="section-title"><span>01 / PERSONALIZE</span><h2>Monte seu pôster</h2></div>
        <label className="field">TÍTULO DO PAREDÃO<input value={headline} onChange={e=>setHeadline(e.target.value)} maxLength={24}/></label>
        <label className="field">EDIÇÃO / SUBTÍTULO<input value={edition} onChange={e=>setEdition(e.target.value)} maxLength={42}/></label>
        <div className="section-title people-title"><span>02 / PARTICIPANTES</span><h2>Fotos e nomes</h2></div>
        {people.map((person, i) => <div className="person-edit" key={person.short}>
          <div className="person-dot" style={{background:person.color}}>{i+1}</div>
          <div className="person-fields"><input aria-label={'Nome '+person.short} value={person.name} onChange={e=>updatePerson(i,{name:e.target.value.toUpperCase()})}/><button className="upload" onClick={()=>inputs.current[i]?.click()}><Upload size={15}/>{person.image?'Trocar foto':'Enviar foto'}</button><input ref={el=>inputs.current[i]=el} type="file" accept="image/*" hidden onChange={e=>upload(i,e)}/></div>
        </div>)}
        <button className="download" onClick={download}><Download size={18}/> BAIXAR PÔSTER EM PNG</button>
        <p className="hint">Formato 1080 × 1350 px • As fotos são escolhidas por você.</p>
      </div>
      <div className="preview-area"><div className="preview-label"><span>03 / PRÉVIA AO VIVO</span><span className="live">● AO VIVO</span></div>
        <div className="poster">
          <div className="poster-glow"/>
          <div className="poster-head"><span>{edition || 'BBB • EDIÇÃO ESPECIAL'}</span><div className="star">✦</div><h2>{headline || 'O PAREDÃO'}</h2><p>QUEM VOCÊ QUER QUE FIQUE?</p></div>
          <div className="contestants">{people.map((p,i)=><div className="contestant" key={p.short}>
            <div className="portrait" style={{'--person-color':p.color}}>{p.image?<img src={p.image} alt={p.name}/>:<div className="placeholder"><span>{p.short}</span><small>ADICIONE A FOTO</small></div>}<span className="number">0{i+1}</span></div>
            <h3>{p.name}</h3><div className="candidate-tag">NO PAREDÃO</div>
          </div>)}</div>
          <div className="poster-foot"><Crown size={17}/> BBB • PAREDÃO TRIPLO <span>✦</span></div>
        </div>
        <div className="preview-tip">Envie uma foto para cada participante e veja o pôster ganhar vida.</div>
      </div>
    </section>
    <footer>PROJETO DE FÃ • SEM VÍNCULO OFICIAL COM O BIG BROTHER BRASIL</footer>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
