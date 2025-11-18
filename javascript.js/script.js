let namestebtn = document.querySelector('button');
namestebtn.addEventListener('click', inputmsg);


function inputmsg (){
  let name = prompt('enter the name of student');
  namestebtn.textContent = 'roll no 45' + name;
}