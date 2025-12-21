// function along with lexical scope is called closure

// function x() {
//   let a = 9;
//   function y() {
//     console.log(a);
//   }
//   a = 100;
//   // y();
//   return y;
// }

// let z = x();
// console.log(z());

// ======================================
function z() {
  var b = 900;
  function x() {
    var a = 9;
    function y() {
      console.log(a, b);
    }
    a = 100;
    y();
  }
  x();
}
z();
