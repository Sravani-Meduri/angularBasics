import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondlevelbasicsComponent } from './secondlevelbasics.component';

describe('SecondlevelbasicsComponent', () => {
  let component: SecondlevelbasicsComponent;
  let fixture: ComponentFixture<SecondlevelbasicsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SecondlevelbasicsComponent]
    });
    fixture = TestBed.createComponent(SecondlevelbasicsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
