const prompt = require("prompt-sync")();

const data = Number(prompt("Enter the number of rows:"));
if (data) {
  for (let i = 1; i <= data; i++) {
    console.log("*");
  }
}

// if (data) {
//   for (let i = 1; i <= data; i++) {
//     process.stdout.write("*");
//     process.stdout.write("*\n");
//   }
// }

process.stdout.write(
  "**********************************************************************************************\n"
);

// print 4 times horizontal line seprate single line

if (data) {
  for (let j = 1; j <= 4; j++) {
    for (let i = 1; i <= data; i++) {
      process.stdout.write("* ");
    }
    process.stdout.write("\n");
  }
  process.stdout.write("\n");
}

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("write angle trangle");

if (data) {
  for (let i = 1; i <= data; i++) {
    for (let j = 1; j <= i; j++) {
      process.stdout.write("* ");
    }
    process.stdout.write("\n");
  }
  process.stdout.write("\n");
}

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("write angle trangle 1,12,123");

if (data) {
  for (let i = 1; i <= data; i++) {
    for (let j = 1; j <= i; j++) {
      process.stdout.write(j.toString());
    }
    process.stdout.write("\n");
  }
  process.stdout.write("\n");
}

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("write angle trangle A,AB,ABCD");

if (data) {
  for (let i = 1; i <= data; i++) {
    let a = 65;
    for (let j = 1; j <= i; j++) {
      process.stdout.write(String.fromCharCode(a) + " ");
      a++;
    }

    process.stdout.write("\n");
  }
  process.stdout.write("\n");
}

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("Inverted  write angle trangle A,AB,ABCD");

if (data) {
  for (let i = data; i >= 1; i--) {
    let a = 90; //65+26
    for (let j = i; j >= 1; j--) {
      process.stdout.write(String.fromCharCode(a) + " ");
      a--;
    }

    process.stdout.write("\n");
  }
  process.stdout.write("\n");
}

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("x pattern");

if (data) {
  for (let i = 1; i <= data; i++) {
    for (let j = 1; j <= data; j++) {
      if (i + j == 6) {
        process.stdout.write("*");
      }
      if (i == j) {
        process.stdout.write("* ");
      } else {
        process.stdout.write(" ");
      }
    }
    process.stdout.write("\n");
  }
}

process.stdout.write(
  "**********************************************************************************************\n"
);

console.log("V pattern");

if (data) {
  const a = data * 2;
  for (let i = 1; i <= a; i++) {
    for (let j = 1; j <= a; j++) {
      process.stdout.write("*");
    }
    process.stdout.write("\n");
  }
  process.stdout.write("\n");
}
