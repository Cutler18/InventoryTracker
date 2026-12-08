
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

/**
 * Root component of the InventoryTracker application.
 *
 * Provides the main navigation bar and displays
 * components based on the active application route.
 */
@Component({
  selector: 'app-root',
  standalone: true,

  // Import Angular routing functionality.
  imports: [RouterLink, RouterOutlet],

  // Specify the component template and stylesheet.
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
