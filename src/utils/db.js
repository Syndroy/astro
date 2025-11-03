export const products=[
    {
    id:1,
    name:'sunglasses',
    price: 12.44,
    inStock:12
    },
    {
    id:2,
    name:'Shirts',
    price: 189.4,
    inStock: 10
    },
    {
    id:3,
    name:'Pants',
    price: 18.4,
    inStock: 7
    }
]

export const listProducts = () =>{
    return products;
};

export const purchaseProducts =(id,quantity) => {
    const [product] = products.filter((product) => product.id === parseInt(id));
    if(product.inStock > 0 && product.inStock >= quantity){
        product.inStock -= quantity;
    }
    else{
        product.inStock = 0;
    }
    return products;
}