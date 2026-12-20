// @vitest-environment node
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as UxiGL from '../../src/index';

describe('truncgil-uxigl root exports & Node SSR (21 Liquid Glass v3.4.21 components)', () => {
  it('exports all 21 official Liquid Glass components, key sub-parts, and FileManGL layer guard', () => {
    const expectedFunctions = [
      'GlassButton',
      'GlassActionButton',
      'GlassButtonGroup',
      'GlassButtonGroupItem',
      'GlassButtonGroupSeparator',
      'GlassButtonGroupText',
      'GlassTabs',
      'GlassBadge',
      'GlassSlideToConfirm',
      'GlassCard',
      'GlassSlider',
      'GlassSwitch',
      'GlassCheckbox',
      'GlassSelect',
      'GlassDropdownMenu',
      'GlassDropdownMenuTrigger',
      'GlassDropdownMenuContent',
      'GlassDropdownMenuItem',
      'GlassDropdownMenuSeparator',
      'GlassPopover',
      'GlassPopoverTrigger',
      'GlassPopoverContent',
      'GlassPopoverTitle',
      'GlassPopoverDescription',
      'GlassPopoverClose',
      'GlassMenu',
      'GlassMenuTrigger',
      'GlassMenuContent',
      'GlassMenuItem',
      'GlassMenuCheckboxItem',
      'GlassMenuRadioGroup',
      'GlassMenuRadioItem',
      'GlassMenuSub',
      'GlassMenuSubTrigger',
      'GlassMenuSubContent',
      'GlassSearch',
      'GlassInput',
      'GlassInputError',
      'GlassDialog',
      'GlassDialogTrigger',
      'GlassDialogContent',
      'GlassDialogTitle',
      'GlassDialogDescription',
      'GlassDialogFooter',
      'GlassDialogClose',
      'GlassAccordion',
      'GlassAccordionList',
      'GlassAccordionItem',
      'GlassAccordionTrigger',
      'GlassAccordionContent',
      'GlassToaster',
      'GlassToast',
      'glassToast',
      'GlassDateReel',
      'GlassRefractionStage',
      'GlassRefractionGlow',
      'GLASS_TONE_COLORS',
      'sweepPage',
      'ensureFileManGLStyleLayer',
    ] as const;

    for (const name of expectedFunctions) {
      expect(typeof UxiGL[name], `export "${name}" should be defined`).toMatch(/^(function|object)$/);
    }
  });

  it('renders representative Liquid Glass components safely in Node SSR without window/document', () => {
    expect(typeof window).toBe('undefined');
    expect(typeof document).toBe('undefined');

    const html = renderToStaticMarkup(
      React.createElement(
        React.Fragment,
        null,
        React.createElement(UxiGL.GlassButton, { material: 'tinted', className: 'bg-blue-600 text-white' }, 'Save'),
        React.createElement(UxiGL.GlassActionButton, { onAction: () => {} }, 'Deploy'),
        React.createElement(
          UxiGL.GlassButtonGroup,
          null,
          React.createElement(UxiGL.GlassButtonGroupItem, null, 'One'),
          React.createElement(UxiGL.GlassButtonGroupItem, null, 'Two'),
        ),
        React.createElement(UxiGL.GlassTabs, {
          options: [
            { value: 'a', label: 'A' },
            { value: 'b', label: 'B' },
          ],
          value: 'a',
          onValueChange: () => {},
        }),
        React.createElement(UxiGL.GlassBadge, null, 'New'),
        React.createElement(UxiGL.GlassSlideToConfirm, { onConfirm: () => {} }, 'Slide to confirm'),
        React.createElement(UxiGL.GlassCard, null, 'Card Body'),
        React.createElement(UxiGL.GlassSlider, { value: 50, onChange: () => {} }),
        React.createElement(UxiGL.GlassSwitch, { checked: true, onChange: () => {} }),
        React.createElement(UxiGL.GlassCheckbox, { checked: true, onChange: () => {} }),
        React.createElement(UxiGL.GlassSelect, {
          options: [{ value: 'tr', label: 'Türkçe' }],
          value: 'tr',
          onValueChange: () => {},
        }),
        React.createElement(UxiGL.GlassInput, { placeholder: 'Email' }),
        React.createElement(UxiGL.GlassSearch, { items: [], layers: [] }),
        React.createElement(UxiGL.GlassDateReel, { value: new Date('2026-12-17T10:00:00Z'), onChange: () => {} }),
        React.createElement(
          UxiGL.GlassRefractionStage,
          null,
          React.createElement(UxiGL.GlassRefractionGlow, { variant: 'left' }),
          'Stage Body',
        ),
      ),
    );

    expect(html).toContain('Save');
    expect(html).toContain('Deploy');
    expect(html).toContain('New');
    expect(html).toContain('Card Body');
    expect(html).toContain('Stage Body');
  });

  it('wraps universal reset & button color rules in @layer base so @layer utilities (text-white, px-*) are never overridden', () => {
    const tokensCss = fs.readFileSync(path.resolve(__dirname, '../../src/styles/uxu/tokens-core.css'), 'utf8');
    const baseResetCss = fs.readFileSync(path.resolve(__dirname, '../../src/styles/uxu/base-reset.css'), 'utf8');
    expect(tokensCss).toMatch(/@layer\s+filemangl,\s*theme,\s*base,\s*utilities;/);
    expect(baseResetCss).toMatch(/@layer\s+base\s*\{\s*\*,\s*\*::before,\s*\*::after\s*\{[\s\S]*?padding:\s*0;/);
    expect(baseResetCss).toMatch(/@layer\s+base\s*\{\s*button,\s*input,\s*select,\s*textarea\s*\{[\s\S]*?color:\s*inherit;/);
  });

  it('scopes Liquid Glass semantic tokens to [data-liquid-glass-root] and avoids global transform resets', () => {
    const glassCss = fs.readFileSync(path.resolve(__dirname, '../../src/styles/liquid-glass.css'), 'utf8');
    expect(glassCss).not.toMatch(/^:root\s*,/m);
    expect(glassCss).not.toContain('transform: none');
    expect(glassCss).toContain('[data-liquid-glass-root]');
  });
});
