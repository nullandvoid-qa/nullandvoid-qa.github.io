/**
 * CertificateRenderer — renders certificate/template.html with real data via html2canvas.
 *
 * Usage: window.CertificateRenderer.renderCertificate(payload) -> Promise<string> (data URL PNG)
 *
 * Falls back to a plain canvas render when html2canvas is unavailable.
 */
(function (global) {
  "use strict";

  // Resolve the template URL relative to this script's own location so it
  // works at any domain (GitHub Pages, localhost, file://).
  function getTemplateUrl() {
    try {
      var scripts = document.querySelectorAll('script[src]');
      for (var i = 0; i < scripts.length; i++) {
        var src = scripts[i].src || '';
        if (src.indexOf('certificate/render.js') !== -1) {
          return src.replace('render.js', 'template.html');
        }
      }
    } catch (e) { /* ignore */ }
    // Best-effort absolute path
    return '/certificate/template.html';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function populateRoot(root, data) {
    var setText = function (id, value) {
      var el = root.querySelector('#' + id);
      if (!el) return;
      el.textContent = value || el.textContent;
    };

    var recipientName  = (data && data.recipient && data.recipient.name) || (data && data.recipient) || '';
    var courseTitle    = (data && data.course && data.course.name) || (data && data.course) || '';
    var courseDesc     = (data && data.course && (data.course.description || data.course.subtitle)) || '';
    var duration       = (data && data.course && data.course.duration) || (data && data.duration) || '40 Hours';
    var credentialId   = (data && data.credential && data.credential.id) || '';
    var verifyHint     = credentialId
      ? 'nullandvoid-qa.github.io/verify.html?code=' + credentialId.replace(/^NVA-/, '')
      : 'nullandvoid-qa.github.io/verify.html';

    var rawDate = data && data.credential && data.credential.issued;
    var issued;
    try {
      issued = rawDate
        ? new Date(rawDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        : new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (e) {
      issued = rawDate || new Date().toLocaleDateString();
    }

    if (recipientName) setText('student-name', recipientName.toUpperCase());
    if (courseTitle)   setText('course-title', courseTitle);
    if (courseDesc)    setText('course-description', 'Completed all required lessons and demonstrated practical knowledge in ' + courseDesc);
    var nameElement = root.querySelector('#student-name');
    if (nameElement && recipientName.length > 34) nameElement.style.fontSize = '42px';
    if (nameElement && recipientName.length > 52) nameElement.style.fontSize = '34px';
    setText('duration', duration);
    setText('issued', issued);
    if (credentialId)  setText('verify-code', credentialId);
    setText('verify-hint', verifyHint);

    // Skills chips
    var skillsRow = root.querySelector('#skills-row');
    if (skillsRow) {
      var skills = (data && Array.isArray(data.skills) && data.skills.length)
        ? data.skills.slice(0, 6)
        : ['Testing', 'Automation', 'Quality Assurance'];
      skillsRow.innerHTML = skills.map(function (s) {
        return '<span class="skill-chip">' + escapeHtml(s) + '</span>';
      }).join('');
    }
  }

  async function renderCertificate(data) {
    var templateUrl = getTemplateUrl();
    var wrapper;
    var root;

    try {
      var res = await fetch(templateUrl, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var text = await res.text();
      var parser = new DOMParser();
      var doc = parser.parseFromString(text, 'text/html');
      var tplRoot = doc.getElementById('certificate-root');
      var tplStyles = Array.from(doc.querySelectorAll('style')).map(function (s) { return s.textContent; }).join('\n');

      if (!tplRoot) throw new Error('certificate-root not found in template.html');

      wrapper = document.createElement('div');
      wrapper.style.cssText = 'position:fixed;left:-9999px;top:0;width:1200px;height:850px;overflow:hidden;z-index:-1';
      wrapper.id = 'nv-cert-render-wrapper';

      if (tplStyles) {
        var styleEl = document.createElement('style');
        styleEl.textContent = tplStyles;
        wrapper.appendChild(styleEl);
      }
      wrapper.appendChild(tplRoot);
      document.body.appendChild(wrapper);
      root = tplRoot;

      populateRoot(root, data);

      // Give the browser one frame to apply styles
      await new Promise(function (resolve) { requestAnimationFrame(resolve); });

    } catch (err) {
      if (wrapper && wrapper.parentNode) wrapper.parentNode.removeChild(wrapper);
      throw new Error('CertificateRenderer: template load failed — ' + err.message);
    }

    var dataUrl;

    if (window.html2canvas) {
      try {
        var canvas = await window.html2canvas(root, {
          width: 1200,
          height: 850,
          scale: 2,
          useCORS: true,
          backgroundColor: '#f7f7f2',
          logging: false,
        });
        dataUrl = canvas.toDataURL('image/png');
      } catch (renderErr) {
        if (wrapper && wrapper.parentNode) wrapper.parentNode.removeChild(wrapper);
        throw new Error('CertificateRenderer: html2canvas failed — ' + renderErr.message);
      }
    } else {
      // Minimal text-only fallback when html2canvas is not available
      var fb = document.createElement('canvas');
      fb.width = 1200; fb.height = 850;
      var ctx = fb.getContext('2d');
      ctx.fillStyle = '#f7f7f2'; ctx.fillRect(0, 0, 1200, 850);
      ctx.fillStyle = '#356859'; ctx.font = 'bold 32px Arial'; ctx.textAlign = 'center';
      ctx.fillText('CERTIFICATE OF COMPLETION', 600, 160);
      ctx.fillStyle = '#14251f'; ctx.font = 'bold 60px Arial';
      var name = (data && data.recipient && data.recipient.name) || '';
      ctx.fillText(name.toUpperCase(), 600, 300);
      ctx.fillStyle = '#69736c'; ctx.font = '22px Arial';
      var cname = (data && data.course && data.course.name) || '';
      ctx.fillText(cname, 600, 360);
      dataUrl = fb.toDataURL('image/png');
    }

    if (wrapper && wrapper.parentNode) wrapper.parentNode.removeChild(wrapper);
    return dataUrl;
  }

  global.CertificateRenderer = { renderCertificate: renderCertificate };
})(window);
