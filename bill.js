// რესტორნის ანგარიშის განაწილება მეგობრებს შორის

const billText = "100"; // ანგარიში ტექსტის სახით
const friends = 3;      // მეგობრების რაოდენობა (შეგიძლია შეცვალო 4-ით შესამოწმებლად)
const wallet = 50;      // თანხა საფულეში

const bill = Number(billText);

const leftover = bill % friends;
const share = (bill - leftover) / friends;

console.log("სრული ანგარიში:", bill);
console.log("თითოეული მეგობრის წილი:", share);
console.log("დარჩენილი ნაშთი:", leftover);

const isEvenFriends = friends % 2 === 0;
console.log("მეგობრების რაოდენობა ლუწია:", isEvenFriends);

const canPay = wallet >= share && bill > 0;
console.log("საკმარისია თანხა საფულეში და ანგარიში 0-ზე მეტია:", canPay);

console.log(Number("ten"));
// Number("ten") ბეჭდავს NaN-ს (Not a Number), რადგან სიტყვა "ten" არ არის რიცხვითი ჩანაწერი და JavaScript მას რიცხვად ვერ გარდაქმნის.