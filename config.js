// Accounts. Both values are public by design: the database rules decide what each person can reach.
// Leave url empty to run without accounts. Never put a secret or service_role key here.
const CODEIT = {
  url: 'https://azylqupclwrvojsnqfik.supabase.co',
  key: 'sb_publishable_df6t1xubY7AU0ThqHCc9RQ_eApn7lAg',
  providers: ['github'],
  email: true // Supabase sends codes through Resend, from login@mail.codeit.diy
};
