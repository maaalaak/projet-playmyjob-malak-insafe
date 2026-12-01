import { ViewportScroller } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

describe('Footer', () => {
  let fixture: ComponentFixture<Footer>;
  let element: HTMLElement;
  const scrollToPosition = vi.fn();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: ViewportScroller, useValue: { scrollToPosition } }],
    });
    fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();
    element = fixture.nativeElement;
  });

  it('shows the authors, the course, the navigation and the popular jobs', () => {
    expect(element.textContent).toContain('Malak et Insafe');
    expect(element.textContent).toContain('Master MIAGE');
    expect(element.querySelectorAll('nav').length).toBe(2);
    expect(element.querySelector('a[href="/offers?job=infirmier"]')).not.toBeNull();
  });

  it('scrolls back to the top of the page', () => {
    element.querySelector<HTMLButtonElement>('.footer__top')!.click();

    expect(scrollToPosition).toHaveBeenCalledWith([0, 0]);
  });
});
