
import styled from 'styled-components'

export const Page = styled.section`
  background: #fff;
  min-height: 70vh;
  padding-bottom: 65px;
`

export const Hero = styled.div`
  padding: 65px 20px;
  text-align: center;
  background: #F5F7F5;
  border-bottom: 3px solid #F2B81F;

  > span {
    display: inline-block;
    color: #927014;
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin-bottom: 12px;
  }

  h1 {
    margin-bottom: 15px;
  }

  p {
    max-width: 650px;
    margin: auto;
    color: #595959;
  }

  @media (max-width: 600px) {
    padding: 45px 18px;
  }
`

export const Content = styled.div`
  max-width: 1180px;
  padding: 40px 20px;
  margin: auto;
`

export const SearchWrapper = styled.div`
  max-width: 650px;
  margin: 0 auto 30px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 14px;
  border: 1px solid #dce3dd;
  border-radius: 10px;
  background: #fff;
  color: #14492D;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus-within {
    border-color: #14492D;
    box-shadow: 0 0 0 3px rgba(20, 73, 45, 0.08);
  }

  input {
    flex: 1;
    width: 100%;
    min-width: 0;
    border: 0;
    outline: none;
    box-shadow: none;
    background: transparent;
  }

  input:focus-visible {
    outline: none;
  }
`

export const CategoryTitle = styled.h2`
  font-size: 1.3rem;
  margin-bottom: 12px;
`

export const Categories = styled.div`
  display: flex;
  gap: 9px;
  flex-wrap: wrap;
  margin-bottom: 25px;

  @media (max-width: 600px) {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding: 5px 2px 12px;
    scrollbar-width: thin;
  }
`

export const CategoryButton = styled.button`
  flex-shrink: 0;
  padding: 9px 15px;
  border-radius: 8px;
  border: 1px solid ${({ $active }) => $active ? '#14492D' : '#dce3dd'};
  background: ${({ $active }) => $active ? '#14492D' : '#fff'};
  color: ${({ $active }) => $active ? '#fff' : '#35443a'};
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #14492D;
    color: ${({ $active }) => $active ? '#fff' : '#14492D'};
    transform: translateY(-2px);
  }
`

export const ResultsInfo = styled.p`
  color: #68756c;
  font-size: 0.88rem;
  margin-bottom: 18px;
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 22px;
  align-items: stretch;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`

export const SoftwareCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: 15px;
  min-width: 0;
  padding: 20px;
  background: #fff;
  border: 1px solid #e3e8e4;
  border-radius: 13px;
  box-shadow: 0 3px 12px rgba(12, 46, 29, 0.04);
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 26px rgba(12, 46, 29, 0.10);
  }
`

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

export const SoftwareIcon = styled.div`
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #F5F7F5;
  color: #14492D;
  border: 1px solid #e3e8e4;
  font-size: 1.4rem;
  font-weight: 700;
`

export const SoftwareInfo = styled.div`
  min-width: 0;

  h3 {
    font-size: 1.15rem;
    margin-bottom: 4px;
    overflow-wrap: anywhere;
  }

  span {
    color: #718075;
    font-size: 0.8rem;
  }
`

export const Description = styled.p`
  color: #59665d;
  font-size: 0.9rem;
  line-height: 1.6;
  min-height: 58px;
`

export const License = styled.span`
  align-self: flex-start;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  color: ${({ $paid }) => $paid ? '#805b0b' : '#17643a'};
  background: ${({ $paid }) => $paid ? '#fff2cf' : '#e9f5ed'};
`

export const Requirements = styled.div`
  padding: 14px;
  background: #F5F7F5;
  border-radius: 9px;

  h4 {
    color: #14492D;
    font-size: 0.95rem;
    margin-bottom: 12px;
  }
`

export const Requirement = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 9px;
  color: #59665d;
  font-size: 0.8rem;
  line-height: 1.5;
  margin-top: 9px;

  svg {
    flex-shrink: 0;
    color: #927014;
    margin-top: 2px;
  }
`

export const DownloadActions = styled.div`
  margin-top: auto;

  .btn {
    width: 100%;
    gap: 8px;
  }

  .btn:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`

export const Empty = styled.div`
  padding: 55px 20px;
  text-align: center;
  color: #718075;

  svg {
    margin: 0 auto 12px;
    color: #a1ada4;
  }
`

export const Note = styled.p`
  margin-top: 30px;
  padding: 15px;
  background: #fff8e5;
  border-left: 4px solid #F2B81F;
  border-radius: 5px;
  color: #6d5a28;
  font-size: 0.82rem;
  line-height: 1.6;
`
