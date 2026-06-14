import styled from "styled-components";
import { NavLink as RouterLink } from "react-router-dom";


export const Nav = styled.nav`
  position: fixed;
  top : 0;
  left: 0;
  right: 0;

  width: 100%;
  z-index : 1000;
  height: 60px;

  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  padding: 11px 50px;
  background: #ffffff;
  color: black;
  border-bottom: 1px solid #d4d6ec;

    @media (max-width: 768px) {
    padding: 14px 20px;
  }
`

export const Logo = styled.h1`
  font-size: 20px;
  display : flex ;
  align-items : center;

  img {
  height: 80px;
  object-fit : contain;

  @media (max-width: 768px) {
    height: 50px;
    }
  }
`

export const Menu = styled.div`
  display: flex;
  gap: 24px;
  flex: 1;
  justify-content: center;

   @media (max-width: 768px) {
    display: none;
  }
`

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
`

export const NavLink = styled(RouterLink)`
  color: black;
  text-decoration: none;
  font-size: 15px;
  transition: 0.2s;

  &.active {
    color: #0A4B2B;
    font-weight: bold;
  }

  &:hover {
    color: #0A4B2B;
    font-weight: bold;
  }
`;

export const MobileMenuButton = styled.div`
  display: none;
  font-size: 26px;
  cursor: pointer;
  z-index: 3000;
  position: relative;

  @media (max-width: 768px) {
    display: block;
  }

  &:active {
    transform: scale(0.95);
  }
`

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.4);
  z-index: 1500;

  display: ${({ open }) => (open ? "block" : "none")};
`

export const MobileMenu = styled.div`
  position: fixed;
  top: 0;
  right: 0;

  height: 100vh;
  width: 300px;

  background: rgba(255,255,255,0.96);

  backdrop-filter: blur(14px);

  z-index: 3000;

  display: flex;
  flex-direction: column;

  padding: 25px 20px;

  box-shadow: -10px 0 40px rgba(0,0,0,0.12);

  transform: ${({ open }) =>
    open ? "translateX(0)" : "translateX(100%)"};

  transition: transform 0.35s ease;

  overflow-y: auto;
`

export const MobileLink = styled.a`
  text-decoration: none;

  display: flex;
  align-items: center;
  gap: 14px;

  padding: 15px 16px;

  border-radius: 16px;

  color: #111;

  font-size: 15px;
  font-weight: 500;

  transition: 0.25s ease;

  cursor: pointer;

  background: transparent;

  svg {
    font-size: 17px;
  }

  &:hover {
    background: #f5f7fa;

    color: #0A4B2B;

    transform: translateX(4px);
  }

  &:active {
    transform: scale(0.98);
  }
`

export const AuthButton = styled.a`
  text-decoration: none;
  color: white;
  background: #0A4B2B;
  padding: 10px 18px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  transition: 0.2s;
  white-space: nowrap;

  &:hover {
    background: #06341d;
  }

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 8px 14px;
  }
`

export const MobileTop = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  text-align: center;

  margin-bottom: 25px;

  img {
    width: 95px;
    object-fit: contain;
    margin-bottom: 10px;
  }

  h3 {
    font-size: 20px;
    margin-bottom: 8px;
    color: #111;
  }

  p {
    font-size: 13px;
    line-height: 1.5;
    color: #666;
    max-width: 230px;
  }
`

export const MobileBottom = styled.div`
  margin-top: auto;

  padding-top: 30px;

  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 18px;

  small {
    color: #777;
    font-size: 12px;
    text-align: center;
    line-height: 1.5;
  }
`

export const Socials = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`

export const SocialIcon = styled.a`
  width: 42px;
  height: 42px;

  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  background: #f3f5f7;

  color: #111;

  text-decoration: none;

  transition: 0.25s ease;

  cursor: pointer;

  font-size: 16px;

  &:hover {
    background: #0A4B2B;

    color: white;

    transform: translateY(-4px);
  }

  &:active {
    transform: scale(0.95);
  }
`