import { Component,HostListener, OnInit } from '@angular/core';
import { ThemeService } from 'src/app/core/services/theme.service';
import packageJson from '../../../../../../package.json';
import { MenuService } from '../../services/menu.service';
import { RouterLink } from '@angular/router';
import { SidebarMenuComponent } from './sidebar-menu/sidebar-menu.component';
import { AngularSvgIconModule } from 'angular-svg-icon';
import { NgClass, NgIf } from '@angular/common';

@Component({
    selector: 'app-sidebar',
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.scss'],
    imports: [
        NgClass,
        NgIf,
        AngularSvgIconModule,
        SidebarMenuComponent,
        RouterLink,
    ]
})
export class SidebarComponent implements OnInit {
  
  public appJson: any = packageJson;
  showRightMenu: boolean = true;
  windowInnerWidth: number = window.innerWidth;
  constructor(public themeService: ThemeService, public menuService: MenuService) {}

  ngOnInit(): void {
    this.updateRightMenuVisibility();
  }
  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.windowInnerWidth = window.innerWidth;
    this.updateRightMenuVisibility();
  }
  updateRightMenuVisibility(): void {
    // اندازه‌ی حداکثر برای نمایش منو در حالت تبلت
    const tabletMaxWidth = 768;

    // تنظیم وضعیت نمایش منو بر اساس اندازه پنجره
    this.showRightMenu = this.windowInnerWidth > tabletMaxWidth;
  }

  // سایر متدها
  public toggleSidebar() {
    this.menuService.toggleSidebar();
  }

  toggleTheme() {
    this.themeService.theme = !this.themeService.isDark ? 'dark' : 'light';
  }


}
