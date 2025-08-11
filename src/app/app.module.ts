import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import {TestCompComponent} from './test-comp/test-comp.component';
import { FirstlevelbasicsComponent } from './firstlevelbasics/firstlevelbasics.component';
import { SecondlevelbasicsComponent } from './secondlevelbasics/secondlevelbasics.component';
import { ThirdlevelComponent } from './thirdlevel/thirdlevel.component';
import { FourthlevelComponent } from './fourthlevel/fourthlevel.component';



@NgModule({
  declarations: [
    AppComponent,
    TestCompComponent,
    FirstlevelbasicsComponent,
    SecondlevelbasicsComponent,
    ThirdlevelComponent,
    FourthlevelComponent,
    
    

  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
