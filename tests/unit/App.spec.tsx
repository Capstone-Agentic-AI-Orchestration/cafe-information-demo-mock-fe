import { renderToString } from 'react-dom/server';

import { App } from '../../src/App';

describe('App', () => {
  it('renders the cafe story, featured menu, and contact information', () => {
    const html = renderToString(<App />);

    expect(html).toContain('Kape &amp; Co. Roasters');
    expect(html).toContain('Rooted here.');
    expect(html).toContain('Honey Oat Latte');
    expect(html).toContain('₱190');
    expect(html).toContain('18 Jupiter Street');
    expect(html).toContain('hello@kapeandco.ph');
  });

  it('renders accessible menu filters and a catering inquiry form', () => {
    const html = renderToString(<App />);

    expect(html).toContain('aria-label="Filter menu by category"');
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('Non-Coffee');
    expect(html).toContain('Pastries');
    expect(html).toContain('id="name" required');
    expect(html).toContain('type="email" required');
    expect(html).toContain('Send a catering inquiry');
  });

  it('supports a custom cafe title', () => {
    expect(renderToString(<App title="Kape & Co. Makati" />)).toContain('Kape &amp; Co. Makati');
  });
});
