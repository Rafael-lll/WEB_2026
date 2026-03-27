function trianguloCentralizado(n: number): void {
  for (let i = 1; i <= n; i++) {
    let espacos = " ".repeat(n - i);
    let uns = "1 ".repeat(i).trim();
    console.log(espacos + uns);
  }
}

trianguloCentralizado(5);
