import { Component } from '@angular/core';

@Component({
  selector: 'app-firstlevelbasics',
  templateUrl: './firstlevelbasics.component.html',
  styleUrls: ['./firstlevelbasics.component.css']
})
export class FirstlevelbasicsComponent {
  //string interpolation
  title = 'angularBasics';
  ProjectName = "Angular";
  title1 = "BasicApp"

  getCustomerDetails(){
    return "Name is Sravani";
  }


//Property Binding

  CustomerRole = "Admin";
  inputType = "CheckBox";
  isDisabled = true

  //Event Binding

  btnclick(){
    console.log("Button clicked");
  }

  mouseover(){
    console.log("YOu overed over the mouse");
  }

  CaptureData(eventDetails:KeyboardEvent, status:string){
    console.log(eventDetails);
    //console.log(eventDetails.target.value);
    //instead of above console sattement, the best practice is as belwo:
    let element = eventDetails.target as HTMLInputElement
    let data = element.value;
    console.log(data);
  }

  testvalue = "Enter your NAme";

  //usage of [ngmodel] and ngmodelchanege
  sName = "Sravani";

  selectedValue = 2;

  IsChecked = false;

  drpChange(){
    console.log("You have changed teh value");
  }

    modelChange($event:any){
      console.log($event);
    }

    
    //two-way data binding

    xyz = "Angular Basics"

}
