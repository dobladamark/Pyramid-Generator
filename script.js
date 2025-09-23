function pyramid(pattern, rows, isDown) {
  let result = "\n";

  
  let start = isDown ? rows - 1 : 0;
  let end = isDown ? -1 : rows;
  let step = isDown ? -1 : 1;

  for (let i = start; i !== end; i += step) {
    let spaces = " ".repeat(rows - i - 1);
    let chars = pattern.repeat(2 * i + 1);
    result += spaces + chars + "\n";
  }

  return result;
}


console.log(pyramid("o", 4, false));
