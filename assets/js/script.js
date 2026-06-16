$(document).ready(function () {
  console.log("jQuery funcionando");

  $('[data-bs-toggle="tooltip"]').tooltip();

  $("#enviarCorreo").click(function () {
    alert("El correo fue enviado correctamente...");
  });

  $(".titulo-click").on("click dblclick", function () {
    $(this).css("color", "red");
  });
});

$(".card-title").click(function () {

  $(this)
    .next(".card-text")
    .toggle();

});