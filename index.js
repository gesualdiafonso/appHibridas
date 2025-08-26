const http = require('http');
const fs = require('fs/promises');
const Product = require('./Product.js');
const model = new Product();

model.getProducts().then( lista => {
    //console.table(lista);
})

const port = 3000;
const server = http.createServer( async (request, response) => {
    const url = request.url;
    const method = request.method;
    
    console.log(url, method);
    if( url == '/'){
        response.writeHead(200, { 'Content-Type': 'text/html' });
        response.end('<h1>Hola desde Node!</h1>');
    } else if ( url == '/users'){
        response.writeHead(200, { 'Content-Type': 'application/json' });
        response.end('JSON');
    } else if (url === '/products') {
        try {
            const products = await model.getProducts();
            response.writeHead(200, { 'Content-Type': 'application/json' });
            response.end(JSON.stringify(products, null, 2)); // bonitinho formatado
        } catch (err) {
            response.writeHead(500, { 'Content-Type': 'application/json' });
            response.end(JSON.stringify({ error: 'Erro ao carregar produtos' }));
        }
    } else{
        response.writeHead(404, { 'Content-Type': 'text/html' });
        response.end('<h1>404 | Not Found</h1>');
    }

});

server.listen( port, () => {
    console.log(`Server running at http://localhost:${port}`);
} )

// model.getProductById(2).then( product => {
//     console.table(product);
// })

// model.updateProduct(3, { price: 350, stock: 12 }).then( updatedProduct => {
//     console.table(updatedProduct);
// })
// model.addProduct(
//     {
//         name: 'Product 1',
//         price: 100,
//         description: 'Description of Product 1',
//         stock: 5
//     }
// )
// model.addProduct(
//     {
//         name: 'Product 2',
//         price: 200,
//         description: 'Description of Product 2',
//         stock: 10
//     }
// )
// model.addProduct(
//     {
//         name: 'Product 3',
//         price: 300,
//         description: 'Description of Product 3',
//         stock: 15
//     }
// )
// model.addProduct(
//     {
//         name: 'Product 4',
//         price: 400,
//         description: 'Description of Product 4',
//         stock: 20
//     }
// )