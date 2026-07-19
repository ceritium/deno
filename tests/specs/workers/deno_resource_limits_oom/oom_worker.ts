// Allocate memory until the isolate's heap limit is reached.
const arrays: number[][] = [];
while (true) {
  arrays.push(new Array(1024 * 1024).fill(0));
}
