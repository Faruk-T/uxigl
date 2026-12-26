const MOBILE_W = 390;
const MOBILE_H = 844;

const DEMO_ROUTES = [
  '/demos/flow-workspace',
  '/demos/cargogl',
  '/demos/synthgl',
  '/demos/tessera',
  '/demos/projectpro',
  '/demos/adlume',
  '/demos/drivepro',
  '/demos/halden',
  '/demos/plusgap',
  '/demos/contentpro',
  '/demos/taskflow',
  '/demos/havendesk',
  '/demos/livacord',
  '/demos/dwellio',
  '/demos/cloudsync',
  '/demos/skillora',
  '/demos/nuvesta',
];

function selectorHint(el: Element): string {
  const tag = el.tagName.toLowerCase();
  const id = el.id ? `#${el.id}` : '';
  const cls =
    typeof el.className === 'string' && el.className.trim()
      ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.')
      : '';
  return `${tag}${id}${cls}`;
}

function isScrollableAncestor(el: Element): boolean {
  let cur: Element | null = el.parentElement;
  while (cur && cur !== document.body && cur !== document.documentElement) {
    const ox = getComputedStyle(cur).overflowX;
    if (ox === 'auto' || ox === 'scroll' || ox === 'hidden' || ox === 'clip') {
      return true;
    }
    cur = cur.parentElement;
  }
  return false;
}

function auditMobileViewport(label: string) {
  cy.window().then((win) => {
    const doc = win.document;
    const vw = win.innerWidth;
    const scrollW = doc.documentElement.scrollWidth;
    const issues: string[] = [];

    if (scrollW > vw + 2) {
      issues.push(`DOCUMENT OVERFLOW: scrollWidth=${scrollW}px > innerWidth=${vw}px`);
    }

    // Check headers/topbars for overflow or clipped buttons
    const headers = Array.from(
      doc.querySelectorAll('header, [class*="topbar"], [class*="dash-header"]')
    ).filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && getComputedStyle(el).display !== 'none';
    });

    for (const h of headers) {
      const hr = h.getBoundingClientRect();
      if (hr.right > vw + 4) {
        issues.push(
          `HEADER OVERFLOW: ${selectorHint(h)} right=${Math.round(hr.right)}px > ${vw}px (w=${Math.round(hr.width)}px)`
        );
      }
      if (h.scrollWidth > h.clientWidth + 4 && getComputedStyle(h).overflowX === 'visible') {
        issues.push(
          `HEADER INNER OVERFLOW: ${selectorHint(h)} scrollW=${h.scrollWidth}px > clientW=${h.clientWidth}px`
        );
      }
      const controls = Array.from(h.querySelectorAll('button, a')).filter((c) => {
        const st = getComputedStyle(c);
        const r = c.getBoundingClientRect();
        return st.display !== 'none' && st.visibility !== 'hidden' && (r.width > 0 || r.height > 0);
      });
      for (const c of controls) {
        const cr = c.getBoundingClientRect();
        const isInScrollable = (() => {
          let p: Element | null = c.parentElement;
          while (p && p !== h) {
            const ox = getComputedStyle(p).overflowX;
            if (ox === 'auto' || ox === 'scroll') return true;
            p = p.parentElement;
          }
          return false;
        })();
        if (!isInScrollable && cr.right > vw + 4) {
          issues.push(
            `HEADER CONTROL CLIPPED: ${selectorHint(c)} ("${(c.textContent || c.getAttribute('aria-label') || '').trim().slice(0, 20)}") right=${Math.round(cr.right)}px > ${vw}px`
          );
        }
      }
    }

    // Check visible elements overflowing right edge outside intentional scroll containers
    const all = Array.from(doc.querySelectorAll('section, main, aside, article, table, nav, div'));
    const seen = new Set<string>();
    for (const el of all) {
      if (seen.size >= 8) break;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || st.position === 'fixed') continue;
      if (st.transform !== 'none') continue;
      const r = el.getBoundingClientRect();
      if (r.width < 40 || r.height < 16) continue;
      if (r.right > vw + 6 && !isScrollableAncestor(el)) {
        const key = `${selectorHint(el)}:${Math.round(r.right)}`;
        if (!seen.has(key)) {
          seen.add(key);
          issues.push(
            `ELEMENT OVERFLOW: ${selectorHint(el)} left=${Math.round(r.left)} right=${Math.round(r.right)} w=${Math.round(r.width)}`
          );
        }
      }
    }

    // Check wide multi-column grids remaining >=3 cols at 390px
    const grids = Array.from(doc.querySelectorAll('*')).filter((el) => {
      const st = getComputedStyle(el);
      if (st.display !== 'grid') return false;
      const r = el.getBoundingClientRect();
      return r.width > 200 && r.height > 40;
    });
    for (const g of grids) {
      const cols = getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean);
      const wideCols = cols.filter((c) => parseFloat(c) > 20).length;
      if (wideCols >= 3 && g.scrollWidth > vw + 4) {
        issues.push(
          `GRID ${wideCols}-COL OVERFLOW: ${selectorHint(g)} cols="${getComputedStyle(g).gridTemplateColumns}" scrollW=${g.scrollWidth}px`
        );
      }
    }

    // Check truncated ("...") ellipsis toolbar/segmented buttons (excluding duration-sized Gantt bars)
    const toolbarItems = Array.from(
      doc.querySelectorAll('button, [role="tab"], .uxu-segmented__item, .uxu-segmented__label')
    ).filter((el) => {
      if (el.classList.contains('tflow-gantt-bar')) return false;
      const st = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return st.display !== 'none' && st.visibility !== 'hidden' && r.width > 0 && r.height > 0;
    });
    for (const item of toolbarItems) {
      const st = getComputedStyle(item);
      if (st.textOverflow === 'ellipsis' && item.scrollWidth > item.clientWidth + 1) {
        issues.push(
          `ELLIPSIS TRUNCATED: ${selectorHint(item)} ("${(item.textContent || '').trim().slice(0, 24)}") scrollW=${item.scrollWidth}px > clientW=${item.clientWidth}px`
        );
      }
    }

    if (issues.length > 0) {
      cy.log(`[AUDIT FAIL] ${label}: ${issues.join(' | ')}`);
    }
    expect(issues, `Mobile layout issues on ${label}:\n- ${issues.join('\n- ')}`).to.deep.equal([]);
  });
}

