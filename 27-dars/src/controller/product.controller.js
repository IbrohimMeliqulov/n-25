



let products=[
    {id:1,product:"apple"},
    {id:2,product:"macbook"}
]



export function getAllProducts(req,res,next){
    res.json(products)
}


export const getOneProduct=(req,res)=>{
    const productId=parseInt(req.params.id,10)
    const product =products.find(u=>u.id===productId)
    if(product){
        res.json(product)
    }else{
        res.status(404).send({message:"Product not found"})
    }
}


export const createProduct=(req,res)=>{
    const newProduct={
        id:products.length+1,
        name:req.body.name
    }
    products.push(newProduct)
    res.status(201).json(newProduct)
}


export const updateProduct=(req,res)=>{
    const productId=parseInt(req.params.id,10)
    const data=req.body
    const index=products.findIndex(u=>u.id===productId)
    if(index===-1){
        res.status(404).json({message:"Product not found"})
    }
    const updateproduct={...products[index],...data}
    products[index]=updateproduct

    res.json(updateproduct)
}

export const deleteProduct=(req,res)=>{
    const productId=parseInt(req.params.id,10)
    if(!productId){
        res.status(404).json({message:"Product id not found"})
    }
    products=products.filter((product)=>product.id===productId)
    res.status(201).json({message:"Deleted successfully"})
}