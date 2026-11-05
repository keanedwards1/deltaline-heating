import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import SymptomPicker from '@/components/islands/SymptomPicker';

describe('SymptomPicker', () => {
  it('prefills booking with the chosen symptom', async () => {
    render(<SymptomPicker />);
    await userEvent.click(screen.getByRole('button', { name: 'No heat' }));
    expect(screen.getByRole('button', { name: 'No heat' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('link', { name: /book a visit/i })).toHaveAttribute(
      'href',
      '/book?service=heating-repair&symptom=no-heat',
    );
  });

  it('shows the safety warning first for a gas or burning smell', async () => {
    render(<SymptomPicker />);
    await userEvent.click(screen.getByRole('button', { name: 'Gas or burning smell' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/leave your home now/i);
    expect(screen.getByRole('link', { name: /^Call \(/ })).toHaveAttribute(
      'href',
      expect.stringMatching(/^tel:/),
    );
    expect(screen.queryByRole('link', { name: /book a visit/i })).not.toBeInTheDocument();
  });
});
