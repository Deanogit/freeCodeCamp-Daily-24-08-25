// Character Battle
// Given two strings representing your army and an opposing army, each character from your army battles the character at the same position from the opposing army using the following rules:

// Characters a-z have a strength of 1-26, respectively.
// Characters A-Z have a strength of 27-52, respectively.
// Digits 0-9 have a strength of their face value.
// All other characters have a value of zero.
// Each character can only fight one battle.
// For each battle, the stronger character wins. The army with more victories, wins the war. Return the following values:

// "Opponent retreated" if your army has more characters than the opposing army.
// "We retreated" if the opposing army has more characters than yours.
// "We won" if your army won more battles.
// "We lost" if the opposing army won more battles.
// "It was a tie" if both armies won the same number of battles.

// function battle(myArmy, opposingArmy) {
//console.log(myArmy, opposingArmy)
// check length is equal
//if (myArmy.length === opposingArmy.length) {
//  console.log("Equal, fight on!");
//  for (let i = 0; i <= myArmy.length - 1; i++) {
// chars a-z 0-26
//  if (myArmy[i].charCodeAt(0) > 67 && myArmy[i].charCodeAt(0) < 122) {
//  console.log(myArmy[i].charCodeAt(0) - 67)
//  } else if (myArmy[i].charCodeAt(0) > )
// chars A-Z 27-52

//  }
// } else if (myArmy.length > opposingArmy.length) {
//  console.log("Opponent retreated")
//} else if (myArmy.length < opposingArmy.length){
//  console.log("We retreated")
// }
//  return myArmy;
// }

function battle(myArmy, opposingArmy) {
  let aL = myArmy.length;
  let bL = opposingArmy.length;
  if (aL < bL) {
    return 'We retreated';
  } else if (aL > bL) {
    return 'Opponent retreated';
  } else {
    for (let i = 0; i <= aL - 1; i++) {
      let myChar = myArmy[i].charCodeAt(0);
      let opChar = opposingArmy[i].charCodeAt(0);
      console.log(myChar, opChar);

      //if () {}
      // identify what kind of character
    }
  }
}
