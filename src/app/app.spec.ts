import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { provideRouter } from '@angular/router';


/**describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
      //  RouterTestingModule
      provideRouter
      ],
      declarations: [
        App
      ],
    }).compileComponents();
  }); */
describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],                 // لأن App standalone
      providers: [provideRouter([])]  // هنا مش في imports
    }).compileComponents();
  });
  it(`should create the app`, () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as Art'Shop'`, () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Shop');
  });

  it(`should render Art`, () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.content span')?.textContent).toContain('Shop app is running!');
  });
});
