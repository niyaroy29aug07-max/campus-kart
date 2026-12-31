const items = [
    {title:"Scientific calculator", Price: 400, status: "Available"},
    {title: "Textbook", Price: 350, status: "Sold"},
    {title: "Instrument box", Price: 80, status: "Available"},
    {title: "Lab coat", Price: 100, status: "Sold"},
];
items.forEach(function (item){
console.log(item.title + " - ₹" + item.Price );
});
