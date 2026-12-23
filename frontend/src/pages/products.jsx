import { useState,useEffect } from "react";
import ProductCard from "../components/productcard";


function Products(){
    const [products,setProducts] = useState([]);
    useEffect(() => {
    fetch("http://localhost:3000/products")
        .then((response) => response.json())
        .then((data) => setProducts(data));
        }, []);

    return (
        <div>
            {products.map((product)=>(
                <ProductCard key={product.id} product={product}/>
            ))}
        </div>
    );
}

export default Products;