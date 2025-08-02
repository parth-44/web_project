// //(
//     function main(){
//     // var log = "This is function";
//     // console.log(log);
//     // if(document.getElementById("tag1")){
//     //     document.getElementById("tag1").innerHTML = "Hello You";
//     // }

//     // const response = await new Promise ((res,rej)=>{
//     //     setTimeout(() => {
//     //         return 20;
//     //     }, 2000);
//     //     res(400);
//     // }) 


//     // const response = setTimeout(() => {
//     //     return 20;
//     // }, 2000);

//     // console.log(response);


//     // let x = 20;
// }
// //) 
// //()// self invoking funcion 

// //setTimeout(main,2000); // set time out takes function defintion no need to invoke main here 
// //main();

//(function main(){
    var productList = [];
    renderProducts(
       // productList
     );
//})()


function LoadProducts(renderProductListTableWithData){ // callback func -> a func that is send as arg to another function 
    setTimeout(()=>{
        // productList = [
        //     { name: "Product 1", price: "100", description: "A great first product" },
        //     { name: "Product 2", price: "150", description: "Another amazing item" },
        // ]
        productList = productListFromServer;
        renderProductListTableWithData();
    }
    ,2000); // to simulate api call 
}

function renderProducts(
    //productList
    ){
    // fetch the data from server
    // convert the data into html and render it on UI

    //LoadProducts();

//     document.getElementById("data").innerHTML = `
//     <table>
//     <thead>
//         <tr>
//             <th>Product Name</th>
//             <th>Price</th>
//             <th>Description</th>
//         </tr>
//     </thead>
//     <tbody>
//         <tr>
//             <td>Product 1</td>
//             <td>100</td>
//             <td>Description</td>
//         </tr>
//         <tr>
//             <td>Product2</td>
//             <td>200</td>
//             <td>Description</td>
//         </tr>
//     </tbody>
// </table>
//     `

// brower converts this arr to string 
function demo(){
    let arr = [1, 2, 3, 4, 4, 5];
    document.getElementById("tag2").innerHTML =arr;
}


function renderProductListTableWithData(){
    if(productList.length == 0){
        document.getElementById("data").innerHTML = `Loading data from Server.....`;
        return;
    }
    document.getElementById("data").innerHTML = `
    <table>
        <thead>
            <tr>
                <th>Sr. No</th>
                <th>Product Name</th>
                <th>Price</th>
                <th>Description</th>
            </tr>
        </thead>
        <tbody>
            ${
                // Arrays.map takes function definiton that will be executed for each member of the array 
                // map method returns an array 
                // when we render an array , browser converts it to string 
                productList.map((product,index)=>{
                return `
                <tr>
                    <td>${index+1}</td>
                    <td>${product.name}</td>
                    <td>${product.price}</td>
                    <td>${product.description}</td>
                </tr>
                `
            })
        }
        </tbody>
    </table>
    `
    // ${} -> can put any js code inside it 
    }

    LoadProducts(renderProductListTableWithData);
    renderProductListTableWithData();
    //demo();
}
