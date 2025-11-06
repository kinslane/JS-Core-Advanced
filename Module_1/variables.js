function testScope() {
  {
    var xVar = 'var';
    let xLet = 'let';
    const xConst = 'const';

    console.log('Внутри блока:');
    console.log(xVar);   
    console.log(xLet);   
    console.log(xConst); 
  }

  console.log('Вне блока:');
  console.log(xVar);   // видно
  console.log(xLet);   // Error
  console.log(xConst); // ReferenceError
}

testScope();
