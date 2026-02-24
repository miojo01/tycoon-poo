class Person {
  constructor(name, age){
    this.name = name;
    this.age = age;
  }
  
  apresentar(){
    console.log(`Hello, my name is ${this.name} and I'm ${this.age} years old.`);
  }
}

class BankAccount {
    #holder;
    #balance;

  constructor(holder, balance = 0){
    this.#holder = holder;
    this.#balance = balance;
  }

  get balance() {
    return this.#balance;
  }

  get holder() {
    return this.#holder;
  }

  deposit(value){
    this.#balance += value;
    console.log(`Amount of ${value} reais withdrawn.`);
    console.log(`Your balance: R$${this.#balance}`);
  }
  
  withdraw(value){
    this.#balance -= value;
    console.log(`Amount of ${value} reais withdrawn.`);
    console.log(`Your balance: R$${this.#balance}`);
  }
  
  viewBalance(){
    console.log(`--------------- Hello, ${this.#holder}! ---------------`)
    console.log(`Balance: R$${this.#balance}`);
  }
}

class Product {
  static NextId = 1;

  constructor(productName, price, quantity){
    this.id = Product.NextId++; //A cada objeto instanciado incrementa +1 ao novo id do próprio.
    this.productName = productName;
    this.price = price;
    this.quantity = quantity;
  }
  
  sell(qty, destinatedAccount){
    if (qty <= 0){
      console.log("Operation canceled! Insert a valid quantity.");
    }
    else if (qty > this.quantity){
      console.log("Operation canceled! Insuficient stock.");
    }
    else{
      let saleResult = qty * this.price;
      this.quantity -= qty;

      destinatedAccount.deposit(saleResult);

      console.log(`You sold: (${qty}x) ${this.productName}!`);
      console.log(`Value obtained: ${saleResult}`);
    }
  }

  restock(qty){
    this.quantity += qty;
    console.log(`Amount of (${qty}x) ${this.productName} succesfully restocked!`);
  }

  totalStockQuantity(){
    console.log(`Total stock - ${this.productName} (${this.quantity}x)`);
  }
}

class Stock {
  constructor(){
    this.products = []
  }

  addProduct(product){ //product = (id oculto, productName, price, quantity)
    const existingProduct = this.products.find(p => p.id === product.id);

    if (existingProduct) {
      existingProduct.quantity += product.quantity;
    }
    else {
      this.products.push(product);
    }
  }

  listStock(){
    console.log("---------------- Stock ----------------")
    this.products.forEach((p) => {
      console.log(`ID: ${p.id} | ${p.productName} | Qtd: ${p.quantity} | Preço: R$${p.price}`);
    });
  }
}

class Market {
  constructor(jsonDataProducts){
    const dataProducts = require('./products.json');

    this.offers = dataProducts.map(item => {
      return new Product(
        item.productName,
        item.price,
        item.quantity = 100
      );
    });
  }

  updatePrices(){
    this.offers.forEach((item, index) => {
      let price = item.price
      let percentage = Math.random() * 0.2 - 0.1
      //Falta terminar aqui
    });
  }
}

const leonardo = new Person("Leonardo", 20); //instanciando nova pessoa
const contaLeo = new BankAccount(leonardo, 500); // instanciando nova conta para tal pessoa

leonardo.apresentar(); 

contaLeo.deposit(100);
contaLeo.viewBalance();

contaLeo.withdraw(50);
contaLeo.viewBalance();