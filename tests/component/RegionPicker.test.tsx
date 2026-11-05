import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import RegionPicker from '@/components/islands/RegionPicker';
import { $region, initRegion, REGION_KEY } from '@/lib/region';

describe('RegionPicker', () => {
  beforeEach(() => {
    $region.set('bay-area');
    document.documentElement.removeAttribute('data-region');
  });

  it('updates the page, phone links and storage when changed', async () => {
    document.body.innerHTML =
      '<a data-phone-link href="tel:+1"><span data-phone-text>old</span></a>';
    const container = document.body.appendChild(document.createElement('div'));
    render(<RegionPicker />, { container });

    await userEvent.selectOptions(screen.getByLabelText('Your area:'), 'central-valley');

    expect(document.documentElement.dataset.region).toBe('central-valley');
    expect(document.querySelector('[data-phone-text]')).toHaveTextContent('(209) 555-0167');
    expect(document.querySelector('a[data-phone-link]')).toHaveAttribute(
      'href',
      'tel:+12095550167',
    );
    expect(localStorage.getItem(REGION_KEY)).toBe('central-valley');
  });

  it('leaves numbers pinned to a region alone', async () => {
    document.body.innerHTML =
      '<a data-phone-link data-phone-fixed href="tel:+14155550142"><span data-phone-text>(415) 555-0142</span></a>';
    const container = document.body.appendChild(document.createElement('div'));
    render(<RegionPicker />, { container });

    await userEvent.selectOptions(screen.getByLabelText('Your area:'), 'central-valley');

    expect(document.querySelector('[data-phone-text]')).toHaveTextContent('(415) 555-0142');
  });

  it('restores a saved region and ignores invalid values', () => {
    localStorage.setItem(REGION_KEY, 'central-valley');
    initRegion();
    expect($region.get()).toBe('central-valley');

    localStorage.setItem(REGION_KEY, 'mars');
    initRegion();
    expect($region.get()).toBe('bay-area');
  });
});
