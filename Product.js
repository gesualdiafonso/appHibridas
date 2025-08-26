const fs = require('fs/promises');

class Product {
    products = [];
    path = './products.json';

    constructor(products=[]){
        this.products = products;
    }

    async saveJSON(){
        const data = JSON.stringify(this.products, null, 2);
        try{
            await fs.writeFile(this.path, data);
            console.log('Producto adicionado con sucesso.');
        } catch (error) {
            console.error('Error al agregar el producto:', error);
        }
    }
    async readJSON(){
        try {
            const data = await fs.readFile(this.path);
            return JSON.parse( data );
        } catch (error) {
            console.error('No se pudimos leer el JSON ');
        }
    }

    addProduct( product ){
        const newProduct = {
            id: this.products.length + 1,
            ...product
        };
        this.products.push(newProduct);
        this.saveJSON()

        return newProduct;
    }

    async getProducts(){
        const products = await this.readJSON();
        return products || this.products;
    }

    async getProductById(id){
        const products = await this.readJSON();
        const product = products.find(p => p.id === id);
        return product || null;
    }

    async deleteProductById(id){
        const products = await this.readJSON();
        const index = products.findIndex(p => p.id === id);
        if(index !== -1){
            products.splice(index, 1);
            this.products = products;
            await this.saveJSON();
            return true;
        }
        return false;
    }

    async updateProduct(id, updatedProduct){
        const products = await this.readJSON();
        const index = products.findIndex(p => p.id === id);
        if(index !== -1){
            products[index] = { ...products[index], ...updatedProduct };
            this.products = products;
            await this.saveJSON();
            return products[index];
        }
        return null;
    }
}

module.exports = Product;