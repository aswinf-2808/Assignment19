import {
  Directive,
  ElementRef,
  HostListener
} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})

export class Highlight {

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter')

  onMouseEnter(){

    this.el.nativeElement.style.transform = 'scale(1.03)';
    this.el.nativeElement.style.transition = '0.3s';
    this.el.nativeElement.style.boxShadow =
    '0px 10px 25px rgba(0,0,0,0.2)';

  }

  @HostListener('mouseleave')

  onMouseLeave(){

    this.el.nativeElement.style.transform = 'scale(1)';
    this.el.nativeElement.style.boxShadow = 'none';

  }

}