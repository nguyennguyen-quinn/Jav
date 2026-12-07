$(function () {
   var $box = $('#box');
   var isExpanded = false;

   $('#animateButton').on('click', function () {
      isExpanded = !isExpanded;

      $box.stop(true).animate(isExpanded ? {
         left: '260px',
         top: '180px',
         width: '260px',
         height: '180px',
         opacity: 0.85
      } : {
         left: '38px',
         top: '95px',
         width: '200px',
         height: '150px',
         opacity: 0.4
      }, 700);

      $(this)
         .attr('aria-pressed', String(isExpanded))
         .text(isExpanded ? 'Reset' : 'Animate');
   });
});

