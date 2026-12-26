type RenderMode = 'performance' | 'quality';

const PREFS_KEY = 'uxu.theme.preferences';

const ALL_DOC_COMPONENTS = [
  'button',
  'input',
  'password',
  'textarea',
  'select',
  'checkbox',
  'switch',
  'slider',
  'currency',
  'datepicker',
  'tags',
  'dropzone',
  'card',
  'carousel',
  'tabs',
  'segmented',
  'accordion',
  'stepper',
  'sidebar',
  'topheader',
  'modal',
  'drawer',
  'popover',
  'tooltip',
  'command',
  'alert',
  'toast',
  'badge',
  'chip',
  'avatar',
  'progress',
  'skeleton',
  'statcard',
  'datatable',
  'kanban',
  'calendar',
  'clock',
  'messenger',
  'icons',
  'liquid-glass',
  'sheetgl',
  'filemangl',
  'aurora',
] as const;

type DocComponentId = (typeof ALL_DOC_COMPONENTS)[number];

function visitDocWithMode(id: DocComponentId, mode: RenderMode) {
  cy.visit(`/docs/${id}`, {
    onBeforeLoad(win) {
      let existing: Record<string, unknown> = {};
      try {
        existing = JSON.parse(win.localStorage.getItem(PREFS_KEY) || '{}') || {};
      } catch {
        existing = {};
      }
      win.localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          ...existing,
          webglEnabled: mode === 'quality',
          reducedMotion: false,
        })
      );
    },
  });
  cy.get('.uxu-doc-preview__stage', { timeout: 15000 }).should('be.visible');
  // Allow lazy Liquid Glass bridges to settle in Quality mode
  cy.wait(mode === 'quality' ? 450 : 120);
}

function assertStageHealth(id: string, mode: RenderMode) {
  cy.window().then((win) => {
    const doc = win.document;
    const overflow = doc.documentElement.scrollWidth - win.innerWidth;
    expect(overflow, `[${mode}] /docs/${id} document horizontal overflow`).to.be.at.most(2);
  });
  cy.get('.uxu-doc-preview__stage')
    .first()
    .then(($stage) => {
      const r = $stage[0].getBoundingClientRect();
      expect(r.height, `[${mode}] /docs/${id} stage height`).to.be.greaterThan(30);
    });
}

function assertUnclippedVisible(selector: string, label: string) {
  cy.get(selector)
    .filter(':visible')
    .first()
    .should('be.visible')
    .then(($el) => {
      const r = $el[0].getBoundingClientRect();
      expect(r.width, `${label} width`).to.be.greaterThan(40);
      expect(r.height, `${label} height`).to.be.greaterThan(24);
      expect(getComputedStyle($el[0]).visibility, `${label} visibility`).not.to.equal('hidden');
    });
}

const SEG_ITEM = '[role="tab"], [role="radio"]';

