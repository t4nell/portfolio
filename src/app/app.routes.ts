import { Routes } from '@angular/router';
import { Home } from './layout/home/home';
import { LegalNotice } from './layout/legal_notice/legalNotice';
import { PrivacyPolicy } from './layout/privacy_policy/privacyPolicy';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'legal-notice', component: LegalNotice },
  { path: 'privacy-policy', component: PrivacyPolicy },
  { path: '**', redirectTo: '' }
];
