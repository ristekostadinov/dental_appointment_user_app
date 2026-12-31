import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { BrandComponent } from '../brand/brand.component';


@Component({
    selector: 'app-navigation',
    imports: [RouterLink, BrandComponent],
    templateUrl: './navigation.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './navigation.component.css'
})
export class NavigationComponent implements OnInit {
  currentUser = null;
  menuOpen = false;
  constructor(private authService: AuthService, private router: Router) {}
  ngOnInit(): void {
    this.authService.currentUser.subscribe((user) => {
      this.currentUser = user;
    });
  }

  logout() {
    this.menuOpen = false;
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
