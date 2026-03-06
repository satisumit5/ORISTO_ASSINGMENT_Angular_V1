import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="navbar-brand" (click)="navigateHome()">
        <div class="brand-icon">📋</div>
        <div class="brand-text">
          <h2>Oritso</h2>
          <span class="brand-subtitle">Task Management</span>
        </div>
      </div>

      <div class="navbar-menu">
        <a routerLink="/tasks" routerLinkActive="active" class="navbar-item">
          <i class="icon-tasks"></i>
          <span>Tasks</span>
        </a>
        <a routerLink="/tasks/new" routerLinkActive="active" class="navbar-item">
          <i class="icon-add"></i>
          <span>New Task</span>
        </a>
      </div>

      <div class="navbar-actions">
        <div class="navbar-search">
          <input
            type="text"
            placeholder="🔍 Quick search..."
            class="search-input"
            (keyup.enter)="onSearch($event)"
          />
        </div>
        <div class="navbar-user">
          <div class="user-avatar">👤</div>
          <div class="user-info">
            <span class="user-name">Sumit Sati</span>
            <span class="user-role">Administrator</span>
          </div>
          <div class="user-menu-toggle" (click)="toggleUserMenu()">
            <span class="menu-icon">▼</span>
          </div>
        </div>
      </div>
    </nav>

    <div class="user-menu" [class.show]="showUserMenu">
      <div class="menu-item">
        <span>⚙️ Settings</span>
      </div>
      <div class="menu-item">
        <span>📊 Reports</span>
      </div>
      <div class="menu-item">
        <span>🚪 Logout</span>
      </div>
    </div>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 0 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      position: sticky;
      top: 0;
      z-index: 1000;
      height: 70px;
      backdrop-filter: blur(10px);
    }

    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      transition: transform 0.2s ease;
    }

    .navbar-brand:hover {
      transform: scale(1.02);
    }

    .brand-icon {
      font-size: 2rem;
      background: rgba(255, 255, 255, 0.2);
      padding: 8px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .brand-text h2 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: -0.5px;
    }

    .brand-subtitle {
      font-size: 0.75rem;
      opacity: 0.8;
      font-weight: 400;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .navbar-menu {
      display: flex;
      gap: 8px;
    }

    .navbar-item {
      color: white;
      text-decoration: none;
      padding: 12px 20px;
      border-radius: 10px;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
      position: relative;
      overflow: hidden;
    }

    .navbar-item::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      transition: left 0.5s;
    }

    .navbar-item:hover::before {
      left: 100%;
    }

    .navbar-item:hover {
      background: rgba(255, 255, 255, 0.15);
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    }

    .navbar-item.active {
      background: rgba(255, 255, 255, 0.25);
      font-weight: 600;
      box-shadow: 0 2px 10px rgba(0,0,0,0.15);
    }

    .icon-tasks::before { content: '📋'; }
    .icon-add::before { content: '➕'; }

    .navbar-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .navbar-search {
      position: relative;
    }

    .search-input {
      background: rgba(255, 255, 255, 0.15);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 25px;
      padding: 8px 16px;
      color: white;
      font-size: 14px;
      width: 200px;
      transition: all 0.3s ease;
    }

    .search-input::placeholder {
      color: rgba(255, 255, 255, 0.7);
    }

    .search-input:focus {
      outline: none;
      background: rgba(255, 255, 255, 0.25);
      border-color: rgba(255, 255, 255, 0.5);
      width: 250px;
      box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
    }

    .navbar-user {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      padding: 8px 16px;
      border-radius: 25px;
      transition: all 0.3s ease;
      position: relative;
    }

    .navbar-user:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .user-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
    }

    .user-info {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      font-weight: 600;
      font-size: 14px;
    }

    .user-role {
      font-size: 12px;
      opacity: 0.8;
    }

    .user-menu-toggle {
      display: flex;
      align-items: center;
      transition: transform 0.3s ease;
    }

    .user-menu-toggle:hover .menu-icon {
      transform: rotate(180deg);
    }

    .user-menu {
      position: absolute;
      top: 100%;
      right: 0;
      background: white;
      border-radius: 8px;
      box-shadow: 0 8px 25px rgba(0,0,0,0.15);
      min-width: 180px;
      opacity: 0;
      visibility: hidden;
      transform: translateY(-10px);
      transition: all 0.3s ease;
      z-index: 1001;
      margin-top: 8px;
    }

    .user-menu.show {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .menu-item {
      padding: 12px 16px;
      cursor: pointer;
      transition: background 0.2s ease;
      color: #495057;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .menu-item:hover {
      background: #f8f9fa;
    }

    .menu-item:first-child {
      border-radius: 8px 8px 0 0;
    }

    .menu-item:last-child {
      border-radius: 0 0 8px 8px;
    }

    @media (max-width: 768px) {
      .navbar {
        flex-direction: column;
        height: auto;
        padding: 16px;
        gap: 16px;
      }

      .navbar-menu {
        order: 2;
        width: 100%;
        justify-content: center;
      }

      .navbar-actions {
        order: 3;
        width: 100%;
        justify-content: space-between;
      }

      .search-input {
        width: 150px;
      }

      .search-input:focus {
        width: 180px;
      }
    }
  `]
})
export class NavbarComponent {
  private router = inject(Router);
  showUserMenu = false;

  navigateHome() {
    this.router.navigate(['/tasks']);
  }

  onSearch(event: any) {
    const searchTerm = event.target.value;
    // Navigate to tasks with search parameter
    this.router.navigate(['/tasks'], { queryParams: { search: searchTerm } });
  }

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
  }
}