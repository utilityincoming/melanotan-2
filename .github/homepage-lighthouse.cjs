module.exports = {
  ci: {
    collect: { staticDistDir: 'dist', url: ['http://localhost/', 'http://localhost/side-effects/', 'http://localhost/faq/', 'http://localhost/mt-1-vs-mt-2/', 'http://localhost/how-melanotan-2-works/'], numberOfRuns: 3 },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 0.95 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 1499 }],
        'resource-summary:script:size': ['error', { maxNumericValue: 49999 }],
      },
    },
    upload: { target: 'filesystem', outputDir: '.lighthouseci/reports' },
  },
};
