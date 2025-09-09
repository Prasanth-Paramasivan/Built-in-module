const PizzaShop = require("./eventclass");
const ServeDrink = require("./serve");

const pizzaShop = new PizzaShop();
const serveDrink = new ServeDrink();

pizzaShop.on("order",(size,topping) => {
    console.log(`Baking pizza ${size} with ${topping}`);
    serveDrink.serveDrink(size);
});

pizzaShop.order("Large","Chicken");
pizzaShop.disOrderNum();

// const EventEmitter = require("node:events");

// const emitter = new EventEmitter();

// emitter.on("Order-pizza",(size,topping) => {
//     console.log(`Order received! Baking pizza with ${topping} and ${size}`);
// });

// emitter.on("Order-pizza",(size) => {
//     console.log(`Complement of drink with ${size} pizza`)
// });

// console.log("No bonda we have");

// emitter.emit("Order-pizza","large","vegies");

