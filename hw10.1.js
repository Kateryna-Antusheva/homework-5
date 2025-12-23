var arr = `[
    {
        userName:"Test",
        lastName:"Test",
        email:"test.test@gmail.com"
    },
    {
        userName:"Dmitro",
        lastName:"Porohov",
        <email:"dmitro.porohov@yahoo.com>"
    },
    {
        userName:"Andrii",
        lastName:"",
        email:"andrii@mail.ru" 
    }
]`;
var emails = arr.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi) || [];

var correctEmails = [];
for (let e of emails) {
    if (/@(gmail|yahoo)\.com$/i.test(e)) {
        correctEmails.push(e);
}
}
console.log(correctEmails);
