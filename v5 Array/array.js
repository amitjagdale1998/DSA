const a = [];
a.push("hello");
a.push(2);
a.push(4);
a[7] = 7;
console.log(a[2]);
console.log(a[4]);
console.log(a);

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("Max no of array without using sort");

const arr = [10, 12, 1, 24, 6, 7, 8, 90];

process.stdout.write(arr + "\n");
let max = arr[0];
for (let i = 1; i <= arr.length; i++) {
  if (max < arr[i]) {
    max = arr[i];
  }
}
console.log(max);
// process.stdout.write(max + " ");

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("Max 2nd no of array without using sort");

const arr2 = [1, 2, 3, 4, 5, 5, 6, 6, 6, 6, 61, 90];
console.log(arr2);
let max2 = arr[0];
let ans;
for (let i = 1; i < arr2.length; i++) {
  if (max2 < arr2[i]) {
    ans = max2;
    max2 = arr2[i];
  }
}
process.stdout.write(ans + "\n");

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("Reverse array not using reverse function");

const re1 = [10, 11, 12, 13, 14, 14, 15];
const re2 = [];
let i = re1.length;
for (let j = 0; j <= re1.length; j++) {
  re2[j] = re1[i];
  i--;
}

process.stdout.write(re2 + "\n");

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("Reverse array not using reverse function and extra new array");

let v1 = [10, 11, 12, 13, 14, 15, 16, 17, 18];
let arrlength = v1.length;
let s = arrlength - 1;
for (let i = 0; i < arrlength / 2; i++) {
  temp = v1[i]; //10

  v1[i] = v1[s]; //18

  v1[s] = temp; //10
  s--;
}
process.stdout.write("reverse array without new array" + v1 + "\n");

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("Create 2 set same values of 0 and 1");

let demo = [1, 0, 1, 0, 1, 0, 0, 0]; // exdemo1mple
let j = 0;
for (let i = 0; i < demo.length; i++) {
  if (demo[i] === 0) {
    temp = demo[i];
    demo[i] = demo[j];
    demo[j] = temp;
    j++;
  }
}

process.stdout.write(demo + "\n");

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log(
  "WAP move right side all positive element and negative element left side"
);

const arr1 = [1, 2, -1, 2, -3, 5, 6, -9];
let k = 0;
for (let i = 0; i <= arr1.length; i++) {
  if (arr1[i] < 0) {
    let temp = arr1[i]; //-1
    arr1[i] = arr1[k]; //0
    arr1[k] = temp;
    k++;
  }
}
process.stdout.write(arr1 + "\n");

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("WAP left rotation by 1 array");
const x = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let tempX = x[0];
for (let i = 0; i <= x.length - 1; i++) {
  x[i] = x[i + 1];
}
console.log(tempX);
x[x.length - 1] = tempX;
process.stdout.write(x + "\n");

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("WAP right  rotation by 1 array");

const y = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let tempY = y[y.length - 1];
for (let i = y.length - 1; i >= 0; i--) {
  y[i] = y[i - 1]; //x[0]=1,x[1]=x[2],
  console.log(y[i]);
}
y[0] = tempY;
process.stdout.write(y + "\n");

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("WAP right and left rotaion by n element   rotation by 1 array");
console.log("left rotate");
const d = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const n = 2;
let tempD;
for (let i = 0; i <= n - 1; i++) {
  tempD = d[0];
  console.log(tempD);
  for (let j = 0; j < d.length; j++) {
    d[j] = d[j + 1];
  }
  // console.log(i, d.length);
  d[d.length - 1] = tempD;
}
process.stdout.write(d + "\n");

console.log("right rotate");

const e = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const o = 3;
let tempE = 0;
for (let i = 1; i <= o; i++) {
  tempE = e[e.length - 1];
  for (let j = e.length - 1; j >= 0; j--) {
    e[j] = e[j - 1];
  }
  e[0] = tempE;
}
process.stdout.write(e + "\n");
