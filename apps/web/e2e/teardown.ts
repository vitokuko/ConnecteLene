import { query } from './db';

/** Efface les comptes créés par les tests (`e2e-…@example.test`) et leurs mesures. */
export default async function teardown() {
  await query(
    `delete from public.product_event where member_id in (select id from auth.users where email like 'e2e-%@example.test')`,
  );
  await query(`delete from auth.users where email like 'e2e-%@example.test'`);
}
