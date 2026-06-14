import styled from "styled-components"

export const FooterContainer = styled.footer`
  margin-top: 20px;

  background: #0A4B2B;

  color: #fff;

  padding: 30px 45px 25px;

  @media (max-width: 768px) {
    padding: 35px 20px 20px;
  }
`


export const Grid = styled.div`
  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 40px;

  @media (max-width: 768px) {

    grid-template-columns: 1fr;

    text-align: center;

    gap: 35px;
  }
`

export const Column = styled.div`
  display: flex;

  flex-direction: column;
`


export const Title = styled.h3`
  margin-bottom: 10px;

  font-size: 18px;

  font-weight: 700;

  color: white;
`


export const Description = styled.p`
  color: #d7d7d7;

  font-size: 14px;

  line-height: 1.6;

  margin-bottom: 18px;

  max-width: 230px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`


export const Link = styled.a`
  display: block;

  color: #d3d3d3;

  text-decoration: none;

  margin-bottom: 12px;

  font-size: 14px;

  transition: 0.25s ease;

  cursor: pointer;

  &:hover {

    color: #FBB515;

    transform: translateX(4px);
  }
`


export const SupportLink = styled.a`
  display: flex;

  align-items: center;

  gap: 10px;

  color: #d3d3d3;

  text-decoration: none;

  margin-bottom: 14px;

  font-size: 14px;

  transition: 0.25s ease;

  cursor: pointer;

  svg {
    font-size: 15px;
  }

  &:hover {

    color: #FBB515;

    transform: translateX(4px);
  }

  @media (max-width: 768px) {
    justify-content: center;
  }
`


export const SocialText = styled.p`
  margin-top: 40px;

  text-align: center;

  font-size: 15px;

  color: #e0e0e0;
`


export const SocialIcons = styled.div`
  display: flex;

  gap: 18px;

  margin-top: 20px;

  justify-content: center;

  align-items: center;

  flex-wrap: wrap;
`


export const IconWrapper = styled.a`
  width: 42px;

  height: 42px;

  border-radius: 50%;

  background: rgba(255,255,255,0.08);

  color: #fff;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 17px;

  transition: 0.3s ease;

  text-decoration: none;

  cursor: pointer;

  &:hover {

    background: #FBB515;

    color: #111;

    transform: translateY(-4px);
  }
`


export const Bottom = styled.div`
  margin-top: 35px;

  text-align: center;

  font-size: 14px;

  color: #bdbdbd;

  border-top: 1px solid rgba(255,255,255,0.12);

  padding-top: 22px;
`