import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TarjetaPublicacionComponent } from './tarjeta-publicacion.component';

describe('TarjetaPublicacionComponent', () => {
  let component: TarjetaPublicacionComponent;
  let fixture: ComponentFixture<TarjetaPublicacionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [TarjetaPublicacionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaPublicacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
