import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { JobCarousel } from './job-carousel';

describe('JobCarousel', () => {
  let fixture: ComponentFixture<JobCarousel>;
  let element: HTMLElement;
  const activeDot = (): number =>
    Array.from(element.querySelectorAll('.job-carousel__dots button')).findIndex((dot: Element) =>
      dot.classList.contains('job-carousel__dot--active'),
    );

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(JobCarousel);
    fixture.detectChanges();
    element = fixture.nativeElement;
  });

  it('shows 9 job windows on 3 pages, each linking to the matching offers', () => {
    expect(element.querySelectorAll('.job-carousel__window').length).toBe(9);
    expect(element.querySelectorAll('.job-carousel__dots button').length).toBe(3);
    expect(element.querySelector('.job-carousel__window a')?.getAttribute('href')).toBe('/offers?job=infirmier');
  });

  it('moves between pages with the arrows and the dots, and loops', () => {
    const [previous, next] = Array.from(element.querySelectorAll<HTMLButtonElement>('.job-carousel__arrows button'));

    next.click();
    fixture.detectChanges();
    expect(activeDot()).toBe(1);

    previous.click();
    previous.click();
    fixture.detectChanges();
    expect(activeDot()).toBe(2);

    element.querySelectorAll<HTMLButtonElement>('.job-carousel__dots button')[0].click();
    fixture.detectChanges();
    expect(activeDot()).toBe(0);
    expect(element.querySelector<HTMLElement>('.job-carousel__track')?.style.transform).toBe('translateX(-0%)');
  });
});
