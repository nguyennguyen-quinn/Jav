
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

function startBoxAnimation() {
   for (var num = 1; num <= 5; num++) {
      (function (boxNumber) {
         window.setTimeout(function () {
            var box = document.getElementById('div' + boxNumber);
            if (box) {
               box.style.opacity = '1';
               box.style.transform = 'translateX(0)';
            }
         }, boxNumber * 250);
      }(num));
   }
}
