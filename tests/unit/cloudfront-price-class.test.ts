import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const siteTf = readFileSync(path.join(process.cwd(), 'terraform/modules/site/main.tf'), 'utf8');
const productionTf = readFileSync(path.join(process.cwd(), 'terraform/envs/prod/main.tf'), 'utf8');

describe('CloudFront edge coverage', () => {
  it('uses Asian edges for Hong Kong learners by default', () => {
    const priceClassVariable = siteTf.match(/variable "price_class" \{[\s\S]*?\n\}/)?.[0];
    expect(priceClassVariable).toContain('default     = "PriceClass_200"');
    expect(siteTf).toContain('price_class         = var.price_class');
  });

  it('lets both DEV and PROD inherit the Asian-edge default', () => {
    expect(productionTf).toContain('module "site" {');
    expect(productionTf).toContain('module "site_prod" {');
    expect(productionTf).not.toMatch(/price_class\s*=/);
  });
});
