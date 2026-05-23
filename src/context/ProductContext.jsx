import { createContext, useState } from "react";
import productsData from "../data/products";

export const ProductContext = createContext();

const ProductProvider = ({ children }) => {
    const [products] = useState(productsData);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Filtered Products
    const filteredProducts = products.filter((item) => {
        const matchSearch = item.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCategory =
            category === "All" || item.category === category;

        return matchSearch && matchCategory;
    });

    return (
        <ProductContext.Provider
            value={{
                products,
                search,
                setSearch,
                category,
                setCategory,
                selectedProduct,
                setSelectedProduct,
                filteredProducts,
            }}
        >
            {children}
        </ProductContext.Provider>
    );
};

export default ProductProvider;