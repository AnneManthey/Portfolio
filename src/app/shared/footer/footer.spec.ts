import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Footer } from './footer';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should link to the legal notice and the privacy policy', () => {
    const links = fixture.nativeElement.querySelectorAll('a.legal') as NodeListOf<HTMLAnchorElement>;
    expect(Array.from(links, link => link.getAttribute('href'))).toEqual(['/legal-notice', '/privacy-policy']);
  });
});
