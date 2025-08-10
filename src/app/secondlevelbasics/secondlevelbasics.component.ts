import { Component } from '@angular/core';

@Component({
  selector: 'app-secondlevelbasics',
  templateUrl: './secondlevelbasics.component.html',
  styleUrls: ['./secondlevelbasics.component.css']
})
export class SecondlevelbasicsComponent {
  //To trigger class based on condition
    IsStatus = false;
changepara(){
  // setInterval(() =>{
  //     this.IsStatus = !this.IsStatus
  //   }, 2000)

  setTimeout(()=>{
    this.IsStatus = !this.IsStatus
  }, 5000)




    //this.IsStatus = true;
    //this.IsStatus = !this.IsStatus;
}
    //public SecondlevelbasicsComponent(){
      
      
    
  

  //ng style
  divcolor = 'blue';
  divfontsize = '30px';
  divText = "This is a second level component";
  ChangeColor(){
    this.divcolor = 'red';
  }
  resetcolor(){
    this.divcolor = 'yellow';
  }
  othercolor(){
    this.divcolor = 'pink';
  }

  
}
