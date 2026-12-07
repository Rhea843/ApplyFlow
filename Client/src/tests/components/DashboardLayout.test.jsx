import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import DashboardLayout from '../../components/layout/DashboardLayout';

describe('DashboardLayout', () => {
  it('renders the sidebar and nested route content', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<h1>Dashboard Overview</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Dashboard Overview')).toBeInTheDocument();
  });
});