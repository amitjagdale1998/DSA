console.log("WAP suing function revres array,not use reverse method ");
const prompt = require("prompt-sync")();
let a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function reverse() {
  let j = 0;
  const b = [];

  for (let i = a.length - 1; i >= 0; i--) {
    b[j] = a[i];
    j++;
  }
  process.stdout.write(b + "\n");
}

reverse();

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("left rotation by giveing ueser value");
const k = prompt("number of conatiner for shift:");
arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function leftRoation(k) {
  for (let i = 0; i <= k - 1; i++) {
    temp = arr[0];
    for (let j = 0; j <= arr.length - 1; j++) {
      arr[j] = arr[j + 1];
    }
    arr[arr.length - 1] = temp;
  }
  process.stdout.write(arr + "\n");
}
leftRoation(k);

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("remove dublicates from sorted array");

const array3 = [1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 9];
const resultArray = [];

function removeDuplicateArray() {
  let k = 0;

  for (let i = 0; i <= array3.length - 1; i++) {
    let exist = false;

    for (let j = 0; j <= k - 1; j++) {
      if (array3[i] === resultArray[j]) {
        exist = true;
        break;
      }
    }
    if (!exist) {
      resultArray[k] = array3[i];
      k++;
    }
  }
  process.stdout.write(resultArray + "\n");
}
removeDuplicateArray();
