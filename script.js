let unusedList = [
    {name: "crackers", category: "savory", price: .99, inStock: true, quantity: 4},
    {name: "lollipop", category: "sweet", price: .49, inStock: true, quantity: 2},
    {name: "chocolate milk", category: "sweet", price: 1.99, inStock: true, quantity: 3}
];
let snackList = [
    {name: "chips", category: "salty", price: 1.49, inStock: true, quantity: 2},
    {name: "soda", category: "drink", price: 1.99, inStock: false, quantity: 1},
    {name: "granola bar", category: "healthy", price: .99, inStock: true, quantity: 4},
    {name: "chocolate", category: "sweet", price: 1.99, inStock: false, quantity: 1},
    {name: "cheese puffs", category: "savory", price: 1.49, inStock: true, quantity: 3},
    {name: "pretzels", category: "salty", price: 1.99, inStock: false, quantity: 1},
    {name: "fruit", category: "healthy", price: .49, inStock: true, quantity: 5},
    {name: "N/A", category: "N/A", price: "N/A", inStock: "N/A"},
    {name: "N/A", category: "N/A", price: "N/A", inStock: "N/A"},
    {name: "N/A", category: "N/A", price: "N/A", inStock: "N/A"}
];
let cartList = [];

function addToList(){
    if (unusedList[0]){
        let addedSnack = Math.floor(Math.random()*unusedList.length);
        unusedList[addedSnack].inStock = true;
        unusedList[addedSnack].quantity = 5;
        snackList.unshift(unusedList[addedSnack]);
        snackList.pop();
        unusedList.splice(addedSnack, 1);
        update();
    }
    console.log("Added an item to the snack list");
}

function takeFromList(number){
    if (snackList[number].name != "N/A"){
        unusedList.push(snackList[number]);
        snackList[number].inStock = true;
        snackList.splice(number, 1);
        snackList.push({name: "N/A", category: "N/A", price: "N/A", inStock: "N/A"})
    }
    update();
    console.log("Removed an item from the snack list");
}

function addToCart(nameCOP){
    snackList[nameCOP].quantity--;
    let added = false;
    for(let i = 0; i < cartList.length; i++){
        if(cartList[i].name == snackList[nameCOP].name){
            let itemIndex = cartList.findIndex(item => item.name === snackList[nameCOP].name);
            cartList[itemIndex].quantity++;
            added = true;
        }
    }
    if (!added){
        cartList.push({name: snackList[nameCOP].name, price: snackList[nameCOP].price, quantity: 1, category: snackList[nameCOP].category});
    }
    update();
    console.log("Moved an item from the snack list to the cart");
}
let removed = false;
function takeFromCart(number){
    cartList[number].quantity--;
    let removed = false;
    for(let i = 0; i < snackList.length; i++){
        if(snackList[i].name == cartList[number].name){
            let itemIndex = snackList.findIndex(item => item.name === cartList[number].name);
            snackList[itemIndex].quantity++;
            removed = true;
        }
    }
    if (!removed){
        for(i=0;i<10;i++){
            if(snackList[i].name == "N/A"){
                snackList.splice(i, 1, {name: cartList[number].name, category: cartList[number].category, price: cartList[number].price, inStock: true, quantity: 1});
                i = 10;
            }
        }
    }
    if(!cartList[number].quantity){
        cartList.splice(number, 1);
    }
    update();
    console.log("Moved an item from the cart to the snack list");
}

function search(){
    let userSearch = document.getElementById("searchbar").value;
    let searchedItem = NaN;
    for (let i = 0; i < 10; i++){
        if(snackList[i].name == userSearch && snackList[i].name != "N/A"){
            searchedItem = i;
        }
    }
    console.log(searchedItem);
    if(searchedItem || searchedItem == 0){
        snackList.unshift(snackList[searchedItem]);
        snackList.splice(searchedItem+1, 1);
        document.getElementById("error").innerHTML = "";
    } else {
        document.getElementById("error").innerHTML = "No exact matching results";
    }
    update();
    console.log("Searched for an item");
}

