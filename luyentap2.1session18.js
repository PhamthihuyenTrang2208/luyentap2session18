let product=[
{id:1, name:`Milk`, count:100},
{id:2,name:`Orange`, count:100},
{id:3,name:`Butter`, count:100},
];
product.push({id:4,name:`Coconut`,count:100},
    {id:5,name:`Apple`,count:100},
);
playList(product);
let index=product.findIndex(object=>object.id===2);
if(index!==-1){
product.splice(index,1);
console.log("sau khi xóa đối tượng id=2");
playList(product);
}
let idx=product.findIndex(object=>object.id===3);
if(idx!==3){
product[idx].count=0;
console.log("mảng sau khi chỉnh sửa:")
playList(product);}
let findID=product.findIndex(object=>object.name===`Butter`);
if(findID!==-1){
console.log(`có "Butter" trong mảng"product"`);
playList(product);
}
else{
    console.log(`Không có dữ liệu bạn tìm kiếm`);
}
function playList(object){
    product.forEach(object=>{
    console.log(`id: ${object.id}`);
    console.log(`name: ${object.name}`);
    console.log(`count: ${object.count}`);});
}
