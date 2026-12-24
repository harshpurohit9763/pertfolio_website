import { render, screen } from '@testing-library/react';
import App from './App';
import { calculateTotalExperience, formatExperienceShort } from './data/experience';

test('renders the hero and current job', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /hey, i'm harsh/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'ConceptDash' })).toBeInTheDocument();
});

test('counts overlapping months once', () => {
  const jobs = [{ duration: 'Jan 2025 - Present' }, { duration: 'Dec 2023 - Jan 2025' }];
  expect(calculateTotalExperience(jobs, new Date(2025, 11, 15))).toBe('2 years 1 month');
});

test('short experience is years.months and never reads backwards', () => {
  const jobs = [{ duration: 'Jan 2022 - Present' }];
  const at = (year, month) => formatExperienceShort(jobs, new Date(year, month, 15));
  expect(at(2025, 8)).toBe('3.9 years');
  expect(at(2025, 10)).toBe('3.9 years');
  expect(at(2025, 11)).toBe('4 years');
});
