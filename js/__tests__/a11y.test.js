const fs = require('fs');
const path = require('path');

describe('Accessibility basics', () => {
  const root = path.join(__dirname, '..', '..');
  const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

    it('keeps an accessible search field and modal close button', () => {
    expect(indexHtml).toContain('for="global-search"');
    expect(indexHtml).toContain('id="global-search"');
    expect(indexHtml).toMatch(/data-i18n-label="search\.label"/);
    expect(indexHtml).toContain('id="onboarding-close"');
    expect(indexHtml).toContain('data-i18n-title="onboarding.close"');
    expect(indexHtml).toContain('class="sr-only"');
  });
});