let nameOrder = "-"
function sortName(){
    let naCheck = true;
    let taken = 0;
    while(naCheck){
        if (snackList[0] && snackList[snackList.length-1].name == "N/A"){
            snackList.pop();
            taken++;
        } else {
            naCheck = false;
        }
    }
    if (!snackList[0]){
        return;
    }
    if (nameOrder == "-" || nameOrder == "h-l"){
        snackList.sort((a, b) => a.name.localeCompare(b.name));
        nameOrder = "l-h";
        document.getElementById("nameSort").innerHTML = "+";
        console.log("Sorted by name alphabetically");
    } else {
        snackList.sort((a, b) => b.name.localeCompare(a.name));
        nameOrder = "h-l";
        document.getElementById("nameSort").innerHTML = "-";
        console.log("Sorted by name reverse alphabetically");
    }
    for (let i = 0; i < taken; i++){
        snackList.push({name: "N/A", category: "N/A", price: "N/A", inStock: "N/A"});
    }
    document.getElementById("priceSort").innerHTML = "";
    document.getElementById("inStockSort").innerHTML = "";
    update();
}
let priceOrder = "-";
function sortPrice(){
    if (!snackList[0]){
        return;
    }
    if (priceOrder == "-" || priceOrder == "h-l"){
        snackList.sort((a, b) => a.price - b.price);
        priceOrder = "l-h";
        document.getElementById("priceSort").innerHTML = "+";
        console.log("Sorted by price lowest to highest");
    } else {
        snackList.sort((a, b) => b.price - a.price);
        priceOrder = "h-l";
        document.getElementById("priceSort").innerHTML = "-";
        console.log("Sorted by price highest to lowest");
    }
    document.getElementById("nameSort").innerHTML = "";
    document.getElementById("inStockSort").innerHTML = "";
    update();
}
let inStockOrder = "-"
function sortInStock(){
    if (!snackList[0]){
        return;
    }
    let naCheck = true;
    let taken = 0;
    while(naCheck){
        if (snackList[snackList.length-1].inStock == "N/A"){
            snackList.pop();
            taken++;
        } else {
            naCheck = false;
        }
    }
    if (inStockOrder == "-" || inStockOrder == "h-l"){
        snackList.sort((a, b) => b.inStock.toString().localeCompare(a.inStock.toString()));
        inStockOrder = "l-h";
        document.getElementById("inStockSort").innerHTML = "+";
        console.log("Sorted by if it is in stock");
    } else {
        snackList.sort((a, b) => a.inStock.toString().localeCompare(b.inStock.toString()));
        inStockOrder = "h-l";
        document.getElementById("inStockSort").innerHTML = "-";
        console.log("Sorted by if it is not in stock");
    }
    for (let i = 0; i < taken; i++){
        snackList.push({name: "N/A", category: "N/A", price: "N/A", inStock: "N/A"});
    }
    document.getElementById("priceSort").innerHTML = "";
    document.getElementById("nameSort").innerHTML = "";
    update();
}

function stringCartAdd(){
    string = document.getElementById("stringCartAdd").value;
    let splitString = string.split(", ");
    let stringItemIndex = [];
    for(let n=0;n<splitString.length;n++){
        for(let i=0;i<snackList.length;i++){
            if (snackList.findIndex(item => item.name === splitString[n])){
                stringItemIndex.push(snackList.findIndex(item => item.name === splitString[n]));
            }
        }
    }
    for(let i=0;i<stringItemIndex.length;i++){
        addToCart(stringItemIndex[i]);
    }
    document.getElementById("stringCartAdd").value = "";
    console.log("Added 10 of each typed out item to the cart");
}

function purchase(){
    cartList.length = 0;
    alert("Thank you for your purchase!");
    update();
    console.log("Deleted items in the cart");
}

function update(){
    for (let i = 0; i < 10; i++){
        if(snackList[i].quantity){
            snackList[i].inStock = true;
        } else if (snackList[i].name != "N/A") {
            snackList[i].inStock = false;
        } else {
            snackList[i].inStock == "N/A";
        }
        document.getElementById("name"+(i+1)).innerHTML = snackList[i].name;
        document.getElementById("category"+(i+1)).innerHTML = snackList[i].category;
        document.getElementById("price"+(i+1)).innerHTML = "$"+snackList[i].price;
        document.getElementById("stock"+(i+1)).innerHTML = snackList[i].inStock;
        if(snackList[i].quantity){
            document.getElementById("buy"+i).style.display = "block";
            document.getElementById("outStock"+i).innerHTML = "";
        } else {
            document.getElementById("buy"+i).style.display = "none";
            document.getElementById("outStock"+i).innerHTML = "OUT OF STOCK";
        }
        if(snackList[i].name == "N/A"){
            document.getElementById("buy"+i).style.display = "none";
            document.getElementById("outStock"+i).innerHTML = "";
            document.getElementById("remove"+i).style.display = "none";
        } else {
            document.getElementById("remove"+i).style.display = "block";
        }
    }
    let total = 0;
    let purchaseList = [];
    for (let i = 0; i < 10; i++){
        if(!cartList[i]){
            document.getElementById("cartname"+(i+1)).innerHTML = "";
            document.getElementById("cartprice"+(i+1)).innerHTML = "";
            document.getElementById("cartquantity"+(i+1)).innerHTML = "";
            document.getElementById("cartremove"+i).style.display = "none";
        } else {
            document.getElementById("cartname"+(i+1)).innerHTML = cartList[i].name;
            document.getElementById("cartprice"+(i+1)).innerHTML = "$"+cartList[i].price;
            document.getElementById("cartquantity"+(i+1)).innerHTML = cartList[i].quantity;
            document.getElementById("cartremove"+i).style.display = "block";
            total += cartList[i].price*cartList[i].quantity;
            purchaseList.push(cartList[i].name);
            document.getElementById("purchaseList").innerHTML = purchaseList.join(", ");
        }
    }
    if(!purchaseList[0]){
        document.getElementById("purchaseList").innerHTML = "";
    }
    document.getElementById("total").innerHTML = "$"+total;
}

update();