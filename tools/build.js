/**
 * Copy the plain HTML, CSS, JavaScript, and assets into the static publish directory.
 */
import { cp, mkdir, rm } from 'node:fs/promises';

const project_root = new URL('../', import.meta.url);
const output_directory = new URL('dist/', project_root);

await rm(output_directory, { recursive: true, force: true });
await mkdir(output_directory, { recursive: true });

for (const path of ['index.html', 'styles', 'scripts', 'components', 'public']) {
  await cp(new URL(path, project_root), new URL(path, output_directory), { recursive: true });
}

// Preserve the existing public asset URLs as well as direct local file paths.
await cp(new URL('public/', project_root), output_directory, { recursive: true });
console.log('Static site copied to dist/.');
