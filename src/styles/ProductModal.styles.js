import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(6px);

  display: flex;
  justify-content: center;
  align-items: center;

  z-index: 999;
`;

export const ModalContainer = styled.div`
  background: white;
  width: 90%;
  max-width: 500px;

  border-radius: 15px;
  padding: 20px;

  position: relative;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;

  border: none;
  background: transparent;
  font-size: 20px;
  cursor: pointer;
`;

export const ProductImage = styled.img`
  width: 100%;
  height: 220px;
  object-fit: contain;
`;

export const ProductName = styled.h2`
  margin-top: 10px;
`;

export const ProductInfo = styled.p`
  color: #555;
  margin: 5px 0;
`;

export const Price = styled.h3`
  color: #0A4B2B;
  margin-top: 10px;
`;

export const WhatsAppButton = styled.a`
  display: block;
  margin-top: 15px;
  text-align: center;

  background: #25D366;
  color: white;

  padding: 12px;
  border-radius: 8px;

  text-decoration: none;
  font-weight: bold;
`;


export const WhatsAppWrapper = styled.div`
  position: absolute;
  bottom: 15px;
  right: 15px;

  display: flex;
  flex-direction: column;
  align-items: center;
`;


export const WhatsAppFloat = styled.a`
  width: 55px;
  height: 55px;

  background: #25D366;
  color: white;

  border-radius: 50%;

  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 28px;

  text-decoration: none;

  box-shadow: 0 4px 12px rgba(0,0,0,0.2);

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    transform: scale(1.1);
  }
`;

export const Tooltip = styled.span`
  background: black;
  color: white;

  font-size: 12px;

  padding: 5px 8px;
  border-radius: 6px;

  margin-bottom: 8px;

  opacity: 0;
  transform: translateY(5px);

  transition: 0.2s;

  pointer-events: none;

  ${WhatsAppWrapper}:hover & {
    opacity: 1;
    transform: translateY(0);
  }
`;