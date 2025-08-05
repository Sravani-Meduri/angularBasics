import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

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



 

}
