function ProductCard({product}){
    return(
        <div>
            <img src={product.image} alt={product.name}/>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <h4>${product.price}</h4>
            <p>{product.category}</p>
            <button>Add to Cart</button>
        </div>
    );
}


export default ProductCard