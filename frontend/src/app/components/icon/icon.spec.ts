import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Icon } from './icon';

describe('Icon', () => {
  let fixture: ComponentFixture<Icon>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Icon);
  });

  it('draws the requested icon, hidden from screen readers', () => {
    fixture.componentRef.setInput('name', 'search');
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.getAttribute('aria-hidden')).toBe('true');
    expect(element.querySelector('svg circle')).not.toBeNull();
  });

  it('can fill the shape, for an active favourite', () => {
    fixture.componentRef.setInput('name', 'heart');
    fixture.componentRef.setInput('filled', true);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('svg.icon--filled')).not.toBeNull();
  });
});
