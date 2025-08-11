import { Component } from '@angular/core';

@Component({
  selector: 'app-thirdlevel',
  templateUrl: './thirdlevel.component.html',
  styleUrls: ['./thirdlevel.component.css']
})
export class ThirdlevelComponent {
CustomerEligibility = true;

// eventClick(element:any){
// console.log(element);
// }

//For intelligence purpose, we us elike below instead of above
eventClick(el:HTMLParagraphElement){
console.log(el.innerText);

if(el.innerText == "Hey!!!I am good"){
  //console.log("I am good");
  this.answer = "I am good"
}
else{
  //console.log("I am not good");
  this.answer = "I am not"
}
}

//instead of printing in console like above, le t us print directly in UI, For that need to declare one varible in ts file
answer= ""

//taking list of strings for description of ng For
data = ["Dosa", "Idly","Sambar" ];
foodDefaultValue = 2;
setValue = -1;
eventDecideFood(){
  this.foodDefaultValue = this.setValue;
}

data1 = [{itemNo : 101, itemName: "Biryani"},
  {itemNo : 102, itemName: "Noodles"},
  {itemNo : 103, itemName: "FriedRice"}
]
foodDefaultValue1 = 101;
columnnames = ["ItemNo", "ItemName"];

customerID =2;

}
