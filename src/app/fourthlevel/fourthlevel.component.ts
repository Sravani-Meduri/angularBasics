import { Component, ContentChild, ElementRef, TemplateRef, ViewChild, ViewContainerRef } from '@angular/core';


@Component({
  selector: 'app-fourthlevel',
  templateUrl: './fourthlevel.component.html',
  styleUrls: ['./fourthlevel.component.css']
})
export class FourthlevelComponent {
//viewchild
@ViewChild('firstname')  userfirstname:ElementRef<any>   //since we have known the return type, we can put Element Ref
@ViewChild('sometxt') sometxt1:ElementRef<any>
@ContentChild('spantxt1') smalltxt1:ElementRef<any>
@ContentChild('spantxt2') smalltxt2:ElementRef<any>
@ContentChild('spantxt3') smalltxt3:ElementRef<any>
@ViewChild('sampletxt',{read:TemplateRef}) sampletxt1:TemplateRef<any>
@ViewChild('refcontainer', {read:ViewContainerRef}) refcontainer1:ViewContainerRef;
numbers = [1,2,3,4,5];
  
btnclick(){
  console.log(this.userfirstname);
  console.log(this.userfirstname.nativeElement.value);
  console.log(this.sometxt1);
  console.log(this.sometxt1.nativeElement.innerText)
  console.log(this.smalltxt1);
  console.log(this.smalltxt2);
  console.log(this.smalltxt3);



  

}
btnclick1(){
  console.log(this.sampletxt1);  //here we will get console but we don't get output i.e. HElloworld which we have given in psan in html.
  //In order to acheivet hat in UI through ng-container, we use the below process:(see lines 17)
  this.refcontainer1.insert(this.sampletxt1.createEmbeddedView(null));
  //instead of taking null, if we want a particular name :
   this.refcontainer1.insert(this.sampletxt1.createEmbeddedView({myname : "Sravani"}));
}
}
