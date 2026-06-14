import styled from "styled-components"

export const HeroContainer = styled.section`
  position: relative;

  padding: 100px 20px 80px;

  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 70px;

  overflow: hidden;

  @media (max-width: 768px) {
    padding: 50px 15px 40px;
    gap: 35px;
  }
`

export const WaveBanner = styled.div`
  position: absolute;
  top: 0;
  left: 0;

  width: 100%;
  height: 230px;

  overflow: hidden;

  z-index: -1;

  &::before {
    content: "";

    position: absolute;

    width: 130%;
    height: 280px;

    left: -10%;
    top: -80px;

    background: #0A4B2B;

    border-bottom-left-radius: 50%;
    border-bottom-right-radius: 50%;

    transform: rotate(-4deg);
  }

  &::after {
    content: "";

    position: absolute;

    width: 130%;
    height: 260px;

    left: -10%;
    top: -60px;

    border-bottom-left-radius: 50%;
    border-bottom-right-radius: 50%;

    border-bottom: 12px solid #FBB515;

    transform: rotate(-4deg);
  }

`


export const Title = styled.h1`
  font-size: 52px;
  text-align: center;

  color: #ffffff;
  margin-top : -37px;

  margin-bottom: 5px;

  @media (max-width: 768px) {
    font-size: 35px;
    margin-top: -5px;
    padding: 0 10px;
  }
`

export const Subtitle = styled.p`
  margin-top: 60px;

  padding: 8px 16px;

  border-radius: 50px;

  background: #f1efe9;

  backdrop-filter: blur(10px);

  font-size: 20px;

  color: Black;

  display: flex;
  gap: 15px;

  align-items: center;
  justify-content: center;

  flex-wrap: wrap;

  span {
    color: #FBB515;
  }

  @media (max-width: 768px) {
    font-size: 11px;
    gap: 10px;
    margin-top: 70px;
    max-width: 500px;
  }

   @media (max-width: 765px) {
    font-size: 11px;
    gap: 15px;
    margin-top: 110px;
    max-width: 500px;
  }
`

export const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;

  margin-top: 20px;

   @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    max-width: 280px;
  }
`

export const PrimaryButton = styled.button`
  background: linear-gradient(135deg, #0A4B2B, #3ac26c);
  color: white;

  border: none;

  padding: 12px 22px;

  border-radius: 12px;

  cursor: pointer;

  transition: 0.3s;

  &:hover {
    transform: translateY(-3px);
  }
`

export const SecondaryButton = styled.button`
  background: linear-gradient(135deg, #FBB515, #e6c256);
  color: #111;

  border: none;
  padding: 12px 22px;

  border-radius: 12px;

  font-weight: 600;

  cursor: pointer;

  transition: 0.3s;

  &:hover {
    transform: translateY(-3px);
    opacity: 0.9;
  }
`

/* SECTION */
export const Section = styled.div`
  display: flex;

  align-items: center;

  gap: 30px;

  max-width: 1000px;

  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`

export const ImageBlock = styled.div`
  flex: 1;
  cursor: pointer;

  img {
    width: 100%;
    max-width: 400px; /* PLUS GRAND */

    border-radius: 16px;

    transition: 0.3s;

    &:hover {
      transform: scale(1.08);
    }
  }
`

export const TextBlock = styled.div`
  flex: 1;

  h2 {
    color: #0A4B2B;
    margin-bottom: 10px;
    font-size: 22px;
  }

  p {
    color: #666;
    line-height: 1.6;
    margin-bottom: 12px;
  }
`

export const DotsLine = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 50px;
`

export const Dot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;

  background: ${({ active }) =>
    active ? "#FBB515" : "#0A4B2B"};
`

export const ReviewsSection = styled.div`
  margin-top: 80px;
  text-align: center;

  h2 {
    color: #0A4B2B;
    margin-bottom: 30px;
  }
`

export const ReviewGrid = styled.div`
  width: 100%;
  max-width: 1200px;

  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 25px;

  margin-top: 40px;

  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

export const ReviewCard = styled.div`
  background: white;

  padding: 25px;

  border-radius: 18px;

  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);

  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`

export const ButtonEnSavoirPlus = styled.button`
  padding: 8px 14px;
  border: none;
  background: #0A4B2B;
  color: white;
  border-radius: 8px;
  cursor: pointer;

  width: auto;
  display: inline-block;

    &:hover {
    transform: translateY(-3px);
    opacity: 0.8;
  }
`;

export const Avatar = styled.div`
  width: 60px;
  height: 60px;

  border-radius: 50%;

  overflow: hidden;

  border: 3px solid #FBB515;

  margin-bottom: 15px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const Stars = styled.div`
  display: flex;
  gap: 4px;

  color: #FBB515;

  margin-bottom: 10px;
`

export const Name = styled.h4`
  color: #0A4B2B;

  margin-bottom: 10px;
`

export const ReviewText = styled.p`
  color: #666;

  line-height: 1.6;
`

export const LikeSection = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;

  gap: 6px;

  margin-top: 15px;

  color: #777;

  font-size: 13px;
`

export const LikeCount = styled.span`
  font-weight: 600;
`