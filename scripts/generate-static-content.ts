
import fs from 'node:fs';
import path from 'node:path';
import { getWebsiteContent } from '../src/lib/content';

const content = getWebsiteContent();

const outputDir = path.join(process.cwd(), 'public/data');

fs.mkdirSync(outputDir, { recursive: true });

fs.writeFileSync(
  path.join(outputDir, 'website-content.json'),
  JSON.stringify(
    {
      success: true,
      data: content,
    },
    null,
    2
  ),
  'utf-8'
);

console.log('Static website content generated successfully.');
