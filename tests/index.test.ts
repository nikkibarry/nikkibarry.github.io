import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { expect, test } from 'vitest';
import Index from '../src/pages/index.astro';

test('home page has the Hello World title and heading', async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Index);

  expect(html).toContain('<title>Hello World</title>');
  expect(html).toContain('<h1>Hello World</h1>');
});
