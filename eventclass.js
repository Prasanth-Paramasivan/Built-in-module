const EventEmitter = require("events");


class PizzaShop extends EventEmitter{
    constructor(){
        super();
        this.orderNum = 0;
    }

    order(size,topping){
        this.orderNum++;
        this.emit("order",size,topping);
    }

    disOrderNum(){
        console.log(`Current order number : ${this.orderNum}`);
    }

}

module.exports=PizzaShop;

