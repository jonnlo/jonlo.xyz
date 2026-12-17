import Markdoc from '@markdoc/markdoc';

export function renderRichText(source, { fallbackToText = false } = {}) {
  const document = Markdoc.parse(source);
  const errors = Markdoc.validate(document);
  if (errors.some(({ error }) => error.level === 'critical' || error.level === 'error')) {
    if (fallbackToText) return Markdoc.renderers.html(new Markdoc.Tag('p', {}, [source]));
    throw new Error('Invalid rich text. Check its formatting in Keystatic.');
  }
  return Markdoc.renderers.html(Markdoc.transform(document, {
    nodes: { document: { render: 'div' } },
  }));
}

export const renderNowText = renderRichText;
