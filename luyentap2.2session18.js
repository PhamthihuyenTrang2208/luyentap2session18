let list=[{
    numberAndName:"1. HTML",
    complete: false,
},
{
    numberAndName:"2. CSS",
    complete: false,
},
{
    numberAndName:"3. Basic of javascript",
    complete: false,
},
{
    numberAndName:"4. Node package Manager",
    complete: false,
},
{
    numberAndName:"5.Git",
    complete: false,
}];
do{
let userInput= prompt('Hãy nhập vào một chữ cái trong các chữ cái C/R/U/D/E:');
if(userInput!=="C"&&userInput!=="R"&&userInput!=="U"&&userInput!=="D"&&userInput!=="E" ){
    alert("vui lòng nhập chữ cái hợp lệ");
}
else if(userInput==="C"){
    let numberAndName=prompt("bạn có thể nhập vào khóa học mới");
    let complete=prompt("cập nhật trạng thái khóa học");
    list.push({numberAndName:numberAndName,complete:complete});
    Play(list);
}
else if( userInput==="R"){
    console.log("Thông tin khóa học:");
    Play(list);
}
else if(userInput==="U"){
 let a= +prompt("Nhập ví trí bạn muốn update:");
 if  (a >=0&&a< list.length)
 {let newName= prompt("Hãy nhập tên mới");
    let newStatus= prompt("Nhập trạng thái mới:");
    list[a].numberAndName=newName;
    list[a].complete=newStatus;
    console.log("khóa học sau khi được cập nhật:");
    Play(list);
    }
else{
    alert("Không tồn tại vị trí này.");
}}
else if(userInput=== "D"){
    let del=+prompt("Bạn muốn xóa khóa học ở vị trí nào?");
    if(del>=0&&del<list.length){
        list.splice(del,1);
        console.log(`đã xóa khóa học ở vị trí ${del}`);
        Play(list);
    }
    else{
        alert("Không tồn tại vị trí này.");
    }
}
else if(userInput==="E"){
    alert(`“Cảm ơn bạn đã đến với Rikkei Academy”`);
    break;
}
}
while(true);
function Play(object){
    list.forEach(object=>{
    console.log(object.numberAndName);
    console.log(`Complete:${object.complete}`);
});}