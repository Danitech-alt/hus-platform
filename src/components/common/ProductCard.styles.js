
import styled from 'styled-components'

export const Card = styled.article`
  background: #fff;
  border: 1px solid #e3e8e4;
  border-radius: 14px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 9px;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 28px rgba(12, 46, 29, 0.12);
    border-color: #cbd9ce;
  }

  > img {
    width: 100%;
    height: 190px;
    object-fit: contain;
    transition: transform 0.3s ease;
  }

  &:hover > img {
    transform: scale(1.04);
  }

  h3 {
    margin: 5px 0 0;
  }

  p {
    margin: 0;
  }

  .product-meta {
    color: #66736a;
    font-size: 0.85rem;
  }

  .price {
    color: #14492D;
    font-size: 1.2rem;
    font-weight: 700;
  }

  .availability {
    color: #52705b;
    font-size: 0.82rem;
  }

  .product-details {
    margin-top: 8px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }

    > img {
      transition: none;
    }
  }
`

export const Actions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  padding-top: 10px;
  width: 100%;
  min-width: 0;

  .btn {
    min-height: 34px;
    padding: 5px 8px;
    font-size: 0.72rem;
    white-space: nowrap;
  }
`

export const Details = styled.button`
  border: none;
  background: transparent;
  color: #14492D;
  font-weight: 600;
  font-size: 0.75rem;
  padding: 5px 2px;
  cursor: pointer;
  white-space: nowrap;
`

export const Order = styled.a`
  flex: 1;
  min-width: 0;
  text-align: center;
  padding-left: 6px !important;
  padding-right: 6px !important;
`

export const ActionButton = styled.button`
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e3e8e4;
  border-radius: 7px;
  background: #fff;
  color: #14492D;
  cursor: pointer;

  &:hover {
    background: #f0f5f1;
    border-color: #14492D;
  }
`

export const Status = styled.span`
  color: #14492D;
  font-size: 0.8rem;
  font-weight: 500;
`
