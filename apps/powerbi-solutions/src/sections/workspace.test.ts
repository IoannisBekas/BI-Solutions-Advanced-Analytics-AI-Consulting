import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import initialHtml from '../../index.html?raw';
import { FooterSection } from './FooterSection';
import { HeroSection } from './HeroSection';

it('keeps the model review example and its links available before and after React loads', () => {
  const hero = createElement(HeroSection, { onScrollToInput: () => {} });
  const rendered = renderToStaticMarkup(hero) + renderToStaticMarkup(createElement(FooterSection));
  const initial = initialHtml.split('<body>')[1].replace(/<noscript>[\s\S]*?<\/noscript>/gi, '');

  for (const html of [initial, rendered]) {
    const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    expect(text).toContain('Tabular Model Definition Language');
    expect(text).toContain('DAX measures');
    expect(text).toContain('Load sample');
    expect(text).toContain('Analyze model');
    expect(text).toContain('AverageOrderValue');
    expect(text).toContain('COUNTROWS(Orders)');
    expect(text).toContain('average of $30, even though the only order is worth $60');
    expect(html).toContain('href="https://www.bisolutions.group/blog/semantic-modeling-power-bi-clean-models"');
    for (const slug of ['power-bi-consulting', 'ai-automation']) {
      expect(html).toContain(`href="https://www.bisolutions.group/services/${slug}"`);
    }
  }
});
