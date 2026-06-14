import {
  Card,
  ProductImage,
  CategoryBadge,
  ProductName,
  ProductInfo,
  Price,
  DetailsButton,
} from "../styles/ProductCard.styles";

function ProductCard({ product, onDetails }) {
  return (
    <Card onClick={() => onDetails(product)}>

      <ProductImage
        src={product.image}
        alt={product.name}
      />

      <CategoryBadge>
        {product.category}
      </CategoryBadge>

      <ProductName>
        {product.name}
      </ProductName>

      <ProductInfo>
        {product.processor}
      </ProductInfo>

      <ProductInfo>
        {product.ram}
      </ProductInfo>

      <Price>
        {product.price.toLocaleString()} FCFA
      </Price>

      <DetailsButton
        onClick={() => onDetails(product)}
      >
        Voir détails
      </DetailsButton>

    </Card>
  );
}

export default ProductCard;