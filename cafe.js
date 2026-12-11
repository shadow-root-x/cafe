// კაფის შეკვეთა   


const cafeName = "Corner Cafe";
const customer = "Nino";
const drink = "Latte";
let cupCount = 1;
let totalPrice = 6;
let isPaid = false;
const phone = "591401548"
const tableNumber = 4

console.log("Corner Cafe is open")


console.log("Customer name: " + customer);
console.log("order: " + cupCount + " x " + drink);
console.log("total: " + totalPrice + " GEL");
console.log("paid: " + isPaid);


console.log(typeof customer + " " + typeof cupCount + " " + typeof isPaid);


// template literals 


console.log(`Customer name: ${customer}`);
console.log(`order: ${cupCount} x ${drink}`);
console.log(`total: ${totalPrice} GEL`);
console.log(`paid: ${isPaid}`);


/* შეკვეთა შეიცვალა რადგან ჭიქის რაოდენობა გავზარდეთ 1-ით
და ფასი გაორმაგდა */
const orderLine = `order: ${cupCount} x ${drink}`

cupCount = cupCount + 1;
totalPrice = totalPrice + 6;
isPaid = true;


console.log("--- after changes ---");


console.log(`Order: ${cupCount} x ${drink}`);
console.log(`Total: ${totalPrice} GEL`);
console.log(`Paid: ${isPaid}`);


// ჩეკი
console.log("=================================================")
console.log(`              ---${cafeName}---`); 
console.log("=================================================");
console.log("=================================================");
console.log ("             -=-=-=-=Receipt=-=-=-=-");
console.log(`Customer:                    =-=  ${customer}      =-= `);
console.log(`Order:                       =-=  ${cupCount} x ${drink} =-= `);
console.log(`Total:                       =-=  ${totalPrice} GEL    =-=`);
console.log(`Paid:                        =-=  ${isPaid}      =-=`);
console.log("================================================");
console.log('                             12/12/2024 12:00 PM');
console.log("================================================");
console.log("     Thank you for visiting our cafe ")
console.log("------------------------------------------------");


console.log(orderLine)
//მიზეზი ისაა, რომ orderLine შეიქმნა მაშინ, როცა cupCount ჯერ 1 იყო, ხოლო template literal მნიშვნელობას ქმნის ერთხელ და მოგვიანებით ცვლადის შეცვლა მას აღარ ცვლის.
console.log(typeof phone +" "+ typeof tableNumber)
//რადგან ტელეფონის ნომერი ბრჭყალებშია  ხოლო მაგიდის ნომერი ციფრით წერია