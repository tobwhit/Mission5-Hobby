// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
$("#btnSubmit").click(function () {
    
    let numHours = parseInt($("#numHours").val());
    let numPrice = parseInt($("#numPrice").val());
    console.log(numHours);
    console.log(numPrice);
    
    let numTotal = numPrice * numHours;
    
    console.log(numTotal);
    $("#numTotal").val(numTotal);
})