const INTERACTION_CHECKS: Record<DocComponentId, (mode: RenderMode) => void> = {
  button: () => {
    cy.get('.uxu-doc-preview__stage').within(() => {
      // Sync toggle flips aria-pressed
      cy.contains('button', 'Sync').then(($btn) => {
        const before = $btn.attr('aria-pressed');
        cy.wrap($btn).click();
        cy.wrap($btn).should('have.attr', 'aria-pressed', before === 'true' ? 'false' : 'true');
      });

      // Filters collapsible opens real interactive dropdown panel & updates badge count
      cy.contains('button', 'Filters').as('filtersBtn');
      cy.get('@filtersBtn').should('have.attr', 'aria-expanded', 'false').click();
      cy.get('@filtersBtn').should('have.attr', 'aria-expanded', 'true');
      assertUnclippedVisible('[data-testid="button-demo-filters-panel"]', 'Filters panel');
      cy.get('[data-testid="button-demo-filters-panel"]')
        .contains('[role="button"], button', 'Status: Active')
        .click();
      cy.get('[data-testid="button-demo-filters-panel"]').should('contain.text', '3 active filters');
      cy.get('@filtersBtn').click();
      cy.get('[data-testid="button-demo-filters-panel"]').should('not.exist');

      // Export split menu opens unclipped and reports selection
      cy.get('button[aria-label="Ek aksiyon seçenekleri"]').click();
      assertUnclippedVisible('.uxu-btn-split-menu', 'Export split menu');
      cy.get('.uxu-btn-split-menu').contains('button', 'Export CSV (.csv)').click();
      cy.get('.uxu-btn-split-menu').should('not.exist');
      cy.get('[data-testid="button-demo-export-status"]').should('contain.text', '.csv');
    });
  },
  input: () => {
    cy.get('.uxu-doc-preview__stage input').first().should('be.visible').clear().type('qa@truncgil.com').should('have.value', 'qa@truncgil.com');
  },
  password: () => {
    cy.get('.uxu-doc-preview__stage input').eq(1).clear().type('mismatch');
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Passwords do not match');
    cy.get('.uxu-doc-preview__stage input').eq(1).clear().type('UxiGL!2026');
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Passwords match');
  },
  textarea: () => {
    cy.get('.uxu-doc-preview__stage textarea').first().should('be.visible').type(' Verified.');
  },
  select: () => {
    cy.get('.uxu-doc-preview__stage').within(() => {
      cy.contains('button', 'Frankfurt').click();
    });
    assertUnclippedVisible('[role="listbox"], .uxu-select-menu, .uxu-select__dropdown', 'Select dropdown');
    cy.get('[role="option"], .uxu-select__option').contains('Istanbul').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Istanbul');
  },
  checkbox: () => {
    cy.get('.uxu-doc-preview__stage [role="checkbox"]').first().then(($cb) => {
      const expected = $cb.attr('aria-checked') === 'true' ? 'false' : 'true';
      cy.get('.uxu-doc-preview__stage [role="checkbox"]').first().click();
      cy.get('.uxu-doc-preview__stage [role="checkbox"]').first().should('have.attr', 'aria-checked', expected);
    });
  },
  switch: () => {
    cy.get('.uxu-doc-preview__stage [role="switch"]').first().then(($sw) => {
      const before = $sw.attr('aria-checked');
      cy.wrap($sw).click({ force: true });
      cy.wrap($sw).should('have.attr', 'aria-checked', before === 'true' ? 'false' : 'true');
    });
    cy.get('.uxu-doc-preview__stage [role="switch"][disabled], .uxu-doc-preview__stage [role="switch"][aria-disabled="true"]').should('exist');
  },
  slider: (mode) => {
    if (mode === 'quality') {
      cy.get('.uxu-doc-preview__stage .touch-none')
        .first()
        .should('have.css', 'touch-action', 'none')
        .then(($track) => {
          const r = $track[0].getBoundingClientRect();
          cy.wrap($track)
            .trigger('pointerdown', { button: 0, pointerId: 1, pointerType: 'touch', clientX: r.left + r.width * 0.2, clientY: r.top + r.height / 2, force: true })
            .trigger('pointermove', { button: 0, pointerId: 1, pointerType: 'touch', clientX: r.left + r.width * 0.85, clientY: r.top + r.height / 2 + 8, force: true })
            .trigger('pointerup', { button: 0, pointerId: 1, pointerType: 'touch', clientX: r.left + r.width * 0.85, clientY: r.top + r.height / 2 + 8, force: true });
        });
    } else {
      cy.get('.uxu-doc-preview__stage input[type="range"]').first().should('exist').invoke('val', 50).trigger('change', { force: true });
    }
  },
  currency: () => {
    cy.get('.uxu-doc-preview__stage input').first().should('be.visible');
    cy.get('.uxu-doc-preview__stage').invoke('text').should('match', /KDV|VAT/);
  },
  datepicker: () => {
    cy.get('.uxu-doc-preview__stage input').first().should('be.visible');
  },
  tags: () => {
    cy.get('.uxu-doc-preview__stage input').first().type('Cypress{enter}');
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Cypress');
  },
  dropzone: () => {
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Invoice_Envelope_2026.xml');
  },
  card: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Tonal').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Card · tonal');
  },
  carousel: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Marquee').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Adaptive Surfaces');
  },
  tabs: () => {
    cy.get('.uxu-doc-preview__stage').contains('button, [role="tab"]', 'Tokens').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Active panel: tokens');
  },
  segmented: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Month').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Selected range: month');
  },
  accordion: () => {
    cy.get('.uxu-doc-preview__stage').contains('button', 'Keyboard navigation').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'ArrowUp, ArrowDown');
  },
  stepper: () => {
    cy.get('.uxu-doc-preview__stage').contains('button', 'Next').click();
    cy.get('.uxu-doc-preview__stage').contains('button', 'Back').click();
  },
  sidebar: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Dual').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Sidebar · Dual');
  },
  topheader: () => {
    cy.get('.uxu-doc-preview__stage [role="banner"]').should('be.visible');
  },
  modal: () => {
    cy.get('.uxu-doc-preview__stage').contains('button', 'Open Modal').click();
    assertUnclippedVisible('[role="dialog"]', 'Modal dialog');
    cy.get('[role="dialog"]').contains('button', 'Cancel').click();
    cy.get('[role="dialog"]').should('not.exist');
  },
  drawer: () => {
    cy.get('.uxu-doc-preview__stage').contains('button', /Open .* Drawer/).click();
    assertUnclippedVisible('[role="dialog"]', 'Drawer dialog');
    cy.get('[role="dialog"]').contains('button', 'Done').click();
    cy.get('[role="dialog"]').should('not.exist');
  },
  popover: () => {
    cy.get('.uxu-doc-preview__stage').contains('button', 'Toggle Popover').click();
    cy.contains('Workspace Preferences').should('be.visible');
    cy.contains('button', 'Apply').click();
  },
  tooltip: () => {
    cy.get('.uxu-doc-preview__stage').contains('button', 'Hover or focus me').focus().trigger('mouseenter', { force: true });
    cy.get('.uxu-doc-preview__stage').should('be.visible');
  },
  command: () => {
    cy.get('.uxu-doc-preview__stage').contains('button', 'Open Command Palette').click();
    cy.contains('Go to Overview').should('be.visible').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Last command: Go to Overview');
  },
  alert: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Warning').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Status: warning');
  },
  toast: () => {
    cy.get('.uxu-doc-preview__stage').contains('button', 'Success Toast').click();
    cy.contains('Changes saved').should('be.visible');
  },
  badge: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Filled').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Live');
  },
  chip: () => {
    cy.get('.uxu-doc-preview__stage').contains('[role="button"], button', 'Tokens').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Tokens');
  },
  avatar: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Circle').click();
  },
  progress: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Circular').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', '72%');
  },
  skeleton: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Static').click();
  },
  statcard: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Success').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', '%99.99');
  },
  datatable: () => {
    cy.get('.uxu-doc-preview__stage table').should('be.visible');
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Bordered').click();
  },
  kanban: () => {
    cy.get('.uxu-doc-preview__stage').should('be.visible');
    cy.get('.uxu-doc-preview__stage').children().should('have.length.greaterThan', 0);
  },
  calendar: () => {
    cy.get('.uxu-doc-preview__stage').should('be.visible');
    cy.get('.uxu-doc-preview__stage').find('button').first().should('be.visible');
  },
  clock: () => {
    cy.get('.uxu-doc-preview__stage svg').first().should('be.visible');
  },
  messenger: () => {
    cy.get('.uxu-doc-preview__stage input, .uxu-doc-preview__stage textarea').first().should('be.visible');
  },
  icons: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Outlined').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'dashboard');
  },
  'liquid-glass': () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Optik').click();
    cy.get('.uxu-doc-preview__stage').contains('button', 'Etkileşimi Dene').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'Tıklama: 1');
  },
  sheetgl: () => {
    cy.get('.uxu-doc-preview__stage canvas, .uxu-doc-preview__stage [class*="sheet"]').should('exist');
  },
  filemangl: () => {
    cy.get('.uxu-doc-preview__stage').children().should('have.length.greaterThan', 0);
  },
  aurora: () => {
    cy.get('.uxu-doc-preview__stage').find(SEG_ITEM).contains('Nebula').click();
    cy.get('.uxu-doc-preview__stage').should('contain.text', 'spatial-nebula');
  },
};

for (const mode of ['performance', 'quality'] as const) {
  describe(`All 43 /docs/<component> interactive E2E audit [${mode.toUpperCase()} MODE]`, () => {
    beforeEach(() => {
      cy.viewport(1280, 840);
    });

    ALL_DOC_COMPONENTS.forEach((id) => {
      it(`[${mode}] /docs/${id}`, () => {
        visitDocWithMode(id, mode);
        assertStageHealth(id, mode);
        INTERACTION_CHECKS[id](mode);
      });
    });
  });
}
