import styled from 'styled-components'

export const Page = styled.div`
  width: 100%;
  overflow: hidden;
`

export const Eyebrow = styled.span`
  display: inline-block;
  color: #b28a20;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 13px;
`

/* HERO */

export const Hero = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 55px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 75px 30px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 25px;
    padding: 45px 20px;
  }
`

export const HeroContent = styled.div`
  h1 {
    color: #14492d;
    font-size: clamp(2.2rem, 5vw, 3.7rem);
    line-height: 1.12;
    margin: 0 0 20px;
  }

  p {
    color: #66736a;
    line-height: 1.8;
    max-width: 540px;
    margin: 0;
  }
`

export const HeroImage = styled.div`
  overflow: hidden;
  border-radius: 18px;
  background: #f5f7f5;

  img {
    display: block;
    width: 100%;
    height: 390px;
    object-fit: cover;
  }

  @media (max-width: 700px) {
    img {
      height: 250px;
    }
  }
`

/* SECTIONS IMAGE + TEXTE */

export const SplitSection = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  grid-template-areas: ${({ $imageRight }) =>
    $imageRight ? '"content image"' : '"image content"'};
  align-items: center;
  gap: 65px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 65px 30px;

  & > div:first-child {
    grid-area: image;
  }

  & > div:last-child {
    grid-area: content;
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    grid-template-areas: ${({ $mobileImageFirst }) =>
      $mobileImageFirst
        ? '"image" "content"'
        : '"content" "image"'};
    gap: 25px;
    padding: 42px 20px;
  }
`

export const SplitImage = styled.div`
  overflow: hidden;
  border-radius: 16px;
  background: #f5f7f5;

  img {
    display: block;
    width: 100%;
    height: 390px;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  &:hover img {
    transform: scale(1.04);
  }

  @media (max-width: 700px) {
    img {
      height: 260px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    img {
      transition: none;
    }

    &:hover img {
      transform: none;
    }
  }
`

export const SplitContent = styled.div`
  min-width: 0;

  h2 {
    color: #14492d;
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    line-height: 1.2;
    margin: 0 0 18px;
  }

  > p {
    color: #66736a;
    font-size: 0.97rem;
    line-height: 1.85;
    margin: 0 0 14px;
  }

  h3 {
    color: #17211b;
    font-size: 1.2rem;
    margin: 0 0 5px;
  }
`

export const SectionNumber = styled.span`
  display: block;
  color: #b28a20;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 15px;
`

/* FONDATEUR */

export const Role = styled.p`
  color: #b28a20 !important;
  font-size: 0.9rem !important;
  font-weight: 600;
  margin-bottom: 18px !important;
`

export const Qualifications = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 22px;

  span {
    padding: 9px 12px;
    border-radius: 7px;
    background: #f1f5f1;
    color: #14492d;
    font-size: 0.8rem;
    font-weight: 600;
  }
`

/* VALEURS */

export const ValuesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 25px;
`

export const ValueItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 15px;

  > span {
    color: #b28a20;
    font-weight: 700;
    font-size: 0.9rem;
    padding-top: 3px;
  }

  h3 {
    color: #14492d;
    font-size: 1rem;
    margin: 0 0 5px;
  }

  p {
    color: #66736a;
    font-size: 0.9rem;
    line-height: 1.6;
    margin: 0;
  }
`

/* CONTACT */

export const ContactSection = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 55px;
  max-width: 1200px;
  margin: 45px auto 75px;
  padding: 30px;
  border-radius: 20px;
  background: #fff4d6;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 25px;
    margin: 25px 20px 50px;
    padding: 18px;
  }
`

export const ContactImage = styled.div`
  overflow: hidden;
  border-radius: 13px;

  img {
    display: block;
    width: 100%;
    height: 300px;
    object-fit: cover;
  }

  @media (max-width: 700px) {
    img {
      height: 230px;
    }
  }
`

export const ContactContent = styled.div`
  padding: 15px;

  h2 {
    color: #14492d;
    font-size: clamp(1.7rem, 3vw, 2.4rem);
    line-height: 1.2;
    margin: 0 0 15px;
  }

  p {
    color: #536157;
    line-height: 1.8;
    margin-bottom: 25px;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
  }

  @media (max-width: 700px) {
    padding: 5px;
  }
`