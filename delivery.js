//delivery.js - დაითვალოს შეკვეთის მიტანის საფასური
//Rules: უფასოა წევრებისთვის ან 50 ლარზე მეტი შეკვეთისთვის
//სხვა შემთხვევაში 3ლარი + 0.5 ლარი ყოველ კილომეტრზე

//data
const orderTotal = 20;
const distanceKm = 15;
const isMember = false;


// calculation
const paidFee = 3 + 0.5 * distanceKm;


// decision
let deliveryFee;
if(isMember || orderTotal >=50){
    deliveryFee = 0;
}else {
    deliveryFee =paidFee;
}


 // result
console.log(`შეკვეთა ${orderTotal} ლარია, მანძილი ${distanceKm} კმ, მიტანა ღირს ${deliveryFee} ლარი.`);