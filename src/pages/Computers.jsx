import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

import {
  PageContainer,
  SearchContainer,
  SearchInput,
  Title,
  CategoryContainer,
  CategoryButton,
  ProductsGrid,
  SearchIcon,
  SearchWrapper,
} from "../styles/Computers.styles";

//les donnees fictives des produits
import { products } from "../data/Products";
const categories = [
  "Tous",
  ...new Set(products.map(product => product.category)),
];



const Computers = () => {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [search, setSearch] = useState("");
  //concernant les products cards
  const [selectedProduct, setSelectedProduct] = useState(null);

  //Le filtre des produits par categorie defini dans les data tables Products.js
  const filteredProducts = products.filter((product) => {

  const matchesCategory =
    selectedCategory === "Tous" ||
    product.category === selectedCategory;

  const text = (search || "").toLowerCase();

  const matchesSearch =
    text === "" ||
    product.name?.toLowerCase().includes(text) ||
    product.category?.toLowerCase().includes(text) ||
    product.brand?.toLowerCase().includes(text) ||
    product.processor?.toLowerCase().includes(text) ||
    product.ram?.toLowerCase().includes(text) ||
    product.storage?.toLowerCase().includes(text);

  return matchesCategory && matchesSearch;

  });

  return (
    <PageContainer>
      
      {/* Champ de recherche */}
      <SearchContainer>
        <SearchWrapper> 
          <SearchIcon>
            <FaSearch />
          </SearchIcon>
          <SearchInput
            type="text"
            placeholder="Rechercher un ordinateur..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </SearchWrapper>
      </SearchContainer>

      <Title>
        Trouvez un ordinateur adapté à votre besoin
      </Title>

      {/* Les differentes categories de produits */}
      <CategoryContainer>
        {categories.map((category) => (
          <CategoryButton
            key={category}
            active={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </CategoryButton>
        ))}
      </CategoryContainer>


        {/* les card des images de produits apres recherche */}
      <ProductsGrid>

        {filteredProducts.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
            onDetails={setSelectedProduct}
          />

        ))}

      </ProductsGrid>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />


    </PageContainer>
  );
};

export default Computers;