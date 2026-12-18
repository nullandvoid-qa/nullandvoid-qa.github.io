/**
 * Tests for certificate/render.js — CertificateRenderer API and DOM population.
 *
 * html2canvas and fetch are unavailable in jsdom, so we mock fetch and test
 * the renderer error paths and API shape.
 */

const fs = require('fs');
const path = require('path');

const renderSrc = fs.readFileSync(
  path.join(__dirname, '..', '..', 'certificate', 'render.js'),
  'utf8'
);

describe('CertificateRenderer', () => {
  beforeEach(() => {
    // Run render.js in the jsdom global context
    // eslint-disable-next-line no-eval
    eval(renderSrc);

    document.body.innerHTML = '';
    delete window.html2canvas;
  });

  afterEach(() => {
    delete window.fetch;
    delete window.requestAnimationFrame;
    delete window.CertificateRenderer;
  });

  it('exports CertificateRenderer with renderCertificate function', () => {
    expect(window.CertificateRenderer).toBeDefined();
    expect(typeof window.CertificateRenderer.renderCertificate).toBe('function');
  });

  it('rejects with a descriptive error when fetch fails (no server)', async () => {
    window.fetch = jest.fn().mockRejectedValue(new Error('network error'));

    await expect(
      window.CertificateRenderer.renderCertificate({ recipient: { name: 'Test' }, course: { name: 'QA' } })
    ).rejects.toThrow('CertificateRenderer: template load failed');
  });

  it('rejects with descriptive error when template HTML does not contain certificate-root', async () => {
    window.fetch = jest.fn().mockResolvedValue({
      ok: true,
      text: () => Promise.resolve('<html><body><div id="wrong-id"></div></body></html>'),
    });

    await expect(
      window.CertificateRenderer.renderCertificate({ recipient: { name: 'Test' }, course: { name: 'QA' } })
    ).rejects.toThrow('certificate-root not found');
  });

  it('resolves with a data URL when html2canvas is available and template loads', async () => {
    // Build a minimal template that matches the expected structure
    const templateHtml = `
      <html><body>
        <div id="certificate-root">
          <div id="student-name">RECIPIENT NAME</div>
          <div id="course-title">Title</div>
          <div id="course-description">Desc</div>
          <div id="duration">40 Hours</div>
          <div id="issued">—</div>
          <div id="verify-code">NVA-XXXX</div>
          <div id="verify-hint">verify.html</div>
          <div id="skills-row"></div>
        </div>
      </body></html>
    `;

    window.fetch = jest.fn().mockResolvedValue({ ok: true, text: () => Promise.resolve(templateHtml) });
    window.requestAnimationFrame = (cb) => cb();

    const fakeCanvas = { toDataURL: jest.fn(() => 'data:image/png;base64,TEST') };
    window.html2canvas = jest.fn().mockResolvedValue(fakeCanvas);

    const payload = {
      recipient: { name: 'Ana Silva' },
      course: { name: 'Basic Testing', description: 'QA fundamentals', duration: '40 Hours' },
      credential: { id: 'NVA-ABCD1234', issued: '2026-01-15T00:00:00.000Z' },
      skills: ['Manual Testing', 'BDD', 'Automation'],
    };

    const dataUrl = await window.CertificateRenderer.renderCertificate(payload);
    expect(dataUrl).toBe('data:image/png;base64,TEST');
    expect(window.html2canvas).toHaveBeenCalled();
  });

  it('populates student name in uppercase, course title, and skill chips', async () => {
    const templateHtml = `
      <html><body>
        <div id="certificate-root">
          <div id="student-name">RECIPIENT NAME</div>
          <div id="course-title">Title</div>
          <div id="course-description">Desc</div>
          <div id="duration">40h</div>
          <div id="issued">—</div>
          <div id="verify-code">NVA-XXXX</div>
          <div id="verify-hint">verify.html</div>
          <div id="skills-row"></div>
        </div>
      </body></html>
    `;

    window.fetch = jest.fn().mockResolvedValue({ ok: true, text: () => Promise.resolve(templateHtml) });
    window.requestAnimationFrame = (cb) => cb();

    let capturedRoot;
    window.html2canvas = jest.fn().mockImplementation((el) => {
      capturedRoot = el;
      return Promise.resolve({ toDataURL: () => 'data:image/png;base64,OK' });
    });

    await window.CertificateRenderer.renderCertificate({
      recipient: { name: 'João Teste' },
      course: { name: 'Frontend Forge', description: 'Cypress and Playwright', duration: '50 Hours' },
      credential: { id: 'NVA-DEADBEEF', issued: '2026-06-01T00:00:00.000Z' },
      skills: ['Cypress', 'Playwright', 'E2E'],
    });

    expect(capturedRoot.querySelector('#student-name').textContent).toBe('JOÃO TESTE');
    expect(capturedRoot.querySelector('#course-title').textContent).toContain('Frontend Forge');
    expect(capturedRoot.querySelector('#verify-code').textContent).toBe('NVA-DEADBEEF');
    expect(capturedRoot.querySelector('#skills-row').innerHTML).toContain('Cypress');
    expect(capturedRoot.querySelector('#skills-row').innerHTML).toContain('Playwright');
    expect(capturedRoot.querySelector('#skills-row').querySelectorAll('.skill-chip').length).toBe(3);
  });
});

