import {
  Overlay,
  ModalContainer,
  CloseButton,
  ProductImage,
  ProductName,
  ProductInfo,
  Price,
  WhatsAppFloat,
  WhatsAppWrapper,
  Tooltip,
} from "../styles/ProductModal.styles";

import { FaWhatsapp } from "react-icons/fa";

function ProductModal({ product, onClose }) {
  if (!product) return null;

  return (
    <Overlay onClick={onClose}>

      <ModalContainer onClick={(e) => e.stopPropagation()}>

        <CloseButton onClick={onClose}>
          ✕
        </CloseButton>

        <ProductImage src={product.image} />

        <ProductName>
          {product.name}
        </ProductName>

        <ProductInfo>
          Catégorie : {product.category}
        </ProductInfo>

        <ProductInfo>
          Processeur : {product.processor}
        </ProductInfo>

        <ProductInfo>
          RAM : {product.ram}
        </ProductInfo>

        <ProductInfo>
          Stockage : {product.storage}
        </ProductInfo>

        <Price>
          {product.price?.toLocaleString()} FCFA
        </Price>

        <WhatsAppWrapper>
            <WhatsAppFloat
                href={`https://wa.me/237673004623?text=${encodeURIComponent(
                    `Bonjour Mme Hus, je veux commander le produit suivant : ${product.name} ${product.category} ${product.price} FCFA
Merci.`
                    )}`}
                    target="_blank"
            >
                <FaWhatsapp />
            </WhatsAppFloat>

            <Tooltip>
                Réserver via WhatsApp
            </Tooltip>
        </WhatsAppWrapper>

      </ModalContainer>

    </Overlay>
  );
}

export default ProductModal;