import React from 'react';
import heroImg from '../assets/hero.png';
import { formatDecimal } from '../utils/formatters';

interface Props {
  totalGols: number;
  totalJogos: number;
  mediaGeral: number;
}

export const HeroSection: React.FC<Props> = ({ totalGols, totalJogos, mediaGeral }) => {
  return (
    <section className="hero">
      <div className="hero-grid"></div>
      <div className="hero-num display">9</div>
      <div className="hero-inner">
        <div>
          <div className="eyebrow">Kings League · Brasil</div>
          <h1 className="hero-name display">Kelvin<br />Oliveira <span className="k9">"K9"</span></h1>
          <p className="hero-sub">
            Presidente e Artilheiro do G3X FC, Kelvin Oliveira é o melhor jogador da história da Kings League, com uma carreira repleta de conquistas e recordes. Sua habilidade em campo e liderança fora dele o tornam uma figura icônica no cenário do futebol da grama preta.
          </p>
           <div className="hero-tags vertical">
            <span className="tag gold">Eleito o "Coroa de Ouro", melhor jogador do mundo na temporada 2025-26</span>
            <span className="tag gold">Campeão mundial de clubes pelo G3X na Kings World Cup Clubs</span>
            <span className="tag gold">Bi-campeão do mundo com a seleção brasileira na Kings World Cup Nations</span>
          </div>
          <div className="hero-tags">
            <span className="tag"><b>{totalGols}</b> gols na KL</span>
            <span className="tag"><b>{totalJogos}</b> jogos disputados</span>
            <span className="tag"><b>{formatDecimal(mediaGeral)}</b> média geral</span>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImg} alt="Kelvin Oliveira" />
        </div>
      </div>
      <div className="scroll-cue"><div className="line"></div>ROLE PARA OS NÚMEROS</div>
    </section>
  );
};