import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RepairEstimator from '@/components/islands/RepairEstimator';

const suggestion = () => within(screen.getByRole('list', { name: 'Our suggestion' }));
const setSlider = (id: 'est-age' | 'est-cost', value: number) =>
  fireEvent.change(document.getElementById(id)!, { target: { value } });

describe('RepairEstimator', () => {
  it('explains the number instead of showing it alone', () => {
    render(<RepairEstimator />);
    expect(screen.getByText(/How we worked it out/).parentElement).toHaveTextContent(
      '11 × $400 = 4,400. Under 3,000 usually favors a repair',
    );
  });

  it('highlights a plain-language verdict', () => {
    render(<RepairEstimator />);
    setSlider('est-age', 4);
    expect(suggestion().getByText('Repair it')).toHaveAttribute('aria-current', 'true');
    setSlider('est-age', 20);
    setSlider('est-cost', 1000);
    expect(suggestion().getByText('Replace it')).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('link', { name: 'Get a replacement quote' })).toHaveAttribute(
      'href',
      '/book?service=ac-installation&age=20&quote=1000',
    );
  });

  it('says when age tipped the decision', () => {
    render(<RepairEstimator />);
    setSlider('est-age', 15);
    setSlider('est-cost', 250);
    expect(screen.getByText(/How we worked it out/).parentElement).toHaveTextContent(
      'At 15 years or older',
    );
  });
});
