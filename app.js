var formContent = document.getElementById('form-content');
console.log(formContent.nodeType); //1

var lastName = document.getElementById('lastName');
console.log(lastName.nodeType);//1
console.log(lastName.childNodes);//text

console.log(lastName.childNodes[0].nodeValue = "new text");

console.log(lastName.firstChild);//text
console.log(lastName.lastChild);//text

console.log(lastName.nextSibling);//text
console.log(lastName.previousSibling);//text

var email = document.getElementById('email');
console.log(email.parentNode);//#div.form-content
console.log(email.nodeType);//1