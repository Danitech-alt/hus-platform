import styled from "styled-components";

export const Card = styled.div`
  background: white;
  border-radius: 15px;
  overflow: hidden;

  box-shadow: 0 4px 15px rgba(0,0,0,0.08);

  transition: 0.3s;

  cursor: pointer;
  

  &:hover {
    transform: translateY(-5px);
  }
`;

export const ProductImage = styled.img`
  width: 100%;
  height: 220px;
  object-fit: contain;
  padding: 20px;
`;

export const CategoryBadge = styled.div`
  width: fit-content;

  margin-left: 15px;

  padding: 6px 12px;

  border-radius: 20px;

  background: #ffffff;

  color: #FBB515;
  font-weight : bold;

  font-size: 20px;
`;

export const ProductName = styled.h3`
  padding: 10px 15px;
`;

export const ProductInfo = styled.p`
  padding: 0 15px;
  color: #666;
`;

export const Price = styled.h2`
  padding: 15px;
  color: #0A4B2B;
`;

export const DetailsButton = styled.button`
  width: calc(100% - 30px);

  margin: 0 15px 15px;

  border: none;

  padding: 12px;

  border-radius: 8px;

  background: #0A4B2B;

  color: white;

  cursor: pointer;
`;