describe('Mobile Studio, TopHeader, ThemeStudio & Demos E2E Audit (390x844)', () => {
  beforeEach(() => {
    cy.viewport(MOBILE_W, MOBILE_H);
  });

  it('Studio Overview (/dashboard/overview): header, viewport clearance, Theme Studio Drawer', () => {
    cy.visit('/dashboard/overview');
    cy.get('.uxu-dash-header', { timeout: 15000 }).should('be.visible');
    cy.wait(800);

    // Single Dark/Light toggle
    cy.get('.uxu-dash-header button[aria-label*="Karanlık"], .uxu-dash-header button[aria-label*="Dark"]').should(
      'have.length',
      1
    );

    // First workspace content is below the floating 60px header
    cy.get('.uxu-workspace-viewport').then(($vp) => {
      const first = $vp.children().first()[0];
      expect(first, 'workspace first child').to.exist;
      const top = first.getBoundingClientRect().top;
      expect(top, `first content top (${top}px) should clear 60px header`).to.be.at.least(58);
    });

    auditMobileViewport('/dashboard/overview');

    // Open Theme Studio Drawer
    cy.get('.uxu-dash-header').contains('button', /Tema/i).click({ force: true });
    cy.get('.uxu-theme-modal', { timeout: 10000 }).should('be.visible').then(($m) => {
      const r = $m[0].getBoundingClientRect();
      expect(r.left, 'modal left').to.be.at.least(-1);
      expect(r.right, `modal right (${r.right}px) <= ${MOBILE_W}px`).to.be.at.most(MOBILE_W + 2);
    });
    cy.get('[data-testid="uxigl-theme-studio-sidebar"]').should('have.attr', 'aria-orientation', 'horizontal');
    cy.get('[role="tab"]').contains('Renkler').click();
    cy.get('[role="tab"]').contains('Performans').click();
    cy.get('.uxu-theme-modal button[aria-label*="kapat"], .uxu-theme-modal button[aria-label*="Kapat"]').click();
  });

  it('Studio Component Playground (/components/inputs/button & /components/surfaces/card)', () => {
    for (const path of ['/components/inputs/button', '/components/surfaces/card']) {
      cy.visit(path);
      cy.get('.uxu-dash-header', { timeout: 15000 }).should('be.visible');
      cy.wait(600);
      auditMobileViewport(path);
    }
  });

  DEMO_ROUTES.forEach((route) => {
    it(`Demo mobile audit: ${route}`, () => {
      cy.visit(route);
      cy.get('#root', { timeout: 15000 }).should('not.be.empty');
      cy.wait(1200);
      auditMobileViewport(route);
    });
  });

  it('Quality Mode mobile audit (390x844): Studio pages, Theme Studio & screenshots', () => {
    cy.visit('/dashboard/overview');
    cy.get('[data-testid="topbar-quality-toggle"]', { timeout: 15000 }).should('be.visible').then(($btn) => {
      if ($btn.attr('data-quality-mode') !== 'quality') {
        cy.wrap($btn).click();
      }
    });
    cy.get('[data-testid="topbar-quality-toggle"]').should('have.attr', 'data-quality-mode', 'quality');
    cy.wait(1000);
    auditMobileViewport('QUALITY:/dashboard/overview');
    cy.screenshot('quality-overview-mobile', { capture: 'viewport' });

    cy.visit('/dashboard/crm-orders');
    cy.get('.uxu-dash-header', { timeout: 15000 }).should('be.visible');
    cy.wait(1000);
    auditMobileViewport('QUALITY:/dashboard/crm-orders');
    cy.screenshot('quality-orders-mobile', { capture: 'viewport' });

    cy.visit('/components/inputs/button');
    cy.get('.uxu-dash-header', { timeout: 15000 }).should('be.visible');
    cy.wait(1000);
    auditMobileViewport('QUALITY:/components/inputs/button');
    cy.screenshot('quality-playground-mobile', { capture: 'viewport' });

    cy.visit('/components/surfaces/card');
    cy.get('.uxu-dash-header', { timeout: 15000 }).should('be.visible');
    cy.wait(1000);
    auditMobileViewport('QUALITY:/components/surfaces/card');
    cy.screenshot('quality-cards-mobile', { capture: 'viewport' });

    cy.get('.uxu-header-theme-btn').click({ force: true });
    cy.get('.uxu-theme-modal', { timeout: 10000 }).should('be.visible');
    cy.wait(400);
    cy.screenshot('quality-themestudio-mobile', { capture: 'viewport' });
  });

  it('Quality Mode mobile slider drag audit (/components/inputs/slider)', () => {
    cy.visit('/components/inputs/slider');
    cy.get('[data-testid="topbar-quality-toggle"]', { timeout: 15000 })
      .should('be.visible')
      .then(($btn) => {
        if ($btn.attr('data-quality-mode') !== 'quality') {
          cy.wrap($btn).click();
        }
      });
    cy.get('[data-testid="topbar-quality-toggle"]').should('have.attr', 'data-quality-mode', 'quality');
    cy.wait(800);
    auditMobileViewport('QUALITY:/components/inputs/slider');

    cy.get('.touch-none')
      .first()
      .should('have.css', 'touch-action', 'none')
      .then(($track) => {
        const rect = $track[0].getBoundingClientRect();
        cy.wrap($track)
          .trigger('pointerdown', {
            button: 0,
            pointerId: 1,
            pointerType: 'touch',
            clientX: rect.left + rect.width * 0.2,
            clientY: rect.top + rect.height / 2,
            force: true,
          })
          .trigger('pointermove', {
            button: 0,
            pointerId: 1,
            pointerType: 'touch',
            clientX: rect.left + rect.width * 0.85,
            clientY: rect.top + rect.height / 2 + 12,
            force: true,
          })
          .trigger('pointerup', {
            button: 0,
            pointerId: 1,
            pointerType: 'touch',
            clientX: rect.left + rect.width * 0.85,
            clientY: rect.top + rect.height / 2 + 12,
            force: true,
          });
      });

    cy.get('input[type="range"], [role="slider"]').first().then(($el) => {
      const val = Number($el.attr('aria-valuenow') ?? $el.val());
      expect(val, 'slider value after mobile touch drag').to.be.at.least(70);
    });
  });
});
