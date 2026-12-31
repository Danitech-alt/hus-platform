
import styled from 'styled-components'

export const Hero = styled.section`
  min-height: 340px;
  display: flex;
  align-items: center;
  padding: 65px max(20px, calc((100% - 1180px) / 2));
  background: #f5f7f5;

  > div {
    max-width: 760px;
  }

  span {
    display: inline-block;
    color: #b28a20;
    font-weight: 700;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin-bottom: 12px;
  }

  h1 {
    margin-bottom: 18px;
  }

  p {
    max-width: 650px;
    margin-bottom: 24px;
    color: #59645d;
  }
`

export const Intro = styled.section`
  max-width: 850px;
  margin: 0 auto;
  padding: 65px 20px 25px;
  text-align: center;

  > span {
    color: #b28a20;
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1.5px;
  }

  h2 {
    margin: 12px 0;
  }

  p {
    color: #66736a;
  }
`

export const Services = styled.section`
  max-width: 1180px;
  margin: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 35px;
`

export const ServiceCard = styled.article`
  display: block;
  padding: 25px;
  background: #fff;
  border: 1px solid #e3e8e4;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(12, 46, 29, 0.04);
`

export const ImageWrapper = styled.div`
  grid-area: image;
  overflow: hidden;
  border-radius: 12px;
  background: #f5f7f5;

  img {
    display: block;
    width: 100%;
    height: 300px;
    object-fit: cover;
    cursor: zoom-in;
    transition: transform 0.35s ease, filter 0.35s ease;
  }

  &:hover img {
    transform: scale(1.05);
    filter: brightness(0.96);
  }

  @media (max-width: 700px) {
    img {
      height: 220px;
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
export const ServiceContent = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  grid-template-areas:
    "image number"
    "image title"
    "image description"
    "image list";
  align-items: center;
  gap: 12px 45px;

  > span {
    grid-area: number;
  }

  > h2 {
    grid-area: title;
    margin: 0;
    font-size: clamp(1.5rem, 3vw, 2rem);
  }

  > p {
    grid-area: description;
    color: #66736a;
    margin: 0;
  }

  > ul {
    grid-area: list;
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    grid-template-areas:
      "number"
      "title"
      "image"
      "description"
      "list";
    gap: 12px;

    > h2 {
      margin-bottom: 4px;
    }
  }
`

export const ServiceNumber = styled.span`
  display: inline-block;
  color: #b28a20;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 2px;
`
export const ServiceDescription = styled.div`
  grid-area: description;

  > p {
    color: #66736a;
    margin-bottom: 18px;
  }

  @media (min-width: 701px) {
    display: contents;
  }
`

export const ServiceList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    color: #38483d;
    font-size: 0.93rem;
  }

  li span {
    color: #14492d;
    font-weight: 700;
  }
`

export const ProcessSection = styled.section`
  padding: 65px 20px;
  background: #f5f7f5;
  text-align: center;

  > p {
    color: #66736a;
    margin-bottom: 30px;
  }
`

export const ProcessGrid = styled.div`
  max-width: 1180px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 800px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

export const ProcessCard = styled.article`
  padding: 24px 18px;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e3e8e4;
  text-align: left;

  > span {
    color: #b28a20;
    font-size: 1.3rem;
    font-weight: 700;
  }

  h3 {
    margin: 12px 0;
  }

  p {
    color: #66736a;
    font-size: 0.9rem;
  }
`

export const ContactSection = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 65px 20px;
  text-align: center;
  background: #FFF4D6;
  color: #17211B;
  border-radius: 16px;

  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    width: 380px;
    height: 180px;
    left: 50%;
    top: 20px;
    transform: translateX(-50%);
    background: rgba(242, 184, 31, 0.25);
    filter: blur(65px);
    border-radius: 50%;
    pointer-events: none;
  }

  h2 {
    color: #14492D;
    margin-bottom: 15px;
  }

  p {
    max-width: 650px;
    margin: 0 auto 25px;
    color: #595959;
  }
`
