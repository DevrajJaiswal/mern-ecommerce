import Product from "../models/Product.js";

export const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);

        if (product) {
            res.status(201).json({message: 'Product created successfully'});
        }
    } catch(error) {
        res.status(500).json({message: 'Server Error', error})
    }
}

export const getProduct = async (req, res) => {
    try {
        console.log(req.params);
        const product = await Product.findOne({_id: req.params.id});

        if (product) {
            res.status(200).json(product);
        }
    } catch(error) {
        res.status(500).json({message: 'Server Error', error})
    }
}

export const getProducts = async (req, res) => {
    try {
        const {search, category} = req.query;
        
        let filter = {};

        if (search) {
            filter.title = {$regex: search, $options: 'i'};
        }

        if(category) {
            filter.category = category;
        }

        const products = await Product.find(filter).sort({createdAt: -1});

        if (products) {
            res.status(200).json(products);
        }
    } catch(error) {
        res.status(500).json({message: 'Server Error', error})
    }
}

export const updateProduct = async (req, res) => {
    try {

        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
            }
        );

        if(updated) {
            res.status(200).json({message: 'Product updated successfully'})
        }

    } catch(error) {
        res.status(500).json({message: 'Server Error', error})
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const deleteProduct = await Product.findByIdAndDelete(req.params.id);

        if (deleteProduct) {
            res.status(200).json({message: "Product deleted successfully"});
        }
    } catch(error) {
        res.status(500).json({message: 'Server Error', error})
    }
}