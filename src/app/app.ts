import { Component, signal } from '@angular/core';
import { FlowbiteService } from './services/flowbite-service';
import { initFlowbite } from 'flowbite';
import { Navbar } from './components/navbar/navbar';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';

@Component({
  selector: 'app-root',
  imports: [Navbar, Home, About],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('tailwindcss');

  constructor(private flowbiteService: FlowbiteService) {}

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
}
