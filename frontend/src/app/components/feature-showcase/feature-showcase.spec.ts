import { TestBed } from '@angular/core/testing';
import { FeatureShowcase } from './feature-showcase';

describe('FeatureShowcase', () => {
  it('presents the five parts of a simulated day', () => {
    const fixture = TestBed.createComponent(FeatureShowcase);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelectorAll('.showcase__card').length).toBe(5);
    expect(element.textContent).toContain('Le verdict du manager');
  });
});
