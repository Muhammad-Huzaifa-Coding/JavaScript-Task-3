// Task 1 : Grocery Bill
function grocerybill(){
let input = prompt("Product Available \n 1.Chicken 300Rs \n 2.Rice 200Rs \n 3.Potato 100Rs");

let products = ["Chicken", "Rice", "Potato"];
let price = [300, 200, 100];

let total = 0;
 console.log("Groxery Bill:");
if (input == "1") {
    console.log("Chicken " + price[0] + "Rs");
    total += price[0];

    input = prompt("Product Available \n 2.Rice 200Rs \n 3.Potato 100Rs");

    if (input == "2") {
        console.log("Rice " + price[1] + "Rs");
        total += price[1];

        input = prompt("Product Available \n 3.Potato 100Rs");

        if (input == "3") {
            console.log("Potato " + price[2] + "Rs");
            total += price[2];
        }

    } else if (input == "3") {
        console.log("Potato " + price[2] + "Rs");
        total += price[2];
    }

}

else if (input == "2") {
    console.log("Rice " + price[1] + "Rs");
    total += price[1];

    input = prompt("Product Available \n 1.Chicken 300Rs \n 3.Potato 100Rs");

    if (input == "1") {
        console.log("Chicken " + price[0] + "Rs");
        total += price[0];

        input = prompt("Product Available \n 3.Potato 100Rs");

        if (input == "3") {
            console.log("Potato " + price[2] + "Rs");
            total += price[2];
        }

    } else if (input == "3") {
        console.log("Potato " + price[2] + "Rs");
        total += price[2];
    }

} 

else if (input == "3") {
    console.log("Potato " + price[2] + "Rs");
    total += price[2];

    input = prompt("Product Available \n 1.Chicken 300Rs \n 2.Rice 200Rs");

    if (input == "1") {
        console.log("Chicken " + price[0] + "Rs");
        total += price[0];

        input = prompt("Product Available \n 2.Rice 200Rs");

        if (input == "2") {
            console.log("Rice " + price[1] + "Rs");
            total += price[1];
        }

    } else if (input == "2") {
        console.log("Rice " + price[1] + "Rs");
        total += price[1];
    }
}

console.log("Total Bill: " + total + "Rs");
}

// Task 2 : Roll Number find
function rollNo(){
let rollNo = [1234, 2345, 4567, 7890, 2222, 4444];

let input = +prompt("Enter 4digit Roll Number to check:");

if (rollNo.includes(input)) {
    console.log(input + "Present");
} else {
    console.log(input + "Absent");
}
}
