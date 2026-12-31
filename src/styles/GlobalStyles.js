
import { createGlobalStyle } from 'styled-components'

export default createGlobalStyle`
  :root {
    --green: #14492D;
    --deep: #0C2E1D;
    --yellow: #F2B81F;
    --soft: #F5F7F5;
    --ink: #17211B;
  }

  * {
    box-sizing: border-box;
    margin: 0;
  }

  body {
    font: 400 16px/1.6 Poppins, sans-serif;
    color: var(--ink);
    background: #fff;
  }

  h1, h2, h3 {
    font-family: 'Barlow Semi Condensed', sans-serif;
    color: var(--green);
    line-height: 1.15;
  }

  h1 {
    font-size: clamp(2.2rem, 6vw, 3.8rem);
  }

  h2 {
    font-size: 2rem;
    margin-bottom: 20px;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  /* Images des cartes produits */
  .card img {
    width: 100%;
    height: 190px;
    object-fit: contain;
    border-radius: 10px;
  }

  /* Images cliquables pour le zoom */
  img[data-zoom] {
    width: 100%;
    max-height: 75vh;
    aspect-ratio: 4 / 3;
    object-fit: contain;
    border-radius: 10px;
    cursor: zoom-in;
  }

  button, input, select {
    font: inherit;
  }

  input, select {
    min-height: 42px;
  }

  :focus-visible {
    outline: 3px solid var(--yellow);
    outline-offset: 2px;
  }

  .wrap {
    max-width: 1180px;
    margin: auto;
    padding: 48px 20px;
  }

  .soft {
    background: var(--soft);
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 40px;
    padding: 6px 14px;
    font-size: .88rem;
    border: 1px solid var(--green);
    border-radius: 8px;
    background: var(--green);
    color: #fff;
    cursor: pointer;
  }

  .btn.alt {
    background: #fff;
    color: var(--green);
  }

  .band {
    background: var(--green);
    color: #fff;
    text-align: center;
    font-weight: 600;
    font-size: clamp(1.1rem, 2.5vw, 1.6rem);
    padding: 18px 16px 28px;
    border-bottom: 5px solid var(--yellow);
    border-radius: 0 0 50% 50% / 0 0 22px 22px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
    margin-top: 14px;
  }

  .hero {
    display: grid;
    gap: 32px;
    align-items: center;
  }

  @media (min-width: 800px) {
    .hero {
      grid-template-columns: 1fr 1fr;
    }
  }

  .grid {
    display: grid;
    gap: 20px;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }

  html:has(dialog[open]) {
    overflow: hidden;
  }

  .card {
    background: #fff;
    border: 1px solid #e3e8e4;
    padding: 22px 14px 14px;
    clip-path: polygon(
      0 12px, 18% 12px, 23% 0, 77% 0,
      82% 12px, 100% 12px, 100% 100%, 0 100%
    );
  }

  /* ==================================
     CARTES DES CATÉGORIES DE LA HOME
  ================================== */

  .categories-section .grid {
    align-items: stretch;
  }

  .category-heading {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 18px 20px 12px;
}

.category-number {
  color: #b28a20;
  font-size: 0.8rem;
  font-weight: 700;
}

.category-heading h3 {
  margin: 0;
}

.category-content {
  padding: 15px 20px 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 10px;
}

@media (max-width: 600px) {
  .category-heading {
    padding: 18px 15px 12px;
  }

  .category-card > img {
    height: 160px;
  }

  .category-content {
    padding: 15px;
  }
}

  .category-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    background: #fff;
    border-radius: 14px;
    text-decoration: none;
    transition:
      transform 0.25s ease,
      box-shadow 0.25s ease;

      @media (max-width: 600px) {
  .category-card {
    display: flex;
    flex-direction: column;
  }

  .category-number {
    order: 1;
    padding: 12px 15px 0;
  }

  .category-card > img {
    order: 2;
    height: 160px;
  }

  .category-content {
    order: 3;
    padding: 15px;
  }
}
  }

  .category-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 28px rgba(12, 46, 29, 0.12);
  }

  .category-card > img {
    width: 100%;
    height: 190px;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  .category-card:hover > img {
    transform: scale(1.04);
  }

  .category-content {
    padding: 20px;
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 10px;
  }

  .category-number {
    color: #b28a20;
    font-size: 0.8rem;
    font-weight: 700;
  }

  .category-content h3 {
    margin: 0;
  }

  .category-content p {
    color: #66736a;
    font-size: 0.9rem;
    line-height: 1.6;
  }

  .category-link {
    color: var(--green);
    font-weight: 600;
    font-size: 0.85rem;
    margin-top: auto;
  }

  .category-link span {
    margin-left: 5px;
    transition: margin 0.2s ease;
  }

  .category-card:hover .category-link span {
    margin-left: 10px;
  }

  @media (max-width: 600px) {
    .category-card > img {
      height: 160px;
    }

    .category-content {
      padding: 15px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .category-card,
    .category-card > img,
    .category-link span {
      transition: none;
    }

    .category-card:hover {
      transform: none;
    }
  }

  .price {
    font-weight: 600;
    color: var(--green);
    font-size: 1.2rem;
  }

  s {
    color: #667;
    font-size: .9rem;
    margin-left: 8px;
  }

  .tabs {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding: 14px 0;
  }

  .tabs .btn {
    white-space: nowrap;
  }

  .field {
    width: 100%;
    padding: 8px 14px;
    border: 1px solid #cdd6cf;
    border-radius: 8px;
  }

  dialog {
    margin: auto;
    border: 0;
    border-radius: 14px;
    padding: 18px;
    width: min(720px, 94vw);
    max-height: 90dvh;
  }

  dialog::backdrop {
    background: #0c2e1d99;
    backdrop-filter: blur(6px);
  }

  dialog.zoom {
    width: 96vw;
    height: 94dvh;
    max-width: none;
    background: #000;
  }

  .zoom img {
    width: 100%;
    height: calc(100% - 54px);
    object-fit: contain;
    aspect-ratio: auto;
  }

  footer {
    background: var(--deep);
    color: #fff;
  }

  footer h3 {
    color: var(--yellow);
  }

  footer a, footer p {
    display: flex;
    gap: 8px;
    align-items: center;
    padding: 5px 0;
  }

  @media (max-width: 600px) {
  .category-heading {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .category-number {
    order: 1;
  }

  .category-heading h3 {
    order: 2;
  }

  .category-card > img {
    order: 3;
  }

  .category-content {
    order: 4;
  }
}
`


