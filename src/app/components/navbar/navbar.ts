import { Component, inject, Renderer2 } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly renderer2 = inject(Renderer2);

  activeF!: string;

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.navigation();
  }

  navigation(): void {
    this.activatedRoute.fragment.subscribe((fragmentId) => {
      if (fragmentId) {
        this.activeF = fragmentId;
        const elemet = this.renderer2.selectRootElement(`#${fragmentId}`, true);
        elemet.scrollIntoView({ behavior: 'smooth' });

        // render2 === > dom ,
        // console.log(fragmentId);
      }
    });
  }
}
