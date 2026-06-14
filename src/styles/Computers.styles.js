import styled from "styled-components";

export const PageContainer = styled.div`
  max-width: 1300px;
  margin: auto;
  padding: 40px 20px;
`;

export const SearchContainer = styled.div`
  margin-bottom: 30px;
`;

export const SearchWrapper = styled.div`
  position: relative;
`;

export const SearchIcon = styled.div`
  position: absolute;

  left: 15px;
  top: 50%;

  transform: translateY(-50%);

  color: #999;
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 14px 18px 14px 45px;
  border: 1px solid #ddd;
  border-radius: 10px;
  font-size: 15px;

  &:focus {
    outline: none;
    border-color: #0A4B2B;
  }
`;

export const Title = styled.h1`
  text-align: center;
  margin-bottom: 30px;
  color: #0A4B2B;
`;

export const CategoryContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;

  margin-bottom: 40px;
`;

export const CategoryButton = styled.button`
  border: none;
  padding: 10px 18px;
  border-radius: 30px;

  cursor: pointer;

  background: ${(props) =>
    props.active ? "#0A4B2B" : "#f3f3f3"};

  color: ${(props) =>
    props.active ? "white" : "#333"};

  transition: 0.3s;

  &:hover {
    background: #0A4B2B;
    color: white;
  }
`;

export const ProductsGrid = styled.div`
  display: grid;

  grid-template-columns:
  repeat(auto-fill, minmax(280px, 1fr));
  justify-items: center;

  gap: 20px;
`;