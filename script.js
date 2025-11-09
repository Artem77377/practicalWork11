
function randomize (arr, arr1) 
{
    for (let i = arr.length - 1; i > 0; i--)
    {
  
        let j = Math.floor(Math.random() * (i + 1)); 
        [arr[i], arr[j]] = [arr[j], arr[i]];
        [arr1[i], arr1[j]] = [arr1[j], arr1[i]];
    } 
} 
let words = ["Improve","Environment","Experience","Decision","Comfortable","Possibility","Describe","Situation","Advice","Prepare"];
let translations = ["покращувати","навколишнє середовище","досвід","рішення","зручний","можливість","описувати","ситуація","порада","готуватися"];

let words1 = words.slice();
let translations1 = translations.slice();

let correct = 0, incorrect = 0, count = 0, actual = 0;

randomize(words1, translations1);

$('.word').text(words1[actual]);
$(".send").on("click", function() {
  $("#noword").remove();
  if(count<10 && $("#input").val().trim().toLowerCase()==""){
    $(".main").append("<p id = 'noword'>Введіть переклад або переходьте далі</p>");
    $("#input").focus();
  } 
  else if(count<10){
    if ($("#input").val().trim().toLowerCase() == translations1[actual].toLowerCase()) {
    correct++;
    $(".correct").text("Правильно: "+ correct);
    $("#input").val("");
  } else {
    incorrect++;
    $(".incorrect").text("Неправильно: "+ incorrect); 
    $("#input").val("");
  }
  count++;
  $("#input").focus();
  words1.splice(actual, 1);
  translations1.splice(actual, 1);
  actual = 0;
  if(count+1<=10){
    $('#wordCount').text((count+1)+"/10");
    $('.word').text(words1[actual]);
  }
  if (count == 10) { 
  $('.box').fadeIn();
  $('.modal').fadeIn();
  $('.result').text("Ваш результат: "+correct*10+"%!");
  $(".main").append("<button id='restart' class = 'send'>Перезапуск</button>");
  }
  }
});

$("#left").on("click", function() {
if(actual != 0){
  actual--;
}
else actual = translations1.length;
$('.word').text(words1[actual]);
 $("#input").focus();
 $("#noword").remove();
});

$("#right").on("click", function() {
if(actual != translations1.length-1){
  actual++;
}
else actual = 0;
$('.word').text(words1[actual]);
 $("#input").focus();
 $("#noword").remove();
});

$(document).on("click","#restart", function() {
count = 0;
correct = 0;
incorrect = 0;
actual = 0;
$("#restart").remove();
$('#input').val('');
$('#wordCount').text(1+"/10");
$(".incorrect").text("Неправильно: "+ incorrect); 
$(".correct").text("Правильно: "+ correct);
words1 = words.slice();
translations1 = translations.slice();
randomize(words1, translations1);
$('.word').text(words1[actual]);
});

$('#close').on('click', function() {
    $('.modal').fadeOut();
    $('.box').fadeOut();
});
