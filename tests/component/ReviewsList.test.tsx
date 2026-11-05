import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import ReviewsList from '@/components/islands/ReviewsList';
import { cities } from '@/data/regions';
import { reviews } from '@/data/reviews';
import { getService } from '@/data/services';

const cards = () => within(screen.getAllByRole('list')[0]!).getAllByRole('listitem');

describe('ReviewsList', () => {
  it('reveals reviews a page at a time and moves focus to the first new one', async () => {
    const user = userEvent.setup();
    render(<ReviewsList reviews={reviews} />);
    expect(cards()).toHaveLength(9);
    expect(screen.getByRole('status')).toHaveTextContent(`Showing 9 of ${reviews.length}`);

    await user.click(screen.getByRole('button', { name: 'Show more reviews' }));
    expect(cards()).toHaveLength(18);
    expect(cards()[9]).toHaveFocus();
  });

  it('starts from the first page again when a filter changes', async () => {
    const user = userEvent.setup();
    render(<ReviewsList reviews={reviews} />);
    await user.click(screen.getByRole('button', { name: 'Show more reviews' }));
    await user.click(screen.getByRole('button', { name: 'Central Valley' }));
    expect(cards()).toHaveLength(9);
  });

  it('hides the button when everything fits, and keeps the sample label', () => {
    render(<ReviewsList reviews={reviews} limit={3} />);
    expect(cards()).toHaveLength(3);
    expect(screen.queryByRole('button', { name: 'Show more reviews' })).toBeNull();
    expect(screen.getByText(/Sample reviews shown/)).toBeInTheDocument();
  });
});

describe('sample reviews', () => {
  it('have unique ids and quotes', () => {
    expect(new Set(reviews.map((review) => review.id)).size).toBe(reviews.length);
    expect(new Set(reviews.map((review) => review.quote)).size).toBe(reviews.length);
  });

  it('cover every city, in the right region', () => {
    for (const city of cities) {
      const local = reviews.filter((review) => review.city === city.name);
      expect(local.length, city.name).toBeGreaterThanOrEqual(5);
      expect(local.every((review) => review.region === city.region), city.name).toBe(true);
    }
  });

  it('only mention radiant heating where it is offered', () => {
    const areas = getService('radiant-heating')?.regions ?? [];
    reviews
      .filter((review) => review.service === 'Radiant heating')
      .forEach((review) => expect(areas).toContain(review.region));
  });
});
