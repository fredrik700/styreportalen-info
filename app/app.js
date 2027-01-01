// app/src/kjerne.js
var RPC = {
  meg: { sql: "select meg() as v", verdi: true },
  mine_selskaper: { sql: "select * from mine_selskaper()" },
  mine_forslag: { sql: "select * from mine_forslag()" },
  mine_ventende: { sql: "select * from mine_ventende()" },
  angre_levert_eksternt: { sql: "select angre_levert_eksternt($1::uuid) as v", verdi: true, args: ["forslag"] },
  min_portefolje: { sql: "select min_portefolje() as v", verdi: true },
  selskap_kom_i_gang: { sql: "select selskap_kom_i_gang($1::uuid) as v", verdi: true, args: ["selskap"] },
  opprett_aksjeeierbok: { sql: "select opprett_aksjeeierbok($1::uuid, $2::date, $3::jsonb) as v", verdi: true, args: ["selskap", "dato", "eiere"] },
  mitt_kart: { sql: "select mitt_kart() as v", verdi: true },
  selskap_oversikt: { sql: "select selskap_oversikt($1::uuid) as v", verdi: true, args: ["selskap"] },
  selskap_aksjeeierbok: { sql: "select selskap_aksjeeierbok($1::uuid) as v", verdi: true, args: ["selskap"] },
  forslag_detalj: { sql: "select forslag_detalj($1::uuid) as v", verdi: true, args: ["selskap"] },
  bekreft_forslag: { sql: "select bekreft_forslag($1::uuid, $2::text[]) as v", verdi: true, args: ["forslag", "erklaringer"] },
  sett_aksjonaer_fodselsnummer: { sql: "select sett_aksjonaer_fodselsnummer($1::uuid, $2) as v", verdi: true, args: ["aksjonaer", "fnr"] },
  sett_aksjonaer_adresse: { sql: "select sett_aksjonaer_adresse($1::uuid, $2, $3, $4) as v", verdi: true, args: ["aksjonaer", "adresse", "postnr", "poststed"] },
  for_overdragelse: { sql: "select for_overdragelse($1::uuid, $2::bigint, $3::bigint, $4::jsonb, $5::date, $6::jsonb) as v", verdi: true, args: ["selskap", "fra_nr", "til_nr", "til", "dato", "data"] },
  for_utbytte: { sql: "select for_utbytte($1::uuid, $2::date, $3::numeric) as v", verdi: true, args: ["selskap", "dato", "belop"] },
  selskap_frister: { sql: "select selskap_frister($1::uuid) as v", verdi: true, args: ["selskap"] },
  sett_forhandsbekreftelse: { sql: "select sett_forhandsbekreftelse($1::uuid, $2::boolean) as v", verdi: true, args: ["frist", "pa"] },
  selskap_tilganger: { sql: "select selskap_tilganger($1::uuid) as v", verdi: true, args: ["selskap"] },
  registrerte_byra: { sql: "select * from registrerte_byra()" },
  gi_fullmakt: { sql: "select gi_fullmakt($1::uuid, $2, $3::forslag_type[], $4::boolean, $5::date) as v", verdi: true, args: ["selskap", "orgnr", "omfang", "bare_forberede", "gyldig_til"] },
  selskap_styremoter: { sql: "select selskap_styremoter($1::uuid) as v", verdi: true, args: ["selskap"] },
  planlegg_styremote: { sql: "select planlegg_styremote($1::uuid, $2::date, $3, $4, $5) as v", verdi: true, args: ["selskap", "dato", "klokkeslett", "sted", "slag"] },
  avlys_styremote: { sql: "select avlys_styremote($1::uuid) as v", verdi: true, args: ["mote"] },
  legg_inn_innspill: { sql: "select legg_inn_innspill($1::uuid, $2) as v", verdi: true, args: ["mote", "tekst"] },
  trekk_innspill: { sql: "select trekk_innspill($1::uuid) as v", verdi: true, args: ["innspill"] },
  selskap_invitasjoner: { sql: "select selskap_invitasjoner($1::uuid) as v", verdi: true, args: ["selskap"] },
  inviter: { sql: "select inviter($1::uuid, $2::uuid, $3, $4, $5) as v", verdi: true, args: ["selskap", "person", "navn", "epost", "mobil"] },
  trekk_invitasjon: { sql: "select trekk_invitasjon($1::uuid) as v", verdi: true, args: ["invitasjon"] },
  godta_invitasjon: { sql: "select godta_invitasjon($1) as v", verdi: true, args: ["kode"] },
  trekk_fullmakt: { sql: "select trekk_fullmakt($1::uuid) as v", verdi: true, args: ["fullmakt"] },
  selskap_dokumenter: { sql: "select selskap_dokumenter($1::uuid) as v", verdi: true, args: ["selskap"] },
  dokument_detalj: { sql: "select dokument_detalj($1::uuid) as v", verdi: true, args: ["dokument"] },
  lag_dokument: { sql: "select lag_dokument($1::uuid, $2, $3, $4, $5::dokument_organ, $6::date) as v", verdi: true, args: ["selskap", "type", "tittel", "innhold", "organ", "motedato"] },
  selskap_arkiv: { sql: "select selskap_arkiv($1::uuid) as v", verdi: true, args: ["selskap"] },
  arkiv_dokument: { sql: "select arkiv_dokument($1::uuid) as v", verdi: true, args: ["dokument"] },
  selskap_abonnement: { sql: "select selskap_abonnement($1::uuid) as v", verdi: true, args: ["selskap"] },
  bestill_abonnement: { sql: "select bestill_abonnement($1::uuid, $2, $3) as v", verdi: true, args: ["selskap", "modul", "periode"] },
  avslutt_abonnement: { sql: "select avslutt_abonnement($1::uuid, $2)::text as v", verdi: true, args: ["selskap", "modul"] },
  bekreft_levert_eksternt: { sql: "select bekreft_levert_eksternt($1::uuid, $2::date, $3, $4::uuid)", args: ["forslag", "dato", "referanse", "dokument"] },
  last_opp_dokument: { sql: "select last_opp_dokument($1::uuid, $2::dokument_organ, $3, $4::date, $5, $6, $7) as v", verdi: true, args: ["selskap", "organ", "tittel", "motedato", "filnavn", "mime", "base64"] },
  dokument_fil_hent: { sql: "select dokument_fil_hent($1::uuid) as v", verdi: true, args: ["dokument"] },
  slett_opplastet_dokument: { sql: "select slett_opplastet_dokument($1::uuid)", args: ["dokument"] },
  send_til_signering: { sql: "select send_til_signering($1::uuid, $2::uuid[]) as v", verdi: true, args: ["dokument", "personer"] },
  send_til_signering_med_andre: { sql: "select send_til_signering_med_andre($1::uuid, $2::uuid[], $3::jsonb) as v", verdi: true, args: ["dokument", "personer", "andre"] },
  mine_signeringer: { sql: "select mine_signeringer() as v", verdi: true, args: [] },
  mitt_dokument: { sql: "select mitt_dokument($1::uuid) as v", verdi: true, args: ["dokument"] },
  signer_dokument: { sql: "select signer_dokument($1::uuid, $2) as v", verdi: true, args: ["dokument", "sha256"] },
  trekk_signering: { sql: "select trekk_signering($1::uuid) as v", verdi: true, args: ["dokument"] },
  slett_utkast: { sql: "select slett_utkast($1::uuid) as v", verdi: true, args: ["dokument"] },
  byra_klienter: { sql: "select * from byra_klienter()" },
  byra_godkjenn: { sql: "select * from byra_godkjenn($1::uuid[])", args: ["forslag"] }
};
var GRUNNLAG = `
  create schema auth;
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  create role authenticated nologin; create role anon nologin;
  alter default privileges in schema public grant execute on functions to authenticated, anon;
  alter default privileges in schema public grant all on tables to authenticated, anon;`;
var RETTIGHETER = `
  grant usage on schema public, auth to authenticated, anon;
  grant execute on function auth.uid() to authenticated, anon;`;
var TESTGODKJENNING = `
  create function test_autogodkjenn() returns trigger language plpgsql security definer set search_path = public as $$
  begin
    if new.auth_user_id is not null then
      insert into identitet_godkjent (auth_user_id, selskap_id, grunnlag) values (new.auth_user_id, null, 'test') on conflict do nothing;
    end if;
    return new;
  end $$;
  create trigger test_autogodkjenn after insert or update of auth_user_id on person for each row execute function test_autogodkjenn();`;
async function settOpp(db, migreringer) {
  await db.exec(GRUNNLAG);
  for (const sql of migreringer) await db.exec(sql);
  await db.exec(RETTIGHETER);
  await db.exec(TESTGODKJENNING);
}
function lagApp(db) {
  let ko = Promise.resolve();
  const etterTur = (f) => {
    const p = ko.then(f, f);
    ko = p.catch(() => {
    });
    return p;
  };
  const erUuid = (s) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(s);
  return {
    // Bare i testversjonen: hvem man kan logge inn som. I produksjon kommer identiteten fra BankID.
    testpersoner: () => etterTur(async () => (await db.query(
      `select p.auth_user_id as uid, p.navn, t.beskrivelse from testperson t join person p on p.id = t.person_id order by t.rekkefolge`
    )).rows),
    // Bare i testversjonen: står i stedet for at tjeneren henter rollene på nytt fra Brønnøysund rett før en bekreftelse.
    testHentRegisterPaNytt: () => etterTur(() => db.exec("update selskap set brreg_hentet = now()")),
    // Bare i testversjonen: finner testbrukeren som svarer til en BankID-innlogging, på navn og fødselsdato. Flere eller ingen treff gir null.
    // Testversjonen har ingen tjener, og sender derfor aldri et dokument noe sted.
    tolkDokument: async () => {
      throw Object.assign(new Error("AI-tolkeren kj\xF8rer ikke i testversjonen. Dokumentet er ikke sendt noe sted."), { kode: "testversjon" });
    },
    testFinnBruker: (navn, fodselsdato) => etterTur(async () => {
      if (!navn || !/^\d{4}-\d{2}-\d{2}$/.test(fodselsdato ?? "")) return null;
      const { rows } = await db.query(`select auth_user_id as uid from person where lower(navn) = lower($1) and fodselsdato = $2::date and auth_user_id is not null`, [navn, fodselsdato]);
      return rows.length === 1 ? rows[0].uid : null;
    }),
    som(uid2) {
      if (!erUuid(uid2)) throw new Error("Ugyldig bruker");
      return {
        rpc: (navn, args = {}) => etterTur(async () => {
          const f = RPC[navn];
          if (!f) throw new Error(`Ukjent kall: ${navn}`);
          const params = (f.args ?? []).map((a) => args[a]);
          await db.exec(`set role authenticated; select set_config('request.jwt.claim.sub', '${uid2}', false);`);
          try {
            const { rows } = await db.query(f.sql, params);
            return f.verdi ? rows[0]?.v ?? null : rows;
          } finally {
            await db.exec(`reset role; select set_config('request.jwt.claim.sub', '', false);`);
          }
        })
      };
    }
  };
}

// src/fristvakt.mjs
var D = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
var iso = (d) => d.toISOString().slice(0, 10);
var pluss = (d, n) => new Date(d.getTime() + n * 864e5);
function paaskedag(aar) {
  const a = aar % 19, b = Math.floor(aar / 100), c = aar % 100, d = Math.floor(b / 4), e2 = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e2 + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mnd = Math.floor((h + l - 7 * m + 114) / 31), dag = (h + l - 7 * m + 114) % 31 + 1;
  return D(aar, mnd, dag);
}
function helligdager(aar) {
  const p = paaskedag(aar);
  return new Set([
    D(aar, 1, 1),
    pluss(p, -3),
    pluss(p, -2),
    p,
    pluss(p, 1),
    D(aar, 5, 1),
    D(aar, 5, 17),
    pluss(p, 39),
    pluss(p, 49),
    pluss(p, 50),
    D(aar, 12, 25),
    D(aar, 12, 26)
  ].map(iso));
}
function erVirkedag(d) {
  const ukedag = d.getUTCDay();
  return ukedag !== 0 && ukedag !== 6 && !helligdager(d.getUTCFullYear()).has(iso(d));
}
var flytt = (d, steg) => {
  let x = d;
  while (!erVirkedag(x)) x = pluss(x, steg);
  return x;
};
var REGLER = [
  {
    type: "aksjonaerregisteroppgave",
    m: 1,
    d: 31,
    tittel: "Aksjon\xE6rregisteroppgaven",
    mottaker: "Skatteetaten",
    verifiser: "Om fristen flyttes til neste virkedag n\xE5r 31. januar er helg, m\xE5 bekreftes hos Skatteetaten for \xE5ret."
  },
  {
    type: "generalforsamling",
    m: 6,
    d: 30,
    tittel: "Ordin\xE6r generalforsamling",
    mottaker: "Aksjeloven",
    verifiser: "Aksjelovens frist er seks m\xE5neder etter regnskaps\xE5rets slutt. Gjelder kalender\xE5r som regnskaps\xE5r; avvikende regnskaps\xE5r er ikke st\xF8ttet."
  },
  {
    type: "arsregnskap",
    m: 7,
    d: 31,
    tittel: "\xC5rsregnskap",
    mottaker: "Regnskapsregisteret",
    verifiser: "Forsinkelsesgebyr l\xF8per etter 31. juli. Om fristen flyttes ved helg, m\xE5 bekreftes hos Regnskapsregisteret."
  }
];
function fristregler(aar, { stiftelsesaar = null } = {}) {
  return REGLER.filter(() => stiftelsesaar === null || stiftelsesaar < aar).map((r) => {
    const dato3 = D(aar, r.m, r.d);
    const helg = !erVirkedag(dato3);
    return {
      type: r.type,
      tittel: r.tittel,
      mottaker: r.mottaker,
      periode: String(aar - 1),
      dato: iso(dato3),
      mal_dato: iso(flytt(dato3, -1)),
      utsatt_til: helg ? iso(flytt(dato3, 1)) : null,
      verifiser: helg ? r.verifiser : r.type === "generalforsamling" ? r.verifiser : null
    };
  });
}
var TRINN = { forslag: 30, paminnelse: 16, stedfortreder: 9, styret: 5, siste: 3 };
var FORSTE = { aksjonaerregisteroppgave: 30, generalforsamling: 60, arsregnskap: 30 };
function varslingsplan(frist2) {
  const mal = new Date(frist2.mal_dato);
  const dag = (n) => iso(pluss(mal, -n));
  return [
    { trinn: "forslag", dato: dag(FORSTE[frist2.type] ?? TRINN.forslag), tekst: "Portalen legger frem forslaget. Ansvarlig f\xE5r det til bekreftelse." },
    { trinn: "paminnelse", dato: dag(TRINN.paminnelse), tekst: "P\xE5minnelse p\xE5 e-post og SMS hvis forslaget ikke er bekreftet." },
    { trinn: "stedfortreder", dato: dag(TRINN.stedfortreder), tekst: "Stedfortreder f\xE5r forslaget og kan bekrefte." },
    { trinn: "styret", dato: dag(TRINN.styret), tekst: "Hele styret varsles hver dag til forslaget er bekreftet." },
    { trinn: "siste", dato: dag(TRINN.siste), tekst: frist2.forhandsbekreftelse ? "Oppgaven sendes automatisk hvis ingen har bekreftet og aksjeeierboken er uendret. Styret f\xE5r kvittering." : "Varsel p\xE5 SMS til alle som kan bekrefte, hver dag til oppgaven er levert." }
  ];
}
async function opprettFrister(db, selskapId, aar) {
  const { rows } = await db.query("select stiftelsesdato::text as s from selskap where id = $1", [selskapId]);
  const regler = fristregler(aar, { stiftelsesaar: rows[0]?.s ? Number(rows[0].s.slice(0, 4)) : null });
  await db.query("select fristvakt_sett($1, $2::jsonb)", [selskapId, JSON.stringify(regler)]);
  return regler;
}

// app/src/testdata.js
var U = (n) => `00000000-0000-4000-8000-00000000000${n}`;
var BRUKER = { fredrik: U(1), ingrid: U(2), jonas: U(3), kari: U(4), ola: U(5) };
var INGRID = { navn: "Ingrid Havnes", fodselsdato: "1979-03-14" };
var JONAS = { navn: "Jonas Vik", fodselsdato: "1985-08-02" };
var MARTE = { navn: "Marte Solli", fodselsdato: "1990-11-23" };
var FREDRIK = { navn: "Fredrik Nord\xF8y", fodselsdato: "1994-06-10" };
var HOLDING = { navn: "Havnes Holding AS", orgnr: "912345674" };
var enhet = (orgnr5, navn, aksjekapital, antall_aksjer, stiftet, extra = {}) => ({
  orgnr: orgnr5,
  navn,
  aksjekapital,
  antall_aksjer,
  vedtektsdato: stiftet,
  stiftelsesdato: stiftet,
  siste_arsregnskap: 2025,
  konkurs: false,
  under_avvikling: false,
  ...extra
});
async function leggInnTestdata(db, { noraqEnhet, noraqRoller }) {
  const j = (v) => JSON.stringify(v);
  const en = async (sql, params) => (await db.query(sql, params)).rows[0];
  const hent = async (e2, roller) => (await en("select brreg_oppdater($1::jsonb, $2::jsonb) as id", [j(e2), j(roller)])).id;
  await db.exec(`create table testperson (person_id uuid primary key references person, beskrivelse text not null, rekkefolge int not null);`);
  const noraq = await hent(noraqEnhet, noraqRoller);
  const fjordlys = await hent(enhet("912345671", "Fjordlys Eiendom AS", 3e4, 30, "2019-05-03"), [
    { type: "styreleder", ...INGRID },
    { type: "styremedlem", ...JONAS },
    { type: "daglig_leder", ...MARTE },
    { type: "regnskapsforer", enhet_orgnr: "912345690", enhet_navn: "Kystregnskap AS" }
  ]);
  const nordvik = await hent(enhet("912345672", "Nordvik Sj\xF8mat AS", 1e5, 100, "2016-09-12"), [
    { type: "styreleder", ...INGRID },
    { type: "styremedlem", ...MARTE },
    { type: "revisor", enhet_orgnr: "912345691", enhet_navn: "Helgeland Revisjon AS" }
  ]);
  const holding = await hent(enhet("912345674", "Havnes Holding AS", 3e4, 100, "2018-02-01"), [
    { type: "styreleder", ...INGRID },
    { type: "daglig_leder", ...INGRID }
  ]);
  const knytt = async (uid2, p) => (await en("select knytt_innlogget($1, $2, $3) as id", [uid2, p.navn, p.fodselsdato])).id;
  const pid = {
    fredrik: await knytt(BRUKER.fredrik, FREDRIK),
    ingrid: await knytt(BRUKER.ingrid, INGRID),
    jonas: await knytt(BRUKER.jonas, JONAS),
    kari: await knytt(BRUKER.kari, { navn: "Kari Moen", fodselsdato: "1988-04-19" }),
    ola: await knytt(BRUKER.ola, { navn: "Ola Berg", fodselsdato: "1992-01-30" })
  };
  const beskrivelse = {
    fredrik: "Styreleder i Noraq AS (registerdata)",
    ingrid: "Styreleder i tre selskaper",
    jonas: "Styremedlem i Fjordlys Eiendom AS",
    kari: "Regnskapsf\xF8rer i Kystregnskap AS, fem klienter",
    ola: "Ingen roller"
  };
  let n = 0;
  for (const k of Object.keys(pid)) await db.query("insert into testperson values ($1, $2, $3)", [pid[k], beskrivelse[k], n++]);
  const ANDERS = { navn: "Anders Lie", fodselsdato: "1970-05-05" };
  const SIRI = { navn: "Siri Dahl", fodselsdato: "1982-09-09" };
  const kaikanten = await hent(enhet("912345675", "Kaikanten Drift AS", 3e4, 100, "2020-03-02"), [{ type: "styreleder", ...ANDERS }]);
  const bryggekanten = await hent(enhet("912345681", "Bryggekanten Kaf\xE9 AS", 3e4, 300, "2021-06-15"), [{ type: "styreleder", ...SIRI }]);
  const lie = await hent(enhet("912345683", "Lie Entrepren\xF8r AS", 2e5, 200, "2012-01-10"), [{ type: "styreleder", ...ANDERS }]);
  const personId = async (p) => (await en("select id from person where navn = $1 and fodselsdato = $2", [p.navn, p.fodselsdato])).id;
  const byra2 = (await en(`insert into byra (orgnr, navn) values ('912345690', 'Kystregnskap AS') returning id`)).id;
  await db.query("insert into byra_medarbeider values ($1, $2)", [byra2, pid.kari]);
  const fullmakt = (s, signert, bare) => db.query(
    `insert into fullmakt (selskap_id, byra_id, omfang, signert_av, bare_forberede) values ($1, $2, '{aksjonaerregisteroppgave}', $3, $4)`,
    [s, byra2, signert, bare]
  );
  await fullmakt(fjordlys, pid.ingrid, false);
  await fullmakt(nordvik, pid.ingrid, true);
  await fullmakt(kaikanten, await personId(ANDERS), false);
  await fullmakt(lie, await personId(ANDERS), true);
  await fullmakt(bryggekanten, await personId(SIRI), true);
  const stift = (s, dato3, eiere) => db.query("select aksje_stiftelse($1, $2, $3::jsonb, $4::jsonb)", [s, dato3, j(eiere), j({ overkurs_per_aksje: 0 })]);
  await stift(noraq, noraqEnhet.stiftelsesdato, [{ ...FREDRIK, antall: noraqEnhet.antall_aksjer }]);
  await stift(fjordlys, "2019-05-03", [{ ...HOLDING, antall: 15 }, { ...JONAS, antall: 9 }, { ...MARTE, antall: 6 }]);
  await stift(holding, "2018-02-01", [{ ...INGRID, antall: 100 }]);
  await stift(nordvik, "2016-09-12", [{ ...HOLDING, antall: 70 }, { ...MARTE, antall: 30 }]);
  await db.query("select aksje_kapitalforhoyelse($1, $2, $3::jsonb, $4::jsonb)", [nordvik, "2026-12-10", j([{ ...HOLDING, antall: 20 }]), j({ tegningskurs: 2500 })]);
  await stift(kaikanten, "2020-03-02", [{ ...ANDERS, antall: 100 }]);
  await stift(bryggekanten, "2021-06-15", [{ ...SIRI, antall: 200 }, { ...ANDERS, antall: 100 }]);
  await stift(lie, "2012-01-10", [{ ...ANDERS, antall: 200 }]);
  await db.query(`select aksje_utbytte($1, '2026-06-20', '{"belop_per_aksje": 50}')`, [bryggekanten]);
  const komplette = [fjordlys, kaikanten, bryggekanten, lie];
  await db.query(`insert into privat.aksjonaer_fnr (aksjonaer_id, kryptert) select a.id, '\\x00' from aksjonaer a where a.person_id is not null and a.selskap_id = any($1) on conflict do nothing`, [komplette]);
  await db.query(`update aksjonaer set adresse = 'Havnegata 1', postnr = '8800', poststed = 'Sandnessj\xF8en' where selskap_id = any($1)`, [komplette]);
  for (const s of [noraq, fjordlys, holding, nordvik, kaikanten, bryggekanten, lie]) await db.query("select lag_aksjonaeroppgave($1, 2026)", [s]);
  for (const s of [noraq, fjordlys, holding, nordvik, kaikanten, bryggekanten, lie]) await opprettFrister(db, s, 2027);
  await db.query(`update forslag set status = 'levert' where selskap_id = $1`, [lie]);
  await db.query(`update privat.innstilling set verdi = 'ja' where navn = 'abonnement_testmodus'`);
  await db.query(`insert into altinn_systembruker (selskap_id, status, avgjort) values ($1, 'godkjent', now())`, [lie]);
  return { noraq, fjordlys, nordvik, holding, kaikanten, bryggekanten, lie, byra: byra2 };
}
var EVA = { navn: "Eva Strand", fodselsdato: "1975-10-08" };
async function leggInnArkivdata(db, { fjordlys }) {
  const en = async (sql, params) => (await db.query(sql, params)).rows[0];
  const j = (v) => JSON.stringify(v);
  BRUKER.eva = U(6);
  await db.query("select aksje_overdragelse($1, 13, 15, $2::jsonb, $3, $4::jsonb)", [fjordlys, j(EVA), "2023-04-01", j({ vederlag: 45e3 })]);
  const eva = (await en("select knytt_innlogget($1, $2, $3) as id", [BRUKER.eva, EVA.navn, EVA.fodselsdato])).id;
  if ((await en(`select to_regclass('public.styremote') as t`)).t) {
    const ingrid = (await en("select id from person where auth_user_id = $1", [BRUKER.ingrid])).id, jonas = (await en("select id from person where auth_user_id = $1", [BRUKER.jonas])).id;
    const mote = (await en(`insert into styremote (selskap_id, dato, klokkeslett, tid, sted, opprettet_av)
      values ($1, current_date + 21, '10:00', motestart(current_date + 21, '10:00'), 'Selskapets kontor, Bod\xF8', $2) returning id`, [fjordlys, ingrid])).id;
    await db.query(`insert into moteinnspill (mote_id, person_id, tekst) values ($1, $2, 'Tilbud p\xE5 nytt tak p\xE5 Storgata 12')`, [mote, jonas]);
  }
  await db.query(`insert into privat.aksjonaer_fnr (aksjonaer_id, kryptert) select a.id, '\\x00' from aksjonaer a where a.person_id is not null and a.person_id = $1 on conflict do nothing`, [eva]);
  await db.query(`update aksjonaer set adresse = 'Strandveien 4', postnr = '8800', poststed = 'Sandnessj\xF8en' where selskap_id = $1 and person_id = $2`, [fjordlys, eva]);
  await db.query("select lag_aksjonaeroppgave($1, 2026)", [fjordlys]);
  if ((await en(`select to_regclass('testperson') as t`)).t) await db.query("insert into testperson values ($1, $2, 5)", [eva, "Aksjon\xE6r i Fjordlys Eiendom AS, ingen rolle"]);
  const pid = async (navn) => (await en("select id from person where navn = $1", [navn])).id;
  const p = { ingrid: await pid("Ingrid Havnes"), jonas: await pid("Jonas Vik"), marte: await pid("Marte Solli"), eva };
  const tekst2 = (tittel, dato3, punkter) => `${tittel.toUpperCase()}
Fjordlys Eiendom AS, org.nr. 912 345 671
${dato3}

${punkter.map((x, i) => `${i + 1}. ${x}`).join("\n")}

Oppdiktet eksempel til testversjonen.`;
  const dok2 = async ({ organ, type = "protokoll", tittel, dato: dato3, punkter, signert = [], venter = [], status = "signert" }) => {
    const innhold = tekst2(tittel, dato3, punkter);
    const tid2 = `${dato3}T15:00:00+01`;
    const d = (await en(
      `insert into dokument (selskap_id, type, tittel, status, innhold, opprettet_av, opprettet, organ, motedato, innhold_sha256, sendt_tid, signert_tid)
      values ($1, $2, $3, $4::dokument_status, $5::text, $6, $7::timestamptz, $8::dokument_organ, $9::date,
        case when $4::text = 'utkast' then null else fingeravtrykk($5::text) end, case when $4::text = 'utkast' then null else $7::timestamptz end,
        case when $4::text = 'signert' then $7::timestamptz end) returning id`,
      [fjordlys, type, tittel, status, innhold, p.ingrid, tid2, organ, dato3]
    )).id;
    for (const s of [...signert, ...venter]) await db.query("insert into signatar values ($1, $2)", [d, p[s]]);
    for (const s of signert) await db.query(`insert into signatur (dokument_id, person_id, signert_tid, metode) values ($1, $2, $3, 'test')`, [d, p[s], tid2]);
    return d;
  };
  const ider = {};
  ider.vedtekter = await dok2({ organ: "selskap", type: "vedtekter", tittel: "Vedtekter", dato: "2019-05-03", punkter: ["Selskapets navn er Fjordlys Eiendom AS.", "Aksjekapitalen er 30 000 kroner fordelt p\xE5 30 aksjer.", "Styret har ett til tre medlemmer."] });
  ider.gf2025 = await dok2({ organ: "generalforsamling", tittel: "Protokoll fra ordin\xE6r generalforsamling 2025", dato: "2025-06-03", punkter: ["\xC5rsregnskapet for 2024 ble godkjent.", "Det ble ikke vedtatt utbytte."], signert: ["ingrid", "jonas"] });
  ider.gf2026 = await dok2({ organ: "generalforsamling", tittel: "Protokoll fra ordin\xE6r generalforsamling 2026", dato: "2026-05-20", punkter: ["\xC5rsregnskapet for 2025 ble godkjent.", "Det ble ikke vedtatt utbytte.", "Styrets godtgj\xF8relse ble fastsatt."], signert: ["ingrid", "jonas"] });
  ider.eogf = await dok2({ organ: "ekstraordinaer_generalforsamling", tittel: "Protokoll fra ekstraordin\xE6r generalforsamling", dato: "2026-10-14", punkter: ["Jonas Vik ble gjenvalgt som styremedlem."], signert: ["ingrid", "jonas"] });
  ider.styre2 = await dok2({ organ: "styre", tittel: "Protokoll fra styrem\xF8te 2/2026", dato: "2026-08-27", punkter: ["Halv\xE5rsregnskapet ble gjennomg\xE5tt.", "Tilbud p\xE5 nytt tak i Havnegata 1 ble behandlet."], signert: ["ingrid", "jonas"] });
  ider.styre3 = await dok2({ organ: "styre", tittel: "Protokoll fra styrem\xF8te 3/2026", dato: "2026-11-18", punkter: ["Budsjett for 2027 ble vedtatt.", "Leieforholdet i andre etasje ble dr\xF8ftet."], signert: ["ingrid", "jonas"] });
  ider.styre4 = await dok2({ organ: "styre", tittel: "Protokoll fra styrem\xF8te 4/2026", dato: "2026-12-16", punkter: ["Refinansiering av l\xE5net ble dr\xF8ftet."], signert: ["ingrid"], venter: ["jonas"], status: "til_signering" });
  ider.gfUtkast = await dok2({ organ: "generalforsamling", tittel: "Utkast: protokoll fra ordin\xE6r generalforsamling 2027", dato: "2027-05-19", punkter: ["\xC5rsregnskapet for 2026 legges fram."], status: "utkast" });
  ider.avtale = await dok2({ organ: "avtale", type: "aksjonaeravtale", tittel: "Aksjon\xE6ravtale", dato: "2023-04-01", punkter: ["Partene har forkj\xF8psrett ved salg av aksjer.", "Avtalen gjelder s\xE5 lenge partene eier aksjer i selskapet."], signert: ["ingrid", "jonas", "marte", "eva"] });
  ider.opsjon = await dok2({ organ: "avtale", type: "avtale", tittel: "Opsjonsavtale mellom Havnes Holding AS og Eva Strand", dato: "2024-02-12", punkter: ["Eva Strand har rett til \xE5 kj\xF8pe ytterligere to aksjer innen 2028."], signert: ["ingrid", "eva"] });
  return { eva, ...ider };
}

// src/generalforsamling.mjs
var MND = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
var tolk = (d) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d ?? "");
  return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null;
};
var iso2 = (d) => d.toISOString().slice(0, 10);
var langDato = (d) => {
  const t = tolk(d);
  return t ? `${t.getUTCDate()}. ${MND[t.getUTCMonth()]} ${t.getUTCFullYear()}` : null;
};
var kr = (n) => Number.isFinite(n) ? `${n < 0 ? "\u2212" : ""}${String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} kr` : null;
var orgnr = (o) => /^\d{9}$/.test(o ?? "") ? `${o.slice(0, 3)} ${o.slice(3, 6)} ${o.slice(6)}` : null;
var INNKALLINGSDAGER = 7;
function ordinaerGeneralforsamling({ selskap: selskap2 = {}, roller = [], eiere = [], ar, mote = {}, sak = {}, idag: idag2 = null } = {}) {
  const lag2 = () => {
    const mangler2 = [];
    return { mangler: mangler2, felt: (v, navn) => {
      if (v == null || v === "") {
        mangler2.push(navn);
        return `[mangler: ${navn}]`;
      }
      return v;
    } };
  };
  const styreleder = roller.find((r) => r.type === "styreleder")?.navn ?? null;
  const harRevisor = roller.some((r) => r.type === "revisor");
  const revisor = roller.find((r) => r.type === "revisor")?.navn ?? null;
  const totalt = eiere.reduce((s, e2) => s + (Number(e2.antall) || 0), 0);
  const motedato = tolk(mote.dato);
  const varsler = [];
  const sisteInnkalling = motedato ? iso2(new Date(motedato.getTime() - INNKALLINGSDAGER * 864e5)) : null;
  if (motedato && Number.isInteger(ar)) {
    if (mote.dato > `${ar + 1}-06-30`) varsler.push(`M\xF8tedatoen er etter 30. juni ${ar + 1}, som er fristen for ordin\xE6r generalforsamling for regnskaps\xE5ret ${ar}.`);
    if (mote.dato <= `${ar}-12-31`) varsler.push(`M\xF8tedatoen er f\xF8r regnskaps\xE5ret ${ar} er avsluttet.`);
  }
  if (sisteInnkalling && idag2 && idag2 > sisteInnkalling) varsler.push(`Innkallingen skulle v\xE6rt sendt senest ${langDato(sisteInnkalling)} for \xE5 rekke en ukes varsel.`);
  if (selskap2.antall_aksjer != null && totalt !== Number(selskap2.antall_aksjer)) varsler.push(`Aksjeeierboken viser ${totalt} aksjer, mens selskapet har ${selskap2.antall_aksjer} registrert. Rett dette f\xF8r protokollen brukes.`);
  if (Number.isFinite(sak.utbytte) && Number.isFinite(sak.arsresultat) && sak.utbytte > 0 && sak.arsresultat <= 0) varsler.push("Det foresl\xE5s utbytte selv om \xE5rsresultatet ikke er positivt. Styret m\xE5 vurdere om selskapet har fri egenkapital og forsvarlig likviditet.");
  const saker = [
    "\xC5pning av m\xF8tet og opptak av fortegnelse over aksjeeiere som m\xF8ter",
    "Valg av m\xF8teleder og en person til \xE5 undertegne protokollen sammen med m\xF8teleder",
    "Godkjenning av innkalling og dagsorden",
    `Godkjenning av \xE5rsregnskapet for ${Number.isInteger(ar) ? ar : "[mangler: regnskaps\xE5r]"}, herunder disponering av \xE5rsresultatet`,
    ...harRevisor ? ["Godkjenning av revisors godtgj\xF8relse"] : []
  ];
  const i = lag2();
  const innkalling = [
    "INNKALLING TIL ORDIN\xC6R GENERALFORSAMLING",
    `${i.felt(selskap2.navn, "selskapets navn")}, org.nr. ${i.felt(orgnr(selskap2.orgnr), "organisasjonsnummer")}`,
    "",
    `Styret innkaller til ordin\xE6r generalforsamling ${i.felt(langDato(mote.dato), "m\xF8tedato")} kl. ${i.felt(mote.klokkeslett, "klokkeslett")}.`,
    `Sted: ${i.felt(mote.sted, "m\xF8tested")}`,
    "",
    "Til behandling foreligger:",
    ...saker.map((s, n) => `${n + 1}. ${s}`),
    "",
    `Styrets forslag til vedtak i sak 4: \xC5rsregnskapet for ${i.felt(Number.isInteger(ar) ? ar : null, "regnskaps\xE5r")} godkjennes. \xC5rsresultatet p\xE5 ${i.felt(kr(sak.arsresultat), "\xE5rsresultat")} disponeres slik: ${Number.isFinite(sak.utbytte) && sak.utbytte > 0 ? `utbytte ${kr(sak.utbytte)}, resten overf\xF8res annen egenkapital` : Number.isFinite(sak.utbytte) ? "overf\xF8res annen egenkapital. Det deles ikke ut utbytte" : i.felt(null, "forslag til utbytte")}.`,
    "",
    "\xC5rsregnskapet f\xF8lger vedlagt.",
    "Aksjeeiere som ikke kan m\xF8te, kan la seg representere ved fullmektig med skriftlig og datert fullmakt.",
    "",
    `${i.felt(mote.innkalt_dato ? langDato(mote.innkalt_dato) : null, "dato for innkallingen")}`,
    `For styret i ${i.felt(selskap2.navn, "selskapets navn")}`,
    `${i.felt(styreleder, "styreleder")}, styreleder`
  ];
  if (i.mangler.length === 0 && sisteInnkalling && mote.innkalt_dato > sisteInnkalling) varsler.push(`Innkallingen er datert ${langDato(mote.innkalt_dato)}, som er mindre enn en uke f\xF8r m\xF8tet.`);
  const p = lag2();
  const fortegnelse = eiere.length ? eiere.map((e2) => `   ${e2.navn}: ${e2.antall} aksjer`) : [`   ${p.felt(null, "aksjeeiere i aksjeeierboken")}`];
  const protokoll = [
    "PROTOKOLL FRA ORDIN\xC6R GENERALFORSAMLING",
    `${p.felt(selskap2.navn, "selskapets navn")}, org.nr. ${p.felt(orgnr(selskap2.orgnr), "organisasjonsnummer")}`,
    "",
    `Ordin\xE6r generalforsamling ble holdt ${p.felt(langDato(mote.dato), "m\xF8tedato")} kl. ${p.felt(mote.klokkeslett, "klokkeslett")}. Sted: ${p.felt(mote.sted, "m\xF8tested")}.`,
    "",
    "1. \xC5pning og fortegnelse over aksjeeiere",
    `M\xF8tet ble \xE5pnet av ${p.felt(mote.apnet_av ?? styreleder, "hvem som \xE5pnet m\xF8tet")}. F\xF8lgende aksjeeiere var til stede eller representert:`,
    ...fortegnelse,
    eiere.length ? `Til sammen var ${totalt} av ${p.felt(selskap2.antall_aksjer, "antall aksjer i selskapet")} aksjer representert. Fortegnelsen forutsetter at alle aksjeeierne m\xF8tte. Rett den hvis noen var frav\xE6rende.` : "",
    "",
    "2. Valg av m\xF8teleder og medundertegner",
    `${p.felt(mote.moteleder, "m\xF8teleder")} ble valgt til m\xF8teleder. ${p.felt(mote.medundertegner, "person til \xE5 undertegne protokollen sammen med m\xF8teleder")} ble valgt til \xE5 undertegne protokollen sammen med m\xF8teleder.`,
    "",
    "3. Godkjenning av innkalling og dagsorden",
    "Innkalling og dagsorden ble godkjent.",
    "",
    `4. Godkjenning av \xE5rsregnskapet for ${p.felt(Number.isInteger(ar) ? ar : null, "regnskaps\xE5r")}`,
    `\xC5rsregnskapet for ${Number.isInteger(ar) ? ar : "[mangler: regnskaps\xE5r]"} ble godkjent. \xC5rsresultatet p\xE5 ${p.felt(kr(sak.arsresultat), "\xE5rsresultat")} disponeres slik: ${Number.isFinite(sak.utbytte) && sak.utbytte > 0 ? `utbytte ${kr(sak.utbytte)}${totalt ? ` (${kr(sak.utbytte / totalt)} per aksje)` : ""}, resten overf\xF8res annen egenkapital.` : Number.isFinite(sak.utbytte) ? "overf\xF8res annen egenkapital. Det deles ikke ut utbytte." : p.felt(null, "vedtak om utbytte")}`,
    ...harRevisor ? ["", "5. Godkjenning av revisors godtgj\xF8relse", `Godtgj\xF8relsen til ${revisor ?? "revisor"} ble godkjent etter regning.`] : [],
    "",
    sak.enstemmig ? "Alle vedtak var enstemmige." : p.felt(null, "stemmetall for vedtakene"),
    "",
    "Det var ikke flere saker til behandling. M\xF8tet ble hevet.",
    "",
    `M\xF8teleder: ${p.felt(mote.moteleder, "m\xF8teleder")}   Signatur: ____________________`,
    `Medundertegner: ${p.felt(mote.medundertegner, "person til \xE5 undertegne protokollen sammen med m\xF8teleder")}   Signatur: ____________________`
  ].filter((l, n, alle) => !(l === "" && alle[n - 1] === ""));
  return {
    saker,
    varsler,
    siste_innkalling: sisteInnkalling,
    innkalling: { tekst: innkalling.join("\n"), mangler: [...new Set(i.mangler)] },
    protokoll: { tekst: protokoll.join("\n"), mangler: [...new Set(p.mangler)] }
  };
}

// src/moter.mjs
var tolk2 = (d) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d ?? "");
  return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null;
};
var iso3 = (d) => d.toISOString().slice(0, 10);
var orgnr2 = (o) => /^\d{9}$/.test(o ?? "") ? `${o.slice(0, 3)} ${o.slice(3, 6)} ${o.slice(6)}` : null;
var lag = () => {
  const mangler2 = [];
  return { mangler: mangler2, felt: (v, navn) => {
    if (v == null || v === "") {
      mangler2.push(navn);
      return `[mangler: ${navn}]`;
    }
    return v;
  } };
};
var ramse = (l) => l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} og ${l.at(-1)}`;
var unike = (l) => [...new Set(l)];
var INNKALLINGSDAGER2 = 7;
var FORBEHOLD = "Tekstene er utkast fra portalen. Lovkravene er lagt inn fra hukommelsen og er ikke kontrollert mot lovteksten eller av jurist. Ingenting er sendt eller signert.";
function tolkSaker(tekst2) {
  return String(tekst2 ?? "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const i = l.indexOf(":");
    return i < 0 ? { tittel: l, vedtak: "" } : { tittel: l.slice(0, i).trim(), vedtak: l.slice(i + 1).trim() };
  }).filter((s) => s.tittel);
}
var tolkNavn = (tekst2) => unike(String(tekst2 ?? "").split(/[,\n]/).map((x) => x.trim()).filter(Boolean));
function styremote({ selskap: selskap2 = {}, roller = [], mote = {}, saker = [], idag: idag2 = null } = {}) {
  const styreleder = roller.find((r) => r.type === "styreleder")?.navn ?? null;
  const medlemmer = unike(roller.filter((r) => r.type === "styreleder" || r.type === "styremedlem").map((r) => r.navn).filter(Boolean));
  const tilStede = mote.til_stede ?? [];
  const medlemmerTilStede = tilStede.filter((n) => medlemmer.includes(n));
  const ar = tolk2(mote.dato)?.getUTCFullYear() ?? null;
  const nummer = mote.nummer ? `${mote.nummer}${ar ? `/${ar}` : ""}` : null;
  const varsler = [];
  if (medlemmer.length && tilStede.length && medlemmerTilStede.length * 2 <= medlemmer.length)
    varsler.push(`Bare ${medlemmerTilStede.length} av ${medlemmer.length} styremedlemmer st\xE5r som til stede. Styret kan normalt bare treffe vedtak n\xE5r mer enn halvparten er til stede.`);
  const ukjente = tilStede.filter((n) => !roller.some((r) => r.navn === n));
  if (ukjente.length) varsler.push(`${ramse(ukjente)} st\xE5r som til stede, men har ingen rolle i selskapet i Br\xF8nn\xF8ysund. Sjekk skrivem\xE5ten.`);
  if (mote.dato && mote.innkalt_dato && mote.innkalt_dato > mote.dato) varsler.push("Innkallingen er datert etter m\xF8tet.");
  if (mote.dato && idag2 && mote.dato < idag2 && !mote.innkalt_dato) varsler.push("M\xF8tet er holdt, men det er ikke oppgitt n\xE5r innkallingen ble sendt.");
  const i = lag();
  const sakliste = saker.length ? saker.map((s, n) => `${n + 1}. ${s.tittel}`) : [`1. ${i.felt(null, "saker til behandling")}`];
  const innkalling = [
    `INNKALLING TIL STYREM\xD8TE${nummer ? ` ${nummer}` : ""}`,
    `${i.felt(selskap2.navn, "selskapets navn")}, org.nr. ${i.felt(orgnr2(selskap2.orgnr), "organisasjonsnummer")}`,
    "",
    `Til: ${i.felt(medlemmer.length ? ramse(medlemmer) : null, "styremedlemmer")}`,
    "",
    `Det innkalles til styrem\xF8te ${i.felt(langDato(mote.dato), "m\xF8tedato")} kl. ${i.felt(mote.klokkeslett, "klokkeslett")}.`,
    `Sted: ${i.felt(mote.sted, "m\xF8tested")}`,
    "",
    "Saker til behandling:",
    ...sakliste,
    "",
    "Gi beskjed til styreleder hvis du ikke kan m\xF8te.",
    "",
    `${i.felt(mote.innkalt_dato ? langDato(mote.innkalt_dato) : null, "dato for innkallingen")}`,
    `${i.felt(styreleder, "styreleder")}, styreleder`
  ];
  const p = lag();
  const behandling = saker.length ? saker.flatMap((s, n) => ["", `Sak ${n + 1}. ${s.tittel}`, `Vedtak: ${p.felt(s.vedtak, `vedtak i sak ${n + 1}`)}`]) : ["", `Sak 1. ${p.felt(null, "saker til behandling")}`];
  const forfall = medlemmer.filter((n) => !tilStede.includes(n));
  const protokoll = [
    `PROTOKOLL FRA STYREM\xD8TE${nummer ? ` ${nummer}` : ""}`,
    `${p.felt(selskap2.navn, "selskapets navn")}, org.nr. ${p.felt(orgnr2(selskap2.orgnr), "organisasjonsnummer")}`,
    "",
    `Styrem\xF8te ble holdt ${p.felt(langDato(mote.dato), "m\xF8tedato")} kl. ${p.felt(mote.klokkeslett, "klokkeslett")}. Sted: ${p.felt(mote.sted, "m\xF8tested")}.`,
    `M\xF8teleder: ${p.felt(mote.moteleder ?? styreleder, "m\xF8teleder")}`,
    `Til stede: ${p.felt(tilStede.length ? ramse(tilStede) : null, "hvem som var til stede")}`,
    ...tilStede.length && forfall.length ? [`Forfall: ${ramse(forfall)}`] : [],
    `Innkallingen ble sendt ${p.felt(mote.innkalt_dato ? langDato(mote.innkalt_dato) : null, "dato for innkallingen")}. Det var ingen merknader til innkalling eller saksliste.`,
    ...behandling,
    "",
    mote.enstemmig ? "Alle vedtak var enstemmige." : p.felt(null, "stemmetall for vedtakene"),
    "",
    "Det var ikke flere saker til behandling. M\xF8tet ble hevet.",
    "",
    ...(medlemmerTilStede.length ? medlemmerTilStede : [p.felt(null, "styremedlemmer som skal signere")]).map((n) => `${n}   Signatur: ____________________`)
  ];
  return {
    organ: "styre",
    nummer,
    varsler,
    signerer: medlemmerTilStede,
    tittel: `Protokoll fra styrem\xF8te${nummer ? ` ${nummer}` : mote.dato ? ` ${langDato(mote.dato)}` : ""}`,
    innkalling: { tekst: innkalling.join("\n"), mangler: unike(i.mangler) },
    protokoll: { tekst: protokoll.join("\n"), mangler: unike(p.mangler) }
  };
}
function ekstraordinaerGeneralforsamling({ selskap: selskap2 = {}, roller = [], eiere = [], mote = {}, saker = [], idag: idag2 = null } = {}) {
  const styreleder = roller.find((r) => r.type === "styreleder")?.navn ?? null;
  const totalt = eiere.reduce((s, e2) => s + (Number(e2.antall) || 0), 0);
  const motedato = tolk2(mote.dato);
  const varsler = [];
  const sisteInnkalling = motedato ? iso3(new Date(motedato.getTime() - INNKALLINGSDAGER2 * 864e5)) : null;
  if (sisteInnkalling && idag2 && idag2 > sisteInnkalling && !mote.innkalt_dato) varsler.push(`Innkallingen skulle v\xE6rt sendt senest ${langDato(sisteInnkalling)} for \xE5 rekke en ukes varsel.`);
  if (sisteInnkalling && mote.innkalt_dato && mote.innkalt_dato > sisteInnkalling) varsler.push(`Innkallingen er datert ${langDato(mote.innkalt_dato)}, som er mindre enn en uke f\xF8r m\xF8tet. Kortere varsel krever normalt at alle aksjeeierne samtykker.`);
  if (selskap2.antall_aksjer != null && totalt !== Number(selskap2.antall_aksjer)) varsler.push(`Aksjeeierboken viser ${totalt} aksjer, mens selskapet har ${selskap2.antall_aksjer} registrert. Rett dette f\xF8r protokollen brukes.`);
  if (saker.some((s) => /vedtekt|kapital|fusjon|fisjon|oppløs/i.test(s.tittel))) varsler.push("Minst \xE9n sak ser ut til \xE5 kreve flertall som for vedtektsendring (to tredeler). Protokollen m\xE5 da vise stemmetallene, og vedtaket skal normalt meldes til Foretaksregisteret.");
  const i = lag();
  const faste = ["\xC5pning av m\xF8tet og opptak av fortegnelse over aksjeeiere som m\xF8ter", "Valg av m\xF8teleder og en person til \xE5 undertegne protokollen sammen med m\xF8teleder", "Godkjenning av innkalling og dagsorden"];
  const innkalling = [
    "INNKALLING TIL EKSTRAORDIN\xC6R GENERALFORSAMLING",
    `${i.felt(selskap2.navn, "selskapets navn")}, org.nr. ${i.felt(orgnr2(selskap2.orgnr), "organisasjonsnummer")}`,
    "",
    `Styret innkaller til ekstraordin\xE6r generalforsamling ${i.felt(langDato(mote.dato), "m\xF8tedato")} kl. ${i.felt(mote.klokkeslett, "klokkeslett")}.`,
    `Sted: ${i.felt(mote.sted, "m\xF8tested")}`,
    ...mote.krevd_av ? ["", `Generalforsamlingen holdes etter krav fra ${mote.krevd_av}.`] : [],
    "",
    "Til behandling foreligger:",
    ...faste.map((s, n) => `${n + 1}. ${s}`),
    ...saker.length ? saker.map((s, n) => `${n + 4}. ${s.tittel}`) : [`4. ${i.felt(null, "saker til behandling")}`],
    ...saker.flatMap((s, n) => ["", `Forslag til vedtak i sak ${n + 4}: ${i.felt(s.vedtak, `forslag til vedtak i sak ${n + 4}`)}`]),
    "",
    "Aksjeeiere som ikke kan m\xF8te, kan la seg representere ved fullmektig med skriftlig og datert fullmakt.",
    "",
    `${i.felt(mote.innkalt_dato ? langDato(mote.innkalt_dato) : null, "dato for innkallingen")}`,
    `For styret i ${i.felt(selskap2.navn, "selskapets navn")}`,
    `${i.felt(styreleder, "styreleder")}, styreleder`
  ];
  const p = lag();
  const fortegnelse = eiere.length ? eiere.map((e2) => `   ${e2.navn}: ${e2.antall} aksjer`) : [`   ${p.felt(null, "aksjeeiere i aksjeeierboken")}`];
  const protokoll = [
    "PROTOKOLL FRA EKSTRAORDIN\xC6R GENERALFORSAMLING",
    `${p.felt(selskap2.navn, "selskapets navn")}, org.nr. ${p.felt(orgnr2(selskap2.orgnr), "organisasjonsnummer")}`,
    "",
    `Ekstraordin\xE6r generalforsamling ble holdt ${p.felt(langDato(mote.dato), "m\xF8tedato")} kl. ${p.felt(mote.klokkeslett, "klokkeslett")}. Sted: ${p.felt(mote.sted, "m\xF8tested")}.`,
    "",
    "1. \xC5pning og fortegnelse over aksjeeiere",
    `M\xF8tet ble \xE5pnet av ${p.felt(mote.apnet_av ?? styreleder, "hvem som \xE5pnet m\xF8tet")}. F\xF8lgende aksjeeiere var til stede eller representert:`,
    ...fortegnelse,
    ...eiere.length ? [`Til sammen var ${totalt} av ${p.felt(selskap2.antall_aksjer, "antall aksjer i selskapet")} aksjer representert. Fortegnelsen forutsetter at alle aksjeeierne m\xF8tte. Rett den hvis noen var frav\xE6rende.`] : [],
    "",
    "2. Valg av m\xF8teleder og medundertegner",
    `${p.felt(mote.moteleder ?? styreleder, "m\xF8teleder")} ble valgt til m\xF8teleder. ${p.felt(mote.medundertegner, "person til \xE5 undertegne protokollen sammen med m\xF8teleder")} ble valgt til \xE5 undertegne protokollen sammen med m\xF8teleder.`,
    "",
    "3. Godkjenning av innkalling og dagsorden",
    "Innkalling og dagsorden ble godkjent.",
    ...saker.length ? saker.flatMap((s, n) => ["", `${n + 4}. ${s.tittel}`, `Vedtak: ${p.felt(s.vedtak, `vedtak i sak ${n + 4}`)}`]) : ["", `4. ${p.felt(null, "saker til behandling")}`],
    "",
    mote.enstemmig ? "Alle vedtak var enstemmige." : p.felt(null, "stemmetall for vedtakene"),
    "",
    "Det var ikke flere saker til behandling. M\xF8tet ble hevet.",
    "",
    `M\xF8teleder: ${p.felt(mote.moteleder ?? styreleder, "m\xF8teleder")}   Signatur: ____________________`,
    `Medundertegner: ${p.felt(mote.medundertegner, "person til \xE5 undertegne protokollen sammen med m\xF8teleder")}   Signatur: ____________________`
  ];
  return {
    organ: "ekstraordinaer_generalforsamling",
    varsler,
    siste_innkalling: sisteInnkalling,
    tittel: `Protokoll fra ekstraordin\xE6r generalforsamling${mote.dato ? ` ${langDato(mote.dato)}` : ""}`,
    innkalling: { tekst: innkalling.join("\n"), mangler: unike(i.mangler) },
    protokoll: { tekst: protokoll.join("\n"), mangler: unike(p.mangler) }
  };
}
var tirsdag = (aar, mnd, nr) => {
  const forste = new Date(Date.UTC(aar, mnd - 1, 1));
  const dag = 1 + (2 - forste.getUTCDay() + 7) % 7 + (nr - 1) * 7;
  return `${aar}-${String(mnd).padStart(2, "0")}-${String(dag).padStart(2, "0")}`;
};
function forslagArsplan({ aar, antallEiere }) {
  const styre = (dato3, tema, kvartal) => ({ slag: "styremote", dato: dato3, klokkeslett: "10.00", tema, kvartal });
  const gf2 = { slag: "generalforsamling", dato: tirsdag(aar, 6, 2), klokkeslett: "10.00", tema: "Ordin\xE6r generalforsamling: \xE5rsregnskap og valg", kvartal: 2 };
  const forGf = styre(tirsdag(aar, 5, 2), "\xC5rsregnskap og innkalling til generalforsamling", 2);
  if (antallEiere === 1) return [forGf, gf2];
  return [
    styre(tirsdag(aar, 3, 2), "Forel\xF8pig \xE5rsresultat og plan for \xE5ret", 1),
    forGf,
    gf2,
    styre(tirsdag(aar, 9, 2), "Status etter f\xF8rste halv\xE5r", 3),
    styre(tirsdag(aar, 12, 1), "Budsjett og m\xF8teplan for neste \xE5r", 4)
  ];
}
function apneForslag({ aar, antallEiere, moter: moter2 = [], idag: idag2 }) {
  const kvartal = (d) => Math.ceil(Number(String(d).slice(5, 7)) / 3);
  const iAar = moter2.filter((m) => String(m.dato).startsWith(String(aar)));
  return forslagArsplan({ aar, antallEiere }).filter((f) => f.dato > idag2 && !iAar.some((m) => m.slag === f.slag && (f.slag === "generalforsamling" || kvartal(m.dato) === f.kvartal)));
}

// app/src/visning.js
var e = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
var MND2 = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
function dato(v, medAar = true) {
  if (!v) return "";
  const d = v instanceof Date ? v : new Date(v);
  return `${d.getUTCDate()}. ${MND2[d.getUTCMonth()]}${medAar ? " " + d.getUTCFullYear() : ""}`;
}
var orgnr3 = (v) => String(v).replace(/^(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3");
var tall = (v) => Number(v).toLocaleString("nb-NO").replace(/\u00a0|\u202f/g, " ");
var flertall = (n, en, flere) => `${n} ${n === 1 ? en : flere}`;
var TALLORD = ["Ingen", "Ett", "To", "Tre", "Fire", "Fem", "Seks", "Sju", "\xC5tte", "Ni", "Ti"];
var ROLLE = { styreleder: "Styreleder", daglig_leder: "Daglig leder", styremedlem: "Styremedlem", varamedlem: "Varamedlem", revisor: "Revisor", regnskapsforer: "Regnskapsf\xF8rer" };
var OPPGAVE = { aksjonaerregisteroppgave: "Aksjon\xE6rregisteroppgaven", registermelding: "Registermeldingen", protokoll: "Protokollen", arsregnskap: "\xC5rsregnskapet" };
function minRolle(s) {
  if (s.roller?.length) return s.roller.map((r) => ROLLE[r] ?? r).join(" og ").replace(/ og (\w)/, (m, c) => " og " + c.toLowerCase());
  if (s.fullmakt) return "Regnskapsf\xF8rer med fullmakt";
  if (s.niva) return "Invitert, kan lese";
  if (s.aksjonaer) return "Aksjon\xE6r";
  return "";
}
var chip = (tekst2, type = "ok") => `<span class="chip chip-${type}">${e(tekst2)}</span>`;
var LOGO = `<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><path d="M15.35 2.21L14.99 2.55L14.51 3.03L14.04 3.51L13.58 4L13.14 4.48L12.71 4.97L12.29 5.46L11.89 5.95L11.50 6.45L11.12 6.94L10.75 7.44L10.40 7.94L10.07 8.44L9.74 8.94L9.43 9.44L9.13 9.94L8.84 10.44L8.57 10.94L8.31 11.44L8.07 11.94L7.83 12.44L7.61 12.94L7.40 13.44L7.21 13.93L7.03 14.43L6.86 14.93L6.70 15.42L6.55 15.92L6.42 16.41L6.30 16.90L6.20 17.39L6.10 17.87L6.02 18.35L5.96 18.84L5.90 19.31L5.86 19.79L5.82 20.26L5.81 20.73L5.80 21.20L5.80 21.46L5.81 21.72L5.82 21.98L5.83 22.24L5.85 22.49L5.87 22.75L5.89 23L5.92 23.25L5.95 23.50L5.98 23.75L6.02 23.99L6.06 24.24L6.10 24.48L6.15 24.72L6.20 24.96L6.25 25.20L6.31 25.44L6.37 25.67L6.43 25.91L6.50 26.14L6.57 26.37L6.64 26.60L6.72 26.82L6.79 27.05L6.87 27.27L6.96 27.49L7.04 27.71L7.13 27.93L7.22 28.14L7.32 28.36L7.42 28.57L7.52 28.78L7.62 28.99L7.72 29.20L7.83 29.40L7.94 29.61L8.05 29.81L8.16 30.01L8.28 30.20L8.40 30.40L15.35 30.40L15.35 28L9.81 28L9.77 27.92L9.68 27.74L9.59 27.56L9.51 27.38L9.43 27.19L9.35 27.01L9.27 26.82L9.20 26.63L9.13 26.44L9.06 26.25L8.99 26.05L8.92 25.86L8.86 25.66L8.80 25.46L8.75 25.26L8.69 25.06L8.64 24.86L8.59 24.66L8.55 24.45L8.50 24.25L8.46 24.04L8.42 23.83L8.39 23.62L8.36 23.41L8.33 23.19L8.30 22.98L8.28 22.76L8.26 22.54L8.24 22.32L8.23 22.10L8.21 21.88L8.21 21.65L8.20 21.43L8.20 21.21L8.21 20.80L8.22 20.39L8.25 19.98L8.29 19.56L8.34 19.14L8.40 18.72L8.47 18.30L8.55 17.87L8.64 17.44L8.75 17L8.87 16.56L8.99 16.12L9.14 15.68L9.29 15.23L9.45 14.79L9.63 14.34L9.82 13.88L10.02 13.43L10.23 12.98L10.45 12.52L10.69 12.06L10.94 11.60L11.20 11.15L11.48 10.69L11.76 10.22L12.06 9.76L12.38 9.30L12.70 8.84L13.04 8.38L13.39 7.92L13.75 7.46L14.13 7L14.52 6.54L14.92 6.09L15.34 5.63L15.35 5.62Z" fill="#FFFFFF"></path><path d="M16.65 2.21L17.01 2.55L17.49 3.03L17.96 3.51L18.42 4L18.86 4.48L19.29 4.97L19.71 5.46L20.11 5.95L20.50 6.45L20.88 6.94L21.25 7.44L21.60 7.94L21.93 8.44L22.26 8.94L22.57 9.44L22.87 9.94L23.16 10.44L23.43 10.94L23.69 11.44L23.93 11.94L24.17 12.44L24.39 12.94L24.60 13.44L24.79 13.93L24.97 14.43L25.14 14.93L25.30 15.42L25.45 15.92L25.58 16.41L25.70 16.90L25.80 17.39L25.90 17.87L25.98 18.35L26.04 18.84L26.10 19.31L26.14 19.79L26.18 20.26L26.19 20.73L26.20 21.20L26.20 21.46L26.19 21.72L26.18 21.98L26.17 22.24L26.15 22.49L26.13 22.75L26.11 23L26.08 23.25L26.05 23.50L26.02 23.75L25.98 23.99L25.94 24.24L25.90 24.48L25.85 24.72L25.80 24.96L25.75 25.20L25.69 25.44L25.63 25.67L25.57 25.91L25.50 26.14L25.43 26.37L25.36 26.60L25.28 26.82L25.21 27.05L25.13 27.27L25.04 27.49L24.96 27.71L24.87 27.93L24.78 28.14L24.68 28.36L24.58 28.57L24.48 28.78L24.38 28.99L24.28 29.20L24.17 29.40L24.06 29.61L23.95 29.81L23.84 30.01L23.72 30.20L23.60 30.40L16.65 30.40Z" fill="#3CC48D"></path></svg>`;
var LIVE = false;
var settLive = (pa) => {
  LIVE = Boolean(pa);
};
var testbanner = () => LIVE ? `<div class="testbanner" role="note"><strong>Forh\xE5ndsversjon.</strong><span class="tb-kort"> Ingenting sendes inn.</span><span class="tb-mer"> Innlogging med BankIDs testmilj\xF8. Ingenting sendes til Br\xF8nn\xF8ysund eller Skatteetaten.</span></div>` : `<div class="testbanner" role="note"><strong>Testversjon.</strong><span class="tb-kort"> Oppdiktede data. Ingenting sendes inn.</span><span class="tb-mer"> Oppdiktede selskaper og personer, unntatt registerdata for Noraq AS. Ingenting sendes til Br\xF8nn\xF8ysund eller Skatteetaten.</span></div>`;
function loggInn(personer, { bankid: bankid2 = false, feil = null, ukjent = null, invitasjon = false } = {}) {
  return `${testbanner()}<div class="login">
<div class="login-venstre"><a class="merke" href="#/">${LOGO}<span>styrbord</span></a>
<p class="login-slagord">Du logger inn som deg. Selskapene dine f\xF8lger med.</p></div>
<main class="login-hoyre"><div class="login-boks">
<h1>Logg inn</h1>
${invitasjon ? `<div class="varsel-info" role="status"><p><strong>Du er invitert til et selskap i Styrbord.</strong></p><p>Logg inn for \xE5 bekrefte at det er deg. Invitasjonen tas i bruk n\xE5r du er inne.</p></div>` : ""}
${LIVE ? `<p class="dempet">Du logger inn med BankID. Selskapene der du har en rolle i Br\xF8nn\xF8ysundregistrene, f\xF8lger med.</p>` : `<p class="dempet">I den ferdige portalen logger du inn med BankID. I testversjonen velger du en testperson, og ser n\xF8yaktig det den personen har rett til \xE5 se.</p>`}
${feil ? `<p class="varsel-feil" role="alert">BankID-innloggingen ble ikke fullf\xF8rt: ${e(feil)}</p>` : ""}
${ukjent ? `<div class="varsel-info" role="status"><p><strong>Du er logget inn med test-BankID som ${e(ukjent.navn ?? "ukjent navn")}.</strong></p><p>Ingen av testselskapene har en person med dette navnet og denne f\xF8dselsdatoen, s\xE5 det er ingenting \xE5 vise. Velg en testperson under for \xE5 se portalen.</p></div>` : ""}
${bankid2 ? `<p><button type="button" class="knapp primar" data-bankid>Logg inn med BankID (test)</button></p><p class="dempet liten">Bruker BankIDs testmilj\xF8 med testbrukere. Ekte BankID virker ikke her.</p>${personer.length ? `<p class="dempet">Eller velg en testperson:</p>` : ""}` : ""}
<ul class="personer">${personer.map((p) => `<li><button type="button" class="person" data-logginn="${e(p.uid)}"><span class="person-navn">${e(p.navn)}</span><span class="person-om">${e(p.beskrivelse)}</span></button></li>`).join("")}</ul>
</div></main></div>`;
}
function enkelTopp(meg2) {
  return `<header class="topp"><div class="topp-inn"><a class="merke" href="#/selskaper">${LOGO}<span>styrbord</span></a>
<div class="topp-bruker"><span class="topp-navn">${e(meg2.navn)}</span><button type="button" class="lenkeknapp lys" data-loggut>Logg ut</button></div></div></header>`;
}
var MENY = [
  ["Oversikt", ""],
  ["Frister", "frister"],
  ["M\xF8ter og protokoller", "moter"],
  ["Signering", "signering"],
  ["Arkiv", "arkiv"],
  ["Aksjeeierbok", "aksjeeierbok"],
  ["Dokumenter", "dokumenter"],
  ["Innsending", "innsending"],
  ["Revisor", "revisor"],
  ["Personer og tilgang", "personer"],
  ["Abonnement", "abonnement"]
];
var mitt = (o) => ({ kan_invitere: o.kan_invitere, venter_min_signatur: o.venter_min_signatur, id: o.id, navn: o.navn, fullmakt: o.fullmakt, niva: o.niva, aksjonaer: o.aksjonaer, bare_aksjonaer: o.bare_aksjonaer, roller: o.roller.filter((r) => r.meg).map((r) => r.type) });
function toppMeny(meg2, s, aktiv = "Oversikt") {
  return `<div class="topp"><div class="topp-inn bred"><div class="topp-venstre"><a class="merke" href="#/selskaper">${LOGO}<span>styrbord</span></a>
<a class="bytt" href="#/selskaper" aria-label="Bytt selskap"><span class="bytt-tekst"><span class="bytt-navn">${e(s.navn)}</span><span class="bytt-rolle">${e(minRolle(s))}</span></span>
<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="#C4CFDC" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6l3-3 3 3M5 10l3 3 3-3"></path></svg></a></div>
<div class="topp-bruker"><span class="topp-navn">${e(meg2.navn)}</span><button type="button" class="lenkeknapp lys" data-loggut>Logg ut</button></div></div></div>
<div class="meny"><nav aria-label="Hovedmeny">${(s.bare_aksjonaer ? MENY.filter(([, sti]) => sti === "arkiv" || sti === "personer") : MENY).map(([navn, sti]) => `<a href="#/selskap/${e(s.id)}${sti ? "/" + sti : ""}"${navn === aktiv ? ' aria-current="page"' : ""}>${e(navn)}${sti === "signering" && s.venter_min_signatur > 0 ? ` <span class="menytall" aria-label="${e(s.venter_min_signatur)} venter p\xE5 din signatur">${e(s.venter_min_signatur)}</span>` : ""}</a>`).join("")}</nav></div>`;
}
function forslagTekst(f) {
  const hva = `${OPPGAVE[f.type] ?? f.type}${f.periode ? " for " + f.periode : ""}`;
  if (f.status === "mangler_opplysninger") return { tittel: `${hva} mangler ${flertall(f.antall_mangler, "opplysning", "opplysninger")}`, knapp: "Se hva som mangler", klar: false };
  return { tittel: `${hva} er fylt ut`, knapp: f.kan_bekrefte ? "Se over og bekreft" : "Se forslaget", klar: true };
}
function statusForSelskap(s) {
  if (s.bare_aksjonaer) return ["Innsyn i arkivet", "noytral"];
  if (s.avvik > 0) return ["Avvik mot Br\xF8nn\xF8ysund", "feil"];
  if (s.klare > 0) return ["Klar til bekreftelse", "venter"];
  if (s.mangler > 0) return ["Mangler opplysninger", "venter"];
  return ["I orden", "ok"];
}
var signerlenke = (d) => d.i_selskapet ? `#/selskap/${e(d.selskap_id)}/signering/${e(d.dokument_id)}` : `#/signer/${e(d.dokument_id)}`;
function minSignering(signeringer = []) {
  const venter = signeringer.filter((d) => d.min_tur), ferdig = signeringer.filter((d) => !d.min_tur).slice(0, 5);
  if (!venter.length && !ferdig.length) return "";
  return `<section><div class="seksjonstopp"><h2>${venter.length ? "Venter p\xE5 din signatur" : "Dine signeringer"}</h2></div>
${venter.length ? `<div class="kort">${venter.map((d) => `<div class="forslagrad"><div class="forslagrad-tekst"><div class="forslagrad-tittel">${e(d.tittel)}</div><div class="dempet">${e(d.selskap)}.${d.sendt_tid ? ` Sendt ${e(dato(String(d.sendt_tid).slice(0, 10)))}.` : ""}</div></div>
<a class="knapp primar" href="${signerlenke(d)}">Les og signer</a></div>`).join("")}</div>` : ""}
${ferdig.length ? `<details class="kort"><summary>Signert av deg (${ferdig.length})</summary>${ferdig.map((d) => `<p><a href="${signerlenke(d)}">${e(d.tittel)}</a> <span class="dempet">\xB7 ${e(d.selskap)} \xB7 ${d.status === "signert" ? "ferdig signert" : "venter p\xE5 andre"}</span></p>`).join("")}</details>` : ""}</section>`;
}
var VENTEGRUNNLAG = { ...ROLLE, aksjonaer: "Aksjon\xE6r" };
function venterBekreftelse(ventende2) {
  if (!ventende2.length) return "";
  return `<section><div class="seksjonstopp"><h2>Venter p\xE5 bekreftelse</h2></div><div class="kort">
<p>Du st\xE5r oppf\xF8rt i ${e(flertall(ventende2.length, "selskap", "selskaper"))} som du ikke har tilgang til enn\xE5. Navn og f\xF8dselsdato er ikke nok: to personer kan ha begge like.</p>
<ul class="liste">${ventende2.map((v) => `<li><strong>${e(v.navn)}</strong> <span class="dempet">\xB7 ${e(orgnr3(v.orgnr))} \xB7 ${e(String(v.grunnlag).split(", ").map((g) => VENTEGRUNNLAG[g] ?? g).join(", "))}</span></li>`).join("")}</ul>
<p class="dempet">Slik f\xE5r du tilgang: Be en som allerede bruker Styrbord for selskapet, om \xE5 invitere deg fra \xABPersoner og tilgang\xBB. Er du den f\xF8rste i selskapet, bekrefter Styrbord deg f\xF8r du slipper inn.</p></div></section>`;
}
function mineSelskaper({ meg: meg2, selskaper, forslag, leggTil: leggTil2 = null, signeringer = [], ventende: ventende2 = [] }) {
  const klare = forslag.filter((f) => f.status !== "mangler_opplysninger" && f.kan_bekrefte);
  const venterSign = signeringer.filter((d) => d.min_tur).length;
  const overskrift = venterSign && !klare.length ? `${flertall(venterSign, "dokument venter", "dokumenter venter")} p\xE5 din signatur` : !selskaper.length ? ventende2.length ? "Identiteten din m\xE5 bekreftes f\xF8rst" : "Du har ingen selskaper enn\xE5" : klare.length ? `${TALLORD[klare.length] ?? klare.length} forslag er ${klare.length === 1 ? "klart" : "klare"} til bekreftelse` : forslag.length ? "Ingenting er klart til bekreftelse enn\xE5" : "Alt er i orden";
  const liste = forslag.length ? `<div class="kort">${forslag.map((f) => {
    const t = forslagTekst(f);
    return `<div class="forslagrad"><div class="forslagrad-tekst"><div class="forslagrad-tittel">${e(t.tittel)}</div><div class="dempet">${e(f.selskap)}.${f.frist ? ` Frist ${dato(f.frist)}.` : ""}</div></div>
<a class="knapp ${t.klar && f.kan_bekrefte ? "primar" : "sekundar"}" href="#/selskap/${e(f.selskap_id)}/innsending">${e(t.knapp)}</a></div>`;
  }).join("")}</div>` : "";
  const tom = `<div class="kort tomt"><p>Portalen fant ingen selskaper der du har en rolle i Enhetsregisteret. Har du f\xE5tt en invitasjon, eller skal du representere et selskap p\xE5 annen m\xE5te, kan du be om tilgang.</p></div>`;
  const tabell = `<div class="kort rull"><table class="t" style="min-width: 760px">
<thead><tr><th scope="col" style="width: 34%">Selskap</th><th scope="col" style="width: 26%">Din rolle</th><th scope="col" style="width: 22%">Status</th><th scope="col" style="width: 18%">Neste frist</th></tr></thead>
<tbody>${selskaper.map((s) => {
    const [tekst2, type] = statusForSelskap(s);
    return `<tr><th scope="row"><a class="selskapslenke" href="#/selskap/${e(s.id)}${s.bare_aksjonaer ? "/arkiv" : ""}">${e(s.navn)}</a><div class="dempet normal">${e(orgnr3(s.orgnr))}</div></th><td>${e(minRolle(s))}</td><td>${chip(tekst2, type)}</td><td>${e(dato(s.neste_frist))}</td></tr>`;
  }).join("")}</tbody></table></div>`;
  return `${testbanner()}${enkelTopp(meg2)}<main class="innhold smal">
<section><h1>${e(overskrift)}</h1>${liste}</section>
${minSignering(signeringer)}
${(meg2.byra ?? []).map((b) => `<section class="banner"><div class="banner-tekst"><h2>${e(b.navn)}</h2><p>Du arbeider i byr\xE5et. Klientlisten viser alle klientene dere har fullmakt fra.</p></div><a class="knapp hvit" href="#/byra">\xC5pne klientlisten</a></section>`).join("")}
<section><div class="seksjonstopp"><h2>Mine selskaper</h2>${selskaper.length > 1 ? '<div class="knapperad"><a class="knapp sekundar" href="#/portefolje">Status for alle</a><a class="knapp sekundar" href="#/kart">Se konsernkartet</a></div>' : ""}</div>${selskaper.length ? tabell : ventende2.length ? "" : tom}</section>
${venterBekreftelse(ventende2)}
${leggTil2 ? `<section><div class="seksjonstopp"><h2>Legg til selskap</h2></div><div class="kort">
<p class="dempet">Skriv organisasjonsnummeret. Portalen henter selskapet og rollene fra Br\xF8nn\xF8ysundregistrene. Du f\xE5r tilgang hvis du st\xE5r med en rolle der.</p>
${leggTil2.feil ? `<p class="varsel-feil" role="alert">${e(leggTil2.feil)}</p>` : ""}${leggTil2.melding ? `<p class="varsel-info" role="status">${e(leggTil2.melding)}</p>` : ""}
<form data-skjema="legg-til-selskap" class="skjemarad"><label>Organisasjonsnummer <input name="orgnr" inputmode="numeric" autocomplete="off" required pattern="[0-9 ]{9,11}" placeholder="9 siffer"></label><button class="knapp primar" type="submit">Hent selskapet</button></form>
</div></section>` : ""}
</main>`;
}
function portefoljeStatus(r, idag2 = /* @__PURE__ */ new Date()) {
  const aar = idag2.getFullYear(), etterJuli = idag2 > new Date(aar, 6, 31, 23, 59, 59), etterJuni = idag2 > new Date(aar, 5, 30, 23, 59, 59);
  const stiftetAar = r.stiftet ? Number(String(r.stiftet).slice(0, 4)) : null;
  const f = r.oppgave;
  const oppgave = !f ? r.bok === "mangler" ? ["Venter p\xE5 aksjeeierboken", "venter", ""] : ["Ikke opprettet", "noytral", ""] : ["sendt", "levert"].includes(f.status) ? ["Levert", "ok", f.eksternt ? `${f.periode}, bekreftet levert fra annet system` : String(f.periode)] : f.status === "bekreftet" ? ["Bekreftet, ikke sendt", "venter", `${f.periode}. Frist ${dato(f.frist)}`] : f.status === "mangler_opplysninger" ? ["Mangler opplysninger", "feil", `${f.periode}. Frist ${dato(f.frist)}`] : ["Klar til bekreftelse", "venter", `${f.periode}. Frist ${dato(f.frist)}`];
  const bok = r.bok === "ok" ? ["I orden", "ok", ""] : r.bok === "avvik" ? ["Avvik mot Br\xF8nn\xF8ysund", "feil", ""] : ["Mangler", "feil", ""];
  const gfAar = r.gf ? Number(String(r.gf).slice(0, 4)) : null;
  const gf2 = gfAar === aar ? ["Holdt", "ok", dato(r.gf)] : stiftetAar === aar ? ["F\xF8rste gang neste \xE5r", "noytral", ""] : !etterJuni ? ["Frist 30. juni", "venter", r.gf ? `Sist ${dato(r.gf)}` : ""] : ["Ikke registrert", "feil", "Fristen var 30. juni"];
  const sist = r.arsregnskap == null ? null : Number(r.arsregnskap);
  const regnskap = stiftetAar != null && stiftetAar >= aar ? ["Ikke aktuelt enn\xE5", "noytral", ""] : sist != null && sist >= aar - 1 ? ["Levert", "ok", `For ${sist}`] : !etterJuli && (sist >= aar - 2 || stiftetAar === aar - 1) ? ["Frist 31. juli", "venter", sist ? `Sist levert for ${sist}` : "F\xF8rste regnskap"] : ["Mangler", "feil", sist ? `Sist levert for ${sist}` : "Ingen levert"];
  return { oppgave, bok, gf: gf2, regnskap, rode: [oppgave, bok, gf2, regnskap].filter((x) => x[1] === "feil").length };
}
function portefolje({ meg: meg2, rader, idag: idag2 = /* @__PURE__ */ new Date() }) {
  const alle = rader.map((r) => ({ r, s: portefoljeStatus(r, idag2) }));
  const rode = alle.filter((x) => x.s.rode).length, signer = rader.reduce((n, r) => n + Number(r.min_tur ?? 0), 0);
  const celle = (etikett, [tekst2, type, under]) => `<td data-etikett="${e(etikett)}">${chip(tekst2, type)}${under ? `<div class="dempet">${e(under)}</div>` : ""}</td>`;
  const overskrift = !rader.length ? "Du har ingen selskaper enn\xE5" : rode ? `${flertall(rode, "selskap", "selskaper")} har noe som m\xE5 ordnes` : "Ingenting er fors\xF8mt";
  return `${testbanner()}${enkelTopp(meg2)}<main class="innhold">
<div class="tittelrad"><div><p class="dempet"><a href="#/selskaper">Mine selskaper</a></p><h1>${e(overskrift)}</h1><p class="dempet">${e(flertall(rader.length, "selskap", "selskaper"))}.${signer ? ` ${e(flertall(signer, "dokument venter", "dokumenter venter"))} p\xE5 din signatur.` : ""}</p></div></div>
${rader.length ? `<div class="kort rull"><table class="t stabel" style="min-width: 1040px">
<thead><tr><th scope="col" style="width: 22%">Selskap</th><th scope="col" style="width: 17%">Aksjon\xE6rregisteroppgaven</th><th scope="col" style="width: 14%">Aksjeeierbok</th><th scope="col" style="width: 14%">Generalforsamling ${idag2.getFullYear()}</th><th scope="col" style="width: 13%">\xC5rsregnskap</th><th scope="col" style="width: 10%">Neste styrem\xF8te</th><th scope="col" style="width: 10%">Signering</th></tr></thead>
<tbody>${alle.map(({ r, s }) => `<tr><th scope="row"><a class="selskapslenke" href="#/selskap/${e(r.id)}">${e(r.navn)}</a><div class="dempet normal">${e(orgnr3(r.orgnr))}</div></th>
${celle("Aksjon\xE6rregisteroppgaven", s.oppgave)}${celle("Aksjeeierbok", s.bok)}${celle(`Generalforsamling ${idag2.getFullYear()}`, s.gf)}${celle("\xC5rsregnskap", s.regnskap)}
<td data-etikett="Neste styrem\xF8te">${r.neste_mote ? e(dato(r.neste_mote)) : '<span class="dempet">Ikke planlagt</span>'}</td>
<td data-etikett="Signering">${Number(r.min_tur) ? `<a href="#/selskap/${e(r.id)}/signering">${e(flertall(Number(r.min_tur), "venter", "venter"))} p\xE5 deg</a>` : Number(r.til_signering) ? `${e(r.til_signering)} ute til signering` : '<span class="dempet">Ingenting</span>'}</td></tr>`).join("")}</tbody></table></div>
<p class="dempet fot">\xC5rsregnskapet er det Regnskapsregisteret sist har mottatt. Generalforsamlingen vises som holdt n\xE5r protokollen er signert eller lastet opp i Styrbord. \xABLevert\xBB p\xE5 aksjon\xE6rregisteroppgaven betyr at den er sendt herfra, eller at noen med myndighet har bekreftet at den er levert fra et annet system.</p>` : ""}
</main>`;
}
function frister(o, iDag = /* @__PURE__ */ new Date()) {
  const aar = iDag.getUTCFullYear();
  const neste = (m, d) => {
    const f = new Date(Date.UTC(aar, m - 1, d));
    return f < new Date(Date.UTC(aar, iDag.getUTCMonth(), iDag.getUTCDate())) ? new Date(Date.UTC(aar + 1, m - 1, d)) : f;
  };
  return [
    { dato: neste(1, 31), tekst: "Aksjon\xE6rregisteroppgaven", sti: "innsending" },
    { dato: neste(6, 30), tekst: "Ordin\xE6r generalforsamling" },
    { dato: neste(7, 31), tekst: "\xC5rsregnskap til Regnskapsregisteret" }
  ].sort((a, b) => a.dato - b.dato);
}
function komIGang(o, s, base) {
  if (!s) return "";
  const punkt = [
    [s.bok, "Legg inn aksjon\xE6rene", s.bok ? "Aksjeeierboken er opprettet." : "Lim inn listen fra et regneark, eller velg filen. Uten aksjeeierboken kan ikke portalen fylle ut aksjon\xE6rregisteroppgaven.", s.kan_redigere ? ["aksjeeierbok", "Legg inn"] : null],
    s.styre == null ? null : [s.moter > 0, "Sett opp \xE5rets m\xF8ter", s.moter ? `${flertall(s.moter, "m\xF8te", "m\xF8ter")} er planlagt i \xE5r.` : "Portalen foresl\xE5r datoer ut fra hvor mange eiere selskapet har.", o.i_styret ? ["moter/styre", "\xC5pne m\xF8tekalenderen"] : null],
    s.styre == null ? null : [s.styre > 0 && s.styre_inne >= s.styre, "Inviter styret og daglig leder", `${s.styre_inne} av ${s.styre} har tilgang.${s.invitert ? ` ${flertall(s.invitert, "invitasjon venter", "invitasjoner venter")} p\xE5 svar.` : ""}`, o.kan_invitere ? ["personer", "Inviter"] : null],
    [s.arkiv > 0, "Last opp tidligere protokoller", s.arkiv ? `${flertall(s.arkiv, "dokument", "dokumenter")} er lastet opp.` : "Da finner styret og eierne alt p\xE5 ett sted.", s.kan_redigere ? ["arkiv", "Last opp"] : null]
  ].filter(Boolean);
  const gjort = punkt.filter((x) => x[0]).length;
  if (gjort === punkt.length) return "";
  return `<section><div class="seksjonstopp"><h2>Kom i gang</h2><span class="dempet">${gjort} av ${punkt.length} er gjort</span></div>
<ol class="kig kort">${punkt.map(([ok2, tittel, tekst2, lenke]) => `<li class="${ok2 ? "gjort" : ""}"><span class="kig-merke" aria-hidden="true">${ok2 ? "\u2713" : ""}</span><div class="kig-tekst"><strong>${e(tittel)}</strong><span class="skjult">${ok2 ? " (gjort)" : " (gjenst\xE5r)"}</span><div class="dempet">${e(tekst2)}</div></div>${!ok2 && lenke ? `<a class="knapp sekundar" href="${base}/${lenke[0]}">${e(lenke[1])}</a>` : ""}</li>`).join("")}</ol></section>`;
}
function selskap({ meg: meg2, o, iDag = /* @__PURE__ */ new Date(), start: start2 = null }) {
  const base = `#/selskap/${e(o.id)}`;
  const navn = (type) => o.roller.filter((r) => r.type === type).map((r) => r.navn);
  const styre = [...navn("styreleder").map((n) => `${n} (leder)`), ...navn("styremedlem")];
  const oppgave = o.forslag.find((f) => f.type === "aksjonaerregisteroppgave");
  const bokAvvik = o.bok.kontroll.filter((k) => k.kode !== "tom");
  const hentet = o.brreg_hentet ? new Date(o.brreg_hentet) : null;
  let banner = "";
  if (oppgave?.status === "klar_til_kontroll" && oppgave.kan_bekrefte) {
    banner = `<section class="banner"><div class="banner-tekst"><h2>Aksjon\xE6rregisteroppgaven for ${e(oppgave.periode)} er fylt ut</h2><p>Portalen har fylt den ut fra aksjeeierboken. Se over og bekreft. Frist ${e(dato(oppgave.frist))}.</p></div><a class="knapp hvit" href="${base}/innsending">Se over og bekreft</a></section>`;
  } else if (oppgave?.status === "mangler_opplysninger" && o.kan_redigere) {
    banner = `<section class="banner"><div class="banner-tekst"><h2>Aksjon\xE6rregisteroppgaven for ${e(oppgave.periode)} mangler ${e(flertall(oppgave.mangler.length, "opplysning", "opplysninger"))}</h2><p>${e(oppgave.mangler.map((m) => m.tekst).join(". "))}. Frist ${e(dato(oppgave.frist))}.</p></div><a class="knapp hvit" href="${base}/innsending">Se hva som mangler</a></section>`;
  }
  const rader = [];
  rader.push([
    "Aksjeeierbok",
    "aksjeeierbok",
    !Number(o.bok.aksjer) ? "Ikke opprettet" : `${flertall(Number(o.bok.aksjer), "aksje", "aksjer")} fordelt p\xE5 ${flertall(Number(o.bok.eiere), "eier", "eiere")}`,
    !Number(o.bok.aksjer) ? ["Mangler", "venter"] : bokAvvik.length ? ["Avvik mot Br\xF8nn\xF8ysund", "feil"] : ["I orden", "ok"],
    bokAvvik.map((k) => k.tekst).join(". ")
  ]);
  rader.push([
    "Aksjekapital",
    null,
    o.aksjekapital == null ? "Ikke hentet" : `${tall(o.aksjekapital)} kr, ${flertall(Number(o.antall_aksjer), "aksje", "aksjer")} \xE0 ${tall(o.palydende)} kr i Foretaksregisteret`,
    o.brreg_avvik.length ? ["Avvik mot Br\xF8nn\xF8ysund", "feil"] : ["I orden", "ok"],
    ""
  ]);
  rader.push([
    "Styre og roller",
    "personer",
    [styre.length ? `Styre: ${styre.join(", ")}` : "Styreleder mangler", navn("daglig_leder").length ? `Daglig leder: ${navn("daglig_leder").join(", ")}` : "Ingen daglig leder"].join(". "),
    navn("styreleder").length ? ["I orden", "ok"] : ["Styreleder mangler", "feil"],
    ""
  ]);
  if (oppgave) rader.push([
    `Aksjon\xE6rregisteroppgaven ${oppgave.periode}`,
    "innsending",
    oppgave.status === "mangler_opplysninger" ? `Mangler ${flertall(oppgave.mangler.length, "opplysning", "opplysninger")}` : oppgave.status === "klar_til_kontroll" ? "Fylt ut fra aksjeeierboken" : "Bekreftet",
    oppgave.status === "mangler_opplysninger" ? ["Mangler opplysninger", "venter"] : oppgave.status === "klar_til_kontroll" ? ["Klar til bekreftelse", "venter"] : ["I orden", "ok"],
    ""
  ]);
  rader.push(["\xC5rsregnskap", null, o.siste_arsregnskap ? `Sist levert for ${o.siste_arsregnskap}` : "Ingen levert", ["I orden", "ok"], ""]);
  rader.push(["Revisor", "revisor", navn("revisor").join(", ") || "Ingen revisor registrert", ["I orden", "ok"], ""]);
  if (navn("regnskapsforer").length) rader.push(["Regnskapsf\xF8rer", null, navn("regnskapsforer").join(", "), ["I orden", "ok"], ""]);
  const alvor = [o.konkurs && "Selskapet er registrert som konkurs", o.under_avvikling && "Selskapet er under avvikling"].filter(Boolean);
  return `${testbanner()}${toppMeny(meg2, mitt(o), "Oversikt")}<main class="innhold">
<div class="tittelrad"><div><h1>${e(o.navn)}</h1><p class="dempet">Org.nr. ${e(orgnr3(o.orgnr))}.${hentet ? ` Hentet fra Br\xF8nn\xF8ysundregistrene ${e(`${hentet.getDate()}. ${MND2[hentet.getMonth()]} ${hentet.getFullYear()}`)} kl. ${String(hentet.getHours()).padStart(2, "0")}.${String(hentet.getMinutes()).padStart(2, "0")}` : ""}</p></div></div>
${alvor.map((a) => `<p class="alvor" role="alert">${e(a)}</p>`).join("")}
${banner}
${komIGang(o, start2, base)}
<section><h2>Status p\xE5 selskapet</h2>
<div class="kort rull"><table class="t stabel" style="min-width: 720px">
<thead><tr><th scope="col" style="width: 26%">Omr\xE5de</th><th scope="col" style="width: 46%">N\xE5</th><th scope="col" style="width: 28%">Status</th></tr></thead>
<tbody>${rader.map(([omr, sti, na, [tekst2, type], detalj]) => `<tr><th scope="row">${sti ? `<a href="${base}/${sti}">${e(omr)}</a>` : e(omr)}</th><td data-etikett="N\xE5"><span>${e(na)}</span>${detalj ? `<div class="dempet">${e(detalj)}</div>` : ""}</td><td data-etikett="Status">${chip(tekst2, type)}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Frister fremover</h2>
<ol class="frister">${frister(o, iDag).map((f) => `<li><div class="frist-dato">${e(dato(f.dato))}</div>${f.sti ? `<a href="${base}/${f.sti}">${e(f.tekst)}</a>` : `<div class="morkdempet">${e(f.tekst)}</div>`}</li>`).join("")}</ol></section>
</main>`;
}
var kr2 = (v) => `${tall(v)} kr`;
function hendelseTekst(h) {
  const n = h.antall ? flertall(Number(h.antall), "aksje", "aksjer") : "";
  const nr = h.fra_nr ? ` (nr. ${h.fra_nr === h.til_nr ? h.fra_nr : `${h.fra_nr}\u2013${h.til_nr}`})` : "";
  if (h.type === "stiftelse" && h.apningsbalanse) return ["\xC5pningsbalanse", `${n} lagt inn fra liste, fordelt p\xE5 ${(h.tegnere ?? []).join(", ")}`];
  if (h.type === "stiftelse") return ["Stiftelse", `${n} tegnet av ${(h.tegnere ?? []).join(", ")}`];
  if (h.type === "overdragelse") return ["Overdragelse", `${n}${nr} fra ${h.fra} til ${h.til}${h.vederlag ? `, vederlag ${kr2(h.vederlag)}` : ""}`];
  if (h.type === "kapitalforhoyelse") return ["Kapitalforh\xF8yelse", `${n}${nr} tegnet av ${(h.tegnere ?? []).join(", ")}${h.tegningskurs ? `, tegningskurs ${kr2(h.tegningskurs)} per aksje` : ""}`];
  if (h.type === "utbytte") return ["Utbytte", `${kr2(h.belop_per_aksje)} per aksje`];
  return [h.type, ""];
}
function bokImport(bok, imp, feil) {
  const r = imp.rader ?? null, sum = (r ?? []).reduce((n, x) => n + x.antall, 0), reg = bok.register_aksjer == null ? null : Number(bok.register_aksjer);
  const stemmer = reg == null || sum === reg, klar = r && r.length && !imp.feil.length && stemmer;
  let nr = 1;
  return `<section><h2>Opprett aksjeeierboken</h2>
${feil ? `<p class="alvor" role="alert">${e(feil)}</p>` : ""}
<form class="skjema kort" data-skjema="bok-import"><fieldset><legend>Aksjon\xE6rene</legend>
<p>Lim inn listen fra et regneark, eller velg filen. \xC9n linje per aksjon\xE6r: navn, f\xF8dselsdato eller organisasjonsnummer, og antall aksjer. Ervervsdato kan v\xE6re med.</p>
<label class="felt smalt"><span>Datoen listen gjelder for</span><input name="dato" type="date" required value="${e(imp.dato ?? `${(/* @__PURE__ */ new Date()).getFullYear() - 1}-01-01`)}"></label>
<p class="dempet">Bruk helst beholdningen per 1. januar i \xE5ret aksjon\xE6rregisteroppgaven gjelder, og f\xF8r overdragelsene i \xE5ret etterp\xE5. Legger du inn beholdningen ved \xE5rets slutt, mangler oppgaven det som skjedde i \xE5ret.</p>
<label class="felt"><span>Lim inn her</span><textarea name="tekst" rows="6" spellcheck="false" placeholder="Navn&#9;F\xF8dselsdato eller org.nr.&#9;Antall">${e(imp.tekst ?? "")}</textarea></label>
<label class="felt"><span>Eller velg en fil (.xlsx eller .csv)</span><input name="fil" type="file" accept=".xlsx,.csv,.txt"></label>
<p class="dempet">Listen leses i nettleseren din. St\xE5r det f\xF8dselsnummer i listen, brukes det bare til \xE5 finne f\xF8dselsdatoen. Nummeret lagres ikke.</p>
<div><button class="knapp ${r ? "sekundar" : "primar"}">${r ? "Les listen p\xE5 nytt" : "Se over listen"}</button></div></fieldset></form>
${r ? `<div id="bokforslag"><h3>Se over f\xF8r boken opprettes</h3>
${imp.feil.length ? `<div class="alvor" role="alert"><p>${e(flertall(imp.feil.length, "linje kunne ikke brukes", "linjer kunne ikke brukes"))}. Rett ${imp.feil.length === 1 ? "den" : "dem"} i listen, og les listen p\xE5 nytt.</p><ul>${imp.feil.map((f) => `<li>Linje ${e(f.linje)}: ${e(f.tekst)}</li>`).join("")}</ul></div>` : ""}
${r.length ? `<div class="kort rull"><table class="t stabel" style="min-width: 720px">
<thead><tr><th scope="col" style="width: 34%">Aksjon\xE6r</th><th scope="col" style="width: 22%">F\xF8dselsdato eller org.nr.</th><th scope="col" class="hoyre" style="width: 12%">Antall</th><th scope="col" style="width: 16%">Aksjenummer</th><th scope="col" style="width: 16%">Ervervet</th></tr></thead>
<tbody>${r.map((x) => {
    const fra = nr;
    nr += x.antall;
    return `<tr><th scope="row">${e(x.navn)}</th><td data-etikett="${x.orgnr ? "Org.nr." : "F\xF8dselsdato"}"><span>${x.orgnr ? e(orgnr3(x.orgnr)) : e(dato(x.fodselsdato))}</span></td><td class="hoyre" data-etikett="Antall"><span>${e(tall(x.antall))}</span></td><td data-etikett="Aksjenummer"><span>${fra === nr - 1 ? fra : `${fra}\u2013${nr - 1}`}</span></td><td data-etikett="Ervervet"><span>${e(dato(x.ervervet ?? imp.dato))}</span></td></tr>`;
  }).join("")}</tbody></table></div>
<p>${chip(stemmer ? reg == null ? "Antallet er ikke kontrollert" : "Stemmer med Foretaksregisteret" : "Stemmer ikke", stemmer && reg != null ? "ok" : stemmer ? "venter" : "feil")} Listen har ${e(flertall(sum, "aksje", "aksjer"))}.${reg == null ? " Portalen har ikke antallet fra Foretaksregisteret." : ` Foretaksregisteret har ${e(tall(reg))}.`}</p>
<form data-skjema="bok-opprett"><button class="knapp primar"${klar ? "" : " disabled"}>Opprett aksjeeierboken</button>
<p class="dempet">Aksjene nummereres fortl\xF8pende i rekkef\xF8lgen over. Etterp\xE5 endres boken bare gjennom f\xF8ringer.</p></form>` : '<div class="kort tomt"><p>Fant ingen aksjon\xE6rer i listen.</p></div>'}</div>` : ""}</section>`;
}
function aksjeeierbok({ meg: meg2, o, bok, feil = null, melding = null, imp = {} }) {
  const avvik = bok.kontroll.filter((k) => k.kode !== "tom");
  const tom = !Number(bok.aksjer);
  return `${testbanner()}${toppMeny(meg2, mitt(o), "Aksjeeierbok")}<main class="innhold">
<div class="tittelrad"><div><h1>Aksjeeierbok</h1><p class="dempet">${e(o.navn)}. ${tom ? "Ikke opprettet enn\xE5." : `${e(flertall(Number(bok.aksjer), "aksje", "aksjer"))} \xE0 ${e(kr2(bok.palydende))}, fordelt p\xE5 ${e(flertall(bok.eiere.length, "eier", "eiere"))}.`}</p></div>
${tom ? "" : avvik.length ? chip("Avvik mot Br\xF8nn\xF8ysund", "feil") : chip("Stemmer med Foretaksregisteret", "ok")}</div>
${avvik.map((k) => `<p class="alvor" role="alert">${e(k.tekst)}. Avviket forsvinner n\xE5r endringen er registrert i Foretaksregisteret.</p>`).join("")}
${tom ? bok.kan_redigere ? bokImport(bok, imp, feil) : `<div class="kort tomt"><p>Aksjeeierboken er ikke opprettet. Portalen kan ikke fylle ut aksjon\xE6rregisteroppgaven f\xF8r den finnes.</p></div>` : `${melding && !bok.kan_redigere ? `<p class="kort resultat" role="status">${e(melding)}</p>` : ""}<section><h2>Aksjon\xE6rer i dag</h2>
<div class="kort rull"><table class="t" style="min-width: 760px">
<thead><tr><th scope="col" style="width: 34%">Aksjon\xE6r</th><th scope="col" style="width: 24%">Aksjenummer</th><th scope="col" class="hoyre" style="width: 12%">Antall</th><th scope="col" class="hoyre" style="width: 12%">Andel</th><th scope="col" style="width: 18%">Eier siden</th></tr></thead>
<tbody>${bok.eiere.map((a) => `<tr><th scope="row">${e(a.navn)}<div class="dempet normal">${a.type === "selskap" ? `Org.nr. ${e(orgnr3(a.orgnr))}` : "Privatperson"}</div></th><td>${e(a.aksjenummer)}</td><td class="hoyre">${e(tall(a.antall))}</td><td class="hoyre">${e(String(Number(a.andel)).replace(".", ","))} %</td><td>${e(dato(a.forste_erverv))}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Historikk</h2>
<div class="kort rull"><table class="t" style="min-width: 640px">
<thead><tr><th scope="col" style="width: 22%">Dato</th><th scope="col" style="width: 24%">Hendelse</th><th scope="col" style="width: 54%">Hva som skjedde</th></tr></thead>
<tbody>${bok.hendelser.map((h) => {
    const [type, tekst2] = hendelseTekst(h);
    return `<tr><td>${e(dato(h.dato))}</td><th scope="row">${e(type)}</th><td>${e(tekst2)}</td></tr>`;
  }).join("")}</tbody></table></div>
<p class="dempet fot">Aksjeeierboken endres bare gjennom f\xF8ringer. Hver f\xF8ring blir st\xE5ende i historikken.</p></section>
${bok.kan_redigere ? `<section><h2>Ny f\xF8ring</h2>
${feil ? `<p class="alvor" role="alert">${e(feil)}</p>` : ""}${melding ? `<p class="kort resultat" role="status">${e(melding)}</p>` : ""}
<div class="foringer">
<form class="skjema kort" data-skjema="overdragelse"><fieldset><legend>Overdragelse</legend>
<label class="felt"><span>Fra aksjepost</span><select name="post" required>${bok.poster.map((p) => `<option value="${e(p.fra_nr)}-${e(p.til_nr)}">${e(p.navn)}: nr. ${e(p.fra_nr === p.til_nr ? p.fra_nr : `${p.fra_nr}\u2013${p.til_nr}`)}</option>`).join("")}</select></label>
<label class="felt smalt"><span>Antall aksjer</span><input name="antall" type="number" min="1" step="1" required></label>
<label class="felt"><span>Til</span><select name="til" required>${bok.eiere.map((a) => `<option value="${e(a.aksjonaer_id)}">${e(a.navn)}</option>`).join("")}<option value="ny-person">Ny aksjon\xE6r: person</option><option value="ny-selskap">Ny aksjon\xE6r: selskap</option></select></label>
<div class="feltrad"><label class="felt bred"><span>Navn p\xE5 ny aksjon\xE6r</span><input name="navn" autocomplete="off"></label><label class="felt"><span>F\xF8dselsdato eller org.nr.</span><input name="ident" placeholder="\xC5\xC5\xC5\xC5-MM-DD eller 9 sifre" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>Dato</span><input name="dato" type="date" required></label><label class="felt"><span>Vederlag i kroner</span><input name="vederlag" type="number" min="0" step="1"></label></div>
<p class="dempet">De h\xF8yeste aksjenumrene i posten overdras. Navn og f\xF8dselsdato eller org.nr. fylles bare ut for ny aksjon\xE6r.</p>
<div><button class="knapp primar">F\xF8r overdragelsen</button></div></fieldset></form>
<form class="skjema kort" data-skjema="utbytte"><fieldset><legend>Utbytte</legend>
<div class="feltrad"><label class="felt"><span>Dato</span><input name="dato" type="date" required></label><label class="felt"><span>Kroner per aksje</span><input name="belop" type="number" min="0.01" step="0.01" required></label></div>
<div><button class="knapp primar">F\xF8r utbyttet</button></div></fieldset></form>
</div></section>` : ""}`}
</main>`;
}
function levertEksternt({ f, levert, feil }) {
  return `<details class="kort"${levert ? " open" : ""}><summary>Er oppgaven levert fra et annet system?</summary>
<form class="skjema" data-skjema="levert-eksternt" data-forslag="${e(f.id)}" data-tittel="Kvittering for aksjon\xE6rregisteroppgaven ${e(f.periode)}" style="max-width: 560px">
<p class="dempet">For eksempel fra regnskapsbyr\xE5ets program. Da markeres oppgaven som levert her, s\xE5 styret og eierne ser det. Styrbord sender ingenting.</p>
${feil ? `<p class="alvor" role="alert">${e(feil)}</p>` : ""}
<div class="feltrad"><label class="felt"><span>Levert dato</span><input type="date" name="dato" required value="${e(levert?.dato ?? "")}"></label><label class="felt bred"><span>Referanse fra kvitteringen</span><input name="referanse" maxlength="100" autocomplete="off" value="${e(levert?.referanse ?? "")}"></label></div>
<label class="felt"><span>Kvittering (PDF, JPEG eller PNG, inntil 5 MB)</span><input type="file" name="fil" accept=".pdf,.jpg,.jpeg,.png"></label>
<p class="dempet">Oppgi referansen, last opp kvitteringen, eller begge deler.</p>
<div><button class="knapp sekundar" type="submit">Bekreft at oppgaven er levert</button></div></form></details>`;
}
function innsending({ meg: meg2, o, f, avkrysset = [], feil = null, levert = null }) {
  const topp = `${testbanner()}${toppMeny(meg2, mitt(o), "Innsending")}<main class="innhold">`;
  if (!f) return `${topp}<div class="tittelrad"><div><h1>Innsending</h1><p class="dempet">${e(o.navn)}</p></div></div><div class="kort tomt"><p>Det er ikke laget noe forslag for dette selskapet enn\xE5.</p></div></main>`;
  const d = f.data;
  const ferdig = ["bekreftet", "sendt", "levert"].includes(f.status);
  const mangler2 = d.mangler ?? [];
  const alleKrysset = (d.bekreft ?? []).every((b) => avkrysset.includes(b.kode));
  const statuschip = ferdig ? chip(f.status === "bekreftet" ? "Bekreftet" : "Levert", "ok") : mangler2.length ? chip("Mangler opplysninger", "feil") : chip(f.status === "venter_pa_kunde" ? "Venter p\xE5 din bekreftelse" : "Klar til bekreftelse", "venter");
  const endring = (a) => a.antall_slutt - a.antall_start;
  let handling;
  if (ferdig && f.ekstern) {
    const x = f.ekstern;
    handling = `<section class="kort kvittering"><h2>Bekreftet levert ${e(dato(x.levert_dato))}</h2>
<p>Levert fra et annet system enn Styrbord. Bekreftet av ${e(x.bekreftet_av)}${x.via_byra ? " (regnskapsbyr\xE5 med fullmakt)" : ""} ${e(dato(x.tid.slice(0, 10)))}.</p>
<dl class="fakta"><div><dt>Referanse</dt><dd>${x.referanse ? e(x.referanse) : "Ikke oppgitt"}</dd></div><div><dt>Kvittering</dt><dd>${x.dokument_id ? `<a href="#/selskap/${e(o.id)}/arkiv/dok/${e(x.dokument_id)}">\xC5pne kvitteringen i arkivet</a>` : "Ikke lastet opp"}</dd></div></dl>
<p class="morkdempet">Styrbord har ikke kontrollert leveringen mot Skatteetaten. Den bygger p\xE5 bekreftelsen over. Kvitteringen vises bare for styret, daglig leder og regnskapsf\xF8rer med fullmakt.</p>
${o.niva === "administrator" ? `<p><button type="button" class="lenkeknapp" data-angre-levert="${e(f.id)}">Bekreftet ved en feil? Angre</button></p>` : ""}</section>`;
  } else if (ferdig) {
    handling = `<section class="kort kvittering"><h2>${f.status === "bekreftet" ? "Forslaget er bekreftet" : "Oppgaven er levert"}</h2>
${f.bekreftelser.map((b) => `<p>Bekreftet av ${e(b.navn)} ${e(dato(b.tid))}.</p>`).join("")}
<p class="morkdempet"><strong>Testversjon:</strong> ingenting er sendt til Skatteetaten. I den ferdige portalen sendes oppgaven n\xE5, og kvitteringen legges i arkivet.</p></section>`;
  } else if (mangler2.length) {
    const adresser = mangler2.filter((m) => m.kode === "adresse" && m.aksjonaer_id);
    const fnr = mangler2.filter((m) => m.kode === "fodselsnummer" && m.aksjonaer_id);
    const andre = mangler2.filter((m) => !((m.kode === "adresse" || m.kode === "fodselsnummer") && m.aksjonaer_id));
    handling = `<section class="kort kvittering"><h2>Dette mangler f\xF8r oppgaven kan bekreftes</h2>
${feil && !levert ? `<p class="alvor" role="alert">${e(feil)}</p>` : ""}
${o.kan_redigere ? adresser.map((m) => `<form class="skjema" data-skjema="adresse"><input type="hidden" name="aksjonaer" value="${e(m.aksjonaer_id)}"><fieldset><legend>${e(m.tekst)}</legend>
<div class="feltrad"><label class="felt bred"><span>Adresse</span><input name="adresse" autocomplete="street-address" required></label><label class="felt smalt"><span>Postnummer</span><input name="postnr" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="postal-code" required></label><label class="felt"><span>Poststed</span><input name="poststed" autocomplete="address-level2" required></label></div>
<div><button class="knapp sekundar">Lagre adressen</button></div></fieldset></form>`).join("") : ""}
${o.kan_redigere ? fnr.map((m) => `<form class="skjema" data-skjema="fodselsnummer" autocomplete="off"><input type="hidden" name="aksjonaer" value="${e(m.aksjonaer_id)}"><fieldset><legend>${e(m.tekst)}</legend>
${LIVE ? `<div class="feltrad"><label class="felt"><span>F\xF8dselsnummer, 11 sifre</span><input name="fnr" inputmode="numeric" pattern="[0-9 ]{11,13}" maxlength="13" autocomplete="off" required></label></div>
<p class="dempet">Nummeret lagres kryptert og vises aldri igjen, heller ikke for deg. Det brukes bare i aksjon\xE6rregisteroppgaven.</p>
<div><button class="knapp sekundar">Lagre f\xF8dselsnummeret</button></div>` : `<p class="dempet">F\xF8dselsnummer kan ikke legges inn i testversjonen. Her skal det aldri ligge ekte f\xF8dselsnumre.</p>`}</fieldset></form>`).join("") : ""}
${(o.kan_redigere ? andre : mangler2).length ? `<ul class="liste">${(o.kan_redigere ? andre : mangler2).map((m) => `<li>${e(m.tekst)}</li>`).join("")}</ul>` : ""}
<p class="morkdempet">Portalen gjetter ikke. N\xE5r opplysningene er lagt inn, lages forslaget p\xE5 nytt.</p></section>`;
  } else if (!f.kan_bekrefte) {
    handling = `<section class="kort kvittering"><h2>Du kan se forslaget, men ikke bekrefte det</h2><p class="morkdempet">Bare styreleder, daglig leder eller et byr\xE5 med fullmakt for denne oppgaven kan bekrefte.</p></section>`;
  } else {
    handling = `<section class="kort kvittering"><h2>Bekreft og send</h2>
<p class="morkdempet">Dette har portalen utledet fordi ingenting annet er f\xF8rt. Bare du kan vite om det stemmer.</p>
<div class="erklaringer">${(d.bekreft ?? []).map((b) => `<label class="erklaring"><input type="checkbox" class="hake" data-erklaring="${e(b.kode)}"${avkrysset.includes(b.kode) ? " checked" : ""}><span>${e(b.tekst)}</span></label>`).join("")}</div>
${feil && !levert ? `<p class="alvor" role="alert">${e(feil)}</p>` : ""}
<div><button type="button" class="knapp primar stor" data-bekreft="${e(f.id)}"${alleKrysset ? "" : " disabled"}>Bekreft og send</button></div>
<p class="dempet"><strong>Testversjon:</strong> bekreftelsen registreres, men ingenting sendes til Skatteetaten.</p></section>`;
  }
  if (!ferdig && f.kan_bekrefte) handling += levertEksternt({ f, levert, feil: levert ? feil : null });
  return `${topp}
<div class="tittelrad"><div><h1>Aksjon\xE6rregisteroppgaven ${e(f.periode)}</h1><p class="dempet">${e(o.navn)}. Fylt ut av portalen fra aksjeeierboken. Frist ${e(dato(f.frist))}.${f.kontrollert_av ? ` Kontrollert av ${e(f.kontrollert_av)}.` : ""}</p></div>${statuschip}</div>
<section><h2>Selskapet</h2>
<dl class="fakta"><div><dt>Aksjekapital</dt><dd>${d.selskap.aksjekapital == null ? "Ikke hentet" : e(kr2(d.selskap.aksjekapital))}</dd></div><div><dt>Antall aksjer</dt><dd>${e(tall(d.selskap.antall_aksjer_bok))}</dd></div><div><dt>P\xE5lydende</dt><dd>${d.selskap.palydende == null ? "Ikke hentet" : e(kr2(d.selskap.palydende))}</dd></div><div><dt>Utbytte per aksje</dt><dd>${d.utbytte_per_aksje == null ? "Ikke f\xF8rt" : e(kr2(d.utbytte_per_aksje))}</dd></div></dl></section>
<section><h2>Aksjon\xE6rer</h2>
<div class="kort rull"><table class="t" style="min-width: 720px">
<thead><tr><th scope="col" style="width: 36%">Aksjon\xE6r</th><th scope="col" class="hoyre" style="width: 16%">1. januar</th><th scope="col" class="hoyre" style="width: 16%">31. desember</th><th scope="col" class="hoyre" style="width: 14%">Endring</th><th scope="col" style="width: 18%">Aksjenummer</th></tr></thead>
<tbody>${d.aksjonaerer.map((a) => `<tr><th scope="row">${e(a.navn)}<div class="dempet normal">${a.type === "selskap" ? `Org.nr. ${e(orgnr3(a.orgnr))}` : a.har_fodselsnummer ? "F\xF8dselsnummer registrert" : "F\xF8dselsnummer mangler"}</div></th><td class="hoyre">${e(tall(a.antall_start))}</td><td class="hoyre">${e(tall(a.antall_slutt))}</td><td class="hoyre">${endring(a) === 0 ? "Ingen" : (endring(a) > 0 ? "+" : "\u2212") + e(tall(Math.abs(endring(a))))}</td><td>${e(a.aksjenummer_slutt ?? "")}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Hendelser i ${e(f.periode)}</h2>
${d.hendelser.length ? `<ul class="liste kort tomt">${d.hendelser.map((h) => `<li><strong>${e(dato(h.dato))}:</strong> ${e({ overdragelse: "Overdragelse", kapitalforhoyelse: "Kapitalforh\xF8yelse", utbytte: "Utbytte", stiftelse: "Stiftelse" }[h.type] ?? h.type)}${h.data?.antall ? `, ${e(flertall(Number(h.data.antall), "aksje", "aksjer"))}` : ""}${h.data?.nye_aksjer ? `, ${e(flertall(Number(h.data.nye_aksjer), "ny aksje", "nye aksjer"))}` : ""}${h.data?.belop_per_aksje ? `, ${e(kr2(h.data.belop_per_aksje))} per aksje` : ""}</li>`).join("")}</ul>` : `<div class="kort tomt"><p>Ingen hendelser er f\xF8rt i ${e(f.periode)}.</p></div>`}</section>
<section><h2>Portalens kontroller</h2>
<ul class="kontroller">${d.kontroller.map((k) => `<li><span class="kontroll-merke ${k.ok === true ? "ja" : k.ok === false ? "nei" : "spm"}" aria-hidden="true">${k.ok === true ? "\u2713" : k.ok === false ? "!" : "?"}</span><div><div class="kontroll-tittel">${e(k.tittel)}</div><div class="dempet">${e(k.detalj)}</div></div></li>`).join("")}</ul></section>
${handling}
</main>`;
}
function overdragelseFraSkjema(f) {
  const [fra, til] = String(f.post).split("-").map(Number);
  const antall = Number(f.antall);
  if (!Number.isInteger(antall) || antall < 1) throw new Error("Antall aksjer m\xE5 v\xE6re et helt tall");
  if (antall > til - fra + 1) throw new Error(`Posten har bare ${til - fra + 1} aksjer`);
  let mottaker;
  if (f.til === "ny-person" || f.til === "ny-selskap") {
    const ident = String(f.ident ?? "").replace(/\s/g, "");
    if (!String(f.navn ?? "").trim()) throw new Error("Navn p\xE5 ny aksjon\xE6r mangler");
    if (f.til === "ny-selskap") {
      if (!/^\d{9}$/.test(ident)) throw new Error("Organisasjonsnummeret m\xE5 ha ni sifre");
      mottaker = { navn: f.navn.trim(), orgnr: ident };
    } else {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(ident)) throw new Error("F\xF8dselsdato skrives som \xC5\xC5\xC5\xC5-MM-DD");
      mottaker = { navn: f.navn.trim(), fodselsdato: ident };
    }
  } else mottaker = { aksjonaer_id: f.til };
  return { fra_nr: til - antall + 1, til_nr: til, til: JSON.stringify(mottaker), dato: f.dato, data: JSON.stringify(f.vederlag !== "" && f.vederlag != null ? { vederlag: Number(f.vederlag) } : {}) };
}
var FRISTNAVN = { aksjonaerregisteroppgave: "Aksjon\xE6rregisteroppgaven", generalforsamling: "Ordin\xE6r generalforsamling", arsregnskap: "\xC5rsregnskap til Regnskapsregisteret" };
function fristside({ meg: meg2, o, frister: frister2, plan, iDag = /* @__PURE__ */ new Date(), feil = null }) {
  const idag2 = new Date(Date.UTC(iDag.getUTCFullYear(), iDag.getUTCMonth(), iDag.getUTCDate()));
  const dager = (d) => Math.round((new Date(d) - idag2) / 864e5);
  const status = (f) => f.levert_tid ? ["Levert", "ok"] : f.forslag_status === "bekreftet" ? ["Bekreftet", "ok"] : f.forslag_status === "mangler_opplysninger" ? ["Mangler opplysninger", "feil"] : f.forslag_status ? ["Klar til bekreftelse", "venter"] : ["Ikke p\xE5begynt", "noytral"];
  const ar = frister2.find((f) => f.type === "aksjonaerregisteroppgave" && !f.levert_tid);
  return `${testbanner()}${toppMeny(meg2, mitt(o), "Frister")}<main class="innhold">
<div class="tittelrad"><div><h1>Frister</h1><p class="dempet">${e(o.navn)}. Portalen styrer mot siste virkedag p\xE5 eller f\xF8r lovens frist.</p></div></div>
${frister2.length ? `<section><div class="kort rull"><table class="t" style="min-width: 860px">
<thead><tr><th scope="col" style="width: 30%">Frist</th><th scope="col" style="width: 20%">Portalen styrer mot</th><th scope="col" style="width: 14%">Igjen</th><th scope="col" style="width: 18%">Ansvarlig</th><th scope="col" style="width: 18%">Status</th></tr></thead>
<tbody>${frister2.map((f) => {
    const [tekst2, type] = status(f);
    const n = dager(f.mal_dato ?? f.dato);
    return `<tr><th scope="row">${e(FRISTNAVN[f.type] ?? f.type)}${f.periode ? ` ${e(f.periode)}` : ""}<div class="dempet normal">Lovens frist ${e(dato(f.dato))}</div></th><td>${e(dato(f.mal_dato ?? f.dato))}</td><td>${f.levert_tid ? "" : n < 0 ? `${-n} dager over` : `${n} ${n === 1 ? "dag" : "dager"}`}</td><td>${e(f.ansvarlig ?? "Ikke satt")}${f.stedfortreder ? `<div class="dempet">Stedfortreder: ${e(f.stedfortreder)}</div>` : ""}</td><td>${chip(tekst2, type)}</td></tr>`;
  }).join("")}</tbody></table></div>
${frister2.filter((f) => f.verifiser).map((f) => `<p class="dempet fot"><strong>${e(FRISTNAVN[f.type] ?? f.type)}:</strong> ${e(f.verifiser)}${f.utsatt_til ? ` Mulig utsatt frist: ${e(dato(f.utsatt_til))}.` : ""}</p>`).join("")}</section>` : `<div class="kort tomt"><p>Det er ikke satt opp frister for dette selskapet enn\xE5.</p></div>`}
${ar && plan ? `<section><h2>Slik f\xF8lger portalen opp aksjon\xE6rregisteroppgaven</h2>
<ol class="lop">${plan.map((p) => `<li${new Date(p.dato) <= idag2 ? ' class="passert"' : ""}><div class="frist-dato">${e(dato(p.dato))}</div><div>${e(p.tekst)}</div></li>`).join("")}</ol></section>
<section class="kort kvittering"><h2>Forh\xE5ndsbekreftelse</h2>
<p class="morkdempet">Med forh\xE5ndsbekreftelse sender portalen oppgaven tre dager f\xF8r fristen hvis ingen har bekreftet. Det skjer bare n\xE5r forslaget er komplett og aksjeeierboken er uendret siden du slo dette p\xE5. Ellers varsles alle som kan bekrefte.</p>
<p><strong>${ar.forhandsbekreftelse ? "Forh\xE5ndsbekreftelse er sl\xE5tt p\xE5." : "Forh\xE5ndsbekreftelse er sl\xE5tt av."}</strong></p>
${feil ? `<p class="alvor" role="alert">${e(feil)}</p>` : ""}
${o.niva === "administrator" ? `<div><button type="button" class="knapp ${ar.forhandsbekreftelse ? "sekundar" : "primar"}" data-forhand="${e(ar.id)}" data-pa="${ar.forhandsbekreftelse ? "nei" : "ja"}">${ar.forhandsbekreftelse ? "Sl\xE5 av forh\xE5ndsbekreftelse" : "Sl\xE5 p\xE5 forh\xE5ndsbekreftelse"}</button></div>` : `<p class="dempet">Bare styreleder eller daglig leder kan endre dette.</p>`}
<p class="dempet"><strong>Testversjon:</strong> ingenting sendes, og ingen varsler g\xE5r ut.</p></section>` : ""}
</main>`;
}
var GRUNNLAG2 = { aksjonaer: "Aksjon\xE6r", annet: "Invitert" };
var INVSTATUS = { venter: ["Venter p\xE5 innlogging", "venter"], godtatt: ["Godtatt", "ok"], trukket: ["Trukket", "noytral"], utlopt: ["Utl\xF8pt", "noytral"] };
function kontaktFraSkjema(f) {
  const k = String(f.kontakt ?? "").trim();
  return { person: f.person || null, navn: f.navn || null, epost: k.includes("@") ? k : null, mobil: k && !k.includes("@") ? k : null };
}
function invitasjonstekst(ny, lenke) {
  const emne = ny.dokument ? `Til signering: ${ny.dokument}` : `Invitasjon til ${ny.selskap} i Styrbord`;
  const tekst2 = ny.dokument ? `Hei ${ny.navn.split(" ")[0]},

${ny.fra} ber deg signere \xAB${ny.dokument}\xBB for ${ny.selskap}.

\xC5pne lenken, logg inn med BankID og les dokumentet f\xF8r du signerer:
${lenke}` : `Hei ${ny.navn.split(" ")[0]},

${ny.fra} inviterer deg til ${ny.selskap} i Styrbord, portalen der styret og eierne har protokoller, aksjeeierbok og frister samlet.

\xC5pne lenken og logg inn med BankID for \xE5 bekrefte at det er deg:
${lenke}

Lenken er personlig og gjelder til ${dato(ny.utloper)}. Ikke send den videre.`;
  return {
    emne,
    tekst: tekst2,
    epost: ny.epost ? `mailto:${encodeURIComponent(ny.epost)}?subject=${encodeURIComponent(emne)}&body=${encodeURIComponent(tekst2)}` : null,
    sms: ny.mobil ? `sms:${String(ny.mobil).replace(/[^+0-9]/g, "")}?&body=${encodeURIComponent(ny.dokument ? `${ny.fra} ber deg signere \xAB${ny.dokument}\xBB for ${ny.selskap}. Logg inn med BankID: ${lenke}` : `${ny.fra} inviterer deg til ${ny.selskap} i Styrbord. Logg inn med BankID for \xE5 bekrefte: ${lenke}`)}` : null
  };
}
function invitasjoner({ o, inv, ny, invFeil, lenke }) {
  if (!inv?.kan_invitere) return "";
  const t = ny ? invitasjonstekst(ny, lenke) : null;
  const felt = (person2) => `<form class="invrad" data-skjema="inviter">${person2 ? `<input type="hidden" name="person" value="${e(person2)}">` : ""}<label><span class="skjult">E-post eller mobilnummer</span><input name="kontakt" required autocomplete="off" placeholder="E-post eller mobilnummer"></label><button class="knapp sekundar" type="submit">Lag invitasjon</button></form>`;
  const apne = inv.invitasjoner.filter((i) => i.status === "venter" || i.status === "godtatt");
  return `<section><h2>Inviter til selskapet</h2>
<p class="dempet">Alle i styret og alle eiere kan invitere. Den du inviterer, logger inn med BankID og bekrefter selv hvem den er. Invitasjonen gir ingen myndighet: rettighetene f\xF8lger rollen i Br\xF8nn\xF8ysundregistrene og aksjeeierboken.</p>
${invFeil ? `<p class="alvor" role="alert">${e(invFeil)}</p>` : ""}
${ny ? `<div class="kort invny" role="status"><h3>Invitasjonen til ${e(ny.navn)} er klar</h3>
<p>Styrbord sender ikke e-post eller SMS selv enn\xE5. Send lenken fra din egen e-post eller telefon. Den vises bare n\xE5.</p>
<p class="invknapper">${t.epost ? `<a class="knapp primar" href="${e(t.epost)}">\xC5pne e-post til ${e(ny.epost)}</a>` : ""}${t.sms ? `<a class="knapp primar" href="${e(t.sms)}">\xC5pne SMS til ${e(ny.mobil)}</a>` : ""}</p>
<label class="felt"><span>Personlig lenke, gjelder til ${e(dato(ny.utloper))}</span><input readonly value="${e(lenke)}" onfocus="this.select()"></label></div>` : ""}
${inv.forslag.length ? `<div class="kort rull"><table class="t" style="min-width: 760px">
<thead><tr><th scope="col" style="width: 26%">Forslag</th><th scope="col" style="width: 22%">Grunnlag</th><th scope="col" style="width: 52%">Invitasjon</th></tr></thead>
<tbody>${inv.forslag.map((f) => `<tr><th scope="row">${e(f.navn)}</th><td>${e(f.grunnlag.map((g) => GRUNNLAG2[g] ?? ROLLE[g] ?? g).join(", "))}</td><td>${f.innlogget ? chip("Har logget inn", "ok") : `${f.invitert ? `<div>${chip("Invitert, venter p\xE5 innlogging", "venter")}</div>` : ""}${felt(f.person_id)}`}</td></tr>`).join("")}</tbody></table></div>` : `<div class="kort tomt"><p>Alle med rolle eller aksjer i selskapet har logget inn.</p></div>`}
${inv.selskapseiere.length ? `<p class="dempet fot">Aksjer eid av selskaper: ${inv.selskapseiere.map((s) => `${e(s.navn)}${s.i_portalen ? "" : " (ikke i Styrbord enn\xE5)"}`).join(", ")}. Styreleder og daglig leder der f\xE5r selskapet opp n\xE5r de logger inn og holdingselskapet er lagt til.</p>` : ""}
${inv.kan_invitere_andre ? `<details class="kort"><summary>Inviter en annen person med lesetilgang</summary><form class="skjema" data-skjema="inviter" style="max-width: 520px"><p class="dempet">For eksempel en r\xE5dgiver. Personen ser det samme som en aksjon\xE6r, og kan ikke endre eller sende inn noe.</p><label class="felt"><span>Fullt navn, slik det st\xE5r i BankID</span><input name="navn" required autocomplete="off"></label><label class="felt"><span>E-post eller mobilnummer</span><input name="kontakt" required autocomplete="off"></label><button class="knapp sekundar" type="submit">Lag invitasjon</button></form></details>` : ""}
${apne.length ? `<h3>Invitasjoner</h3><div class="kort rull"><table class="t" style="min-width: 760px">
<thead><tr><th scope="col" style="width: 26%">Navn</th><th scope="col" style="width: 24%">Sendes til</th><th scope="col" style="width: 20%">Invitert av</th><th scope="col" style="width: 20%">Status</th><th scope="col" style="width: 10%"><span class="skjult">Handling</span></th></tr></thead>
<tbody>${apne.map((i) => `<tr><th scope="row">${e(i.navn)}</th><td>${e([i.epost, i.mobil].filter(Boolean).join(", ") || i.kanal)}</td><td>${e(i.invitert_av ?? "")}<div class="dempet">${e(dato(i.opprettet))}</div></td><td>${chip(...INVSTATUS[i.status])}${i.status === "venter" ? `<div class="dempet">Til ${e(dato(i.utloper))}</div>` : ""}</td><td>${i.kan_trekke ? `<button type="button" class="lenkeknapp" data-trekk-invitasjon="${e(i.id)}">Trekk</button>` : ""}</td></tr>`).join("")}</tbody></table></div>` : ""}
</section>`;
}
function invitasjonFeil(meg2, feil) {
  return `${testbanner()}${enkelTopp(meg2 ?? { navn: "" })}<main class="innhold smal"><section><h1>Invitasjonen kunne ikke brukes</h1>
<div class="kort"><p>${e(feil)}</p><p class="dempet">Be den som inviterte deg, om \xE5 lage en ny invitasjon. Navnet m\xE5 v\xE6re det samme som i BankID.</p><p><a href="#/selskaper">Til mine selskaper</a></p></div></section></main>`;
}
var NIVA = { administrator: "Styrer selskapet i portalen og kan bekrefte", signerer: "Kan lese og signere", leser: "Kan lese" };
function personerOgTilgang({ meg: meg2, o, t, byraer = [], feil = null, inv = null, ny = null, invFeil = null, melding = null, lenke = "" }) {
  if (o.bare_aksjonaer) return `${testbanner()}${toppMeny(meg2, mitt(o), "Personer og tilgang")}<main class="innhold">
<div class="tittelrad"><div><h1>Personer og tilgang</h1><p class="dempet">${e(o.navn)}. Du ser selskapet som eier.</p></div></div>
${melding ? `<p class="varsel-info" role="status">${e(melding)}</p>` : ""}${invitasjoner({ o, inv, ny, invFeil, lenke })}</main>`;
  const aktive = t.fullmakter.filter((f) => f.aktiv);
  const tidligere = t.fullmakter.filter((f) => !f.aktiv);
  const oppg = (f) => f.omfang.map((x) => OPPGAVE[x] ?? FRISTNAVN[x] ?? x).join(", ");
  return `${testbanner()}${toppMeny(meg2, mitt(o), "Personer og tilgang")}<main class="innhold">
<div class="tittelrad"><div><h1>Personer og tilgang</h1><p class="dempet">${e(o.navn)}. Rollene hentes fra Br\xF8nn\xF8ysundregistrene og kan ikke endres her.</p></div></div>
${melding ? `<p class="varsel-info" role="status">${e(melding)}</p>` : ""}${invitasjoner({ o, inv, ny, invFeil, lenke })}
<section><h2>Roller i selskapet</h2>
<div class="kort rull"><table class="t" style="min-width: 680px">
<thead><tr><th scope="col" style="width: 32%">Navn</th><th scope="col" style="width: 24%">Rolle</th><th scope="col" style="width: 44%">Rettigheter i portalen</th></tr></thead>
<tbody>${t.roller.map((r) => `<tr><th scope="row">${e(r.navn)}</th><td>${e(ROLLE[r.type] ?? r.type)}</td><td>${r.niva ? e(NIVA[r.niva]) : "Ingen, rollen holdes av et foretak"}${r.niva && !r.innlogget ? '<div class="dempet">Har ikke logget inn enn\xE5</div>' : r.niva && r.bekreftet === false ? '<div class="dempet">Har logget inn, men er ikke bekreftet for selskapet. Send en invitasjon.</div>' : ""}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Fullmakter til regnskapsbyr\xE5</h2>
${aktive.length ? `<div class="kort rull"><table class="t" style="min-width: 820px">
<thead><tr><th scope="col" style="width: 26%">Byr\xE5</th><th scope="col" style="width: 26%">Gjelder</th><th scope="col" style="width: 22%">Hva byr\xE5et kan</th><th scope="col" style="width: 16%">Gitt av</th><th scope="col" style="width: 10%"><span class="skjult">Handling</span></th></tr></thead>
<tbody>${aktive.map((f) => `<tr><th scope="row">${e(f.byra)}<div class="dempet normal">${e(orgnr3(f.orgnr))}</div></th><td>${e(oppg(f))}${f.gyldig_til ? `<div class="dempet">Til ${e(dato(f.gyldig_til))}</div>` : ""}</td><td>${f.bare_forberede ? "Forberede. Dere bekrefter selv." : "Forberede og bekrefte"}</td><td>${e(f.signert_av ?? "")}<div class="dempet">${e(dato(f.signert_tid))}</div></td><td>${t.kan_gi_fullmakt ? `<button type="button" class="lenkeknapp" data-trekk="${e(f.id)}">Trekk</button>` : ""}</td></tr>`).join("")}</tbody></table></div>` : `<div class="kort tomt"><p>Ingen byr\xE5 har fullmakt n\xE5.</p></div>`}
${tidligere.length ? `<p class="dempet fot">Tidligere fullmakter: ${tidligere.map((f) => `${e(f.byra)} (${f.trukket_tid ? `trukket ${e(dato(f.trukket_tid))}` : `utl\xF8p ${e(dato(f.gyldig_til))}`})`).join(", ")}.</p>` : ""}
</section>
${t.kan_gi_fullmakt ? `<section><form class="skjema kort" data-skjema="fullmakt" style="max-width: 640px"><fieldset><legend>Gi fullmakt</legend>
${feil ? `<p class="alvor" role="alert">${e(feil)}</p>` : ""}
<label class="felt"><span>Byr\xE5</span><select name="orgnr" required>${byraer.map((b) => `<option value="${e(b.orgnr)}">${e(b.navn)} (${e(orgnr3(b.orgnr))})</option>`).join("")}</select></label>
<label class="felt"><span>Oppgave</span><select name="omfang" required><option value="aksjonaerregisteroppgave">Aksjon\xE6rregisteroppgaven</option><option value="arsregnskap">\xC5rsregnskapet</option><option value="registermelding">Registermeldinger til Br\xF8nn\xF8ysund</option></select></label>
<label class="felt"><span>Hva byr\xE5et kan</span><select name="niva" required><option value="forberede">Forberede. Vi bekrefter selv.</option><option value="bekrefte">Forberede og bekrefte p\xE5 v\xE5re vegne</option></select></label>
<label class="felt smalt"><span>Gjelder til (valgfritt)</span><input name="gyldig_til" type="date"></label>
<p class="dempet">En fullmakt kan ikke utvides etterp\xE5. Den kan trekkes n\xE5r som helst, og en ny fullmakt til samme byr\xE5 erstatter den gamle.</p>
<div><button class="knapp primar">Gi fullmakt</button></div></fieldset></form></section>` : `<p class="dempet">Bare styreleder eller daglig leder kan gi og trekke fullmakter.</p>`}
</main>`;
}
var MERKE = { ja: ["Kontrollert", "ok"], delvis: ["Delvis kontrollert", "venter"], nei: ["Ikke kontrollert", "feil"] };
function utkastFraSkjema(f, o) {
  const n = (v) => v === "" || v == null ? void 0 : Number(v);
  const antall = n(f.antall_nye_aksjer), palydende = n(o.palydende);
  const belop = antall != null && palydende != null ? antall * palydende : void 0;
  return {
    type: "kapitalforhoyelse",
    tekst: "Protokoll fra generalforsamling",
    selskap: { aksjekapital: n(o.aksjekapital), antall_aksjer: n(o.antall_aksjer), palydende, antall_aksjeeiere: Number(o.bok?.eiere ?? 2) },
    mote: {
      selskap: o.navn,
      orgnr: o.orgnr,
      dato: f.dato || void 0,
      form: "forenklet",
      deltakere: f.deltakere ? f.deltakere.split(",").map((x) => x.trim()).filter(Boolean) : [],
      behandlet_etter_5_7: true,
      signert_av: f.signert_av || void 0,
      enstemmig: f.enstemmig === "ja" || void 0,
      stemmer: f.enstemmig === "ja" ? { for: 1, mot: 0 } : void 0
    },
    vedtak: {
      styrets_forslag: f.styrets_forslag === "ja",
      belop,
      palydende,
      antall_nye_aksjer: antall,
      tegningskurs: n(f.tegningskurs),
      tegnere: f.tegner ? [{ navn: f.tegner, antall }] : [],
      fortrinnsrett: f.fortrinnsrett || void 0,
      fortrinnsrett_begrunnelse: f.begrunnelse || void 0,
      tegningsfrist: f.tegningsfrist || void 0,
      tegningsmate: "protokoll",
      innbetalingsfrist: f.innbetalingsfrist || void 0,
      innbetaling_til: f.innbetaling_til || void 0,
      utbytte_fra: f.utbytte_fra || void 0,
      innskudd: "penger",
      bekreftes_av: f.bekreftes_av || void 0,
      ny_aksjekapital: belop != null && o.aksjekapital != null ? Number(o.aksjekapital) + belop : void 0
    }
  };
}
function dokumenter({ meg: meg2, o, felt = {}, sjekk = null, protokoll = null }) {
  const v = (k) => e(felt[k] ?? "");
  const valgt = (k, x) => felt[k] === x ? " selected" : "";
  const liste = !sjekk ? "" : `<section><h2>Kravsjekk: ${sjekk.antall.oppfylt} av ${sjekk.antall.krav} krav oppfylt</h2>
<p class="morkdempet" style="margin-bottom: 16px">${sjekk.alle_oppfylt ? "Alle kravene i sjekken er oppfylt." : `${e(flertall(sjekk.antall.mangler, "krav mangler", "krav mangler"))}.`} ${sjekk.antall.uverifiserte} av kravene er ikke fullt kontrollert mot lovteksten, s\xE5 portalen kan ikke love at Br\xF8nn\xF8ysund godkjenner.${sjekk.frister.map((x) => ` ${e(x.hva)}: senest ${e(dato(x.dato))}.`).join("")}</p>
<ul class="kontroller">${sjekk.resultat.filter((r) => r.status !== "ikke_aktuelt").map((r) => `<li><span class="kontroll-merke ${r.status === "oppfylt" ? "ja" : "nei"}" aria-hidden="true">${r.status === "oppfylt" ? "\u2713" : "!"}</span><div><div class="kontroll-tittel">${e(r.tittel)}</div><div class="${r.status === "oppfylt" ? "dempet" : "mangeltekst"}">${r.status === "oppfylt" ? "Oppfylt" : "Mangler"}${r.detalj ? `: ${e(r.detalj)}` : ""}</div><div class="dempet liten">${chip(MERKE[r.verifisert][0], MERKE[r.verifisert][1])} ${e(r.kilde)}</div></div></li>`).join("")}</ul></section>`;
  return `${testbanner()}${toppMeny(meg2, mitt(o), "Dokumenter")}<main class="innhold">
<div class="tittelrad"><div><h1>Kapitalforh\xF8yelse</h1><p class="dempet">${e(o.navn)}. Fyll ut vedtaket, s\xE5 kontrollerer portalen det mot kravene til protokollen.</p></div></div>
<section><form class="skjema kort" data-skjema="kravsjekk"><fieldset><legend>Vedtaket</legend>
<div class="feltrad"><label class="felt"><span>Dato for beslutningen</span><input name="dato" type="date" value="${v("dato")}"></label><label class="felt"><span>Antall nye aksjer</span><input name="antall_nye_aksjer" type="number" min="1" step="1" value="${v("antall_nye_aksjer")}"></label><label class="felt"><span>Tegningskurs per aksje</span><input name="tegningskurs" type="number" min="0" step="1" value="${v("tegningskurs")}"></label></div>
<p class="dempet">P\xE5lydende er ${o.palydende == null ? "ikke hentet" : e(tall(o.palydende)) + " kr"}. Aksjekapitalen er ${o.aksjekapital == null ? "ikke hentet" : e(tall(o.aksjekapital)) + " kr"} i dag.</p>
<div class="feltrad"><label class="felt bred"><span>Hvem tegner aksjene</span><input name="tegner" value="${v("tegner")}" autocomplete="off"></label><label class="felt"><span>Fortrinnsrett</span><select name="fortrinnsrett"><option value="">Velg</option><option value="brukes"${valgt("fortrinnsrett", "brukes")}>Aksjeeierne bruker fortrinnsretten</option><option value="fravikes"${valgt("fortrinnsrett", "fravikes")}>Fortrinnsretten fravikes</option></select></label></div>
<label class="felt"><span>Begrunnelse hvis fortrinnsretten fravikes</span><input name="begrunnelse" value="${v("begrunnelse")}" autocomplete="off"></label>
<div class="feltrad"><label class="felt"><span>Tegningsfrist</span><input name="tegningsfrist" type="date" value="${v("tegningsfrist")}"></label><label class="felt"><span>Innbetalingsfrist</span><input name="innbetalingsfrist" type="date" value="${v("innbetalingsfrist")}"></label><label class="felt"><span>Betales til</span><input name="innbetaling_til" value="${v("innbetaling_til")}" placeholder="Kontonummer eller konto" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>Utbytterett fra regnskaps\xE5ret</span><input name="utbytte_fra" inputmode="numeric" value="${v("utbytte_fra")}"></label><label class="felt"><span>Innbetalingen bekreftes av</span><select name="bekreftes_av"><option value="">Velg</option>${[["revisor", "Revisor"], ["bank", "Bank"], ["advokat", "Advokat"], ["regnskapsforer", "Regnskapsf\xF8rer"]].map(([k, t]) => `<option value="${k}"${valgt("bekreftes_av", k)}>${t}</option>`).join("")}</select></label></div>
<div class="feltrad"><label class="felt"><span>Har styret fremmet forslaget?</span><select name="styrets_forslag"><option value="nei">Nei</option><option value="ja"${valgt("styrets_forslag", "ja")}>Ja</option></select></label><label class="felt"><span>Enstemmig?</span><select name="enstemmig"><option value="nei">Nei</option><option value="ja"${valgt("enstemmig", "ja")}>Ja</option></select></label></div>
<div class="feltrad"><label class="felt bred"><span>Aksjeeiere som deltok (skill med komma)</span><input name="deltakere" value="${v("deltakere")}" autocomplete="off"></label><label class="felt"><span>Protokollen signeres av</span><input name="signert_av" value="${v("signert_av")}" autocomplete="off"></label></div>
<p class="dempet">Sjekken forutsetter forenklet generalforsamling (aksjeloven \xA7 5-7), tegning i protokollen og innskudd i penger.</p>
<div><button class="knapp primar">Kontroller vedtaket</button></div></fieldset></form></section>
${liste}
${!protokoll ? "" : `<section><h2>Utkast til protokoll</h2>
<p class="morkdempet" style="margin-bottom: 16px">${protokoll.mangler.length ? `Utkastet er ikke komplett. ${e(flertall(protokoll.mangler.length, "opplysning mangler", "opplysninger mangler"))} og er merket i teksten: ${e(protokoll.mangler.join(", "))}.` : "Alle feltene er fylt ut."} Teksten er et utkast fra portalen og er ikke kontrollert av jurist. Den er ikke signert eller sendt noe sted.</p>
<pre class="protokoll kort" tabindex="0" aria-label="Utkast til protokoll">${e(protokoll.tekst)}</pre>${lagreSkjema("kap-protokoll", protokoll, o.kan_redigere)}</section>`}
</main>`;
}
function gfGrunnlagFraSkjema(f, o, bok, idag2) {
  const n = (v) => v === "" || v == null ? void 0 : Number(String(v).replace(/\s/g, "").replace(",", "."));
  return {
    selskap: { navn: o.navn, orgnr: o.orgnr, antall_aksjer: o.antall_aksjer },
    roller: o.roller ?? [],
    eiere: (bok?.eiere ?? []).map((x) => ({ navn: x.navn, antall: Number(x.antall) })),
    ar: /^\d{4}$/.test(f.ar ?? "") ? Number(f.ar) : void 0,
    mote: {
      dato: f.dato || void 0,
      klokkeslett: f.klokkeslett || void 0,
      sted: f.sted || void 0,
      moteleder: f.moteleder || void 0,
      medundertegner: f.medundertegner || void 0,
      innkalt_dato: f.innkalt_dato || void 0
    },
    sak: { arsresultat: n(f.arsresultat), utbytte: n(f.utbytte), enstemmig: f.enstemmig === "ja" },
    idag: idag2
  };
}
var lagreSkjema = (kilde, u, kanRedigere) => !kanRedigere ? "" : u.mangler.length ? `<p class="dempet fot">Utkastet kan lagres og sendes til signering n\xE5r ingenting mangler.</p>` : `<form data-skjema="lagre-dokument" data-kilde="${e(kilde)}" style="margin-top: 16px"><button class="knapp primar">Lagre og g\xE5 til signering</button></form>`;
var utkast = (tittel, u, lagre = "") => `<section><h2>${e(tittel)}</h2>
<p class="morkdempet" style="margin-bottom: 16px">${u.mangler.length ? `${e(flertall(u.mangler.length, "opplysning mangler", "opplysninger mangler"))} og er merket i teksten: ${e(u.mangler.join(", "))}.` : "Alle feltene er fylt ut."}</p>
<pre class="protokoll kort" tabindex="0" aria-label="${e(tittel)}">${e(u.tekst)}</pre>${lagre}</section>`;
function moter({ meg: meg2, o, felt = {}, res = null, idag: idag2 = "", tolker = {} }) {
  const v = (k, standard = "") => e(felt[k] ?? standard);
  const styreleder = (o.roller ?? []).find((r) => r.type === "styreleder")?.navn ?? "";
  const forrige = idag2 ? String(Number(idag2.slice(0, 4)) - 1) : "";
  return `${testbanner()}${toppMeny(meg2, mitt(o), "M\xF8ter og protokoller")}<main class="innhold">
<div class="tittelrad"><div><h1>Ordin\xE6r generalforsamling</h1><p class="dempet">${e(o.navn)}. Portalen skriver innkalling og protokoll fra selskapets opplysninger og aksjeeierboken.</p></div></div>
${motefaner(o, "")}
${tolkerflate(o, tolker)}${tolkMerke(tolker)}
<section><form class="skjema kort" data-skjema="generalforsamling"><fieldset><legend>M\xF8tet</legend>
<div class="feltrad"><label class="felt smalt"><span>Regnskaps\xE5r</span><input name="ar" inputmode="numeric" value="${v("ar", forrige)}"></label><label class="felt"><span>M\xF8tedato</span><input name="dato" type="date" value="${v("dato")}"></label><label class="felt smalt"><span>Klokkeslett</span><input name="klokkeslett" value="${v("klokkeslett")}" placeholder="10.00" autocomplete="off"></label></div>
<label class="felt"><span>M\xF8tested</span><input name="sted" value="${v("sted")}" autocomplete="off"></label>
<div class="feltrad"><label class="felt"><span>M\xF8teleder</span><input name="moteleder" value="${v("moteleder", styreleder)}" autocomplete="off"></label><label class="felt"><span>Undertegner sammen med m\xF8teleder</span><input name="medundertegner" value="${v("medundertegner")}" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>\xC5rsresultat i kroner</span><input name="arsresultat" inputmode="numeric" value="${v("arsresultat")}" autocomplete="off"></label><label class="felt"><span>Utbytte i kroner (0 hvis ikke utbytte)</span><input name="utbytte" inputmode="numeric" value="${v("utbytte")}" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>Dato innkallingen sendes</span><input name="innkalt_dato" type="date" value="${v("innkalt_dato")}"></label><label class="felt"><span>Var vedtakene enstemmige?</span><select name="enstemmig"><option value="nei">Ikke avklart</option><option value="ja"${felt.enstemmig === "ja" ? " selected" : ""}>Ja</option></select></label></div>
<p class="dempet">\xC5rsresultatet hentes ikke fra regnskapet enn\xE5, s\xE5 det m\xE5 fylles inn. Aksjeeierne hentes fra aksjeeierboken.</p>
<div><button class="knapp primar">Lag innkalling og protokoll</button></div></fieldset></form></section>
${!res ? "" : `${res.varsler.length ? `<section><h2>Dette b\xF8r du se p\xE5</h2><ul class="kontroller">${res.varsler.map((x) => `<li><span class="kontroll-merke nei" aria-hidden="true">!</span><div><div class="mangeltekst">${e(x)}</div></div></li>`).join("")}</ul></section>` : ""}
<p class="morkdempet">${res.siste_innkalling ? `Innkallingen b\xF8r v\xE6re sendt senest ${e(dato(res.siste_innkalling))}. ` : ""}Tekstene er utkast fra portalen. Frister og innhold er ikke kontrollert mot lovteksten eller av jurist, og ingenting er sendt eller signert.</p>
${utkast("Utkast til innkalling", res.innkalling)}
${utkast("Utkast til protokoll", res.protokoll, lagreSkjema("gf-protokoll", res.protokoll, o.kan_redigere))}`}
</main>`;
}
var MOTEFANER = [["", "Ordin\xE6r generalforsamling"], ["eogf", "Ekstraordin\xE6r generalforsamling"], ["styre", "Styrem\xF8te"]];
var motefaner = (o, valgt) => {
  const knapp = ([id, navn]) => `<a class="filterknapp" href="#/selskap/${e(o.id)}/moter${id ? "/" + id : ""}"${id === valgt ? ' aria-current="page"' : ""}>${e(navn)}</a>`;
  return `<nav class="motegrupper" aria-label="M\xF8tetype">
<div class="motegruppe"><div class="motegruppe-navn">Eierne \xB7 generalforsamlingen</div><div class="filter">${MOTEFANER.filter(([id]) => id !== "styre").map(knapp).join("")}</div><p class="dempet">Signerte protokoller blir synlige for alle aksjon\xE6rer.</p></div>
<div class="motegruppe"><div class="motegruppe-navn">Styret</div><div class="filter">${MOTEFANER.filter(([id]) => id === "styre").map(knapp).join("")}</div><p class="dempet">Ses bare av styret og daglig leder.</p></div></nav>`;
};
var styremedlemmer = (o) => [...new Set((o.roller ?? []).filter((r) => r.type === "styreleder" || r.type === "styremedlem").map((r) => r.navn))];
function moteGrunnlagFraSkjema(f, o, bok, idag2) {
  return {
    selskap: { navn: o.navn, orgnr: o.orgnr, antall_aksjer: o.antall_aksjer },
    roller: o.roller ?? [],
    eiere: (bok?.eiere ?? []).map((x) => ({ navn: x.navn, antall: Number(x.antall) })),
    mote: {
      nummer: /^\d+$/.test(f.nummer ?? "") ? Number(f.nummer) : void 0,
      dato: f.dato || void 0,
      klokkeslett: f.klokkeslett || void 0,
      sted: f.sted || void 0,
      moteleder: f.moteleder || void 0,
      medundertegner: f.medundertegner || void 0,
      innkalt_dato: f.innkalt_dato || void 0,
      til_stede: tolkNavn(f.til_stede),
      krevd_av: f.krevd_av || void 0,
      enstemmig: f.enstemmig === "ja"
    },
    saker: tolkSaker(f.saker),
    idag: idag2
  };
}
function tolkerflate(o, t = {}) {
  if (!o.kan_redigere) return "";
  return `<section aria-label="AI-tolker"><div class="kort slipp" data-slipp>
<div><h2>Har du et referat eller notater?</h2><p class="morkdempet">Slipp filen her, s\xE5 foresl\xE5r portalen m\xF8tetype, dato, deltakere, saker og vedtak. Du kontrollerer og retter f\xF8r protokollen lages.</p></div>
<div class="slipp-valg"><label class="knapp sekundar filknapp">Velg fil<input type="file" data-tolk accept=".pdf,.docx,.txt,.md,image/jpeg,image/png,image/webp,image/gif"></label>
<span class="dempet">PDF, Word, tekst eller bilde. H\xF8yst 8 MB.</span></div>
${t.status === "leser" ? `<p role="status"><strong>Leser dokumentet \u2026</strong> Det tar vanligvis under et halvt minutt.</p>` : ""}
${t.feil ? `<p class="${t.kode ? "varsel-info" : "varsel-feil"}" role="alert">${e(t.feil)}</p>${t.kode === "testversjon" ? '<p><button class="knapp sekundar" type="button" data-tolk-eksempel>Vis et eksempel p\xE5 forslaget</button></p>' : ""}` : ""}
<p class="dempet fot">Dokumentet sendes til Claude fra Anthropic for tolkning. Portalen lagrer det ikke. Slipp ikke dokumenter med f\xF8dselsnummer eller helseopplysninger.</p>
</div></section>`;
}
var tolkMerke = (t = {}) => !t.fra ? "" : `<div class="varsel-info" role="status"><p><strong>${t.eksempel ? "Eksempel p\xE5 forslag. Ikke lest fra et dokument." : `Forslag lest fra ${e(t.fra)}.`}</strong> Kontroller hvert felt. Tolkeren kan ta feil, og det den ikke fant, st\xE5r tomt.</p>${t.usikkert?.length ? `<p>Tolkeren er usikker p\xE5 dette:</p><ul>${t.usikkert.map((x) => `<li>${e(x)}</li>`).join("")}</ul>` : ""}</div>`;
var moteResultat = (o, res, kilde, kanLagre, ikkeLagreTekst) => !res ? "" : `${res.varsler.length ? `<section><h2>Dette b\xF8r du se p\xE5</h2><ul class="kontroller">${res.varsler.map((x) => `<li><span class="kontroll-merke nei" aria-hidden="true">!</span><div><div class="mangeltekst">${e(x)}</div></div></li>`).join("")}</ul></section>` : ""}
<p class="morkdempet">${res.siste_innkalling ? `Innkallingen b\xF8r v\xE6re sendt senest ${e(dato(res.siste_innkalling))}. ` : ""}${e(FORBEHOLD)}</p>
${utkast("Utkast til innkalling", res.innkalling)}
${utkast("Utkast til protokoll", res.protokoll, kanLagre ? lagreSkjema(kilde, res.protokoll, true) : `<p class="dempet fot">${e(ikkeLagreTekst)}</p>`)}`;
var sakfelt = (v, hjelp) => `<label class="felt"><span>Saker, \xE9n per linje. Skriv vedtaket etter kolon.</span><textarea name="saker" rows="5" placeholder="${e(hjelp)}">${v("saker")}</textarea></label>`;
var enstemmigFelt = (felt) => `<label class="felt"><span>Var vedtakene enstemmige?</span><select name="enstemmig"><option value="nei">Ikke avklart</option><option value="ja"${felt.enstemmig === "ja" ? " selected" : ""}>Ja</option></select></label>`;
var eventueltLinjer = (mote) => mote.innspill.map((i) => `Eventuelt \u2013 ${i.tekst.replace(/\s*:\s*/g, " \u2013 ")} (meldt av ${i.fra}):`);
var ARSMND = ["Januar", "Februar", "Mars", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Desember"];
var MOTESLAG = { styremote: "Styrem\xF8te", generalforsamling: "Generalforsamling" };
var kl = (k) => String(k).replace(":", ".");
function arskalender(plan, idag2) {
  const aar = Number(String(idag2).slice(0, 4));
  const moter2 = plan.moter.filter((m) => String(m.dato).startsWith(String(aar)));
  const forslag = apneForslag({ aar, antallEiere: plan.antall_eiere, moter: plan.moter, idag: idag2 });
  const iMnd = (liste, n) => liste.filter((x) => Number(String(x.dato).slice(5, 7)) === n).sort((a, b) => String(a.dato).localeCompare(String(b.dato)));
  const dag = (d) => `${Number(String(d).slice(8, 10))}.`;
  const grunn = plan.antall_eiere === 1 ? "Selskapet har \xE9n eier. Forslaget er ett styrem\xF8te og ordin\xE6r generalforsamling i \xE5ret." : plan.antall_eiere > 1 ? `Selskapet har ${plan.antall_eiere} eiere. Forslaget er fire styrem\xF8ter, ett per kvartal og ingen i juli og august, og ordin\xE6r generalforsamling i juni med styrem\xF8te i forkant.` : "Aksjeeierboken er ikke f\xF8rt. Forslaget forutsetter flere eiere: fire styrem\xF8ter og ordin\xE6r generalforsamling.";
  return `<section><h2>M\xF8tekalender ${aar}</h2>
<p class="dempet">${e(grunn)} Ordin\xE6r generalforsamling m\xE5 holdes innen 30. juni.</p>
<ol class="arskal" aria-label="M\xF8tekalender ${aar}">${ARSMND.map((navn, i) => {
    const n = i + 1, m = iMnd(moter2, n), f = iMnd(forslag, n), naa = Number(String(idag2).slice(5, 7)) === n;
    return `<li class="arsmnd${naa ? " naa" : ""}${n === 7 || n === 8 ? " ferie" : ""}"><div class="arsmnd-navn">${navn}${naa ? ' <span class="skjult">(denne m\xE5neden)</span>' : ""}</div>
${m.map((x) => `<div class="arsmote ${x.slag === "generalforsamling" ? "gf" : "styre"}${x.kommende ? "" : " holdt"}"><strong>${dag(x.dato)}</strong> ${e(MOTESLAG[x.slag])}<span class="dempet"> kl. ${e(kl(x.klokkeslett))}</span></div>`).join("")}
${f.map((x) => `<div class="arsmote forslag ${x.slag === "generalforsamling" ? "gf" : "styre"}"><strong>${dag(x.dato)}</strong> ${e(MOTESLAG[x.slag])}<span class="dempet"> forslag</span></div>`).join("")}
${n === 6 ? `<div class="arsfrist">Frist for generalforsamling 30.</div>` : ""}${n === 7 ? `<div class="dempet arsferie">Sommerferie</div>` : ""}</li>`;
  }).join("")}</ol>
<p class="arsforklaring"><span class="arsmote styre">Styrem\xF8te</span><span class="arsmote gf">Generalforsamling</span><span class="arsmote forslag styre">Forslag, ikke satt opp</span></p>
${forslag.length ? `<div class="kort rull"><table class="t" style="min-width: 720px">
<thead><tr><th scope="col" style="width: 24%">Forslag</th><th scope="col" style="width: 20%">M\xF8te</th><th scope="col" style="width: 40%">Hovedsak</th><th scope="col" style="width: 16%"><span class="skjult">Handling</span></th></tr></thead>
<tbody>${forslag.map((x) => `<tr><th scope="row">${e(dato(x.dato))}<div class="dempet">tirsdag kl. ${e(x.klokkeslett)}</div></th><td>${e(MOTESLAG[x.slag])}</td><td>${e(x.tema)}</td><td>${plan.kan_planlegge ? `<button type="button" class="knapp sekundar" data-sett-opp="${e(x.slag)}|${e(x.dato)}|${e(x.klokkeslett)}">Sett opp</button>` : ""}</td></tr>`).join("")}</tbody></table></div>
${plan.kan_planlegge ? `<p><button type="button" class="knapp primar" data-sett-opp-alle="${e(forslag.map((x) => `${x.slag}|${x.dato}|${x.klokkeslett}`).join(","))}">Sett opp alle ${forslag.length} forslagene</button> <span class="dempet">Dato og sted kan du endre ved \xE5 avlyse og sette opp p\xE5 nytt.</span></p>` : `<p class="dempet fot">Styreleder eller daglig leder setter opp m\xF8tene.</p>`}` : `<p class="dempet fot">Alle m\xF8tene i forslaget for ${aar} er satt opp eller passert.</p>`}
</section>`;
}
function tidligereStyremoter(o, arkiv2, sorter = "nyeste") {
  if (!arkiv2) return "";
  const dok2 = arkiv2.dokumenter.filter((d) => d.organ === "styre").sort((a, b) => (sorter === "eldste" ? 1 : -1) * String(a.dato).localeCompare(String(b.dato)));
  const ar = [...new Set(dok2.map((d) => String(d.dato).slice(0, 4)))];
  const base = `#/selskap/${e(o.id)}`;
  return `<section><h2>Tidligere styrem\xF8ter</h2>
${dok2.length ? `<nav class="filter" aria-label="Rekkef\xF8lge">${[["nyeste", "Nyeste f\xF8rst"], ["eldste", "Eldste f\xF8rst"]].map(([id, navn]) => `<button type="button" class="filterknapp" data-sorter-moter="${id}" aria-pressed="${id === sorter}">${navn}</button>`).join("")}<a class="filterlenke" href="${base}/arkiv/styre">\xC5pne i arkivet</a></nav>
${ar.map((aar) => `<h3>${e(aar)}</h3><div class="kort"><ul class="tidslinje">${dok2.filter((d) => String(d.dato).startsWith(aar)).map((d) => `<li>
<div class="tidslinje-dato">${e(dato(d.dato, false))}</div>
<div class="tidslinje-tekst"><a href="${base}/arkiv/dok/${e(d.id)}">${e(d.tittel)}</a><div class="dempet">${e(arkivStatus(d))}</div></div>
<div class="tidslinje-merke">${d.kilde === "opplastet" ? chip("Lastet opp", "noytral") : chip(...DOKSTATUS[d.status])}</div></li>`).join("")}</ul></div>`).join("")}` : `<div class="kort tomt"><p>Ingen styreprotokoller ligger i arkivet enn\xE5.</p><p class="dempet">Protokoller du lager under, havner her.</p></div>`}
<p class="dempet fot"><a href="${base}/arkiv/styre">Last opp eldre styreprotokoller i arkivet</a>. AI-tolkeren kan lese filen og foresl\xE5 m\xF8tedato og tittel, s\xE5 de havner riktig i rekkef\xF8lgen.</p></section>`;
}
function kommendeMoter(plan, feil) {
  if (!plan) return "";
  const kort2 = (m) => `<article class="kort motekort"><div class="motehode"><div><h3>${m.slag === "generalforsamling" ? "Generalforsamling " : ""}${e(dato(m.dato))} kl. ${e(kl(m.klokkeslett))}</h3><p class="dempet">${e(m.sted ?? "Sted er ikke satt")}</p></div>
<div class="moteknapper">${m.slag === "styremote" ? `<button type="button" class="knapp sekundar" data-bruk-mote="${e(m.id)}">Bruk i innkalling og protokoll</button>` : ""}${plan.kan_planlegge && m.kan_avlyses ? `<button type="button" class="lenkeknapp" data-avlys-mote="${e(m.id)}">Avlys</button>` : ""}</div></div>
${m.slag !== "styremote" ? "" : `<h4>Eventuelt</h4>
${m.innspill.length ? `<ul class="innspill">${m.innspill.map((i) => `<li><div>${e(i.tekst)}</div><div class="dempet">${e(i.fra)}, ${e(dato(String(i.opprettet).slice(0, 10)))}${i.mitt && m.apent ? ` <button type="button" class="lenkeknapp" data-trekk-innspill="${e(i.id)}">Trekk</button>` : ""}</div></li>`).join("")}</ul>` : `<p class="dempet">Ingen har meldt saker enn\xE5.</p>`}
${m.apent ? `<form class="invrad" data-skjema="innspill"><input type="hidden" name="mote" value="${e(m.id)}"><label><span class="skjult">Sak til Eventuelt</span><input name="tekst" required maxlength="1000" autocomplete="off" placeholder="Meld en sak til Eventuelt"></label><button class="knapp sekundar" type="submit">Meld inn</button></form>
<p class="dempet fot">Alle i styret og daglig leder kan melde saker helt fram til m\xF8tet starter.</p>` : `<p class="dempet fot">M\xF8tet har startet. Innspill kan ikke meldes inn lenger.</p>`}`}</article>`;
  const kommende = plan.moter.filter((m) => m.kommende), holdt = plan.moter.filter((m) => !m.kommende && m.slag === "styremote").slice(-2);
  return `<section><h2>Kommende m\xF8ter</h2>
${feil ? `<p class="alvor" role="alert">${e(feil)}</p>` : ""}
${kommende.length ? kommende.map(kort2).join("") : `<div class="kort tomt"><p>Ingen m\xF8ter er satt opp. Bruk forslagene i kalenderen over, eller sett opp et m\xF8te selv.</p></div>`}
${plan.kan_planlegge ? `<details class="kort"><summary>Sett opp et m\xF8te med egen dato</summary><form class="skjema" data-skjema="planlegg-mote" style="max-width: 560px"><label class="felt"><span>M\xF8te</span><select name="slag"><option value="styremote">Styrem\xF8te</option><option value="generalforsamling">Generalforsamling</option></select></label><div class="feltrad"><label class="felt"><span>M\xF8tedato</span><input name="dato" type="date" required></label><label class="felt smalt"><span>Klokkeslett</span><input name="klokkeslett" required placeholder="10.00" autocomplete="off"></label></div><label class="felt"><span>M\xF8tested</span><input name="sted" autocomplete="off"></label><button class="knapp sekundar" type="submit">Sett opp m\xF8tet</button></form></details>` : `<p class="dempet fot">Styreleder eller daglig leder setter opp m\xF8tene.</p>`}
${holdt.length ? `<h3>Nylig avholdt</h3>${holdt.map(kort2).join("")}` : ""}</section>`;
}
function styremoteSide({ meg: meg2, o, felt = {}, res = null, tolker = {}, plan = null, planFeil = null, arkiv: arkiv2 = null, sorter = "nyeste", idag: idag2 = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) }) {
  const v = (k, standard = "") => e(felt[k] ?? standard);
  const styreleder = (o.roller ?? []).find((r) => r.type === "styreleder")?.navn ?? "";
  return `${testbanner()}${toppMeny(meg2, mitt(o), "M\xF8ter og protokoller")}<main class="innhold">
<div class="tittelrad"><div><h1>Styrem\xF8te</h1><p class="dempet">${e(o.navn)}. Portalen skriver innkalling og protokoll fra styret i Br\xF8nn\xF8ysund og det du fyller inn.</p></div></div>
${motefaner(o, "styre")}
${plan ? arskalender(plan, idag2) : ""}${kommendeMoter(plan, planFeil)}
${plan ? tidligereStyremoter(o, arkiv2, sorter) : ""}${tolkerflate(o, tolker)}${tolkMerke(tolker)}
<section id="moteskjema"><h2>Innkalling og protokoll</h2><form class="skjema kort" data-skjema="styremote"><fieldset><legend>M\xF8tet</legend>
<div class="feltrad"><label class="felt smalt"><span>M\xF8te nr.</span><input name="nummer" inputmode="numeric" value="${v("nummer")}" autocomplete="off"></label><label class="felt"><span>M\xF8tedato</span><input name="dato" type="date" value="${v("dato")}"></label><label class="felt smalt"><span>Klokkeslett</span><input name="klokkeslett" value="${v("klokkeslett")}" placeholder="10.00" autocomplete="off"></label></div>
<label class="felt"><span>M\xF8tested</span><input name="sted" value="${v("sted")}" autocomplete="off"></label>
<div class="feltrad"><label class="felt"><span>M\xF8teleder</span><input name="moteleder" value="${v("moteleder", styreleder)}" autocomplete="off"></label><label class="felt"><span>Dato innkallingen sendes</span><input name="innkalt_dato" type="date" value="${v("innkalt_dato")}"></label></div>
<label class="felt"><span>Til stede, med komma mellom navnene</span><input name="til_stede" value="${v("til_stede", styremedlemmer(o).join(", "))}" autocomplete="off"></label>
${sakfelt(v, "Budsjett 2027: Budsjettet ble vedtatt slik det ble lagt fram.")}
${enstemmigFelt(felt)}
<p class="dempet">Styremedlemmene hentes fra Br\xF8nn\xF8ysund. De som st\xE5r som til stede, f\xF8res opp som signatarer i protokollen.</p>
<div><button class="knapp primar">Lag innkalling og protokoll</button></div></fieldset></form></section>
${moteResultat(o, res, "styre-protokoll", o.i_styret, "Bare styret kan lagre styreprotokoller.")}
</main>`;
}
function eogfSide({ meg: meg2, o, felt = {}, res = null, tolker = {} }) {
  const v = (k, standard = "") => e(felt[k] ?? standard);
  const styreleder = (o.roller ?? []).find((r) => r.type === "styreleder")?.navn ?? "";
  return `${testbanner()}${toppMeny(meg2, mitt(o), "M\xF8ter og protokoller")}<main class="innhold">
<div class="tittelrad"><div><h1>Ekstraordin\xE6r generalforsamling</h1><p class="dempet">${e(o.navn)}. Portalen skriver innkalling og protokoll fra selskapets opplysninger og aksjeeierboken.</p></div></div>
${motefaner(o, "eogf")}
${tolkerflate(o, tolker)}${tolkMerke(tolker)}
<section><form class="skjema kort" data-skjema="eogf"><fieldset><legend>M\xF8tet</legend>
<div class="feltrad"><label class="felt"><span>M\xF8tedato</span><input name="dato" type="date" value="${v("dato")}"></label><label class="felt smalt"><span>Klokkeslett</span><input name="klokkeslett" value="${v("klokkeslett")}" placeholder="10.00" autocomplete="off"></label><label class="felt"><span>Dato innkallingen sendes</span><input name="innkalt_dato" type="date" value="${v("innkalt_dato")}"></label></div>
<label class="felt"><span>M\xF8tested</span><input name="sted" value="${v("sted")}" autocomplete="off"></label>
<div class="feltrad"><label class="felt"><span>M\xF8teleder</span><input name="moteleder" value="${v("moteleder", styreleder)}" autocomplete="off"></label><label class="felt"><span>Undertegner sammen med m\xF8teleder</span><input name="medundertegner" value="${v("medundertegner")}" autocomplete="off"></label></div>
<label class="felt"><span>Krevd av (kan st\xE5 tomt)</span><input name="krevd_av" value="${v("krevd_av")}" autocomplete="off"></label>
${sakfelt(v, "Valg av nytt styremedlem: Kari Hansen ble valgt som styremedlem.")}
${enstemmigFelt(felt)}
<p class="dempet">Aksjeeierne hentes fra aksjeeierboken.</p>
<div><button class="knapp primar">Lag innkalling og protokoll</button></div></fieldset></form></section>
${moteResultat(o, res, "eogf-protokoll", o.kan_redigere, "Du har ikke myndighet til \xE5 lagre dokumenter for selskapet.")}
</main>`;
}
var foreslatt = (d, x) => Boolean(x?.navn) && String(d?.innhold ?? "").includes(`${x.navn}   Signatur:`);
var DOKSTATUS = { utkast: ["Utkast", "noytral"], til_signering: ["Til signering", "venter"], signert: ["Signert", "ok"], arkivert: ["Arkivert", "noytral"] };
var tid = (t) => t ? `${dato(String(t).slice(0, 10))} kl. ${new Date(t).toLocaleTimeString("nb-NO", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Oslo" }).replace(":", ".")}` : "";
var signertAv = (d) => `${d.signatarer.filter((x) => x.signert_tid).length} av ${d.signatarer.length}`;
var testmerke = '<p class="dempet">Testsignering. BankID er ikke koblet p\xE5, s\xE5 signaturen er en registrering i portalen og ikke en elektronisk signatur.</p>';
var SIGNGRUPPER = [
  ["Avtaler og andre dokumenter", (d) => d.organ === "avtale" || d.organ === "selskap" || !d.organ],
  ["Styret", (d) => d.organ === "styre"],
  ["Generalforsamlingen", (d) => d.organ === "generalforsamling" || d.organ === "ekstraordinaer_generalforsamling"]
];
var DOKSLAG = { avtale: "Avtale", arbeidsavtale: "Arbeidsavtale", dokument: "Annet dokument" };
function nyttDokument(o, liste, ny = {}) {
  if (!liste.kan_redigere) return "";
  const v = (k) => e(ny.felt?.[k] ?? "");
  return `<section><details class="kort"${ny.feil || ny.apen ? " open" : ""}><summary>Nytt dokument til signering</summary>
<form class="skjema" data-skjema="nytt-dokument"><p class="morkdempet">For avtaler, arbeidsavtaler og andre dokumenter som ikke h\xF8rer til styret eller generalforsamlingen. Dokumentet ses bare av deg og dem som skal signere.</p>
${ny.feil ? `<p class="varsel-feil" role="alert">${e(ny.feil)}</p>` : ""}
<div class="feltrad"><label class="felt"><span>Tittel</span><input name="tittel" value="${v("tittel")}" required maxlength="160" autocomplete="off" placeholder="Arbeidsavtale, Kari Hansen"></label>
<label class="felt smalt"><span>Slag</span><select name="slag">${Object.entries(DOKSLAG).map(([id, navn]) => `<option value="${id}"${ny.felt?.slag === id ? " selected" : ""}>${navn}</option>`).join("")}</select></label></div>
<label class="felt"><span>Teksten som skal signeres</span><textarea name="innhold" rows="12" required placeholder="Lim inn hele teksten her.">${v("innhold")}</textarea></label>
<p class="dempet">P\xE5 neste side velger du hvem som skal signere, ogs\xE5 personer uten rolle i selskapet. Teksten l\xE5ses n\xE5r dokumentet sendes.</p>
<div><button class="knapp primar">Lagre og velg hvem som skal signere</button></div></form></details></section>`;
}
function signatarbrikke(x, d, { o, base, kanPurre }) {
  if (x.signert_tid) return `<li class="signatar signert"><span class="signmerke" aria-hidden="true">\u2713</span><span><span class="signnavn">${e(x.navn)}</span><span class="signnar">Signert ${e(dato(String(x.signert_tid).slice(0, 10)))}</span></span></li>`;
  const purr = kanPurre && !x.meg ? purring(x, d, o, base) : null;
  return `<li class="signatar venter"><span class="signmerke" aria-hidden="true">\u2026</span><span><span class="signnavn">${e(x.navn)}</span><span class="signnar">${d.status === "til_signering" ? "Har ikke signert" : "Skal signere"}</span></span>${purr ? `<a class="purr" href="${e(purr.href)}" aria-label="Purr p\xE5 ${e(x.navn)}">Purr</a>` : ""}</li>`;
}
function purring(x, d, o, base) {
  const fornavn = String(x.navn).split(" ")[0];
  const tekst2 = `Hei ${fornavn}. \xAB${d.tittel}\xBB for ${o.navn} venter p\xE5 din signatur i Styrbord: ${base}#/signer/${d.id}`;
  if (x.epost) return { kanal: "epost", href: `mailto:${encodeURIComponent(x.epost)}?subject=${encodeURIComponent(`Venter p\xE5 din signatur: ${d.tittel}`)}&body=${encodeURIComponent(tekst2)}` };
  if (x.mobil) return { kanal: "sms", href: `sms:${encodeURIComponent(x.mobil)}?&body=${encodeURIComponent(tekst2)}` };
  return { kanal: "epost", href: `mailto:?subject=${encodeURIComponent(`Venter p\xE5 din signatur: ${d.tittel}`)}&body=${encodeURIComponent(tekst2)}` };
}
function signering({ meg: meg2, o, liste: alle, ny = {}, base = "" }) {
  const liste = { ...alle, dokumenter: alle.dokumenter.filter((d) => d.status !== "arkivert") };
  const mine = liste.dokumenter.filter((d) => d.min_tur);
  const tabell = (rader) => `<ul class="signliste">${rader.map((d) => {
    const venter = d.status === "til_signering";
    return `<li class="signrad"><div class="signtopp"><div><a class="signtittel" href="#/selskap/${e(o.id)}/signering/${e(d.id)}">${e(d.tittel)}</a>${DOKSLAG[d.type] && d.type !== "dokument" ? `<div class="dempet">${DOKSLAG[d.type]}</div>` : ""}</div><div class="signstatus">${chip(...DOKSTATUS[d.status])}<div class="dempet">Opprettet ${e(dato(String(d.opprettet).slice(0, 10)))}</div></div></div>
${d.signatarer.length || d.inviterte?.length ? `<ul class="signatarer" aria-label="${e(signertAv(d))} har signert">${d.signatarer.map((x) => signatarbrikke(x, d, { o, base, kanPurre: liste.kan_purre && venter })).join("")}${(d.inviterte ?? []).map((n) => `<li class="signatar venter"><span class="signmerke" aria-hidden="true">\u2026</span><span><span class="signnavn">${e(n)}</span><span class="signnar">Har ikke logget inn enn\xE5</span></span></li>`).join("")}</ul>` : ""}</li>`;
  }).join("")}</ul>`;
  return `${testbanner()}${toppMeny(meg2, mitt(o), "Signering")}<main class="innhold">
<div class="tittelrad"><div><h1>Signering</h1><p class="dempet">${e(o.navn)}. Alt som skal signeres, samlet: avtaler, styrets protokoller og generalforsamlingens.</p></div></div>
${mine.length ? `<section><div class="kort tomt"><p><strong>${e(flertall(mine.length, "dokument venter", "dokumenter venter"))} p\xE5 din signatur.</strong></p>${mine.map((d) => `<p><a href="#/selskap/${e(o.id)}/signering/${e(d.id)}">${e(d.tittel)}</a></p>`).join("")}</div></section>` : ""}
${nyttDokument(o, liste, ny)}
${liste.dokumenter.length ? SIGNGRUPPER.map(([navn, f]) => {
    const rader = liste.dokumenter.filter(f);
    return rader.length ? `<section><h2>${navn}</h2>${tabell(rader)}</section>` : "";
  }).join("") : `<section><div class="kort tomt"><p>Ingen dokumenter enn\xE5.</p><p class="dempet">Protokoller lages under <a href="#/selskap/${e(o.id)}/moter">M\xF8ter og protokoller</a>. Avtaler og andre dokumenter legger du inn over.</p></div></section>`}
</main>`;
}
function signeringslenker(lenker, base) {
  if (!lenker?.length) return "";
  return `<section><div class="kort invny" role="status"><h3>Send lenken til ${lenker.length === 1 ? "den som skal signere" : "dem som skal signere"}</h3>
<p>Styrbord sender ikke e-post eller SMS selv enn\xE5. Send hver lenke fra din egen e-post eller telefon. De vises bare n\xE5.</p>
${lenker.map((x) => {
    const lenke = `${base}#/invitasjon/${x.kode}`, t = invitasjonstekst(x, lenke);
    return `<div class="lenkerad"><p><strong>${e(x.navn)}</strong></p><p class="invknapper">${t.epost ? `<a class="knapp sekundar" href="${e(t.epost)}">\xC5pne e-post til ${e(x.epost)}</a>` : ""}${t.sms ? `<a class="knapp sekundar" href="${e(t.sms)}">\xC5pne SMS til ${e(x.mobil)}</a>` : ""}</p>
<label class="felt"><span>Personlig lenke, gjelder til ${e(dato(x.utloper))}</span><input readonly value="${e(lenke)}" onfocus="this.select()"></label></div>`;
  }).join("")}</div></section>`;
}
var signaturliste = (d, inviterte = []) => d.signatarer.length || inviterte.length ? `<section><h2>Signaturer</h2><div class="kort rull"><table class="t" style="min-width: 520px">
<thead><tr><th scope="col" style="width: 50%">Navn</th><th scope="col" style="width: 50%">Status</th></tr></thead>
<tbody>${d.signatarer.map((x) => `<tr><th scope="row">${e(x.navn)}</th><td>${x.signert_tid ? `Signert ${e(tid(x.signert_tid))}` : "Venter"}</td></tr>`).join("")}${inviterte.map((n) => `<tr><th scope="row">${e(n)}</th><td>Invitert, har ikke logget inn enn\xE5</td></tr>`).join("")}</tbody></table></div></section>` : "";
var signerskjema = (meg2, d) => d.status === "til_signering" && d.min_tur && d.uendret ? `<section><form class="skjema kort" data-skjema="signer" data-dokument="${e(d.id)}" data-sha="${e(d.sha256)}" style="max-width: 640px"><fieldset><legend>Din signatur</legend>
<label class="avkryss"><input type="checkbox" name="lest" value="ja" required><span>Jeg har lest dokumentet og signerer det som ${e(meg2.navn)}.</span></label>
${testmerke}<div><button class="knapp primar">Signer</button></div></fieldset></form></section>` : "";
function signerEnkel({ meg: meg2, d, feil = null }) {
  return `${testbanner()}${enkelTopp(meg2)}<main class="innhold smal">
<p><a href="#/selskaper">Til forsiden</a></p>
<div class="tittelrad"><div><h1>${e(d.tittel)}</h1><p class="dempet">${e(d.selskap)} \xB7 ${chip(...DOKSTATUS[d.status])}${d.signert_tid ? ` \xB7 Ferdig signert ${e(tid(d.signert_tid))}` : ""}</p></div></div>
${feil ? `<p class="alvor" role="alert">${e(feil)}</p>` : ""}
${d.uendret ? "" : `<p class="alvor" role="alert">Teksten er endret etter at dokumentet ble sendt til signering. Det kan ikke signeres.</p>`}
${d.status === "til_signering" && !d.min_tur ? `<p class="varsel-info" role="status">Du har signert. Dokumentet er ferdig n\xE5r alle har signert.</p>` : ""}
<section><pre class="protokoll kort" tabindex="0" aria-label="Dokumentets tekst">${e(d.innhold)}</pre>
<p class="dempet fot" style="overflow-wrap: anywhere">Fingeravtrykk av teksten (SHA-256): ${e(d.sha256)}</p></section>
${signerskjema(meg2, d)}${signaturliste(d, d.inviterte)}</main>`;
}
function signerDokument({ meg: meg2, o, d, liste, feil = null, lenker = null, base = "" }) {
  const ingenSignert = d.signatarer.every((x) => !x.signert_tid);
  const inviterte = liste.dokumenter.find((x) => x.id === d.id)?.inviterte ?? [];
  return `${testbanner()}${toppMeny(meg2, mitt(o), "Signering")}<main class="innhold">
<p><a href="#/selskap/${e(o.id)}/signering">Alle dokumenter</a></p>
<div class="tittelrad"><div><h1>${e(d.tittel)}</h1><p class="dempet">${e(o.navn)} \xB7 ${chip(...DOKSTATUS[d.status])}${d.signert_tid ? ` \xB7 Ferdig signert ${e(tid(d.signert_tid))}` : ""}</p></div></div>
${feil ? `<p class="alvor" role="alert">${e(feil)}</p>` : ""}
${signeringslenker(lenker, base)}${d.uendret ? "" : `<p class="alvor" role="alert">Teksten er endret etter at dokumentet ble sendt til signering. Det kan ikke signeres.</p>`}
${d.fil ? `<section><div class="kort filkort"><p><strong>${e(d.fil.filnavn)}</strong> \xB7 ${e(kb(d.fil.storrelse))}</p>
<p class="morkdempet">Lastet opp ${e(tid(d.fil.lastet_opp))}${d.fil.lastet_opp_av ? ` av ${e(d.fil.lastet_opp_av)}` : ""}. Dokumentet er signert utenfor portalen, og portalen har ikke kontrollert signaturene.</p>
<div><button type="button" class="knapp primar" data-apne-fil="${e(d.id)}">\xC5pne filen</button></div></div>
<p class="dempet fot" style="overflow-wrap: anywhere">Fingeravtrykk av filen (SHA-256): ${e(d.sha256)}</p>
${d.kan_fjerne ? `<p><button type="button" class="lenkeknapp" data-fjern-opplastet="${e(d.id)}">Fjern dokumentet fra arkivet</button></p>` : ""}</section>` : `<section><pre class="protokoll kort" tabindex="0" aria-label="Dokumentets tekst">${e(d.innhold)}</pre>
<p class="dempet fot" style="overflow-wrap: anywhere">Fingeravtrykk av teksten (SHA-256): ${e(d.sha256)}</p></section>`}
${signaturliste(d, inviterte)}
${signerskjema(meg2, d)}
${d.status === "utkast" && d.kan_redigere ? `<section><form class="skjema kort" data-skjema="send-signering" data-dokument="${e(d.id)}" style="max-width: 640px"><fieldset><legend>Hvem skal signere?</legend>
${liste.kan_signere.map((x) => `<label class="avkryss"><input type="checkbox" name="person" value="${e(x.person_id)}"${foreslatt(d, x) ? " checked" : ""}><span>${e(x.navn)}, ${e((ROLLE[x.rolle] ?? x.rolle).toLowerCase())}</span></label>`).join("")}
<p class="dempet">${liste.kan_signere.some((x) => foreslatt(d, x)) ? "Portalen har krysset av dem som st\xE5r med signaturlinje i dokumentet. Rett hvis det ikke stemmer. " : ""}N\xE5r dokumentet er sendt, kan teksten ikke endres.</p>
<h3>Andre som skal signere</h3><p class="dempet">For ansatte, motparter og andre uten rolle i selskapet. De f\xE5r en personlig lenke, logger inn med BankID og ser bare dette dokumentet. Navnet m\xE5 v\xE6re som i BankID.</p>
${[1, 2, 3].map((n) => `<div class="feltrad"><label class="felt"><span>Fullt navn${n > 1 ? ` (${n})` : ""}</span><input name="andre_navn" autocomplete="off"></label><label class="felt"><span>E-post eller mobilnummer</span><input name="andre_kontakt" autocomplete="off"></label></div>`).join("")}
<div><button class="knapp primar">Send til signering</button></div></fieldset></form>
<p><button type="button" class="lenkeknapp" data-slett-utkast="${e(d.id)}">Slett utkastet</button></p></section>` : ""}
${d.status === "til_signering" && d.kan_redigere && ingenSignert ? `<p><button type="button" class="lenkeknapp" data-trekk-signering="${e(d.id)}">Trekk dokumentet tilbake til utkast</button></p>` : ""}
</main>`;
}
var ORGAN = { styre: "Styret", generalforsamling: "Generalforsamling", ekstraordinaer_generalforsamling: "Ekstraordin\xE6r generalforsamling", selskap: "Selskapet", avtale: "Avtale", innsending: "Innsending" };
var ARKIVFANER = {
  alle: ["Alle", () => true],
  gf: ["Generalforsamling", (d) => d.organ === "generalforsamling" || d.organ === "ekstraordinaer_generalforsamling"],
  styre: ["Styret", (d) => d.organ === "styre"],
  selskap: ["Selskapsdokumenter", (d) => d.organ === "selskap"],
  avtaler: ["Avtaler", (d) => d.organ === "avtale"]
};
function arkivInnsyn(a) {
  if (a.i_styret) return "Du ser arkivet som medlem av styret eller daglig leder: alt fra styret og generalforsamlingen, ogs\xE5 utkast. Avtaler ser du bare n\xE5r du er part.";
  if (a.fullmakt) return "Du ser arkivet som regnskapsbyr\xE5 med fullmakt: generalforsamlingens og selskapets dokumenter. Styrets protokoller er bare for styret.";
  if (a.bare_aksjonaer) return "Du ser arkivet som aksjon\xE6r: signerte protokoller fra generalforsamlingen og selskapets dokumenter. Styrets protokoller er bare for styret.";
  return "Du ser signerte protokoller fra generalforsamlingen og selskapets dokumenter. Styrets protokoller er bare for styret.";
}
var ramse2 = (l) => l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} og ${l.at(-1)}`;
var arkivStatus = (d) => d.kilde === "opplastet" ? "Lastet opp. Signert utenfor portalen." : d.status === "signert" && d.signatarer.length ? `Signert av ${ramse2(d.signatarer.map((x) => x.navn))}` : d.status === "signert" || d.status === "arkivert" ? "Gjeldende" : d.status === "til_signering" ? `Til signering, ${signertAv(d)} har signert` : "Utkast";
var kb = (n) => n >= 1048576 ? `${(n / 1048576).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(n / 1024))} kB`;
function arkivforslagFraTolk(forslag) {
  const organ = { styre: "styre", "": "generalforsamling", eogf: "ekstraordinaer_generalforsamling" }[forslag?.fane];
  if (!organ) return null;
  const f = forslag.felt ?? {}, d = /^\d{4}-\d{2}-\d{2}$/.test(f.dato ?? "") ? f.dato : "", aar = d.slice(0, 4);
  const nr = String(f.nummer ?? "").replace(/[^0-9]/g, "").slice(0, 3);
  const tittel = organ === "styre" ? `Protokoll fra styrem\xF8te${nr ? ` ${nr}${aar ? `/${aar}` : ""}` : d ? ` ${dato(d)}` : ""}` : organ === "generalforsamling" ? `Protokoll fra ordin\xE6r generalforsamling${aar ? ` ${aar}` : ""}` : `Protokoll fra ekstraordin\xE6r generalforsamling${d ? ` ${dato(d)}` : ""}`;
  return { organ, motedato: d, tittel };
}
function opplasting(o, a, opp2 = {}) {
  if (!a.kan_redigere) return "";
  const organer = Object.entries(ORGAN).filter(([id]) => (id !== "styre" || a.i_styret) && id !== "innsending");
  const v = (k) => e(opp2.felt?.[k] ?? "");
  return `<section><details class="kort opplasting"${opp2.feil || opp2.apen ? " open" : ""}><summary>Legg inn et eldre dokument</summary>
<form class="skjema" data-skjema="last-opp"><p class="morkdempet">For protokoller og avtaler som er signert p\xE5 papir eller i et annet system. Portalen kan ikke kontrollere signaturene, og dokumentet merkes som lastet opp.</p>
${opp2.feil ? `<p class="varsel-feil" role="alert">${e(opp2.feil)}</p>` : ""}
<label class="felt"><span>Fil (PDF, JPEG eller PNG, h\xF8yst 5 MB)</span><input type="file" name="fil" accept=".pdf,image/jpeg,image/png" required></label>
<div class="tolkrad"><button type="button" class="knapp sekundar" data-tolk-opplasting>Foresl\xE5 organ, dato og tittel med AI</button><span class="dempet" data-tolk-status role="status">Dokumentet sendes da til Claude fra Anthropic. Portalen lagrer ikke det som sendes.</span></div>
<div class="feltrad"><label class="felt"><span>H\xF8rer til</span><select name="organ" required><option value="">Velg</option>${organer.map(([id, navn]) => `<option value="${e(id)}"${opp2.felt?.organ === id ? " selected" : ""}>${e(navn)}</option>`).join("")}</select></label>
<label class="felt"><span>M\xF8tedato eller dokumentets dato</span><input type="date" name="motedato" value="${v("motedato")}" required></label></div>
<label class="felt"><span>Tittel</span><input name="tittel" value="${v("tittel")}" placeholder="Protokoll fra ordin\xE6r generalforsamling 2024" autocomplete="off" required></label>
<p class="dempet">Organet avgj\xF8r hvem som f\xE5r se dokumentet. Protokoller fra generalforsamlingen blir synlige for aksjon\xE6rene med en gang. ${a.i_styret ? "Styredokumenter ses bare av styret og daglig leder. " : ""}En avtale ses forel\xF8pig bare av den som laster den opp.</p>
<div><button class="knapp primar"${opp2.status === "laster" ? " disabled" : ""}>${opp2.status === "laster" ? "Laster opp \u2026" : "Last opp til arkivet"}</button></div></form></details></section>`;
}
function arkiv({ meg: meg2, o, a, fane = "alle", opp: opp2 = {} }) {
  const valgt = ARKIVFANER[fane] ? fane : "alle";
  const synlige = Object.entries(ARKIVFANER).filter(([id, [, f]]) => id === "alle" || a.dokumenter.some(f) || id === "styre" && a.i_styret || id === "gf");
  const rader = a.dokumenter.filter(ARKIVFANER[valgt][1]);
  const ar = [...new Set(rader.map((d) => String(d.dato).slice(0, 4)))];
  const base = `#/selskap/${e(o.id)}/arkiv`;
  return `${testbanner()}${toppMeny(meg2, mitt(o), "Arkiv")}<main class="innhold">
<div class="tittelrad"><div><h1>Arkiv</h1><p class="dempet">${e(o.navn)}. Protokoller og dokumenter, sortert etter organ og \xE5r.</p></div></div>
<p class="morkdempet">${e(arkivInnsyn(a))}</p>
<nav class="filter" aria-label="Organ">${synlige.map(([id, [navn, f]]) => `<a class="filterknapp" href="${base}${id === "alle" ? "" : "/" + id}"${id === valgt ? ' aria-current="page"' : ""}>${e(navn)} (${a.dokumenter.filter(f).length})</a>`).join("")}</nav>
${opplasting(o, a, opp2)}
${rader.length ? ar.map((aar) => `<section><h2>${e(aar)}</h2><div class="kort"><ul class="tidslinje">${rader.filter((d) => String(d.dato).startsWith(aar)).map((d) => `<li>
<div class="tidslinje-dato">${e(dato(d.dato, false))}</div>
<div class="tidslinje-tekst"><a href="${base}/dok/${e(d.id)}">${e(d.tittel)}</a><div class="dempet">${e(arkivStatus(d))}</div></div>
<div class="tidslinje-merke">${chip(ORGAN[d.organ] ?? d.organ, d.organ === "styre" ? "ok" : "noytral")}</div></li>`).join("")}</ul></div></section>`).join("") : `<div class="kort tomt"><p>${a.dokumenter.length ? "Ingen dokumenter under dette organet." : "Det ligger ingen dokumenter i arkivet som du har innsyn i."}</p>${a.kan_redigere ? `<p><a href="#/selskap/${e(o.id)}/moter">Lag protokoll for ordin\xE6r generalforsamling</a></p>` : ""}</div>`}
</main>`;
}
function arkivDokument({ meg: meg2, o, a, d }) {
  return `${testbanner()}${toppMeny(meg2, mitt(o), "Arkiv")}<main class="innhold">
<p><a href="#/selskap/${e(o.id)}/arkiv">Hele arkivet</a></p>
<div class="tittelrad"><div><h1>${e(d.tittel)}</h1><p class="dempet">${e(o.navn)} \xB7 ${chip(ORGAN[d.organ] ?? d.organ, d.organ === "styre" ? "ok" : "noytral")} ${d.kilde === "opplastet" ? chip("Lastet opp", "noytral") : chip(...DOKSTATUS[d.status])}${d.motedato ? ` \xB7 ${e(dato(d.motedato))}` : ""}</p></div></div>
${d.uendret ? "" : `<p class="alvor" role="alert">Teksten stemmer ikke med fingeravtrykket fra signeringen.</p>`}
${d.fil ? `<section><div class="kort filkort"><p><strong>${e(d.fil.filnavn)}</strong> \xB7 ${e(kb(d.fil.storrelse))}</p>
<p class="morkdempet">Lastet opp ${e(tid(d.fil.lastet_opp))}${d.fil.lastet_opp_av ? ` av ${e(d.fil.lastet_opp_av)}` : ""}. Dokumentet er signert utenfor portalen, og portalen har ikke kontrollert signaturene.</p>
<div><button type="button" class="knapp primar" data-apne-fil="${e(d.id)}">\xC5pne filen</button></div></div>
<p class="dempet fot" style="overflow-wrap: anywhere">Fingeravtrykk av filen (SHA-256): ${e(d.sha256)}</p>
${d.kan_fjerne ? `<p><button type="button" class="lenkeknapp" data-fjern-opplastet="${e(d.id)}">Fjern dokumentet fra arkivet</button></p>` : ""}</section>` : `<section><pre class="protokoll kort" tabindex="0" aria-label="Dokumentets tekst">${e(d.innhold)}</pre>
<p class="dempet fot" style="overflow-wrap: anywhere">Fingeravtrykk av teksten (SHA-256): ${e(d.sha256)}</p></section>`}
${d.signatarer.length ? `<section><h2>Signaturer</h2><div class="kort rull"><table class="t" style="min-width: 520px">
<thead><tr><th scope="col" style="width: 50%">Navn</th><th scope="col" style="width: 50%">Status</th></tr></thead>
<tbody>${d.signatarer.map((x) => `<tr><th scope="row">${e(x.navn)}</th><td>${x.signert_tid ? `Signert ${e(tid(x.signert_tid))}` : "Venter"}</td></tr>`).join("")}</tbody></table></div>${testmerke}</section>` : ""}
${d.status !== "signert" && d.kilde !== "opplastet" && !a.bare_aksjonaer ? `<p><a href="#/selskap/${e(o.id)}/signering/${e(d.id)}">\xC5pne i Signering</a></p>` : ""}
</main>`;
}
var KB = 216;
var KH = 72;
var KGX = 28;
var KGY = 76;
function kartOppsett({ meg: meg2, selskaper, kart }) {
  const noder = /* @__PURE__ */ new Map([["meg", { id: "meg", navn: meg2.navn, type: "meg" }]]);
  for (const s of selskaper) noder.set(s.id, { id: s.id, navn: s.navn, type: "selskap", s });
  const kanter = [];
  for (const k of kart.eierskap) {
    if (!noder.has(k.selskap_id)) continue;
    let fra = k.meg ? "meg" : k.eier_selskap_id;
    if (!fra) {
      fra = `u:${k.eier_orgnr}`;
      if (!noder.has(fra)) noder.set(fra, { id: fra, navn: k.eier_navn, type: "utenfor", orgnr: k.eier_orgnr });
    }
    if (noder.has(fra) && fra !== k.selskap_id) kanter.push({ fra, til: k.selskap_id, andel: Number(k.andel) });
  }
  for (const n of noder.values()) if (n.type === "selskap" && !kanter.some((k) => k.til === n.id)) kanter.push({ fra: "meg", til: n.id, rolle: true });
  const niva = new Map([...noder.keys()].map((id) => [id, id === "meg" ? 0 : 1]));
  for (let runde = 0; runde < noder.size; runde++) {
    let endret = false;
    for (const k of kanter) if (niva.get(k.til) < niva.get(k.fra) + 1 && niva.get(k.fra) + 1 <= noder.size) {
      niva.set(k.til, niva.get(k.fra) + 1);
      endret = true;
    }
    if (!endret) break;
  }
  const rader = [];
  for (const [id, n] of niva) (rader[n] ??= []).push(noder.get(id));
  const tette = rader.filter(Boolean);
  for (const r of tette) r.sort((a, b) => a.navn.localeCompare(b.navn, "nb"));
  const bredde = Math.max(...tette.map((r) => r.length * KB + (r.length - 1) * KGX)) + 2;
  tette.forEach((r, y) => {
    const start2 = (bredde - (r.length * KB + (r.length - 1) * KGX)) / 2;
    r.forEach((n, x) => {
      n.x = start2 + x * (KB + KGX);
      n.y = 1 + y * (KH + KGY);
    });
  });
  return { noder: [...noder.values()], kanter, bredde, hoyde: tette.length * KH + (tette.length - 1) * KGY + 2 };
}
var kort = (t, n) => t.length > n ? t.slice(0, n - 1).trimEnd() + "\u2026" : t;
var pst = (v) => `${String(v).replace(/\.0$/, "").replace(".", ",")} %`;
function konsernkart({ meg: meg2, selskaper, kart, valgt = null }) {
  const o = kartOppsett({ meg: meg2, selskaper, kart });
  const node = (id) => o.noder.find((n) => n.id === id);
  const linjer = o.kanter.map((k) => {
    const [a, b] = [node(k.fra), node(k.til)];
    const [x1, y1, x2, y2] = [a.x + KB / 2, a.y + KH, b.x + KB / 2, b.y];
    const my = (y1 + y2) / 2;
    return `<path d="M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}" fill="none" stroke="${k.rolle ? "#8A8D93" : "#1A3A6B"}" stroke-width="1.5"${k.rolle ? ' stroke-dasharray="5 5"' : ""}></path>${k.rolle ? "" : `<g><rect x="${(x1 + x2) / 2 - 30}" y="${my - 12}" width="60" height="24" rx="4" fill="#F4F4F1"></rect><text x="${(x1 + x2) / 2}" y="${my + 5}" text-anchor="middle" class="kart-andel">${e(pst(k.andel))}</text></g>`}`;
  }).join("");
  const bokser = o.noder.map((n) => {
    const under = n.type === "meg" ? "Deg" : n.type === "utenfor" ? "Ikke i portalen" : minRolle(n.s) || "Innsyn";
    const stat = n.type === "selskap" ? statusForSelskap(n.s) : null;
    const prikk = stat && stat[1] !== "ok" && stat[1] !== "noytral" ? `<circle cx="${KB - 16}" cy="16" r="5" fill="${stat[1] === "feil" ? "#B3261E" : "#B98900"}"><title>${e(stat[0])}</title></circle>` : "";
    const inni = `<rect width="${KB}" height="${KH}" rx="6" class="kart-boks kart-${n.type}${valgt && valgt.id === n.id ? " valgt" : ""}"></rect>
<text x="16" y="30" class="kart-navn${n.type === "meg" ? " lys" : ""}">${e(kort(n.navn, 24))}</text><text x="16" y="52" class="kart-under${n.type === "meg" ? " lys" : ""}">${e(kort(under, 30))}</text>${prikk}`;
    return n.type === "selskap" ? `<a href="#/kart/${e(n.id)}" aria-label="${e(n.navn)}, ${e(under)}. Vis selskapskortet."${valgt && valgt.id === n.id ? ' aria-current="true"' : ""}><g transform="translate(${n.x} ${n.y})">${inni}</g></a>` : `<g transform="translate(${n.x} ${n.y})">${inni}</g>`;
  }).join("");
  return `${testbanner()}${enkelTopp(meg2)}<main class="innhold">
<p><a href="#/selskaper">Mine selskaper</a></p>
<div class="tittelrad"><div><h1>Konsernkart</h1><p class="dempet">Selskapene du er involvert i, ordnet etter hvem som eier hva. Trykk p\xE5 et selskap for \xE5 se selskapskortet.</p></div></div>
${selskaper.length ? `<section><div class="kort rull kartflate"><svg viewBox="0 0 ${o.bredde} ${o.hoyde}" width="${o.bredde}" height="${o.hoyde}" role="group" aria-label="Konsernkart">${linjer}${bokser}</svg></div>
<p class="dempet fot">Hel linje viser eierskap fra aksjeeierboken i portalen, med eierandel. Stiplet linje viser at du har en rolle uten at eierskapet st\xE5r i kartet. Andre personers eierandeler vises ikke i kartet.</p></section>` : `<div class="kort tomt"><p>Du har ingen selskaper i portalen enn\xE5.</p></div>`}
${valgt ? selskapskort({ o: valgt, s: selskaper.find((x) => x.id === valgt.id), kart, selskaper }) : ""}
</main>`;
}
var ALTINN = {
  godkjent: ["Godkjent", "ok", (a) => a.avgjort ? `Selskapet godkjente Styrbord ${dato(a.avgjort.slice(0, 10))}.` : ""],
  venter: ["Venter p\xE5 godkjenning", "venter", () => "Daglig leder eller styreleder m\xE5 godkjenne Styrbord i Altinn."],
  avvist: ["Avvist i Altinn", "feil", () => "Oppgaver kan ikke sendes f\xF8r selskapet godkjenner."],
  trukket: ["Trukket i Altinn", "feil", () => "Oppgaver kan ikke sendes f\xF8r selskapet godkjenner p\xE5 nytt."],
  ikke_koblet: ["Ikke godkjent enn\xE5", "venter", () => "Oppgaver kan ikke sendes f\xF8r selskapet har godkjent Styrbord i Altinn."]
};
function altinnStatus(a) {
  if (!a) return "";
  const [tekst2, type, mer] = ALTINN[a.status] ?? ALTINN.ikke_koblet;
  return `${chip(tekst2, type)} <span class="dempet">${e(mer(a))}</span>`;
}
function selskapskort({ o, s, kart, selskaper }) {
  const [tekst2, type] = statusForSelskap(s);
  const eiere = kart.eierskap.filter((k) => k.selskap_id === o.id).map((k) => `${k.meg ? "Deg" : k.eier_navn} ${pst(k.andel)}`);
  const andre = kart.andre?.[o.id];
  if (andre) eiere.push(`andre personer ${pst(andre)}`);
  const eier = kart.eierskap.filter((k) => k.eier_selskap_id === o.id).map((k) => `${selskaper.find((x) => x.id === k.selskap_id)?.navn ?? ""} ${pst(k.andel)}`);
  const styre = (o.roller ?? []).map((r) => `${r.navn}, ${(ROLLE[r.type] ?? r.type).toLowerCase()}`);
  const rad = (dt, dd) => dd ? `<div><dt>${e(dt)}</dt><dd>${dd}</dd></div>` : "";
  return `<section id="selskapskort" aria-label="Selskapskort"><div class="kort selskapskort">
<div class="selskapskort-topp"><div><h2>${e(o.navn)}</h2><p class="dempet">Org.nr. ${e(orgnr3(o.orgnr))} \xB7 ${e(minRolle(s) || "Innsyn")}</p></div><div>${chip(tekst2, type)}</div></div>
<dl class="kortfakta">
${rad("Eies av", eiere.length ? e(ramse2(eiere)) : s.bare_aksjonaer ? "" : "Ingen aksjer er f\xF8rt i aksjeeierboken")}
${rad("Eier aksjer i", eier.length ? e(ramse2(eier)) : "")}
${rad("Aksjekapital", o.aksjekapital != null ? `${e(tall(o.aksjekapital))} kroner fordelt p\xE5 ${e(tall(o.antall_aksjer))} aksjer` : "")}
${rad("Stiftet", o.stiftelsesdato ? e(dato(o.stiftelsesdato)) : "")}
${rad("Styre og ledelse", styre.length ? e(ramse2(styre)) : "")}
${rad("Neste frist", s.neste_frist ? e(dato(s.neste_frist)) : "")}
${rad("Altinn", altinnStatus(o.altinn))}
</dl>
<div class="selskapskort-knapper">${s.bare_aksjonaer ? "" : `<a class="knapp primar" href="#/selskap/${e(o.id)}">\xC5pne selskapet</a>`}<a class="knapp ${s.bare_aksjonaer ? "primar" : "sekundar"}" href="#/selskap/${e(o.id)}/arkiv">Arkiv</a>${s.bare_aksjonaer ? "" : `<a class="knapp sekundar" href="#/selskap/${e(o.id)}/aksjeeierbok">Aksjeeierbok</a>`}</div>
</div></section>`;
}
var KLIENTSTATUS = {
  kontroll: ["Klar til kontroll", "venter"],
  mangler: ["Mangler opplysninger", "feil"],
  ingen: ["Ikke laget", "feil"],
  kunde: ["Venter p\xE5 kunden", "noytral"],
  bekreftet: ["Bekreftet", "ok"],
  levert: ["Levert", "ok"]
};
var KLIENTFILTER = {
  alle: ["Alle", () => true],
  deg: ["Trenger deg", (k) => ["kontroll", "mangler", "ingen"].includes(k.status)],
  kunde: ["Venter p\xE5 kunden", (k) => k.status === "kunde"],
  ferdig: ["Bekreftet eller levert", (k) => ["bekreftet", "levert"].includes(k.status)]
};
var filtrerKlienter = (klienter, filter) => klienter.filter((KLIENTFILTER[filter] ?? KLIENTFILTER.alle)[1]);
function byraKlienter({ meg: meg2, klienter, filter = "alle", valgt = [], resultat = null }) {
  const byra2 = klienter[0]?.byra ?? meg2.byra?.[0]?.navn ?? "";
  const frist2 = klienter.map((k) => k.frist).filter(Boolean).sort()[0];
  const tell = (f) => filtrerKlienter(klienter, f).length;
  const kanVelges = klienter.filter((k) => k.status === "kontroll").map((k) => k.forslag_id);
  const n = valgt.filter((v) => kanVelges.includes(v)).length;
  const rader = filtrerKlienter(klienter, filter);
  const melding = !resultat ? "" : `<div class="kort resultat" role="status">${resultat.map((r) => `<p>${r.utfall === "bekreftet" ? `<strong>${e(r.selskap)}:</strong> bekreftet p\xE5 fullmakt.` : r.utfall === "sendt_til_kunde" ? `<strong>${e(r.selskap)}:</strong> kontrollert og sendt til kunden for bekreftelse.` : `<strong>${e(r.selskap ?? "Ukjent")}:</strong> ikke godkjent. ${e(r.melding)}`}</p>`).join("")}</div>`;
  return `${testbanner()}${enkelTopp(meg2)}<main class="innhold smal">
<section><div class="tittelrad"><div><p class="dempet">${e(byra2)}</p><h1 style="margin-bottom: 8px">Aksjon\xE6rregisteroppgaven 2026</h1><p class="morkdempet">Portalen har fylt ut for alle klientene. Du kontrollerer. Kunden bekrefter, eller dere bekrefter p\xE5 fullmakt.${frist2 ? ` Frist ${e(dato(frist2))}.` : ""}</p></div>
<button type="button" class="knapp primar" data-godkjenn${n ? "" : " disabled"}>${n ? `Godkjenn ${e(flertall(n, "kontrollert forslag", "kontrollerte forslag"))}` : "Velg forslag du har kontrollert"}</button></div></section>
${melding}
<section>
<dl class="tall">${[["Klienter", "alle"], ["Trenger deg", "deg"], ["Venter p\xE5 kunden", "kunde"], ["Bekreftet eller levert", "ferdig"]].map(([t, f]) => `<div><dt>${t}</dt><dd>${tell(f)}</dd></div>`).join("")}</dl>
<div class="filter" role="group" aria-label="Vis">${Object.entries(KLIENTFILTER).map(([id, [navn]]) => `<button type="button" class="filterknapp" data-filter="${id}" aria-pressed="${id === filter}">${e(navn)} (${tell(id)})</button>`).join("")}</div>
${rader.length ? `<div class="kort rull"><table class="t" style="min-width: 880px">
<thead><tr><th scope="col" style="width: 6%"><span class="skjult">Kontrollert</span></th><th scope="col" style="width: 27%">Klient</th><th scope="col" style="width: 19%">Hvem bekrefter</th><th scope="col" style="width: 20%">Status</th><th scope="col" style="width: 28%">Hva portalen har gjort</th></tr></thead>
<tbody>${rader.map((k) => {
    const [tekst2, type] = KLIENTSTATUS[k.status] ?? [k.status, "noytral"];
    return `<tr><td>${k.status === "kontroll" ? `<input type="checkbox" class="hake" data-velg="${e(k.forslag_id)}" aria-label="Kontrollert: ${e(k.navn)}"${valgt.includes(k.forslag_id) ? " checked" : ""}>` : ""}</td>
<th scope="row"><a class="selskapslenke" href="#/selskap/${e(k.selskap_id)}">${e(k.navn)}</a><div class="dempet normal">${e(orgnr3(k.orgnr))}</div></th><td>${k.hvem_bekrefter === "byraet" ? "Byr\xE5et p\xE5 fullmakt" : "Kunden"}</td><td>${chip(tekst2, type)}</td><td>${e(k.notat.charAt(0).toUpperCase() + k.notat.slice(1))}</td></tr>`;
  }).join("")}</tbody></table></div>` : `<div class="kort tomt"><p>${klienter.length ? "Ingen klienter i dette utvalget." : "Byr\xE5et har ingen klienter med fullmakt enn\xE5."}</p></div>`}
</section></main>`;
}
function ikkeBygget({ meg: meg2, o, aktiv }) {
  return `${testbanner()}${toppMeny(meg2, mitt(o), aktiv)}<main class="innhold"><div class="tittelrad"><div><h1>${e(aktiv)}</h1><p class="dempet">${e(o.navn)}</p></div></div>
<div class="kort tomt"><p>Denne delen er tegnet i designet, men ikke bygget i testversjonen enn\xE5.</p><p><a href="#/selskap/${e(o.id)}">Tilbake til oversikten</a></p></div></main>`;
}
function ikkeKoblet({ navn, testId }) {
  return `${testbanner()}${enkelTopp({ navn: navn ?? "" })}
<main class="innhold smal"><section><h1>Du er logget inn</h1>
<div class="kort"><p>Innloggingen med BankID gikk bra${navn ? `, ${e(navn)}` : ""}.</p>
${testId ? `<p>Dette er en forh\xE5ndsversjon som bruker BankIDs testmilj\xF8. Der kan hvem som helst lage en testbruker, og derfor kobles en testinnlogging bare til selskaper n\xE5r den er godkjent av Styrbord.</p><p>Din test-ID: <strong>${e(testId)}</strong></p><p class="dempet">Send test-ID-en til den som har gitt deg tilgang, og logg inn p\xE5 nytt n\xE5r den er godkjent.</p>` : `<p>Portalen fikk ikke f\xF8dselsdato fra BankID, og kan derfor ikke finne rollene dine.</p>`}</div></section></main>`;
}
function ingenTilgang(meg2) {
  return `${testbanner()}${enkelTopp(meg2)}<main class="innhold smal"><section><h1>Du har ikke tilgang til dette selskapet</h1>
<div class="kort tomt"><p>Selskapet finnes ikke blant dine, eller du har ikke f\xE5tt tilgang til det.</p><p><a href="#/selskaper">Til mine selskaper</a></p></div></section></main>`;
}
var MENYSTIER = Object.fromEntries(MENY.map(([navn, sti]) => [sti, navn]));
var MODULER = {
  grunn: { navn: "Styrbord grunnpris", pris: 39, enhet: "per bruker per m\xE5ned", punkter: ["Styreportal, aksjeeierbok, frister, arkiv og innsending", "Signering av protokoller fra styret og generalforsamlingen", "Regnskapsf\xF8rer og revisor betaler ingenting"] },
  signering: { navn: "Signering av avtaler", pris: 39, enhet: "per bruker som sender, per m\xE5ned", punkter: ["Arbeidsavtaler, kundeavtaler og andre dokumenter", "Den som bare signerer, betaler ingenting", "Kan brukes uten resten av portalen"] }
};
function abonnement({ meg: meg2, o, a, feil = null, melding = null }) {
  const topp = `${testbanner()}${toppMeny(meg2, mitt(o), "Abonnement")}<main class="innhold">
<div class="tittelrad"><div><h1>Abonnement</h1><p class="dempet">${e(o.navn)} er abonnent og f\xE5r fakturaen. Regnskapsf\xF8rer og revisor betaler ingenting.</p></div></div>`;
  if (!a) return `${topp}<div class="kort tomt"><p>Du har ikke tilgang til abonnementet for dette selskapet.</p></div></main>`;
  const aktiv = (m) => m.status === "aktiv";
  const grunn = a.moduler.find((m) => m.modul === "grunn"), sign2 = a.moduler.find((m) => m.modul === "signering");
  const sum = (aktiv(grunn) ? a.brukere * MODULER.grunn.pris : 0) + (aktiv(sign2) ? a.forbruk.sendere * MODULER.signering.pris : 0);
  const kortet = (m) => {
    const M = MODULER[m.modul];
    const [tekst2, type] = m.status === "aktiv" ? m.avsluttes ? [`Sagt opp, varer til ${dato(m.avsluttes)}`, "venter"] : ["Aktiv", "ok"] : m.status === "venter" ? ["Venter p\xE5 betaling", "venter"] : ["Ikke bestilt", "noytral"];
    return `<article class="kort modulkort"><div class="modultopp"><h3>${e(M.navn)}</h3>${chip(tekst2, type)}</div>
<p class="modulpris"><strong>${e(kr2(M.pris))}</strong> <span class="dempet">${e(M.enhet)}</span></p>
<ul class="liste">${M.punkter.map((x) => `<li>${e(x)}</li>`).join("")}</ul>
${m.status === "aktiv" ? `<p class="dempet">${m.periode === "ar" ? "Betales per \xE5r." : "Betales per m\xE5ned."}${m.bestilt_av ? ` Bestilt av ${e(m.bestilt_av)}.` : ""}</p>` : ""}
${!a.kan_endre ? "" : m.status === "aktiv" && !m.avsluttes ? `<div><button type="button" class="knapp sekundar" data-avslutt-modul="${e(m.modul)}">Avslutt abonnement</button></div>` : m.status === "venter" ? `<div><button type="button" class="knapp sekundar" data-avslutt-modul="${e(m.modul)}">Trekk bestillingen</button></div>` : `<form class="skjema" data-skjema="bestill-modul"><input type="hidden" name="modul" value="${e(m.modul)}"><fieldset class="valgrad"><legend class="sr">Betaling</legend><label><input type="radio" name="periode" value="maned" checked> Per m\xE5ned</label><label><input type="radio" name="periode" value="ar"> Per \xE5r, to m\xE5neder gratis</label></fieldset><div><button class="knapp primar" type="submit">Abonner</button></div></form>`}</article>`;
  };
  return `${topp}
${feil ? `<p class="alvor" role="alert">${e(feil)}</p>` : ""}${melding ? `<p class="varsel-info" role="status">${e(melding)}</p>` : ""}
<section><h2>Moduler</h2><div class="modulrad">${a.moduler.map(kortet).join("")}</div>
${a.kan_endre ? "" : '<p class="dempet">Bare styreleder og daglig leder kan bestille eller si opp for selskapet.</p>'}
<p class="dempet">${a.testmodus ? "<strong>Testversjon:</strong> bestillingen blir aktiv med en gang, og ingen betaler noe." : "Betaling er ikke \xE5pnet enn\xE5. En bestilling blir st\xE5ende som \xABVenter p\xE5 betaling\xBB og koster ingenting."}</p></section>
<section><h2>Forbruk denne m\xE5neden</h2>
<dl class="fakta"><div><dt>Brukere i selskapet</dt><dd>${e(tall(a.brukere))}</dd></div><div><dt>Brukere som har sendt avtaler</dt><dd>${e(tall(a.forbruk.sendere))}</dd></div><div><dt>Signaturer</dt><dd>${e(tall(a.forbruk.signaturer))}</dd></div><div><dt>Ansl\xE5tt pris per m\xE5ned</dt><dd>${e(kr2(sum))}</dd></div></dl>
<p class="dempet">Anslaget er uten merverdiavgift og f\xF8lger modulene som er aktive. Brukere er alle med rolle eller tilgang i selskapet. Regnskapsbyr\xE5 med fullmakt telles ikke.</p></section>
<section><h2>Faktureringshistorikk</h2><div class="kort tomt"><p>Ingen fakturaer enn\xE5.</p></div></section>
</main>`;
}

// src/kravsjekk.mjs
var BRREG_GF = "https://www.brreg.no/?p=13330";
var BRREG_ENDRE = "https://www.brreg.no/aksjeselskap/endre-opplysninger-for-et-aksjeselskap/";
var BRREG_KAPITAL = "https://www.brreg.no/aksjeselskap/aksjekapital/";
var LOV = "https://lovdata.no/lov/1997-06-13-44";
var finnes = (v) => v !== void 0 && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0);
var tall2 = (v) => typeof v === "number" && Number.isFinite(v);
var ok = (detalj = "") => ({ status: "oppfylt", detalj });
var mangler = (detalj) => ({ status: "mangler", detalj });
var utenfor = (detalj) => ({ status: "ikke_aktuelt", detalj });
var krevFelt = (v, hva) => finnes(v) ? ok() : mangler(`${hva} er ikke oppgitt`);
function toTredeler(u) {
  const s = u.mote?.stemmer;
  if (u.mote?.enstemmig) return ok("Enstemmig");
  if (!s || !tall2(s.for) || !tall2(s.mot)) return mangler("Antall stemmer for og mot er ikke oppgitt");
  const avgitt = s.for + s.mot;
  if (avgitt === 0) return mangler("Ingen stemmer er avgitt");
  if (s.for * 3 < avgitt * 2) return mangler(`${s.for} av ${avgitt} stemmer er under to tredeler`);
  const rep = u.mote?.aksjer_representert;
  if (tall2(rep) && tall2(s.aksjer_for) && s.aksjer_for * 3 < rep * 2) return mangler("Under to tredeler av den representerte aksjekapitalen");
  return ok(`${s.for} av ${avgitt} stemmer`);
}
var PROTOKOLL = [
  {
    id: "p-selskap",
    tittel: "Protokollen sier hvilket selskap som holder generalforsamling",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",
    url: BRREG_GF,
    sjekk: (u) => finnes(u.mote?.selskap) && /^\d{9}$/.test(String(u.mote?.orgnr ?? "").replace(/\s/g, "")) ? ok() : mangler("Selskapets navn og organisasjonsnummer m\xE5 st\xE5 i protokollen")
  },
  {
    id: "p-dato",
    tittel: "Protokollen er datert",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",
    url: BRREG_GF,
    sjekk: (u) => /^\d{4}-\d{2}-\d{2}$/.test(u.mote?.dato ?? "") ? ok() : mangler("Datoen for generalforsamlingen mangler")
  },
  {
    id: "p-form",
    tittel: "Det g\xE5r frem om generalforsamlingen er holdt som m\xF8te eller forenklet (\xA7 5-7)",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",
    url: BRREG_GF,
    sjekk: (u) => ["mote", "forenklet"].includes(u.mote?.form) ? ok() : mangler("Oppgi om saken er behandlet i m\xF8te eller forenklet")
  },
  {
    id: "p-representert",
    tittel: "M\xF8te: antall aksjer som var representert",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",
    url: BRREG_GF,
    sjekk: (u) => u.mote?.form !== "mote" ? utenfor("Gjelder m\xF8te") : tall2(u.mote.aksjer_representert) && u.mote.aksjer_representert > 0 ? tall2(u.selskap?.antall_aksjer) && u.mote.aksjer_representert > u.selskap.antall_aksjer ? mangler("Flere aksjer representert enn selskapet har") : ok(`${u.mote.aksjer_representert} aksjer`) : mangler("Antall representerte aksjer mangler")
  },
  {
    id: "p-fortegnelse",
    tittel: "M\xF8te: fortegnelsen over aksjeeierne som m\xF8tte er tatt inn eller lagt ved",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 5-16, jf. \xA7 5-13. Lest i utdrag fra lovdata.no (lovteksten fra 1997 og gjeldende tredje ledd).",
    url: LOV,
    sjekk: (u) => u.mote?.form !== "mote" ? utenfor("Gjelder m\xF8te") : u.mote.fortegnelse === true ? ok() : mangler("Fortegnelsen over de m\xF8tende mangler")
  },
  {
    id: "p-utfall",
    tittel: "M\xF8te: utfallet av avstemningene g\xE5r frem",
    verifisert: "ja",
    kilde: "Aksjeloven \xA7 5-16, slik Lovdata gjengir kravet i \xABGeneralforsamlinger og \xE5rsm\xF8ter\xBB",
    url: "https://lovdata.no/artikkel/generalforsamlinger_og_arsmoter/91",
    sjekk: (u) => u.mote?.form !== "mote" ? utenfor("Gjelder m\xF8te") : u.mote.enstemmig === true || tall2(u.mote.stemmer?.for) && tall2(u.mote.stemmer?.mot) ? ok() : mangler("Stemmetall eller \xABenstemmig\xBB mangler")
  },
  {
    id: "p-innkalling",
    tittel: "M\xF8te: innkallingen er godkjent",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",
    url: BRREG_GF,
    sjekk: (u) => u.mote?.form !== "mote" ? utenfor("Gjelder m\xF8te") : u.mote.innkalling_godkjent === true ? ok() : mangler("Protokollen m\xE5 vise at innkallingen ble godkjent")
  },
  {
    id: "p-signatur-mote",
    tittel: "M\xF8te: signert av m\xF8telederen og minst \xE9n annen valgt blant de som var til stede",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",
    url: BRREG_GF,
    sjekk: (u) => u.mote?.form !== "mote" ? utenfor("Gjelder m\xF8te") : !finnes(u.mote.moteleder) ? mangler("M\xF8teleder er ikke oppgitt") : !finnes(u.mote.medundertegner) ? mangler("Det m\xE5 velges \xE9n til \xE5 signere sammen med m\xF8telederen") : u.mote.medundertegner === u.mote.moteleder ? mangler("Medundertegner m\xE5 v\xE6re en annen enn m\xF8telederen") : ok()
  },
  {
    id: "p-deltakere",
    tittel: "Forenklet: fortegnelse over aksjeeierne som deltok",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",
    url: BRREG_GF,
    sjekk: (u) => u.mote?.form !== "forenklet" ? utenfor("Gjelder forenklet behandling") : finnes(u.mote.deltakere) ? ok(`${u.mote.deltakere.length} deltok`) : mangler("Listen over aksjeeiere som deltok mangler")
  },
  {
    id: "p-5-7",
    tittel: "Forenklet: protokollen sier at saken er behandlet etter aksjeloven \xA7 5-7",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap. Aksjeloven \xA7 5-7 a (lovvedtak 99, 2016\u20132017)",
    url: BRREG_GF,
    sjekk: (u) => u.mote?.form !== "forenklet" ? utenfor("Gjelder forenklet behandling") : u.mote.behandlet_etter_5_7 === true ? ok() : mangler("Protokollen m\xE5 si at saken er behandlet etter \xA7 5-7")
  },
  {
    id: "p-stemmetall",
    tittel: "Forenklet, flere aksjeeiere: antall avgitte stemmer, og for og imot",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 5-7 a annet ledd (lovvedtak 99, 2016\u20132017). Ikke kontrollert mot gjeldende lovtekst.",
    url: LOV,
    sjekk: (u) => u.mote?.form !== "forenklet" ? utenfor("Gjelder forenklet behandling") : (u.selskap?.antall_aksjeeiere ?? 2) <= 1 ? utenfor("\xC9n aksjeeier") : tall2(u.mote.stemmer?.for) && tall2(u.mote.stemmer?.mot) ? ok() : mangler("Stemmetallene mangler")
  },
  {
    id: "p-signatur-forenklet",
    tittel: "Forenklet: datert og signert av styrets leder, eller av den generalforsamlingen utpeker",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",
    url: BRREG_GF,
    sjekk: (u) => u.mote?.form !== "forenklet" ? utenfor("Gjelder forenklet behandling") : krevFelt(u.mote.signert_av, "Hvem som signerer")
  },
  {
    id: "p-vedtak",
    tittel: "Sakene som ble behandlet og vedtakene er tatt inn",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",
    url: BRREG_GF,
    sjekk: (u) => finnes(u.vedtak) && finnes(u.tekst) ? ok() : mangler("Vedtaket eller protokollteksten mangler")
  }
];
var KAPITALFORHOYELSE = [
  {
    id: "k-forslag",
    tittel: "Styret har fremmet forslaget",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 10-3 (omtalt i Revisjon og Regnskap 6/2010). Ikke kontrollert mot gjeldende lovtekst.",
    url: LOV,
    sjekk: (u) => u.vedtak?.styrets_forslag === true ? ok() : mangler("Generalforsamlingen kan ikke vedta kapitalforh\xF8yelse uten forslag fra styret")
  },
  {
    id: "k-belop",
    tittel: "Bel\xF8pet aksjekapitalen forh\xF8yes med",
    verifisert: "ja",
    kilde: "Aksjeloven \xA7 10-1 annet ledd nr. 1. Lest i utdrag av gjeldende lov p\xE5 lovdata.no.",
    url: LOV,
    sjekk: (u) => tall2(u.vedtak?.belop) && u.vedtak.belop > 0 ? ok(`${u.vedtak.belop} kr`) : mangler("Forh\xF8yelsesbel\xF8pet mangler")
  },
  {
    id: "k-palydende",
    tittel: "Aksjenes p\xE5lydende",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 10-1 annet ledd nr. 2. Lest i utdrag av lovteksten fra 1997 p\xE5 lovdata.no, ikke i gjeldende versjon.",
    url: LOV,
    sjekk: (u) => !tall2(u.vedtak?.palydende) ? mangler("P\xE5lydende mangler") : tall2(u.selskap?.palydende) && u.vedtak.palydende !== u.selskap.palydende && u.vedtak.metode !== "okt_palydende" ? mangler(`P\xE5lydende ${u.vedtak.palydende} avviker fra selskapets ${u.selskap.palydende}`) : ok()
  },
  {
    id: "k-regnestykke",
    tittel: "Bel\xF8p, antall nye aksjer og p\xE5lydende henger sammen",
    verifisert: "ja",
    kilde: "Regnekontroll i portalen (ikke et lovkrav i seg selv)",
    url: null,
    sjekk: (u) => {
      const v = u.vedtak ?? {};
      if (![v.belop, v.palydende, v.antall_nye_aksjer].every(tall2)) return mangler("Kan ikke kontrolleres f\xF8r bel\xF8p, p\xE5lydende og antall er oppgitt");
      return v.antall_nye_aksjer * v.palydende === v.belop ? ok(`${v.antall_nye_aksjer} \xD7 ${v.palydende} = ${v.belop}`) : mangler(`${v.antall_nye_aksjer} \xD7 ${v.palydende} er ikke ${v.belop}`);
    }
  },
  {
    id: "k-kurs",
    tittel: "Bel\xF8pet som skal betales for hver aksje (tegningskurs), ikke under p\xE5lydende",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 10-1. Tegningskurs bekreftet i Altinns eksempelprotokoll. Forbudet mot underkurs er ikke sl\xE5tt opp.",
    url: LOV,
    sjekk: (u) => !tall2(u.vedtak?.tegningskurs) ? mangler("Tegningskurs mangler") : tall2(u.vedtak.palydende) && u.vedtak.tegningskurs < u.vedtak.palydende ? mangler("Tegningskursen er lavere enn p\xE5lydende") : ok(`${u.vedtak.tegningskurs} kr per aksje`)
  },
  {
    id: "k-tegnere",
    tittel: "Hvem som kan tegne de nye aksjene: aksjeeierne eller bestemte navngitte personer",
    verifisert: "ja",
    kilde: "Aksjeloven \xA7 10-1 f\xF8rste ledd. Lest i utdrag av gjeldende lov p\xE5 lovdata.no.",
    url: LOV,
    sjekk: (u) => {
      const t = u.vedtak?.tegnere;
      if (!finnes(t)) return mangler("Tegnerne er ikke oppgitt");
      if (t.some((x) => !finnes(x.navn) || !tall2(x.antall))) return mangler("Hver tegner m\xE5 ha navn og antall aksjer");
      const sum = t.reduce((a, x) => a + x.antall, 0);
      return tall2(u.vedtak.antall_nye_aksjer) && sum !== u.vedtak.antall_nye_aksjer ? mangler(`Tegnerne har ${sum} aksjer, vedtaket gjelder ${u.vedtak.antall_nye_aksjer}`) : ok();
    }
  },
  {
    id: "k-fortrinnsrett",
    tittel: "Aksjeeiernes fortrinnsrett: brukt, eller fraveket med begrunnelse",
    verifisert: "nei",
    kilde: "Aksjeloven \xA7 10-4 og \xA7 10-5. Ikke sl\xE5tt opp.",
    url: LOV,
    sjekk: (u) => u.vedtak?.fortrinnsrett === "brukes" ? ok("Fortrinnsretten brukes") : u.vedtak?.fortrinnsrett === "fravikes" ? finnes(u.vedtak.fortrinnsrett_begrunnelse) ? ok("Fraveket, med begrunnelse") : mangler("Fravikelsen er ikke begrunnet") : mangler("Det g\xE5r ikke frem hva som gjelder for fortrinnsretten")
  },
  {
    id: "k-tegningsfrist",
    tittel: "Frist for \xE5 tegne aksjene",
    verifisert: "nei",
    kilde: "Aksjeloven \xA7 10-1. Ikke sl\xE5tt opp.",
    url: LOV,
    sjekk: (u) => krevFelt(u.vedtak?.tegningsfrist, "Tegningsfristen")
  },
  {
    id: "k-tegning",
    tittel: "Tegning i protokollen eller p\xE5 s\xE6rskilt tegningsblankett",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 10-7 f\xF8rste ledd, slik den er gjengitt i Altinns eksempelprotokoll.",
    url: LOV,
    sjekk: (u) => ["protokoll", "blankett"].includes(u.vedtak?.tegningsmate) ? ok() : mangler("Oppgi om aksjene tegnes i protokollen eller p\xE5 blankett")
  },
  {
    id: "k-innbetaling",
    tittel: "Tid og sted for oppgj\xF8r av aksjeinnskuddet",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 10-1 annet ledd. Lest i utdrag av lovteksten fra 1997 p\xE5 lovdata.no, og i Altinns eksempelprotokoll.",
    url: LOV,
    sjekk: (u) => !finnes(u.vedtak?.innbetalingsfrist) ? mangler("Innbetalingsfristen mangler") : !finnes(u.vedtak?.innbetaling_til) ? mangler("Det er ikke oppgitt hvor innskuddet skal betales (konto)") : finnes(u.mote?.dato) && u.vedtak.innbetalingsfrist > meldefrist(u.mote.dato) ? mangler("Innbetalingsfristen er senere enn fristen for \xE5 melde forh\xF8yelsen") : ok()
  },
  {
    id: "k-utbytte",
    tittel: "Fra hvilket regnskaps\xE5r de nye aksjene gir rett til utbytte",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 10-1 annet ledd. Lest i utdrag av lovteksten fra 1997 p\xE5 lovdata.no, og i Altinns eksempelprotokoll.",
    url: LOV,
    sjekk: (u) => krevFelt(u.vedtak?.utbytte_fra, "Utbytterett for de nye aksjene")
  },
  {
    id: "k-tingsinnskudd",
    tittel: "Innskudd i annet enn penger: redegj\xF8relse, bekreftet av revisor",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 10-2. Br\xF8nn\xF8ysundregistrene: Aksjekapital (revisor m\xE5 bekrefte tingsinnskudd).",
    url: BRREG_KAPITAL,
    sjekk: (u) => u.vedtak?.innskudd !== "ting" ? utenfor("Innskudd i penger") : u.vedtak.redegjorelse === true && u.vedtak.revisor_bekrefter === true ? ok() : mangler("Tingsinnskudd krever redegj\xF8relse og bekreftelse fra revisor")
  },
  {
    id: "k-bekreftelse",
    tittel: "Innbetalingen skal bekreftes av revisor, bank, advokat eller regnskapsf\xF8rer",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Aksjekapital",
    url: BRREG_KAPITAL,
    sjekk: (u) => ["revisor", "bank", "advokat", "regnskapsforer"].includes(u.vedtak?.bekreftes_av) ? u.vedtak.innskudd === "ting" && u.vedtak.bekreftes_av !== "revisor" ? mangler("Tingsinnskudd m\xE5 bekreftes av revisor") : ok() : mangler("Det er ikke oppgitt hvem som skal bekrefte innbetalingen")
  },
  {
    id: "k-vedtekter",
    tittel: "Vedtektenes bestemmelse om aksjekapital endres tilsvarende",
    verifisert: "nei",
    kilde: "Aksjeloven \xA7 2-2 og \xA7 10-1. Ikke sl\xE5tt opp.",
    url: LOV,
    sjekk: (u) => {
      const ny = u.vedtak?.ny_aksjekapital;
      if (!tall2(ny)) return mangler("Ny aksjekapital i vedtektene er ikke oppgitt");
      return tall2(u.selskap?.aksjekapital) && tall2(u.vedtak.belop) && ny !== u.selskap.aksjekapital + u.vedtak.belop ? mangler(`Ny aksjekapital skal v\xE6re ${u.selskap.aksjekapital + u.vedtak.belop} kr`) : ok(`${ny} kr`);
    }
  },
  { id: "k-flertall", tittel: "Vedtatt med flertall som for vedtektsendring (to tredeler)", verifisert: "delvis", kilde: "Aksjeloven \xA7 10-1 og \xA7 5-18. To tredels flertall etter \xA7 5-18 er bekreftet i H\xF8yesteretts dom i sak 2012/518; at \xA7 10-1 krever samme flertall er ikke sl\xE5tt opp.", url: LOV, sjekk: toTredeler }
];
var STYREENDRING = [
  {
    id: "s-helt-styre",
    tittel: "Hele styret slik det er etter valget, ogs\xE5 varamedlemmer",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap",
    url: BRREG_ENDRE,
    sjekk: (u) => {
      const s = u.vedtak?.nytt_styre;
      if (!finnes(s)) return mangler("Styret etter valget er ikke listet");
      return s.every((m) => finnes(m.navn) && ["leder", "medlem", "vara"].includes(m.rolle)) ? ok(`${s.length} personer`) : mangler("Hvert medlem m\xE5 ha navn og rolle");
    }
  },
  {
    id: "s-leder",
    tittel: "Styret har medlemmer, og \xE9n leder n\xE5r det er flere",
    verifisert: "nei",
    kilde: "Aksjeloven \xA7 6-1. Ikke sl\xE5tt opp.",
    url: LOV,
    sjekk: (u) => {
      const s = (u.vedtak?.nytt_styre ?? []).filter((m) => m.rolle !== "vara");
      const ledere = s.filter((m) => m.rolle === "leder").length;
      if (!s.length) return mangler("Styret har ingen medlemmer");
      if (ledere > 1) return mangler("Styret kan bare ha \xE9n leder");
      return s.length > 1 && ledere === 0 ? mangler("Styret har flere medlemmer, men ingen leder") : ok();
    }
  },
  {
    id: "s-vedtekter",
    tittel: "Antall styremedlemmer er innenfor vedtektene",
    verifisert: "ja",
    kilde: "Selskapets egne vedtekter (kontroll i portalen)",
    url: null,
    sjekk: (u) => {
      const n = (u.vedtak?.nytt_styre ?? []).filter((m) => m.rolle !== "vara").length;
      const v = u.selskap?.vedtekter;
      if (!tall2(v?.styre_min) && !tall2(v?.styre_max)) return utenfor("Vedtektene angir ikke antall");
      return tall2(v.styre_min) && n < v.styre_min || tall2(v.styre_max) && n > v.styre_max ? mangler(`Vedtektene sier ${v.styre_min ?? ""}\u2013${v.styre_max ?? ""} medlemmer, valgt er ${n}`) : ok();
    }
  },
  {
    id: "s-valgt-av",
    tittel: "Styremedlemmene er valgt av generalforsamlingen",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 6-3 (omtalt i Revisjon og Regnskap 3/2019). Ansattvalgte dokumenteres s\xE6rskilt, jf. Br\xF8nn\xF8ysundregistrene.",
    url: BRREG_ENDRE,
    sjekk: (u) => u.vedtak?.valgt_av === "generalforsamling" ? ok() : mangler("Det g\xE5r ikke frem at generalforsamlingen har valgt styret")
  },
  {
    id: "s-samtykke",
    tittel: "Nye styremedlemmer og varamedlemmer har sagt ja til vervet og signerer meldingen",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap",
    url: BRREG_ENDRE,
    sjekk: (u) => {
      const uten = (u.vedtak?.nytt_styre ?? []).filter((m) => m.ny && m.samtykke !== true).map((m) => m.navn);
      return uten.length ? mangler(`Mangler samtykke fra ${uten.join(", ")}`) : ok();
    }
  },
  {
    id: "s-fodselsnummer",
    tittel: "F\xF8dselsnummer eller d-nummer for alle som meldes",
    verifisert: "delvis",
    kilde: "Kreves i Samordnet registermelding. Bekreftet for foreninger hos Br\xF8nn\xF8ysundregistrene, ikke s\xE6rskilt for aksjeselskap.",
    url: BRREG_ENDRE,
    sjekk: (u) => {
      const uten = (u.vedtak?.nytt_styre ?? []).filter((m) => m.har_fodselsnummer !== true).map((m) => m.navn);
      return uten.length ? mangler(`Mangler f\xF8dselsnummer for ${uten.join(", ")}`) : ok();
    }
  },
  {
    id: "s-tjenestetid",
    tittel: "Tjenestetid: to \xE5r hvis ikke vedtektene sier noe annet",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 6-6 f\xF8rste ledd (lovvedtak 99, 2016\u20132017). Ikke kontrollert mot gjeldende lovtekst.",
    url: LOV,
    sjekk: (u) => finnes(u.vedtak?.tjenestetid) ? ok(String(u.vedtak.tjenestetid)) : ok("Ikke oppgitt: lovens to \xE5r gjelder hvis vedtektene ikke sier noe annet")
  },
  {
    id: "s-kjonn",
    tittel: "Krav til kj\xF8nnssammensetning i styret (gjelder st\xF8rre selskaper)",
    verifisert: "nei",
    kilde: "Aksjeloven \xA7 6-11 a. Tersklene og innfasingen er ikke sl\xE5tt opp. Portalen kan ikke avgj\xF8re om kravet gjelder.",
    url: LOV,
    sjekk: (u) => u.selskap?.omfattet_av_kjonnskrav === false ? utenfor("Selskapet er oppgitt \xE5 ikke v\xE6re omfattet") : mangler("Det er ikke avklart om selskapet er omfattet av kravet")
  },
  { id: "s-vedlegg", tittel: "Generalforsamlingsprotokollen legges ved meldingen", verifisert: "ja", kilde: "Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap", url: BRREG_ENDRE, sjekk: () => ok("Portalen legger ved protokollen") }
];
var VEDTEKTSENDRING = [
  {
    id: "v-endringer",
    tittel: "Hvilke bestemmelser som endres, med ny ordlyd",
    verifisert: "ja",
    kilde: "Br\xF8nn\xF8ysundregistrene: protokollen skal vise sakene og vedtakene",
    url: BRREG_GF,
    sjekk: (u) => {
      const e2 = u.vedtak?.endringer;
      if (!finnes(e2)) return mangler("Ingen endringer er oppgitt");
      return e2.every((x) => finnes(x.paragraf) && finnes(x.ny_tekst)) ? ok(`${e2.length} ${e2.length === 1 ? "endring" : "endringer"}`) : mangler("Hver endring m\xE5 ha paragraf og ny ordlyd");
    }
  },
  {
    id: "v-innkalling",
    tittel: "Forslaget var gjengitt i innkallingen",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 5-10. Bekreftet i sekund\xE6rkilde, ikke mot lovteksten.",
    url: LOV,
    sjekk: (u) => u.mote?.form === "forenklet" ? utenfor("Forenklet behandling: ingen innkalling") : u.vedtak?.forslag_i_innkalling === true ? ok() : mangler("Forslaget til vedtektsendring m\xE5 v\xE6re gjengitt i innkallingen")
  },
  { id: "v-flertall", tittel: "Vedtatt med to tredels flertall", verifisert: "delvis", kilde: "Aksjeloven \xA7 5-18 f\xF8rste ledd, bekreftet i H\xF8yesteretts dom i sak 2012/518. S\xE6rregler om strengere flertall (\xA7 5-19, \xA7 5-20) er ikke kontrollert.", url: LOV, sjekk: toTredeler },
  {
    id: "v-navn",
    tittel: "Vedtektene angir foretaksnavn, med \xABAS\xBB eller \xABaksjeselskap\xBB",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 1 (Innst. 347 L, 2012\u20132013). Kravet til betegnelsen AS er ikke sl\xE5tt opp.",
    url: LOV,
    sjekk: (u) => {
      const n = u.vedtak?.nye_vedtekter?.foretaksnavn;
      return !finnes(n) ? mangler("Foretaksnavn mangler i vedtektene") : /(^|\s)(AS|aksjeselskap)$/i.test(n.trim()) ? ok(n) : mangler("Foretaksnavnet m\xE5 inneholde AS eller aksjeselskap");
    }
  },
  { id: "v-kommune", tittel: "Vedtektene angir kommunen der selskapet har forretningskontor", verifisert: "delvis", kilde: "Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 2 (Innst. 347 L, 2012\u20132013)", url: LOV, sjekk: (u) => krevFelt(u.vedtak?.nye_vedtekter?.kommune, "Forretningskommune") },
  { id: "v-virksomhet", tittel: "Vedtektene angir selskapets virksomhet", verifisert: "delvis", kilde: "Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 3 (Innst. 347 L, 2012\u20132013)", url: LOV, sjekk: (u) => krevFelt(u.vedtak?.nye_vedtekter?.virksomhet, "Virksomhet") },
  {
    id: "v-kapital",
    tittel: "Vedtektene angir aksjekapitalen, og den stemmer med registeret",
    verifisert: "delvis",
    kilde: "Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 4 (Innst. 347 L, 2012\u20132013)",
    url: LOV,
    sjekk: (u) => {
      const k = u.vedtak?.nye_vedtekter?.aksjekapital;
      if (!tall2(k)) return mangler("Aksjekapital mangler i vedtektene");
      if (k < 3e4) return mangler("Aksjekapitalen m\xE5 v\xE6re minst 30 000 kr");
      return tall2(u.selskap?.aksjekapital) && k !== u.selskap.aksjekapital ? mangler(`Vedtektene sier ${k} kr, registeret ${u.selskap.aksjekapital} kr. Endring av aksjekapital m\xE5 gj\xF8res som kapitalforh\xF8yelse eller -nedsettelse.`) : ok(`${k} kr`);
    }
  },
  {
    id: "v-palydende",
    tittel: "Vedtektene angir aksjenes p\xE5lydende",
    verifisert: "nei",
    kilde: "Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 5. Sto i loven fra 1997; ikke kontrollert om kravet fortsatt gjelder.",
    url: LOV,
    sjekk: (u) => {
      const v = u.vedtak?.nye_vedtekter;
      if (!tall2(v?.palydende)) return mangler("P\xE5lydende mangler i vedtektene");
      return tall2(v.aksjekapital) && tall2(u.selskap?.antall_aksjer) && v.palydende * u.selskap.antall_aksjer !== v.aksjekapital ? mangler("P\xE5lydende ganger antall aksjer gir ikke aksjekapitalen") : ok();
    }
  },
  {
    id: "v-vedlegg",
    tittel: "Oppdaterte vedtekter og generalforsamlingsprotokollen legges ved meldingen",
    verifisert: "delvis",
    kilde: "Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap (uttrykkelig for navneendring)",
    url: BRREG_ENDRE,
    sjekk: (u) => finnes(u.vedtak?.nye_vedtekter) ? ok("Portalen legger ved begge") : mangler("Fullstendige nye vedtekter mangler")
  }
];
var REGELSETT = { kapitalforhoyelse: KAPITALFORHOYELSE, styreendring: STYREENDRING, vedtektsendring: VEDTEKTSENDRING };
function meldefrist(dato3) {
  const [y, m, d] = dato3.split("-").map(Number);
  const siste = new Date(Date.UTC(y, m + 3, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + 3, Math.min(d, siste))).toISOString().slice(0, 10);
}
function kravsjekk(utkast2) {
  const regler = REGELSETT[utkast2?.type];
  if (!regler) throw new Error(`Ukjent dokumenttype: ${utkast2?.type}`);
  const resultat = [...PROTOKOLL, ...regler].map((r) => {
    let svar;
    try {
      svar = r.sjekk(utkast2);
    } catch {
      svar = mangler("Kunne ikke kontrolleres: utkastet har feil form");
    }
    return { id: r.id, tittel: r.tittel, status: svar.status, detalj: svar.detalj ?? "", kilde: r.kilde, url: r.url, verifisert: r.verifisert };
  });
  const aktuelle = resultat.filter((r) => r.status !== "ikke_aktuelt");
  const manglerListe = aktuelle.filter((r) => r.status === "mangler");
  return {
    type: utkast2.type,
    resultat,
    antall: { krav: aktuelle.length, oppfylt: aktuelle.length - manglerListe.length, mangler: manglerListe.length, uverifiserte: aktuelle.filter((r) => r.verifisert !== "ja").length },
    alle_oppfylt: manglerListe.length === 0,
    // Selv når alt er oppfylt, er ikke regelsettet godt nok kontrollert til å love at Brønnøysund godkjenner.
    kan_loves_godkjent: false,
    frister: utkast2.type === "kapitalforhoyelse" && /^\d{4}-\d{2}-\d{2}$/.test(utkast2.mote?.dato ?? "") ? [{ hva: "Melding til Foretaksregisteret", dato: meldefrist(utkast2.mote.dato), kilde: "Aksjeloven \xA7 10-9 (tre m\xE5neder). Meldes den ikke innen fristen, kan forh\xF8yelsen ikke registreres, og tegningene er ikke lenger bindende." }] : []
  };
}

// src/protokoll.mjs
var MND3 = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
var dato2 = (d) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d ?? "");
  return m ? `${Number(m[3])}. ${MND3[Number(m[2]) - 1]} ${m[1]}` : null;
};
var kr3 = (n) => Number.isFinite(n) ? `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} kr` : null;
var orgnr4 = (o) => /^\d{9}$/.test(o ?? "") ? `${o.slice(0, 3)} ${o.slice(3, 6)} ${o.slice(6)}` : null;
var BEKREFTER = { revisor: "revisor", bank: "en finansinstitusjon", advokat: "en advokat", regnskapsforer: "en autorisert regnskapsf\xF8rer" };
function protokollKapitalforhoyelse(utkast2) {
  const m = utkast2?.mote ?? {}, v = utkast2?.vedtak ?? {}, s = utkast2?.selskap ?? {};
  const mangler2 = [];
  const felt = (verdi, navn) => {
    if (verdi == null || verdi === "") {
      mangler2.push(navn);
      return `[mangler: ${navn}]`;
    }
    return verdi;
  };
  const tegnere = (v.tegnere ?? []).filter((t) => t?.navn);
  const overkurs = Number.isFinite(v.tegningskurs) && Number.isFinite(v.palydende) ? v.tegningskurs - v.palydende : null;
  const innskudd = Number.isFinite(v.tegningskurs) && Number.isFinite(v.antall_nye_aksjer) ? v.tegningskurs * v.antall_nye_aksjer : null;
  const nyttAntall = Number.isFinite(s.antall_aksjer) && Number.isFinite(v.antall_nye_aksjer) ? s.antall_aksjer + v.antall_nye_aksjer : null;
  const fortrinn = v.fortrinnsrett === "brukes" ? "Aksjeeierne har fortrinnsrett til de nye aksjene i samme forhold som de fra f\xF8r eier aksjer i selskapet." : v.fortrinnsrett === "fravikes" ? `Aksjeeiernes fortrinnsrett etter aksjeloven \xA7 10-4 fravikes. Begrunnelse: ${felt(v.fortrinnsrett_begrunnelse, "begrunnelse for \xE5 fravike fortrinnsretten")}` : felt(null, "om fortrinnsretten brukes eller fravikes");
  const linjer = [
    "PROTOKOLL FRA GENERALFORSAMLING",
    `${felt(m.selskap, "selskapets navn")}, org.nr. ${felt(orgnr4(m.orgnr), "organisasjonsnummer")}`,
    "",
    `Den ${felt(dato2(m.dato), "dato for beslutningen")} ble det truffet beslutning av generalforsamlingen uten m\xF8te, etter reglene om forenklet generalforsamling i aksjeloven \xA7 5-7.`,
    "",
    `F\xF8lgende aksjeeiere deltok i behandlingen: ${felt((m.deltakere ?? []).join(", "), "aksjeeiere som deltok")}.`,
    "Alle aksjeeierne har f\xE5tt mulighet til \xE5 delta, og ingen har krevd at saken behandles i m\xF8te.",
    "",
    "Sak: Forh\xF8yelse av aksjekapitalen ved nytegning av aksjer",
    "",
    v.styrets_forslag ? "Styret har fremmet forslag om kapitalforh\xF8yelse." : felt(null, "styrets forslag om kapitalforh\xF8yelse"),
    "",
    "Generalforsamlingen traff f\xF8lgende vedtak:",
    "",
    `1. Aksjekapitalen forh\xF8yes med ${felt(kr3(v.belop), "bel\xF8pet aksjekapitalen forh\xF8yes med")}, fra ${felt(kr3(s.aksjekapital), "aksjekapital f\xF8r forh\xF8yelsen")} til ${felt(kr3(v.ny_aksjekapital), "ny aksjekapital")}, ved utstedelse av ${felt(v.antall_nye_aksjer, "antall nye aksjer")} nye aksjer.`,
    `2. Aksjenes p\xE5lydende er ${felt(kr3(v.palydende), "p\xE5lydende")}.`,
    `3. Det skal betales ${felt(kr3(v.tegningskurs), "tegningskurs")} for hver aksje${overkurs > 0 ? `, hvorav ${kr3(overkurs)} er overkurs` : ""}. Samlet innskudd er ${felt(kr3(innskudd), "samlet innskudd")}.`,
    `4. De nye aksjene tegnes av: ${felt(tegnere.map((t) => `${t.navn}${Number.isFinite(t.antall) ? ` (${t.antall} aksjer)` : ""}`).join(", "), "hvem som tegner aksjene")}.`,
    `5. ${fortrinn}`,
    `6. Aksjene tegnes i denne protokollen innen ${felt(dato2(v.tegningsfrist), "tegningsfrist")}.`,
    `7. Innskuddet gj\xF8res opp i penger og betales til ${felt(v.innbetaling_til, "konto innskuddet betales til")} innen ${felt(dato2(v.innbetalingsfrist), "innbetalingsfrist")}.`,
    `8. De nye aksjene gir rett til utbytte fra og med regnskaps\xE5ret ${felt(v.utbytte_fra, "fra hvilket regnskaps\xE5r aksjene gir rett til utbytte")}.`,
    `9. Vedtektenes bestemmelse om aksjekapitalen endres til: \xABSelskapets aksjekapital er ${felt(kr3(v.ny_aksjekapital), "ny aksjekapital")}, fordelt p\xE5 ${felt(nyttAntall, "antall aksjer etter forh\xF8yelsen")} aksjer, hver p\xE5lydende ${felt(kr3(v.palydende), "p\xE5lydende")}.\xBB`,
    "",
    m.enstemmig ? "Vedtaket var enstemmig." : felt(null, "stemmetall for vedtaket"),
    "",
    `At innskuddet er mottatt, skal bekreftes av ${felt(BEKREFTER[v.bekreftes_av], "hvem som bekrefter innbetalingen")} f\xF8r kapitalforh\xF8yelsen meldes til Foretaksregisteret.`,
    "",
    "Tegning av aksjer",
    ...tegnere.length ? tegnere.map((t) => `${t.navn} tegner ${Number.isFinite(t.antall) ? t.antall : "[mangler: antall]"} aksjer p\xE5 vilk\xE5rene over.   Signatur: ____________________`) : [felt(null, "tegnernes signatur")],
    "",
    `Protokollen signeres av: ${felt(m.signert_av, "hvem som signerer protokollen")}`,
    "Dato og signatur: ____________________"
  ];
  return { tekst: linjer.join("\n"), mangler: [...new Set(mangler2)] };
}

// src/tolker.mjs
var MAKS_BYTE = 8 * 1024 * 1024;
var BILDER = ["image/jpeg", "image/png", "image/webp", "image/gif"];
var STOTTET = ["application/pdf", "text/plain", ...BILDER];
var streng = { type: "string" };
var SKJEMA = {
  type: "object",
  additionalProperties: false,
  required: ["motetype", "dato", "klokkeslett", "sted", "moteleder", "medundertegner", "motenummer", "regnskapsar", "arsresultat", "utbytte", "enstemmig", "til_stede", "saker", "usikkert"],
  properties: {
    motetype: { type: "string", enum: ["styremote", "ordinaer_generalforsamling", "ekstraordinaer_generalforsamling", "ukjent"] },
    dato: streng,
    klokkeslett: streng,
    sted: streng,
    moteleder: streng,
    medundertegner: streng,
    motenummer: streng,
    regnskapsar: streng,
    arsresultat: streng,
    utbytte: streng,
    enstemmig: { type: "string", enum: ["ja", "nei", "ukjent"] },
    til_stede: { type: "array", items: streng },
    saker: { type: "array", items: { type: "object", additionalProperties: false, required: ["tittel", "vedtak"], properties: { tittel: streng, vedtak: streng } } },
    usikkert: { type: "array", items: streng }
  }
};
var linje = (v, maks = 200) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, maks);
var tall3 = (v) => {
  const t = String(v ?? "").replace(/[\s\u00a0.]/g, "").replace("\u2212", "-");
  return /^-?\d{1,15}$/.test(t) ? t : "";
};
function tolkSvar(svar) {
  if (!svar || svar.type === "error") throw new Error("Tolkeren svarte med en feil.");
  if (svar.stop_reason !== "end_turn") throw new Error(svar.stop_reason === "refusal" ? "Tolkeren ville ikke behandle dokumentet." : "Tolkeren ble ikke ferdig med dokumentet.");
  const tekst2 = (svar.content ?? []).filter((b) => b.type === "text").at(-1)?.text;
  let r;
  try {
    r = JSON.parse(tekst2);
  } catch {
    throw new Error("Tolkeren ga et svar som ikke kunne leses.");
  }
  if (!r || typeof r !== "object" || Array.isArray(r)) throw new Error("Tolkeren ga et svar som ikke kunne leses.");
  const liste = (v) => Array.isArray(v) ? v : [];
  return {
    motetype: SKJEMA.properties.motetype.enum.includes(r.motetype) ? r.motetype : "ukjent",
    dato: /^\d{4}-\d{2}-\d{2}$/.test(r.dato ?? "") && !Number.isNaN(Date.parse(r.dato)) ? r.dato : "",
    klokkeslett: /^\d{1,2}[.:]\d{2}$/.test(linje(r.klokkeslett)) ? linje(r.klokkeslett).replace(":", ".") : "",
    sted: linje(r.sted),
    moteleder: linje(r.moteleder, 100),
    medundertegner: linje(r.medundertegner, 100),
    motenummer: /^\d{1,3}$/.test(linje(r.motenummer)) ? linje(r.motenummer) : "",
    regnskapsar: /^(19|20)\d{2}$/.test(linje(r.regnskapsar)) ? linje(r.regnskapsar) : "",
    arsresultat: tall3(r.arsresultat),
    utbytte: tall3(r.utbytte),
    enstemmig: r.enstemmig === "ja" ? "ja" : "nei",
    til_stede: [...new Set(liste(r.til_stede).map((n) => linje(String(n ?? "").replace(/,/g, " "), 100)).filter(Boolean))].slice(0, 30),
    saker: liste(r.saker).map((s) => ({ tittel: linje(s?.tittel, 160).replace(/:/g, " \u2013"), vedtak: linje(s?.vedtak, 1500) })).filter((s) => s.tittel).slice(0, 30),
    usikkert: liste(r.usikkert).map((x) => linje(x, 300)).filter(Boolean).slice(0, 15)
  };
}
function tilSkjema(r) {
  const saker = r.saker.map((s) => s.vedtak ? `${s.tittel}: ${s.vedtak}` : s.tittel).join("\n");
  const felles = { dato: r.dato, klokkeslett: r.klokkeslett, sted: r.sted, ...r.moteleder ? { moteleder: r.moteleder } : {}, enstemmig: r.enstemmig };
  if (r.motetype === "styremote") return { fane: "styre", felt: { ...felles, nummer: r.motenummer, saker, ...r.til_stede.length ? { til_stede: r.til_stede.join(", ") } : {} } };
  if (r.motetype === "ordinaer_generalforsamling") return { fane: "", felt: { ...felles, medundertegner: r.medundertegner, ...r.regnskapsar ? { ar: r.regnskapsar } : {}, arsresultat: r.arsresultat, utbytte: r.utbytte } };
  if (r.motetype === "ekstraordinaer_generalforsamling") return { fane: "eogf", felt: { ...felles, medundertegner: r.medundertegner, saker } };
  return null;
}
async function docxTilTekst(bytes, pakkUt2) {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  let slutt = -1;
  for (let i = b.length - 22; i >= Math.max(0, b.length - 66e3); i--) if (v.getUint32(i, true) === 101010256) {
    slutt = i;
    break;
  }
  if (slutt < 0) throw new Error("Filen er ikke et gyldig Word-dokument.");
  let p = v.getUint32(slutt + 16, true);
  const antall = v.getUint16(slutt + 10, true);
  for (let n = 0; n < antall && p + 46 <= b.length; n++) {
    if (v.getUint32(p, true) !== 33639248) break;
    const metode = v.getUint16(p + 10, true), pakket = v.getUint32(p + 20, true), upakket = v.getUint32(p + 24, true);
    const [nl, el, kl2] = [v.getUint16(p + 28, true), v.getUint16(p + 30, true), v.getUint16(p + 32, true)];
    const navn = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nl));
    if (navn === "word/document.xml") {
      if (upakket > 20 * 1024 * 1024) throw new Error("Word-dokumentet er for stort.");
      const lok = v.getUint32(p + 42, true);
      const start2 = lok + 30 + v.getUint16(lok + 26, true) + v.getUint16(lok + 28, true);
      const data = b.subarray(start2, start2 + pakket);
      const xml = new TextDecoder().decode(metode === 0 ? data : metode === 8 ? await pakkUt2(data) : (() => {
        throw new Error("Word-dokumentet kunne ikke pakkes ut.");
      })());
      return xml.replace(/<w:tab\b[^>]*\/>/g, "	").replace(/<w:br\b[^>]*\/>/g, "\n").replace(/<\/w:p>/g, "\n").replace(/<\/w:tc>/g, "	").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&amp;/g, "&").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
    }
    p += 46 + nl + el + kl2;
  }
  throw new Error("Fant ingen tekst i Word-dokumentet.");
}

// src/regneark.mjs
var xmlTekst = (s) => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&amp;/g, "&");
async function zipFiler(bytes, pakkUt2, onsket) {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  let slutt = -1;
  for (let i = b.length - 22; i >= Math.max(0, b.length - 66e3); i--) if (v.getUint32(i, true) === 101010256) {
    slutt = i;
    break;
  }
  if (slutt < 0) throw new Error("Filen er ikke et gyldig Excel-ark.");
  let p = v.getUint32(slutt + 16, true);
  const antall = v.getUint16(slutt + 10, true), ut = {};
  for (let n = 0; n < antall && p + 46 <= b.length; n++) {
    if (v.getUint32(p, true) !== 33639248) break;
    const metode = v.getUint16(p + 10, true), pakket = v.getUint32(p + 20, true), upakket = v.getUint32(p + 24, true);
    const [nl, el, kl2] = [v.getUint16(p + 28, true), v.getUint16(p + 30, true), v.getUint16(p + 32, true)];
    const navn = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nl));
    if (onsket(navn)) {
      if (upakket > 20 * 1024 * 1024) throw new Error("Regnearket er for stort.");
      const lok = v.getUint32(p + 42, true);
      const start2 = lok + 30 + v.getUint16(lok + 26, true) + v.getUint16(lok + 28, true);
      const data = b.subarray(start2, start2 + pakket);
      if (metode !== 0 && metode !== 8) throw new Error("Regnearket kunne ikke pakkes ut.");
      const ute = metode === 0 ? data : await pakkUt2(data);
      if (ute.length > 20 * 1024 * 1024) throw new Error("Regnearket er for stort.");
      ut[navn] = new TextDecoder().decode(ute);
    }
    p += 46 + nl + el + kl2;
  }
  return ut;
}
var kolonne = (ref) => {
  let n = 0;
  for (const c of ref.replace(/[^A-Z]/g, "")) n = n * 26 + (c.charCodeAt(0) - 64);
  return n - 1;
};
var excelDato = (n) => new Date(Math.round((n - 25569) * 864e5)).toISOString().slice(0, 10);
async function xlsxTilRader(bytes, pakkUt2) {
  const filer = await zipFiler(bytes, pakkUt2, (n) => n === "xl/sharedStrings.xml" || n === "xl/styles.xml" || /^xl\/worksheets\/sheet\d+\.xml$/.test(n));
  const ark = Object.keys(filer).filter((n) => n.startsWith("xl/worksheets/")).sort((a, b) => parseInt(a.match(/\d+/)[0], 10) - parseInt(b.match(/\d+/)[0], 10))[0];
  if (!ark) throw new Error("Fant ikke noe ark i filen.");
  const delte = [...(filer["xl/sharedStrings.xml"] ?? "").matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>/g)].map((m) => xmlTekst(m[1].replace(/<rPh\b[\s\S]*?<\/rPh>/g, "")));
  const stil = filer["xl/styles.xml"] ?? "";
  const egne = Object.fromEntries([...stil.matchAll(/<numFmt\b[^>]*numFmtId="(\d+)"[^>]*formatCode="([^"]*)"/g)].map((m) => [m[1], m[2]]));
  const xfs = [...(stil.match(/<cellXfs\b[\s\S]*?<\/cellXfs>/)?.[0] ?? "").matchAll(/<xf\b[^>]*>/g)].map((m) => m[0].match(/numFmtId="(\d+)"/)?.[1] ?? "0");
  const erDato = (s) => {
    const id = xfs[+s];
    if (id == null) return false;
    if (+id >= 14 && +id <= 22) return true;
    const f = egne[id];
    return Boolean(f) && /[dy]/i.test(f.replace(/\[[^\]]*\]|"[^"]*"/g, ""));
  };
  const rader = [];
  for (const r of filer[ark].matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
    const rad = [];
    for (const c of r[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const a = c[1], inn = c[2] ?? "";
      const ref = a.match(/\br="([A-Z]+\d+)"/)?.[1], t = a.match(/\bt="(\w+)"/)?.[1], s = a.match(/\bs="(\d+)"/)?.[1];
      const v = inn.match(/<v>([\s\S]*?)<\/v>/)?.[1];
      let verdi = "";
      if (t === "s") verdi = delte[+v] ?? "";
      else if (t === "inlineStr") verdi = xmlTekst(inn);
      else if (v != null) verdi = s != null && erDato(s) && /^\d+(\.\d+)?$/.test(v) ? excelDato(+v) : xmlTekst(v);
      rad[ref ? kolonne(ref) : rad.length] = verdi.trim();
    }
    if (rad.some((x) => x)) rader.push(Array.from(rad, (x) => x ?? ""));
    if (rader.length > 2e3) throw new Error("Arket har for mange rader.");
  }
  return rader;
}
function tekstTilRader(tekst2) {
  const t = String(tekst2 ?? "").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const skille = t.includes("	") ? "	" : t.includes(";") ? ";" : ",";
  const rader = [];
  let rad = [], celle = "", iSitat = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (iSitat) {
      if (c === '"' && t[i + 1] === '"') {
        celle += '"';
        i++;
      } else if (c === '"') iSitat = false;
      else celle += c;
    } else if (c === '"' && celle === "") iSitat = true;
    else if (c === skille) {
      rad.push(celle.trim());
      celle = "";
    } else if (c === "\n") {
      rad.push(celle.trim());
      if (rad.some((x) => x)) rader.push(rad);
      rad = [];
      celle = "";
    } else celle += c;
  }
  rad.push(celle.trim());
  if (rad.some((x) => x)) rader.push(rad);
  return rader;
}
var sifre = (s) => String(s).replace(/[\s.\u00A0]/g, "");
var gyldigDato = (y, m, d) => {
  const x = new Date(Date.UTC(y, m - 1, d));
  return x.getUTCFullYear() === y && x.getUTCMonth() === m - 1 && x.getUTCDate() === d;
};
var iso4 = (y, m, d) => `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
function lesDato(s) {
  const t = String(s ?? "").trim();
  let m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return gyldigDato(+m[1], +m[2], +m[3]) ? iso4(+m[1], +m[2], +m[3]) : null;
  m = t.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  if (m) return gyldigDato(+m[3], +m[2], +m[1]) ? iso4(+m[3], +m[2], +m[1]) : null;
  return null;
}
function fodselsdatoFraNummer(nr) {
  const s = sifre(nr);
  if (!/^\d{11}$/.test(s)) return null;
  let d = +s.slice(0, 2);
  const m0 = +s.slice(2, 4), yy = +s.slice(4, 6), ind = +s.slice(6, 9);
  if (d > 40) d -= 40;
  const m = m0 > 80 ? m0 - 80 : m0 > 40 ? m0 - 40 : m0;
  let aar = null;
  if (ind <= 499) aar = 1900 + yy;
  else if (ind <= 749 && yy >= 54) aar = 1800 + yy;
  else if (yy <= 39) aar = 2e3 + yy;
  else if (ind >= 900) aar = 1900 + yy;
  return aar && gyldigDato(aar, m, d) ? iso4(aar, m, d) : null;
}
var FELT = [
  ["navn", /^(navn|aksjon[æa]r|eier|aksjeeier|name)/i],
  ["fodt", /(f[øo]dsels|f[øo]dt|fnr|person\s*-?\s*n|birth)/i],
  ["orgnr", /(org\.?\s*nr|organisasjons|orgnummer)/i],
  ["antall", /(antall|aksjer|beholdning|shares)/i],
  ["ervervet", /(ervervet|ervervs|eier siden|kj[øo]pt|anskaff)/i]
];
function tolkAksjonaerliste(rader) {
  const ut = { rader: [], feil: [] };
  if (!rader?.length) return ut;
  const hode = rader[0].map((c) => FELT.find(([, re]) => re.test(c))?.[0] ?? null);
  const harHode = hode.filter(Boolean).length >= 2 && !rader[0].some((c) => /^\d[\d\s.]*$/.test(c) && sifre(c).length > 0);
  const start2 = harHode ? 1 : 0;
  for (let i = start2; i < rader.length; i++) {
    const rad = rader[i], linje2 = i + 1, a = { linje: linje2 };
    const sett = (felt, verdi) => {
      if (a[felt] == null && verdi != null && verdi !== "") a[felt] = verdi;
    };
    rad.forEach((celle, k) => {
      const c = String(celle ?? "").trim();
      if (!c) return;
      const s = sifre(c), tall4 = /^\d[\d\s.\u00A0]*$/.test(c);
      const felt = harHode ? hode[k] : null;
      if (felt === "navn") return sett("navn", c);
      if (felt === "orgnr") return sett("orgnr", s);
      if (felt === "antall") return sett("antall", s.length >= 10 ? "ugyldig" : s.replace(/,0+$/, ""));
      if (felt === "ervervet") return sett("ervervet", lesDato(c) ?? c);
      if (felt === "fodt") return sett("fodselsdato", lesDato(c) ?? fodselsdatoFraNummer(c) ?? (/^\d{9}$/.test(s) ? null : c)) ?? (/^\d{9}$/.test(s) && sett("orgnr", s));
      const d = lesDato(c);
      if (d) return a.fodselsdato == null && a.orgnr == null ? sett("fodselsdato", d) : sett("ervervet", d);
      if (tall4 && (s.length === 11 || s.length === 10)) {
        const f = fodselsdatoFraNummer(s.padStart(11, "0"));
        if (f) sett("fodselsdato", f);
        else a.nummerfeil = true;
        return;
      }
      if (tall4 && s.length === 9 && a.orgnr == null && a.fodselsdato == null) return sett("orgnr", s);
      if (tall4 && harHode && hode.includes("antall")) return;
      if (tall4) return sett("antall", s);
      return sett("navn", c);
    });
    if (!a.navn && a.antall == null) continue;
    if (/^(sum|totalt?|i alt)\b/i.test(a.navn ?? "")) continue;
    const mangler2 = [];
    if (a.nummerfeil) mangler2.push("et tall med ti eller elleve sifre ser ut som et f\xF8dselsnummer, men gir ingen gyldig dato");
    if (!a.navn) mangler2.push("navn mangler");
    if (a.antall == null || !/^\d+$/.test(a.antall) || +a.antall < 1) mangler2.push("antall aksjer mangler eller er ikke et helt tall");
    if (a.orgnr != null && !/^\d{9}$/.test(a.orgnr)) mangler2.push("organisasjonsnummeret m\xE5 ha ni sifre");
    if (a.orgnr == null && (a.fodselsdato == null || !/^\d{4}-\d{2}-\d{2}$/.test(a.fodselsdato))) mangler2.push("f\xF8dselsdato (med fire sifre i \xE5rstallet) eller organisasjonsnummer mangler");
    if (a.ervervet != null && !/^\d{4}-\d{2}-\d{2}$/.test(a.ervervet)) mangler2.push("ervervsdatoen er ikke en dato");
    if (mangler2.length) ut.feil.push({ linje: linje2, tekst: `${a.navn ? `${a.navn}: ` : ""}${mangler2.join(", ")}` });
    else ut.rader.push({ linje: linje2, navn: a.navn, ...a.orgnr != null ? { orgnr: a.orgnr } : { fodselsdato: a.fodselsdato }, antall: +a.antall, ...a.ervervet ? { ervervet: a.ervervet } : {} });
  }
  return ut;
}

// src/brreg.mjs
var ROLLEKODE = {
  LEDE: "styreleder",
  DAGL: "daglig_leder",
  NEST: "styremedlem",
  // nestleder er styremedlem med samme rettigheter i portalen
  MEDL: "styremedlem",
  VARA: "varamedlem",
  REVI: "revisor",
  REGN: "regnskapsforer"
};
function tolkEnhet(e2) {
  if (!e2 || !e2.organisasjonsnummer) throw new Error("Svaret fra Enhetsregisteret mangler organisasjonsnummer");
  const k = e2.kapital ?? {};
  return {
    orgnr: e2.organisasjonsnummer,
    navn: e2.navn,
    organisasjonsform: e2.organisasjonsform?.kode ?? null,
    aksjekapital: k.belop != null ? Number(k.belop) : null,
    antall_aksjer: k.antallAksjer != null ? Number(k.antallAksjer) : null,
    vedtektsdato: e2.vedtektsdato ?? null,
    stiftelsesdato: e2.stiftelsesdato ?? null,
    siste_arsregnskap: e2.sisteInnsendteAarsregnskap != null ? Number(e2.sisteInnsendteAarsregnskap) : null,
    konkurs: Boolean(e2.konkurs),
    under_avvikling: Boolean(e2.underAvvikling || e2.underTvangsavviklingEllerTvangsopplosning),
    slettet: Boolean(e2.slettedato)
  };
}
function tolkRoller(svar) {
  const ut = [];
  for (const gruppe of svar?.rollegrupper ?? []) {
    for (const r of gruppe.roller ?? []) {
      const type = ROLLEKODE[r.type?.kode];
      if (!type || r.fratraadt || r.avregistrert) continue;
      if (r.person) {
        if (r.person.erDoed) continue;
        const n = r.person.navn ?? {};
        const navn = [n.fornavn, n.mellomnavn, n.etternavn].filter(Boolean).join(" ");
        ut.push({ type, navn, fodselsdato: r.person.fodselsdato ?? null });
      } else if (r.enhet) {
        const navn = Array.isArray(r.enhet.navn) ? r.enhet.navn.join(" ") : r.enhet.navn;
        ut.push({ type, enhet_orgnr: r.enhet.organisasjonsnummer, enhet_navn: navn });
      }
    }
  }
  return ut;
}

// src/bankid.mjs
var BankidFeil = class extends Error {
  constructor(melding, kode) {
    super(melding);
    this.name = "BankidFeil";
    this.kode = kode;
  }
};
var ACR = { bankid: "urn:grn:authn:no:bankid", biometri: "urn:grn:authn:no:bankid:substantial" };
var b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
var fraB64url = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")), (c) => c.charCodeAt(0));
var tekst = (bytes) => new TextDecoder().decode(bytes);
function tilfeldig(antallBytes = 32, krypto = globalThis.crypto) {
  return b64url(krypto.getRandomValues(new Uint8Array(antallBytes)));
}
async function utfordring(verifiserer, krypto = globalThis.crypto) {
  return b64url(await krypto.subtle.digest("SHA-256", new TextEncoder().encode(verifiserer)));
}
function lagBankid({ domene, klientId, redirect, hent = globalThis.fetch, krypto = globalThis.crypto, na = () => Date.now() }) {
  if (!/^[a-z0-9.-]+$/.test(domene ?? "")) throw new BankidFeil("Ugyldig domene", "oppsett");
  if (!klientId || !redirect) throw new BankidFeil("Klient-ID og returadresse m\xE5 v\xE6re satt", "oppsett");
  const utsteder = `https://${domene}`;
  let oppslag = null, nokler = null;
  const json = async (url, init) => {
    const svar = await hent(url, init);
    const kropp = await svar.json().catch(() => null);
    if (!svar.ok) throw new BankidFeil(kropp?.error_description ?? kropp?.error ?? `Feil fra innloggingstjenesten (${svar.status})`, kropp?.error ?? "tjeneste");
    return kropp;
  };
  const hentOppslag = async () => {
    if (!oppslag) {
      oppslag = await json(`${utsteder}/.well-known/openid-configuration`);
      for (const felt of ["authorization_endpoint", "token_endpoint", "jwks_uri"]) {
        if (new URL(oppslag[felt]).host !== domene) {
          oppslag = null;
          throw new BankidFeil(`Uventet adresse for ${felt}`, "oppsett");
        }
      }
    }
    return oppslag;
  };
  return {
    // Første steg: lager det som må huskes til brukeren kommer tilbake, og adressen brukeren sendes til.
    async start({ acr = ACR.bankid } = {}) {
      const o = await hentOppslag();
      const husk = { verifiserer: tilfeldig(48, krypto), state: tilfeldig(16, krypto), nonce: tilfeldig(16, krypto) };
      const url = new URL(o.authorization_endpoint);
      for (const [k, v] of Object.entries({
        response_type: "code",
        response_mode: "query",
        client_id: klientId,
        redirect_uri: redirect,
        scope: "openid",
        acr_values: acr,
        state: husk.state,
        nonce: husk.nonce,
        code_challenge: await utfordring(husk.verifiserer, krypto),
        code_challenge_method: "S256"
      })) url.searchParams.set(k, v);
      return { url: url.href, husk };
    },
    // Andre steg: brukeren er tilbake med ?code=…&state=…. Returnerer kontrollerte opplysninger om den innloggede.
    async fullfor({ sok, husk }) {
      const p = new URLSearchParams(sok);
      if (p.get("error")) throw new BankidFeil(p.get("error_description") ?? p.get("error"), p.get("error"));
      if (!husk?.state || p.get("state") !== husk.state) throw new BankidFeil("Innloggingen h\xF8rer ikke til denne nettleser\xF8kten", "state");
      if (!p.get("code")) throw new BankidFeil("Mangler kode fra innloggingstjenesten", "kode");
      const o = await hentOppslag();
      const svar = await json(o.token_endpoint, {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ grant_type: "authorization_code", code: p.get("code"), redirect_uri: redirect, client_id: klientId, code_verifier: husk.verifiserer })
      });
      if (!svar?.id_token) throw new BankidFeil("Fikk ikke ID-token", "token");
      return this.kontroller(svar.id_token, husk.nonce);
    },
    async kontroller(idToken, nonce) {
      const deler = String(idToken).split(".");
      if (deler.length !== 3) throw new BankidFeil("ID-tokenet har feil form", "token");
      let hode, krav;
      try {
        hode = JSON.parse(tekst(fraB64url(deler[0])));
        krav = JSON.parse(tekst(fraB64url(deler[1])));
      } catch {
        throw new BankidFeil("ID-tokenet kan ikke leses", "token");
      }
      if (hode.alg !== "RS256") throw new BankidFeil("ID-tokenet er signert med en algoritme vi ikke godtar", "signatur");
      const o = await hentOppslag();
      const finn = async () => (nokler ??= (await json(o.jwks_uri)).keys ?? []).find((n) => n.kid === hode.kid && n.kty === "RSA");
      let jwk = await finn();
      if (!jwk) {
        nokler = null;
        jwk = await finn();
      }
      if (!jwk) throw new BankidFeil("Fant ikke n\xF8kkelen ID-tokenet er signert med", "signatur");
      const nokkel = await krypto.subtle.importKey("jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: "RS256", ext: true }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
      const gyldig = await krypto.subtle.verify("RSASSA-PKCS1-v1_5", nokkel, fraB64url(deler[2]), new TextEncoder().encode(`${deler[0]}.${deler[1]}`));
      if (!gyldig) throw new BankidFeil("Signaturen p\xE5 ID-tokenet stemmer ikke", "signatur");
      if (krav.iss !== o.issuer || o.issuer !== utsteder) throw new BankidFeil("ID-tokenet kommer fra feil utsteder", "utsteder");
      if (![].concat(krav.aud).includes(klientId)) throw new BankidFeil("ID-tokenet er utstedt til en annen applikasjon", "mottaker");
      if (!nonce || krav.nonce !== nonce) throw new BankidFeil("ID-tokenet h\xF8rer ikke til denne innloggingen", "nonce");
      const sek = na() / 1e3;
      if (!(krav.exp > sek - 60)) throw new BankidFeil("ID-tokenet er utl\xF8pt", "utlopt");
      if (krav.nbf && krav.nbf > sek + 60) throw new BankidFeil("ID-tokenet er ikke gyldig enn\xE5", "utlopt");
      return person(krav);
    }
  };
}
function person(krav) {
  const dato3 = krav.birthdate ?? krav.dateofbirth ?? null;
  return {
    id: krav.uniqueuserid ?? krav.sub ?? null,
    navn: krav.name ?? [krav.given_name, krav.family_name].filter(Boolean).join(" ") ?? null,
    fodselsdato: /^\d{4}-\d{2}-\d{2}$/.test(dato3 ?? "") ? dato3 : null,
    niva: krav.acr ?? krav.authenticationtype ?? null,
    land: krav.country ?? null
  };
}

// app/src/live.js
var UNNTAK = { for_utbytte: { belop: "p_belop_per_aksje" }, gi_fullmakt: { orgnr: "p_byra_orgnr" } };
var parametre = (navn, args = {}) => Object.fromEntries((RPC[navn]?.args ?? []).map((a) => [UNNTAK[navn]?.[a] ?? `p_${a}`, args[a] ?? null]));
function lagLiveApp({ url, nokkel, hent = (...a) => fetch(...a), lager: lager2 = sessionStorage, opphav = location.origin }) {
  const les = () => {
    try {
      return JSON.parse(lager2.getItem("okt") ?? "null");
    } catch {
      return null;
    }
  };
  const skriv = (okt) => {
    if (okt) lager2.setItem("okt", JSON.stringify(okt));
    else lager2.removeItem("okt");
  };
  const hode = (token) => ({ apikey: nokkel, authorization: `Bearer ${token ?? nokkel}`, "content-type": "application/json" });
  const feil = async (svar) => {
    const k = await svar.json().catch(() => null);
    return new Error(k?.feil ?? k?.message ?? k?.error_description ?? `Feil fra tjeneren (${svar.status})`);
  };
  async function forny() {
    const okt = les();
    if (!okt?.refresh_token) return null;
    const svar = await hent(`${url}/auth/v1/token?grant_type=refresh_token`, { method: "POST", headers: hode(), body: JSON.stringify({ refresh_token: okt.refresh_token }) });
    if (!svar.ok) {
      skriv(null);
      return null;
    }
    const ny = await svar.json();
    const neste = { ...okt, access_token: ny.access_token, refresh_token: ny.refresh_token, expires_at: ny.expires_at };
    skriv(neste);
    return neste;
  }
  async function medOkt(kall) {
    let okt = les();
    if (!okt) throw new Error("Du er ikke innlogget");
    if (okt.expires_at && okt.expires_at * 1e3 < Date.now() + 3e4) okt = await forny();
    if (!okt) throw new Error("\xD8kten er utl\xF8pt. Logg inn p\xE5 nytt.");
    let svar = await kall(okt.access_token);
    if (svar.status === 401) {
      okt = await forny();
      if (!okt) throw new Error("\xD8kten er utl\xF8pt. Logg inn p\xE5 nytt.");
      svar = await kall(okt.access_token);
    }
    if (!svar.ok) throw await feil(svar);
    return svar.status === 204 ? null : svar.json();
  }
  const funksjon = (navn, kropp, token) => hent(`${url}/functions/v1/${navn}`, { method: "POST", headers: { ...hode(token), origin: opphav }, body: JSON.stringify(kropp) });
  return {
    live: true,
    okt: les,
    loggUt: () => skriv(null),
    testpersoner: async () => [],
    // Fullfører BankID-innloggingen på tjeneren og lagrer økten i denne fanen.
    async loggInn({ kode, verifiserer, nonce, redirect }) {
      const svar = await funksjon("bankid-innlogging", { kode, verifiserer, nonce, redirect });
      if (!svar.ok) throw await feil(svar);
      const okt = await svar.json();
      skriv(okt);
      return okt;
    },
    leggTilSelskap: (orgnr5) => medOkt((token) => funksjon("hent-selskap", { orgnr: orgnr5 }, token)),
    // AI-tolkeren. Finnes ikke funksjonen på tjeneren, eller mangler den nøkkel, er tolkeren ikke slått på.
    async tolkDokument(selskap2, fil) {
      const av = () => Object.assign(new Error("AI-tolkeren er ikke sl\xE5tt p\xE5 enn\xE5."), { kode: "ikke_slatt_pa" });
      let okt = les();
      if (!okt) throw new Error("Du er ikke innlogget");
      if (okt.expires_at && okt.expires_at * 1e3 < Date.now() + 3e4) okt = await forny();
      if (!okt) throw new Error("\xD8kten er utl\xF8pt. Logg inn p\xE5 nytt.");
      const svar = await funksjon("tolk-dokument", { selskap: selskap2, fil }, okt.access_token);
      if (svar.status === 404) throw av();
      const k = await svar.json().catch(() => null);
      if (k?.kode === "ikke_slatt_pa") throw av();
      if (!svar.ok || !k?.felt) throw new Error(k?.feil ?? "Dokumentet kunne ikke tolkes");
      return k.felt;
    },
    som() {
      return {
        rpc: (navn, args = {}) => {
          if (!RPC[navn]) return Promise.reject(new Error(`Ukjent kall: ${navn}`));
          return medOkt((token) => hent(`${url}/rest/v1/rpc/${navn}`, { method: "POST", headers: hode(token), body: JSON.stringify(parametre(navn, args)) }));
        }
      };
    }
  };
}

// supabase/migrations/0001_grunnmodell.sql
var grunnmodell_default = "-- Styreportalen.ai: grunnmodell og tilgangsregler\n-- Prinsipp: \xE5 se og \xE5 sende er to ulike rettigheter. Bare styreleder, daglig leder\n-- eller et byr\xE5 med signert fullmakt kan bekrefte en innsending, og rollene m\xE5 v\xE6re\n-- hentet fra Br\xF8nn\xF8ysund like f\xF8r bekreftelsen.\n\ncreate extension if not exists btree_gist;\n\ncreate type rolle_type as enum ('styreleder','daglig_leder','styremedlem','varamedlem','revisor','regnskapsforer');\ncreate type tilgang_niva as enum ('leser','signerer','administrator');\ncreate type tilgang_grunnlag as enum ('invitasjon','foresporsel');\ncreate type tilgang_status as enum ('venter','aktiv','avslatt','trukket');\ncreate type hendelse_type as enum ('stiftelse','overdragelse','kapitalforhoyelse','kapitalnedsettelse','splitt','utbytte');\ncreate type dokument_status as enum ('utkast','til_signering','signert','arkivert');\ncreate type forslag_type as enum ('aksjonaerregisteroppgave','registermelding','protokoll','arsregnskap');\ncreate type forslag_status as enum ('mangler_opplysninger','klar_til_kontroll','venter_pa_kunde','bekreftet','sendt','levert');\n\ncreate table person (\n  id uuid primary key default gen_random_uuid(),\n  auth_user_id uuid unique,\n  navn text not null,\n  fodselsdato date,\n  fnr_kryptert bytea,            -- f\xF8dselsnummer lagres aldri i klartekst\n  epost text,\n  mobil text,\n  opprettet timestamptz not null default now()\n);\n\ncreate table selskap (\n  id uuid primary key default gen_random_uuid(),\n  orgnr text not null unique check (orgnr ~ '^[0-9]{9}$'),\n  navn text not null,\n  aksjekapital numeric(16,2),\n  antall_aksjer bigint,\n  palydende numeric(16,4),\n  vedtektsdato date,\n  signaturbestemmelse text,\n  kreves_bekreftelser int not null default 1 check (kreves_bekreftelser between 1 and 5),\n  brreg_hentet timestamptz,       -- siste gang selskap og roller ble hentet fra Br\xF8nn\xF8ysund\n  opprettet timestamptz not null default now()\n);\n\ncreate table rolle (\n  id uuid primary key default gen_random_uuid(),\n  selskap_id uuid not null references selskap on delete cascade,\n  person_id uuid not null references person on delete cascade,\n  type rolle_type not null,\n  gyldig_fra date,\n  gyldig_til date,                -- settes n\xE5r rollen ikke lenger st\xE5r i registeret\n  unique (selskap_id, person_id, type)\n);\n\ncreate table tilgang (\n  id uuid primary key default gen_random_uuid(),\n  selskap_id uuid not null references selskap on delete cascade,\n  person_id uuid not null references person on delete cascade,\n  niva tilgang_niva not null default 'leser',\n  grunnlag tilgang_grunnlag not null,\n  status tilgang_status not null default 'venter',\n  godkjent_av uuid references person,\n  godkjent_tid timestamptz,\n  opprettet timestamptz not null default now(),\n  unique (selskap_id, person_id)\n);\n\ncreate table byra (\n  id uuid primary key default gen_random_uuid(),\n  orgnr text not null unique check (orgnr ~ '^[0-9]{9}$'),\n  navn text not null\n);\n\ncreate table byra_medarbeider (\n  byra_id uuid not null references byra on delete cascade,\n  person_id uuid not null references person on delete cascade,\n  primary key (byra_id, person_id)\n);\n\ncreate table fullmakt (\n  id uuid primary key default gen_random_uuid(),\n  selskap_id uuid not null references selskap on delete cascade,\n  byra_id uuid not null references byra on delete cascade,\n  omfang forslag_type[] not null check (cardinality(omfang) > 0),\n  signert_av uuid not null references person,\n  signert_tid timestamptz not null default now(),\n  gyldig_til date,\n  trukket_tid timestamptz\n);\n\ncreate table aksjeklasse (\n  id uuid primary key default gen_random_uuid(),\n  selskap_id uuid not null references selskap on delete cascade,\n  navn text not null default 'Ordin\xE6re aksjer',\n  unique (selskap_id, navn)\n);\n\ncreate table aksjonaer (\n  id uuid primary key default gen_random_uuid(),\n  selskap_id uuid not null references selskap on delete cascade,\n  person_id uuid references person,\n  eier_orgnr text check (eier_orgnr ~ '^[0-9]{9}$'),\n  navn text not null,\n  check (person_id is not null or eier_orgnr is not null)\n);\n\ncreate table aksjepost (\n  id uuid primary key default gen_random_uuid(),\n  selskap_id uuid not null references selskap on delete cascade,\n  klasse_id uuid not null references aksjeklasse on delete cascade,\n  aksjonaer_id uuid not null references aksjonaer on delete cascade,\n  fra_nr bigint not null check (fra_nr >= 1),\n  til_nr bigint not null,\n  ervervet date not null,\n  avhendet date,\n  check (til_nr >= fra_nr),\n  -- ett aksjenummer kan bare ha \xE9n eier om gangen\n  exclude using gist (klasse_id with =, int8range(fra_nr, til_nr, '[]') with &&) where (avhendet is null)\n);\n\ncreate table dokument (\n  id uuid primary key default gen_random_uuid(),\n  selskap_id uuid not null references selskap on delete cascade,\n  type text not null,\n  tittel text not null,\n  status dokument_status not null default 'utkast',\n  innhold text,\n  kravsjekk jsonb,\n  opprettet_av uuid references person,\n  opprettet timestamptz not null default now()\n);\n\ncreate table signatur (\n  id uuid primary key default gen_random_uuid(),\n  dokument_id uuid not null references dokument on delete cascade,\n  person_id uuid not null references person,\n  signert_tid timestamptz not null default now(),\n  metode text not null default 'bankid',\n  unique (dokument_id, person_id)\n);\n\ncreate table hendelse (\n  id uuid primary key default gen_random_uuid(),\n  selskap_id uuid not null references selskap on delete cascade,\n  type hendelse_type not null,\n  dato date not null,\n  data jsonb not null default '{}',\n  dokument_id uuid references dokument\n);\n\ncreate table forslag (\n  id uuid primary key default gen_random_uuid(),\n  selskap_id uuid not null references selskap on delete cascade,\n  type forslag_type not null,\n  periode text,\n  status forslag_status not null default 'klar_til_kontroll',\n  data jsonb not null default '{}',\n  frist date,\n  opprettet timestamptz not null default now()\n);\n\ncreate table bekreftelse (\n  id uuid primary key default gen_random_uuid(),\n  forslag_id uuid not null references forslag on delete cascade,\n  person_id uuid not null references person,\n  tid timestamptz not null default now(),\n  rolle_sjekket_tid timestamptz not null,\n  unique (forslag_id, person_id)\n);\n\ncreate table frist (\n  id uuid primary key default gen_random_uuid(),\n  selskap_id uuid not null references selskap on delete cascade,\n  type forslag_type not null,\n  dato date not null,\n  ansvarlig uuid references person,\n  stedfortreder uuid references person,\n  forhandsbekreftelse boolean not null default false,\n  levert_tid timestamptz\n);\n\ncreate table varsel (\n  id uuid primary key default gen_random_uuid(),\n  frist_id uuid not null references frist on delete cascade,\n  person_id uuid not null references person,\n  kanal text not null check (kanal in ('epost','sms')),\n  planlagt timestamptz not null,\n  sendt timestamptz\n);\n\ncreate table logg (\n  id bigint generated always as identity primary key,\n  selskap_id uuid references selskap on delete cascade,\n  person_id uuid references person,\n  handling text not null,\n  detaljer jsonb not null default '{}',\n  tid timestamptz not null default now()\n);\n\ncreate index on rolle (person_id) where gyldig_til is null;\ncreate index on tilgang (person_id) where status = 'aktiv';\ncreate index on aksjepost (selskap_id) where avhendet is null;\ncreate index on forslag (selskap_id, status);\ncreate index on frist (dato) where levert_tid is null;\n\n-- ---------- Hjelpefunksjoner ----------\n\ncreate function min_person_id() returns uuid\nlanguage sql stable security definer set search_path = public as $$\n  select id from person where auth_user_id = auth.uid()\n$$;\n\ncreate function er_admin(p_selskap uuid) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select exists (\n    select 1 from rolle\n    where selskap_id = p_selskap and person_id = min_person_id()\n      and type in ('styreleder','daglig_leder') and gyldig_til is null)\n$$;\n\ncreate function har_fullmakt(p_selskap uuid, p_oppgave forslag_type default null) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select exists (\n    select 1 from fullmakt f\n    join byra_medarbeider m on m.byra_id = f.byra_id\n    where f.selskap_id = p_selskap and m.person_id = min_person_id()\n      and f.trukket_tid is null\n      and (f.gyldig_til is null or f.gyldig_til >= current_date)\n      and (p_oppgave is null or p_oppgave = any (f.omfang)))\n$$;\n\ncreate function har_tilgang(p_selskap uuid) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select exists (select 1 from rolle where selskap_id = p_selskap and person_id = min_person_id() and gyldig_til is null)\n      or exists (select 1 from tilgang where selskap_id = p_selskap and person_id = min_person_id() and status = 'aktiv')\n      or har_fullmakt(p_selskap)\n$$;\n\ncreate function kan_redigere(p_selskap uuid) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select er_admin(p_selskap) or har_fullmakt(p_selskap)\n$$;\n\ncreate function kan_sende(p_selskap uuid, p_oppgave forslag_type) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select er_admin(p_selskap) or har_fullmakt(p_selskap, p_oppgave)\n$$;\n\n-- ---------- Bekreftelse: siste kontroll f\xF8r noe kan sendes ----------\n\ncreate function bekreftelse_kontroll() returns trigger\nlanguage plpgsql security definer set search_path = public as $$\ndeclare\n  f forslag;\n  s selskap;\n  antall int;\nbegin\n  select * into f from forslag where id = new.forslag_id;\n  select * into s from selskap where id = f.selskap_id;\n  new.person_id := min_person_id();\n  if new.person_id is null then\n    raise exception 'Ikke innlogget';\n  end if;\n  if f.status not in ('klar_til_kontroll','venter_pa_kunde') then\n    raise exception 'Forslaget kan ikke bekreftes i status %', f.status;\n  end if;\n  if not kan_sende(f.selskap_id, f.type) then\n    raise exception 'Du har ikke myndighet til \xE5 bekrefte for %', s.navn;\n  end if;\n  if s.brreg_hentet is null or s.brreg_hentet < now() - interval '15 minutes' then\n    raise exception 'Roller m\xE5 hentes p\xE5 nytt fra Br\xF8nn\xF8ysund f\xF8r bekreftelse';\n  end if;\n  new.tid := now();\n  new.rolle_sjekket_tid := s.brreg_hentet;\n  insert into logg (selskap_id, person_id, handling, detaljer)\n  values (f.selskap_id, new.person_id, 'bekreftet_forslag', jsonb_build_object('forslag', f.id, 'type', f.type, 'periode', f.periode));\n  select count(*) + 1 into antall from bekreftelse where forslag_id = f.id;\n  if antall >= s.kreves_bekreftelser then\n    update forslag set status = 'bekreftet' where id = f.id;\n  end if;\n  return new;\nend $$;\n\ncreate trigger bekreftelse_kontroll before insert on bekreftelse\nfor each row execute function bekreftelse_kontroll();\n\ncreate function logg_er_endelig() returns trigger language plpgsql as $$\nbegin raise exception 'Loggen kan ikke endres'; end $$;\ncreate trigger logg_er_endelig before update or delete on logg\nfor each row execute function logg_er_endelig();\n\n-- ---------- Radniv\xE5sikkerhet ----------\n\nalter table person enable row level security;\nalter table selskap enable row level security;\nalter table rolle enable row level security;\nalter table tilgang enable row level security;\nalter table byra enable row level security;\nalter table byra_medarbeider enable row level security;\nalter table fullmakt enable row level security;\nalter table aksjeklasse enable row level security;\nalter table aksjonaer enable row level security;\nalter table aksjepost enable row level security;\nalter table dokument enable row level security;\nalter table signatur enable row level security;\nalter table hendelse enable row level security;\nalter table forslag enable row level security;\nalter table bekreftelse enable row level security;\nalter table frist enable row level security;\nalter table varsel enable row level security;\nalter table logg enable row level security;\n\n-- Selskap, roller og register: lesing for dem med tilgang. Skriving skjer bare fra serveren (Br\xF8nn\xF8ysund-synk).\ncreate policy les on selskap for select to authenticated using (har_tilgang(id));\ncreate policy les on rolle for select to authenticated using (har_tilgang(selskap_id));\ncreate policy les on person for select to authenticated using (\n  auth_user_id = auth.uid()\n  or exists (select 1 from rolle r where r.person_id = person.id and har_tilgang(r.selskap_id)));\n\n-- Tilgang: alle kan be om tilgang for seg selv, bare administrator kan godkjenne.\ncreate policy les on tilgang for select to authenticated using (person_id = min_person_id() or er_admin(selskap_id));\ncreate policy be_om on tilgang for insert to authenticated with check (\n  person_id = min_person_id() and status = 'venter' and grunnlag = 'foresporsel' and niva = 'leser' and godkjent_av is null);\ncreate policy inviter on tilgang for insert to authenticated with check (er_admin(selskap_id) and grunnlag = 'invitasjon');\ncreate policy godkjenn on tilgang for update to authenticated using (er_admin(selskap_id)) with check (er_admin(selskap_id));\n\n-- Byr\xE5 og fullmakt: bare en med myndighet i selskapet kan gi eller trekke fullmakt.\ncreate policy les on byra for select to authenticated using (\n  exists (select 1 from byra_medarbeider m where m.byra_id = byra.id and m.person_id = min_person_id())\n  or exists (select 1 from fullmakt f where f.byra_id = byra.id and har_tilgang(f.selskap_id)));\ncreate policy les on byra_medarbeider for select to authenticated using (person_id = min_person_id());\ncreate policy les on fullmakt for select to authenticated using (\n  har_tilgang(selskap_id)\n  or exists (select 1 from byra_medarbeider m where m.byra_id = fullmakt.byra_id and m.person_id = min_person_id()));\ncreate policy gi on fullmakt for insert to authenticated with check (er_admin(selskap_id) and signert_av = min_person_id());\ncreate policy trekk on fullmakt for update to authenticated using (er_admin(selskap_id)) with check (er_admin(selskap_id));\n\n-- Selskapets innhold: lese med tilgang, endre med myndighet eller fullmakt.\ncreate policy les on aksjeklasse for select to authenticated using (har_tilgang(selskap_id));\ncreate policy endre on aksjeklasse for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));\ncreate policy les on aksjonaer for select to authenticated using (har_tilgang(selskap_id));\ncreate policy endre on aksjonaer for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));\ncreate policy les on aksjepost for select to authenticated using (har_tilgang(selskap_id));\ncreate policy endre on aksjepost for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));\ncreate policy les on hendelse for select to authenticated using (har_tilgang(selskap_id));\ncreate policy endre on hendelse for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));\ncreate policy les on dokument for select to authenticated using (har_tilgang(selskap_id));\ncreate policy endre on dokument for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));\ncreate policy les on forslag for select to authenticated using (har_tilgang(selskap_id));\ncreate policy endre on forslag for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));\ncreate policy les on frist for select to authenticated using (har_tilgang(selskap_id));\ncreate policy endre on frist for all to authenticated using (er_admin(selskap_id)) with check (er_admin(selskap_id));\ncreate policy les on varsel for select to authenticated using (person_id = min_person_id());\n\n-- Signatur: man signerer bare for seg selv, og bare med rolle i selskapet.\ncreate policy les on signatur for select to authenticated using (\n  exists (select 1 from dokument d where d.id = signatur.dokument_id and har_tilgang(d.selskap_id)));\ncreate policy signer on signatur for insert to authenticated with check (\n  person_id = min_person_id()\n  and exists (select 1 from dokument d join rolle r on r.selskap_id = d.selskap_id\n              where d.id = signatur.dokument_id and d.status = 'til_signering'\n                and r.person_id = min_person_id() and r.gyldig_til is null));\n\n-- Bekreftelse: bare den som kan sende. Triggeren gj\xF8r kontrollen en gang til.\ncreate policy les on bekreftelse for select to authenticated using (\n  exists (select 1 from forslag f where f.id = bekreftelse.forslag_id and har_tilgang(f.selskap_id)));\ncreate policy bekreft on bekreftelse for insert to authenticated with check (\n  exists (select 1 from forslag f where f.id = bekreftelse.forslag_id and kan_sende(f.selskap_id, f.type)));\n\n-- Logg: bare administrator kan lese. Ingen kan skrive direkte.\ncreate policy les on logg for select to authenticated using (er_admin(selskap_id));\n";

// supabase/migrations/0002_status_sperre.sql
var status_sperre_default = `-- Status "bekreftet", "sendt" og "levert" kan bare settes av serveren eller via en gyldig bekreftelse,
-- aldri direkte av en innlogget bruker. Uten denne kunne et byr\xE5 med fullmakt for \xE9n oppgave
-- markere en annen oppgave som bekreftet.
create function forslag_status_sperre() returns trigger language plpgsql as $$
begin
  if new.status is distinct from old.status
     and (new.status in ('bekreftet','sendt','levert') or old.status in ('bekreftet','sendt','levert'))
     and current_user = 'authenticated' then
    raise exception 'Status % kan bare settes gjennom bekreftelse', new.status;
  end if;
  return new;
end $$;
create trigger forslag_status_sperre before update on forslag
for each row execute function forslag_status_sperre();

create function forslag_ny_sperre() returns trigger language plpgsql as $$
begin
  if new.status in ('bekreftet','sendt','levert') and current_user = 'authenticated' then
    raise exception 'Et nytt forslag kan ikke opprettes som %', new.status;
  end if;
  return new;
end $$;
create trigger forslag_ny_sperre before insert on forslag
for each row execute function forslag_ny_sperre();
`;

// supabase/migrations/0003_brreg.sql
var brreg_default = "-- Styreportalen: kobling mot Enhetsregisteret og automatiske rettigheter\n-- Selskap og roller hentes fra Br\xF8nn\xF8ysund og er eneste kilde til hvem som har myndighet.\n\nalter table selskap\n  add column stiftelsesdato date,\n  add column siste_arsregnskap int,            -- siste regnskaps\xE5r som er levert til Regnskapsregisteret\n  add column konkurs boolean not null default false,\n  add column under_avvikling boolean not null default false,\n  add column brreg_avvik jsonb not null default '[]';  -- avvik mellom registeret og portalen ved siste henting\n\n-- Revisor og regnskapsf\xF8rer er som regel foretak, ikke personer\nalter table rolle\n  alter column person_id drop not null,\n  add column enhet_orgnr text check (enhet_orgnr ~ '^[0-9]{9}$'),\n  add column enhet_navn text,\n  add constraint rolle_person_eller_enhet check ((person_id is null) <> (enhet_orgnr is null));\ncreate unique index rolle_enhet_unik on rolle (selskap_id, enhet_orgnr, type) where enhet_orgnr is not null;\n\n-- Hvilket niv\xE5 en rolle gir. Styreleder og daglig leder styrer selskapet i portalen,\n-- styremedlem kan signere, \xF8vrige roller kan lese.\ncreate function niva_for_rolle(p_type rolle_type) returns tilgang_niva\nlanguage sql immutable as $$\n  select case p_type\n    when 'styreleder' then 'administrator'\n    when 'daglig_leder' then 'administrator'\n    when 'styremedlem' then 'signerer'\n    else 'leser' end::tilgang_niva\n$$;\n\n-- Innlogget brukers niv\xE5 i et selskap: det h\xF8yeste av rolle i registeret og godkjent tilgang.\ncreate function mitt_niva(p_selskap uuid) returns tilgang_niva\nlanguage sql stable security definer set search_path = public as $$\n  select max(niva) from (\n    select niva_for_rolle(type) as niva from rolle\n      where selskap_id = p_selskap and person_id = min_person_id() and gyldig_til is null\n    union all\n    select niva from tilgang\n      where selskap_id = p_selskap and person_id = min_person_id() and status = 'aktiv'\n  ) n\n$$;\n\n-- Skriver ferdig tolkede data fra Enhetsregisteret inn i modellen, i \xE9n transaksjon.\n-- p_enhet:  {orgnr, navn, aksjekapital, antall_aksjer, vedtektsdato, stiftelsesdato, siste_arsregnskap, konkurs, under_avvikling}\n-- p_roller: [{type, navn, fodselsdato} | {type, enhet_orgnr, enhet_navn}]\n-- Kalles bare fra tjeneren (ikke av innloggede brukere).\ncreate function brreg_oppdater(p_enhet jsonb, p_roller jsonb) returns uuid\nlanguage plpgsql security definer set search_path = public as $$\ndeclare\n  v_selskap uuid;\n  v_gammel selskap;\n  v_avvik jsonb := '[]';\n  r jsonb;\n  v_person uuid;\n  v_sett uuid[] := '{}';\n  v_rolle uuid;\nbegin\n  if (p_enhet->>'orgnr') !~ '^[0-9]{9}$' then raise exception 'Ugyldig organisasjonsnummer'; end if;\n  select * into v_gammel from selskap where orgnr = p_enhet->>'orgnr';\n\n  -- Avvik: portalen har egne tall (aksjeeierbok, vedtekter) som ikke stemmer med registeret\n  if v_gammel.id is not null then\n    if v_gammel.aksjekapital is distinct from (p_enhet->>'aksjekapital')::numeric and v_gammel.aksjekapital is not null then\n      v_avvik := v_avvik || jsonb_build_object('felt','aksjekapital','portal',v_gammel.aksjekapital,'register',(p_enhet->>'aksjekapital')::numeric);\n    end if;\n    if v_gammel.antall_aksjer is distinct from (p_enhet->>'antall_aksjer')::bigint and v_gammel.antall_aksjer is not null then\n      v_avvik := v_avvik || jsonb_build_object('felt','antall_aksjer','portal',v_gammel.antall_aksjer,'register',(p_enhet->>'antall_aksjer')::bigint);\n    end if;\n    if v_gammel.vedtektsdato is distinct from (p_enhet->>'vedtektsdato')::date and v_gammel.vedtektsdato is not null then\n      v_avvik := v_avvik || jsonb_build_object('felt','vedtektsdato','portal',v_gammel.vedtektsdato,'register',(p_enhet->>'vedtektsdato')::date);\n    end if;\n  end if;\n\n  insert into selskap (orgnr, navn, aksjekapital, antall_aksjer, palydende, vedtektsdato, stiftelsesdato,\n                       siste_arsregnskap, konkurs, under_avvikling, brreg_hentet, brreg_avvik)\n  values (p_enhet->>'orgnr', p_enhet->>'navn', (p_enhet->>'aksjekapital')::numeric, (p_enhet->>'antall_aksjer')::bigint,\n          case when (p_enhet->>'antall_aksjer')::bigint > 0 then (p_enhet->>'aksjekapital')::numeric / (p_enhet->>'antall_aksjer')::bigint end,\n          (p_enhet->>'vedtektsdato')::date, (p_enhet->>'stiftelsesdato')::date, (p_enhet->>'siste_arsregnskap')::int,\n          coalesce((p_enhet->>'konkurs')::boolean, false), coalesce((p_enhet->>'under_avvikling')::boolean, false), now(), '[]')\n  on conflict (orgnr) do update set\n    navn = excluded.navn,\n    -- Registeret overstyrer ikke portalens tall n\xE5r de avviker: avviket vises til kunden, som avgj\xF8r.\n    aksjekapital = case when v_avvik = '[]' then excluded.aksjekapital else selskap.aksjekapital end,\n    antall_aksjer = case when v_avvik = '[]' then excluded.antall_aksjer else selskap.antall_aksjer end,\n    palydende = case when v_avvik = '[]' then excluded.palydende else selskap.palydende end,\n    vedtektsdato = case when v_avvik = '[]' then excluded.vedtektsdato else selskap.vedtektsdato end,\n    stiftelsesdato = excluded.stiftelsesdato,\n    siste_arsregnskap = excluded.siste_arsregnskap,\n    konkurs = excluded.konkurs,\n    under_avvikling = excluded.under_avvikling,\n    brreg_hentet = now(),\n    brreg_avvik = v_avvik\n  returning id into v_selskap;\n\n  for r in select * from jsonb_array_elements(p_roller) loop\n    if r ? 'enhet_orgnr' then\n      insert into rolle (selskap_id, enhet_orgnr, enhet_navn, type, gyldig_til)\n      values (v_selskap, r->>'enhet_orgnr', r->>'enhet_navn', (r->>'type')::rolle_type, null)\n      on conflict (selskap_id, enhet_orgnr, type) where enhet_orgnr is not null\n        do update set gyldig_til = null, enhet_navn = excluded.enhet_navn\n      returning id into v_rolle;\n    else\n      -- \xC5pne data gir bare navn og f\xF8dselsdato. En person uten f\xF8dselsdato kan ikke knyttes sikkert og hoppes over.\n      if r->>'fodselsdato' is null then continue; end if;\n      select id into v_person from person\n        where lower(navn) = lower(r->>'navn') and fodselsdato = (r->>'fodselsdato')::date\n        order by (auth_user_id is not null) desc, opprettet limit 1;\n      if v_person is null then\n        insert into person (navn, fodselsdato) values (r->>'navn', (r->>'fodselsdato')::date) returning id into v_person;\n      end if;\n      insert into rolle (selskap_id, person_id, type, gyldig_til)\n      values (v_selskap, v_person, (r->>'type')::rolle_type, null)\n      on conflict (selskap_id, person_id, type) do update set gyldig_til = null\n      returning id into v_rolle;\n    end if;\n    v_sett := v_sett || v_rolle;\n  end loop;\n\n  -- Roller som ikke lenger st\xE5r i registeret avsluttes. Da faller rettighetene bort med en gang.\n  update rolle set gyldig_til = current_date\n    where selskap_id = v_selskap and gyldig_til is null and not (id = any (v_sett));\n\n  insert into logg (selskap_id, handling, detaljer)\n  values (v_selskap, 'brreg_hentet', jsonb_build_object('roller', jsonb_array_length(p_roller), 'avvik', v_avvik));\n  return v_selskap;\nend $$;\n\n-- Knytter en nettopp innlogget bruker til personen som st\xE5r i registeret.\n-- Kalles bare fra tjeneren, etter at BankID har bekreftet navn og f\xF8dselsdato.\n-- Flere treff (samme navn og f\xF8dselsdato) gir ingen kobling: da m\xE5 f\xF8dselsnummer avgj\xF8re.\ncreate function knytt_innlogget(p_auth_user uuid, p_navn text, p_fodselsdato date) returns uuid\nlanguage plpgsql security definer set search_path = public as $$\ndeclare\n  v_person uuid;\n  v_antall int;\nbegin\n  select id into v_person from person where auth_user_id = p_auth_user;\n  if v_person is not null then return v_person; end if;\n  select count(*), (array_agg(id))[1] into v_antall, v_person from person\n    where auth_user_id is null and lower(navn) = lower(p_navn) and fodselsdato = p_fodselsdato;\n  if v_antall > 1 then raise exception 'Flere personer med samme navn og f\xF8dselsdato. M\xE5 avgj\xF8res med f\xF8dselsnummer.'; end if;\n  if v_antall = 1 then\n    update person set auth_user_id = p_auth_user where id = v_person;\n  else\n    insert into person (auth_user_id, navn, fodselsdato) values (p_auth_user, p_navn, p_fodselsdato) returning id into v_person;\n  end if;\n  insert into logg (person_id, handling) values (v_person, 'innlogget_knyttet');\n  return v_person;\nend $$;\n\n-- Supabase gir som standard alle roller rett til \xE5 kj\xF8re funksjoner i public. Disse to er bare for tjeneren.\nrevoke execute on function brreg_oppdater(jsonb, jsonb) from public;\nrevoke execute on function knytt_innlogget(uuid, text, date) from public;\ndo $$\ndeclare r text;\nbegin\n  foreach r in array array['anon','authenticated'] loop\n    if exists (select 1 from pg_roles where rolname = r) then\n      execute format('revoke execute on function brreg_oppdater(jsonb, jsonb) from %I', r);\n      execute format('revoke execute on function knytt_innlogget(uuid, text, date) from %I', r);\n    end if;\n  end loop;\nend $$;\n";

// supabase/migrations/0004_aksjeeierbok.sql
var aksjeeierbok_default = `-- Styreportalen: aksjeeierbok med aksjenummer, og forslag til aksjon\xE6rregisteroppgaven.
-- Aksjeeierboken endres bare gjennom funksjonene her, slik at hver endring blir en hendelse med historikk.

alter table aksjonaer add column adresse text, add column postnr text, add column poststed text;
-- ervervet = n\xE5r eieren fikk aksjene (inngangsverdi). gjelder_fra = n\xE5r denne raden begynte \xE5 gjelde i boken.
-- De er ulike n\xE5r en post deles ved delsalg: resten beholder ervervet, men raden gjelder fra salgsdatoen.
alter table aksjepost add column gjelder_fra date;
alter table hendelse add column opprettet timestamptz not null default now();
create unique index forslag_en_per_periode on forslag (selskap_id, type, periode) where periode is not null;

-- Innloggede m\xE5 ha myndighet eller fullmakt. Tjeneren (ikke rollen authenticated) slipper gjennom.
create function krev_redigering(p_selskap uuid) returns void
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is not null and not kan_redigere(p_selskap) then
    raise exception 'Du har ikke myndighet til \xE5 endre aksjeeierboken';
  end if;
end $$;

-- Finner eller oppretter en aksjon\xE6r. p_eier: {navn, fodselsdato} for person, {navn, orgnr} for selskap.
create function finn_aksjonaer(p_selskap uuid, p_eier jsonb) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_person uuid;
begin
  if p_eier ? 'aksjonaer_id' then
    select id into v_id from aksjonaer where id = (p_eier->>'aksjonaer_id')::uuid and selskap_id = p_selskap;
    if v_id is null then raise exception 'Aksjon\xE6ren finnes ikke i dette selskapet'; end if;
    return v_id;
  end if;
  if coalesce(p_eier->>'navn', '') = '' then raise exception 'Aksjon\xE6ren mangler navn'; end if;
  if p_eier ? 'orgnr' then
    select id into v_id from aksjonaer where selskap_id = p_selskap and eier_orgnr = p_eier->>'orgnr';
    if v_id is null then
      insert into aksjonaer (selskap_id, eier_orgnr, navn) values (p_selskap, p_eier->>'orgnr', p_eier->>'navn') returning id into v_id;
    end if;
    return v_id;
  end if;
  if p_eier->>'fodselsdato' is null then raise exception 'Aksjon\xE6ren % mangler f\xF8dselsdato eller organisasjonsnummer', p_eier->>'navn'; end if;
  select id into v_person from person
    where lower(navn) = lower(p_eier->>'navn') and fodselsdato = (p_eier->>'fodselsdato')::date
    order by (auth_user_id is not null) desc, opprettet limit 1;
  if v_person is null then
    insert into person (navn, fodselsdato) values (p_eier->>'navn', (p_eier->>'fodselsdato')::date) returning id into v_person;
  end if;
  select id into v_id from aksjonaer where selskap_id = p_selskap and person_id = v_person;
  if v_id is null then
    insert into aksjonaer (selskap_id, person_id, navn) values (p_selskap, v_person, p_eier->>'navn') returning id into v_id;
  end if;
  return v_id;
end $$;

create function aksje_klasse(p_selskap uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  select id into v_id from aksjeklasse where selskap_id = p_selskap order by navn limit 1;
  if v_id is null then insert into aksjeklasse (selskap_id) values (p_selskap) returning id into v_id; end if;
  return v_id;
end $$;

-- Stiftelse: f\xF8rste f\xF8ring. Aksjene nummereres fortl\xF8pende fra 1 i den rekkef\xF8lgen eierne st\xE5r.
-- p_eiere: [{navn, fodselsdato | orgnr, antall}], p_data: {palydende, overkurs_per_aksje}
create function aksje_stiftelse(p_selskap uuid, p_dato date, p_eiere jsonb, p_data jsonb default '{}') returns uuid
language plpgsql security definer set search_path = public as $$
declare e jsonb; v_klasse uuid; v_neste bigint := 1; v_antall bigint; v_hendelse uuid;
begin
  perform krev_redigering(p_selskap);
  if exists (select 1 from aksjepost where selskap_id = p_selskap) then raise exception 'Aksjeeierboken er allerede opprettet'; end if;
  v_klasse := aksje_klasse(p_selskap);
  for e in select * from jsonb_array_elements(p_eiere) loop
    v_antall := (e->>'antall')::bigint;
    if v_antall is null or v_antall < 1 then raise exception 'Antall aksjer m\xE5 v\xE6re minst 1'; end if;
    insert into aksjepost (selskap_id, klasse_id, aksjonaer_id, fra_nr, til_nr, ervervet)
    values (p_selskap, v_klasse, finn_aksjonaer(p_selskap, e), v_neste, v_neste + v_antall - 1, p_dato);
    v_neste := v_neste + v_antall;
  end loop;
  insert into hendelse (selskap_id, type, dato, data)
  values (p_selskap, 'stiftelse', p_dato, p_data || jsonb_build_object('antall_aksjer', v_neste - 1, 'eiere', p_eiere))
  returning id into v_hendelse;
  return v_hendelse;
end $$;

-- Overdragelse av aksjene fra_nr\u2013til_nr. Selgerens post deles om n\xF8dvendig, og resten beholder
-- opprinnelig ervervsdato (n\xF8dvendig for riktig inngangsverdi).
-- p_data: {vederlag, type: 'salg' | 'gave' | 'arv'}
create function aksje_overdragelse(p_selskap uuid, p_fra_nr bigint, p_til_nr bigint, p_til jsonb, p_dato date, p_data jsonb default '{}') returns uuid
language plpgsql security definer set search_path = public as $$
declare p aksjepost; v_kjoper uuid; v_hendelse uuid;
begin
  perform krev_redigering(p_selskap);
  if p_til_nr < p_fra_nr then raise exception 'Ugyldig aksjenummer'; end if;
  select * into p from aksjepost
    where selskap_id = p_selskap and avhendet is null and fra_nr <= p_fra_nr and til_nr >= p_til_nr for update;
  if p.id is null then raise exception 'Aksjene %\u2013% tilh\xF8rer ikke \xE9n eier', p_fra_nr, p_til_nr; end if;
  if p_dato < p.ervervet then raise exception 'Overdragelsen kan ikke v\xE6re f\xF8r selgeren fikk aksjene'; end if;
  if exists (select 1 from hendelse where selskap_id = p_selskap and dato > p_dato) then
    raise exception 'Det er f\xF8rt senere hendelser. Overdragelser m\xE5 f\xF8res i rekkef\xF8lge.';
  end if;
  v_kjoper := finn_aksjonaer(p_selskap, p_til);
  if v_kjoper = p.aksjonaer_id then raise exception 'Selger og kj\xF8per er samme aksjon\xE6r'; end if;
  update aksjepost set avhendet = p_dato where id = p.id;
  if p.fra_nr < p_fra_nr then
    insert into aksjepost (selskap_id, klasse_id, aksjonaer_id, fra_nr, til_nr, ervervet, gjelder_fra)
    values (p_selskap, p.klasse_id, p.aksjonaer_id, p.fra_nr, p_fra_nr - 1, p.ervervet, p_dato);
  end if;
  if p.til_nr > p_til_nr then
    insert into aksjepost (selskap_id, klasse_id, aksjonaer_id, fra_nr, til_nr, ervervet, gjelder_fra)
    values (p_selskap, p.klasse_id, p.aksjonaer_id, p_til_nr + 1, p.til_nr, p.ervervet, p_dato);
  end if;
  insert into aksjepost (selskap_id, klasse_id, aksjonaer_id, fra_nr, til_nr, ervervet)
  values (p_selskap, p.klasse_id, v_kjoper, p_fra_nr, p_til_nr, p_dato);
  insert into hendelse (selskap_id, type, dato, data)
  values (p_selskap, 'overdragelse', p_dato, p_data || jsonb_build_object(
    'fra_aksjonaer', p.aksjonaer_id, 'til_aksjonaer', v_kjoper, 'fra_nr', p_fra_nr, 'til_nr', p_til_nr,
    'antall', p_til_nr - p_fra_nr + 1, 'selger_ervervet', p.ervervet))
  returning id into v_hendelse;
  return v_hendelse;
end $$;

-- Kapitalforh\xF8yelse ved nye aksjer. Nye aksjer f\xE5r neste ledige nummer.
-- p_tegnere: [{navn, fodselsdato | orgnr | aksjonaer_id, antall}], p_data: {tegningskurs}
-- Selskapets aksjekapital endres ikke her: den f\xF8lger Foretaksregisteret, og avviket vises til forh\xF8yelsen er registrert.
create function aksje_kapitalforhoyelse(p_selskap uuid, p_dato date, p_tegnere jsonb, p_data jsonb default '{}') returns uuid
language plpgsql security definer set search_path = public as $$
declare e jsonb; v_klasse uuid; v_neste bigint; v_start bigint; v_antall bigint; v_hendelse uuid;
begin
  perform krev_redigering(p_selskap);
  select coalesce(max(til_nr), 0) + 1 into v_neste from aksjepost where selskap_id = p_selskap;
  if v_neste = 1 then raise exception 'Aksjeeierboken m\xE5 opprettes f\xF8r kapitalen kan forh\xF8yes'; end if;
  if exists (select 1 from hendelse where selskap_id = p_selskap and dato > p_dato) then
    raise exception 'Det er f\xF8rt senere hendelser. Hendelser m\xE5 f\xF8res i rekkef\xF8lge.';
  end if;
  v_start := v_neste;
  v_klasse := aksje_klasse(p_selskap);
  for e in select * from jsonb_array_elements(p_tegnere) loop
    v_antall := (e->>'antall')::bigint;
    if v_antall is null or v_antall < 1 then raise exception 'Antall aksjer m\xE5 v\xE6re minst 1'; end if;
    insert into aksjepost (selskap_id, klasse_id, aksjonaer_id, fra_nr, til_nr, ervervet)
    values (p_selskap, v_klasse, finn_aksjonaer(p_selskap, e), v_neste, v_neste + v_antall - 1, p_dato);
    v_neste := v_neste + v_antall;
  end loop;
  insert into hendelse (selskap_id, type, dato, data)
  values (p_selskap, 'kapitalforhoyelse', p_dato, p_data || jsonb_build_object(
    'nye_aksjer', v_neste - v_start, 'fra_nr', v_start, 'til_nr', v_neste - 1, 'tegnere', p_tegnere))
  returning id into v_hendelse;
  return v_hendelse;
end $$;

-- Utbytte f\xF8res som hendelse. p_data: {belop_per_aksje, vedtatt}
create function aksje_utbytte(p_selskap uuid, p_dato date, p_data jsonb) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_hendelse uuid;
begin
  perform krev_redigering(p_selskap);
  if (p_data->>'belop_per_aksje')::numeric is null or (p_data->>'belop_per_aksje')::numeric <= 0 then
    raise exception 'Utbytte per aksje m\xE5 v\xE6re st\xF8rre enn null';
  end if;
  insert into hendelse (selskap_id, type, dato, data) values (p_selskap, 'utbytte', p_dato, p_data) returning id into v_hendelse;
  return v_hendelse;
end $$;

-- Aksjeeierboken slik den var ved utgangen av en dato. Tilgang styres av radniv\xE5sikkerheten (ikke security definer).
create function aksjeeierbok_per(p_selskap uuid, p_dato date default current_date)
returns table (aksjonaer_id uuid, navn text, antall bigint, aksjenummer text, forste_erverv date)
language sql stable as $$
  select a.id, a.navn, sum(p.til_nr - p.fra_nr + 1)::bigint,
         string_agg(case when p.fra_nr = p.til_nr then p.fra_nr::text else p.fra_nr || '\u2013' || p.til_nr end, ', ' order by p.fra_nr),
         min(p.ervervet)
  from aksjepost p join aksjonaer a on a.id = p.aksjonaer_id
  where p.selskap_id = p_selskap and coalesce(p.gjelder_fra, p.ervervet) <= p_dato and (p.avhendet is null or p.avhendet > p_dato)
  group by a.id, a.navn
  order by min(p.fra_nr)
$$;

-- Kontroller av aksjeeierboken mot registeret. Gir en liste med avvik (tom = i orden).
create function aksjeeierbok_kontroll(p_selskap uuid) returns jsonb
language plpgsql stable as $$
declare s selskap; v_sum bigint; v_maks bigint; v jsonb := '[]';
begin
  select * into s from selskap where id = p_selskap;
  select coalesce(sum(til_nr - fra_nr + 1), 0), coalesce(max(til_nr), 0) into v_sum, v_maks
    from aksjepost where selskap_id = p_selskap and avhendet is null;
  if v_sum = 0 then
    return jsonb_build_array(jsonb_build_object('kode', 'tom', 'tekst', 'Aksjeeierboken er ikke opprettet'));
  end if;
  if v_sum <> v_maks then
    v := v || jsonb_build_object('kode', 'hull', 'tekst', format('Aksjenumrene er ikke fortl\xF8pende: %s aksjer, h\xF8yeste nummer %s', v_sum, v_maks));
  end if;
  if s.antall_aksjer is not null and v_sum <> s.antall_aksjer then
    v := v || jsonb_build_object('kode', 'antall', 'tekst', format('Aksjeeierboken har %s aksjer, Foretaksregisteret har %s', v_sum, s.antall_aksjer));
  end if;
  return v;
end $$;

-- Forslag til aksjon\xE6rregisteroppgaven for et \xE5r, fylt ut fra aksjeeierboken.
-- Alt som ikke er kjent f\xF8res i \xABmangler\xBB. Det som er utledet av at ingenting er f\xF8rt, f\xF8res i \xABbekreft\xBB.
-- Ingenting gjettes. Status blir klar_til_kontroll f\xF8rst n\xE5r \xABmangler\xBB er tom.
create function lag_aksjonaeroppgave(p_selskap uuid, p_aar int) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  s selskap;
  v_start date := make_date(p_aar, 1, 1);
  v_slutt date := make_date(p_aar, 12, 31);
  v_mangler jsonb := '[]';
  v_bekreft jsonb := '[]';
  v_kontroller jsonb := '[]';
  v_aksjonaerer jsonb;
  v_hendelser jsonb;
  v_avvik jsonb;
  v_sum_slutt bigint;
  v_utbytte numeric;
  v_uten_id int;
  v_id uuid;
  v_status forslag_status;
  h record;
begin
  perform krev_redigering(p_selskap);
  select * into s from selskap where id = p_selskap;
  if s.id is null then raise exception 'Fant ikke selskapet'; end if;
  select id, status into v_id, v_status from forslag
    where selskap_id = p_selskap and type = 'aksjonaerregisteroppgave' and periode = p_aar::text;
  if v_status in ('bekreftet', 'sendt', 'levert') then
    raise exception 'Oppgaven for % er allerede bekreftet og kan ikke lages p\xE5 nytt', p_aar;
  end if;

  v_avvik := aksjeeierbok_kontroll(p_selskap);
  select coalesce(sum(til_nr - fra_nr + 1), 0) into v_sum_slutt from aksjepost
    where selskap_id = p_selskap and coalesce(gjelder_fra, ervervet) <= v_slutt and (avhendet is null or avhendet > v_slutt);

  -- Kontroll 1: antall aksjer mot Foretaksregisteret
  if v_avvik @> '[{"kode":"tom"}]' then
    v_mangler := v_mangler || jsonb_build_object('kode', 'aksjeeierbok', 'tekst', 'Aksjeeierboken er ikke opprettet');
  end if;
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Antall aksjer stemmer med Foretaksregisteret',
    'ok', v_avvik = '[]' and s.antall_aksjer is not null,
    'detalj', case when v_avvik <> '[]' then v_avvik->0->>'tekst'
                   when s.antall_aksjer is null then 'Antall aksjer er ikke hentet fra registeret'
                   else format('%s aksjer', v_sum_slutt) end);
  if v_avvik <> '[]' and not v_avvik @> '[{"kode":"tom"}]' then
    v_mangler := v_mangler || jsonb_build_object('kode', 'antall_aksjer', 'tekst', v_avvik->0->>'tekst');
  end if;

  -- Aksjon\xE6rer ved \xE5rets start og slutt
  select coalesce(jsonb_agg(jsonb_build_object(
      'aksjonaer_id', a.id, 'navn', a.navn,
      'type', case when a.eier_orgnr is not null then 'selskap' else 'person' end,
      'orgnr', a.eier_orgnr,
      'fodselsdato', pe.fodselsdato,
      'har_fodselsnummer', pe.fnr_kryptert is not null,
      'adresse', a.adresse, 'postnr', a.postnr, 'poststed', a.poststed,
      'antall_start', coalesce(st.antall, 0), 'antall_slutt', coalesce(sl.antall, 0),
      'aksjenummer_slutt', sl.aksjenummer,
      'utbytte', null) order by a.navn), '[]')
    into v_aksjonaerer
  from aksjonaer a
  left join person pe on pe.id = a.person_id
  left join aksjeeierbok_per(p_selskap, v_start - 1) st on st.aksjonaer_id = a.id
  left join aksjeeierbok_per(p_selskap, v_slutt) sl on sl.aksjonaer_id = a.id
  where a.selskap_id = p_selskap and (st.antall is not null or sl.antall is not null
     or exists (select 1 from aksjepost p where p.aksjonaer_id = a.id and p.ervervet between v_start and v_slutt));

  -- Kontroll 2: identitet. F\xF8dselsdato er ikke nok, oppgaven krever f\xF8dselsnummer.
  select count(*) into v_uten_id from jsonb_array_elements(v_aksjonaerer) x
    where x->>'type' = 'person' and not (x->>'har_fodselsnummer')::boolean;
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Alle aksjon\xE6rer har f\xF8dselsnummer eller org.nr.',
    'ok', v_uten_id = 0 and jsonb_array_length(v_aksjonaerer) > 0,
    'detalj', case when v_uten_id = 0 then 'I orden' else format('%s mangler f\xF8dselsnummer', v_uten_id) end);
  v_mangler := v_mangler || coalesce((select jsonb_agg(jsonb_build_object('kode', 'fodselsnummer', 'aksjonaer_id', x->>'aksjonaer_id',
      'tekst', format('F\xF8dselsnummer for %s', x->>'navn')))
    from jsonb_array_elements(v_aksjonaerer) x
    where x->>'type' = 'person' and not (x->>'har_fodselsnummer')::boolean), '[]');
  v_mangler := v_mangler || coalesce((select jsonb_agg(jsonb_build_object('kode', 'adresse', 'aksjonaer_id', x->>'aksjonaer_id',
      'tekst', format('Postadresse for %s', x->>'navn')))
    from jsonb_array_elements(v_aksjonaerer) x
    where x->>'postnr' is null), '[]');

  -- Hendelser i \xE5ret
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'type', type, 'dato', dato, 'data', data) order by dato, opprettet), '[]')
    into v_hendelser from hendelse where selskap_id = p_selskap and dato between v_start and v_slutt;
  for h in select * from hendelse where selskap_id = p_selskap and dato between v_start and v_slutt loop
    if h.type = 'overdragelse' and h.data->>'vederlag' is null and coalesce(h.data->>'type', 'salg') = 'salg' then
      v_mangler := v_mangler || jsonb_build_object('kode', 'vederlag', 'hendelse_id', h.id,
        'tekst', format('Vederlag for overdragelsen %s (aksje %s\u2013%s)', to_char(h.dato, 'DD.MM.YYYY'), h.data->>'fra_nr', h.data->>'til_nr'));
    end if;
    if h.type = 'kapitalforhoyelse' and h.data->>'tegningskurs' is null then
      v_mangler := v_mangler || jsonb_build_object('kode', 'tegningskurs', 'hendelse_id', h.id,
        'tekst', format('Tegningskurs for kapitalforh\xF8yelsen %s', to_char(h.dato, 'DD.MM.YYYY')));
    end if;
    if h.type = 'stiftelse' and h.data->>'overkurs_per_aksje' is null then
      v_mangler := v_mangler || jsonb_build_object('kode', 'innbetalt', 'hendelse_id', h.id,
        'tekst', 'Innbetalt bel\xF8p per aksje ved stiftelsen (p\xE5lydende og eventuell overkurs)');
    end if;
  end loop;

  -- Kontroll 3: overdragelser. Portalen kan ikke vite om noe er skjedd utenfor boken, s\xE5 kunden bekrefter.
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Alle overdragelser i \xE5ret er f\xF8rt',
    'ok', null,
    'detalj', format('%s f\xF8rt i %s. M\xE5 bekreftes av kunden.',
      (select count(*) from hendelse where selskap_id = p_selskap and type = 'overdragelse' and dato between v_start and v_slutt), p_aar));
  v_bekreft := v_bekreft || jsonb_build_object('kode', 'hendelser_komplett',
    'tekst', case when jsonb_array_length(v_hendelser) = 0
      then format('Det har ikke v\xE6rt overdragelser, kapitalendringer eller andre aksjehendelser i %s', p_aar)
      else format('Hendelsene som er f\xF8rt er alle aksjehendelsene i %s', p_aar) end);

  -- Utbytte
  select sum((data->>'belop_per_aksje')::numeric) into v_utbytte from hendelse
    where selskap_id = p_selskap and type = 'utbytte' and dato between v_start and v_slutt;
  if v_utbytte is null then
    v_bekreft := v_bekreft || jsonb_build_object('kode', 'utbytte', 'tekst', format('Det er ikke utdelt utbytte i %s', p_aar));
  end if;

  if s.aksjekapital is null or s.palydende is null then
    v_mangler := v_mangler || jsonb_build_object('kode', 'kapital', 'tekst', 'Aksjekapital og p\xE5lydende er ikke hentet fra registeret');
  end if;

  insert into forslag (selskap_id, type, periode, status, frist, data)
  values (p_selskap, 'aksjonaerregisteroppgave', p_aar::text,
    case when v_mangler = '[]' then 'klar_til_kontroll' else 'mangler_opplysninger' end::forslag_status,
    make_date(p_aar + 1, 1, 31),
    jsonb_build_object(
      'aar', p_aar,
      'selskap', jsonb_build_object('orgnr', s.orgnr, 'navn', s.navn, 'aksjekapital', s.aksjekapital,
        'antall_aksjer_register', s.antall_aksjer, 'antall_aksjer_bok', v_sum_slutt, 'palydende', s.palydende),
      'utbytte_per_aksje', v_utbytte,
      'aksjonaerer', v_aksjonaerer,
      'hendelser', v_hendelser,
      'kontroller', v_kontroller,
      'mangler', v_mangler,
      'bekreft', v_bekreft))
  on conflict (selskap_id, type, periode) where periode is not null
    do update set status = excluded.status, frist = excluded.frist, data = excluded.data
  returning id into v_id;
  return v_id;
end $$;

-- Aksjeposter, klasser og hendelser skal bare endres gjennom funksjonene over. Kontaktopplysninger p\xE5 aksjon\xE6r kan rettes direkte.
drop policy endre on aksjepost;
drop policy endre on aksjeklasse;
drop policy endre on hendelse;
drop policy endre on aksjonaer;
create policy rett on aksjonaer for update to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));

-- Hvem som kan kj\xF8re hva. Hjelpefunksjonene uten egen kontroll er bare for tjeneren.
-- De \xF8vrige krever innlogging; uten innlogget bruker regnes kallet som tjenerens.
do $$
declare f text; r text;
begin
  foreach f in array array[
    'finn_aksjonaer(uuid, jsonb)', 'aksje_klasse(uuid)', 'krev_redigering(uuid)',
    'aksje_stiftelse(uuid, date, jsonb, jsonb)', 'aksje_overdragelse(uuid, bigint, bigint, jsonb, date, jsonb)',
    'aksje_kapitalforhoyelse(uuid, date, jsonb, jsonb)', 'aksje_utbytte(uuid, date, jsonb)', 'lag_aksjonaeroppgave(uuid, int)'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then
      execute format('revoke execute on function %s from anon', f);
    end if;
  end loop;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    revoke execute on function finn_aksjonaer(uuid, jsonb) from authenticated;
    revoke execute on function aksje_klasse(uuid) from authenticated;
  end if;
end $$;
`;

// supabase/migrations/0005_visninger.sql
var visninger_default = "-- Styreportalen: det nettappen leser. Alle funksjonene kj\xF8rer som innlogget bruker (ikke security definer),\n-- s\xE5 radniv\xE5sikkerheten avgj\xF8r hva som kommer ut.\n\ncreate function meg() returns jsonb language sql stable as $$\n  select jsonb_build_object('id', id, 'navn', navn) from person where auth_user_id = auth.uid()\n$$;\n\ncreate function mine_selskaper()\nreturns table (id uuid, orgnr text, navn text, roller text[], niva tilgang_niva, fullmakt boolean,\n               klare int, mangler int, neste_frist date, avvik int)\nlanguage sql stable as $$\n  select s.id, s.orgnr, s.navn,\n    coalesce((select array_agg(r.type::text order by r.type) from rolle r\n              where r.selskap_id = s.id and r.person_id = min_person_id() and r.gyldig_til is null), '{}'),\n    mitt_niva(s.id), har_fullmakt(s.id),\n    (select count(*)::int from forslag f where f.selskap_id = s.id and f.status in ('klar_til_kontroll', 'venter_pa_kunde')),\n    (select count(*)::int from forslag f where f.selskap_id = s.id and f.status = 'mangler_opplysninger'),\n    (select min(f.frist) from forslag f where f.selskap_id = s.id and f.status not in ('sendt', 'levert')),\n    jsonb_array_length(s.brreg_avvik)\n      + (select count(*)::int from jsonb_array_elements(aksjeeierbok_kontroll(s.id)) k where k->>'kode' <> 'tom')\n  from selskap s\n  order by s.navn\n$$;\n\ncreate function mine_forslag()\nreturns table (id uuid, selskap_id uuid, selskap text, type forslag_type, periode text, status forslag_status,\n               frist date, antall_mangler int, kan_bekrefte boolean)\nlanguage sql stable as $$\n  select f.id, s.id, s.navn, f.type, f.periode, f.status, f.frist,\n    coalesce(jsonb_array_length(f.data->'mangler'), 0), kan_sende(s.id, f.type)\n  from forslag f join selskap s on s.id = f.selskap_id\n  where f.status in ('mangler_opplysninger', 'klar_til_kontroll', 'venter_pa_kunde')\n  order by f.frist nulls last, s.navn\n$$;\n\ncreate function selskap_oversikt(p_selskap uuid) returns jsonb language sql stable as $$\n  select jsonb_build_object(\n    'id', s.id, 'orgnr', s.orgnr, 'navn', s.navn,\n    'aksjekapital', s.aksjekapital, 'antall_aksjer', s.antall_aksjer, 'palydende', s.palydende,\n    'vedtektsdato', s.vedtektsdato, 'stiftelsesdato', s.stiftelsesdato, 'siste_arsregnskap', s.siste_arsregnskap,\n    'konkurs', s.konkurs, 'under_avvikling', s.under_avvikling,\n    'brreg_hentet', s.brreg_hentet, 'brreg_avvik', s.brreg_avvik,\n    'niva', mitt_niva(s.id), 'fullmakt', har_fullmakt(s.id), 'kan_redigere', kan_redigere(s.id),\n    'roller', coalesce((select jsonb_agg(jsonb_build_object('type', r.type, 'navn', coalesce(p.navn, r.enhet_navn),\n                 'meg', r.person_id is not null and r.person_id = min_person_id()) order by r.type, coalesce(p.navn, r.enhet_navn))\n               from rolle r left join person p on p.id = r.person_id\n               where r.selskap_id = s.id and r.gyldig_til is null), '[]'),\n    'bok', jsonb_build_object(\n      'aksjer', (select coalesce(sum(antall), 0) from aksjeeierbok_per(s.id)),\n      'eiere', (select count(*) from aksjeeierbok_per(s.id)),\n      'kontroll', aksjeeierbok_kontroll(s.id)),\n    'forslag', coalesce((select jsonb_agg(jsonb_build_object('id', f.id, 'type', f.type, 'periode', f.periode,\n                 'status', f.status, 'frist', f.frist, 'mangler', coalesce(f.data->'mangler', '[]'),\n                 'bekreft', coalesce(f.data->'bekreft', '[]'), 'kan_bekrefte', kan_sende(s.id, f.type)) order by f.frist)\n               from forslag f where f.selskap_id = s.id), '[]'))\n  from selskap s where s.id = p_selskap\n$$;\n";

// supabase/migrations/0006_frist_type.sql
var frist_type_default = "-- Egen fil: en ny enum-verdi kan ikke brukes i samme transaksjon som den legges til.\nalter type forslag_type add value if not exists 'generalforsamling';\n";

// supabase/migrations/0007_fristvakt.sql
var fristvakt_default = "-- Styreportalen: fristvakt. Fristreglene og varslingsl\xF8pet regnes ut i tjenerkoden (src/fristvakt.mjs).\n-- Databasen lagrer fristene, hvem som har ansvar, og en logg over varsler. Ingenting sendes herfra.\n\nalter table frist\n  add column periode text,\n  add column mal_dato date,           -- datoen portalen styrer mot: siste virkedag p\xE5 eller f\xF8r lovens dato\n  add column utsatt_til date,         -- neste virkedag n\xE5r lovens dato faller p\xE5 helg eller helligdag. M\xE5 verifiseres f\xF8r den brukes.\n  add column verifiser text,          -- hva som er usikkert ved denne fristen\n  add column forhand_gitt_av uuid references person,\n  add column forhand_gitt_tid timestamptz;\ncreate unique index frist_en_per_periode on frist (selskap_id, type, periode) where periode is not null;\n\nalter table varsel\n  add column trinn text not null default '',\n  add column dag date,\n  add column handling text not null default 'varsel';\nalter table varsel drop constraint varsel_kanal_check;\nalter table varsel add constraint varsel_kanal_check check (kanal in ('epost', 'sms', 'system'));\nalter table varsel alter column person_id drop not null;\ncreate unique index varsel_en_per_dag on varsel (frist_id, coalesce(person_id, '00000000-0000-0000-0000-000000000000'), kanal, trinn, dag);\n\n-- Fristene endres bare gjennom funksjonene, slik at endringer loggf\xF8res.\ndrop policy endre on frist;\n\n-- Oppretter eller oppdaterer \xE5rets frister for et selskap. Bare tjeneren.\n-- p_frister: [{type, periode, dato, mal_dato, utsatt_til, verifiser}]\ncreate function fristvakt_sett(p_selskap uuid, p_frister jsonb) returns int\nlanguage plpgsql security definer set search_path = public as $$\ndeclare f jsonb; n int := 0; v_leder uuid;\nbegin\n  select person_id into v_leder from rolle\n    where selskap_id = p_selskap and type = 'styreleder' and gyldig_til is null and person_id is not null limit 1;\n  for f in select * from jsonb_array_elements(p_frister) loop\n    insert into frist (selskap_id, type, periode, dato, mal_dato, utsatt_til, verifiser, ansvarlig)\n    values (p_selskap, (f->>'type')::forslag_type, f->>'periode', (f->>'dato')::date, (f->>'mal_dato')::date,\n            (f->>'utsatt_til')::date, f->>'verifiser', v_leder)\n    on conflict (selskap_id, type, periode) where periode is not null\n      do update set dato = excluded.dato, mal_dato = excluded.mal_dato, utsatt_til = excluded.utsatt_til, verifiser = excluded.verifiser;\n    n := n + 1;\n  end loop;\n  return n;\nend $$;\n\n-- Ansvarlig og stedfortreder. Bare styreleder eller daglig leder, og bare personer med rolle i selskapet.\ncreate function sett_fristansvar(p_frist uuid, p_ansvarlig uuid, p_stedfortreder uuid) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare f frist;\nbegin\n  select * into f from frist where id = p_frist;\n  if f.id is null or (auth.uid() is not null and not er_admin(f.selskap_id)) then raise exception 'Du har ikke myndighet til \xE5 endre fristansvar'; end if;\n  if p_ansvarlig is not null and p_ansvarlig = p_stedfortreder then raise exception 'Ansvarlig og stedfortreder m\xE5 v\xE6re to personer'; end if;\n  if exists (select 1 from unnest(array[p_ansvarlig, p_stedfortreder]) x(pid)\n             where pid is not null and not exists (select 1 from rolle r where r.selskap_id = f.selskap_id and r.person_id = pid and r.gyldig_til is null)) then\n    raise exception 'Ansvarlig og stedfortreder m\xE5 ha en rolle i selskapet';\n  end if;\n  update frist set ansvarlig = p_ansvarlig, stedfortreder = p_stedfortreder where id = p_frist;\n  insert into logg (selskap_id, person_id, handling, detaljer)\n  values (f.selskap_id, min_person_id(), 'fristansvar_endret', jsonb_build_object('frist', p_frist, 'ansvarlig', p_ansvarlig, 'stedfortreder', p_stedfortreder));\nend $$;\n\n-- Forh\xE5ndsbekreftelse: sl\xE5s p\xE5 og av av styreleder eller daglig leder selv, aldri av tjeneren eller et byr\xE5.\ncreate function sett_forhandsbekreftelse(p_frist uuid, p_pa boolean) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare f frist;\nbegin\n  select * into f from frist where id = p_frist;\n  if f.id is null or min_person_id() is null or not er_admin(f.selskap_id) then\n    raise exception 'Bare styreleder eller daglig leder kan gi forh\xE5ndsbekreftelse';\n  end if;\n  update frist set forhandsbekreftelse = p_pa,\n    forhand_gitt_av = case when p_pa then min_person_id() end,\n    forhand_gitt_tid = case when p_pa then now() end\n  where id = p_frist;\n  insert into logg (selskap_id, person_id, handling, detaljer)\n  values (f.selskap_id, min_person_id(), case when p_pa then 'forhandsbekreftelse_gitt' else 'forhandsbekreftelse_trukket' end, jsonb_build_object('frist', p_frist));\nend $$;\n\n-- Alt fristvakten trenger for \xE5 avgj\xF8re dagens handlinger, for alle \xE5pne frister. Bare tjeneren.\ncreate function fristvakt_grunnlag() returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  select coalesce(jsonb_agg(jsonb_build_object(\n    'frist_id', f.id, 'selskap_id', s.id, 'selskap', s.navn, 'type', f.type, 'periode', f.periode,\n    'dato', f.dato, 'mal_dato', coalesce(f.mal_dato, f.dato),\n    'ansvarlig', f.ansvarlig, 'stedfortreder', f.stedfortreder,\n    'forhandsbekreftelse', f.forhandsbekreftelse, 'forhand_gitt_tid', f.forhand_gitt_tid,\n    'forslag_id', fo.id, 'forslag_status', fo.status,\n    'bok_endret_etter_forhand', f.forhand_gitt_tid is not null and exists (\n       select 1 from hendelse h where h.selskap_id = s.id and h.opprettet > f.forhand_gitt_tid),\n    'styre', coalesce((select jsonb_agg(distinct r.person_id) from rolle r\n       where r.selskap_id = s.id and r.gyldig_til is null and r.person_id is not null and r.type in ('styreleder', 'styremedlem')), '[]'),\n    'kan_bekrefte', coalesce((select jsonb_agg(distinct x.pid) from (\n         select r.person_id as pid from rolle r\n           where r.selskap_id = s.id and r.gyldig_til is null and r.person_id is not null and r.type in ('styreleder', 'daglig_leder')\n         union\n         select m.person_id from fullmakt fm join byra_medarbeider m on m.byra_id = fm.byra_id\n           where fm.selskap_id = s.id and fm.trukket_tid is null and (fm.gyldig_til is null or fm.gyldig_til >= current_date)\n             and f.type = any (fm.omfang)) x), '[]')\n  ) order by f.dato, s.navn), '[]')\n  from frist f\n  join selskap s on s.id = f.selskap_id\n  left join forslag fo on fo.selskap_id = f.selskap_id and fo.type = f.type and fo.periode = f.periode\n  where f.levert_tid is null\n$$;\n\n-- F\xF8rer dagens handlinger i varselloggen. Samme handling f\xF8res bare \xE9n gang per dag. Bare tjeneren.\n-- p_handlinger: [{frist_id, person_id, kanal, trinn, handling}]\ncreate function fristvakt_logg(p_dag date, p_handlinger jsonb) returns int\nlanguage plpgsql security definer set search_path = public as $$\ndeclare n int;\nbegin\n  with ny as (\n    insert into varsel (frist_id, person_id, kanal, trinn, handling, dag, planlagt)\n    select (h->>'frist_id')::uuid, (h->>'person_id')::uuid, h->>'kanal', h->>'trinn', h->>'handling', p_dag, p_dag::timestamptz\n    from jsonb_array_elements(p_handlinger) h\n    on conflict do nothing\n    returning 1)\n  select count(*) into n from ny;\n  return n;\nend $$;\n\n-- Fristoversikten for et selskap. Kj\xF8rer som innlogget bruker.\ncreate function selskap_frister(p_selskap uuid) returns jsonb language sql stable as $$\n  select coalesce(jsonb_agg(jsonb_build_object(\n    'id', f.id, 'type', f.type, 'periode', f.periode, 'dato', f.dato, 'mal_dato', f.mal_dato, 'utsatt_til', f.utsatt_til,\n    'verifiser', f.verifiser, 'levert_tid', f.levert_tid, 'forhandsbekreftelse', f.forhandsbekreftelse,\n    'ansvarlig', (select navn from person where id = f.ansvarlig),\n    'stedfortreder', (select navn from person where id = f.stedfortreder),\n    'forslag_status', (select fo.status from forslag fo where fo.selskap_id = f.selskap_id and fo.type = f.type and fo.periode = f.periode)\n  ) order by f.dato), '[]')\n  from frist f where f.selskap_id = p_selskap\n$$;\n\ndo $$\ndeclare f text;\nbegin\n  foreach f in array array['fristvakt_sett(uuid, jsonb)', 'fristvakt_grunnlag()', 'fristvakt_logg(date, jsonb)',\n                           'sett_fristansvar(uuid, uuid, uuid)', 'sett_forhandsbekreftelse(uuid, boolean)'] loop\n    execute format('revoke execute on function %s from public', f);\n    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;\n  end loop;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then\n    revoke execute on function fristvakt_sett(uuid, jsonb) from authenticated;\n    revoke execute on function fristvakt_grunnlag() from authenticated;\n    revoke execute on function fristvakt_logg(date, jsonb) from authenticated;\n  end if;\nend $$;\n";

// supabase/migrations/0008_byra.sql
var byra_default = "-- Styreportalen: byr\xE5delen. Klientliste, kontroll og samlet godkjenning, og fullmakter med avgrenset omfang.\n-- To niv\xE5er: et byr\xE5 kan forberede og kontrollere (kunden bekrefter selv), eller ogs\xE5 bekrefte p\xE5 fullmakt for oppgavene i omfanget.\n\nalter table fullmakt add column bare_forberede boolean not null default false;\nalter table forslag add column kontrollert_av uuid references person, add column kontrollert_tid timestamptz;\n\n-- Fullmakt til \xE5 bekrefte en oppgave krever at fullmakten ikke er begrenset til forberedelse.\ncreate or replace function har_fullmakt(p_selskap uuid, p_oppgave forslag_type default null) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select exists (\n    select 1 from fullmakt f\n    join byra_medarbeider m on m.byra_id = f.byra_id\n    where f.selskap_id = p_selskap and m.person_id = min_person_id()\n      and f.trukket_tid is null\n      and (f.gyldig_til is null or f.gyldig_til >= current_date)\n      and (p_oppgave is null or (not f.bare_forberede and p_oppgave = any (f.omfang))))\n$$;\n\n-- En fullmakt kan ikke utvides etter at den er signert. Den kan bare trekkes eller forkortes.\ncreate function fullmakt_vern() returns trigger language plpgsql security definer set search_path = public as $$\nbegin\n  if tg_op = 'UPDATE' then\n    if (new.selskap_id, new.byra_id, new.omfang, new.signert_av, new.signert_tid, new.bare_forberede)\n       is distinct from (old.selskap_id, old.byra_id, old.omfang, old.signert_av, old.signert_tid, old.bare_forberede) then\n      raise exception 'En fullmakt kan ikke endres. Trekk den og gi en ny.';\n    end if;\n    if old.trukket_tid is not null and new.trukket_tid is distinct from old.trukket_tid then\n      raise exception 'En trukket fullmakt kan ikke gjen\xE5pnes';\n    end if;\n    if old.gyldig_til is not null and (new.gyldig_til is null or new.gyldig_til > old.gyldig_til) then\n      raise exception 'En fullmakt kan ikke forlenges. Gi en ny.';\n    end if;\n  end if;\n  insert into logg (selskap_id, person_id, handling, detaljer)\n  values (new.selskap_id, min_person_id(),\n    case when tg_op = 'INSERT' then 'fullmakt_gitt' when new.trukket_tid is not null and old.trukket_tid is null then 'fullmakt_trukket' else 'fullmakt_endret' end,\n    jsonb_build_object('fullmakt', new.id, 'byra', new.byra_id, 'omfang', new.omfang, 'bare_forberede', new.bare_forberede, 'gyldig_til', new.gyldig_til));\n  return new;\nend $$;\ncreate trigger fullmakt_vern before insert or update on fullmakt for each row execute function fullmakt_vern();\n\n-- Gi fullmakt. Bare styreleder eller daglig leder, innlogget som seg selv. Byr\xE5et m\xE5 v\xE6re registrert i portalen.\n-- En ny fullmakt til samme byr\xE5 erstatter den gamle, som trekkes.\ncreate function gi_fullmakt(p_selskap uuid, p_byra_orgnr text, p_omfang forslag_type[], p_bare_forberede boolean default false, p_gyldig_til date default null)\nreturns uuid language plpgsql security definer set search_path = public as $$\ndeclare v_byra uuid; v_id uuid;\nbegin\n  if min_person_id() is null or not er_admin(p_selskap) then raise exception 'Bare styreleder eller daglig leder kan gi fullmakt'; end if;\n  if p_omfang is null or cardinality(p_omfang) = 0 then raise exception 'Fullmakten m\xE5 gjelde minst \xE9n oppgave'; end if;\n  if p_gyldig_til is not null and p_gyldig_til < current_date then raise exception 'Fullmakten kan ikke utl\xF8pe i fortiden'; end if;\n  select id into v_byra from byra where orgnr = p_byra_orgnr;\n  if v_byra is null then raise exception 'Byr\xE5et er ikke registrert i portalen'; end if;\n  update fullmakt set trukket_tid = now() where selskap_id = p_selskap and byra_id = v_byra and trukket_tid is null;\n  insert into fullmakt (selskap_id, byra_id, omfang, bare_forberede, signert_av, gyldig_til)\n  values (p_selskap, v_byra, p_omfang, p_bare_forberede, min_person_id(), p_gyldig_til) returning id into v_id;\n  return v_id;\nend $$;\n\n-- Trekke fullmakt. Selskapets styreleder eller daglig leder, eller byr\xE5et selv (som sier fra seg oppdraget).\ncreate function trekk_fullmakt(p_fullmakt uuid) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare f fullmakt;\nbegin\n  select * into f from fullmakt where id = p_fullmakt;\n  if f.id is null or min_person_id() is null or not (er_admin(f.selskap_id)\n     or exists (select 1 from byra_medarbeider m where m.byra_id = f.byra_id and m.person_id = min_person_id())) then\n    raise exception 'Du kan ikke trekke denne fullmakten';\n  end if;\n  update fullmakt set trukket_tid = now() where id = p_fullmakt and trukket_tid is null;\nend $$;\n\n-- Endres innholdet i et forslag etter kontroll, m\xE5 det kontrolleres p\xE5 nytt.\ncreate function forslag_kontroll_nullstill() returns trigger language plpgsql as $$\nbegin\n  if new.data is distinct from old.data then new.kontrollert_av := null; new.kontrollert_tid := null; end if;\n  return new;\nend $$;\ncreate trigger forslag_kontroll_nullstill before update on forslag for each row execute function forslag_kontroll_nullstill();\n\n-- Byr\xE5ets klientliste for \xE9n oppgave og periode. Kj\xF8rer som innlogget bruker.\ncreate function byra_klienter(p_type forslag_type default 'aksjonaerregisteroppgave', p_periode text default null)\nreturns table (fullmakt_id uuid, byra text, selskap_id uuid, orgnr text, navn text, hvem_bekrefter text,\n               forslag_id uuid, status text, notat text, frist date, gyldig_til date)\nlanguage sql stable as $$\n  select fm.id, b.navn, s.id, s.orgnr, s.navn,\n    case when not fm.bare_forberede and p_type = any (fm.omfang) then 'byraet' else 'kunden' end,\n    fo.id,\n    case when fo.id is null then 'ingen'\n         when fo.status = 'mangler_opplysninger' then 'mangler'\n         when fo.status = 'klar_til_kontroll' then 'kontroll'\n         when fo.status = 'venter_pa_kunde' then 'kunde'\n         when fo.status = 'bekreftet' then 'bekreftet'\n         else 'levert' end,\n    case when fo.id is null then 'Forslaget er ikke laget enn\xE5'\n         when fo.status = 'mangler_opplysninger' then\n           case when jsonb_array_length(fo.data->'mangler') = 1 then fo.data->'mangler'->0->>'tekst' || ' mangler'\n                else format('%s opplysninger mangler', jsonb_array_length(fo.data->'mangler')) end\n         when fo.status = 'venter_pa_kunde' then 'Kontrollert, sendt til kunden for bekreftelse'\n         when fo.status = 'bekreftet' then 'Bekreftet, klar for innsending'\n         when fo.status in ('sendt', 'levert') then 'Levert'\n         when coalesce(jsonb_array_length(fo.data->'hendelser'), 0) = 0 then 'Ingen endringer i \xE5ret'\n         else (select string_agg(tekst, ', ') from (\n                 select case h->>'type' when 'overdragelse' then count(*) || case when count(*) = 1 then ' overdragelse' else ' overdragelser' end\n                                        when 'kapitalforhoyelse' then 'kapitalforh\xF8yelse'\n                                        when 'utbytte' then 'utbytte' else h->>'type' end as tekst\n                 from jsonb_array_elements(fo.data->'hendelser') h group by h->>'type') x) || ' er f\xF8rt' end,\n    fo.frist, fm.gyldig_til\n  from fullmakt fm\n  join byra b on b.id = fm.byra_id\n  join byra_medarbeider m on m.byra_id = b.id and m.person_id = min_person_id()\n  join selskap s on s.id = fm.selskap_id\n  left join forslag fo on fo.selskap_id = s.id and fo.type = p_type\n    and fo.periode = coalesce(p_periode, (select max(f2.periode) from forslag f2 where f2.selskap_id = s.id and f2.type = p_type))\n  where fm.trukket_tid is null and (fm.gyldig_til is null or fm.gyldig_til >= current_date)\n  order by s.navn\n$$;\n\n-- Samlet godkjenning av kontrollerte forslag. Hvert forslag behandles for seg, s\xE5 ett som feiler stopper ikke resten.\n-- Har byr\xE5et fullmakt til oppgaven, bekreftes forslaget. Ellers sendes det til kunden for bekreftelse.\ncreate function byra_godkjenn(p_forslag uuid[])\nreturns table (forslag_id uuid, selskap text, utfall text, melding text)\nlanguage plpgsql as $$\ndeclare f forslag; v_navn text; v_id uuid;\nbegin\n  foreach v_id in array p_forslag loop\n    forslag_id := v_id; selskap := null; melding := null;\n    begin\n      select * into f from forslag where id = v_id;\n      if f.id is null then raise exception 'Fant ikke forslaget'; end if;\n      select navn into v_navn from selskap s where s.id = f.selskap_id;\n      selskap := v_navn;\n      if not har_fullmakt(f.selskap_id) then raise exception 'Byr\xE5et har ikke fullmakt for %', v_navn; end if;\n      if f.status <> 'klar_til_kontroll' then raise exception 'Forslaget er ikke klart til kontroll'; end if;\n      update forslag set kontrollert_av = min_person_id(), kontrollert_tid = now() where id = v_id;\n      if har_fullmakt(f.selskap_id, f.type) then\n        insert into bekreftelse (forslag_id, person_id, rolle_sjekket_tid) values (v_id, min_person_id(), now());\n        utfall := 'bekreftet';\n      else\n        update forslag set status = 'venter_pa_kunde' where id = v_id;\n        utfall := 'sendt_til_kunde';\n      end if;\n    exception when others then\n      utfall := 'feil'; melding := sqlerrm;\n    end;\n    return next;\n  end loop;\nend $$;\n\n-- Hvem jeg er, og hvilke byr\xE5 jeg arbeider i.\ncreate or replace function meg() returns jsonb language sql stable as $$\n  select jsonb_build_object('id', p.id, 'navn', p.navn,\n    'byra', coalesce((select jsonb_agg(jsonb_build_object('id', b.id, 'navn', b.navn) order by b.navn)\n                      from byra_medarbeider m join byra b on b.id = m.byra_id where m.person_id = p.id), '[]'))\n  from person p where p.auth_user_id = auth.uid()\n$$;\n\ndo $$\ndeclare f text;\nbegin\n  foreach f in array array['gi_fullmakt(uuid, text, forslag_type[], boolean, date)', 'trekk_fullmakt(uuid)', 'byra_godkjenn(uuid[])'] loop\n    execute format('revoke execute on function %s from public', f);\n    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;\n  end loop;\nend $$;\n";

// supabase/migrations/0009_bok_og_bekreft.sql
var bok_og_bekreft_default = "-- Styreportalen: det nettappen trenger for aksjeeierboken og for \xABBekreft og send\xBB.\n\nalter table bekreftelse add column erklaringer jsonb not null default '[]';\n\n-- Aksjeeierboken for visning: eiere med aksjenummer og andel, og historikken. Kj\xF8rer som innlogget bruker.\ncreate function selskap_aksjeeierbok(p_selskap uuid) returns jsonb language sql stable as $$\n  with eiere as (select * from aksjeeierbok_per(p_selskap)),\n       total as (select coalesce(sum(antall), 0) as n from eiere)\n  select jsonb_build_object(\n    'aksjer', (select n from total),\n    'register_aksjer', s.antall_aksjer, 'palydende', s.palydende, 'aksjekapital', s.aksjekapital,\n    'kontroll', aksjeeierbok_kontroll(s.id),\n    'kan_redigere', kan_redigere(s.id),\n    'eiere', coalesce((select jsonb_agg(jsonb_build_object(\n        'navn', e.navn, 'type', case when a.eier_orgnr is not null then 'selskap' else 'person' end, 'orgnr', a.eier_orgnr,\n        'antall', e.antall, 'andel', round(100.0 * e.antall / nullif((select n from total), 0), 2),\n        'aksjenummer', e.aksjenummer, 'forste_erverv', e.forste_erverv) order by e.antall desc, e.navn)\n      from eiere e join aksjonaer a on a.id = e.aksjonaer_id), '[]'),\n    'hendelser', coalesce((select jsonb_agg(jsonb_build_object(\n        'dato', h.dato, 'type', h.type,\n        'antall', coalesce(h.data->>'antall', h.data->>'nye_aksjer', h.data->>'antall_aksjer'),\n        'fra_nr', h.data->>'fra_nr', 'til_nr', h.data->>'til_nr',\n        'fra', (select navn from aksjonaer where id = (h.data->>'fra_aksjonaer')::uuid),\n        'til', (select navn from aksjonaer where id = (h.data->>'til_aksjonaer')::uuid),\n        'vederlag', h.data->>'vederlag', 'tegningskurs', h.data->>'tegningskurs', 'belop_per_aksje', h.data->>'belop_per_aksje',\n        'tegnere', (select jsonb_agg(t->>'navn') from jsonb_array_elements(coalesce(h.data->'tegnere', h.data->'eiere', '[]')) t)\n      ) order by h.dato desc, h.opprettet desc)\n      from hendelse h where h.selskap_id = s.id), '[]'))\n  from selskap s where s.id = p_selskap\n$$;\n\n-- Ett forslag med alt som skal sees over f\xF8r bekreftelse.\ncreate function forslag_detalj(p_selskap uuid, p_type forslag_type default 'aksjonaerregisteroppgave') returns jsonb language sql stable as $$\n  select jsonb_build_object(\n    'id', f.id, 'type', f.type, 'periode', f.periode, 'status', f.status, 'frist', f.frist, 'data', f.data,\n    'kan_bekrefte', kan_sende(f.selskap_id, f.type),\n    'kreves_bekreftelser', s.kreves_bekreftelser,\n    'kontrollert_av', (select navn from person where id = f.kontrollert_av),\n    'bekreftelser', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'tid', b.tid) order by b.tid)\n                              from bekreftelse b join person p on p.id = b.person_id where b.forslag_id = f.id), '[]'))\n  from forslag f join selskap s on s.id = f.selskap_id\n  where f.selskap_id = p_selskap and f.type = p_type\n  order by f.periode desc limit 1\n$$;\n\n-- Bekreft et forslag. Den som bekrefter m\xE5 selv ha krysset av for alt portalen bare har utledet (\xABbekreft\xBB-listen).\n-- Selve bekreftelsen g\xE5r gjennom bekreftelse_kontroll: myndighet, ferske roller fra Br\xF8nn\xF8ysund, logg.\ncreate function bekreft_forslag(p_forslag uuid, p_erklaringer text[]) returns jsonb\nlanguage plpgsql as $$\ndeclare f forslag; v_mangler text;\nbegin\n  select * into f from forslag where id = p_forslag;\n  if f.id is null then raise exception 'Fant ikke forslaget'; end if;\n  if jsonb_array_length(coalesce(f.data->'mangler', '[]')) > 0 then raise exception 'Forslaget mangler opplysninger og kan ikke bekreftes'; end if;\n  select string_agg(b->>'tekst', '; ') into v_mangler from jsonb_array_elements(coalesce(f.data->'bekreft', '[]')) b\n    where not (b->>'kode' = any (coalesce(p_erklaringer, '{}')));\n  if v_mangler is not null then raise exception 'Du m\xE5 bekrefte: %', v_mangler; end if;\n  insert into bekreftelse (forslag_id, person_id, rolle_sjekket_tid, erklaringer)\n  values (p_forslag, min_person_id(), now(),\n    coalesce((select jsonb_agg(b) from jsonb_array_elements(coalesce(f.data->'bekreft', '[]')) b), '[]'));\n  return (select jsonb_build_object('status', status) from forslag where id = p_forslag);\nend $$;\n\ndo $$\nbegin\n  revoke execute on function bekreft_forslag(uuid, text[]) from public;\n  if exists (select 1 from pg_roles where rolname = 'anon') then revoke execute on function bekreft_forslag(uuid, text[]) from anon; end if;\nend $$;\n";

// supabase/migrations/0010_sikkerhet.sql
var sikkerhet_default = "-- Styreportalen: tetting etter sikkerhetsgjennomgangen 30.12.2026.\n\n-- 1. Et forslag lages bare av portalen. Innloggede kan ikke opprette, slette eller endre innholdet,\n--    ellers kunne \xABmangler\xBB-listen fjernes for h\xE5nd f\xF8r bekreftelse.\ncreate function forslag_vern() returns trigger language plpgsql as $$\nbegin\n  if current_user <> 'authenticated' then return coalesce(new, old); end if;\n  if tg_op = 'INSERT' then raise exception 'Et forslag kan ikke opprettes direkte'; end if;\n  if tg_op = 'DELETE' then raise exception 'Et forslag kan ikke slettes'; end if;\n  if (new.data, new.type, new.periode, new.selskap_id, new.frist) is distinct from (old.data, old.type, old.periode, old.selskap_id, old.frist) then\n    raise exception 'Innholdet i et forslag kan ikke endres direkte';\n  end if;\n  return new;\nend $$;\ncreate trigger forslag_vern before insert or update or delete on forslag for each row execute function forslag_vern();\n\n-- 2. Bekreftelse: kravene h\xE5ndheves i selve kontrollen, uansett hvilken vei bekreftelsen kommer.\n--    Forslaget kan ikke mangle opplysninger, og den som bekrefter m\xE5 ha erkl\xE6rt alt portalen bare har utledet.\ncreate or replace function bekreftelse_kontroll() returns trigger\nlanguage plpgsql security definer set search_path = public as $$\ndeclare\n  f forslag;\n  s selskap;\n  antall int;\n  v_uten text;\nbegin\n  select * into f from forslag where id = new.forslag_id;\n  select * into s from selskap where id = f.selskap_id;\n  new.person_id := min_person_id();\n  if new.person_id is null then\n    raise exception 'Ikke innlogget';\n  end if;\n  if f.status not in ('klar_til_kontroll','venter_pa_kunde') then\n    raise exception 'Forslaget kan ikke bekreftes i status %', f.status;\n  end if;\n  if not kan_sende(f.selskap_id, f.type) then\n    raise exception 'Du har ikke myndighet til \xE5 bekrefte for %', s.navn;\n  end if;\n  if jsonb_array_length(coalesce(f.data->'mangler', '[]')) > 0 then\n    raise exception 'Forslaget mangler opplysninger og kan ikke bekreftes';\n  end if;\n  select string_agg(b->>'tekst', '; ') into v_uten from jsonb_array_elements(coalesce(f.data->'bekreft', '[]')) b\n    where not exists (select 1 from jsonb_array_elements(coalesce(new.erklaringer, '[]')) e where e->>'kode' = b->>'kode');\n  if v_uten is not null then\n    raise exception 'Du m\xE5 bekrefte: %', v_uten;\n  end if;\n  if s.brreg_hentet is null or s.brreg_hentet < now() - interval '15 minutes' then\n    raise exception 'Roller m\xE5 hentes p\xE5 nytt fra Br\xF8nn\xF8ysund f\xF8r bekreftelse';\n  end if;\n  new.tid := now();\n  new.rolle_sjekket_tid := s.brreg_hentet;\n  insert into logg (selskap_id, person_id, handling, detaljer)\n  values (f.selskap_id, new.person_id, 'bekreftet_forslag',\n    jsonb_build_object('forslag', f.id, 'type', f.type, 'periode', f.periode, 'erklaringer', new.erklaringer));\n  select count(*) + 1 into antall from bekreftelse where forslag_id = f.id;\n  if antall >= s.kreves_bekreftelser then\n    update forslag set status = 'bekreftet' where id = f.id;\n  end if;\n  return new;\nend $$;\n\n-- Byr\xE5et som bekrefter p\xE5 fullmakt, st\xE5r inne for de samme erkl\xE6ringene. Det skal fremg\xE5 av skjermen.\ncreate or replace function byra_godkjenn(p_forslag uuid[])\nreturns table (forslag_id uuid, selskap text, utfall text, melding text)\nlanguage plpgsql as $$\ndeclare f forslag; v_navn text; v_id uuid;\nbegin\n  foreach v_id in array p_forslag loop\n    forslag_id := v_id; selskap := null; melding := null;\n    begin\n      select * into f from forslag where id = v_id;\n      if f.id is null then raise exception 'Fant ikke forslaget'; end if;\n      select navn into v_navn from selskap s where s.id = f.selskap_id;\n      selskap := v_navn;\n      if not har_fullmakt(f.selskap_id) then raise exception 'Byr\xE5et har ikke fullmakt for %', v_navn; end if;\n      if f.status <> 'klar_til_kontroll' then raise exception 'Forslaget er ikke klart til kontroll'; end if;\n      update forslag set kontrollert_av = min_person_id(), kontrollert_tid = now() where id = v_id;\n      if har_fullmakt(f.selskap_id, f.type) then\n        insert into bekreftelse (forslag_id, person_id, rolle_sjekket_tid, erklaringer)\n        values (v_id, min_person_id(), now(), coalesce(f.data->'bekreft', '[]'));\n        utfall := 'bekreftet';\n      else\n        update forslag set status = 'venter_pa_kunde' where id = v_id;\n        utfall := 'sendt_til_kunde';\n      end if;\n    exception when others then\n      utfall := 'feil'; melding := sqlerrm;\n    end;\n    return next;\n  end loop;\nend $$;\n\n-- 3. Dokumenter: status \xABsignert\xBB og \xABarkivert\xBB settes av signeringen, ikke for h\xE5nd.\n--    Et dokument som er til signering eller signert kan ikke endres eller slettes.\ncreate function dokument_vern() returns trigger language plpgsql as $$\nbegin\n  if current_user <> 'authenticated' then return coalesce(new, old); end if;\n  if tg_op = 'DELETE' then\n    if old.status <> 'utkast' then raise exception 'Bare utkast kan slettes'; end if;\n    return old;\n  end if;\n  if new.status in ('signert', 'arkivert') and (tg_op = 'INSERT' or new.status is distinct from old.status) then\n    raise exception 'Status % settes av signeringen', new.status;\n  end if;\n  if tg_op = 'UPDATE' and old.status <> 'utkast'\n     and (new.innhold, new.tittel, new.type, new.selskap_id) is distinct from (old.innhold, old.tittel, old.type, old.selskap_id) then\n    raise exception 'Et dokument som er sendt til signering kan ikke endres';\n  end if;\n  return new;\nend $$;\ncreate trigger dokument_vern before insert or update or delete on dokument for each row execute function dokument_vern();\n\n-- 4. Kolonner. F\xF8dselsnummer skal aldri kunne leses av innloggede brukere, og p\xE5 en aksjon\xE6r kan bare adressen rettes.\ndo $$\ndeclare r text;\nbegin\n  foreach r in array array['anon', 'authenticated'] loop\n    if exists (select 1 from pg_roles where rolname = r) then\n      execute format('revoke select, insert, update, delete on person from %I', r);\n      execute format('revoke insert, update, delete on aksjonaer from %I', r);\n      execute format('revoke execute on function krev_redigering(uuid) from %I', r);\n    end if;\n  end loop;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then\n    grant select (id, auth_user_id, navn, fodselsdato, epost, mobil, opprettet) on person to authenticated;\n    grant update (adresse, postnr, poststed) on aksjonaer to authenticated;\n  end if;\nend $$;\n";

// supabase/migrations/0011_foring_i_appen.sql
var foring_i_appen_default = "-- Styreportalen: det nettappen trenger for \xE5 legge inn manglende opplysninger og f\xF8re i aksjeeierboken.\n\n-- Forslag som ikke er bekreftet lages p\xE5 nytt n\xE5r grunnlaget endres. Bare tjeneren og funksjonene under kaller denne.\ncreate function oppdater_apne_forslag(p_selskap uuid) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare f record;\nbegin\n  for f in select periode from forslag where selskap_id = p_selskap and type = 'aksjonaerregisteroppgave'\n             and status in ('mangler_opplysninger', 'klar_til_kontroll', 'venter_pa_kunde') and periode ~ '^[0-9]{4}$' loop\n    perform lag_aksjonaeroppgave(p_selskap, f.periode::int);\n  end loop;\nend $$;\n\n-- Postadresse for en aksjon\xE6r. Kj\xF8rer som innlogget bruker: bare den som kan redigere selskapet slipper gjennom.\ncreate function sett_aksjonaer_adresse(p_aksjonaer uuid, p_adresse text, p_postnr text, p_poststed text) returns void\nlanguage plpgsql as $$\ndeclare v_selskap uuid;\nbegin\n  if coalesce(trim(p_adresse), '') = '' or coalesce(trim(p_poststed), '') = '' then raise exception 'Adresse og poststed m\xE5 fylles ut'; end if;\n  if p_postnr !~ '^[0-9]{4}$' then raise exception 'Postnummeret m\xE5 ha fire sifre'; end if;\n  update aksjonaer set adresse = trim(p_adresse), postnr = p_postnr, poststed = trim(p_poststed) where id = p_aksjonaer returning selskap_id into v_selskap;\n  if v_selskap is null then raise exception 'Du kan ikke endre denne aksjon\xE6ren'; end if;\n  perform oppdater_apne_forslag(v_selskap);\nend $$;\n\n-- F\xF8ringer fra nettappen: samme f\xF8ring som f\xF8r, og \xE5pne forslag oppdateres etterp\xE5.\ncreate function for_overdragelse(p_selskap uuid, p_fra_nr bigint, p_til_nr bigint, p_til jsonb, p_dato date, p_data jsonb) returns uuid\nlanguage plpgsql as $$\ndeclare v uuid;\nbegin\n  if p_dato > current_date then raise exception 'Datoen kan ikke v\xE6re frem i tid'; end if;\n  v := aksje_overdragelse(p_selskap, p_fra_nr, p_til_nr, p_til, p_dato, coalesce(p_data, '{}'));\n  perform oppdater_apne_forslag(p_selskap);\n  return v;\nend $$;\n\ncreate function for_utbytte(p_selskap uuid, p_dato date, p_belop_per_aksje numeric) returns uuid\nlanguage plpgsql as $$\ndeclare v uuid;\nbegin\n  if p_dato > current_date then raise exception 'Datoen kan ikke v\xE6re frem i tid'; end if;\n  v := aksje_utbytte(p_selskap, p_dato, jsonb_build_object('belop_per_aksje', p_belop_per_aksje));\n  perform oppdater_apne_forslag(p_selskap);\n  return v;\nend $$;\n\n-- Aksjeeierboken for visning, n\xE5 ogs\xE5 med aksjon\xE6r-id og de enkelte postene, som f\xF8ringsskjemaet trenger.\ncreate or replace function selskap_aksjeeierbok(p_selskap uuid) returns jsonb language sql stable as $$\n  with eiere as (select * from aksjeeierbok_per(p_selskap)),\n       total as (select coalesce(sum(antall), 0) as n from eiere)\n  select jsonb_build_object(\n    'aksjer', (select n from total),\n    'register_aksjer', s.antall_aksjer, 'palydende', s.palydende, 'aksjekapital', s.aksjekapital,\n    'kontroll', aksjeeierbok_kontroll(s.id),\n    'kan_redigere', kan_redigere(s.id),\n    'eiere', coalesce((select jsonb_agg(jsonb_build_object(\n        'aksjonaer_id', a.id, 'navn', e.navn, 'type', case when a.eier_orgnr is not null then 'selskap' else 'person' end, 'orgnr', a.eier_orgnr,\n        'antall', e.antall, 'andel', round(100.0 * e.antall / nullif((select n from total), 0), 2),\n        'aksjenummer', e.aksjenummer, 'forste_erverv', e.forste_erverv) order by e.antall desc, e.navn)\n      from eiere e join aksjonaer a on a.id = e.aksjonaer_id), '[]'),\n    'poster', coalesce((select jsonb_agg(jsonb_build_object('aksjonaer_id', p.aksjonaer_id, 'navn', a.navn, 'fra_nr', p.fra_nr, 'til_nr', p.til_nr) order by p.fra_nr)\n      from aksjepost p join aksjonaer a on a.id = p.aksjonaer_id where p.selskap_id = s.id and p.avhendet is null), '[]'),\n    'hendelser', coalesce((select jsonb_agg(jsonb_build_object(\n        'dato', h.dato, 'type', h.type,\n        'antall', coalesce(h.data->>'antall', h.data->>'nye_aksjer', h.data->>'antall_aksjer'),\n        'fra_nr', h.data->>'fra_nr', 'til_nr', h.data->>'til_nr',\n        'fra', (select navn from aksjonaer where id = (h.data->>'fra_aksjonaer')::uuid),\n        'til', (select navn from aksjonaer where id = (h.data->>'til_aksjonaer')::uuid),\n        'vederlag', h.data->>'vederlag', 'tegningskurs', h.data->>'tegningskurs', 'belop_per_aksje', h.data->>'belop_per_aksje',\n        'tegnere', (select jsonb_agg(t->>'navn') from jsonb_array_elements(coalesce(h.data->'tegnere', h.data->'eiere', '[]')) t)\n      ) order by h.dato desc, h.opprettet desc)\n      from hendelse h where h.selskap_id = s.id), '[]'))\n  from selskap s where s.id = p_selskap\n$$;\n\ndo $$\ndeclare f text; r text;\nbegin\n  foreach f in array array['oppdater_apne_forslag(uuid)', 'sett_aksjonaer_adresse(uuid, text, text, text)',\n                           'for_overdragelse(uuid, bigint, bigint, jsonb, date, jsonb)', 'for_utbytte(uuid, date, numeric)'] loop\n    execute format('revoke execute on function %s from public', f);\n    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;\n  end loop;\n  -- oppdater_apne_forslag har forh\xF8yede rettigheter, men gj\xF8r bare det lag_aksjonaeroppgave tillater: den kontrollerer myndighet selv.\nend $$;\n";

// supabase/migrations/0012_tilgang_i_appen.sql
var tilgang_i_appen_default = "-- Styreportalen: det nettappen trenger for siden \xABPersoner og tilgang\xBB.\n\n-- Byr\xE5ene som er registrert i portalen. Navn og organisasjonsnummer er \xE5pne opplysninger.\ncreate function registrerte_byra() returns table (orgnr text, navn text)\nlanguage sql stable security definer set search_path = public as $$\n  select orgnr, navn from byra order by navn\n$$;\n\n-- Roller og fullmakter for et selskap. Kj\xF8rer som innlogget bruker.\ncreate function selskap_tilganger(p_selskap uuid) returns jsonb language sql stable as $$\n  select jsonb_build_object(\n    'kan_gi_fullmakt', er_admin(s.id),\n    'roller', coalesce((select jsonb_agg(jsonb_build_object('type', r.type, 'navn', coalesce(p.navn, r.enhet_navn),\n                 'niva', case when r.person_id is not null then niva_for_rolle(r.type) end, 'innlogget', p.auth_user_id is not null)\n                 order by r.type, coalesce(p.navn, r.enhet_navn))\n               from rolle r left join person p on p.id = r.person_id where r.selskap_id = s.id and r.gyldig_til is null), '[]'),\n    'fullmakter', coalesce((select jsonb_agg(jsonb_build_object('id', f.id, 'byra', b.navn, 'orgnr', b.orgnr, 'omfang', f.omfang,\n                 'bare_forberede', f.bare_forberede, 'gyldig_til', f.gyldig_til, 'signert_tid', f.signert_tid,\n                 'signert_av', (select navn from person where id = f.signert_av),\n                 'aktiv', f.trukket_tid is null and (f.gyldig_til is null or f.gyldig_til >= current_date), 'trukket_tid', f.trukket_tid)\n                 order by f.signert_tid desc)\n               from fullmakt f join byra b on b.id = f.byra_id where f.selskap_id = s.id), '[]'))\n  from selskap s where s.id = p_selskap\n$$;\n\ndo $$\nbegin\n  revoke execute on function registrerte_byra() from public;\n  if exists (select 1 from pg_roles where rolname = 'anon') then revoke execute on function registrerte_byra() from anon; end if;\nend $$;\n";

// supabase/migrations/0013_signering.sql
var signering_default = "-- Styreportalen: signering av dokumenter.\n-- Et dokument l\xE5ses n\xE5r det sendes til signering. Hver signatar signerer for seg selv, mot et fingeravtrykk av teksten.\n-- Signaturen er forel\xF8pig en registrering i portalen (metode 'test'). BankID-signering er ikke bygget.\n\nalter table dokument add column innhold_sha256 text, add column sendt_tid timestamptz, add column signert_tid timestamptz;\n\ncreate table signatar (\n  dokument_id uuid not null references dokument on delete cascade,\n  person_id uuid not null references person,\n  primary key (dokument_id, person_id)\n);\nalter table signatar enable row level security;\ncreate policy les on signatar for select to authenticated using (\n  exists (select 1 from dokument d where d.id = signatar.dokument_id and har_tilgang(d.selskap_id)));\n\n-- All skriving g\xE5r gjennom funksjonene under. Direkte skriving stenges.\ndo $$\ndeclare r text;\nbegin\n  foreach r in array array['anon', 'authenticated'] loop\n    if exists (select 1 from pg_roles where rolname = r) then\n      execute format('revoke insert, update, delete on dokument, signatur, signatar from %I', r);\n    end if;\n  end loop;\nend $$;\n\ncreate function fingeravtrykk(p_tekst text) returns text language sql immutable as $$\n  select encode(sha256(convert_to(coalesce(p_tekst, ''), 'UTF8')), 'hex')\n$$;\n\ncreate function lag_dokument(p_selskap uuid, p_type text, p_tittel text, p_innhold text) returns uuid\nlanguage plpgsql security definer set search_path = public as $$\ndeclare v_id uuid;\nbegin\n  if min_person_id() is null or not kan_redigere(p_selskap) then raise exception 'Du har ikke myndighet til \xE5 lage dokumenter for selskapet'; end if;\n  if coalesce(btrim(p_tittel), '') = '' or coalesce(btrim(p_innhold), '') = '' then raise exception 'Dokumentet m\xE5 ha tittel og tekst'; end if;\n  if p_innhold like '%[mangler:%' then raise exception 'Dokumentet mangler opplysninger og kan ikke lagres f\xF8r de er fylt inn'; end if;\n  insert into dokument (selskap_id, type, tittel, innhold, opprettet_av)\n  values (p_selskap, coalesce(nullif(btrim(p_type), ''), 'dokument'), btrim(p_tittel), p_innhold, min_person_id()) returning id into v_id;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, min_person_id(), 'dokument_opprettet', jsonb_build_object('dokument', v_id, 'tittel', btrim(p_tittel)));\n  return v_id;\nend $$;\n\ncreate function send_til_signering(p_dokument uuid, p_personer uuid[]) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare d dokument; v_uten int;\nbegin\n  select * into d from dokument where id = p_dokument for update;\n  if d.id is null or min_person_id() is null or not kan_redigere(d.selskap_id) then raise exception 'Du har ikke myndighet til \xE5 sende dokumentet til signering'; end if;\n  if d.status <> 'utkast' then raise exception 'Dokumentet er allerede sendt til signering'; end if;\n  if p_personer is null or cardinality(p_personer) = 0 then raise exception 'Velg minst \xE9n som skal signere'; end if;\n  select count(*) into v_uten from unnest(p_personer) x\n   where not exists (select 1 from rolle r where r.selskap_id = d.selskap_id and r.person_id = x and r.gyldig_til is null);\n  if v_uten > 0 then raise exception 'Alle som skal signere, m\xE5 ha en rolle i selskapet'; end if;\n  insert into signatar (dokument_id, person_id) select distinct p_dokument, x from unnest(p_personer) x;\n  update dokument set status = 'til_signering', innhold_sha256 = fingeravtrykk(innhold), sendt_tid = now() where id = p_dokument;\n  insert into logg (selskap_id, person_id, handling, detaljer)\n  values (d.selskap_id, min_person_id(), 'sendt_til_signering', jsonb_build_object('dokument', p_dokument, 'signatarer', to_jsonb(p_personer), 'sha256', fingeravtrykk(d.innhold)));\nend $$;\n\n-- Signerer for den innloggede. p_sha256 er fingeravtrykket av teksten signataren fikk se.\ncreate function signer_dokument(p_dokument uuid, p_sha256 text) returns text\nlanguage plpgsql security definer set search_path = public as $$\ndeclare d dokument; v_meg uuid := min_person_id(); v_igjen int;\nbegin\n  select * into d from dokument where id = p_dokument for update;\n  if d.id is null or v_meg is null or not exists (select 1 from signatar where dokument_id = p_dokument and person_id = v_meg) then\n    raise exception 'Du er ikke bedt om \xE5 signere dette dokumentet';\n  end if;\n  if d.status <> 'til_signering' then raise exception 'Dokumentet er ikke til signering'; end if;\n  if not exists (select 1 from rolle r where r.selskap_id = d.selskap_id and r.person_id = v_meg and r.gyldig_til is null) then\n    raise exception 'Du har ikke lenger en rolle i selskapet';\n  end if;\n  if d.innhold_sha256 is distinct from fingeravtrykk(d.innhold) or p_sha256 is distinct from d.innhold_sha256 then\n    raise exception 'Teksten stemmer ikke med det som ble sendt til signering';\n  end if;\n  if exists (select 1 from signatur where dokument_id = p_dokument and person_id = v_meg) then raise exception 'Du har allerede signert'; end if;\n  insert into signatur (dokument_id, person_id, metode) values (p_dokument, v_meg, 'test');\n  insert into logg (selskap_id, person_id, handling, detaljer) values (d.selskap_id, v_meg, 'dokument_signert', jsonb_build_object('dokument', p_dokument, 'sha256', d.innhold_sha256, 'metode', 'test'));\n  select count(*) into v_igjen from signatar s where s.dokument_id = p_dokument\n     and not exists (select 1 from signatur g where g.dokument_id = s.dokument_id and g.person_id = s.person_id);\n  if v_igjen = 0 then\n    update dokument set status = 'signert', signert_tid = now() where id = p_dokument;\n    insert into logg (selskap_id, handling, detaljer) values (d.selskap_id, 'dokument_ferdig_signert', jsonb_build_object('dokument', p_dokument));\n    return 'signert';\n  end if;\n  return 'til_signering';\nend $$;\n\n-- Trekker dokumentet tilbake til utkast. Bare f\xF8r noen har signert.\ncreate function trekk_signering(p_dokument uuid) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare d dokument;\nbegin\n  select * into d from dokument where id = p_dokument for update;\n  if d.id is null or min_person_id() is null or not kan_redigere(d.selskap_id) then raise exception 'Du har ikke myndighet til \xE5 trekke dokumentet'; end if;\n  if d.status <> 'til_signering' then raise exception 'Dokumentet er ikke til signering'; end if;\n  if exists (select 1 from signatur where dokument_id = p_dokument) then raise exception 'Noen har allerede signert. Dokumentet kan ikke trekkes'; end if;\n  delete from signatar where dokument_id = p_dokument;\n  update dokument set status = 'utkast', innhold_sha256 = null, sendt_tid = null where id = p_dokument;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (d.selskap_id, min_person_id(), 'signering_trukket', jsonb_build_object('dokument', p_dokument));\nend $$;\n\ncreate function slett_utkast(p_dokument uuid) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare d dokument;\nbegin\n  select * into d from dokument where id = p_dokument for update;\n  if d.id is null or min_person_id() is null or not kan_redigere(d.selskap_id) then raise exception 'Du har ikke myndighet til \xE5 slette dokumentet'; end if;\n  if d.status <> 'utkast' then raise exception 'Bare utkast kan slettes'; end if;\n  delete from dokument where id = p_dokument;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (d.selskap_id, min_person_id(), 'utkast_slettet', jsonb_build_object('dokument', p_dokument, 'tittel', d.tittel));\nend $$;\n\n-- Lesing. Kj\xF8rer som innlogget bruker, s\xE5 tilgangsreglene avgj\xF8r hva som vises.\ncreate function selskap_dokumenter(p_selskap uuid) returns jsonb language sql stable as $$\n  select jsonb_build_object(\n    'kan_redigere', kan_redigere(p_selskap),\n    'kan_signere', coalesce((select jsonb_agg(jsonb_build_object('person_id', p.id, 'navn', p.navn, 'rolle', r.type) order by r.type, p.navn)\n        from (select distinct on (person_id) person_id, type from rolle where selskap_id = p_selskap and gyldig_til is null and person_id is not null order by person_id, type) r\n        join person p on p.id = r.person_id), '[]'),\n    'dokumenter', coalesce((select jsonb_agg(jsonb_build_object(\n        'id', d.id, 'type', d.type, 'tittel', d.tittel, 'status', d.status, 'opprettet', d.opprettet, 'sendt_tid', d.sendt_tid, 'signert_tid', d.signert_tid,\n        'min_tur', d.status = 'til_signering' and exists (select 1 from signatar s where s.dokument_id = d.id and s.person_id = min_person_id())\n                   and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = min_person_id()),\n        'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode) order by p.navn)\n            from signatar s join person p on p.id = s.person_id left join signatur g on g.dokument_id = s.dokument_id and g.person_id = s.person_id\n            where s.dokument_id = d.id), '[]')) order by d.opprettet desc)\n      from dokument d where d.selskap_id = p_selskap), '[]'))\n$$;\n\ncreate function dokument_detalj(p_dokument uuid) returns jsonb language sql stable as $$\n  select jsonb_build_object('id', d.id, 'selskap_id', d.selskap_id, 'tittel', d.tittel, 'type', d.type, 'status', d.status, 'innhold', d.innhold,\n    'sha256', coalesce(d.innhold_sha256, fingeravtrykk(d.innhold)), 'uendret', d.innhold_sha256 is null or d.innhold_sha256 = fingeravtrykk(d.innhold),\n    'sendt_tid', d.sendt_tid, 'signert_tid', d.signert_tid, 'kan_redigere', kan_redigere(d.selskap_id),\n    'min_tur', d.status = 'til_signering' and exists (select 1 from signatar s where s.dokument_id = d.id and s.person_id = min_person_id())\n               and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = min_person_id()),\n    'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode) order by p.navn)\n        from signatar s join person p on p.id = s.person_id left join signatur g on g.dokument_id = s.dokument_id and g.person_id = s.person_id\n        where s.dokument_id = d.id), '[]'))\n  from dokument d where d.id = p_dokument\n$$;\n\ndo $$\ndeclare f text;\nbegin\n  foreach f in array array['lag_dokument(uuid, text, text, text)', 'send_til_signering(uuid, uuid[])', 'signer_dokument(uuid, text)', 'trekk_signering(uuid)', 'slett_utkast(uuid)'] loop\n    execute format('revoke execute on function %s from public', f);\n    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;\n    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;\n  end loop;\nend $$;\n";

// supabase/migrations/0014_arkiv.sql
var arkiv_default = "-- Styrbord: dokumentarkiv med innsyn etter organ.\n-- Hvert dokument h\xF8rer til ett organ. Hvem som f\xE5r se det, avgj\xF8res her i databasen og ikke i nettappen:\n--   styre                             styret og daglig leder\n--   generalforsamling og ekstraordin\xE6r  styret, og n\xE5r protokollen er signert: aksjon\xE6rer og andre med tilgang til selskapet\n--   selskap (vedtekter o.l.)          som generalforsamling\n--   avtale (aksjon\xE6ravtale o.l.)      bare partene, det vil si de som signerer, og den som la den inn\n-- Utkast og dokumenter til signering ses bare av styret, av den som laget dem og av dem som skal signere.\n\ncreate type dokument_organ as enum ('styre', 'generalforsamling', 'ekstraordinaer_generalforsamling', 'selskap', 'avtale');\nalter table dokument add column organ dokument_organ not null default 'selskap', add column motedato date;\n-- Dokumentene som finnes fra f\xF8r, er protokoller fra generalforsamling.\nupdate dokument set organ = 'generalforsamling' where type = 'protokoll';\ncreate index on dokument (selskap_id, organ);\n\ncreate function i_styret(p_selskap uuid) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select exists (select 1 from rolle where selskap_id = p_selskap and person_id = min_person_id() and gyldig_til is null\n                   and type in ('styreleder', 'styremedlem', 'varamedlem', 'daglig_leder'))\n$$;\n\n-- Aksjon\xE6r: st\xE5r i aksjeeierboken som eier av minst \xE9n aksje i dag.\ncreate function er_aksjonaer(p_selskap uuid) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select min_person_id() is not null and exists (\n    select 1 from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id\n    where a.selskap_id = p_selskap and a.person_id = min_person_id() and p.avhendet is null)\n$$;\n\ncreate function kan_se_dokument(d dokument) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select min_person_id() is not null and (\n    d.opprettet_av = min_person_id()\n    or exists (select 1 from signatar s where s.dokument_id = d.id and s.person_id = min_person_id())\n    or (d.organ <> 'avtale' and i_styret(d.selskap_id))\n    or (d.organ in ('generalforsamling', 'ekstraordinaer_generalforsamling', 'selskap')\n        and (har_fullmakt(d.selskap_id)\n             or (d.status in ('signert', 'arkivert') and (har_tilgang(d.selskap_id) or er_aksjonaer(d.selskap_id))))))\n$$;\n\ndrop policy les on dokument;\ncreate policy les on dokument for select to authenticated using (kan_se_dokument(dokument));\ndrop policy les on signatar;\ncreate policy les on signatar for select to authenticated using (\n  exists (select 1 from dokument d where d.id = signatar.dokument_id and kan_se_dokument(d)));\ndrop policy les on signatur;\ncreate policy les on signatur for select to authenticated using (\n  exists (select 1 from dokument d where d.id = signatur.dokument_id and kan_se_dokument(d)));\n\n-- Aksjon\xE6rer ser selskapet i listen sin, men ikke forslag, frister eller tilganger. De f\xF8lger fortsatt har_tilgang.\ndrop policy les on selskap;\ncreate policy les on selskap for select to authenticated using (har_tilgang(id) or er_aksjonaer(id));\n\n-- Nytt dokument, n\xE5 med organ og m\xF8tedato. Uten organ: protokoller legges til generalforsamlingen, resten til selskapet.\ndrop function lag_dokument(uuid, text, text, text);\ncreate function lag_dokument(p_selskap uuid, p_type text, p_tittel text, p_innhold text, p_organ dokument_organ default null, p_motedato date default null) returns uuid\nlanguage plpgsql security definer set search_path = public as $$\ndeclare v_id uuid; v_type text := coalesce(nullif(btrim(p_type), ''), 'dokument');\nbegin\n  if min_person_id() is null or not kan_redigere(p_selskap) then raise exception 'Du har ikke myndighet til \xE5 lage dokumenter for selskapet'; end if;\n  if coalesce(btrim(p_tittel), '') = '' or coalesce(btrim(p_innhold), '') = '' then raise exception 'Dokumentet m\xE5 ha tittel og tekst'; end if;\n  if p_innhold like '%[mangler:%' then raise exception 'Dokumentet mangler opplysninger og kan ikke lagres f\xF8r de er fylt inn'; end if;\n  if p_organ = 'styre' and not i_styret(p_selskap) then raise exception 'Bare styret kan lage styredokumenter'; end if;\n  insert into dokument (selskap_id, type, tittel, innhold, opprettet_av, organ, motedato)\n  values (p_selskap, v_type, btrim(p_tittel), p_innhold, min_person_id(),\n          coalesce(p_organ, case when v_type = 'protokoll' then 'generalforsamling' else 'selskap' end::dokument_organ), p_motedato) returning id into v_id;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, min_person_id(), 'dokument_opprettet', jsonb_build_object('dokument', v_id, 'tittel', btrim(p_tittel)));\n  return v_id;\nend $$;\n\n-- Mine selskaper, n\xE5 ogs\xE5 for aksjon\xE6rer.\ndrop function mine_selskaper();\ncreate function mine_selskaper()\nreturns table (id uuid, orgnr text, navn text, roller text[], niva tilgang_niva, fullmakt boolean,\n               klare int, mangler int, neste_frist date, avvik int, aksjonaer boolean, bare_aksjonaer boolean)\nlanguage sql stable as $$\n  select s.id, s.orgnr, s.navn,\n    coalesce((select array_agg(r.type::text order by r.type) from rolle r\n              where r.selskap_id = s.id and r.person_id = min_person_id() and r.gyldig_til is null), '{}'),\n    mitt_niva(s.id), har_fullmakt(s.id),\n    (select count(*)::int from forslag f where f.selskap_id = s.id and f.status in ('klar_til_kontroll', 'venter_pa_kunde')),\n    (select count(*)::int from forslag f where f.selskap_id = s.id and f.status = 'mangler_opplysninger'),\n    (select min(f.frist) from forslag f where f.selskap_id = s.id and f.status not in ('sendt', 'levert')),\n    case when har_tilgang(s.id) then jsonb_array_length(s.brreg_avvik)\n      + (select count(*)::int from jsonb_array_elements(aksjeeierbok_kontroll(s.id)) k where k->>'kode' <> 'tom') else 0 end,\n    er_aksjonaer(s.id), not har_tilgang(s.id)\n  from selskap s\n  order by s.navn\n$$;\n\n-- Selskapsoversikten f\xE5r med om den innloggede er aksjon\xE6r, og om det er det eneste grunnlaget for innsyn.\nalter function selskap_oversikt(uuid) rename to selskap_oversikt_grunn;\ncreate function selskap_oversikt(p_selskap uuid) returns jsonb language sql stable as $$\n  select selskap_oversikt_grunn(p_selskap) || jsonb_build_object(\n    'aksjonaer', er_aksjonaer(p_selskap), 'bare_aksjonaer', not har_tilgang(p_selskap), 'i_styret', i_styret(p_selskap))\n$$;\n\n-- Arkivet for ett selskap. Listen inneholder bare dokumentene den innloggede har innsyn i, og aldri selve teksten.\ncreate function selskap_arkiv(p_selskap uuid) returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  select case when min_person_id() is null or not (har_tilgang(p_selskap) or er_aksjonaer(p_selskap)) then null else jsonb_build_object(\n    'selskap', jsonb_build_object('id', s.id, 'navn', s.navn, 'orgnr', s.orgnr),\n    'i_styret', i_styret(p_selskap), 'aksjonaer', er_aksjonaer(p_selskap), 'fullmakt', har_fullmakt(p_selskap),\n    'bare_aksjonaer', not har_tilgang(p_selskap), 'kan_redigere', kan_redigere(p_selskap),\n    'dokumenter', coalesce((select jsonb_agg(jsonb_build_object(\n        'id', d.id, 'organ', d.organ, 'type', d.type, 'tittel', d.tittel, 'status', d.status,\n        'motedato', d.motedato, 'dato', coalesce(d.motedato, d.signert_tid::date, d.opprettet::date),\n        'signert_tid', d.signert_tid,\n        'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid) order by p.navn)\n            from signatar x join person p on p.id = x.person_id left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id\n            where x.dokument_id = d.id), '[]'))\n        order by coalesce(d.motedato, d.signert_tid::date, d.opprettet::date) desc, d.opprettet desc)\n      from dokument d where d.selskap_id = p_selskap and kan_se_dokument(d)), '[]')) end\n  from selskap s where s.id = p_selskap\n$$;\n\ncreate function arkiv_dokument(p_dokument uuid) returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  select jsonb_build_object('id', d.id, 'selskap_id', d.selskap_id, 'organ', d.organ, 'type', d.type, 'tittel', d.tittel, 'status', d.status,\n    'motedato', d.motedato, 'innhold', d.innhold, 'sha256', coalesce(d.innhold_sha256, fingeravtrykk(d.innhold)),\n    'uendret', d.innhold_sha256 is null or d.innhold_sha256 = fingeravtrykk(d.innhold), 'signert_tid', d.signert_tid,\n    'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode) order by p.navn)\n        from signatar x join person p on p.id = x.person_id left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id\n        where x.dokument_id = d.id), '[]'))\n  from dokument d where d.id = p_dokument and kan_se_dokument(d)\n$$;\n\ndo $$\ndeclare f text;\nbegin\n  foreach f in array array['lag_dokument(uuid, text, text, text, dokument_organ, date)', 'selskap_arkiv(uuid)', 'arkiv_dokument(uuid)',\n                           'kan_se_dokument(dokument)', 'i_styret(uuid)', 'er_aksjonaer(uuid)'] loop\n    execute format('revoke execute on function %s from public', f);\n    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;\n    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;\n  end loop;\nend $$;\n";

// supabase/migrations/0015_konsernkart.sql
var konsernkart_default = "-- Styrbord: eierskap gjennom holdingselskap, og konsernkartet.\n\n-- Aksjon\xE6r: st\xE5r selv i aksjeeierboken, eller er styreleder eller daglig leder i et selskap som gj\xF8r det.\n-- Bare ett ledd: den som leder holdingselskapet, f\xE5r aksjon\xE6rens innsyn i selskapet det eier aksjer i.\ncreate or replace function er_aksjonaer(p_selskap uuid) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select min_person_id() is not null and exists (\n    select 1 from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id\n    where a.selskap_id = p_selskap and p.avhendet is null\n      and (a.person_id = min_person_id()\n           or exists (select 1 from selskap h join rolle r on r.selskap_id = h.id\n                      where h.orgnr = a.eier_orgnr and r.person_id = min_person_id() and r.gyldig_til is null\n                        and r.type in ('styreleder', 'daglig_leder'))))\n$$;\n\n-- Kartet: hvem som eier hva blant selskapene den innloggede er involvert i.\n-- Viser eierandeler som den innloggede selv har, og andeler eid av selskaper. Andre personers andeler sl\xE5s sammen til \xABandre\xBB.\ncreate function mitt_kart() returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  with mine as (select s.id, s.orgnr, s.navn from selskap s where har_tilgang(s.id) or er_aksjonaer(s.id)),\n  eie as (\n    select a.selskap_id, a.eier_orgnr, a.person_id, min(a.navn) as navn, sum(p.til_nr - p.fra_nr + 1) as antall\n    from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null\n    where a.selskap_id in (select id from mine)\n    group by a.selskap_id, a.eier_orgnr, a.person_id),\n  tot as (select selskap_id, sum(antall) as n from eie group by selskap_id)\n  select case when min_person_id() is null then null else jsonb_build_object(\n    'meg', (select jsonb_build_object('id', id, 'navn', navn) from person where id = min_person_id()),\n    'eierskap', coalesce((select jsonb_agg(jsonb_build_object(\n        'selskap_id', e.selskap_id,\n        'meg', e.person_id is not null and e.person_id = min_person_id(),\n        'eier_selskap_id', (select m.id from mine m where m.orgnr = e.eier_orgnr),\n        'eier_orgnr', e.eier_orgnr, 'eier_navn', e.navn,\n        'antall', e.antall, 'andel', round(100.0 * e.antall / t.n, 1)) order by e.antall desc)\n      from eie e join tot t on t.selskap_id = e.selskap_id\n      where e.eier_orgnr is not null or e.person_id = min_person_id()), '[]'),\n    'andre', coalesce((select jsonb_object_agg(x.selskap_id, x.andel) from (\n        select e.selskap_id, round(100.0 * sum(e.antall) / max(t.n), 1) as andel\n        from eie e join tot t on t.selskap_id = e.selskap_id\n        where e.eier_orgnr is null and e.person_id is distinct from min_person_id() group by e.selskap_id) x), '{}')) end\n$$;\n\nrevoke execute on function mitt_kart() from public;\ndo $$\nbegin\n  if exists (select 1 from pg_roles where rolname = 'anon') then revoke execute on function mitt_kart() from anon; end if;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then grant execute on function mitt_kart() to authenticated; end if;\nend $$;\n";

// supabase/migrations/0016_opplasting.sql
var opplasting_default = "-- Styrbord: opplasting av eldre, signerte dokumenter til arkivet.\n-- Filen ligger i databasen og kan bare n\xE5s gjennom funksjonene her, som f\xF8lger de samme innsynsreglene som resten av arkivet.\n-- Portalen kan ikke kontrollere signaturene p\xE5 et opplastet dokument. Det merkes derfor som opplastet, ikke som signert i portalen.\n\nalter table dokument add column kilde text not null default 'portal' check (kilde in ('portal', 'opplastet'));\n\ncreate table dokument_fil (\n  dokument_id uuid primary key references dokument on delete cascade,\n  filnavn text not null,\n  mime text not null check (mime in ('application/pdf', 'image/jpeg', 'image/png')),\n  storrelse int not null check (storrelse > 0 and storrelse <= 5242880),\n  sha256 text not null,\n  innhold bytea not null,\n  lastet_opp_av uuid references person,\n  lastet_opp timestamptz not null default now()\n);\n-- Ingen leseregel: tabellen n\xE5s bare gjennom funksjonene under.\nalter table dokument_fil enable row level security;\nrevoke all on dokument_fil from public;\ndo $$ begin\n  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on dokument_fil from anon; end if;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on dokument_fil from authenticated; end if;\nend $$;\n\ncreate function last_opp_dokument(p_selskap uuid, p_organ dokument_organ, p_tittel text, p_motedato date, p_filnavn text, p_mime text, p_base64 text) returns uuid\nlanguage plpgsql security definer set search_path = public as $$\ndeclare v_id uuid; v_fil bytea; v_navn text := left(regexp_replace(coalesce(btrim(p_filnavn), ''), '[\\\\/[:cntrl:]]', '_', 'g'), 200);\nbegin\n  if min_person_id() is null or not kan_redigere(p_selskap) then raise exception 'Du har ikke myndighet til \xE5 legge inn dokumenter for selskapet'; end if;\n  if p_organ is null then raise exception 'Velg hvilket organ dokumentet h\xF8rer til'; end if;\n  if p_organ = 'styre' and not i_styret(p_selskap) then raise exception 'Bare styret kan legge inn styredokumenter'; end if;\n  if coalesce(btrim(p_tittel), '') = '' then raise exception 'Dokumentet m\xE5 ha en tittel'; end if;\n  if p_motedato is null then raise exception 'Oppgi m\xF8tedato eller dokumentets dato'; end if;\n  if p_motedato > current_date then raise exception 'Datoen kan ikke v\xE6re fram i tid for et dokument som allerede er signert'; end if;\n  if p_mime not in ('application/pdf', 'image/jpeg', 'image/png') then raise exception 'Bare PDF, JPEG og PNG kan lastes opp'; end if;\n  if length(coalesce(p_base64, '')) > 7200000 then raise exception 'Filen er for stor. Grensen er 5 MB.'; end if;\n  begin v_fil := decode(p_base64, 'base64'); exception when others then raise exception 'Filen kunne ikke leses'; end;\n  if v_fil is null or length(v_fil) = 0 then raise exception 'Filen er tom'; end if;\n  if length(v_fil) > 5242880 then raise exception 'Filen er for stor. Grensen er 5 MB.'; end if;\n  -- Innholdet m\xE5 stemme med filtypen. Det hindrer at noe annet lastes opp under navnet PDF.\n  if (p_mime = 'application/pdf' and substring(v_fil from 1 for 5) <> '\\x255044462d'::bytea)\n     or (p_mime = 'image/jpeg' and substring(v_fil from 1 for 3) <> '\\xffd8ff'::bytea)\n     or (p_mime = 'image/png' and substring(v_fil from 1 for 8) <> '\\x89504e470d0a1a0a'::bytea) then\n    raise exception 'Innholdet i filen stemmer ikke med filtypen';\n  end if;\n  if v_navn = '' then v_navn := 'dokument'; end if;\n  insert into dokument (selskap_id, type, tittel, status, innhold, opprettet_av, organ, motedato, kilde)\n  values (p_selskap, case when p_organ = 'avtale' then 'avtale' when p_organ = 'selskap' then 'dokument' else 'protokoll' end,\n          left(btrim(p_tittel), 200), 'arkivert', null, min_person_id(), p_organ, p_motedato, 'opplastet') returning id into v_id;\n  insert into dokument_fil (dokument_id, filnavn, mime, storrelse, sha256, innhold, lastet_opp_av)\n  values (v_id, v_navn, p_mime, length(v_fil), encode(sha256(v_fil), 'hex'), v_fil, min_person_id());\n  insert into logg (selskap_id, person_id, handling, detaljer)\n  values (p_selskap, min_person_id(), 'dokument_lastet_opp', jsonb_build_object('dokument', v_id, 'tittel', left(btrim(p_tittel), 200), 'organ', p_organ, 'sha256', encode(sha256(v_fil), 'hex')));\n  return v_id;\nend $$;\n\n-- Selve filen, for den som har innsyn i dokumentet.\ncreate function dokument_fil_hent(p_dokument uuid) returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  select jsonb_build_object('filnavn', f.filnavn, 'mime', f.mime, 'storrelse', f.storrelse, 'sha256', f.sha256, 'base64', translate(encode(f.innhold, 'base64'), E'\\n', ''))\n  from dokument d join dokument_fil f on f.dokument_id = d.id\n  where d.id = p_dokument and kan_se_dokument(d)\n$$;\n\n-- Et opplastet dokument kan fjernes av den som la det inn, eller av styreleder og daglig leder. Det loggf\xF8res.\ncreate function slett_opplastet_dokument(p_dokument uuid) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare d dokument;\nbegin\n  select * into d from dokument where id = p_dokument;\n  if d.id is null or min_person_id() is null or not kan_se_dokument(d) then raise exception 'Dokumentet finnes ikke'; end if;\n  if d.kilde <> 'opplastet' then raise exception 'Bare opplastede dokumenter kan fjernes her'; end if;\n  if not (d.opprettet_av = min_person_id() or er_admin(d.selskap_id)) then raise exception 'Du har ikke myndighet til \xE5 fjerne dokumentet'; end if;\n  insert into logg (selskap_id, person_id, handling, detaljer)\n  values (d.selskap_id, min_person_id(), 'opplastet_dokument_fjernet', jsonb_build_object('dokument', d.id, 'tittel', d.tittel, 'organ', d.organ, 'sha256', (select sha256 from dokument_fil where dokument_id = d.id)));\n  delete from dokument where id = d.id;\nend $$;\n\n-- Arkivlisten og dokumentvisningen f\xE5r med om dokumentet er lastet opp, og opplysninger om filen (ikke innholdet).\ncreate or replace function selskap_arkiv(p_selskap uuid) returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  select case when min_person_id() is null or not (har_tilgang(p_selskap) or er_aksjonaer(p_selskap)) then null else jsonb_build_object(\n    'selskap', jsonb_build_object('id', s.id, 'navn', s.navn, 'orgnr', s.orgnr),\n    'i_styret', i_styret(p_selskap), 'aksjonaer', er_aksjonaer(p_selskap), 'fullmakt', har_fullmakt(p_selskap),\n    'bare_aksjonaer', not har_tilgang(p_selskap), 'kan_redigere', kan_redigere(p_selskap),\n    'dokumenter', coalesce((select jsonb_agg(jsonb_build_object(\n        'id', d.id, 'organ', d.organ, 'type', d.type, 'tittel', d.tittel, 'status', d.status, 'kilde', d.kilde,\n        'motedato', d.motedato, 'dato', coalesce(d.motedato, d.signert_tid::date, d.opprettet::date),\n        'signert_tid', d.signert_tid,\n        'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid) order by p.navn)\n            from signatar x join person p on p.id = x.person_id left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id\n            where x.dokument_id = d.id), '[]'))\n        order by coalesce(d.motedato, d.signert_tid::date, d.opprettet::date) desc, d.opprettet desc)\n      from dokument d where d.selskap_id = p_selskap and kan_se_dokument(d)), '[]')) end\n  from selskap s where s.id = p_selskap\n$$;\n\ncreate or replace function arkiv_dokument(p_dokument uuid) returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  select jsonb_build_object('id', d.id, 'selskap_id', d.selskap_id, 'organ', d.organ, 'type', d.type, 'tittel', d.tittel, 'status', d.status, 'kilde', d.kilde,\n    'motedato', d.motedato, 'innhold', d.innhold, 'sha256', coalesce(f.sha256, d.innhold_sha256, fingeravtrykk(d.innhold)),\n    'uendret', case when f.dokument_id is not null then f.sha256 = encode(sha256(f.innhold), 'hex') else d.innhold_sha256 is null or d.innhold_sha256 = fingeravtrykk(d.innhold) end,\n    'signert_tid', d.signert_tid,\n    'fil', case when f.dokument_id is null then null else jsonb_build_object('filnavn', f.filnavn, 'mime', f.mime, 'storrelse', f.storrelse, 'lastet_opp', f.lastet_opp, 'lastet_opp_av', (select navn from person where id = f.lastet_opp_av)) end,\n    'kan_fjerne', d.kilde = 'opplastet' and (d.opprettet_av = min_person_id() or er_admin(d.selskap_id)),\n    'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode) order by p.navn)\n        from signatar x join person p on p.id = x.person_id left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id\n        where x.dokument_id = d.id), '[]'))\n  from dokument d left join dokument_fil f on f.dokument_id = d.id where d.id = p_dokument and kan_se_dokument(d)\n$$;\n\ndo $$\ndeclare f text;\nbegin\n  foreach f in array array['last_opp_dokument(uuid, dokument_organ, text, date, text, text, text)', 'dokument_fil_hent(uuid)', 'slett_opplastet_dokument(uuid)'] loop\n    execute format('revoke execute on function %s from public', f);\n    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;\n    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;\n  end loop;\nend $$;\n";

// supabase/migrations/0017_fodselsnummer.sql
var fodselsnummer_default = "-- Styrbord: kryptert lagring av f\xF8dselsnummer.\n-- Nummeret skrives bare gjennom funksjonen under, lagres kryptert, og kan aldri leses av innloggede eller anonyme.\n-- Krypteringsn\xF8kkelen ligger i et eget skjema som ikke er \xE5pent gjennom API-et. Den ligger likevel i samme database:\n-- det beskytter mot lesing gjennom API-et og mot at tabellen kommer p\xE5 avveie, ikke mot en som har full tilgang til databasen.\n\ndo $$ begin\n  begin create extension if not exists pgcrypto; exception when others then raise notice 'pgcrypto er ikke tilgjengelig. F\xF8dselsnummer kan ikke lagres i denne databasen.'; end;\nend $$;\n\ncreate schema if not exists privat;\nrevoke all on schema privat from public;\ncreate table privat.nokkel (navn text primary key, verdi text not null, opprettet timestamptz not null default now());\ncreate table privat.innstilling (navn text primary key, verdi text not null);\n-- Radniv\xE5sikkerhet uten regler: bare funksjonene under, som kj\xF8rer som eier, n\xE5r tabellene.\nalter table privat.nokkel enable row level security;\nalter table privat.innstilling enable row level security;\nrevoke all on all tables in schema privat from public;\ndo $$ begin\n  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on schema privat from anon; revoke all on all tables in schema privat from anon; end if;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on schema privat from authenticated; revoke all on all tables in schema privat from authenticated; end if;\nend $$;\n-- N\xF8kkelen lages i databasen og forlater den aldri.\ninsert into privat.nokkel (navn, verdi) values ('fnr', replace(gen_random_uuid()::text || gen_random_uuid()::text || gen_random_uuid()::text, '-', ''));\n-- Syntetiske testnumre (m\xE5ned + 80) godtas bare n\xE5r dette er sl\xE5tt p\xE5. Det er av i produksjon.\ninsert into privat.innstilling (navn, verdi) values ('tillat_syntetisk_fnr', 'nei');\n\n-- Gyldig f\xF8dselsnummer eller D-nummer: elleve sifre, gyldig dato og to kontrollsifre.\ncreate function gyldig_fodselsnummer(p_fnr text, p_syntetisk boolean default false) returns boolean\nlanguage plpgsql immutable as $$\ndeclare s int[]; d int; m int; k1 int; k2 int; v1 int[] := array[3,7,6,1,8,9,4,5,2]; v2 int[] := array[5,4,3,2,7,6,5,4,3,2]; i int; sum1 int := 0; sum2 int := 0;\nbegin\n  if p_fnr is null or p_fnr !~ '^[0-9]{11}$' then return false; end if;\n  s := (select array_agg(c::int) from regexp_split_to_table(p_fnr, '') c);\n  d := s[1] * 10 + s[2]; m := s[3] * 10 + s[4];\n  if d > 40 then d := d - 40; end if;                       -- D-nummer\n  if m > 80 then if not p_syntetisk then return false; end if; m := m - 80; end if;   -- syntetisk testnummer\n  if d < 1 or d > 31 or m < 1 or m > 12 then return false; end if;\n  for i in 1..9 loop sum1 := sum1 + s[i] * v1[i]; end loop;\n  k1 := (11 - sum1 % 11) % 11;\n  if k1 = 10 or k1 <> s[10] then return false; end if;\n  for i in 1..10 loop sum2 := sum2 + s[i] * v2[i]; end loop;\n  k2 := (11 - sum2 % 11) % 11;\n  return k2 <> 10 and k2 = s[11];\nend $$;\n\n-- F\xF8dselsnummer for en aksjon\xE6r. Bare den som kan redigere selskapet, kan legge det inn.\n-- Funksjonen gir aldri nummeret tilbake, og det skrives ikke i loggen.\ncreate function sett_aksjonaer_fodselsnummer(p_aksjonaer uuid, p_fnr text) returns void\nlanguage plpgsql security definer set search_path = public, extensions as $$\ndeclare a aksjonaer; pe person; v_fnr text := regexp_replace(coalesce(p_fnr, ''), '[\\s.]', '', 'g'); v_syn boolean; v_dag int; v_mnd int;\nbegin\n  select * into a from aksjonaer where id = p_aksjonaer;\n  if a.id is null or min_person_id() is null or not kan_redigere(a.selskap_id) then raise exception 'Du kan ikke endre denne aksjon\xE6ren'; end if;\n  if a.person_id is null then raise exception 'Aksjon\xE6ren er et selskap og har ikke f\xF8dselsnummer'; end if;\n  if not exists (select 1 from pg_extension where extname = 'pgcrypto') then raise exception 'Kryptert lagring er ikke tilgjengelig her. F\xF8dselsnummeret er ikke lagret.'; end if;\n  v_syn := coalesce((select verdi = 'ja' from privat.innstilling where navn = 'tillat_syntetisk_fnr'), false);\n  if not gyldig_fodselsnummer(v_fnr, v_syn) then raise exception 'F\xF8dselsnummeret er ikke gyldig. Kontroller sifrene.'; end if;\n  select * into pe from person where id = a.person_id;\n  -- Nummeret m\xE5 stemme med f\xF8dselsdatoen portalen har fra f\xF8r. Det fanger opp at nummeret legges p\xE5 feil person.\n  if pe.fodselsdato is not null then\n    v_dag := substr(v_fnr, 1, 2)::int; v_mnd := substr(v_fnr, 3, 2)::int;\n    if v_dag > 40 then v_dag := v_dag - 40; end if;\n    if v_mnd > 80 then v_mnd := v_mnd - 80; end if;\n    if v_dag <> extract(day from pe.fodselsdato) or v_mnd <> extract(month from pe.fodselsdato) or substr(v_fnr, 5, 2) <> to_char(pe.fodselsdato, 'YY') then\n      raise exception 'F\xF8dselsnummeret stemmer ikke med f\xF8dselsdatoen som er registrert p\xE5 personen';\n    end if;\n  end if;\n  update person set fnr_kryptert = pgp_sym_encrypt(v_fnr, (select verdi from privat.nokkel where navn = 'fnr')) where id = pe.id;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (a.selskap_id, min_person_id(), 'fodselsnummer_lagret', jsonb_build_object('aksjonaer', a.id));\n  perform oppdater_apne_forslag(a.selskap_id);\nend $$;\n\n-- Bare tjeneren kan lese nummeret, n\xE5r oppgaven skal sendes til Skatteetaten. Verken innloggede eller anonyme kan kj\xF8re denne.\ncreate function fodselsnummer_for_innsending(p_person uuid) returns text\nlanguage plpgsql stable security definer set search_path = public, extensions as $$\ndeclare v bytea;\nbegin\n  select fnr_kryptert into v from person where id = p_person;\n  if v is null or length(v) < 2 then return null; end if;\n  return pgp_sym_decrypt(v, (select verdi from privat.nokkel where navn = 'fnr'));\nend $$;\n\nrevoke execute on function sett_aksjonaer_fodselsnummer(uuid, text) from public;\nrevoke execute on function fodselsnummer_for_innsending(uuid) from public;\ndo $$ begin\n  if exists (select 1 from pg_roles where rolname = 'anon') then\n    revoke execute on function sett_aksjonaer_fodselsnummer(uuid, text) from anon;\n    revoke execute on function fodselsnummer_for_innsending(uuid) from anon;\n  end if;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then\n    grant execute on function sett_aksjonaer_fodselsnummer(uuid, text) to authenticated;\n    revoke execute on function fodselsnummer_for_innsending(uuid) from authenticated;\n  end if;\n  if exists (select 1 from pg_roles where rolname = 'service_role') then grant execute on function fodselsnummer_for_innsending(uuid) to service_role; end if;\nend $$;\n";

// supabase/migrations/0018_etter_gjennomgang.sql
var etter_gjennomgang_default = `-- Styrbord: rettelser etter den uavhengige sikkerhetsgjennomgangen 31. desember (se GJENNOMGANG.md).

-- Funn 13: innloggede og anonyme skal ikke kunne t\xF8mme tabeller, lage utl\xF8sere eller fremmedn\xF8kler.
revoke truncate, trigger, references on all tables in schema public from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    revoke truncate, trigger, references on all tables in schema public from anon;
    alter default privileges in schema public revoke truncate, trigger, references on tables from anon;
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    revoke truncate, trigger, references on all tables in schema public from authenticated;
    alter default privileges in schema public revoke truncate, trigger, references on tables from authenticated;
  end if;
end $$;

-- Funn 5: den som ikke har innsyn i dokumentet, kan heller ikke sende, trekke eller slette det.
create or replace function send_til_signering(p_dokument uuid, p_personer uuid[]) returns void
language plpgsql security definer set search_path = public as $$
declare d dokument; v_uten int;
begin
  select * into d from dokument where id = p_dokument for update;
  if d.id is null or min_person_id() is null or not kan_redigere(d.selskap_id) or not kan_se_dokument(d) then raise exception 'Du har ikke myndighet til \xE5 sende dokumentet til signering'; end if;
  if d.status <> 'utkast' then raise exception 'Dokumentet er allerede sendt til signering'; end if;
  if p_personer is null or cardinality(p_personer) = 0 then raise exception 'Velg minst \xE9n som skal signere'; end if;
  select count(*) into v_uten from unnest(p_personer) x
   where not exists (select 1 from rolle r where r.selskap_id = d.selskap_id and r.person_id = x and r.gyldig_til is null);
  if v_uten > 0 then raise exception 'Alle som skal signere, m\xE5 ha en rolle i selskapet'; end if;
  insert into signatar (dokument_id, person_id) select distinct p_dokument, x from unnest(p_personer) x;
  update dokument set status = 'til_signering', innhold_sha256 = fingeravtrykk(innhold), sendt_tid = now() where id = p_dokument;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (d.selskap_id, min_person_id(), 'sendt_til_signering', jsonb_build_object('dokument', p_dokument, 'signatarer', to_jsonb(p_personer), 'sha256', fingeravtrykk(d.innhold)));
end $$;
create or replace function trekk_signering(p_dokument uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d dokument;
begin
  select * into d from dokument where id = p_dokument for update;
  if d.id is null or min_person_id() is null or not kan_redigere(d.selskap_id) or not kan_se_dokument(d) then raise exception 'Du har ikke myndighet til \xE5 trekke dokumentet'; end if;
  if d.status <> 'til_signering' then raise exception 'Dokumentet er ikke til signering'; end if;
  if exists (select 1 from signatur where dokument_id = p_dokument) then raise exception 'Noen har allerede signert. Dokumentet kan ikke trekkes'; end if;
  delete from signatar where dokument_id = p_dokument;
  update dokument set status = 'utkast', innhold_sha256 = null, sendt_tid = null where id = p_dokument;
  insert into logg (selskap_id, person_id, handling, detaljer) values (d.selskap_id, min_person_id(), 'signering_trukket', jsonb_build_object('dokument', p_dokument));
end $$;
create or replace function slett_utkast(p_dokument uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d dokument;
begin
  select * into d from dokument where id = p_dokument for update;
  if d.id is null or min_person_id() is null or not kan_redigere(d.selskap_id) or not kan_se_dokument(d) then raise exception 'Du har ikke myndighet til \xE5 slette dokumentet'; end if;
  if d.status <> 'utkast' then raise exception 'Bare utkast kan slettes'; end if;
  delete from dokument where id = p_dokument;
  insert into logg (selskap_id, person_id, handling, detaljer) values (d.selskap_id, min_person_id(), 'utkast_slettet', jsonb_build_object('dokument', p_dokument, 'tittel', d.tittel));
end $$;

-- Funn 4: den som har mistet rollen eller fullmakten, kan ikke fjerne dokumenter fra arkivet.
create or replace function slett_opplastet_dokument(p_dokument uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d dokument;
begin
  select * into d from dokument where id = p_dokument;
  if d.id is null or min_person_id() is null or not kan_se_dokument(d) then raise exception 'Dokumentet finnes ikke'; end if;
  if d.kilde <> 'opplastet' then raise exception 'Bare opplastede dokumenter kan fjernes her'; end if;
  if not (er_admin(d.selskap_id) or (d.opprettet_av = min_person_id() and kan_redigere(d.selskap_id))) then raise exception 'Du har ikke myndighet til \xE5 fjerne dokumentet'; end if;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (d.selskap_id, min_person_id(), 'opplastet_dokument_fjernet', jsonb_build_object('dokument', d.id, 'tittel', d.tittel, 'organ', d.organ, 'sha256', (select sha256 from dokument_fil where dokument_id = d.id)));
  delete from dokument where id = d.id;
end $$;

-- Funn 7: n\xE5r forslaget f\xE5r nytt innhold, gjelder ikke bekreftelser som ble gitt for det gamle.
create or replace function forslag_kontroll_nullstill() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_antall int;
begin
  if new.data is distinct from old.data then
    new.kontrollert_av := null; new.kontrollert_tid := null;
    if new.status not in ('bekreftet', 'sendt', 'levert') then
      delete from bekreftelse where forslag_id = new.id;
      get diagnostics v_antall = row_count;
      if v_antall > 0 then
        insert into logg (selskap_id, handling, detaljer) values (new.selskap_id, 'bekreftelser_falt_bort', jsonb_build_object('forslag', new.id, 'antall', v_antall));
      end if;
    end if;
  end if;
  return new;
end $$;

-- Funn 15: datoer som ikke finnes (31. februar), godtas ikke.
create or replace function gyldig_fodselsnummer(p_fnr text, p_syntetisk boolean default false) returns boolean
language plpgsql immutable as $$
declare s int[]; d int; m int; k1 int; k2 int; v1 int[] := array[3,7,6,1,8,9,4,5,2]; v2 int[] := array[5,4,3,2,7,6,5,4,3,2]; i int; sum1 int := 0; sum2 int := 0;
begin
  if p_fnr is null or p_fnr !~ '^[0-9]{11}$' then return false; end if;
  s := (select array_agg(c::int) from regexp_split_to_table(p_fnr, '') c);
  d := s[1] * 10 + s[2]; m := s[3] * 10 + s[4];
  if d > 40 then d := d - 40; end if;                       -- D-nummer
  if m > 80 then if not p_syntetisk then return false; end if; m := m - 80; end if;   -- syntetisk testnummer
  if d < 1 or d > 31 or m < 1 or m > 12 then return false; end if;
  if d > (array[31, case when (s[5] * 10 + s[6]) % 4 = 0 then 29 else 28 end, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31])[m] then return false; end if;
  for i in 1..9 loop sum1 := sum1 + s[i] * v1[i]; end loop;
  k1 := (11 - sum1 % 11) % 11;
  if k1 = 10 or k1 <> s[10] then return false; end if;
  for i in 1..10 loop sum2 := sum2 + s[i] * v2[i]; end loop;
  k2 := (11 - sum2 % 11) % 11;
  return k2 <> 10 and k2 = s[11];
end $$;

-- Funn 1: f\xF8dselsnummeret lagres per aksjon\xE6r i hvert selskap, ikke p\xE5 personen som er felles for flere selskaper.
-- Da kan ikke ett selskap bytte ut, l\xE5se eller f\xE5 brukt nummeret et annet selskap har lagt inn.
-- Kolonnen person.fnr_kryptert brukes ikke lenger.
create table privat.aksjonaer_fnr (
  aksjonaer_id uuid primary key references public.aksjonaer(id) on delete cascade,
  kryptert bytea not null,
  lagt_inn_av uuid,
  tid timestamptz not null default now());
alter table privat.aksjonaer_fnr enable row level security;
revoke all on privat.aksjonaer_fnr from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on privat.aksjonaer_fnr from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on privat.aksjonaer_fnr from authenticated; end if;
end $$;
update person set fnr_kryptert = null where fnr_kryptert is not null;

create or replace function sett_aksjonaer_fodselsnummer(p_aksjonaer uuid, p_fnr text) returns void
language plpgsql security definer set search_path = public, extensions as $$
declare a aksjonaer; pe person; v_fnr text := regexp_replace(coalesce(p_fnr, ''), '[\\s.]', '', 'g'); v_syn boolean; v_dag int; v_mnd int;
begin
  select * into a from aksjonaer where id = p_aksjonaer;
  if a.id is null or min_person_id() is null or not kan_redigere(a.selskap_id) then raise exception 'Du kan ikke endre denne aksjon\xE6ren'; end if;
  if a.person_id is null then raise exception 'Aksjon\xE6ren er et selskap og har ikke f\xF8dselsnummer'; end if;
  if not exists (select 1 from pg_extension where extname = 'pgcrypto') then raise exception 'Kryptert lagring er ikke tilgjengelig her. F\xF8dselsnummeret er ikke lagret.'; end if;
  v_syn := coalesce((select verdi = 'ja' from privat.innstilling where navn = 'tillat_syntetisk_fnr'), false);
  if not gyldig_fodselsnummer(v_fnr, v_syn) then raise exception 'F\xF8dselsnummeret er ikke gyldig. Kontroller sifrene.'; end if;
  select * into pe from person where id = a.person_id;
  -- Nummeret m\xE5 stemme med f\xF8dselsdatoen portalen har fra f\xF8r. Det fanger opp at nummeret legges p\xE5 feil person.
  if pe.fodselsdato is not null then
    v_dag := substr(v_fnr, 1, 2)::int; v_mnd := substr(v_fnr, 3, 2)::int;
    if v_dag > 40 then v_dag := v_dag - 40; end if;
    if v_mnd > 80 then v_mnd := v_mnd - 80; end if;
    if v_dag <> extract(day from pe.fodselsdato) or v_mnd <> extract(month from pe.fodselsdato) or substr(v_fnr, 5, 2) <> to_char(pe.fodselsdato, 'YY') then
      raise exception 'F\xF8dselsnummeret stemmer ikke med f\xF8dselsdatoen som er registrert p\xE5 personen';
    end if;
  end if;
  insert into privat.aksjonaer_fnr (aksjonaer_id, kryptert, lagt_inn_av)
  values (a.id, pgp_sym_encrypt(v_fnr, (select verdi from privat.nokkel where navn = 'fnr')), min_person_id())
  on conflict (aksjonaer_id) do update set kryptert = excluded.kryptert, lagt_inn_av = excluded.lagt_inn_av, tid = now();
  insert into logg (selskap_id, person_id, handling, detaljer) values (a.selskap_id, min_person_id(), 'fodselsnummer_lagret', jsonb_build_object('aksjonaer', a.id));
  perform oppdater_apne_forslag(a.selskap_id);
end $$;

drop function fodselsnummer_for_innsending(uuid);
-- Bare tjeneren kan lese nummeret, n\xE5r oppgaven skal sendes til Skatteetaten.
create function fodselsnummer_for_innsending(p_aksjonaer uuid) returns text
language plpgsql stable security definer set search_path = public, extensions as $$
declare v bytea;
begin
  select kryptert into v from privat.aksjonaer_fnr where aksjonaer_id = p_aksjonaer;
  if v is null or length(v) < 2 then return null; end if;
  return pgp_sym_decrypt(v, (select verdi from privat.nokkel where navn = 'fnr'));
end $$;
revoke execute on function fodselsnummer_for_innsending(uuid) from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke execute on function fodselsnummer_for_innsending(uuid) from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke execute on function fodselsnummer_for_innsending(uuid) from authenticated; end if;
  if exists (select 1 from pg_roles where rolname = 'service_role') then grant execute on function fodselsnummer_for_innsending(uuid) to service_role; end if;
end $$;

-- Forslaget ser etter nummeret p\xE5 aksjon\xE6ren i dette selskapet.
create or replace function lag_aksjonaeroppgave(p_selskap uuid, p_aar int) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  s selskap;
  v_start date := make_date(p_aar, 1, 1);
  v_slutt date := make_date(p_aar, 12, 31);
  v_mangler jsonb := '[]';
  v_bekreft jsonb := '[]';
  v_kontroller jsonb := '[]';
  v_aksjonaerer jsonb;
  v_hendelser jsonb;
  v_avvik jsonb;
  v_sum_slutt bigint;
  v_utbytte numeric;
  v_uten_id int;
  v_id uuid;
  v_status forslag_status;
  h record;
begin
  perform krev_redigering(p_selskap);
  select * into s from selskap where id = p_selskap;
  if s.id is null then raise exception 'Fant ikke selskapet'; end if;
  select id, status into v_id, v_status from forslag
    where selskap_id = p_selskap and type = 'aksjonaerregisteroppgave' and periode = p_aar::text;
  if v_status in ('bekreftet', 'sendt', 'levert') then
    raise exception 'Oppgaven for % er allerede bekreftet og kan ikke lages p\xE5 nytt', p_aar;
  end if;

  v_avvik := aksjeeierbok_kontroll(p_selskap);
  select coalesce(sum(til_nr - fra_nr + 1), 0) into v_sum_slutt from aksjepost
    where selskap_id = p_selskap and coalesce(gjelder_fra, ervervet) <= v_slutt and (avhendet is null or avhendet > v_slutt);

  -- Kontroll 1: antall aksjer mot Foretaksregisteret
  if v_avvik @> '[{"kode":"tom"}]' then
    v_mangler := v_mangler || jsonb_build_object('kode', 'aksjeeierbok', 'tekst', 'Aksjeeierboken er ikke opprettet');
  end if;
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Antall aksjer stemmer med Foretaksregisteret',
    'ok', v_avvik = '[]' and s.antall_aksjer is not null,
    'detalj', case when v_avvik <> '[]' then v_avvik->0->>'tekst'
                   when s.antall_aksjer is null then 'Antall aksjer er ikke hentet fra registeret'
                   else format('%s aksjer', v_sum_slutt) end);
  if v_avvik <> '[]' and not v_avvik @> '[{"kode":"tom"}]' then
    v_mangler := v_mangler || jsonb_build_object('kode', 'antall_aksjer', 'tekst', v_avvik->0->>'tekst');
  end if;

  -- Aksjon\xE6rer ved \xE5rets start og slutt
  select coalesce(jsonb_agg(jsonb_build_object(
      'aksjonaer_id', a.id, 'navn', a.navn,
      'type', case when a.eier_orgnr is not null then 'selskap' else 'person' end,
      'orgnr', a.eier_orgnr,
      'fodselsdato', pe.fodselsdato,
      'har_fodselsnummer', exists (select 1 from privat.aksjonaer_fnr n where n.aksjonaer_id = a.id),
      'adresse', a.adresse, 'postnr', a.postnr, 'poststed', a.poststed,
      'antall_start', coalesce(st.antall, 0), 'antall_slutt', coalesce(sl.antall, 0),
      'aksjenummer_slutt', sl.aksjenummer,
      'utbytte', null) order by a.navn), '[]')
    into v_aksjonaerer
  from aksjonaer a
  left join person pe on pe.id = a.person_id
  left join aksjeeierbok_per(p_selskap, v_start - 1) st on st.aksjonaer_id = a.id
  left join aksjeeierbok_per(p_selskap, v_slutt) sl on sl.aksjonaer_id = a.id
  where a.selskap_id = p_selskap and (st.antall is not null or sl.antall is not null
     or exists (select 1 from aksjepost p where p.aksjonaer_id = a.id and p.ervervet between v_start and v_slutt));

  -- Kontroll 2: identitet. F\xF8dselsdato er ikke nok, oppgaven krever f\xF8dselsnummer.
  select count(*) into v_uten_id from jsonb_array_elements(v_aksjonaerer) x
    where x->>'type' = 'person' and not (x->>'har_fodselsnummer')::boolean;
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Alle aksjon\xE6rer har f\xF8dselsnummer eller org.nr.',
    'ok', v_uten_id = 0 and jsonb_array_length(v_aksjonaerer) > 0,
    'detalj', case when v_uten_id = 0 then 'I orden' else format('%s mangler f\xF8dselsnummer', v_uten_id) end);
  v_mangler := v_mangler || coalesce((select jsonb_agg(jsonb_build_object('kode', 'fodselsnummer', 'aksjonaer_id', x->>'aksjonaer_id',
      'tekst', format('F\xF8dselsnummer for %s', x->>'navn')))
    from jsonb_array_elements(v_aksjonaerer) x
    where x->>'type' = 'person' and not (x->>'har_fodselsnummer')::boolean), '[]');
  v_mangler := v_mangler || coalesce((select jsonb_agg(jsonb_build_object('kode', 'adresse', 'aksjonaer_id', x->>'aksjonaer_id',
      'tekst', format('Postadresse for %s', x->>'navn')))
    from jsonb_array_elements(v_aksjonaerer) x
    where x->>'postnr' is null), '[]');

  -- Hendelser i \xE5ret
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'type', type, 'dato', dato, 'data', data) order by dato, opprettet), '[]')
    into v_hendelser from hendelse where selskap_id = p_selskap and dato between v_start and v_slutt;
  for h in select * from hendelse where selskap_id = p_selskap and dato between v_start and v_slutt loop
    if h.type = 'overdragelse' and h.data->>'vederlag' is null and coalesce(h.data->>'type', 'salg') = 'salg' then
      v_mangler := v_mangler || jsonb_build_object('kode', 'vederlag', 'hendelse_id', h.id,
        'tekst', format('Vederlag for overdragelsen %s (aksje %s\u2013%s)', to_char(h.dato, 'DD.MM.YYYY'), h.data->>'fra_nr', h.data->>'til_nr'));
    end if;
    if h.type = 'kapitalforhoyelse' and h.data->>'tegningskurs' is null then
      v_mangler := v_mangler || jsonb_build_object('kode', 'tegningskurs', 'hendelse_id', h.id,
        'tekst', format('Tegningskurs for kapitalforh\xF8yelsen %s', to_char(h.dato, 'DD.MM.YYYY')));
    end if;
    if h.type = 'stiftelse' and h.data->>'overkurs_per_aksje' is null then
      v_mangler := v_mangler || jsonb_build_object('kode', 'innbetalt', 'hendelse_id', h.id,
        'tekst', 'Innbetalt bel\xF8p per aksje ved stiftelsen (p\xE5lydende og eventuell overkurs)');
    end if;
  end loop;

  -- Kontroll 3: overdragelser. Portalen kan ikke vite om noe er skjedd utenfor boken, s\xE5 kunden bekrefter.
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Alle overdragelser i \xE5ret er f\xF8rt',
    'ok', null,
    'detalj', format('%s f\xF8rt i %s. M\xE5 bekreftes av kunden.',
      (select count(*) from hendelse where selskap_id = p_selskap and type = 'overdragelse' and dato between v_start and v_slutt), p_aar));
  v_bekreft := v_bekreft || jsonb_build_object('kode', 'hendelser_komplett',
    'tekst', case when jsonb_array_length(v_hendelser) = 0
      then format('Det har ikke v\xE6rt overdragelser, kapitalendringer eller andre aksjehendelser i %s', p_aar)
      else format('Hendelsene som er f\xF8rt er alle aksjehendelsene i %s', p_aar) end);

  -- Utbytte
  select sum((data->>'belop_per_aksje')::numeric) into v_utbytte from hendelse
    where selskap_id = p_selskap and type = 'utbytte' and dato between v_start and v_slutt;
  if v_utbytte is null then
    v_bekreft := v_bekreft || jsonb_build_object('kode', 'utbytte', 'tekst', format('Det er ikke utdelt utbytte i %s', p_aar));
  end if;

  if s.aksjekapital is null or s.palydende is null then
    v_mangler := v_mangler || jsonb_build_object('kode', 'kapital', 'tekst', 'Aksjekapital og p\xE5lydende er ikke hentet fra registeret');
  end if;

  insert into forslag (selskap_id, type, periode, status, frist, data)
  values (p_selskap, 'aksjonaerregisteroppgave', p_aar::text,
    case when v_mangler = '[]' then 'klar_til_kontroll' else 'mangler_opplysninger' end::forslag_status,
    make_date(p_aar + 1, 1, 31),
    jsonb_build_object(
      'aar', p_aar,
      'selskap', jsonb_build_object('orgnr', s.orgnr, 'navn', s.navn, 'aksjekapital', s.aksjekapital,
        'antall_aksjer_register', s.antall_aksjer, 'antall_aksjer_bok', v_sum_slutt, 'palydende', s.palydende),
      'utbytte_per_aksje', v_utbytte,
      'aksjonaerer', v_aksjonaerer,
      'hendelser', v_hendelser,
      'kontroller', v_kontroller,
      'mangler', v_mangler,
      'bekreft', v_bekreft))
  on conflict (selskap_id, type, periode) where periode is not null
    do update set status = excluded.status, frist = excluded.frist, data = excluded.data
  returning id into v_id;
  return v_id;
end $$;
`;

// supabase/migrations/0019_invitasjon.sql
var invitasjon_default = `-- Styrbord: invitasjoner, og eierskap gjennom flere ledd.
-- Alle som sitter i styret, er daglig leder eller eier aksjer direkte eller indirekte, f\xE5r selskapet opp og kan invitere andre.
-- Den som inviteres, m\xE5 logge inn med BankID. Invitasjonen gir ingen myndighet i seg selv: rettighetene f\xF8lger fortsatt
-- av rollen i Br\xF8nn\xF8ysundregistrene og av aksjeeierboken.

-- ---------- Eierskap gjennom flere ledd ----------
-- Aksjon\xE6r: st\xE5r selv i aksjeeierboken, eller eier aksjer i (eller er styreleder eller daglig leder i) et selskap som gj\xF8r det,
-- ogs\xE5 gjennom flere holdingselskaper. H\xF8yst seks ledd, og krysseie g\xE5r ikke i ring.
create or replace function er_aksjonaer(p_selskap uuid) returns boolean
language sql stable security definer set search_path = public as $$
  with recursive eier(orgnr, person_id, dybde) as (
    select a.eier_orgnr, a.person_id, 1 from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null
     where a.selskap_id = p_selskap
    union
    select a.eier_orgnr, a.person_id, e.dybde + 1
      from eier e join selskap h on h.orgnr = e.orgnr
      join aksjonaer a on a.selskap_id = h.id join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null
     where e.orgnr is not null and e.dybde < 6)
  select min_person_id() is not null and exists (
    select 1 from eier e
     where e.person_id = min_person_id()
        or exists (select 1 from selskap h join rolle r on r.selskap_id = h.id
                    where h.orgnr = e.orgnr and r.person_id = min_person_id() and r.gyldig_til is null
                      and r.type in ('styreleder', 'daglig_leder')))
$$;

-- Hvem som kan invitere: styret, daglig leder og eiere (direkte eller indirekte).
create function kan_invitere(p_selskap uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select min_person_id() is not null and (i_styret(p_selskap) or er_aksjonaer(p_selskap))
$$;

-- ---------- Invitasjoner ----------
create table invitasjon (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  person_id uuid references person,          -- personen i registeret eller aksjeeierboken, n\xE5r invitasjonen gjelder en av dem
  navn text not null,
  grunnlag text not null check (grunnlag in ('rolle', 'aksjonaer', 'annet')),
  epost text,
  mobil text,
  kode_sha256 text not null unique,          -- selve koden lagres aldri
  invitert_av uuid not null references person,
  opprettet timestamptz not null default now(),
  utloper timestamptz not null,
  brukt_tid timestamptz,
  brukt_av uuid references person,
  trukket_tid timestamptz,
  check (epost is not null or mobil is not null)
);
create index on invitasjon (selskap_id);
-- Radniv\xE5sikkerhet uten regler: tabellen n\xE5s bare gjennom funksjonene under.
alter table invitasjon enable row level security;
revoke all on invitasjon from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on invitasjon from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on invitasjon from authenticated; end if;
end $$;

-- Testinnlogginger som f\xE5r bruke invitasjoner. Tom liste: ingen. Gjelder bare n\xE5r innloggingen ikke er fra produksjon.
insert into privat.innstilling (navn, verdi) values ('tillatte_test_id', '') on conflict do nothing;

-- Personene det er naturlig \xE5 invitere: de som har rolle i selskapet, og de som st\xE5r i aksjeeierboken.
create function invitasjonsforslag(p_selskap uuid)
returns table (person_id uuid, navn text, grunnlag text[], innlogget boolean)
language sql stable security definer set search_path = public as $$
  select x.person_id, min(pe.navn), array_agg(distinct x.grunnlag order by x.grunnlag), bool_or(pe.auth_user_id is not null)
  from (
    select r.person_id, r.type::text as grunnlag from rolle r
     where r.selskap_id = p_selskap and r.gyldig_til is null and r.person_id is not null
    union
    select a.person_id, 'aksjonaer' from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null
     where a.selskap_id = p_selskap and a.person_id is not null) x
  join person pe on pe.id = x.person_id
  where kan_invitere(p_selskap) and x.person_id is distinct from min_person_id()
  group by x.person_id
$$;

-- Alt siden \xABPersoner og tilgang\xBB trenger om invitasjoner.
-- E-post og mobilnummer vises bare til den som la dem inn, og til styreleder og daglig leder.
create function selskap_invitasjoner(p_selskap uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when not kan_invitere(p_selskap) then jsonb_build_object('kan_invitere', false) else jsonb_build_object(
    'kan_invitere', true,
    'kan_invitere_andre', er_admin(p_selskap),
    'forslag', coalesce((select jsonb_agg(jsonb_build_object('person_id', f.person_id, 'navn', f.navn, 'grunnlag', f.grunnlag, 'innlogget', f.innlogget,
        'invitert', exists (select 1 from invitasjon i where i.selskap_id = p_selskap and i.person_id = f.person_id
                            and i.brukt_tid is null and i.trukket_tid is null and i.utloper > now())) order by f.innlogget, f.navn)
      from invitasjonsforslag(p_selskap) f), '[]'),
    'selskapseiere', coalesce((select jsonb_agg(jsonb_build_object('navn', a.navn, 'orgnr', a.eier_orgnr,
        'i_portalen', exists (select 1 from selskap h where h.orgnr = a.eier_orgnr)) order by a.navn)
      from aksjonaer a where a.selskap_id = p_selskap and a.eier_orgnr is not null
        and exists (select 1 from aksjepost p where p.aksjonaer_id = a.id and p.avhendet is null)), '[]'),
    'invitasjoner', coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'navn', i.navn, 'grunnlag', i.grunnlag,
        'epost', case when i.invitert_av = min_person_id() or er_admin(p_selskap) then i.epost end,
        'mobil', case when i.invitert_av = min_person_id() or er_admin(p_selskap) then i.mobil end,
        'kanal', case when i.epost is not null and i.mobil is not null then 'e-post og mobil' when i.epost is not null then 'e-post' else 'mobil' end,
        'invitert_av', (select navn from person where id = i.invitert_av), 'opprettet', i.opprettet, 'utloper', i.utloper,
        'kan_trekke', i.brukt_tid is null and i.trukket_tid is null and (i.invitert_av = min_person_id() or er_admin(p_selskap)),
        'status', case when i.brukt_tid is not null then 'godtatt' when i.trukket_tid is not null then 'trukket'
                       when i.utloper <= now() then 'utlopt' else 'venter' end) order by i.opprettet desc)
      from invitasjon i where i.selskap_id = p_selskap), '[]')) end
$$;

-- Lager en invitasjon og gir koden tilbake \xE9n gang. Koden lagres bare som fingeravtrykk.
-- p_person: en av personene i forslaget. Uten p_person inviteres en annen person med lesetilgang, og det kan bare styreleder og daglig leder.
create function inviter(p_selskap uuid, p_person uuid, p_navn text, p_epost text, p_mobil text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_navn text; v_grunnlag text; v_id uuid; v_kode text;
  v_epost text := nullif(lower(btrim(coalesce(p_epost, ''))), '');
  v_mobil text := nullif(regexp_replace(coalesce(p_mobil, ''), '[\\s()-]', '', 'g'), '');
  f record;
begin
  if min_person_id() is null or not kan_invitere(p_selskap) then raise exception 'Du kan ikke invitere til dette selskapet'; end if;
  if v_epost is null and v_mobil is null then raise exception 'Legg inn e-postadresse eller mobilnummer'; end if;
  if v_epost is not null and (v_epost !~ '^[^@\\s<>"'',;]+@[^@\\s<>"'',;]+\\.[a-z0-9-]{2,}$' or length(v_epost) > 200) then raise exception 'E-postadressen er ikke gyldig'; end if;
  if v_mobil is not null and v_mobil !~ '^\\+?[0-9]{8,15}$' then raise exception 'Mobilnummeret er ikke gyldig'; end if;
  if p_person is not null then
    select * into f from invitasjonsforslag(p_selskap) x where x.person_id = p_person;
    if f.person_id is null then raise exception 'Personen har ikke rolle i selskapet og st\xE5r ikke i aksjeeierboken'; end if;
    if f.innlogget then raise exception '% har allerede logget inn og trenger ingen invitasjon', f.navn; end if;
    v_navn := f.navn;
    v_grunnlag := case when f.grunnlag = array['aksjonaer'] then 'aksjonaer' else 'rolle' end;
  else
    if not er_admin(p_selskap) then raise exception 'Bare styreleder og daglig leder kan invitere personer uten rolle eller aksjer i selskapet'; end if;
    v_navn := nullif(btrim(regexp_replace(coalesce(p_navn, ''), '\\s+', ' ', 'g')), '');
    if v_navn is null or length(v_navn) > 120 or v_navn ~ '[<>]' then raise exception 'Skriv fullt navn p\xE5 den som inviteres'; end if;
    v_grunnlag := 'annet';
  end if;
  if (select count(*) from invitasjon where selskap_id = p_selskap and brukt_tid is null and trukket_tid is null and utloper > now()) >= 50 then
    raise exception 'Selskapet har for mange \xE5pne invitasjoner. Trekk noen f\xF8r du lager flere.';
  end if;
  -- En ny invitasjon til samme person erstatter den gamle.
  update invitasjon set trukket_tid = now()
   where selskap_id = p_selskap and brukt_tid is null and trukket_tid is null
     and ((p_person is not null and person_id = p_person) or (p_person is null and person_id is null and lower(navn) = lower(v_navn)));
  v_kode := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
  insert into invitasjon (selskap_id, person_id, navn, grunnlag, epost, mobil, kode_sha256, invitert_av, utloper)
  values (p_selskap, p_person, v_navn, v_grunnlag, v_epost, v_mobil, encode(sha256(convert_to(v_kode, 'UTF8')), 'hex'), min_person_id(), now() + interval '14 days')
  returning id into v_id;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (p_selskap, min_person_id(), 'invitasjon_laget', jsonb_build_object('invitasjon', v_id, 'grunnlag', v_grunnlag,
          'kanal', case when v_epost is not null and v_mobil is not null then 'e-post og mobil' when v_epost is not null then 'e-post' else 'mobil' end));
  return jsonb_build_object('id', v_id, 'kode', v_kode, 'navn', v_navn, 'epost', v_epost, 'mobil', v_mobil,
    'selskap', (select navn from selskap where id = p_selskap), 'fra', (select navn from person where id = min_person_id()),
    'utloper', (now() + interval '14 days')::date);
end $$;

create function trekk_invitasjon(p_invitasjon uuid) returns void
language plpgsql security definer set search_path = public as $$
declare i invitasjon;
begin
  select * into i from invitasjon where id = p_invitasjon for update;
  if i.id is null or min_person_id() is null or not (i.invitert_av = min_person_id() or er_admin(i.selskap_id)) then raise exception 'Du kan ikke trekke denne invitasjonen'; end if;
  if i.brukt_tid is not null then raise exception 'Invitasjonen er allerede godtatt'; end if;
  if i.trukket_tid is null then
    update invitasjon set trukket_tid = now() where id = i.id;
    insert into logg (selskap_id, person_id, handling, detaljer) values (i.selskap_id, min_person_id(), 'invitasjon_trukket', jsonb_build_object('invitasjon', i.id));
  end if;
end $$;

-- Den inviterte har logget inn med BankID og \xE5pnet lenken.
-- Koden alene gir ingenting: den innloggede m\xE5 v\xE6re personen invitasjonen gjelder (navn og f\xF8dselsdato fra BankID).
create function godta_invitasjon(p_kode text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  i invitasjon; meg uuid := min_person_id(); pe person;
  m jsonb := nullif(current_setting('request.jwt.claims', true), '')::jsonb -> 'app_metadata';
  v_ugyldig constant text := 'Invitasjonen er ikke gyldig lenger. Be om en ny.';
  v_annen constant text := 'Invitasjonen gjelder en annen person enn den som er logget inn';
begin
  if auth.uid() is null then raise exception 'Du m\xE5 v\xE6re innlogget'; end if;
  select * into i from invitasjon where kode_sha256 = encode(sha256(convert_to(coalesce(p_kode, ''), 'UTF8')), 'hex') for update;
  if i.id is null or i.trukket_tid is not null then raise exception '%', v_ugyldig; end if;
  if i.brukt_tid is not null then
    if meg is not null and i.brukt_av = meg then return jsonb_build_object('selskap_id', i.selskap_id, 'selskap', (select navn from selskap where id = i.selskap_id)); end if;
    raise exception '%', v_ugyldig;
  end if;
  if i.utloper <= now() then raise exception '%', v_ugyldig; end if;

  -- F\xF8rste innlogging: personen opprettes eller kobles ut fra navn og f\xF8dselsdato som BankID har bekreftet.
  if meg is null then
    if m is null or coalesce(m->>'navn', '') = '' or coalesce(m->>'fodselsdato', '') !~ '^\\d{4}-\\d{2}-\\d{2}$' then raise exception 'Portalen fikk ikke navn og f\xF8dselsdato fra BankID'; end if;
    if m->>'miljo' is distinct from 'produksjon' and not coalesce(m->>'test_id', '') = any (
         string_to_array(replace((select verdi from privat.innstilling where navn = 'tillatte_test_id'), ' ', ''), ',')) then
      raise exception 'Denne testinnloggingen er ikke godkjent enn\xE5';
    end if;
    if lower(btrim(m->>'navn')) <> lower(btrim(i.navn)) then raise exception '%', v_annen; end if;
    meg := knytt_innlogget(auth.uid(), m->>'navn', (m->>'fodselsdato')::date);
  end if;
  select * into pe from person where id = meg;
  if lower(btrim(pe.navn)) <> lower(btrim(i.navn)) then raise exception '%', v_annen; end if;

  -- Invitasjonen gjelder \xE9n bestemt person i registeret eller aksjeeierboken. Samme navn med annen f\xF8dselsdato er en annen person.
  if i.person_id is not null and i.person_id <> meg then raise exception '%', v_annen; end if;

  if i.grunnlag = 'annet' then
    -- Lesetilgang gitt av styreleder eller daglig leder. Den som inviterte, m\xE5 fortsatt ha myndigheten.
    if not exists (select 1 from rolle where selskap_id = i.selskap_id and person_id = i.invitert_av and gyldig_til is null and type in ('styreleder', 'daglig_leder')) then
      raise exception '%', v_ugyldig;
    end if;
    insert into tilgang (selskap_id, person_id, niva, grunnlag, status, godkjent_av, godkjent_tid)
    values (i.selskap_id, meg, 'leser', 'invitasjon', 'aktiv', i.invitert_av, now())
    on conflict (selskap_id, person_id) do update set status = 'aktiv', godkjent_av = excluded.godkjent_av, godkjent_tid = now()
      where tilgang.status <> 'aktiv';
  end if;

  update invitasjon set brukt_tid = now(), brukt_av = meg where id = i.id;
  insert into logg (selskap_id, person_id, handling, detaljer) values (i.selskap_id, meg, 'invitasjon_godtatt', jsonb_build_object('invitasjon', i.id));
  return jsonb_build_object('selskap_id', i.selskap_id, 'selskap', (select navn from selskap where id = i.selskap_id));
end $$;

-- Oversikten sier om den innloggede kan invitere.
create or replace function selskap_oversikt(p_selskap uuid) returns jsonb language sql stable as $$
  select selskap_oversikt_grunn(p_selskap) || jsonb_build_object(
    'aksjonaer', er_aksjonaer(p_selskap), 'bare_aksjonaer', not har_tilgang(p_selskap), 'i_styret', i_styret(p_selskap),
    'kan_invitere', kan_invitere(p_selskap))
$$;

do $$
declare f text;
begin
  foreach f in array array['kan_invitere(uuid)', 'invitasjonsforslag(uuid)', 'selskap_invitasjoner(uuid)', 'inviter(uuid, uuid, text, text, text)',
                           'trekk_invitasjon(uuid)', 'godta_invitasjon(text)'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;
  end loop;
  -- Forslagslisten brukes bare av funksjonene over.
  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke execute on function invitasjonsforslag(uuid) from authenticated; end if;
end $$;
`;

// supabase/migrations/0020_styremoter.sql
var styremoter_default = "-- Styrbord: m\xF8tekalender for styret (styrem\xF8ter og generalforsamling), og innspill til \xABEventuelt\xBB\n-- fra styremedlemmene helt fram til styrem\xF8tet starter.\n-- Bare styret og daglig leder ser m\xF8tene og innspillene. Regnskapsbyr\xE5 og aksjon\xE6rer gj\xF8r det ikke.\n\ncreate table styremote (\n  id uuid primary key default gen_random_uuid(),\n  selskap_id uuid not null references selskap on delete cascade,\n  slag text not null default 'styremote' check (slag in ('styremote', 'generalforsamling')),\n  dato date not null,\n  klokkeslett text not null check (klokkeslett ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),\n  tid timestamptz not null,                   -- m\xF8testart, norsk tid\n  sted text,\n  status text not null default 'planlagt' check (status in ('planlagt', 'avlyst')),\n  opprettet_av uuid not null references person,\n  opprettet timestamptz not null default now()\n);\ncreate index on styremote (selskap_id, tid);\n\ncreate table moteinnspill (\n  id uuid primary key default gen_random_uuid(),\n  mote_id uuid not null references styremote on delete cascade,\n  person_id uuid not null references person,\n  tekst text not null check (length(tekst) between 1 and 1000),\n  opprettet timestamptz not null default now()\n);\ncreate index on moteinnspill (mote_id);\n\n-- Radniv\xE5sikkerhet uten regler: tabellene n\xE5s bare gjennom funksjonene under.\nalter table styremote enable row level security;\nalter table moteinnspill enable row level security;\nrevoke all on styremote, moteinnspill from public;\ndo $$ begin\n  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on styremote, moteinnspill from anon; end if;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on styremote, moteinnspill from authenticated; end if;\nend $$;\n\ncreate function motestart(p_dato date, p_klokkeslett text) returns timestamptz\nlanguage sql stable as $$ select (p_dato + p_klokkeslett::time) at time zone 'Europe/Oslo' $$;\n\n-- Styreleder eller daglig leder setter opp m\xF8tet.\ncreate function planlegg_styremote(p_selskap uuid, p_dato date, p_klokkeslett text, p_sted text, p_slag text default 'styremote') returns uuid\nlanguage plpgsql security definer set search_path = public as $$\ndeclare v_kl text := replace(btrim(coalesce(p_klokkeslett, '')), '.', ':'); v_sted text := nullif(btrim(regexp_replace(coalesce(p_sted, ''), '\\s+', ' ', 'g')), ''); v_id uuid;\nbegin\n  if min_person_id() is null or not er_admin(p_selskap) then raise exception 'Bare styreleder og daglig leder kan sette opp m\xF8ter'; end if;\n  if coalesce(p_slag, '') not in ('styremote', 'generalforsamling') then raise exception 'Ukjent m\xF8teslag'; end if;\n  if (select count(*) from styremote where selskap_id = p_selskap and status = 'planlagt' and tid > now()) >= 40 then raise exception 'Selskapet har for mange planlagte m\xF8ter'; end if;\n  if p_dato is null then raise exception 'Velg m\xF8tedato'; end if;\n  if v_kl ~ '^[0-9]:' then v_kl := '0' || v_kl; end if;\n  if v_kl !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then raise exception 'Skriv klokkeslett som 10.00'; end if;\n  if motestart(p_dato, v_kl) <= now() then raise exception 'M\xF8tet m\xE5 v\xE6re fram i tid'; end if;\n  if length(coalesce(v_sted, '')) > 200 then raise exception 'M\xF8testedet er for langt'; end if;\n  insert into styremote (selskap_id, slag, dato, klokkeslett, tid, sted, opprettet_av)\n  values (p_selskap, p_slag, p_dato, v_kl, motestart(p_dato, v_kl), v_sted, min_person_id()) returning id into v_id;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, min_person_id(), 'styremote_planlagt', jsonb_build_object('mote', v_id, 'slag', p_slag, 'dato', p_dato));\n  return v_id;\nend $$;\n\ncreate function avlys_styremote(p_mote uuid) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare m styremote;\nbegin\n  select * into m from styremote where id = p_mote for update;\n  if m.id is null or min_person_id() is null or not er_admin(m.selskap_id) then raise exception 'Bare styreleder og daglig leder kan avlyse m\xF8ter'; end if;\n  if m.status <> 'planlagt' or m.tid <= now() then raise exception 'M\xF8tet kan ikke avlyses'; end if;\n  update styremote set status = 'avlyst' where id = m.id;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (m.selskap_id, min_person_id(), 'styremote_avlyst', jsonb_build_object('mote', m.id));\nend $$;\n\n-- Innspill til \xABEventuelt\xBB. \xC5pent for styret og daglig leder til m\xF8tet starter.\ncreate function legg_inn_innspill(p_mote uuid, p_tekst text) returns uuid\nlanguage plpgsql security definer set search_path = public as $$\ndeclare m styremote; v_tekst text := btrim(regexp_replace(coalesce(p_tekst, ''), '\\s+', ' ', 'g')); v_id uuid;\nbegin\n  select * into m from styremote where id = p_mote;\n  if m.id is null or min_person_id() is null or not i_styret(m.selskap_id) then raise exception 'Bare styret kan melde saker til styrem\xF8tet'; end if;\n  if m.slag <> 'styremote' then raise exception 'Saker til Eventuelt meldes bare til styrem\xF8ter'; end if;\n  if m.status <> 'planlagt' then raise exception 'M\xF8tet er avlyst'; end if;\n  if m.tid <= now() then raise exception 'M\xF8tet har startet. Innspill kan ikke meldes inn lenger.'; end if;\n  if v_tekst = '' then raise exception 'Skriv hva saken gjelder'; end if;\n  if length(v_tekst) > 1000 then raise exception 'Innspillet er for langt (h\xF8yst 1000 tegn)'; end if;\n  if (select count(*) from moteinnspill where mote_id = m.id) >= 50 then raise exception 'M\xF8tet har for mange innspill'; end if;\n  insert into moteinnspill (mote_id, person_id, tekst) values (m.id, min_person_id(), v_tekst) returning id into v_id;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (m.selskap_id, min_person_id(), 'moteinnspill_meldt', jsonb_build_object('mote', m.id, 'innspill', v_id));\n  return v_id;\nend $$;\n\n-- Den som meldte saken, kan trekke den til m\xF8tet starter.\ncreate function trekk_innspill(p_innspill uuid) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare i moteinnspill; m styremote;\nbegin\n  select * into i from moteinnspill where id = p_innspill;\n  select * into m from styremote where id = i.mote_id;\n  if i.id is null or min_person_id() is null or i.person_id <> min_person_id() or not i_styret(m.selskap_id) then raise exception 'Du kan bare trekke dine egne innspill'; end if;\n  if m.tid <= now() then raise exception 'M\xF8tet har startet. Innspillet kan ikke trekkes.'; end if;\n  delete from moteinnspill where id = i.id;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (m.selskap_id, min_person_id(), 'moteinnspill_trukket', jsonb_build_object('mote', m.id, 'innspill', i.id));\nend $$;\n\n-- M\xF8tene fra og med 1. januar i \xE5r, med innspillene, og hvor mange eiere selskapet har (styrer forslaget til \xE5rsplan).\ncreate function selskap_styremoter(p_selskap uuid) returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  select case when min_person_id() is null or not i_styret(p_selskap) then null else jsonb_build_object(\n    'kan_planlegge', er_admin(p_selskap),\n    'antall_eiere', (select count(distinct a.id) from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null where a.selskap_id = p_selskap),\n    'moter', coalesce((select jsonb_agg(jsonb_build_object(\n        'id', m.id, 'slag', m.slag, 'dato', m.dato, 'klokkeslett', m.klokkeslett, 'sted', m.sted, 'status', m.status,\n        'kommende', m.tid > now(), 'apent', m.slag = 'styremote' and m.tid > now(), 'kan_avlyses', m.tid > now(),\n        'innspill', coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'tekst', i.tekst, 'fra', pe.navn, 'opprettet', i.opprettet,\n              'mitt', i.person_id = min_person_id()) order by i.opprettet)\n            from moteinnspill i join person pe on pe.id = i.person_id where i.mote_id = m.id), '[]')) order by m.tid)\n      from styremote m where m.selskap_id = p_selskap and m.status = 'planlagt' and m.dato >= date_trunc('year', current_date)::date), '[]')) end\n$$;\n\ndo $$\ndeclare f text;\nbegin\n  foreach f in array array['planlegg_styremote(uuid, date, text, text, text)', 'avlys_styremote(uuid)', 'legg_inn_innspill(uuid, text)',\n                           'trekk_innspill(uuid)', 'selskap_styremoter(uuid)'] loop\n    execute format('revoke execute on function %s from public', f);\n    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;\n    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;\n  end loop;\nend $$;\n";

// supabase/migrations/0021_enkel_signering.sql
var enkel_signering_default = `-- Styrbord: enkel signering for alle i og rundt selskapet.
-- Daglig leder eller styreleder kan sende et dokument (avtale, arbeidsavtale eller annet) til signering hos personer
-- uten rolle i selskapet. De f\xE5r en personlig lenke, logger inn med BankID og ser bare dette ene dokumentet.
-- Alle f\xE5r en samlet liste over det som venter p\xE5 deres signatur, p\xE5 tvers av selskaper.

alter table signatar add column ekstern boolean not null default false;   -- bedt om \xE5 signere uten rolle i selskapet
alter table invitasjon add column dokument_id uuid references dokument on delete cascade;
alter table invitasjon drop constraint invitasjon_grunnlag_check;
alter table invitasjon add constraint invitasjon_grunnlag_check check (grunnlag in ('rolle', 'aksjonaer', 'annet', 'signatar'));
alter table invitasjon add constraint invitasjon_signatar_dokument check ((grunnlag = 'signatar') = (dokument_id is not null));
create index on invitasjon (dokument_id) where dokument_id is not null;

-- Inviterte som enn\xE5 ikke har logget inn og blitt signatarer. Bare for den som kan se dokumentet.
create function invitasjon_venter(p_dokument uuid) returns table (navn text)
language sql stable security definer set search_path = public as $$
  select i.navn from invitasjon i join dokument d on d.id = i.dokument_id
   where i.dokument_id = p_dokument and i.brukt_tid is null and i.trukket_tid is null and kan_se_dokument(d)
$$;

-- Dokumentet er ferdig signert n\xE5r alle signatarer har signert og ingen inviterte gjenst\xE5r.
create function fullfor_hvis_ferdig(p_dokument uuid) returns text
language plpgsql security definer set search_path = public as $$
declare d dokument; v_igjen int;
begin
  select * into d from dokument where id = p_dokument for update;
  if d.status <> 'til_signering' then return d.status::text; end if;
  select (select count(*) from signatar s where s.dokument_id = p_dokument
            and not exists (select 1 from signatur g where g.dokument_id = s.dokument_id and g.person_id = s.person_id))
       + (select count(*) from invitasjon i where i.dokument_id = p_dokument and i.brukt_tid is null and i.trukket_tid is null)
    into v_igjen;
  if v_igjen = 0 and exists (select 1 from signatur where dokument_id = p_dokument) then
    update dokument set status = 'signert', signert_tid = now() where id = p_dokument;
    insert into logg (selskap_id, handling, detaljer) values (d.selskap_id, 'dokument_ferdig_signert', jsonb_build_object('dokument', p_dokument));
    return 'signert';
  end if;
  return 'til_signering';
end $$;

create or replace function signer_dokument(p_dokument uuid, p_sha256 text) returns text
language plpgsql security definer set search_path = public as $$
declare d dokument; v_meg uuid := min_person_id(); v_igjen int;
begin
  select * into d from dokument where id = p_dokument for update;
  if d.id is null or v_meg is null or not exists (select 1 from signatar where dokument_id = p_dokument and person_id = v_meg) then
    raise exception 'Du er ikke bedt om \xE5 signere dette dokumentet';
  end if;
  if d.status <> 'til_signering' then raise exception 'Dokumentet er ikke til signering'; end if;
  -- Den som er bedt om \xE5 signere uten \xE5 ha rolle i selskapet (ansatt, motpart), trenger ingen rolle.
  if not (select ekstern from signatar where dokument_id = p_dokument and person_id = v_meg)
     and not exists (select 1 from rolle r where r.selskap_id = d.selskap_id and r.person_id = v_meg and r.gyldig_til is null) then
    raise exception 'Du har ikke lenger en rolle i selskapet';
  end if;
  if d.innhold_sha256 is distinct from fingeravtrykk(d.innhold) or p_sha256 is distinct from d.innhold_sha256 then
    raise exception 'Teksten stemmer ikke med det som ble sendt til signering';
  end if;
  if exists (select 1 from signatur where dokument_id = p_dokument and person_id = v_meg) then raise exception 'Du har allerede signert'; end if;
  insert into signatur (dokument_id, person_id, metode) values (p_dokument, v_meg, 'test');
  insert into logg (selskap_id, person_id, handling, detaljer) values (d.selskap_id, v_meg, 'dokument_signert', jsonb_build_object('dokument', p_dokument, 'sha256', d.innhold_sha256, 'metode', 'test'));
  return fullfor_hvis_ferdig(p_dokument);
end $$;

create or replace function trekk_signering(p_dokument uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d dokument;
begin
  select * into d from dokument where id = p_dokument for update;
  if d.id is null or min_person_id() is null or not kan_redigere(d.selskap_id) or not kan_se_dokument(d) then raise exception 'Du har ikke myndighet til \xE5 trekke dokumentet'; end if;
  if d.status <> 'til_signering' then raise exception 'Dokumentet er ikke til signering'; end if;
  if exists (select 1 from signatur where dokument_id = p_dokument) then raise exception 'Noen har allerede signert. Dokumentet kan ikke trekkes'; end if;
  delete from signatar where dokument_id = p_dokument;
  update invitasjon set trukket_tid = now() where dokument_id = p_dokument and brukt_tid is null and trukket_tid is null;
  update dokument set status = 'utkast', innhold_sha256 = null, sendt_tid = null where id = p_dokument;
  insert into logg (selskap_id, person_id, handling, detaljer) values (d.selskap_id, min_person_id(), 'signering_trukket', jsonb_build_object('dokument', p_dokument));
end $$;

-- Send til signering, ogs\xE5 til personer uten rolle i selskapet.
-- p_andre: [{"navn": "...", "epost": "...", "mobil": "..."}]. Bare styreleder og daglig leder kan be andre om \xE5 signere.
-- Gir tilbake \xE9n personlig lenkekode per invitert, \xE9n gang.
create function send_til_signering_med_andre(p_dokument uuid, p_personer uuid[], p_andre jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  d dokument; v_uten int; a jsonb; v_navn text; v_epost text; v_mobil text; v_kode text; v_id uuid; v_ut jsonb := '[]';
  v_personer uuid[] := coalesce(p_personer, '{}'); v_andre jsonb := coalesce(p_andre, '[]');
begin
  -- Noen klienter sender listen som en JSON-tekst. Da pakkes den ut.
  if jsonb_typeof(v_andre) = 'string' then v_andre := (v_andre #>> '{}')::jsonb; end if;
  select * into d from dokument where id = p_dokument for update;
  if d.id is null or min_person_id() is null or not kan_redigere(d.selskap_id) or not kan_se_dokument(d) then raise exception 'Du har ikke myndighet til \xE5 sende dokumentet til signering'; end if;
  if d.status <> 'utkast' then raise exception 'Dokumentet er allerede sendt til signering'; end if;
  if jsonb_typeof(v_andre) <> 'array' or jsonb_array_length(v_andre) > 10 then raise exception 'H\xF8yst ti personer utenfor selskapet kan inviteres om gangen'; end if;
  if cardinality(v_personer) = 0 and jsonb_array_length(v_andre) = 0 then raise exception 'Velg minst \xE9n som skal signere'; end if;
  if jsonb_array_length(v_andre) > 0 and not er_admin(d.selskap_id) then raise exception 'Bare styreleder og daglig leder kan be personer uten rolle i selskapet om \xE5 signere'; end if;
  select count(*) into v_uten from unnest(v_personer) x
   where not exists (select 1 from rolle r where r.selskap_id = d.selskap_id and r.person_id = x and r.gyldig_til is null);
  if v_uten > 0 then raise exception 'Personene du krysser av, m\xE5 ha en rolle i selskapet. Andre inviteres med navn og e-post eller mobil.'; end if;
  insert into signatar (dokument_id, person_id) select distinct p_dokument, x from unnest(v_personer) x;
  update dokument set status = 'til_signering', innhold_sha256 = fingeravtrykk(innhold), sendt_tid = now() where id = p_dokument;
  for a in select * from jsonb_array_elements(v_andre) loop
    v_navn := nullif(btrim(regexp_replace(coalesce(a->>'navn', ''), '\\s+', ' ', 'g')), '');
    v_epost := nullif(lower(btrim(coalesce(a->>'epost', ''))), '');
    v_mobil := nullif(regexp_replace(coalesce(a->>'mobil', ''), '[\\s()-]', '', 'g'), '');
    if v_navn is null or length(v_navn) > 120 or v_navn ~ '[<>]' then raise exception 'Skriv fullt navn p\xE5 den som skal signere'; end if;
    if v_epost is null and v_mobil is null then raise exception 'Legg inn e-postadresse eller mobilnummer for %', v_navn; end if;
    if v_epost is not null and (v_epost !~ '^[^@\\s<>"'',;]+@[^@\\s<>"'',;]+\\.[a-z0-9-]{2,}$' or length(v_epost) > 200) then raise exception 'E-postadressen til % er ikke gyldig', v_navn; end if;
    if v_mobil is not null and v_mobil !~ '^\\+?[0-9]{8,15}$' then raise exception 'Mobilnummeret til % er ikke gyldig', v_navn; end if;
    v_kode := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
    insert into invitasjon (selskap_id, dokument_id, navn, grunnlag, epost, mobil, kode_sha256, invitert_av, utloper)
    values (d.selskap_id, p_dokument, v_navn, 'signatar', v_epost, v_mobil, encode(sha256(convert_to(v_kode, 'UTF8')), 'hex'), min_person_id(), now() + interval '14 days')
    returning id into v_id;
    v_ut := v_ut || jsonb_build_object('id', v_id, 'kode', v_kode, 'navn', v_navn, 'epost', v_epost, 'mobil', v_mobil, 'dokument', d.tittel,
      'selskap', (select navn from selskap where id = d.selskap_id), 'fra', (select navn from person where id = min_person_id()),
      'utloper', (now() + interval '14 days')::date);
  end loop;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (d.selskap_id, min_person_id(), 'sendt_til_signering', jsonb_build_object('dokument', p_dokument, 'signatarer', to_jsonb(v_personer),
          'inviterte', jsonb_array_length(v_andre), 'sha256', fingeravtrykk(d.innhold)));
  return v_ut;
end $$;

-- Invitasjoner til \xE5 signere h\xF8rer til dokumentet, ikke til listen under Personer og tilgang.
create or replace function inviter(p_selskap uuid, p_person uuid, p_navn text, p_epost text, p_mobil text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_navn text; v_grunnlag text; v_id uuid; v_kode text;
  v_epost text := nullif(lower(btrim(coalesce(p_epost, ''))), '');
  v_mobil text := nullif(regexp_replace(coalesce(p_mobil, ''), '[\\s()-]', '', 'g'), '');
  f record;
begin
  if min_person_id() is null or not kan_invitere(p_selskap) then raise exception 'Du kan ikke invitere til dette selskapet'; end if;
  if v_epost is null and v_mobil is null then raise exception 'Legg inn e-postadresse eller mobilnummer'; end if;
  if v_epost is not null and (v_epost !~ '^[^@\\s<>"'',;]+@[^@\\s<>"'',;]+\\.[a-z0-9-]{2,}$' or length(v_epost) > 200) then raise exception 'E-postadressen er ikke gyldig'; end if;
  if v_mobil is not null and v_mobil !~ '^\\+?[0-9]{8,15}$' then raise exception 'Mobilnummeret er ikke gyldig'; end if;
  if p_person is not null then
    select * into f from invitasjonsforslag(p_selskap) x where x.person_id = p_person;
    if f.person_id is null then raise exception 'Personen har ikke rolle i selskapet og st\xE5r ikke i aksjeeierboken'; end if;
    if f.innlogget then raise exception '% har allerede logget inn og trenger ingen invitasjon', f.navn; end if;
    v_navn := f.navn;
    v_grunnlag := case when f.grunnlag = array['aksjonaer'] then 'aksjonaer' else 'rolle' end;
  else
    if not er_admin(p_selskap) then raise exception 'Bare styreleder og daglig leder kan invitere personer uten rolle eller aksjer i selskapet'; end if;
    v_navn := nullif(btrim(regexp_replace(coalesce(p_navn, ''), '\\s+', ' ', 'g')), '');
    if v_navn is null or length(v_navn) > 120 or v_navn ~ '[<>]' then raise exception 'Skriv fullt navn p\xE5 den som inviteres'; end if;
    v_grunnlag := 'annet';
  end if;
  if (select count(*) from invitasjon where selskap_id = p_selskap and brukt_tid is null and trukket_tid is null and utloper > now()) >= 50 then
    raise exception 'Selskapet har for mange \xE5pne invitasjoner. Trekk noen f\xF8r du lager flere.';
  end if;
  -- En ny invitasjon til samme person erstatter den gamle.
  update invitasjon set trukket_tid = now()
   where selskap_id = p_selskap and brukt_tid is null and trukket_tid is null and grunnlag <> 'signatar'
     and ((p_person is not null and person_id = p_person) or (p_person is null and person_id is null and lower(navn) = lower(v_navn)));
  v_kode := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
  insert into invitasjon (selskap_id, person_id, navn, grunnlag, epost, mobil, kode_sha256, invitert_av, utloper)
  values (p_selskap, p_person, v_navn, v_grunnlag, v_epost, v_mobil, encode(sha256(convert_to(v_kode, 'UTF8')), 'hex'), min_person_id(), now() + interval '14 days')
  returning id into v_id;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (p_selskap, min_person_id(), 'invitasjon_laget', jsonb_build_object('invitasjon', v_id, 'grunnlag', v_grunnlag,
          'kanal', case when v_epost is not null and v_mobil is not null then 'e-post og mobil' when v_epost is not null then 'e-post' else 'mobil' end));
  return jsonb_build_object('id', v_id, 'kode', v_kode, 'navn', v_navn, 'epost', v_epost, 'mobil', v_mobil,
    'selskap', (select navn from selskap where id = p_selskap), 'fra', (select navn from person where id = min_person_id()),
    'utloper', (now() + interval '14 days')::date);
end $$;

create or replace function selskap_invitasjoner(p_selskap uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when not kan_invitere(p_selskap) then jsonb_build_object('kan_invitere', false) else jsonb_build_object(
    'kan_invitere', true,
    'kan_invitere_andre', er_admin(p_selskap),
    'forslag', coalesce((select jsonb_agg(jsonb_build_object('person_id', f.person_id, 'navn', f.navn, 'grunnlag', f.grunnlag, 'innlogget', f.innlogget,
        'invitert', exists (select 1 from invitasjon i where i.selskap_id = p_selskap and i.person_id = f.person_id
                            and i.brukt_tid is null and i.trukket_tid is null and i.utloper > now())) order by f.innlogget, f.navn)
      from invitasjonsforslag(p_selskap) f), '[]'),
    'selskapseiere', coalesce((select jsonb_agg(jsonb_build_object('navn', a.navn, 'orgnr', a.eier_orgnr,
        'i_portalen', exists (select 1 from selskap h where h.orgnr = a.eier_orgnr)) order by a.navn)
      from aksjonaer a where a.selskap_id = p_selskap and a.eier_orgnr is not null
        and exists (select 1 from aksjepost p where p.aksjonaer_id = a.id and p.avhendet is null)), '[]'),
    'invitasjoner', coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'navn', i.navn, 'grunnlag', i.grunnlag,
        'epost', case when i.invitert_av = min_person_id() or er_admin(p_selskap) then i.epost end,
        'mobil', case when i.invitert_av = min_person_id() or er_admin(p_selskap) then i.mobil end,
        'kanal', case when i.epost is not null and i.mobil is not null then 'e-post og mobil' when i.epost is not null then 'e-post' else 'mobil' end,
        'invitert_av', (select navn from person where id = i.invitert_av), 'opprettet', i.opprettet, 'utloper', i.utloper,
        'kan_trekke', i.brukt_tid is null and i.trukket_tid is null and (i.invitert_av = min_person_id() or er_admin(p_selskap)),
        'status', case when i.brukt_tid is not null then 'godtatt' when i.trukket_tid is not null then 'trukket'
                       when i.utloper <= now() then 'utlopt' else 'venter' end) order by i.opprettet desc)
      from invitasjon i where i.selskap_id = p_selskap and i.grunnlag <> 'signatar'), '[]')) end
$$;

create or replace function trekk_invitasjon(p_invitasjon uuid) returns void
language plpgsql security definer set search_path = public as $$
declare i invitasjon;
begin
  select * into i from invitasjon where id = p_invitasjon for update;
  if i.id is null or min_person_id() is null or not (i.invitert_av = min_person_id() or er_admin(i.selskap_id)) then raise exception 'Du kan ikke trekke denne invitasjonen'; end if;
  if i.brukt_tid is not null then raise exception 'Invitasjonen er allerede godtatt'; end if;
  if i.trukket_tid is null then
    update invitasjon set trukket_tid = now() where id = i.id;
    insert into logg (selskap_id, person_id, handling, detaljer) values (i.selskap_id, min_person_id(), 'invitasjon_trukket', jsonb_build_object('invitasjon', i.id));
    if i.dokument_id is not null then perform fullfor_hvis_ferdig(i.dokument_id); end if;
  end if;
end $$;

create or replace function godta_invitasjon(p_kode text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  i invitasjon; meg uuid := min_person_id(); pe person;
  m jsonb := nullif(current_setting('request.jwt.claims', true), '')::jsonb -> 'app_metadata';
  v_ugyldig constant text := 'Invitasjonen er ikke gyldig lenger. Be om en ny.';
  v_annen constant text := 'Invitasjonen gjelder en annen person enn den som er logget inn';
begin
  if auth.uid() is null then raise exception 'Du m\xE5 v\xE6re innlogget'; end if;
  select * into i from invitasjon where kode_sha256 = encode(sha256(convert_to(coalesce(p_kode, ''), 'UTF8')), 'hex') for update;
  if i.id is null or i.trukket_tid is not null then raise exception '%', v_ugyldig; end if;
  if i.brukt_tid is not null then
    if meg is not null and i.brukt_av = meg then return jsonb_strip_nulls(jsonb_build_object('selskap_id', i.selskap_id, 'selskap', (select navn from selskap where id = i.selskap_id), 'dokument_id', i.dokument_id)); end if;
    raise exception '%', v_ugyldig;
  end if;
  if i.utloper <= now() then raise exception '%', v_ugyldig; end if;

  -- F\xF8rste innlogging: personen opprettes eller kobles ut fra navn og f\xF8dselsdato som BankID har bekreftet.
  if meg is null then
    if m is null or coalesce(m->>'navn', '') = '' or coalesce(m->>'fodselsdato', '') !~ '^\\d{4}-\\d{2}-\\d{2}$' then raise exception 'Portalen fikk ikke navn og f\xF8dselsdato fra BankID'; end if;
    if m->>'miljo' is distinct from 'produksjon' and not coalesce(m->>'test_id', '') = any (
         string_to_array(replace((select verdi from privat.innstilling where navn = 'tillatte_test_id'), ' ', ''), ',')) then
      raise exception 'Denne testinnloggingen er ikke godkjent enn\xE5';
    end if;
    if lower(btrim(m->>'navn')) <> lower(btrim(i.navn)) then raise exception '%', v_annen; end if;
    meg := knytt_innlogget(auth.uid(), m->>'navn', (m->>'fodselsdato')::date);
  end if;
  select * into pe from person where id = meg;
  if lower(btrim(pe.navn)) <> lower(btrim(i.navn)) then raise exception '%', v_annen; end if;

  -- Invitasjonen gjelder \xE9n bestemt person i registeret eller aksjeeierboken. Samme navn med annen f\xF8dselsdato er en annen person.
  if i.person_id is not null and i.person_id <> meg then raise exception '%', v_annen; end if;

  if i.grunnlag = 'annet' then
    -- Lesetilgang gitt av styreleder eller daglig leder. Den som inviterte, m\xE5 fortsatt ha myndigheten.
    if not exists (select 1 from rolle where selskap_id = i.selskap_id and person_id = i.invitert_av and gyldig_til is null and type in ('styreleder', 'daglig_leder')) then
      raise exception '%', v_ugyldig;
    end if;
    insert into tilgang (selskap_id, person_id, niva, grunnlag, status, godkjent_av, godkjent_tid)
    values (i.selskap_id, meg, 'leser', 'invitasjon', 'aktiv', i.invitert_av, now())
    on conflict (selskap_id, person_id) do update set status = 'aktiv', godkjent_av = excluded.godkjent_av, godkjent_tid = now()
      where tilgang.status <> 'aktiv';
  end if;

  if i.grunnlag = 'signatar' then
    -- Bedt om \xE5 signere ett dokument. Gir ingen tilgang til selskapet, bare til dette dokumentet.
    if not exists (select 1 from rolle where selskap_id = i.selskap_id and person_id = i.invitert_av and gyldig_til is null and type in ('styreleder', 'daglig_leder'))
       or not exists (select 1 from dokument where id = i.dokument_id and status = 'til_signering') then
      raise exception '%', v_ugyldig;
    end if;
    insert into signatar (dokument_id, person_id, ekstern) values (i.dokument_id, meg, true) on conflict do nothing;
  end if;

  update invitasjon set brukt_tid = now(), brukt_av = meg where id = i.id;
  insert into logg (selskap_id, person_id, handling, detaljer) values (i.selskap_id, meg, 'invitasjon_godtatt', jsonb_build_object('invitasjon', i.id));
  return jsonb_strip_nulls(jsonb_build_object('selskap_id', i.selskap_id, 'selskap', (select navn from selskap where id = i.selskap_id), 'dokument_id', i.dokument_id));
end $$;

-- Dokumentlisten sier hvilket organ dokumentet h\xF8rer til, og hvem som er invitert men ikke har logget inn.
create or replace function selskap_dokumenter(p_selskap uuid) returns jsonb language sql stable as $$
  select jsonb_build_object(
    'kan_redigere', kan_redigere(p_selskap),
    'kan_signere', coalesce((select jsonb_agg(jsonb_build_object('person_id', p.id, 'navn', p.navn, 'rolle', r.type) order by r.type, p.navn)
        from (select distinct on (person_id) person_id, type from rolle where selskap_id = p_selskap and gyldig_til is null and person_id is not null order by person_id, type) r
        join person p on p.id = r.person_id), '[]'),
    'dokumenter', coalesce((select jsonb_agg(jsonb_build_object(
        'id', d.id, 'type', d.type, 'organ', d.organ,
        'inviterte', coalesce((select jsonb_agg(i.navn order by i.navn) from invitasjon_venter(d.id) i), '[]'), 'tittel', d.tittel, 'status', d.status, 'opprettet', d.opprettet, 'sendt_tid', d.sendt_tid, 'signert_tid', d.signert_tid,
        'min_tur', d.status = 'til_signering' and exists (select 1 from signatar s where s.dokument_id = d.id and s.person_id = min_person_id())
                   and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = min_person_id()),
        'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode) order by p.navn)
            from signatar s join person p on p.id = s.person_id left join signatur g on g.dokument_id = s.dokument_id and g.person_id = s.person_id
            where s.dokument_id = d.id), '[]')) order by d.opprettet desc)
      from dokument d where d.selskap_id = p_selskap), '[]'))
$$;

-- Alt som venter p\xE5 min signatur, og det jeg nylig har signert, p\xE5 tvers av selskaper.
create function mine_signeringer() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('dokument_id', d.id, 'tittel', d.tittel, 'type', d.type, 'selskap_id', d.selskap_id, 'selskap', s.navn,
      'status', d.status, 'sendt_tid', d.sendt_tid, 'min_tur', d.status = 'til_signering' and g.person_id is null, 'signert_tid', g.signert_tid,
      'i_selskapet', har_tilgang(d.selskap_id)) order by (d.status = 'til_signering' and g.person_id is null) desc, d.sendt_tid desc), '[]')
  from signatar x join dokument d on d.id = x.dokument_id join selskap s on s.id = d.selskap_id
  left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id
  where x.person_id = min_person_id()
    and (d.status = 'til_signering' or (d.status = 'signert' and d.signert_tid > now() - interval '90 days'))
$$;

-- Ett dokument jeg er bedt om \xE5 signere, uten at jeg trenger tilgang til selskapet.
create function mitt_dokument(p_dokument uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', d.id, 'selskap_id', d.selskap_id, 'selskap', s.navn, 'tittel', d.tittel, 'type', d.type, 'status', d.status, 'innhold', d.innhold,
    'sha256', coalesce(d.innhold_sha256, fingeravtrykk(d.innhold)), 'uendret', d.innhold_sha256 is null or d.innhold_sha256 = fingeravtrykk(d.innhold),
    'sendt_tid', d.sendt_tid, 'signert_tid', d.signert_tid, 'i_selskapet', har_tilgang(d.selskap_id),
    'min_tur', d.status = 'til_signering' and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = min_person_id()),
    'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid) order by p.navn)
        from signatar x join person p on p.id = x.person_id left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id
        where x.dokument_id = d.id), '[]'),
    'inviterte', coalesce((select jsonb_agg(i.navn order by i.navn) from invitasjon i where i.dokument_id = d.id and i.brukt_tid is null and i.trukket_tid is null), '[]'))
  from dokument d join selskap s on s.id = d.selskap_id
  where d.id = p_dokument and exists (select 1 from signatar x where x.dokument_id = d.id and x.person_id = min_person_id())
$$;

-- Oversikten sier hvor mange dokumenter i selskapet som venter p\xE5 min signatur.
create or replace function selskap_oversikt(p_selskap uuid) returns jsonb language sql stable as $$
  select selskap_oversikt_grunn(p_selskap) || jsonb_build_object(
    'aksjonaer', er_aksjonaer(p_selskap), 'bare_aksjonaer', not har_tilgang(p_selskap), 'i_styret', i_styret(p_selskap),
    'kan_invitere', kan_invitere(p_selskap),
    'venter_min_signatur', (select count(*) from signatar x join dokument d on d.id = x.dokument_id
        where d.selskap_id = p_selskap and d.status = 'til_signering' and x.person_id = min_person_id()
          and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = x.person_id)))
$$;

do $$
declare f text;
begin
  foreach f in array array['invitasjon_venter(uuid)', 'fullfor_hvis_ferdig(uuid)', 'send_til_signering_med_andre(uuid, uuid[], jsonb)', 'mine_signeringer()', 'mitt_dokument(uuid)'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;
  end loop;
  -- Brukes bare av funksjonene over.
  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke execute on function fullfor_hvis_ferdig(uuid) from authenticated; end if;
end $$;
`;

// supabase/migrations/0022_altinn_systembruker.sql
var altinn_systembruker_default = "-- Styrbord: selskapets godkjenning av Styrbord i Altinn (systembruker).\n-- Altinn avgj\xF8r hvem som har myndighet: daglig leder, styreleder eller en tilgangsstyrer godkjenner der.\n-- Styrbord lagrer bare utfallet. Ingen oppgave kan settes til \xABsendt\xBB f\xF8r selskapet har godkjent.\n-- Statusen settes av serveren etter svar fra Altinn, aldri av en innlogget bruker.\n\ncreate table altinn_systembruker (\n  selskap_id uuid primary key references selskap on delete cascade,\n  status text not null default 'venter' check (status in ('venter', 'godkjent', 'avvist', 'trukket')),\n  altinn_id text,                              -- systembrukerens id i Altinn, n\xE5r den finnes\n  bedt_av uuid references person,\n  bedt timestamptz not null default now(),\n  avgjort timestamptz,\n  check ((status = 'venter') = (avgjort is null))\n);\n\n-- Radniv\xE5sikkerhet uten regler: tabellen n\xE5s bare gjennom funksjonene under.\nalter table altinn_systembruker enable row level security;\nrevoke all on altinn_systembruker from public;\ndo $$ begin\n  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on altinn_systembruker from anon; end if;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on altinn_systembruker from authenticated; end if;\nend $$;\n\ncreate function altinn_godkjent(p_selskap uuid) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select exists (select 1 from altinn_systembruker where selskap_id = p_selskap and status = 'godkjent')\n$$;\n\n-- Serveren registrerer at en foresp\xF8rsel er sendt til Altinn, og hvem i Styrbord som ba om den.\ncreate function altinn_registrer_foresporsel(p_selskap uuid, p_person uuid, p_altinn_id text) returns void\nlanguage plpgsql security definer set search_path = public as $$\nbegin\n  if not exists (select 1 from rolle r where r.selskap_id = p_selskap and r.person_id = p_person\n                 and r.type in ('styreleder', 'daglig_leder') and r.gyldig_til is null) then\n    raise exception 'Bare styreleder og daglig leder kan be om godkjenning i Altinn';\n  end if;\n  insert into altinn_systembruker (selskap_id, status, altinn_id, bedt_av) values (p_selskap, 'venter', nullif(btrim(p_altinn_id), ''), p_person)\n  on conflict (selskap_id) do update set status = 'venter', altinn_id = excluded.altinn_id, bedt_av = excluded.bedt_av, bedt = now(), avgjort = null\n    where altinn_systembruker.status <> 'godkjent';\nend $$;\n\n-- Serveren registrerer svaret fra Altinn.\ncreate function altinn_registrer_svar(p_selskap uuid, p_status text, p_altinn_id text) returns void\nlanguage plpgsql security definer set search_path = public as $$\nbegin\n  if p_status not in ('godkjent', 'avvist', 'trukket') then raise exception 'Ukjent status fra Altinn'; end if;\n  update altinn_systembruker set status = p_status, altinn_id = coalesce(nullif(btrim(p_altinn_id), ''), altinn_id), avgjort = now()\n   where selskap_id = p_selskap;\n  if not found then raise exception 'Det er ikke bedt om godkjenning for dette selskapet'; end if;\nend $$;\n\n-- Ingen oppgave sendes uten at selskapet har godkjent Styrbord i Altinn.\ncreate function forslag_altinn_sperre() returns trigger language plpgsql security definer set search_path = public as $$\nbegin\n  if new.status = 'sendt' and (tg_op = 'INSERT' or old.status is distinct from 'sendt') and not altinn_godkjent(new.selskap_id) then\n    raise exception 'Selskapet har ikke godkjent Styrbord i Altinn. Oppgaven kan ikke sendes.';\n  end if;\n  return new;\nend $$;\n-- Navnet gj\xF8r at den kj\xF8rer etter de andre statussperrene.\ncreate trigger forslag_zz_altinn_sperre before insert or update on forslag\nfor each row execute function forslag_altinn_sperre();\n\n-- Oversikten sier hvor selskapet st\xE5r i Altinn. Bare de som har tilgang til selskapet f\xE5r vite det.\ncreate function altinn_status(p_selskap uuid) returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  select case when har_tilgang(p_selskap) then jsonb_build_object(\n      'status', coalesce((select a.status from altinn_systembruker a where a.selskap_id = p_selskap), 'ikke_koblet'),\n      'bedt', (select a.bedt from altinn_systembruker a where a.selskap_id = p_selskap),\n      'avgjort', (select a.avgjort from altinn_systembruker a where a.selskap_id = p_selskap)) end\n$$;\n\nalter function selskap_oversikt(uuid) rename to selskap_oversikt_for_altinn;\ncreate function selskap_oversikt(p_selskap uuid) returns jsonb language sql stable as $$\n  select o || jsonb_strip_nulls(jsonb_build_object('altinn', altinn_status(p_selskap)))\n  from (select selskap_oversikt_for_altinn(p_selskap) as o) x\n$$;\n\ndo $$\ndeclare f text;\nbegin\n  foreach f in array array['altinn_godkjent(uuid)', 'altinn_registrer_foresporsel(uuid, uuid, text)', 'altinn_registrer_svar(uuid, text, text)', 'selskap_oversikt(uuid)', 'selskap_oversikt_for_altinn(uuid)', 'altinn_status(uuid)', 'forslag_altinn_sperre()'] loop\n    execute format('revoke execute on function %s from public', f);\n    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;\n  end loop;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then\n    grant execute on function selskap_oversikt(uuid) to authenticated;\n    grant execute on function selskap_oversikt_for_altinn(uuid) to authenticated;\n    grant execute on function altinn_status(uuid) to authenticated;\n    revoke execute on function forslag_altinn_sperre() from authenticated;\n    revoke execute on function altinn_godkjent(uuid) from authenticated;\n    revoke execute on function altinn_registrer_foresporsel(uuid, uuid, text) from authenticated;\n    revoke execute on function altinn_registrer_svar(uuid, text, text) from authenticated;\n  end if;\n  if exists (select 1 from pg_roles where rolname = 'service_role') then\n    grant execute on function altinn_registrer_foresporsel(uuid, uuid, text) to service_role;\n    grant execute on function altinn_registrer_svar(uuid, text, text) to service_role;\n    grant execute on function altinn_godkjent(uuid) to service_role;\n  end if;\nend $$;\n";

// supabase/migrations/0023_ekstern_levering.sql
var ekstern_levering_default = "-- Styrbord: bekreftelse p\xE5 at en oppgave er levert fra et annet system enn Styrbord.\n-- Eier og daglig leder skal kunne se at oppgaven er levert, ogs\xE5 n\xE5r regnskapsbyr\xE5et leverer fra sitt eget program.\n-- Styrbord kan ikke kontrollere dette mot Skatteetaten. Derfor kreves referanse eller kvittering, og det st\xE5r hvem som bekreftet.\n\ncreate table ekstern_levering (\n  forslag_id uuid primary key references forslag on delete cascade,\n  levert_dato date not null,\n  referanse text check (referanse is null or length(referanse) between 1 and 100),\n  dokument_id uuid references dokument on delete set null,     -- kvitteringen, lagt i arkivet\n  bekreftet_av uuid not null references person,\n  via_byra boolean not null default false,\n  tid timestamptz not null default now()\n);\n\n-- Radniv\xE5sikkerhet uten regler: tabellen n\xE5s bare gjennom funksjonene under.\nalter table ekstern_levering enable row level security;\nrevoke all on ekstern_levering from public;\ndo $$ begin\n  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on ekstern_levering from anon; end if;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on ekstern_levering from authenticated; end if;\nend $$;\n\n-- Styreleder, daglig leder eller et byr\xE5 med fullmakt for oppgaven bekrefter at den er levert et annet sted.\ncreate function bekreft_levert_eksternt(p_forslag uuid, p_dato date, p_referanse text, p_dokument uuid) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare f forslag; v_ref text := nullif(btrim(regexp_replace(coalesce(p_referanse, ''), '\\s+', ' ', 'g')), '');\nbegin\n  select * into f from forslag where id = p_forslag;\n  if f.id is null or min_person_id() is null or not har_tilgang(f.selskap_id) then raise exception 'Fant ikke oppgaven'; end if;\n  if not kan_sende(f.selskap_id, f.type) then raise exception 'Bare styreleder, daglig leder eller et byr\xE5 med fullmakt for oppgaven kan bekrefte at den er levert'; end if;\n  if f.status in ('sendt', 'levert') then raise exception 'Oppgaven er allerede levert'; end if;\n  if p_dato is null then raise exception 'Oppgi datoen oppgaven ble levert'; end if;\n  if p_dato > (now() at time zone 'Europe/Oslo')::date then raise exception 'Leveringsdatoen kan ikke v\xE6re fram i tid'; end if;\n  if f.periode ~ '^[0-9]{4}$' and p_dato < make_date(f.periode::int + 1, 1, 1) and f.type = 'aksjonaerregisteroppgave' then\n    raise exception 'Oppgaven for % kan ikke v\xE6re levert f\xF8r \xE5ret er omme', f.periode;\n  end if;\n  if v_ref is null and p_dokument is null then raise exception 'Oppgi referansen fra kvitteringen, eller last opp kvitteringen'; end if;\n  if length(coalesce(v_ref, 'x')) > 100 then raise exception 'Referansen er for lang'; end if;\n  if p_dokument is not null and not exists (select 1 from dokument d where d.id = p_dokument and d.selskap_id = f.selskap_id and d.kilde = 'opplastet') then\n    raise exception 'Kvitteringen h\xF8rer ikke til dette selskapet';\n  end if;\n  insert into ekstern_levering (forslag_id, levert_dato, referanse, dokument_id, bekreftet_av, via_byra)\n  values (f.id, p_dato, v_ref, p_dokument, min_person_id(), not er_admin(f.selskap_id));\n  update forslag set status = 'levert' where id = f.id;\n  insert into logg (selskap_id, person_id, handling, detaljer)\n  values (f.selskap_id, min_person_id(), 'bekreftet_levert_eksternt', jsonb_build_object('forslag', f.id, 'dato', p_dato, 'referanse', v_ref, 'dokument', p_dokument));\nend $$;\n\n-- Opplysningene om leveringen, til dem som har tilgang til selskapet.\ncreate function ekstern_levering_info(p_forslag uuid) returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  select jsonb_build_object('levert_dato', x.levert_dato, 'referanse', x.referanse, 'dokument_id', x.dokument_id,\n      'bekreftet_av', (select navn from person where id = x.bekreftet_av), 'via_byra', x.via_byra, 'tid', x.tid)\n  from ekstern_levering x join forslag f on f.id = x.forslag_id\n  where x.forslag_id = p_forslag and har_tilgang(f.selskap_id)\n$$;\n\nalter function forslag_detalj(uuid, forslag_type) rename to forslag_detalj_grunn;\ncreate function forslag_detalj(p_selskap uuid, p_type forslag_type default 'aksjonaerregisteroppgave') returns jsonb language sql stable as $$\n  select d || jsonb_strip_nulls(jsonb_build_object('ekstern', ekstern_levering_info((d->>'id')::uuid)))\n  from (select forslag_detalj_grunn(p_selskap, p_type) as d) x where d is not null\n$$;\n\ndo $$\ndeclare f text;\nbegin\n  foreach f in array array['bekreft_levert_eksternt(uuid, date, text, uuid)', 'ekstern_levering_info(uuid)', 'forslag_detalj(uuid, forslag_type)', 'forslag_detalj_grunn(uuid, forslag_type)'] loop\n    execute format('revoke execute on function %s from public', f);\n    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;\n    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;\n  end loop;\nend $$;\n";

// supabase/migrations/0024_abonnement.sql
var abonnement_default = "-- Styrbord: abonnement per selskap og modul.\n-- Selskapet er abonnent og f\xE5r fakturaen. Regnskapsf\xF8rer og revisor betaler ikke.\n-- En innlogget bruker kan bestille og si opp, men kan aldri selv sette et abonnement som aktivt:\n-- det gj\xF8r serveren n\xE5r betalingen er bekreftet. Unntaket er testmodus, som bare er sl\xE5tt p\xE5 i testversjonen.\n\ncreate table abonnement (\n  selskap_id uuid not null references selskap on delete cascade,\n  modul text not null check (modul in ('grunn', 'signering')),\n  status text not null default 'venter' check (status in ('venter', 'aktiv', 'avsluttet')),\n  periode text not null default 'maned' check (periode in ('maned', 'ar')),\n  betaling text not null default 'kort' check (betaling in ('kort', 'faktura')),\n  bestilt_av uuid references person,\n  bestilt timestamptz not null default now(),\n  aktiv_fra timestamptz,\n  avsluttes date,                               -- satt n\xE5r abonnementet er sagt opp: siste dag med tilgang\n  ekstern_id text,                              -- abonnementets id hos betalingsleverand\xF8ren\n  primary key (selskap_id, modul),\n  check (status <> 'aktiv' or aktiv_fra is not null)\n);\n\nalter table abonnement enable row level security;\nrevoke all on abonnement from public;\ndo $$ begin\n  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on abonnement from anon; end if;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on abonnement from authenticated; end if;\nend $$;\n\ninsert into privat.innstilling (navn, verdi) values ('abonnement_testmodus', 'nei'), ('krev_abonnement', 'nei') on conflict (navn) do nothing;\n\ncreate function privat_innstilling(p_navn text) returns text\nlanguage sql stable security definer set search_path = public as $$\n  select verdi from privat.innstilling where navn = p_navn\n$$;\n\n-- Hvem som teller som bruker i selskapet: alle med gjeldende rolle eller aktiv tilgang. Byr\xE5 med fullmakt teller ikke.\ncreate function abonnement_brukere(p_selskap uuid) returns int\nlanguage sql stable security definer set search_path = public as $$\n  select count(*)::int from (\n    select person_id from rolle where selskap_id = p_selskap and gyldig_til is null\n    union\n    select person_id from tilgang where selskap_id = p_selskap and status = 'aktiv') x\n$$;\n\ncreate function har_modul(p_selskap uuid, p_modul text) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select exists (select 1 from abonnement a where a.selskap_id = p_selskap and a.modul = p_modul and a.status = 'aktiv'\n                 and (a.avsluttes is null or a.avsluttes >= (now() at time zone 'Europe/Oslo')::date))\n$$;\n\n-- Oversikten over abonnementet, til alle som har tilgang til selskapet.\ncreate function selskap_abonnement(p_selskap uuid) returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  select case when har_tilgang(p_selskap) then jsonb_build_object(\n    'kan_endre', er_admin(p_selskap),\n    'brukere', abonnement_brukere(p_selskap),\n    'testmodus', privat_innstilling('abonnement_testmodus') = 'ja',\n    'moduler', (select jsonb_agg(jsonb_build_object('modul', m.modul, 'status', coalesce(a.status, 'ingen'), 'periode', a.periode, 'betaling', a.betaling,\n        'aktiv_fra', a.aktiv_fra, 'avsluttes', a.avsluttes, 'bestilt_av', (select navn from person where id = a.bestilt_av)) order by m.nr)\n      from (values (1, 'grunn'), (2, 'signering')) m(nr, modul) left join abonnement a on a.selskap_id = p_selskap and a.modul = m.modul),\n    'forbruk', jsonb_build_object(\n      'maned', to_char((now() at time zone 'Europe/Oslo')::date, 'YYYY-MM'),\n      'signaturer', (select count(*)::int from signatur g join dokument d on d.id = g.dokument_id\n                     where d.selskap_id = p_selskap and date_trunc('month', g.signert_tid at time zone 'Europe/Oslo') = date_trunc('month', now() at time zone 'Europe/Oslo')),\n      'avtalesignaturer', (select count(*)::int from signatur g join dokument d on d.id = g.dokument_id\n                     where d.selskap_id = p_selskap and d.organ = 'avtale' and date_trunc('month', g.signert_tid at time zone 'Europe/Oslo') = date_trunc('month', now() at time zone 'Europe/Oslo')),\n      'sendere', (select count(distinct d.opprettet_av)::int from dokument d\n                  where d.selskap_id = p_selskap and d.organ = 'avtale' and d.kilde = 'portal' and d.status in ('til_signering', 'signert', 'arkivert')\n                    and date_trunc('month', d.opprettet at time zone 'Europe/Oslo') = date_trunc('month', now() at time zone 'Europe/Oslo')))\n  ) end\n$$;\n\n-- Styreleder eller daglig leder bestiller en modul for selskapet.\ncreate function bestill_abonnement(p_selskap uuid, p_modul text, p_periode text) returns text\nlanguage plpgsql security definer set search_path = public as $$\ndeclare v_test boolean := privat_innstilling('abonnement_testmodus') = 'ja';\nbegin\n  if min_person_id() is null or not har_tilgang(p_selskap) then raise exception 'Fant ikke selskapet'; end if;\n  if not er_admin(p_selskap) then raise exception 'Bare styreleder og daglig leder kan bestille for selskapet'; end if;\n  if p_modul not in ('grunn', 'signering') then raise exception 'Ukjent modul'; end if;\n  if p_periode not in ('maned', 'ar') then raise exception 'Velg m\xE5nedlig eller \xE5rlig betaling'; end if;\n  if har_modul(p_selskap, p_modul) and not exists (select 1 from abonnement where selskap_id = p_selskap and modul = p_modul and avsluttes is not null) then\n    raise exception 'Selskapet har allerede denne modulen';\n  end if;\n  insert into abonnement (selskap_id, modul, status, periode, bestilt_av, aktiv_fra)\n  values (p_selskap, p_modul, case when v_test then 'aktiv' else 'venter' end, p_periode, min_person_id(), case when v_test then now() end)\n  on conflict (selskap_id, modul) do update set status = case when v_test then 'aktiv' else case when abonnement.status = 'aktiv' then 'aktiv' else 'venter' end end,\n    periode = excluded.periode, bestilt_av = excluded.bestilt_av, bestilt = now(), avsluttes = null,\n    aktiv_fra = case when v_test then now() else abonnement.aktiv_fra end;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, min_person_id(), 'abonnement_bestilt', jsonb_build_object('modul', p_modul, 'periode', p_periode));\n  return case when v_test then 'aktiv' else 'venter' end;\nend $$;\n\n-- Oppsigelse: tilgangen varer ut perioden som er betalt.\ncreate function avslutt_abonnement(p_selskap uuid, p_modul text) returns date\nlanguage plpgsql security definer set search_path = public as $$\ndeclare a abonnement; v_dag date := (now() at time zone 'Europe/Oslo')::date; v_slutt date;\nbegin\n  if min_person_id() is null or not har_tilgang(p_selskap) then raise exception 'Fant ikke selskapet'; end if;\n  if not er_admin(p_selskap) then raise exception 'Bare styreleder og daglig leder kan si opp for selskapet'; end if;\n  select * into a from abonnement where selskap_id = p_selskap and modul = p_modul;\n  if a.selskap_id is null or a.status = 'avsluttet' then raise exception 'Selskapet har ikke denne modulen'; end if;\n  if a.status = 'venter' then\n    delete from abonnement where selskap_id = p_selskap and modul = p_modul;\n    v_slutt := v_dag;\n  else\n    if a.avsluttes is not null then raise exception 'Modulen er allerede sagt opp'; end if;\n    v_slutt := case when a.periode = 'ar' then ((a.aktiv_fra at time zone 'Europe/Oslo')::date\n        + make_interval(years => (extract(year from age(v_dag, (a.aktiv_fra at time zone 'Europe/Oslo')::date))::int + 1)))::date - 1\n      else (date_trunc('month', v_dag) + interval '1 month')::date - 1 end;\n    update abonnement set avsluttes = v_slutt where selskap_id = p_selskap and modul = p_modul;\n  end if;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, min_person_id(), 'abonnement_sagt_opp', jsonb_build_object('modul', p_modul, 'siste_dag', v_slutt));\n  return v_slutt;\nend $$;\n\n-- Serveren setter status n\xE5r betalingsleverand\xF8ren har bekreftet betaling, oppsigelse eller manglende betaling.\ncreate function abonnement_sett(p_selskap uuid, p_modul text, p_status text, p_periode text, p_betaling text, p_ekstern_id text) returns void\nlanguage plpgsql security definer set search_path = public as $$\nbegin\n  if p_status not in ('aktiv', 'avsluttet') then raise exception 'Ukjent status'; end if;\n  insert into abonnement (selskap_id, modul, status, periode, betaling, aktiv_fra, ekstern_id)\n  values (p_selskap, p_modul, p_status, coalesce(p_periode, 'maned'), coalesce(p_betaling, 'kort'), now(), p_ekstern_id)\n  on conflict (selskap_id, modul) do update set status = excluded.status, periode = coalesce(p_periode, abonnement.periode), betaling = coalesce(p_betaling, abonnement.betaling),\n    aktiv_fra = case when excluded.status = 'aktiv' then coalesce(abonnement.aktiv_fra, now()) else abonnement.aktiv_fra end,\n    ekstern_id = coalesce(p_ekstern_id, abonnement.ekstern_id);\nend $$;\n\n-- N\xE5r abonnement kreves, kan avtaler bare sendes til signering av selskap som har signeringsmodulen.\n-- Protokoller fra styret og generalforsamlingen er med i grunnprisen og rammes ikke.\ncreate function dokument_modul_sperre() returns trigger language plpgsql security definer set search_path = public as $$\nbegin\n  if new.status = 'til_signering' and old.status is distinct from 'til_signering' and new.organ = 'avtale'\n     and privat_innstilling('krev_abonnement') = 'ja' and not har_modul(new.selskap_id, 'signering') then\n    raise exception 'Selskapet har ikke modulen \xABSignering av avtaler\xBB. Styreleder eller daglig leder kan bestille den under Abonnement.';\n  end if;\n  return new;\nend $$;\ncreate trigger dokument_zz_modul_sperre before update on dokument for each row execute function dokument_modul_sperre();\n\ndo $$\ndeclare f text;\nbegin\n  foreach f in array array['privat_innstilling(text)', 'abonnement_brukere(uuid)', 'har_modul(uuid, text)', 'selskap_abonnement(uuid)', 'bestill_abonnement(uuid, text, text)',\n                           'avslutt_abonnement(uuid, text)', 'abonnement_sett(uuid, text, text, text, text, text)', 'dokument_modul_sperre()'] loop\n    execute format('revoke execute on function %s from public', f);\n    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;\n    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('revoke execute on function %s from authenticated', f); end if;\n  end loop;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then\n    grant execute on function selskap_abonnement(uuid) to authenticated;\n    grant execute on function bestill_abonnement(uuid, text, text) to authenticated;\n    grant execute on function avslutt_abonnement(uuid, text) to authenticated;\n  end if;\n  if exists (select 1 from pg_roles where rolname = 'service_role') then\n    grant execute on function abonnement_sett(uuid, text, text, text, text, text) to service_role;\n    grant execute on function har_modul(uuid, text) to service_role;\n  end if;\nend $$;\n";

// supabase/migrations/0025_signatarstatus.sql
var signatarstatus_default = "-- Styrbord: signeringslisten viser hvem som har signert og hvem som gjenst\xE5r, med fullt navn.\n-- Styreleder og daglig leder f\xE5r ogs\xE5 e-post og mobil til dem som gjenst\xE5r, s\xE5 de kan purre.\n-- Andre f\xE5r bare navnene: kontaktopplysninger deles ikke med alle som har tilgang til selskapet.\n\ncreate or replace function selskap_dokumenter(p_selskap uuid) returns jsonb language sql stable as $$\n  select jsonb_build_object(\n    'kan_redigere', kan_redigere(p_selskap),\n    'kan_purre', er_admin(p_selskap),\n    'kan_signere', coalesce((select jsonb_agg(jsonb_build_object('person_id', p.id, 'navn', p.navn, 'rolle', r.type) order by r.type, p.navn)\n        from (select distinct on (person_id) person_id, type from rolle where selskap_id = p_selskap and gyldig_til is null and person_id is not null order by person_id, type) r\n        join person p on p.id = r.person_id), '[]'),\n    'dokumenter', coalesce((select jsonb_agg(jsonb_build_object(\n        'id', d.id, 'type', d.type, 'organ', d.organ,\n        'inviterte', coalesce((select jsonb_agg(i.navn order by i.navn) from invitasjon_venter(d.id) i), '[]'), 'tittel', d.tittel, 'status', d.status, 'opprettet', d.opprettet, 'sendt_tid', d.sendt_tid, 'signert_tid', d.signert_tid,\n        'min_tur', d.status = 'til_signering' and exists (select 1 from signatar s where s.dokument_id = d.id and s.person_id = min_person_id())\n                   and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = min_person_id()),\n        'signatarer', coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode,\n              'meg', case when p.id = min_person_id() then true end,\n              'epost', case when g.person_id is null and d.status = 'til_signering' and er_admin(p_selskap) then p.epost end,\n              'mobil', case when g.person_id is null and d.status = 'til_signering' and er_admin(p_selskap) then p.mobil end)) order by p.navn)\n            from signatar s join person p on p.id = s.person_id left join signatur g on g.dokument_id = s.dokument_id and g.person_id = s.person_id\n            where s.dokument_id = d.id), '[]')) order by d.opprettet desc)\n      from dokument d where d.selskap_id = p_selskap), '[]'))\n$$;\n";

// supabase/migrations/0026_identitet.sql
var identitet_default = "-- 0026: Identitet avgj\xF8res ikke lenger av navn og f\xF8dselsdato alene (funn 2 i gjennomgangen, test E1).\n-- \xC5pne data fra Enhetsregisteret gir bare navn og f\xF8dselsdato. BankID-innloggingen gir det samme. To personer kan ha begge like.\n-- En innlogging f\xE5r derfor ingen rettigheter av en rolle eller en aksjepost f\xF8r identiteten er bekreftet for det selskapet:\n--   1. invitasjon fra en som allerede har tilgang (kode sendt til adressen den inviterende oppga),\n--   2. selskapets godkjenning av Styrbord i Altinn, for den som ba om den,\n--   3. leverand\xF8ren, for h\xE5nd, til Altinn-l\xF8pet er p\xE5 plass.\n-- Samme migrering lukker D3, D4 (filnavn) og A10 (kontaktopplysninger).\n\ncreate table identitet_godkjent (\n  auth_user_id uuid not null,\n  selskap_id uuid references selskap on delete cascade,\n  grunnlag text not null check (grunnlag in ('invitasjon', 'altinn', 'leverandor', 'test')),\n  godkjent_av uuid references person,\n  tid timestamptz not null default now(),\n  -- Uten selskap gjelder godkjenningen alle selskaper. Det finnes bare i testdatabasen.\n  check (selskap_id is not null or grunnlag = 'test')\n);\ncreate unique index identitet_godkjent_unik on identitet_godkjent (auth_user_id, coalesce(selskap_id, '00000000-0000-0000-0000-000000000000'::uuid));\nalter table identitet_godkjent enable row level security;\nrevoke all on identitet_godkjent from public;\ndo $$ begin\n  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on identitet_godkjent from anon; end if;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on identitet_godkjent from authenticated; end if;\nend $$;\n\ncreate function identitet_ok(p_selskap uuid) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select auth.uid() is not null and exists (\n    select 1 from identitet_godkjent g where g.auth_user_id = auth.uid() and (g.selskap_id = p_selskap or g.selskap_id is null))\n$$;\n\n-- Rollene ligger n\xE5 i rolle_register. Alt som sp\xF8r etter \xABrolle\xBB, f\xE5r en visning der den innloggedes egne roller\n-- bare er med n\xE5r identiteten er bekreftet for selskapet. Da gjelder sperren alle steder som bruker roller, ogs\xE5 nye.\nalter table rolle rename to rolle_register;\ncreate view rolle with (security_invoker = true) as\n  select * from rolle_register r\n   where r.person_id is null or r.person_id is distinct from min_person_id() or identitet_ok(r.selskap_id);\ndo $$ begin\n  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on rolle from anon; grant select on rolle to anon; end if;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on rolle from authenticated; grant select on rolle to authenticated; end if;\n  if exists (select 1 from pg_roles where rolname = 'service_role') then grant all on rolle to service_role; end if;\nend $$;\n\n-- Regelen for signatur var lagret med direkte pekere til tabellen. Den lages p\xE5 nytt, s\xE5 den f\xF8lger visningen.\ndrop policy signer on signatur;\ncreate policy signer on signatur for insert to authenticated with check (\n  person_id = min_person_id()\n  and exists (select 1 from dokument d join rolle r on r.selskap_id = d.selskap_id\n              where d.id = signatur.dokument_id and d.status = 'til_signering'\n                and r.person_id = min_person_id() and r.gyldig_til is null));\n\n-- Aksjon\xE6r: som f\xF8r, men den innloggedes egen post teller bare n\xE5r identiteten er bekreftet for selskapet posten st\xE5r i.\ncreate or replace function er_aksjonaer(p_selskap uuid) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  with recursive eier(orgnr, person_id, selskap_id, dybde) as (\n    select a.eier_orgnr, a.person_id, a.selskap_id, 1 from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null\n     where a.selskap_id = p_selskap\n    union\n    select a.eier_orgnr, a.person_id, a.selskap_id, e.dybde + 1\n      from eier e join selskap h on h.orgnr = e.orgnr\n      join aksjonaer a on a.selskap_id = h.id join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null\n     where e.orgnr is not null and e.dybde < 6)\n  select min_person_id() is not null and exists (\n    select 1 from eier e\n     where (e.person_id = min_person_id() and identitet_ok(e.selskap_id))\n        or exists (select 1 from selskap h join rolle r on r.selskap_id = h.id\n                    where h.orgnr = e.orgnr and r.person_id = min_person_id() and r.gyldig_til is null\n                      and r.type in ('styreleder', 'daglig_leder')))\n$$;\n\n-- Det den innloggede st\xE5r oppf\xF8rt med, men ikke har f\xE5tt tilgang til enn\xE5.\ncreate function mine_ventende() returns table (navn text, orgnr text, grunnlag text)\nlanguage sql stable security definer set search_path = public as $$\n  select s.navn, s.orgnr, string_agg(distinct x.grunnlag, ', ' order by x.grunnlag)\n  from (\n    select r.selskap_id, r.type::text as grunnlag from rolle_register r\n     where r.person_id = min_person_id() and r.gyldig_til is null\n    union\n    select a.selskap_id, 'aksjonaer' from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null\n     where a.person_id = min_person_id()) x\n  join selskap s on s.id = x.selskap_id\n  where min_person_id() is not null and not identitet_ok(x.selskap_id)\n  group by s.navn, s.orgnr order by s.navn\n$$;\n\n-- Leverand\xF8ren bekrefter for h\xE5nd. Bare tjeneren kan kalle den.\ncreate function godkjenn_identitet(p_bruker uuid, p_selskap uuid) returns void\nlanguage plpgsql security definer set search_path = public as $$\ndeclare v_person uuid;\nbegin\n  if p_bruker is null or p_selskap is null then raise exception 'Bruker og selskap m\xE5 oppgis'; end if;\n  select id into v_person from person where auth_user_id = p_bruker;\n  if v_person is null then raise exception 'Brukeren har ikke logget inn'; end if;\n  if not exists (select 1 from rolle_register where selskap_id = p_selskap and person_id = v_person and gyldig_til is null)\n     and not exists (select 1 from aksjonaer where selskap_id = p_selskap and person_id = v_person) then\n    raise exception 'Personen har verken rolle eller aksjer i selskapet';\n  end if;\n  insert into identitet_godkjent (auth_user_id, selskap_id, grunnlag) values (p_bruker, p_selskap, 'leverandor') on conflict do nothing;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, v_person, 'identitet_bekreftet', jsonb_build_object('grunnlag', 'leverandor'));\nend $$;\n\n-- ---------- Invitasjon og Altinn bekrefter identiteten ----------\n-- \xABInnlogget\xBB i forslagene betyr n\xE5 innlogget og bekreftet for selskapet. Den som har logget inn uten \xE5 v\xE6re bekreftet, kan inviteres.\ncreate or replace function invitasjonsforslag(p_selskap uuid)\nreturns table (person_id uuid, navn text, grunnlag text[], innlogget boolean)\nlanguage sql stable security definer set search_path = public as $$\n  select x.person_id, min(pe.navn), array_agg(distinct x.grunnlag order by x.grunnlag), bool_or(exists (select 1 from identitet_godkjent g where g.auth_user_id = pe.auth_user_id and (g.selskap_id = p_selskap or g.selskap_id is null)))\n  from (\n    select r.person_id, r.type::text as grunnlag from rolle r\n     where r.selskap_id = p_selskap and r.gyldig_til is null and r.person_id is not null\n    union\n    select a.person_id, 'aksjonaer' from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null\n     where a.selskap_id = p_selskap and a.person_id is not null) x\n  join person pe on pe.id = x.person_id\n  where kan_invitere(p_selskap) and x.person_id is distinct from min_person_id()\n  group by x.person_id\n$$;\n\ncreate or replace function godta_invitasjon(p_kode text) returns jsonb\nlanguage plpgsql security definer set search_path = public as $$\ndeclare\n  i invitasjon; meg uuid := min_person_id(); pe person;\n  m jsonb := nullif(current_setting('request.jwt.claims', true), '')::jsonb -> 'app_metadata';\n  v_ugyldig constant text := 'Invitasjonen er ikke gyldig lenger. Be om en ny.';\n  v_annen constant text := 'Invitasjonen gjelder en annen person enn den som er logget inn';\nbegin\n  if auth.uid() is null then raise exception 'Du m\xE5 v\xE6re innlogget'; end if;\n  select * into i from invitasjon where kode_sha256 = encode(sha256(convert_to(coalesce(p_kode, ''), 'UTF8')), 'hex') for update;\n  if i.id is null or i.trukket_tid is not null then raise exception '%', v_ugyldig; end if;\n  if i.brukt_tid is not null then\n    if meg is not null and i.brukt_av = meg then return jsonb_strip_nulls(jsonb_build_object('selskap_id', i.selskap_id, 'selskap', (select navn from selskap where id = i.selskap_id), 'dokument_id', i.dokument_id)); end if;\n    raise exception '%', v_ugyldig;\n  end if;\n  if i.utloper <= now() then raise exception '%', v_ugyldig; end if;\n\n  -- F\xF8rste innlogging: personen opprettes eller kobles ut fra navn og f\xF8dselsdato som BankID har bekreftet.\n  if meg is null then\n    if m is null or coalesce(m->>'navn', '') = '' or coalesce(m->>'fodselsdato', '') !~ '^\\d{4}-\\d{2}-\\d{2}$' then raise exception 'Portalen fikk ikke navn og f\xF8dselsdato fra BankID'; end if;\n    if m->>'miljo' is distinct from 'produksjon' and not coalesce(m->>'test_id', '') = any (\n         string_to_array(replace((select verdi from privat.innstilling where navn = 'tillatte_test_id'), ' ', ''), ',')) then\n      raise exception 'Denne testinnloggingen er ikke godkjent enn\xE5';\n    end if;\n    if lower(btrim(m->>'navn')) <> lower(btrim(i.navn)) then raise exception '%', v_annen; end if;\n    meg := knytt_innlogget(auth.uid(), m->>'navn', (m->>'fodselsdato')::date);\n  end if;\n  select * into pe from person where id = meg;\n  if lower(btrim(pe.navn)) <> lower(btrim(i.navn)) then raise exception '%', v_annen; end if;\n\n  -- Invitasjonen gjelder \xE9n bestemt person i registeret eller aksjeeierboken. Samme navn med annen f\xF8dselsdato er en annen person.\n  if i.person_id is not null and i.person_id <> meg then raise exception '%', v_annen; end if;\n\n  if i.grunnlag = 'annet' then\n    -- Lesetilgang gitt av styreleder eller daglig leder. Den som inviterte, m\xE5 fortsatt ha myndigheten.\n    if not exists (select 1 from rolle where selskap_id = i.selskap_id and person_id = i.invitert_av and gyldig_til is null and type in ('styreleder', 'daglig_leder')) then\n      raise exception '%', v_ugyldig;\n    end if;\n    insert into tilgang (selskap_id, person_id, niva, grunnlag, status, godkjent_av, godkjent_tid)\n    values (i.selskap_id, meg, 'leser', 'invitasjon', 'aktiv', i.invitert_av, now())\n    on conflict (selskap_id, person_id) do update set status = 'aktiv', godkjent_av = excluded.godkjent_av, godkjent_tid = now()\n      where tilgang.status <> 'aktiv';\n  end if;\n\n  if i.grunnlag = 'signatar' then\n    -- Bedt om \xE5 signere ett dokument. Gir ingen tilgang til selskapet, bare til dette dokumentet.\n    if not exists (select 1 from rolle where selskap_id = i.selskap_id and person_id = i.invitert_av and gyldig_til is null and type in ('styreleder', 'daglig_leder'))\n       or not exists (select 1 from dokument where id = i.dokument_id and status = 'til_signering') then\n      raise exception '%', v_ugyldig;\n    end if;\n    insert into signatar (dokument_id, person_id, ekstern) values (i.dokument_id, meg, true) on conflict do nothing;\n  end if;\n\n  -- Invitasjonen til en bestemt person i registeret eller aksjeeierboken er en bekreftelse fra en som allerede har tilgang:\n  -- koden er sendt til adressen inviterende oppga, og BankID har bekreftet navnet.\n  if i.person_id is not null and i.grunnlag in ('rolle', 'aksjonaer') then\n    insert into identitet_godkjent (auth_user_id, selskap_id, grunnlag, godkjent_av) values (auth.uid(), i.selskap_id, 'invitasjon', i.invitert_av)\n    on conflict do nothing;\n  end if;\n  update invitasjon set brukt_tid = now(), brukt_av = meg where id = i.id;\n  insert into logg (selskap_id, person_id, handling, detaljer) values (i.selskap_id, meg, 'invitasjon_godtatt', jsonb_build_object('invitasjon', i.id));\n  return jsonb_strip_nulls(jsonb_build_object('selskap_id', i.selskap_id, 'selskap', (select navn from selskap where id = i.selskap_id), 'dokument_id', i.dokument_id));\nend $$;\n\ncreate or replace function altinn_registrer_svar(p_selskap uuid, p_status text, p_altinn_id text) returns void\nlanguage plpgsql security definer set search_path = public as $$\nbegin\n  if p_status not in ('godkjent', 'avvist', 'trukket') then raise exception 'Ukjent status fra Altinn'; end if;\n  update altinn_systembruker set status = p_status, altinn_id = coalesce(nullif(btrim(p_altinn_id), ''), altinn_id), avgjort = now()\n   where selskap_id = p_selskap;\n  if not found then raise exception 'Det er ikke bedt om godkjenning for dette selskapet'; end if;\n  -- Godkjenningen i Altinn er gitt av en med myndighet i selskapet. Den som ba om den i Styrbord, regnes da som bekreftet for selskapet.\n  if p_status = 'godkjent' then\n    insert into identitet_godkjent (auth_user_id, selskap_id, grunnlag)\n    select p.auth_user_id, p_selskap, 'altinn' from altinn_systembruker a join person p on p.id = a.bedt_av\n     where a.selskap_id = p_selskap and p.auth_user_id is not null\n    on conflict do nothing;\n  end if;\nend $$;\n\n-- ---------- D3 og D4: filnavnet ----------\ncreate or replace function last_opp_dokument(p_selskap uuid, p_organ dokument_organ, p_tittel text, p_motedato date, p_filnavn text, p_mime text, p_base64 text) returns uuid\nlanguage plpgsql security definer set search_path = public as $$\ndeclare v_id uuid; v_fil bytea; v_endelse text;\n  -- Usynlige tegn og retningstegn fjernes f\xF8rst. De kan f\xE5 et filnavn til \xE5 se ut som noe annet enn det er.\n  v_navn text := left(btrim(regexp_replace(regexp_replace(coalesce(p_filnavn, ''), '[\\u00AD\\u061C\\u180E\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u206F\\uFEFF]', '', 'g'), '[\\\\/[:cntrl:]]', '_', 'g')), 200);\nbegin\n  if min_person_id() is null or not kan_redigere(p_selskap) then raise exception 'Du har ikke myndighet til \xE5 legge inn dokumenter for selskapet'; end if;\n  if p_organ is null then raise exception 'Velg hvilket organ dokumentet h\xF8rer til'; end if;\n  if p_organ = 'styre' and not i_styret(p_selskap) then raise exception 'Bare styret kan legge inn styredokumenter'; end if;\n  if coalesce(btrim(p_tittel), '') = '' then raise exception 'Dokumentet m\xE5 ha en tittel'; end if;\n  if p_motedato is null then raise exception 'Oppgi m\xF8tedato eller dokumentets dato'; end if;\n  if p_motedato > current_date then raise exception 'Datoen kan ikke v\xE6re fram i tid for et dokument som allerede er signert'; end if;\n  if p_mime not in ('application/pdf', 'image/jpeg', 'image/png') then raise exception 'Bare PDF, JPEG og PNG kan lastes opp'; end if;\n  if length(coalesce(p_base64, '')) > 7200000 then raise exception 'Filen er for stor. Grensen er 5 MB.'; end if;\n  begin v_fil := decode(p_base64, 'base64'); exception when others then raise exception 'Filen kunne ikke leses'; end;\n  if v_fil is null or length(v_fil) = 0 then raise exception 'Filen er tom'; end if;\n  if length(v_fil) > 5242880 then raise exception 'Filen er for stor. Grensen er 5 MB.'; end if;\n  -- Innholdet m\xE5 stemme med filtypen. Det hindrer at noe annet lastes opp under navnet PDF.\n  if (p_mime = 'application/pdf' and substring(v_fil from 1 for 5) <> '\\x255044462d'::bytea)\n     or (p_mime = 'image/jpeg' and substring(v_fil from 1 for 3) <> '\\xffd8ff'::bytea)\n     or (p_mime = 'image/png' and substring(v_fil from 1 for 8) <> '\\x89504e470d0a1a0a'::bytea) then\n    raise exception 'Innholdet i filen stemmer ikke med filtypen';\n  end if;\n  if v_navn = '' then v_navn := 'dokument'; end if;\n  -- Endelsen f\xF8lger filtypen som er kontrollert over, ikke navnet avsenderen oppga.\n  v_endelse := case p_mime when 'application/pdf' then 'pdf' when 'image/png' then 'png' else 'jpg' end;\n  if v_navn !~* ('\\.' || case when v_endelse = 'jpg' then '(jpg|jpeg)' else v_endelse end || '$') then\n    v_navn := left(regexp_replace(v_navn, '\\.[[:alnum:]]{1,8}$', ''), 195) || '.' || v_endelse;\n  end if;\n  insert into dokument (selskap_id, type, tittel, status, innhold, opprettet_av, organ, motedato, kilde)\n  values (p_selskap, case when p_organ = 'avtale' then 'avtale' when p_organ = 'selskap' then 'dokument' else 'protokoll' end,\n          left(btrim(p_tittel), 200), 'arkivert', null, min_person_id(), p_organ, p_motedato, 'opplastet') returning id into v_id;\n  insert into dokument_fil (dokument_id, filnavn, mime, storrelse, sha256, innhold, lastet_opp_av)\n  values (v_id, v_navn, p_mime, length(v_fil), encode(sha256(v_fil), 'hex'), v_fil, min_person_id());\n  insert into logg (selskap_id, person_id, handling, detaljer)\n  values (p_selskap, min_person_id(), 'dokument_lastet_opp', jsonb_build_object('dokument', v_id, 'tittel', left(btrim(p_tittel), 200), 'organ', p_organ, 'sha256', encode(sha256(v_fil), 'hex')));\n  return v_id;\nend $$;\n\n-- ---------- A10: innloggings-ID, e-post og mobil leses ikke rett fra tabellen ----------\n-- Egne opplysninger kommer fra meg(). Kontaktopplysninger for purring kommer fra selskap_dokumenter, bare til styreleder og daglig leder.\ncreate function person_innlogget(p_person uuid) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select min_person_id() is not null and exists (select 1 from person where id = p_person and auth_user_id is not null)\n$$;\ncreate function person_bekreftet(p_selskap uuid, p_person uuid) returns boolean\nlanguage sql stable security definer set search_path = public as $$\n  select har_tilgang(p_selskap) and exists (\n    select 1 from person p join identitet_godkjent g on g.auth_user_id = p.auth_user_id\n     where p.id = p_person and (g.selskap_id = p_selskap or g.selskap_id is null))\n$$;\ncreate function signatar_kontakt(p_selskap uuid, p_person uuid) returns jsonb\nlanguage sql stable security definer set search_path = public as $$\n  select case when er_admin(p_selskap) and exists (\n      select 1 from signatar s join dokument d on d.id = s.dokument_id\n       where d.selskap_id = p_selskap and d.status = 'til_signering' and s.person_id = p_person)\n    then (select jsonb_build_object('epost', epost, 'mobil', mobil) from person where id = p_person) end\n$$;\n\ncreate or replace function meg() returns jsonb language sql stable as $$\n  select jsonb_build_object('id', p.id, 'navn', p.navn,\n    'byra', coalesce((select jsonb_agg(jsonb_build_object('id', b.id, 'navn', b.navn) order by b.navn)\n                      from byra_medarbeider m join byra b on b.id = m.byra_id where m.person_id = p.id), '[]'))\n  from person p where p.id = min_person_id()\n$$;\n\ncreate or replace function selskap_tilganger(p_selskap uuid) returns jsonb language sql stable as $$\n  select jsonb_build_object(\n    'kan_gi_fullmakt', er_admin(s.id),\n    'roller', coalesce((select jsonb_agg(jsonb_build_object('type', r.type, 'navn', coalesce(p.navn, r.enhet_navn),\n                 'niva', case when r.person_id is not null then niva_for_rolle(r.type) end, 'innlogget', person_innlogget(p.id), 'bekreftet', person_bekreftet(s.id, p.id))\n                 order by r.type, coalesce(p.navn, r.enhet_navn))\n               from rolle r left join person p on p.id = r.person_id where r.selskap_id = s.id and r.gyldig_til is null), '[]'),\n    'fullmakter', coalesce((select jsonb_agg(jsonb_build_object('id', f.id, 'byra', b.navn, 'orgnr', b.orgnr, 'omfang', f.omfang,\n                 'bare_forberede', f.bare_forberede, 'gyldig_til', f.gyldig_til, 'signert_tid', f.signert_tid,\n                 'signert_av', (select navn from person where id = f.signert_av),\n                 'aktiv', f.trukket_tid is null and (f.gyldig_til is null or f.gyldig_til >= current_date), 'trukket_tid', f.trukket_tid)\n                 order by f.signert_tid desc)\n               from fullmakt f join byra b on b.id = f.byra_id where f.selskap_id = s.id), '[]'))\n  from selskap s where s.id = p_selskap\n$$;\n\ncreate or replace function selskap_dokumenter(p_selskap uuid) returns jsonb language sql stable as $$\n  select jsonb_build_object(\n    'kan_redigere', kan_redigere(p_selskap),\n    'kan_purre', er_admin(p_selskap),\n    'kan_signere', coalesce((select jsonb_agg(jsonb_build_object('person_id', p.id, 'navn', p.navn, 'rolle', r.type) order by r.type, p.navn)\n        from (select distinct on (person_id) person_id, type from rolle where selskap_id = p_selskap and gyldig_til is null and person_id is not null order by person_id, type) r\n        join person p on p.id = r.person_id), '[]'),\n    'dokumenter', coalesce((select jsonb_agg(jsonb_build_object(\n        'id', d.id, 'type', d.type, 'organ', d.organ,\n        'inviterte', coalesce((select jsonb_agg(i.navn order by i.navn) from invitasjon_venter(d.id) i), '[]'), 'tittel', d.tittel, 'status', d.status, 'opprettet', d.opprettet, 'sendt_tid', d.sendt_tid, 'signert_tid', d.signert_tid,\n        'min_tur', d.status = 'til_signering' and exists (select 1 from signatar s where s.dokument_id = d.id and s.person_id = min_person_id())\n                   and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = min_person_id()),\n        'signatarer', coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode,\n              'meg', case when p.id = min_person_id() then true end,\n              'epost', case when g.person_id is null and d.status = 'til_signering' and er_admin(p_selskap) then signatar_kontakt(p_selskap, p.id)->>'epost' end,\n              'mobil', case when g.person_id is null and d.status = 'til_signering' and er_admin(p_selskap) then signatar_kontakt(p_selskap, p.id)->>'mobil' end)) order by p.navn)\n            from signatar s join person p on p.id = s.person_id left join signatur g on g.dokument_id = s.dokument_id and g.person_id = s.person_id\n            where s.dokument_id = d.id), '[]')) order by d.opprettet desc)\n      from dokument d where d.selskap_id = p_selskap), '[]'))\n$$;\n\ndo $$ declare f text; begin\n  foreach f in array array['person_innlogget(uuid)', 'person_bekreftet(uuid, uuid)', 'signatar_kontakt(uuid, uuid)'] loop\n    execute format('revoke execute on function %s from public', f);\n    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;\n    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;\n  end loop;\nend $$;\n\ndo $$ begin\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then\n    revoke select on person from authenticated;\n    grant select (id, navn, fodselsdato, opprettet) on person to authenticated;\n  end if;\nend $$;\n\nrevoke execute on function identitet_ok(uuid) from public;\nrevoke execute on function mine_ventende() from public;\nrevoke execute on function godkjenn_identitet(uuid, uuid) from public;\ndo $$ begin\n  if exists (select 1 from pg_roles where rolname = 'anon') then\n    revoke execute on function identitet_ok(uuid) from anon;\n    revoke execute on function mine_ventende() from anon;\n    revoke execute on function godkjenn_identitet(uuid, uuid) from anon;\n  end if;\n  if exists (select 1 from pg_roles where rolname = 'authenticated') then\n    grant execute on function identitet_ok(uuid) to authenticated;\n    grant execute on function mine_ventende() to authenticated;\n    revoke execute on function godkjenn_identitet(uuid, uuid) from authenticated;\n  end if;\n  if exists (select 1 from pg_roles where rolname = 'service_role') then grant execute on function godkjenn_identitet(uuid, uuid) to service_role; end if;\nend $$;\n";

// supabase/migrations/0027_kom_i_gang.sql
var kom_i_gang_default = `-- 0027: Kom i gang. Aksjeeierboken kan opprettes fra en liste, selskapet f\xE5r en sjekkliste, og eieren f\xE5r \xE9n oversikt over alle selskapene.

-- ---------- Opprett aksjeeierboken fra en liste ----------
-- Listen er beholdningen per en dato (\xE5pningsbalanse), ikke stiftelsen. Aksjene nummereres fortl\xF8pende i den rekkef\xF8lgen eierne st\xE5r.
-- p_eiere: [{navn, fodselsdato | orgnr, antall, ervervet?}]
create function opprett_aksjeeierbok(p_selskap uuid, p_dato date, p_eiere jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare e jsonb; s selskap; v_klasse uuid; v_neste bigint := 1; v_antall bigint; v_sum bigint := 0; v_n int := 0; v_nokkel text; v_sett text[] := '{}'; v_erv date; v_rene jsonb := '[]';
begin
  if min_person_id() is null or not kan_redigere(p_selskap) then raise exception 'Du har ikke myndighet til \xE5 endre aksjeeierboken'; end if;
  select * into s from selskap where id = p_selskap;
  if exists (select 1 from aksjepost where selskap_id = p_selskap) then raise exception 'Aksjeeierboken er allerede opprettet. Endringer f\xF8res som overdragelser.'; end if;
  if p_dato is null then raise exception 'Oppgi datoen listen gjelder for'; end if;
  if p_dato > current_date then raise exception 'Datoen kan ikke v\xE6re frem i tid'; end if;
  if s.stiftelsesdato is not null and p_dato < s.stiftelsesdato then raise exception 'Datoen kan ikke v\xE6re f\xF8r selskapet ble stiftet'; end if;
  if p_eiere is null or jsonb_typeof(p_eiere) <> 'array' or jsonb_array_length(p_eiere) = 0 then raise exception 'Listen er tom'; end if;
  if jsonb_array_length(p_eiere) > 500 then raise exception 'Listen kan ha h\xF8yst 500 aksjon\xE6rer'; end if;

  for e in select * from jsonb_array_elements(p_eiere) loop
    v_n := v_n + 1;
    if coalesce(btrim(e->>'navn'), '') = '' then raise exception 'Linje %: navn mangler', v_n; end if;
    if length(btrim(e->>'navn')) > 200 then raise exception 'Linje %: navnet er for langt', v_n; end if;
    if coalesce(e->>'antall', '') !~ '^[0-9]{1,12}$' or (e->>'antall')::bigint < 1 then raise exception 'Linje % (%): antall aksjer m\xE5 v\xE6re et helt tall, minst 1', v_n, btrim(e->>'navn'); end if;
    if coalesce(e->>'orgnr', '') <> '' then
      if e->>'orgnr' !~ '^[0-9]{9}$' then raise exception 'Linje % (%): organisasjonsnummeret m\xE5 ha ni sifre', v_n, btrim(e->>'navn'); end if;
      if e->>'orgnr' = s.orgnr then raise exception 'Linje %: selskapet kan ikke st\xE5 som eier av egne aksjer i denne listen', v_n; end if;
      v_nokkel := 'o:' || (e->>'orgnr');
    else
      if coalesce(e->>'fodselsdato', '') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' then raise exception 'Linje % (%): f\xF8dselsdato (\xC5\xC5\xC5\xC5-MM-DD) eller organisasjonsnummer mangler', v_n, btrim(e->>'navn'); end if;
      begin
        if (e->>'fodselsdato')::date > current_date or (e->>'fodselsdato')::date < date '1900-01-01' then raise exception 'x'; end if;
      exception when others then raise exception 'Linje % (%): f\xF8dselsdatoen er ikke gyldig', v_n, btrim(e->>'navn'); end;
      v_nokkel := 'p:' || lower(btrim(e->>'navn')) || '|' || (e->>'fodselsdato');
    end if;
    if v_nokkel = any (v_sett) then raise exception 'Linje %: % st\xE5r to ganger i listen', v_n, btrim(e->>'navn'); end if;
    v_sett := v_sett || v_nokkel;
    if coalesce(e->>'ervervet', '') <> '' then
      begin v_erv := (e->>'ervervet')::date; exception when others then raise exception 'Linje % (%): ervervsdatoen er ikke gyldig', v_n, btrim(e->>'navn'); end;
      if v_erv > p_dato then raise exception 'Linje % (%): ervervsdatoen kan ikke v\xE6re etter datoen listen gjelder for', v_n, btrim(e->>'navn'); end if;
    end if;
    v_sum := v_sum + (e->>'antall')::bigint;
  end loop;
  -- Listen m\xE5 g\xE5 opp mot Foretaksregisteret. Ellers ville boken startet med et avvik ingen kan forklare.
  if s.antall_aksjer is not null and v_sum <> s.antall_aksjer then
    raise exception 'Listen har % aksjer. Foretaksregisteret har %. Tallene m\xE5 v\xE6re like.', v_sum, s.antall_aksjer;
  end if;

  v_klasse := aksje_klasse(p_selskap);
  for e in select * from jsonb_array_elements(p_eiere) loop
    v_antall := (e->>'antall')::bigint;
    v_erv := coalesce(nullif(e->>'ervervet', '')::date, p_dato);
    insert into aksjepost (selskap_id, klasse_id, aksjonaer_id, fra_nr, til_nr, ervervet)
    values (p_selskap, v_klasse,
            finn_aksjonaer(p_selskap, case when coalesce(e->>'orgnr', '') <> '' then jsonb_build_object('navn', btrim(e->>'navn'), 'orgnr', e->>'orgnr')
                                           else jsonb_build_object('navn', btrim(e->>'navn'), 'fodselsdato', e->>'fodselsdato') end),
            v_neste, v_neste + v_antall - 1, v_erv);
    v_rene := v_rene || jsonb_build_object('navn', btrim(e->>'navn'), 'antall', v_antall, 'fra_nr', v_neste, 'til_nr', v_neste + v_antall - 1);
    v_neste := v_neste + v_antall;
  end loop;
  insert into hendelse (selskap_id, type, dato, data)
  values (p_selskap, 'stiftelse', p_dato, jsonb_build_object('apningsbalanse', true, 'antall_aksjer', v_sum, 'eiere', v_rene, 'fort_av', min_person_id()));
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (p_selskap, min_person_id(), 'aksjeeierbok_opprettet', jsonb_build_object('aksjer', v_sum, 'eiere', v_n, 'per', p_dato));
  perform oppdater_apne_forslag(p_selskap);
  return jsonb_build_object('aksjer', v_sum, 'eiere', v_n);
end $$;

-- \xC5pningsbalansen er ikke en aksjehendelse i \xE5ret og skal ikke med i aksjon\xE6rregisteroppgaven som stiftelse.
create or replace function lag_aksjonaeroppgave(p_selskap uuid, p_aar int) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  s selskap;
  v_start date := make_date(p_aar, 1, 1);
  v_slutt date := make_date(p_aar, 12, 31);
  v_mangler jsonb := '[]';
  v_bekreft jsonb := '[]';
  v_kontroller jsonb := '[]';
  v_aksjonaerer jsonb;
  v_hendelser jsonb;
  v_avvik jsonb;
  v_sum_slutt bigint;
  v_utbytte numeric;
  v_uten_id int;
  v_id uuid;
  v_status forslag_status;
  h record;
begin
  perform krev_redigering(p_selskap);
  select * into s from selskap where id = p_selskap;
  if s.id is null then raise exception 'Fant ikke selskapet'; end if;
  select id, status into v_id, v_status from forslag
    where selskap_id = p_selskap and type = 'aksjonaerregisteroppgave' and periode = p_aar::text;
  if v_status in ('bekreftet', 'sendt', 'levert') then
    raise exception 'Oppgaven for % er allerede bekreftet og kan ikke lages p\xE5 nytt', p_aar;
  end if;

  v_avvik := aksjeeierbok_kontroll(p_selskap);
  select coalesce(sum(til_nr - fra_nr + 1), 0) into v_sum_slutt from aksjepost
    where selskap_id = p_selskap and coalesce(gjelder_fra, ervervet) <= v_slutt and (avhendet is null or avhendet > v_slutt);

  -- Kontroll 1: antall aksjer mot Foretaksregisteret
  if v_avvik @> '[{"kode":"tom"}]' then
    v_mangler := v_mangler || jsonb_build_object('kode', 'aksjeeierbok', 'tekst', 'Aksjeeierboken er ikke opprettet');
  end if;
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Antall aksjer stemmer med Foretaksregisteret',
    'ok', v_avvik = '[]' and s.antall_aksjer is not null,
    'detalj', case when v_avvik <> '[]' then v_avvik->0->>'tekst'
                   when s.antall_aksjer is null then 'Antall aksjer er ikke hentet fra registeret'
                   else format('%s aksjer', v_sum_slutt) end);
  if v_avvik <> '[]' and not v_avvik @> '[{"kode":"tom"}]' then
    v_mangler := v_mangler || jsonb_build_object('kode', 'antall_aksjer', 'tekst', v_avvik->0->>'tekst');
  end if;

  -- Aksjon\xE6rer ved \xE5rets start og slutt
  select coalesce(jsonb_agg(jsonb_build_object(
      'aksjonaer_id', a.id, 'navn', a.navn,
      'type', case when a.eier_orgnr is not null then 'selskap' else 'person' end,
      'orgnr', a.eier_orgnr,
      'fodselsdato', pe.fodselsdato,
      'har_fodselsnummer', exists (select 1 from privat.aksjonaer_fnr n where n.aksjonaer_id = a.id),
      'adresse', a.adresse, 'postnr', a.postnr, 'poststed', a.poststed,
      'antall_start', coalesce(st.antall, 0), 'antall_slutt', coalesce(sl.antall, 0),
      'aksjenummer_slutt', sl.aksjenummer,
      'utbytte', null) order by a.navn), '[]')
    into v_aksjonaerer
  from aksjonaer a
  left join person pe on pe.id = a.person_id
  left join aksjeeierbok_per(p_selskap, v_start - 1) st on st.aksjonaer_id = a.id
  left join aksjeeierbok_per(p_selskap, v_slutt) sl on sl.aksjonaer_id = a.id
  where a.selskap_id = p_selskap and (st.antall is not null or sl.antall is not null
     or exists (select 1 from aksjepost p where p.aksjonaer_id = a.id and p.ervervet between v_start and v_slutt));

  -- Kontroll 2: identitet. F\xF8dselsdato er ikke nok, oppgaven krever f\xF8dselsnummer.
  select count(*) into v_uten_id from jsonb_array_elements(v_aksjonaerer) x
    where x->>'type' = 'person' and not (x->>'har_fodselsnummer')::boolean;
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Alle aksjon\xE6rer har f\xF8dselsnummer eller org.nr.',
    'ok', v_uten_id = 0 and jsonb_array_length(v_aksjonaerer) > 0,
    'detalj', case when v_uten_id = 0 then 'I orden' else format('%s mangler f\xF8dselsnummer', v_uten_id) end);
  v_mangler := v_mangler || coalesce((select jsonb_agg(jsonb_build_object('kode', 'fodselsnummer', 'aksjonaer_id', x->>'aksjonaer_id',
      'tekst', format('F\xF8dselsnummer for %s', x->>'navn')))
    from jsonb_array_elements(v_aksjonaerer) x
    where x->>'type' = 'person' and not (x->>'har_fodselsnummer')::boolean), '[]');
  v_mangler := v_mangler || coalesce((select jsonb_agg(jsonb_build_object('kode', 'adresse', 'aksjonaer_id', x->>'aksjonaer_id',
      'tekst', format('Postadresse for %s', x->>'navn')))
    from jsonb_array_elements(v_aksjonaerer) x
    where x->>'postnr' is null), '[]');

  -- Hendelser i \xE5ret
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'type', type, 'dato', dato, 'data', data) order by dato, opprettet), '[]')
    into v_hendelser from hendelse where selskap_id = p_selskap and dato between v_start and v_slutt and not coalesce((data->>'apningsbalanse')::boolean, false);
  for h in select * from hendelse where selskap_id = p_selskap and dato between v_start and v_slutt and not coalesce((data->>'apningsbalanse')::boolean, false) loop
    if h.type = 'overdragelse' and h.data->>'vederlag' is null and coalesce(h.data->>'type', 'salg') = 'salg' then
      v_mangler := v_mangler || jsonb_build_object('kode', 'vederlag', 'hendelse_id', h.id,
        'tekst', format('Vederlag for overdragelsen %s (aksje %s\u2013%s)', to_char(h.dato, 'DD.MM.YYYY'), h.data->>'fra_nr', h.data->>'til_nr'));
    end if;
    if h.type = 'kapitalforhoyelse' and h.data->>'tegningskurs' is null then
      v_mangler := v_mangler || jsonb_build_object('kode', 'tegningskurs', 'hendelse_id', h.id,
        'tekst', format('Tegningskurs for kapitalforh\xF8yelsen %s', to_char(h.dato, 'DD.MM.YYYY')));
    end if;
    if h.type = 'stiftelse' and h.data->>'overkurs_per_aksje' is null then
      v_mangler := v_mangler || jsonb_build_object('kode', 'innbetalt', 'hendelse_id', h.id,
        'tekst', 'Innbetalt bel\xF8p per aksje ved stiftelsen (p\xE5lydende og eventuell overkurs)');
    end if;
  end loop;

  -- Kontroll 3: overdragelser. Portalen kan ikke vite om noe er skjedd utenfor boken, s\xE5 kunden bekrefter.
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Alle overdragelser i \xE5ret er f\xF8rt',
    'ok', null,
    'detalj', format('%s f\xF8rt i %s. M\xE5 bekreftes av kunden.',
      (select count(*) from hendelse where selskap_id = p_selskap and type = 'overdragelse' and dato between v_start and v_slutt), p_aar));
  v_bekreft := v_bekreft || jsonb_build_object('kode', 'hendelser_komplett',
    'tekst', case when jsonb_array_length(v_hendelser) = 0
      then format('Det har ikke v\xE6rt overdragelser, kapitalendringer eller andre aksjehendelser i %s', p_aar)
      else format('Hendelsene som er f\xF8rt er alle aksjehendelsene i %s', p_aar) end);

  -- Utbytte
  select sum((data->>'belop_per_aksje')::numeric) into v_utbytte from hendelse
    where selskap_id = p_selskap and type = 'utbytte' and dato between v_start and v_slutt;
  if v_utbytte is null then
    v_bekreft := v_bekreft || jsonb_build_object('kode', 'utbytte', 'tekst', format('Det er ikke utdelt utbytte i %s', p_aar));
  end if;

  if s.aksjekapital is null or s.palydende is null then
    v_mangler := v_mangler || jsonb_build_object('kode', 'kapital', 'tekst', 'Aksjekapital og p\xE5lydende er ikke hentet fra registeret');
  end if;

  insert into forslag (selskap_id, type, periode, status, frist, data)
  values (p_selskap, 'aksjonaerregisteroppgave', p_aar::text,
    case when v_mangler = '[]' then 'klar_til_kontroll' else 'mangler_opplysninger' end::forslag_status,
    make_date(p_aar + 1, 1, 31),
    jsonb_build_object(
      'aar', p_aar,
      'selskap', jsonb_build_object('orgnr', s.orgnr, 'navn', s.navn, 'aksjekapital', s.aksjekapital,
        'antall_aksjer_register', s.antall_aksjer, 'antall_aksjer_bok', v_sum_slutt, 'palydende', s.palydende),
      'utbytte_per_aksje', v_utbytte,
      'aksjonaerer', v_aksjonaerer,
      'hendelser', v_hendelser,
      'kontroller', v_kontroller,
      'mangler', v_mangler,
      'bekreft', v_bekreft))
  on conflict (selskap_id, type, periode) where periode is not null
    do update set status = excluded.status, frist = excluded.frist, data = excluded.data
  returning id into v_id;
  return v_id;
end $$;

-- Historikken sier om f\xF8rste f\xF8ring er en \xE5pningsbalanse.
create or replace function selskap_aksjeeierbok(p_selskap uuid) returns jsonb language sql stable as $$
  with eiere as (select * from aksjeeierbok_per(p_selskap)),
       total as (select coalesce(sum(antall), 0) as n from eiere)
  select jsonb_build_object(
    'aksjer', (select n from total),
    'register_aksjer', s.antall_aksjer, 'palydende', s.palydende, 'aksjekapital', s.aksjekapital,
    'kontroll', aksjeeierbok_kontroll(s.id),
    'kan_redigere', kan_redigere(s.id),
    'eiere', coalesce((select jsonb_agg(jsonb_build_object(
        'aksjonaer_id', a.id, 'navn', e.navn, 'type', case when a.eier_orgnr is not null then 'selskap' else 'person' end, 'orgnr', a.eier_orgnr,
        'antall', e.antall, 'andel', round(100.0 * e.antall / nullif((select n from total), 0), 2),
        'aksjenummer', e.aksjenummer, 'forste_erverv', e.forste_erverv) order by e.antall desc, e.navn)
      from eiere e join aksjonaer a on a.id = e.aksjonaer_id), '[]'),
    'poster', coalesce((select jsonb_agg(jsonb_build_object('aksjonaer_id', p.aksjonaer_id, 'navn', a.navn, 'fra_nr', p.fra_nr, 'til_nr', p.til_nr) order by p.fra_nr)
      from aksjepost p join aksjonaer a on a.id = p.aksjonaer_id where p.selskap_id = s.id and p.avhendet is null), '[]'),
    'hendelser', coalesce((select jsonb_agg(jsonb_build_object(
        'dato', h.dato, 'type', h.type, 'apningsbalanse', coalesce((h.data->>'apningsbalanse')::boolean, false),
        'antall', coalesce(h.data->>'antall', h.data->>'nye_aksjer', h.data->>'antall_aksjer'),
        'fra_nr', h.data->>'fra_nr', 'til_nr', h.data->>'til_nr',
        'fra', (select navn from aksjonaer where id = (h.data->>'fra_aksjonaer')::uuid),
        'til', (select navn from aksjonaer where id = (h.data->>'til_aksjonaer')::uuid),
        'vederlag', h.data->>'vederlag', 'tegningskurs', h.data->>'tegningskurs', 'belop_per_aksje', h.data->>'belop_per_aksje',
        'tegnere', (select jsonb_agg(t->>'navn') from jsonb_array_elements(coalesce(h.data->'tegnere', h.data->'eiere', '[]')) t)
      ) order by h.dato desc, h.opprettet desc)
      from hendelse h where h.selskap_id = s.id), '[]'))
  from selskap s where s.id = p_selskap
$$;

-- ---------- Sjekkliste for et nytt selskap ----------
create function selskap_kom_i_gang(p_selskap uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when min_person_id() is null or not (kan_redigere(p_selskap) or i_styret(p_selskap)) then null else jsonb_build_object(
    'kan_redigere', kan_redigere(p_selskap),
    'bok', exists (select 1 from aksjepost where selskap_id = p_selskap),
    'moter', (select count(*)::int from styremote where selskap_id = p_selskap and status = 'planlagt' and extract(year from dato) = extract(year from current_date)),
    'styre', (select count(distinct r.person_id)::int from rolle r where r.selskap_id = p_selskap and r.gyldig_til is null and r.person_id is not null
                and r.type in ('styreleder', 'styremedlem', 'daglig_leder')),
    'styre_inne', (select count(distinct r.person_id)::int from rolle r join person p on p.id = r.person_id
                    join identitet_godkjent g on g.auth_user_id = p.auth_user_id and (g.selskap_id = p_selskap or g.selskap_id is null)
                   where r.selskap_id = p_selskap and r.gyldig_til is null and r.type in ('styreleder', 'styremedlem', 'daglig_leder')),
    'invitert', (select count(*)::int from invitasjon i where i.selskap_id = p_selskap and i.brukt_tid is null and i.trukket_tid is null and i.utloper > now()),
    'arkiv', (select count(*)::int from dokument d where d.selskap_id = p_selskap and d.kilde = 'opplastet' and kan_se_dokument(d))) end
$$;

-- ---------- \xC9n oversikt over alle selskapene ----------
-- Bare selskaper den innloggede har tilgang til. M\xF8ter og dokumenter telles bare n\xE5r den innloggede har innsyn i dem.
create function min_portefolje() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when min_person_id() is null then null else coalesce((select jsonb_agg(x.rad order by x.navn) from (
    select s.navn, jsonb_build_object(
      'id', s.id, 'navn', s.navn, 'orgnr', s.orgnr, 'stiftet', s.stiftelsesdato,
      'bok', case when not exists (select 1 from aksjepost p where p.selskap_id = s.id) then 'mangler'
                  when exists (select 1 from jsonb_array_elements(aksjeeierbok_kontroll(s.id)) k where k->>'kode' <> 'tom') or jsonb_array_length(s.brreg_avvik) > 0 then 'avvik' else 'ok' end,
      'oppgave', (select jsonb_build_object('periode', f.periode, 'status', f.status, 'frist', f.frist,
                    'eksternt', exists (select 1 from ekstern_levering l where l.forslag_id = f.id))
                  from forslag f where f.selskap_id = s.id and f.type = 'aksjonaerregisteroppgave' order by f.periode desc limit 1),
      'arsregnskap', s.siste_arsregnskap,
      'gf', (select max(d.motedato) from dokument d where d.selskap_id = s.id and d.organ = 'generalforsamling' and d.status in ('signert', 'arkivert') and kan_se_dokument(d)),
      'neste_mote', case when i_styret(s.id) then (select min(m.dato) from styremote m where m.selskap_id = s.id and m.status = 'planlagt' and m.tid >= now()) end,
      'til_signering', (select count(*)::int from dokument d where d.selskap_id = s.id and d.status = 'til_signering' and kan_se_dokument(d)),
      'min_tur', (select count(*)::int from dokument d join signatar g on g.dokument_id = d.id and g.person_id = min_person_id()
                   where d.selskap_id = s.id and d.status = 'til_signering'
                     and not exists (select 1 from signatur u where u.dokument_id = d.id and u.person_id = min_person_id()))) as rad
    from selskap s where har_tilgang(s.id)) x), '[]') end
$$;

do $$ declare f text; begin
  foreach f in array array['opprett_aksjeeierbok(uuid, date, jsonb)', 'selskap_kom_i_gang(uuid)', 'min_portefolje()'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;
  end loop;
end $$;
`;

// supabase/migrations/0028_etter_gjennomgang_2.sql
var etter_gjennomgang_2_default = `-- 0028: Rettelser etter gjennomgangene (A2, A4, A14, B3, B5 fra 31.12.2026, og gjennomgangen 1.1.2027: I1\u2013I7, K1\u2013K3, A1, E1, E2).

-- Kvitteringer for innsending f\xE5r sitt eget organ, s\xE5 de ikke vises for eiere og lesere.
alter type dokument_organ add value if not exists 'innsending';

-- ---------- B5: et kall uten bruker-ID er ikke tjeneren ----------
-- Tjeneren kjenner vi p\xE5 databaserollen, ikke p\xE5 at bruker-ID mangler.
create function er_tjener() returns boolean language sql stable as $$
  select coalesce(current_setting('role', true), 'none') not in ('authenticated', 'anon')
$$;
create or replace function krev_redigering(p_selskap uuid) returns void
language plpgsql stable security definer set search_path = public as $$
begin
  if not er_tjener() and (auth.uid() is null or not kan_redigere(p_selskap)) then
    raise exception 'Du har ikke myndighet til \xE5 endre aksjeeierboken';
  end if;
end $$;

create or replace function sett_fristansvar(p_frist uuid, p_ansvarlig uuid, p_stedfortreder uuid) returns void
language plpgsql security definer set search_path = public as $$
declare f frist;
begin
  select * into f from frist where id = p_frist;
  if f.id is null or (not er_tjener() and (auth.uid() is null or not er_admin(f.selskap_id))) then raise exception 'Du har ikke myndighet til \xE5 endre fristansvar'; end if;
  if p_ansvarlig is not null and p_ansvarlig = p_stedfortreder then raise exception 'Ansvarlig og stedfortreder m\xE5 v\xE6re to personer'; end if;
  if exists (select 1 from unnest(array[p_ansvarlig, p_stedfortreder]) x(pid)
             where pid is not null and not exists (select 1 from rolle r where r.selskap_id = f.selskap_id and r.person_id = pid and r.gyldig_til is null)) then
    raise exception 'Ansvarlig og stedfortreder m\xE5 ha en rolle i selskapet';
  end if;
  update frist set ansvarlig = p_ansvarlig, stedfortreder = p_stedfortreder where id = p_frist;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (f.selskap_id, min_person_id(), 'fristansvar_endret', jsonb_build_object('frist', p_frist, 'ansvarlig', p_ansvarlig, 'stedfortreder', p_stedfortreder));
end $$;

-- ---------- B3: status og kontrollmerke p\xE5 et forslag settes bare av portalens funksjoner ----------
create or replace function forslag_vern() returns trigger language plpgsql as $$
begin
  if current_user <> 'authenticated' then return coalesce(new, old); end if;
  if tg_op = 'INSERT' then raise exception 'Et forslag kan ikke opprettes direkte'; end if;
  if tg_op = 'DELETE' then raise exception 'Et forslag kan ikke slettes'; end if;
  if (new.status, new.kontrollert_av, new.kontrollert_tid, new.opprettet) is distinct from (old.status, old.kontrollert_av, old.kontrollert_tid, old.opprettet) then
    raise exception 'Status og kontrollmerke p\xE5 et forslag kan bare settes av portalen';
  end if;
  if (new.data, new.type, new.periode, new.selskap_id, new.frist) is distinct from (old.data, old.type, old.periode, old.selskap_id, old.frist) then
    raise exception 'Innholdet i et forslag kan ikke endres direkte';
  end if;
  return new;
end $$;

-- ---------- A2, A4 og identitet: innsyn i dokumenter f\xF8lger den som faktisk har tilgang n\xE5 ----------
-- Den som er bedt om \xE5 signere, ser dokumentet n\xE5r: vedkommende er invitert utenfra (invitasjonen er bekreftelsen),
-- eller har rolle i selskapet n\xE5 (og bekreftet identitet), eller selv har signert og er bekreftet for selskapet.
-- Uten dette kunne en navnebror av et styremedlem lese en protokoll som ventet p\xE5 signatur.
create function min_signatar(p_dokument uuid, p_selskap uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select min_person_id() is not null and exists (
    select 1 from signatar x where x.dokument_id = p_dokument and x.person_id = min_person_id()
      and (x.ekstern
           or exists (select 1 from rolle r where r.selskap_id = p_selskap and r.person_id = min_person_id() and r.gyldig_til is null)
           or (identitet_ok(p_selskap) and exists (select 1 from signatur g where g.dokument_id = p_dokument and g.person_id = min_person_id()))))
$$;
revoke execute on function min_signatar(uuid, uuid) from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke execute on function min_signatar(uuid, uuid) from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then grant execute on function min_signatar(uuid, uuid) to authenticated; end if;
end $$;

create or replace function kan_se_dokument(d dokument) returns boolean
language sql stable security definer set search_path = public as $$
  select min_person_id() is not null and (
    (d.opprettet_av = min_person_id() and har_tilgang(d.selskap_id))
    or min_signatar(d.id, d.selskap_id)
    or (d.organ <> 'avtale' and i_styret(d.selskap_id))
    or (d.organ::text = 'innsending' and har_fullmakt(d.selskap_id))
    or (d.organ in ('generalforsamling', 'ekstraordinaer_generalforsamling', 'selskap')
        and (har_fullmakt(d.selskap_id)
             or (d.status in ('signert', 'arkivert') and (har_tilgang(d.selskap_id) or er_aksjonaer(d.selskap_id))))))
$$;

create or replace function mine_signeringer() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('dokument_id', d.id, 'tittel', d.tittel, 'type', d.type, 'selskap_id', d.selskap_id, 'selskap', s.navn,
      'status', d.status, 'sendt_tid', d.sendt_tid, 'min_tur', d.status = 'til_signering' and g.person_id is null, 'signert_tid', g.signert_tid,
      'i_selskapet', har_tilgang(d.selskap_id)) order by (d.status = 'til_signering' and g.person_id is null) desc, d.sendt_tid desc), '[]')
  from signatar x join dokument d on d.id = x.dokument_id join selskap s on s.id = d.selskap_id
  left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id
  where x.person_id = min_person_id() and min_signatar(d.id, d.selskap_id)
    and (d.status = 'til_signering' or (d.status = 'signert' and d.signert_tid > now() - interval '90 days'))
$$;

create or replace function mitt_dokument(p_dokument uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', d.id, 'selskap_id', d.selskap_id, 'selskap', s.navn, 'tittel', d.tittel, 'type', d.type, 'status', d.status, 'innhold', d.innhold,
    'sha256', coalesce(d.innhold_sha256, fingeravtrykk(d.innhold)), 'uendret', d.innhold_sha256 is null or d.innhold_sha256 = fingeravtrykk(d.innhold),
    'sendt_tid', d.sendt_tid, 'signert_tid', d.signert_tid, 'i_selskapet', har_tilgang(d.selskap_id),
    'min_tur', d.status = 'til_signering' and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = min_person_id()),
    'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid) order by p.navn)
        from signatar x join person p on p.id = x.person_id left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id
        where x.dokument_id = d.id), '[]'),
    'inviterte', coalesce((select jsonb_agg(i.navn order by i.navn) from invitasjon i where i.dokument_id = d.id and i.brukt_tid is null and i.trukket_tid is null), '[]'))
  from dokument d join selskap s on s.id = d.selskap_id
  where d.id = p_dokument and min_signatar(d.id, d.selskap_id)
$$;

-- ---------- A14: loggen viser ikke linjer om dokumenter leseren ikke har innsyn i ----------
-- Gjelder avtaler som bare partene skal se. Linjer om dokumenter som er fjernet, vises som f\xF8r.
create function logglinje_synlig(p_detaljer jsonb) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(p_detaljer->>'dokument', '') !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      or not exists (select 1 from dokument d where d.id = (p_detaljer->>'dokument')::uuid and not kan_se_dokument(d))
$$;
revoke execute on function logglinje_synlig(jsonb) from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke execute on function logglinje_synlig(jsonb) from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then grant execute on function logglinje_synlig(jsonb) to authenticated; end if;
end $$;
create policy dokumentinnsyn on logg as restrictive for select to authenticated using (logglinje_synlig(detaljer));

-- ---------- B3, fortsatt: byr\xE5et merker kontrollen gjennom en funksjon, ikke ved \xE5 skrive i tabellen ----------
create function forslag_merk_kontrollert(p_forslag uuid, p_til_kunde boolean) returns void
language plpgsql security definer set search_path = public as $$
declare f forslag;
begin
  select * into f from forslag where id = p_forslag for update;
  if f.id is null or min_person_id() is null or not har_fullmakt(f.selskap_id) then raise exception 'Byr\xE5et har ikke fullmakt for selskapet'; end if;
  if f.status <> 'klar_til_kontroll' then raise exception 'Forslaget er ikke klart til kontroll'; end if;
  update forslag set kontrollert_av = min_person_id(), kontrollert_tid = now(),
                     status = case when p_til_kunde then 'venter_pa_kunde'::forslag_status else status end
   where id = p_forslag;
end $$;
revoke execute on function forslag_merk_kontrollert(uuid, boolean) from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke execute on function forslag_merk_kontrollert(uuid, boolean) from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then grant execute on function forslag_merk_kontrollert(uuid, boolean) to authenticated; end if;
end $$;

create or replace function byra_godkjenn(p_forslag uuid[])
returns table (forslag_id uuid, selskap text, utfall text, melding text)
language plpgsql as $$
declare f forslag; v_navn text; v_id uuid;
begin
  foreach v_id in array p_forslag loop
    forslag_id := v_id; selskap := null; melding := null;
    begin
      select * into f from forslag where id = v_id;
      if f.id is null then raise exception 'Fant ikke forslaget'; end if;
      select navn into v_navn from selskap s where s.id = f.selskap_id;
      selskap := v_navn;
      if not har_fullmakt(f.selskap_id) then raise exception 'Byr\xE5et har ikke fullmakt for %', v_navn; end if;
      if f.status <> 'klar_til_kontroll' then raise exception 'Forslaget er ikke klart til kontroll'; end if;
      perform forslag_merk_kontrollert(v_id, false);
      if har_fullmakt(f.selskap_id, f.type) then
        insert into bekreftelse (forslag_id, person_id, rolle_sjekket_tid, erklaringer)
        values (v_id, min_person_id(), now(), coalesce(f.data->'bekreft', '[]'));
        utfall := 'bekreftet';
      else
        perform forslag_merk_kontrollert(v_id, true);
        utfall := 'sendt_til_kunde';
      end if;
    exception when others then
      utfall := 'feil'; melding := sqlerrm;
    end;
    return next;
  end loop;
end $$;

-- =====================================================================================================
-- Gjennomgangen 1.1.2027
-- =====================================================================================================

-- ---------- I3, I5: bekreftelsen sier hva den gjelder ----------
-- Niv\xE5 1: aksjon\xE6r. Niv\xE5 2: styremedlem og varamedlem. Niv\xE5 3: styreleder og daglig leder.
-- I2: bekreftelse for et regnskapsbyr\xE5 er en egen rad.
alter table identitet_godkjent add column niva smallint not null default 3 check (niva between 1 and 3);
alter table identitet_godkjent add column byra_id uuid references byra on delete cascade;
alter table identitet_godkjent drop constraint identitet_godkjent_check;
alter table identitet_godkjent add constraint identitet_godkjent_omfang check (
  (selskap_id is not null and byra_id is null) or (byra_id is not null and selskap_id is null)
  or (grunnlag = 'test' and selskap_id is null and byra_id is null));
drop index identitet_godkjent_unik;
create unique index identitet_godkjent_unik on identitet_godkjent (
  auth_user_id, coalesce(selskap_id, '00000000-0000-0000-0000-000000000000'::uuid), coalesce(byra_id, '00000000-0000-0000-0000-000000000000'::uuid));

create function identitet_niva(p_selskap uuid) returns int
language sql stable security definer set search_path = public as $$
  select coalesce((select max(g.niva) from identitet_godkjent g
    where auth.uid() is not null and g.auth_user_id = auth.uid() and (g.selskap_id = p_selskap or (g.selskap_id is null and g.byra_id is null))), 0)::int
$$;
create or replace function identitet_ok(p_selskap uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select identitet_niva(p_selskap) >= 1
$$;
create function identitet_byra_ok(p_byra uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and exists (
    select 1 from identitet_godkjent g where g.auth_user_id = auth.uid() and (g.byra_id = p_byra or (g.selskap_id is null and g.byra_id is null)))
$$;
-- Det en person trenger for rollene sine i selskapet, det vedkommende er bekreftet for, og det vedkommende har grunnlag for akkurat n\xE5.
create function person_niva_behov(p_person uuid, p_selskap uuid) returns int
language sql stable security definer set search_path = public as $$
  select coalesce((select max(case when r.type in ('styreleder', 'daglig_leder') then 3 else 2 end) from rolle_register r
    where r.selskap_id = p_selskap and r.person_id = p_person and r.gyldig_til is null), 1)::int
$$;
create function person_niva_godkjent(p_person uuid, p_selskap uuid) returns int
language sql stable security definer set search_path = public as $$
  select coalesce((select max(g.niva) from person p join identitet_godkjent g on g.auth_user_id = p.auth_user_id
    where p.id = p_person and (g.selskap_id = p_selskap or (g.selskap_id is null and g.byra_id is null))), 0)::int
$$;
create function person_niva_na(p_person uuid, p_selskap uuid) returns int
language sql stable security definer set search_path = public as $$
  select greatest(
    coalesce((select max(case when r.type in ('styreleder', 'daglig_leder') then 3 when r.type in ('styremedlem', 'varamedlem') then 2 else 0 end)
              from rolle_register r where r.selskap_id = p_selskap and r.person_id = p_person and r.gyldig_til is null), 0),
    case when exists (select 1 from aksjonaer a join aksjepost x on x.aksjonaer_id = a.id and x.avhendet is null
                       where a.selskap_id = p_selskap and a.person_id = p_person) then 1 else 0 end)::int
$$;

-- Visningen: den innloggedes egen rolle er med n\xE5r bekreftelsen er h\xF8y nok for akkurat den rollen.
create or replace view rolle with (security_invoker = true) as
  select * from rolle_register r
   where r.person_id is null or r.person_id is distinct from min_person_id()
      or identitet_niva(r.selskap_id) >= case when r.type in ('styreleder', 'daglig_leder') then 3 else 2 end;

create or replace function mine_ventende() returns table (navn text, orgnr text, grunnlag text)
language sql stable security definer set search_path = public as $$
  select s.navn, s.orgnr, string_agg(distinct x.grunnlag, ', ' order by x.grunnlag)
  from (
    select r.selskap_id, r.type::text as grunnlag, case when r.type in ('styreleder', 'daglig_leder') then 3 else 2 end as behov from rolle_register r
     where r.person_id = min_person_id() and r.gyldig_til is null
    union
    select a.selskap_id, 'aksjonaer', 1 from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null
     where a.person_id = min_person_id()) x
  join selskap s on s.id = x.selskap_id
  where min_person_id() is not null and identitet_niva(x.selskap_id) < x.behov
  group by s.navn, s.orgnr order by s.navn
$$;

create or replace function person_bekreftet(p_selskap uuid, p_person uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select har_tilgang(p_selskap) and person_niva_godkjent(p_person, p_selskap) >= person_niva_behov(p_person, p_selskap)
$$;

-- I7: bare den som har noe med personen \xE5 gj\xF8re, f\xE5r vite om vedkommende har logget inn.
create or replace function person_innlogget(p_person uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select min_person_id() is not null
     and exists (select 1 from person where id = p_person and auth_user_id is not null)
     and (p_person = min_person_id()
          or exists (select 1 from rolle_register r where r.person_id = p_person and r.gyldig_til is null and (har_tilgang(r.selskap_id) or er_aksjonaer(r.selskap_id)))
          or exists (select 1 from aksjonaer a where a.person_id = p_person and (har_tilgang(a.selskap_id) or er_aksjonaer(a.selskap_id))))
$$;

-- Kontaktopplysninger bare for den som ikke har signert enn\xE5.
create or replace function signatar_kontakt(p_selskap uuid, p_person uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when er_admin(p_selskap) and exists (
      select 1 from signatar s join dokument d on d.id = s.dokument_id
       where d.selskap_id = p_selskap and d.status = 'til_signering' and s.person_id = p_person
         and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = p_person))
    then (select jsonb_build_object('epost', epost, 'mobil', mobil) from person where id = p_person) end
$$;

create or replace function godta_invitasjon(p_kode text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  i invitasjon; meg uuid := min_person_id(); pe person; v_niva int;
  m jsonb := nullif(current_setting('request.jwt.claims', true), '')::jsonb -> 'app_metadata';
  v_ugyldig constant text := 'Invitasjonen er ikke gyldig lenger. Be om en ny.';
  v_annen constant text := 'Invitasjonen gjelder en annen person enn den som er logget inn';
begin
  if auth.uid() is null then raise exception 'Du m\xE5 v\xE6re innlogget'; end if;
  select * into i from invitasjon where kode_sha256 = encode(sha256(convert_to(coalesce(p_kode, ''), 'UTF8')), 'hex') for update;
  if i.id is null or i.trukket_tid is not null then raise exception '%', v_ugyldig; end if;
  if i.brukt_tid is not null then
    if meg is not null and i.brukt_av = meg then return jsonb_strip_nulls(jsonb_build_object('selskap_id', i.selskap_id, 'selskap', (select navn from selskap where id = i.selskap_id), 'dokument_id', i.dokument_id)); end if;
    raise exception '%', v_ugyldig;
  end if;
  if i.utloper <= now() then raise exception '%', v_ugyldig; end if;

  -- F\xF8rste innlogging: personen opprettes eller kobles ut fra navn og f\xF8dselsdato som BankID har bekreftet.
  if meg is null then
    if m is null or coalesce(m->>'navn', '') = '' or coalesce(m->>'fodselsdato', '') !~ '^\\d{4}-\\d{2}-\\d{2}$' then raise exception 'Portalen fikk ikke navn og f\xF8dselsdato fra BankID'; end if;
    if m->>'miljo' is distinct from 'produksjon' and not coalesce(m->>'test_id', '') = any (
         string_to_array(replace((select verdi from privat.innstilling where navn = 'tillatte_test_id'), ' ', ''), ',')) then
      raise exception 'Denne testinnloggingen er ikke godkjent enn\xE5';
    end if;
    if lower(btrim(m->>'navn')) <> lower(btrim(i.navn)) then raise exception '%', v_annen; end if;
    meg := knytt_innlogget(auth.uid(), m->>'navn', (m->>'fodselsdato')::date);
  end if;
  select * into pe from person where id = meg;
  if lower(btrim(pe.navn)) <> lower(btrim(i.navn)) then raise exception '%', v_annen; end if;

  -- Invitasjonen gjelder \xE9n bestemt person i registeret eller aksjeeierboken. Samme navn med annen f\xF8dselsdato er en annen person.
  if i.person_id is not null and i.person_id <> meg then raise exception '%', v_annen; end if;

  if i.grunnlag = 'annet' then
    -- Lesetilgang gitt av styreleder eller daglig leder. Den som inviterte, m\xE5 fortsatt ha myndigheten.
    if not exists (select 1 from rolle where selskap_id = i.selskap_id and person_id = i.invitert_av and gyldig_til is null and type in ('styreleder', 'daglig_leder')) then
      raise exception '%', v_ugyldig;
    end if;
    insert into tilgang (selskap_id, person_id, niva, grunnlag, status, godkjent_av, godkjent_tid)
    values (i.selskap_id, meg, 'leser', 'invitasjon', 'aktiv', i.invitert_av, now())
    on conflict (selskap_id, person_id) do update set status = 'aktiv', godkjent_av = excluded.godkjent_av, godkjent_tid = now()
      where tilgang.status <> 'aktiv';
  end if;

  if i.grunnlag = 'signatar' then
    -- Bedt om \xE5 signere ett dokument. Gir ingen tilgang til selskapet, bare til dette dokumentet.
    if not exists (select 1 from rolle where selskap_id = i.selskap_id and person_id = i.invitert_av and gyldig_til is null and type in ('styreleder', 'daglig_leder'))
       or not exists (select 1 from dokument where id = i.dokument_id and status = 'til_signering') then
      raise exception '%', v_ugyldig;
    end if;
    insert into signatar (dokument_id, person_id, ekstern) values (i.dokument_id, meg, true) on conflict do nothing;
  end if;

  -- Invitasjonen til en bestemt person i registeret eller aksjeeierboken bekrefter identiteten, men aldri h\xF8yere enn
  -- det den som inviterte, selv har n\xE5: styreleder og daglig leder kan bekrefte alle, styremedlem kan bekrefte styret og eiere,
  -- aksjon\xE6r kan bare bekrefte andre aksjon\xE6rer. Har den som inviterte, mistet rollen, bekrefter invitasjonen ingenting.
  if i.person_id is not null and i.grunnlag in ('rolle', 'aksjonaer') then
    v_niva := least(person_niva_godkjent(i.invitert_av, i.selskap_id), person_niva_na(i.invitert_av, i.selskap_id));
    if v_niva > 0 then
      insert into identitet_godkjent (auth_user_id, selskap_id, grunnlag, godkjent_av, niva) values (auth.uid(), i.selskap_id, 'invitasjon', i.invitert_av, v_niva)
      on conflict (auth_user_id, coalesce(selskap_id, '00000000-0000-0000-0000-000000000000'::uuid), coalesce(byra_id, '00000000-0000-0000-0000-000000000000'::uuid))
      do update set niva = greatest(identitet_godkjent.niva, excluded.niva);
    end if;
  end if;
  update invitasjon set brukt_tid = now(), brukt_av = meg where id = i.id;
  insert into logg (selskap_id, person_id, handling, detaljer) values (i.selskap_id, meg, 'invitasjon_godtatt', jsonb_build_object('invitasjon', i.id));
  return jsonb_strip_nulls(jsonb_build_object('selskap_id', i.selskap_id, 'selskap', (select navn from selskap where id = i.selskap_id), 'dokument_id', i.dokument_id));
end $$;

create or replace function invitasjonsforslag(p_selskap uuid)
returns table (person_id uuid, navn text, grunnlag text[], innlogget boolean)
language sql stable security definer set search_path = public as $$
  select x.person_id, min(pe.navn), array_agg(distinct x.grunnlag order by x.grunnlag), bool_or(person_niva_godkjent(pe.id, p_selskap) >= person_niva_behov(pe.id, p_selskap))
  from (
    select r.person_id, r.type::text as grunnlag from rolle r
     where r.selskap_id = p_selskap and r.gyldig_til is null and r.person_id is not null
    union
    select a.person_id, 'aksjonaer' from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null
     where a.selskap_id = p_selskap and a.person_id is not null) x
  join person pe on pe.id = x.person_id
  where kan_invitere(p_selskap) and x.person_id is distinct from min_person_id()
  group by x.person_id
$$;

-- Leverand\xF8ren bekrefter for h\xE5nd, og kan trekke en bekreftelse tilbake. Bare tjeneren.
create function godkjenn_identitet_byra(p_bruker uuid, p_byra uuid) returns void
language plpgsql security definer set search_path = public as $$
declare v_person uuid;
begin
  if p_bruker is null or p_byra is null then raise exception 'Bruker og byr\xE5 m\xE5 oppgis'; end if;
  select id into v_person from person where auth_user_id = p_bruker;
  if v_person is null then raise exception 'Brukeren har ikke logget inn'; end if;
  if not exists (select 1 from byra_medarbeider where byra_id = p_byra and person_id = v_person) then raise exception 'Personen arbeider ikke i byr\xE5et'; end if;
  insert into identitet_godkjent (auth_user_id, byra_id, grunnlag) values (p_bruker, p_byra, 'leverandor') on conflict do nothing;
  insert into logg (person_id, handling, detaljer) values (v_person, 'identitet_bekreftet', jsonb_build_object('grunnlag', 'leverandor', 'byra', p_byra));
end $$;
create function trekk_identitet(p_bruker uuid, p_selskap uuid, p_byra uuid) returns int
language plpgsql security definer set search_path = public as $$
declare v_n int;
begin
  if p_bruker is null or (p_selskap is null) = (p_byra is null) then raise exception 'Oppgi bruker og enten selskap eller byr\xE5'; end if;
  delete from identitet_godkjent where auth_user_id = p_bruker and (selskap_id = p_selskap or byra_id = p_byra);
  get diagnostics v_n = row_count;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (p_selskap, (select id from person where auth_user_id = p_bruker), 'identitet_trukket', jsonb_build_object('byra', p_byra, 'rader', v_n));
  return v_n;
end $$;

-- ---------- I2: fullmakter krever at medarbeiderens identitet er bekreftet for byr\xE5et ----------
create or replace function har_fullmakt(p_selskap uuid, p_oppgave forslag_type default null) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from fullmakt f
    join byra_medarbeider m on m.byra_id = f.byra_id
    where f.selskap_id = p_selskap and m.person_id = min_person_id() and identitet_byra_ok(m.byra_id)
      and f.trukket_tid is null
      and (f.gyldig_til is null or f.gyldig_til >= current_date)
      and (p_oppgave is null or (not f.bare_forberede and p_oppgave = any (f.omfang))))
$$;

create or replace function meg() returns jsonb language sql stable as $$
  select jsonb_build_object('id', p.id, 'navn', p.navn,
    'byra', coalesce((select jsonb_agg(jsonb_build_object('id', b.id, 'navn', b.navn) order by b.navn)
                      from byra_medarbeider m join byra b on b.id = m.byra_id where m.person_id = p.id and identitet_byra_ok(b.id)), '[]'))
  from person p where p.id = min_person_id()
$$;

-- Tilgang som ikke f\xF8lger av rolle, gis bare til en som har logget inn. Da kan ingen arve den p\xE5 navn og f\xF8dselsdato.
create function tilgang_krever_innlogget() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from person where id = new.person_id and auth_user_id is not null) then
    raise exception 'Tilgang kan bare gis til en person som har logget inn';
  end if;
  return new;
end $$;
create trigger tilgang_krever_innlogget before insert on tilgang for each row execute function tilgang_krever_innlogget();

-- ---------- I4: Altinn bekrefter selskapets godkjenning av Styrbord, ikke hvem som sitter bak en innlogging ----------
-- Svaret m\xE5 gjelde foresp\xF8rselen som venter, en ny foresp\xF8rsel kan ikke ta plassen til en som venter,
-- og den som ber, m\xE5 selv v\xE6re bekreftet. Svaret bekrefter ingen persons identitet.
create or replace function altinn_registrer_foresporsel(p_selskap uuid, p_person uuid, p_altinn_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from rolle r where r.selskap_id = p_selskap and r.person_id = p_person
                 and r.type in ('styreleder', 'daglig_leder') and r.gyldig_til is null) then
    raise exception 'Bare styreleder og daglig leder kan be om godkjenning i Altinn';
  end if;
  if person_niva_godkjent(p_person, p_selskap) < 3 then raise exception 'Identiteten til den som ber, er ikke bekreftet for selskapet'; end if;
  if exists (select 1 from altinn_systembruker where selskap_id = p_selskap and status = 'venter' and bedt_av is distinct from p_person and bedt > now() - interval '30 days') then
    raise exception 'Det venter allerede en foresp\xF8rsel for selskapet';
  end if;
  insert into altinn_systembruker (selskap_id, status, altinn_id, bedt_av) values (p_selskap, 'venter', nullif(btrim(p_altinn_id), ''), p_person)
  on conflict (selskap_id) do update set status = 'venter', altinn_id = excluded.altinn_id, bedt_av = excluded.bedt_av, bedt = now(), avgjort = null
    where altinn_systembruker.status <> 'godkjent';
end $$;

create or replace function altinn_registrer_svar(p_selskap uuid, p_status text, p_altinn_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_status not in ('godkjent', 'avvist', 'trukket') then raise exception 'Ukjent status fra Altinn'; end if;
  if exists (select 1 from altinn_systembruker where selskap_id = p_selskap and status = 'venter' and altinn_id is not null and altinn_id is distinct from nullif(btrim(p_altinn_id), '')) then
    raise exception 'Svaret gjelder en annen foresp\xF8rsel enn den som venter';
  end if;
  update altinn_systembruker set status = p_status, altinn_id = coalesce(nullif(btrim(p_altinn_id), ''), altinn_id), avgjort = now()
   where selskap_id = p_selskap;
  if not found then raise exception 'Det er ikke bedt om godkjenning for dette selskapet'; end if;
end $$;

-- ---------- I6: varsler leses bare av den som har tilgang til selskapet fristen gjelder ----------
drop policy les on varsel;
create policy les on varsel for select to authenticated using (
  person_id = min_person_id() and exists (select 1 from frist f where f.id = varsel.frist_id and har_tilgang(f.selskap_id)));

-- ---------- K1: \xE5pningsbalansen er et eget felt som bare portalens funksjon kan sette ----------
alter table hendelse add column apningsbalanse boolean not null default false;
update hendelse set apningsbalanse = true, data = data - 'apningsbalanse' where type = 'stiftelse' and data->>'apningsbalanse' = 'true';
create function hendelse_vern_apning() returns trigger language plpgsql as $$
begin
  if current_user in ('authenticated', 'anon') and new.apningsbalanse is distinct from (case when tg_op = 'UPDATE' then old.apningsbalanse else false end) then
    raise exception '\xC5pningsbalansen kan ikke settes direkte';
  end if;
  return new;
end $$;
create trigger hendelse_vern_apning before insert or update on hendelse for each row execute function hendelse_vern_apning();

-- K3: navn og ervervsdato kontrolleres.
create or replace function opprett_aksjeeierbok(p_selskap uuid, p_dato date, p_eiere jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare e jsonb; s selskap; v_klasse uuid; v_neste bigint := 1; v_antall bigint; v_sum bigint := 0; v_n int := 0; v_nokkel text; v_sett text[] := '{}'; v_erv date; v_rene jsonb := '[]';
begin
  if min_person_id() is null or not kan_redigere(p_selskap) then raise exception 'Du har ikke myndighet til \xE5 endre aksjeeierboken'; end if;
  select * into s from selskap where id = p_selskap;
  if exists (select 1 from aksjepost where selskap_id = p_selskap) then raise exception 'Aksjeeierboken er allerede opprettet. Endringer f\xF8res som overdragelser.'; end if;
  if p_dato is null then raise exception 'Oppgi datoen listen gjelder for'; end if;
  if p_dato > current_date then raise exception 'Datoen kan ikke v\xE6re frem i tid'; end if;
  if s.stiftelsesdato is not null and p_dato < s.stiftelsesdato then raise exception 'Datoen kan ikke v\xE6re f\xF8r selskapet ble stiftet'; end if;
  if p_eiere is null or jsonb_typeof(p_eiere) <> 'array' or jsonb_array_length(p_eiere) = 0 then raise exception 'Listen er tom'; end if;
  if jsonb_array_length(p_eiere) > 500 then raise exception 'Listen kan ha h\xF8yst 500 aksjon\xE6rer'; end if;

  for e in select * from jsonb_array_elements(p_eiere) loop
    v_n := v_n + 1;
    if coalesce(btrim(e->>'navn'), '') = '' then raise exception 'Linje %: navn mangler', v_n; end if;
    if length(btrim(e->>'navn')) > 200 then raise exception 'Linje %: navnet er for langt', v_n; end if;
    if e->>'navn' ~ '[<>[:cntrl:]\\u00AD\\u061C\\u180E\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u206F\\uFEFF]' then raise exception 'Linje %: navnet inneholder tegn som ikke kan brukes', v_n; end if;
    if coalesce(e->>'antall', '') !~ '^[0-9]{1,12}$' or (e->>'antall')::bigint < 1 then raise exception 'Linje % (%): antall aksjer m\xE5 v\xE6re et helt tall, minst 1', v_n, btrim(e->>'navn'); end if;
    if coalesce(e->>'orgnr', '') <> '' then
      if e->>'orgnr' !~ '^[0-9]{9}$' then raise exception 'Linje % (%): organisasjonsnummeret m\xE5 ha ni sifre', v_n, btrim(e->>'navn'); end if;
      if e->>'orgnr' = s.orgnr then raise exception 'Linje %: selskapet kan ikke st\xE5 som eier av egne aksjer i denne listen', v_n; end if;
      v_nokkel := 'o:' || (e->>'orgnr');
    else
      if coalesce(e->>'fodselsdato', '') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' then raise exception 'Linje % (%): f\xF8dselsdato (\xC5\xC5\xC5\xC5-MM-DD) eller organisasjonsnummer mangler', v_n, btrim(e->>'navn'); end if;
      begin
        if (e->>'fodselsdato')::date > current_date or (e->>'fodselsdato')::date < date '1900-01-01' then raise exception 'x'; end if;
      exception when others then raise exception 'Linje % (%): f\xF8dselsdatoen er ikke gyldig', v_n, btrim(e->>'navn'); end;
      v_nokkel := 'p:' || lower(btrim(e->>'navn')) || '|' || (e->>'fodselsdato');
    end if;
    if v_nokkel = any (v_sett) then raise exception 'Linje %: % st\xE5r to ganger i listen', v_n, btrim(e->>'navn'); end if;
    v_sett := v_sett || v_nokkel;
    if coalesce(e->>'ervervet', '') <> '' then
      begin v_erv := (e->>'ervervet')::date; exception when others then raise exception 'Linje % (%): ervervsdatoen er ikke gyldig', v_n, btrim(e->>'navn'); end;
      if s.stiftelsesdato is not null and v_erv < s.stiftelsesdato then raise exception 'Linje % (%): ervervsdatoen kan ikke v\xE6re f\xF8r selskapet ble stiftet', v_n, btrim(e->>'navn'); end if;
      if coalesce(e->>'orgnr', '') = '' and v_erv < (e->>'fodselsdato')::date then raise exception 'Linje % (%): ervervsdatoen kan ikke v\xE6re f\xF8r eieren ble f\xF8dt', v_n, btrim(e->>'navn'); end if;
      if v_erv > p_dato then raise exception 'Linje % (%): ervervsdatoen kan ikke v\xE6re etter datoen listen gjelder for', v_n, btrim(e->>'navn'); end if;
    end if;
    v_sum := v_sum + (e->>'antall')::bigint;
  end loop;
  -- Listen m\xE5 g\xE5 opp mot Foretaksregisteret. Ellers ville boken startet med et avvik ingen kan forklare.
  if s.antall_aksjer is not null and v_sum <> s.antall_aksjer then
    raise exception 'Listen har % aksjer. Foretaksregisteret har %. Tallene m\xE5 v\xE6re like.', v_sum, s.antall_aksjer;
  end if;

  v_klasse := aksje_klasse(p_selskap);
  for e in select * from jsonb_array_elements(p_eiere) loop
    v_antall := (e->>'antall')::bigint;
    v_erv := coalesce(nullif(e->>'ervervet', '')::date, p_dato);
    insert into aksjepost (selskap_id, klasse_id, aksjonaer_id, fra_nr, til_nr, ervervet)
    values (p_selskap, v_klasse,
            finn_aksjonaer(p_selskap, case when coalesce(e->>'orgnr', '') <> '' then jsonb_build_object('navn', btrim(e->>'navn'), 'orgnr', e->>'orgnr')
                                           else jsonb_build_object('navn', btrim(e->>'navn'), 'fodselsdato', e->>'fodselsdato') end),
            v_neste, v_neste + v_antall - 1, v_erv);
    v_rene := v_rene || jsonb_build_object('navn', btrim(e->>'navn'), 'antall', v_antall, 'fra_nr', v_neste, 'til_nr', v_neste + v_antall - 1);
    v_neste := v_neste + v_antall;
  end loop;
  insert into hendelse (selskap_id, type, dato, apningsbalanse, data)
  values (p_selskap, 'stiftelse', p_dato, true, jsonb_build_object('antall_aksjer', v_sum, 'eiere', v_rene, 'fort_av', min_person_id()));
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (p_selskap, min_person_id(), 'aksjeeierbok_opprettet', jsonb_build_object('aksjer', v_sum, 'eiere', v_n, 'per', p_dato));
  perform oppdater_apne_forslag(p_selskap);
  return jsonb_build_object('aksjer', v_sum, 'eiere', v_n);
end $$;

create or replace function lag_aksjonaeroppgave(p_selskap uuid, p_aar int) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  s selskap;
  v_start date := make_date(p_aar, 1, 1);
  v_slutt date := make_date(p_aar, 12, 31);
  v_mangler jsonb := '[]';
  v_bekreft jsonb := '[]';
  v_kontroller jsonb := '[]';
  v_aksjonaerer jsonb;
  v_hendelser jsonb;
  v_avvik jsonb;
  v_sum_slutt bigint;
  v_utbytte numeric;
  v_uten_id int;
  v_id uuid;
  v_status forslag_status;
  h record;
begin
  perform krev_redigering(p_selskap);
  select * into s from selskap where id = p_selskap;
  if s.id is null then raise exception 'Fant ikke selskapet'; end if;
  select id, status into v_id, v_status from forslag
    where selskap_id = p_selskap and type = 'aksjonaerregisteroppgave' and periode = p_aar::text;
  if v_status in ('bekreftet', 'sendt', 'levert') then
    raise exception 'Oppgaven for % er allerede bekreftet og kan ikke lages p\xE5 nytt', p_aar;
  end if;

  v_avvik := aksjeeierbok_kontroll(p_selskap);
  select coalesce(sum(til_nr - fra_nr + 1), 0) into v_sum_slutt from aksjepost
    where selskap_id = p_selskap and coalesce(gjelder_fra, ervervet) <= v_slutt and (avhendet is null or avhendet > v_slutt);

  -- Kontroll 1: antall aksjer mot Foretaksregisteret
  if v_avvik @> '[{"kode":"tom"}]' then
    v_mangler := v_mangler || jsonb_build_object('kode', 'aksjeeierbok', 'tekst', 'Aksjeeierboken er ikke opprettet');
  end if;
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Antall aksjer stemmer med Foretaksregisteret',
    'ok', v_avvik = '[]' and s.antall_aksjer is not null,
    'detalj', case when v_avvik <> '[]' then v_avvik->0->>'tekst'
                   when s.antall_aksjer is null then 'Antall aksjer er ikke hentet fra registeret'
                   else format('%s aksjer', v_sum_slutt) end);
  if v_avvik <> '[]' and not v_avvik @> '[{"kode":"tom"}]' then
    v_mangler := v_mangler || jsonb_build_object('kode', 'antall_aksjer', 'tekst', v_avvik->0->>'tekst');
  end if;

  -- Aksjon\xE6rer ved \xE5rets start og slutt
  select coalesce(jsonb_agg(jsonb_build_object(
      'aksjonaer_id', a.id, 'navn', a.navn,
      'type', case when a.eier_orgnr is not null then 'selskap' else 'person' end,
      'orgnr', a.eier_orgnr,
      'fodselsdato', pe.fodselsdato,
      'har_fodselsnummer', exists (select 1 from privat.aksjonaer_fnr n where n.aksjonaer_id = a.id),
      'adresse', a.adresse, 'postnr', a.postnr, 'poststed', a.poststed,
      'antall_start', coalesce(st.antall, 0), 'antall_slutt', coalesce(sl.antall, 0),
      'aksjenummer_slutt', sl.aksjenummer,
      'utbytte', null) order by a.navn), '[]')
    into v_aksjonaerer
  from aksjonaer a
  left join person pe on pe.id = a.person_id
  left join aksjeeierbok_per(p_selskap, v_start - 1) st on st.aksjonaer_id = a.id
  left join aksjeeierbok_per(p_selskap, v_slutt) sl on sl.aksjonaer_id = a.id
  where a.selskap_id = p_selskap and (st.antall is not null or sl.antall is not null
     or exists (select 1 from aksjepost p where p.aksjonaer_id = a.id and p.ervervet between v_start and v_slutt));

  -- Kontroll 2: identitet. F\xF8dselsdato er ikke nok, oppgaven krever f\xF8dselsnummer.
  select count(*) into v_uten_id from jsonb_array_elements(v_aksjonaerer) x
    where x->>'type' = 'person' and not (x->>'har_fodselsnummer')::boolean;
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Alle aksjon\xE6rer har f\xF8dselsnummer eller org.nr.',
    'ok', v_uten_id = 0 and jsonb_array_length(v_aksjonaerer) > 0,
    'detalj', case when v_uten_id = 0 then 'I orden' else format('%s mangler f\xF8dselsnummer', v_uten_id) end);
  v_mangler := v_mangler || coalesce((select jsonb_agg(jsonb_build_object('kode', 'fodselsnummer', 'aksjonaer_id', x->>'aksjonaer_id',
      'tekst', format('F\xF8dselsnummer for %s', x->>'navn')))
    from jsonb_array_elements(v_aksjonaerer) x
    where x->>'type' = 'person' and not (x->>'har_fodselsnummer')::boolean), '[]');
  v_mangler := v_mangler || coalesce((select jsonb_agg(jsonb_build_object('kode', 'adresse', 'aksjonaer_id', x->>'aksjonaer_id',
      'tekst', format('Postadresse for %s', x->>'navn')))
    from jsonb_array_elements(v_aksjonaerer) x
    where x->>'postnr' is null), '[]');

  -- Hendelser i \xE5ret
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'type', type, 'dato', dato, 'data', data) order by dato, opprettet), '[]')
    into v_hendelser from hendelse where selskap_id = p_selskap and dato between v_start and v_slutt and not apningsbalanse;
  for h in select * from hendelse where selskap_id = p_selskap and dato between v_start and v_slutt and not apningsbalanse loop
    if h.type = 'overdragelse' and h.data->>'vederlag' is null and coalesce(h.data->>'type', 'salg') = 'salg' then
      v_mangler := v_mangler || jsonb_build_object('kode', 'vederlag', 'hendelse_id', h.id,
        'tekst', format('Vederlag for overdragelsen %s (aksje %s\u2013%s)', to_char(h.dato, 'DD.MM.YYYY'), h.data->>'fra_nr', h.data->>'til_nr'));
    end if;
    if h.type = 'kapitalforhoyelse' and h.data->>'tegningskurs' is null then
      v_mangler := v_mangler || jsonb_build_object('kode', 'tegningskurs', 'hendelse_id', h.id,
        'tekst', format('Tegningskurs for kapitalforh\xF8yelsen %s', to_char(h.dato, 'DD.MM.YYYY')));
    end if;
    if h.type = 'stiftelse' and h.data->>'overkurs_per_aksje' is null then
      v_mangler := v_mangler || jsonb_build_object('kode', 'innbetalt', 'hendelse_id', h.id,
        'tekst', 'Innbetalt bel\xF8p per aksje ved stiftelsen (p\xE5lydende og eventuell overkurs)');
    end if;
  end loop;

  -- Kontroll 3: overdragelser. Portalen kan ikke vite om noe er skjedd utenfor boken, s\xE5 kunden bekrefter.
  v_kontroller := v_kontroller || jsonb_build_object('tittel', 'Alle overdragelser i \xE5ret er f\xF8rt',
    'ok', null,
    'detalj', format('%s f\xF8rt i %s. M\xE5 bekreftes av kunden.',
      (select count(*) from hendelse where selskap_id = p_selskap and type = 'overdragelse' and dato between v_start and v_slutt), p_aar));
  v_bekreft := v_bekreft || jsonb_build_object('kode', 'hendelser_komplett',
    'tekst', case when jsonb_array_length(v_hendelser) = 0
      then format('Det har ikke v\xE6rt overdragelser, kapitalendringer eller andre aksjehendelser i %s', p_aar)
      else format('Hendelsene som er f\xF8rt er alle aksjehendelsene i %s', p_aar) end);

  -- Utbytte
  select sum((data->>'belop_per_aksje')::numeric) into v_utbytte from hendelse
    where selskap_id = p_selskap and type = 'utbytte' and dato between v_start and v_slutt;
  if v_utbytte is null then
    v_bekreft := v_bekreft || jsonb_build_object('kode', 'utbytte', 'tekst', format('Det er ikke utdelt utbytte i %s', p_aar));
  end if;

  if s.aksjekapital is null or s.palydende is null then
    v_mangler := v_mangler || jsonb_build_object('kode', 'kapital', 'tekst', 'Aksjekapital og p\xE5lydende er ikke hentet fra registeret');
  end if;

  insert into forslag (selskap_id, type, periode, status, frist, data)
  values (p_selskap, 'aksjonaerregisteroppgave', p_aar::text,
    case when v_mangler = '[]' then 'klar_til_kontroll' else 'mangler_opplysninger' end::forslag_status,
    make_date(p_aar + 1, 1, 31),
    jsonb_build_object(
      'aar', p_aar,
      'selskap', jsonb_build_object('orgnr', s.orgnr, 'navn', s.navn, 'aksjekapital', s.aksjekapital,
        'antall_aksjer_register', s.antall_aksjer, 'antall_aksjer_bok', v_sum_slutt, 'palydende', s.palydende),
      'utbytte_per_aksje', v_utbytte,
      'aksjonaerer', v_aksjonaerer,
      'hendelser', v_hendelser,
      'kontroller', v_kontroller,
      'mangler', v_mangler,
      'bekreft', v_bekreft))
  on conflict (selskap_id, type, periode) where periode is not null
    do update set status = excluded.status, frist = excluded.frist, data = excluded.data
  returning id into v_id;
  return v_id;
end $$;

create or replace function selskap_aksjeeierbok(p_selskap uuid) returns jsonb language sql stable as $$
  with eiere as (select * from aksjeeierbok_per(p_selskap)),
       total as (select coalesce(sum(antall), 0) as n from eiere)
  select jsonb_build_object(
    'aksjer', (select n from total),
    'register_aksjer', s.antall_aksjer, 'palydende', s.palydende, 'aksjekapital', s.aksjekapital,
    'kontroll', aksjeeierbok_kontroll(s.id),
    'kan_redigere', kan_redigere(s.id),
    'eiere', coalesce((select jsonb_agg(jsonb_build_object(
        'aksjonaer_id', a.id, 'navn', e.navn, 'type', case when a.eier_orgnr is not null then 'selskap' else 'person' end, 'orgnr', a.eier_orgnr,
        'antall', e.antall, 'andel', round(100.0 * e.antall / nullif((select n from total), 0), 2),
        'aksjenummer', e.aksjenummer, 'forste_erverv', e.forste_erverv) order by e.antall desc, e.navn)
      from eiere e join aksjonaer a on a.id = e.aksjonaer_id), '[]'),
    'poster', coalesce((select jsonb_agg(jsonb_build_object('aksjonaer_id', p.aksjonaer_id, 'navn', a.navn, 'fra_nr', p.fra_nr, 'til_nr', p.til_nr) order by p.fra_nr)
      from aksjepost p join aksjonaer a on a.id = p.aksjonaer_id where p.selskap_id = s.id and p.avhendet is null), '[]'),
    'hendelser', coalesce((select jsonb_agg(jsonb_build_object(
        'dato', h.dato, 'type', h.type, 'apningsbalanse', h.apningsbalanse,
        'antall', coalesce(h.data->>'antall', h.data->>'nye_aksjer', h.data->>'antall_aksjer'),
        'fra_nr', h.data->>'fra_nr', 'til_nr', h.data->>'til_nr',
        'fra', (select navn from aksjonaer where id = (h.data->>'fra_aksjonaer')::uuid),
        'til', (select navn from aksjonaer where id = (h.data->>'til_aksjonaer')::uuid),
        'vederlag', h.data->>'vederlag', 'tegningskurs', h.data->>'tegningskurs', 'belop_per_aksje', h.data->>'belop_per_aksje',
        'tegnere', (select jsonb_agg(t->>'navn') from jsonb_array_elements(coalesce(h.data->'tegnere', h.data->'eiere', '[]')) t)
      ) order by h.dato desc, h.opprettet desc)
      from hendelse h where h.selskap_id = s.id), '[]'))
  from selskap s where s.id = p_selskap
$$;

-- ---------- K2: sjekklisten sier ikke noe om styrets m\xF8ter til den som ikke er i styret ----------
create or replace function selskap_kom_i_gang(p_selskap uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when min_person_id() is null or not (kan_redigere(p_selskap) or i_styret(p_selskap)) then null else jsonb_strip_nulls(jsonb_build_object(
    'kan_redigere', kan_redigere(p_selskap),
    'bok', exists (select 1 from aksjepost where selskap_id = p_selskap),
    'arkiv', (select count(*)::int from dokument d where d.selskap_id = p_selskap and d.kilde = 'opplastet' and kan_se_dokument(d)))
    || case when not i_styret(p_selskap) then '{}'::jsonb else jsonb_build_object(
    'moter', (select count(*)::int from styremote where selskap_id = p_selskap and status = 'planlagt' and extract(year from dato) = extract(year from current_date)),
    'styre', (select count(distinct r.person_id)::int from rolle_register r where r.selskap_id = p_selskap and r.gyldig_til is null and r.person_id is not null
                and r.type in ('styreleder', 'styremedlem', 'daglig_leder')),
    'styre_inne', (select count(distinct r.person_id)::int from rolle_register r
                   where r.selskap_id = p_selskap and r.gyldig_til is null and r.person_id is not null and r.type in ('styreleder', 'styremedlem', 'daglig_leder')
                     and person_niva_godkjent(r.person_id, p_selskap) >= person_niva_behov(r.person_id, p_selskap)),
    'invitert', (select count(*)::int from invitasjon i where i.selskap_id = p_selskap and i.brukt_tid is null and i.trukket_tid is null and i.utloper > now())) end) end
$$;

-- ---------- A1: en ny bestilling gj\xF8r aldri en utl\xF8pt modul aktiv ----------
create or replace function bestill_abonnement(p_selskap uuid, p_modul text, p_periode text) returns text
language plpgsql security definer set search_path = public as $$
declare v_test boolean := privat_innstilling('abonnement_testmodus') = 'ja';
begin
  if min_person_id() is null or not har_tilgang(p_selskap) then raise exception 'Fant ikke selskapet'; end if;
  if not er_admin(p_selskap) then raise exception 'Bare styreleder og daglig leder kan bestille for selskapet'; end if;
  if p_modul not in ('grunn', 'signering') then raise exception 'Ukjent modul'; end if;
  if p_periode not in ('maned', 'ar') then raise exception 'Velg m\xE5nedlig eller \xE5rlig betaling'; end if;
  if har_modul(p_selskap, p_modul) and not exists (select 1 from abonnement where selskap_id = p_selskap and modul = p_modul and avsluttes is not null) then
    raise exception 'Selskapet har allerede denne modulen';
  end if;
  insert into abonnement (selskap_id, modul, status, periode, bestilt_av, aktiv_fra)
  values (p_selskap, p_modul, case when v_test then 'aktiv' else 'venter' end, p_periode, min_person_id(), case when v_test then now() end)
  on conflict (selskap_id, modul) do update set status = case when v_test then 'aktiv' when abonnement.status = 'aktiv' and (abonnement.avsluttes is null or abonnement.avsluttes >= current_date) then 'aktiv' else 'venter' end,
    periode = excluded.periode, bestilt_av = excluded.bestilt_av, bestilt = now(),
    -- En oppsagt modul som ikke er utl\xF8pt, beholder sluttdatoen. Bare serveren fjerner den, n\xE5r betalingen er bekreftet.
    avsluttes = case when not v_test and abonnement.status = 'aktiv' and abonnement.avsluttes >= current_date then abonnement.avsluttes end,
    aktiv_fra = case when v_test then now() else abonnement.aktiv_fra end;
  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, min_person_id(), 'abonnement_bestilt', jsonb_build_object('modul', p_modul, 'periode', p_periode));
  return case when v_test then 'aktiv' else 'venter' end;
end $$;

-- ---------- E1, E2: kvitteringen er ikke for eiere og lesere, og to bekreftelser kan ikke omg\xE5s ----------
create or replace function last_opp_dokument(p_selskap uuid, p_organ dokument_organ, p_tittel text, p_motedato date, p_filnavn text, p_mime text, p_base64 text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_fil bytea; v_endelse text;
  -- Usynlige tegn og retningstegn fjernes f\xF8rst. De kan f\xE5 et filnavn til \xE5 se ut som noe annet enn det er.
  v_navn text := left(btrim(regexp_replace(regexp_replace(coalesce(p_filnavn, ''), '[\\u00AD\\u061C\\u180E\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u206F\\uFEFF]', '', 'g'), '[\\\\/[:cntrl:]]', '_', 'g')), 200);
begin
  if min_person_id() is null or not kan_redigere(p_selskap) then raise exception 'Du har ikke myndighet til \xE5 legge inn dokumenter for selskapet'; end if;
  if p_organ is null then raise exception 'Velg hvilket organ dokumentet h\xF8rer til'; end if;
  if p_organ = 'styre' and not i_styret(p_selskap) then raise exception 'Bare styret kan legge inn styredokumenter'; end if;
  if coalesce(btrim(p_tittel), '') = '' then raise exception 'Dokumentet m\xE5 ha en tittel'; end if;
  if p_motedato is null then raise exception 'Oppgi m\xF8tedato eller dokumentets dato'; end if;
  if p_motedato > current_date then raise exception 'Datoen kan ikke v\xE6re fram i tid for et dokument som allerede er signert'; end if;
  if p_mime not in ('application/pdf', 'image/jpeg', 'image/png') then raise exception 'Bare PDF, JPEG og PNG kan lastes opp'; end if;
  if length(coalesce(p_base64, '')) > 7200000 then raise exception 'Filen er for stor. Grensen er 5 MB.'; end if;
  begin v_fil := decode(p_base64, 'base64'); exception when others then raise exception 'Filen kunne ikke leses'; end;
  if v_fil is null or length(v_fil) = 0 then raise exception 'Filen er tom'; end if;
  if length(v_fil) > 5242880 then raise exception 'Filen er for stor. Grensen er 5 MB.'; end if;
  -- Innholdet m\xE5 stemme med filtypen. Det hindrer at noe annet lastes opp under navnet PDF.
  if (p_mime = 'application/pdf' and substring(v_fil from 1 for 5) <> '\\x255044462d'::bytea)
     or (p_mime = 'image/jpeg' and substring(v_fil from 1 for 3) <> '\\xffd8ff'::bytea)
     or (p_mime = 'image/png' and substring(v_fil from 1 for 8) <> '\\x89504e470d0a1a0a'::bytea) then
    raise exception 'Innholdet i filen stemmer ikke med filtypen';
  end if;
  if v_navn = '' then v_navn := 'dokument'; end if;
  -- Endelsen f\xF8lger filtypen som er kontrollert over, ikke navnet avsenderen oppga.
  v_endelse := case p_mime when 'application/pdf' then 'pdf' when 'image/png' then 'png' else 'jpg' end;
  if v_navn !~* ('\\.' || case when v_endelse = 'jpg' then '(jpg|jpeg)' else v_endelse end || '$') then
    v_navn := left(regexp_replace(v_navn, '\\.[[:alnum:]]{1,8}$', ''), 195) || '.' || v_endelse;
  end if;
  insert into dokument (selskap_id, type, tittel, status, innhold, opprettet_av, organ, motedato, kilde)
  values (p_selskap, case when p_organ = 'avtale' then 'avtale' when p_organ::text in ('selskap', 'innsending') then 'dokument' else 'protokoll' end,
          left(btrim(p_tittel), 200), 'arkivert', null, min_person_id(), p_organ, p_motedato, 'opplastet') returning id into v_id;
  insert into dokument_fil (dokument_id, filnavn, mime, storrelse, sha256, innhold, lastet_opp_av)
  values (v_id, v_navn, p_mime, length(v_fil), encode(sha256(v_fil), 'hex'), v_fil, min_person_id());
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (p_selskap, min_person_id(), 'dokument_lastet_opp', jsonb_build_object('dokument', v_id, 'tittel', left(btrim(p_tittel), 200), 'organ', p_organ, 'sha256', encode(sha256(v_fil), 'hex')));
  return v_id;
end $$;

create or replace function bekreft_levert_eksternt(p_forslag uuid, p_dato date, p_referanse text, p_dokument uuid) returns void
language plpgsql security definer set search_path = public as $$
declare f forslag; v_ref text := nullif(btrim(regexp_replace(coalesce(p_referanse, ''), '\\s+', ' ', 'g')), '');
begin
  select * into f from forslag where id = p_forslag;
  if f.id is null or min_person_id() is null or not har_tilgang(f.selskap_id) then raise exception 'Fant ikke oppgaven'; end if;
  if not kan_sende(f.selskap_id, f.type) then raise exception 'Bare styreleder, daglig leder eller et byr\xE5 med fullmakt for oppgaven kan bekrefte at den er levert'; end if;
  if f.status in ('sendt', 'levert') then raise exception 'Oppgaven er allerede levert'; end if;
  if (select kreves_bekreftelser from selskap where id = f.selskap_id) > 1 then
    raise exception 'Selskapet krever to bekreftelser. Levering fra et annet system kan ikke bekreftes av \xE9n person alene. Ta kontakt med Styrbord.';
  end if;
  if p_dato is null then raise exception 'Oppgi datoen oppgaven ble levert'; end if;
  if p_dato > (now() at time zone 'Europe/Oslo')::date then raise exception 'Leveringsdatoen kan ikke v\xE6re fram i tid'; end if;
  if f.periode ~ '^[0-9]{4}$' and p_dato < make_date(f.periode::int + 1, 1, 1) and f.type = 'aksjonaerregisteroppgave' then
    raise exception 'Oppgaven for % kan ikke v\xE6re levert f\xF8r \xE5ret er omme', f.periode;
  end if;
  if v_ref is null and p_dokument is null then raise exception 'Oppgi referansen fra kvitteringen, eller last opp kvitteringen'; end if;
  if length(coalesce(v_ref, 'x')) > 100 then raise exception 'Referansen er for lang'; end if;
  if p_dokument is not null and not exists (select 1 from dokument d where d.id = p_dokument and d.selskap_id = f.selskap_id and d.kilde = 'opplastet' and kan_se_dokument(d)) then
    raise exception 'Kvitteringen h\xF8rer ikke til dette selskapet';
  end if;
  insert into ekstern_levering (forslag_id, levert_dato, referanse, dokument_id, bekreftet_av, via_byra)
  values (f.id, p_dato, v_ref, p_dokument, min_person_id(), not er_admin(f.selskap_id));
  update forslag set status = 'levert' where id = f.id;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (f.selskap_id, min_person_id(), 'bekreftet_levert_eksternt', jsonb_build_object('forslag', f.id, 'dato', p_dato, 'referanse', v_ref, 'dokument', p_dokument));
end $$;

-- Den som bekreftet ved en feil, kan angre. Oppgaven g\xE5r tilbake til kontroll.
create function angre_levert_eksternt(p_forslag uuid) returns void
language plpgsql security definer set search_path = public as $$
declare f forslag;
begin
  select * into f from forslag where id = p_forslag for update;
  if f.id is null or min_person_id() is null or not har_tilgang(f.selskap_id) then raise exception 'Fant ikke oppgaven'; end if;
  if not er_admin(f.selskap_id) then raise exception 'Bare styreleder og daglig leder kan angre en bekreftet levering'; end if;
  if f.status <> 'levert' or not exists (select 1 from ekstern_levering where forslag_id = f.id) then raise exception 'Oppgaven er ikke bekreftet levert fra et annet system'; end if;
  delete from ekstern_levering where forslag_id = f.id;
  update forslag set status = 'klar_til_kontroll' where id = f.id;
  insert into logg (selskap_id, person_id, handling, detaljer) values (f.selskap_id, min_person_id(), 'angret_levert_eksternt', jsonb_build_object('forslag', f.id));
  perform lag_aksjonaeroppgave(f.selskap_id, f.periode::int) where f.type = 'aksjonaerregisteroppgave' and f.periode ~ '^[0-9]{4}$';
end $$;

-- ---------- Rettigheter ----------
do $$ declare f text; begin
  foreach f in array array['identitet_niva(uuid)', 'identitet_byra_ok(uuid)', 'angre_levert_eksternt(uuid)'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;
  end loop;
  foreach f in array array['person_niva_behov(uuid, uuid)', 'person_niva_godkjent(uuid, uuid)', 'person_niva_na(uuid, uuid)', 'godkjenn_identitet_byra(uuid, uuid)', 'trekk_identitet(uuid, uuid, uuid)', 'er_tjener()'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('revoke execute on function %s from authenticated', f); end if;
    if exists (select 1 from pg_roles where rolname = 'service_role') then execute format('grant execute on function %s to service_role', f); end if;
  end loop;
  -- er_tjener brukes av funksjoner som kj\xF8rer som den innloggede.
  if exists (select 1 from pg_roles where rolname = 'authenticated') then grant execute on function er_tjener() to authenticated; end if;
end $$;
`;

// test/fikstur/931347837-enhet.json
var enhet_default = {
  organisasjonsnummer: "931347837",
  navn: "NORAQ AS",
  organisasjonsform: { kode: "AS", beskrivelse: "Aksjeselskap" },
  registreringsdatoEnhetsregisteret: "2023-05-09",
  registrertIForetaksregisteret: true,
  stiftelsesdato: "2023-02-24",
  vedtektsdato: "2023-02-24",
  sisteInnsendteAarsregnskap: "2025",
  kapital: { belop: 32500, antallAksjer: 13, type: "Aksjekapital", valuta: "NOK", innfortDato: "2023-05-09" },
  konkurs: false,
  underAvvikling: false,
  underTvangsavviklingEllerTvangsopplosning: false
};

// test/fikstur/931347837-roller.json
var roller_default = {
  rollegrupper: [
    {
      type: { kode: "STYR", beskrivelse: "Styre" },
      sistEndret: "2023-05-09",
      roller: [
        {
          type: { kode: "LEDE", beskrivelse: "Styrets leder" },
          person: { fodselsdato: "1994-06-10", navn: { fornavn: "Fredrik", etternavn: "Nord\xF8y" }, erDoed: false },
          fratraadt: false,
          avregistrert: false,
          rekkefolge: 0
        }
      ]
    }
  ]
};

// app/src/main.js
var rot = document.getElementById("app");
new MutationObserver(() => {
  const nav = rot.querySelector(".meny nav"), valgt = nav?.querySelector('a[aria-current="page"]');
  if (valgt && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = valgt.offsetLeft - (nav.clientWidth - valgt.offsetWidth) / 2;
}).observe(rot, { childList: true });
var LIVE2 = typeof __STYRBORD_LIVE__ !== "undefined" ? __STYRBORD_LIVE__ : null;
settLive(LIVE2);
var leggTil = { feil: null, melding: null };
var app;
var uid = null;
var meg = null;
var byra = { filter: "alle", valgt: [], resultat: null };
var send = { avkrysset: [], feil: null };
var abo = { feil: null, melding: null };
var bokside = { feil: null, melding: null };
var bokimport = {};
var frist = { feil: null };
var tilgang = { feil: null, ny: null, invFeil: null, melding: null };
var ventende = { les() {
  try {
    return sessionStorage.getItem("invitasjon");
  } catch {
    return null;
  }
}, skriv(k) {
  try {
    sessionStorage.setItem("invitasjon", k);
  } catch {
  }
}, slett() {
  try {
    sessionStorage.removeItem("invitasjon");
  } catch {
  }
} };
var dok = { felt: {}, sjekk: null, protokoll: null };
var gf = { felt: {}, res: null };
var sm = { felt: {}, res: null };
var eo = { felt: {}, res: null };
var moteplan = { feil: null, sorter: "nyeste" };
var tolkFor = (o, fane) => tolk3.selskap !== o.id ? {} : tolk3.fra && tolk3.fane !== fane ? {} : tolk3;
var opp = {};
var tolk3 = {};
var denne = (x, o) => x.selskap === o.id ? { felt: x.felt, res: x.res } : {};
var sign = { feil: null, ny: {}, lenker: null };
var innlogging = { feil: null, ukjent: null };
var BANKID = { domene: "noraq.test.idura.broker", klientId: "urn:my:application:identifier:274509" };
var bankidPa = () => Boolean(LIVE2) || ["https://styrbord.app", "http://localhost:5173"].includes(location.origin);
var bankid = () => lagBankid({ ...BANKID, redirect: `${location.origin}/bankid/callback` });
var RETUR = LIVE2 ? "/portal/" : "/app/";
var lager = { les() {
  try {
    const v = sessionStorage.getItem("bankid");
    sessionStorage.removeItem("bankid");
    return v ? JSON.parse(v) : null;
  } catch {
    return null;
  }
}, skriv(v) {
  sessionStorage.setItem("bankid", JSON.stringify(v));
  sessionStorage.setItem("bankid_retur", RETUR);
} };
async function startLiveOkt() {
  const okt = app.okt();
  if (!okt) {
    uid = null;
    meg = null;
    return;
  }
  uid = "live";
  meg = await app.som(uid).rpc("meg").catch(() => null);
}
async function tilbakeFraBankid() {
  const sok = location.hash.split("?")[1] ?? "";
  const husk = lager.les();
  history.replaceState(null, "", location.pathname + "#/");
  if (LIVE2) {
    try {
      const q = new URLSearchParams(sok);
      if (q.get("error")) throw new Error(q.get("error_description") ?? q.get("error"));
      if (!husk?.state || q.get("state") !== husk.state) throw new Error("Innloggingen h\xF8rer ikke til denne nettleser\xF8kten");
      await app.loggInn({ kode: q.get("code"), verifiserer: husk.verifiserer, nonce: husk.nonce, redirect: `${location.origin}/bankid/callback` });
      await startLiveOkt();
      history.replaceState(null, "", location.pathname + "#/selskaper");
    } catch (err) {
      innlogging.feil = err?.message ?? String(err);
    }
    return;
  }
  try {
    const p = await bankid().fullfor({ sok, husk });
    const funnet = await app.testFinnBruker(p.navn, p.fodselsdato);
    if (funnet) {
      uid = funnet;
      meg = await app.som(uid).rpc("meg");
      history.replaceState(null, "", location.pathname + "#/selskaper");
    } else innlogging.ukjent = { navn: p.navn };
  } catch (err) {
    innlogging.feil = err?.message ?? String(err);
  }
}
var idag = () => {
  const d = /* @__PURE__ */ new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
async function start() {
  if (LIVE2) {
    app = lagLiveApp(LIVE2);
    if (location.hash.startsWith("#/bankid")) await tilbakeFraBankid();
    else await startLiveOkt();
    window.addEventListener("hashchange", () => {
      send.avkrysset = [];
      send.feil = null;
      send.levert = null;
      bokside.feil = bokside.melding = null;
      frist.feil = null;
      tilgang.feil = null;
      tilgang.invFeil = null;
      tilgang.ny = null;
      sign.feil = null;
      sign.lenker = null;
      sign.ny = {};
      moteplan.feil = null;
      leggTil.feil = leggTil.melding = null;
      tegn();
    });
    rot.addEventListener("click", klikk);
    rot.addEventListener("submit", sendSkjema);
    lyttEtterFiler();
    await tegn();
    return;
  }
  const pgUrl = new URL("./pglite/", document.baseURI);
  const { PGlite } = await import(
    /* @vite-ignore */
    new URL("index.js", pgUrl).href
  );
  const fsBundle = await (await fetch(new URL("pglite-data.wasm", pgUrl))).blob();
  const gistUrl = new URL(URL.createObjectURL(await (await fetch(new URL("btree-gist-tgz.wasm", pgUrl))).blob()));
  const btree_gist = { name: "btree_gist", setup: async () => ({ bundlePath: gistUrl }) };
  const db = new PGlite({ fsBundle, extensions: { btree_gist } });
  await settOpp(db, [grunnmodell_default, status_sperre_default, brreg_default, aksjeeierbok_default, visninger_default, frist_type_default, fristvakt_default, byra_default, bok_og_bekreft_default, sikkerhet_default, foring_i_appen_default, tilgang_i_appen_default, signering_default, arkiv_default, konsernkart_default, opplasting_default, fodselsnummer_default, etter_gjennomgang_default, invitasjon_default, styremoter_default, enkel_signering_default, altinn_systembruker_default, ekstern_levering_default, abonnement_default, signatarstatus_default, identitet_default, kom_i_gang_default, etter_gjennomgang_2_default]);
  await leggInnArkivdata(db, await leggInnTestdata(db, { noraqEnhet: tolkEnhet(enhet_default), noraqRoller: tolkRoller(roller_default) }));
  app = lagApp(db);
  if (bankidPa() && location.hash.startsWith("#/bankid")) await tilbakeFraBankid();
  window.addEventListener("hashchange", () => {
    send.avkrysset = [];
    send.feil = null;
    send.levert = null;
    bokside.feil = bokside.melding = null;
    frist.feil = null;
    tilgang.feil = null;
    tilgang.invFeil = null;
    tilgang.ny = null;
    sign.feil = null;
    sign.lenker = null;
    sign.ny = {};
    moteplan.feil = null;
    tegn();
  });
  rot.addEventListener("click", klikk);
  rot.addEventListener("submit", sendSkjema);
  lyttEtterFiler();
  await tegn();
}
async function klikk(ev) {
  if (ev.target.closest("[data-bankid]")) {
    try {
      const { url, husk } = await bankid().start();
      lager.skriv(husk);
      location.assign(url);
    } catch (err) {
      innlogging.feil = err?.message ?? String(err);
      await tegn();
    }
    return;
  }
  const inn = ev.target.closest("[data-logginn]");
  if (inn) {
    innlogging.feil = innlogging.ukjent = null;
    uid = inn.dataset.logginn;
    meg = await app.som(uid).rpc("meg");
    location.hash = "#/selskaper";
    if (location.hash === "#/selskaper") await tegn();
    return;
  }
  if (ev.target.closest("[data-loggut]")) {
    if (LIVE2) app.loggUt();
    uid = null;
    meg = null;
    Object.assign(byra, { filter: "alle", valgt: [], resultat: null });
    location.hash = "#/";
    await tegn();
    return;
  }
  const so = ev.target.closest("[data-sorter-moter]");
  if (so) {
    moteplan.sorter = so.dataset.sorterMoter === "eldste" ? "eldste" : "nyeste";
    await tegn(false);
    return;
  }
  const opp1 = ev.target.closest("[data-sett-opp], [data-sett-opp-alle]");
  if (opp1) {
    const selskap2 = location.hash.split("/")[2];
    try {
      for (const x of (opp1.dataset.settOpp ?? opp1.dataset.settOppAlle).split(",")) {
        const [slag, dato3, klokkeslett] = x.split("|");
        await app.som(uid).rpc("planlegg_styremote", { selskap: selskap2, dato: dato3, klokkeslett, sted: null, slag });
      }
      moteplan.feil = null;
    } catch (err) {
      moteplan.feil = String(err?.message ?? err);
    }
    await tegn(false);
    return;
  }
  const mk = ev.target.closest("[data-trekk-innspill], [data-avlys-mote], [data-bruk-mote]");
  if (mk) {
    const selskap2 = location.hash.split("/")[2];
    try {
      if (mk.dataset.trekkInnspill) await app.som(uid).rpc("trekk_innspill", { innspill: mk.dataset.trekkInnspill });
      else if (mk.dataset.avlysMote) await app.som(uid).rpc("avlys_styremote", { mote: mk.dataset.avlysMote });
      else {
        const plan = await app.som(uid).rpc("selskap_styremoter", { selskap: selskap2 });
        const m = plan?.moter.find((x) => x.id === mk.dataset.brukMote);
        if (m) {
          const andre = String(sm.selskap === selskap2 ? sm.felt.saker ?? "" : "").split("\n").filter((l) => l.trim() && !l.startsWith("Eventuelt \u2013 "));
          Object.assign(sm, { selskap: selskap2, res: null, felt: { ...sm.selskap === selskap2 ? sm.felt : {}, dato: m.dato, klokkeslett: m.klokkeslett.replace(":", "."), sted: m.sted ?? "", saker: [...andre, ...eventueltLinjer(m)].join("\n") } });
        }
      }
      moteplan.feil = null;
    } catch (err) {
      moteplan.feil = String(err?.message ?? err);
    }
    await tegn(false);
    if (mk.dataset.brukMote) document.getElementById("moteskjema")?.scrollIntoView({ block: "start" });
    return;
  }
  const ti = ev.target.closest("[data-trekk-invitasjon]");
  if (ti) {
    try {
      await app.som(uid).rpc("trekk_invitasjon", { invitasjon: ti.dataset.trekkInvitasjon });
      tilgang.invFeil = null;
      tilgang.ny = null;
    } catch (err) {
      tilgang.invFeil = String(err?.message ?? err);
    }
    await tegn(false);
    return;
  }
  const er = ev.target.closest("[data-erklaring]");
  if (er) {
    send.avkrysset = er.checked ? [...send.avkrysset, er.dataset.erklaring] : send.avkrysset.filter((x) => x !== er.dataset.erklaring);
    send.feil = null;
    await tegn(false);
    return;
  }
  const am = ev.target.closest("[data-avslutt-modul]");
  if (am) {
    const selskapId = location.hash.split("/")[2];
    try {
      const siste = await app.som(uid).rpc("avslutt_abonnement", { selskap: selskapId, modul: am.dataset.avsluttModul });
      abo.feil = null;
      abo.melding = `Sagt opp. Siste dag med tilgang er ${dato(String(siste))}.`;
    } catch (err) {
      abo.feil = err?.message ?? String(err);
    }
    await tegn(false);
    return;
  }
  const bk = ev.target.closest("[data-bekreft]");
  if (bk && !bk.disabled) {
    if (!LIVE2) await app.testHentRegisterPaNytt();
    try {
      await app.som(uid).rpc("bekreft_forslag", { forslag: bk.dataset.bekreft, erklaringer: send.avkrysset });
      send.avkrysset = [];
      send.feil = null;
    } catch (err) {
      send.feil = err?.message ?? String(err);
    }
    await tegn(false);
    return;
  }
  const tr = ev.target.closest("[data-trekk]");
  if (tr) {
    try {
      await app.som(uid).rpc("trekk_fullmakt", { fullmakt: tr.dataset.trekk });
      tilgang.feil = null;
    } catch (err) {
      tilgang.feil = err?.message ?? String(err);
    }
    await tegn(false);
    return;
  }
  const su = ev.target.closest("[data-slett-utkast], [data-trekk-signering]");
  if (su) {
    try {
      sign.feil = null;
      if (su.dataset.slettUtkast) {
        await app.som(uid).rpc("slett_utkast", { dokument: su.dataset.slettUtkast });
        location.hash = location.hash.replace(/\/signering\/.*$/, "/signering");
        return;
      }
      await app.som(uid).rpc("trekk_signering", { dokument: su.dataset.trekkSignering });
    } catch (err) {
      sign.feil = String(err?.message ?? err);
    }
    await tegn(false);
    return;
  }
  const al = ev.target.closest("[data-angre-levert]");
  if (al) {
    try {
      await app.som(uid).rpc("angre_levert_eksternt", { forslag: al.dataset.angreLevert });
      send.feil = null;
    } catch (err) {
      send.feil = err?.message ?? String(err);
    }
    await tegn(false);
    return;
  }
  const fh = ev.target.closest("[data-forhand]");
  if (fh) {
    try {
      await app.som(uid).rpc("sett_forhandsbekreftelse", { frist: fh.dataset.forhand, pa: fh.dataset.pa === "ja" });
      frist.feil = null;
    } catch (err) {
      frist.feil = err?.message ?? String(err);
    }
    await tegn(false);
    return;
  }
  const f = ev.target.closest("[data-filter]");
  if (f) {
    byra.filter = f.dataset.filter;
    await tegn(false);
    return;
  }
  const v = ev.target.closest("[data-velg]");
  if (v) {
    byra.valgt = v.checked ? [...byra.valgt, v.dataset.velg] : byra.valgt.filter((x) => x !== v.dataset.velg);
    await tegn(false);
    return;
  }
  if (ev.target.closest("[data-godkjenn]") && byra.valgt.length) {
    if (!LIVE2) await app.testHentRegisterPaNytt();
    byra.resultat = await app.som(uid).rpc("byra_godkjenn", { forslag: byra.valgt });
    byra.valgt = [];
    await tegn(false);
  }
}
async function lagMoteutkast(slag, f, selskap2) {
  const bruker = app.som(uid);
  const o = await bruker.rpc("selskap_oversikt", { selskap: selskap2 });
  const bok = slag === "styremote" ? null : await bruker.rpc("selskap_aksjeeierbok", { selskap: selskap2 });
  if (slag === "generalforsamling") Object.assign(gf, { selskap: selskap2, felt: f, res: ordinaerGeneralforsamling(gfGrunnlagFraSkjema(f, o, bok, idag())) });
  else if (slag === "styremote") Object.assign(sm, { selskap: selskap2, felt: f, res: styremote(moteGrunnlagFraSkjema(f, o, bok, idag())) });
  else Object.assign(eo, { selskap: selskap2, felt: f, res: ekstraordinaerGeneralforsamling(moteGrunnlagFraSkjema(f, o, bok, idag())) });
}
var tilBase64 = (bytes) => {
  let t = "";
  for (let i = 0; i < bytes.length; i += 32768) t += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(t);
};
var pakkUt = async (data) => new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
var BILDETYPER = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif" };
async function lesFil(file) {
  if (file.size > MAKS_BYTE) throw new Error("Filen er for stor. Grensen er 8 MB.");
  const ende = (file.name.split(".").pop() ?? "").toLowerCase();
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (ende === "pdf") return { type: "application/pdf", base64: tilBase64(bytes) };
  if (ende === "docx") return { type: "text/plain", tekst: await docxTilTekst(bytes, pakkUt) };
  if (ende === "txt" || ende === "md") return { type: "text/plain", tekst: new TextDecoder().decode(bytes) };
  if (BILDETYPER[ende]) return { type: BILDETYPER[ende], base64: tilBase64(bytes) };
  throw new Error(ende === "doc" ? "Eldre Word-filer (.doc) st\xF8ttes ikke. Lagre som .docx eller PDF." : "Filtypen st\xF8ttes ikke. Bruk PDF, Word, ren tekst eller bilde.");
}
async function brukForslag(felt, selskap2, merke) {
  const s = tilSkjema(felt);
  if (!s) {
    Object.assign(tolk3, { status: null, feil: "Portalen fant ikke ut hvilken type m\xF8te dokumentet gjelder. Velg m\xF8tetype og fyll inn selv." });
    await tegn(false);
    return;
  }
  const utfylt = Object.fromEntries(Object.entries(s.felt).filter(([, v]) => v !== "" && v != null));
  await lagMoteutkast({ styre: "styremote", eogf: "eogf", "": "generalforsamling" }[s.fane], utfylt, selskap2);
  Object.keys(tolk3).forEach((k) => delete tolk3[k]);
  Object.assign(tolk3, { selskap: selskap2, fane: s.fane, usikkert: felt.usikkert, ...merke });
  const mal = `#/selskap/${selskap2}/moter${s.fane ? "/" + s.fane : ""}`;
  if (location.hash === mal) await tegn(false);
  else location.hash = mal;
}
async function tolkFil(file) {
  const selskap2 = location.hash.split("/")[2];
  Object.keys(tolk3).forEach((k) => delete tolk3[k]);
  Object.assign(tolk3, { selskap: selskap2, status: "leser" });
  await tegn(false);
  try {
    const fil = await lesFil(file);
    const felt = await app.tolkDokument(selskap2, fil);
    await brukForslag(felt, selskap2, { fra: file.name });
  } catch (err) {
    Object.assign(tolk3, { status: null, feil: err?.message ?? "Dokumentet kunne ikke tolkes", kode: err?.kode ?? null });
    await tegn(false);
  }
}
async function visEksempel() {
  const selskap2 = location.hash.split("/")[2];
  const o = await app.som(uid).rpc("selskap_oversikt", { selskap: selskap2 });
  const styre = (o.roller ?? []).filter((r) => r.type === "styreleder" || r.type === "styremedlem").map((r) => r.navn);
  const felt = tolkSvar({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify({
    motetype: "styremote",
    dato: "2027-01-14",
    klokkeslett: "10.00",
    sted: "Selskapets kontor",
    moteleder: styre[0] ?? "",
    medundertegner: "",
    motenummer: "1",
    regnskapsar: "",
    arsresultat: "",
    utbytte: "",
    enstemmig: "ja",
    til_stede: styre,
    saker: [{ tittel: "Budsjett 2027", vedtak: "Budsjettet ble vedtatt slik det ble lagt fram." }, { tittel: "Ny leieavtale", vedtak: "" }],
    usikkert: ["Det st\xE5r ikke hva styret vedtok om ny leieavtale."]
  }) }] });
  await brukForslag(felt, selskap2, { fra: "eksempel", eksempel: true });
}
async function tolkOpplasting(knapp) {
  const skjema = knapp.closest("form"), status = skjema.querySelector("[data-tolk-status]"), file = skjema.elements.fil?.files?.[0];
  const si = (t) => {
    status.textContent = t;
  };
  if (!file) {
    si("Velg filen f\xF8rst.");
    return;
  }
  knapp.disabled = true;
  si("Leser dokumentet \u2026 Det tar vanligvis under et halvt minutt.");
  try {
    const f = arkivforslagFraTolk(tilSkjema(await app.tolkDokument(location.hash.split("/")[2], await lesFil(file))));
    if (!f) {
      si("Tolkeren fant ikke ut hva slags dokument dette er. Fyll ut feltene selv.");
      return;
    }
    const sett = (navn, verdi) => {
      const el = skjema.elements[navn];
      if (el && !el.value && verdi && (el.tagName !== "SELECT" || [...el.options].some((o) => o.value === verdi))) el.value = verdi;
    };
    sett("organ", f.organ);
    sett("motedato", f.motedato);
    sett("tittel", f.tittel);
    si("Forslag fra AI-tolkeren. Kontroller organ, dato og tittel f\xF8r du laster opp. Tolkeren kan ta feil.");
  } catch (err) {
    si(err?.kode === "testversjon" ? "AI-tolkeren kj\xF8rer ikke i testversjonen. Fyll ut feltene selv." : (err?.message ?? "Dokumentet kunne ikke tolkes") + " Fyll ut feltene selv.");
  } finally {
    knapp.disabled = false;
  }
}
function lyttEtterFiler() {
  rot.addEventListener("click", (ev) => {
    const k = ev.target.closest("[data-tolk-opplasting]");
    if (k) tolkOpplasting(k);
  });
  rot.addEventListener("change", (ev) => {
    const inn = ev.target.closest("input[data-tolk]");
    if (inn?.files?.[0]) tolkFil(inn.files[0]);
  });
  rot.addEventListener("dragover", (ev) => {
    const flate = ev.target.closest("[data-slipp]");
    if (flate) {
      ev.preventDefault();
      flate.classList.add("over");
    }
  });
  rot.addEventListener("dragleave", (ev) => ev.target.closest("[data-slipp]")?.classList.remove("over"));
  rot.addEventListener("drop", (ev) => {
    const flate = ev.target.closest("[data-slipp]");
    if (!flate) return;
    ev.preventDefault();
    flate.classList.remove("over");
    const fil = ev.dataTransfer?.files?.[0];
    if (fil) tolkFil(fil);
  });
  rot.addEventListener("click", (ev) => {
    if (ev.target.closest("[data-tolk-eksempel]")) visEksempel();
  });
  rot.addEventListener("click", async (ev) => {
    const apne = ev.target.closest("[data-apne-fil]"), fjern = ev.target.closest("[data-fjern-opplastet]");
    if (!apne && !fjern) return;
    try {
      if (apne) {
        const fil = await app.som(uid).rpc("dokument_fil_hent", { dokument: apne.dataset.apneFil });
        if (!fil) throw new Error("Filen finnes ikke, eller du har ikke innsyn i den.");
        const bytes = Uint8Array.from(atob(fil.base64), (c) => c.charCodeAt(0));
        const url = URL.createObjectURL(new Blob([bytes], { type: fil.mime }));
        const a = Object.assign(document.createElement("a"), { href: url, download: fil.filnavn });
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 6e4);
      } else if (window.confirm("Fjerne dokumentet fra arkivet? Det kan ikke angres.")) {
        await app.som(uid).rpc("slett_opplastet_dokument", { dokument: fjern.dataset.fjernOpplastet });
        location.hash = location.hash.replace(/\/arkiv\/.*$/, "/arkiv");
      }
    } catch (err) {
      window.alert(err?.message ?? "Det gikk ikke");
    }
  });
}
async function sendSkjema(ev) {
  const skjema = ev.target.closest("[data-skjema]");
  if (!skjema) return;
  ev.preventDefault();
  const f = Object.fromEntries(new FormData(skjema));
  const selskap2 = location.hash.split("/")[2];
  const bruker = app.som(uid);
  send.feil = bokside.feil = bokside.melding = null;
  tilgang.feil = null;
  tilgang.invFeil = null;
  tilgang.ny = null;
  if (skjema.dataset.skjema === "planlegg-mote" || skjema.dataset.skjema === "innspill") {
    try {
      if (skjema.dataset.skjema === "innspill") await bruker.rpc("legg_inn_innspill", { mote: f.mote, tekst: f.tekst });
      else await bruker.rpc("planlegg_styremote", { selskap: selskap2, dato: f.dato || null, klokkeslett: f.klokkeslett, sted: f.sted, slag: f.slag || "styremote" });
      moteplan.feil = null;
    } catch (err) {
      moteplan.feil = String(err?.message ?? err);
    }
    await tegn(false);
    return;
  }
  if (skjema.dataset.skjema === "inviter") {
    try {
      tilgang.ny = await bruker.rpc("inviter", { selskap: selskap2, ...kontaktFraSkjema(f) });
    } catch (err) {
      tilgang.invFeil = String(err?.message ?? err);
    }
    await tegn(false);
    return;
  }
  if (skjema.dataset.skjema === "legg-til-selskap") {
    leggTil.feil = leggTil.melding = null;
    try {
      const r = await app.leggTilSelskap(f.orgnr);
      meg = await app.som(uid).rpc("meg").catch(() => meg);
      leggTil.melding = r.har_rolle ? `${r.navn} er lagt til.` : `${r.navn} er hentet, men du st\xE5r ikke med en rolle i selskapet i Br\xF8nn\xF8ysundregistrene. Du har derfor ikke tilgang.`;
    } catch (err) {
      leggTil.feil = err?.message ?? String(err);
    }
    await tegn(false);
    return;
  }
  if (skjema.dataset.skjema === "nytt-dokument") {
    sign.ny = { selskap: selskap2, felt: f, apen: true, feil: null };
    try {
      const nyId = await bruker.rpc("lag_dokument", { selskap: selskap2, type: ["avtale", "arbeidsavtale"].includes(f.slag) ? f.slag : "dokument", tittel: f.tittel, innhold: f.innhold, organ: "avtale", motedato: null });
      sign.ny = {};
      location.hash = `#/selskap/${selskap2}/signering/${nyId}`;
      return;
    } catch (err) {
      sign.ny.feil = String(err?.message ?? err);
    }
    await tegn(false);
    return;
  }
  if (["lagre-dokument", "send-signering", "signer"].includes(skjema.dataset.skjema)) {
    try {
      sign.feil = null;
      if (skjema.dataset.skjema === "lagre-dokument") {
        const kilde = skjema.dataset.kilde;
        const valg = {
          "gf-protokoll": () => ({ u: gf.selskap === selskap2 ? gf.res?.protokoll : null, tittel: `Protokoll fra ordin\xE6r generalforsamling ${gf.felt.ar ?? ""}`.trim(), organ: "generalforsamling", motedato: gf.felt.dato }),
          "eogf-protokoll": () => ({ u: eo.selskap === selskap2 ? eo.res?.protokoll : null, tittel: eo.res?.tittel, organ: "ekstraordinaer_generalforsamling", motedato: eo.felt.dato }),
          "styre-protokoll": () => ({ u: sm.selskap === selskap2 ? sm.res?.protokoll : null, tittel: sm.res?.tittel, organ: "styre", motedato: sm.felt.dato })
        }[kilde]?.() ?? { u: dok.protokoll, tittel: "Protokoll om kapitalforh\xF8yelse", organ: "generalforsamling", motedato: dok.felt.dato };
        const nyId = await bruker.rpc("lag_dokument", { selskap: selskap2, type: "protokoll", tittel: valg.tittel, innhold: valg.u?.tekst ?? "", organ: valg.organ, motedato: valg.motedato || null });
        location.hash = `#/selskap/${selskap2}/signering/${nyId}`;
        return;
      }
      if (skjema.dataset.skjema === "send-signering") {
        const personer = [...skjema.querySelectorAll('input[name="person"]:checked')].map((x) => x.value);
        const navn = [...skjema.querySelectorAll('input[name="andre_navn"]')].map((x) => x.value.trim()), kontakt = [...skjema.querySelectorAll('input[name="andre_kontakt"]')].map((x) => x.value.trim());
        const andre = navn.map((n, i) => ({ navn: n, epost: kontakt[i]?.includes("@") ? kontakt[i] : null, mobil: kontakt[i] && !kontakt[i].includes("@") ? kontakt[i] : null })).filter((x) => x.navn || x.epost || x.mobil);
        const lenker = await bruker.rpc("send_til_signering_med_andre", { dokument: skjema.dataset.dokument, personer: `{${personer.join(",")}}`, andre: JSON.stringify(andre) });
        sign.lenker = lenker?.length ? { dokument: skjema.dataset.dokument, liste: lenker } : null;
      }
      if (skjema.dataset.skjema === "signer") await bruker.rpc("signer_dokument", { dokument: skjema.dataset.dokument, sha256: skjema.dataset.sha });
    } catch (err) {
      sign.feil = String(err?.message ?? err);
    }
    await tegn(false);
    return;
  }
  if (skjema.dataset.skjema === "bestill-modul") {
    try {
      const status = await bruker.rpc("bestill_abonnement", { selskap: selskap2, modul: f.modul, periode: f.periode || "maned" });
      abo.feil = null;
      abo.melding = status === "aktiv" ? "Modulen er aktiv." : "Bestillingen er registrert. Den blir aktiv n\xE5r betaling er \xE5pnet.";
    } catch (err) {
      abo.feil = err?.message ?? String(err);
    }
    await tegn(false);
    return;
  }
  if (skjema.dataset.skjema === "levert-eksternt") {
    const fil = skjema.querySelector("input[name=fil]")?.files?.[0];
    send.levert = { dato: f.dato, referanse: f.referanse };
    try {
      if (!f.dato) throw new Error("Oppgi datoen oppgaven ble levert.");
      if (!fil && !(f.referanse ?? "").trim()) throw new Error("Oppgi referansen fra kvitteringen, eller last opp kvitteringen.");
      let dokument = null;
      if (fil) {
        if (fil.size > 5 * 1024 * 1024) throw new Error("Filen er for stor. Grensen er 5 MB.");
        const ende = (fil.name.split(".").pop() ?? "").toLowerCase();
        const mime = { pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png" }[ende];
        if (!mime) throw new Error("Bare PDF, JPEG og PNG kan lastes opp.");
        dokument = await bruker.rpc("last_opp_dokument", { selskap: selskap2, organ: "innsending", tittel: skjema.dataset.tittel, motedato: f.dato, filnavn: fil.name, mime, base64: tilBase64(new Uint8Array(await fil.arrayBuffer())) });
      }
      await bruker.rpc("bekreft_levert_eksternt", { forslag: skjema.dataset.forslag, dato: f.dato, referanse: f.referanse || null, dokument });
      send.feil = null;
      send.levert = null;
    } catch (err) {
      send.feil = err?.message ?? String(err);
    }
    await tegn(false);
    return;
  }
  if (skjema.dataset.skjema === "bok-import") {
    const fil = skjema.querySelector("input[name=fil]")?.files?.[0];
    Object.keys(bokimport).forEach((k) => delete bokimport[k]);
    Object.assign(bokimport, { selskap: selskap2, dato: f.dato, tekst: f.tekst ?? "" });
    bokside.feil = null;
    try {
      let rader;
      if (fil) {
        if (fil.size > 5 * 1024 * 1024) throw new Error("Filen er for stor. Grensen er 5 MB.");
        const ende = (fil.name.split(".").pop() ?? "").toLowerCase();
        if (ende === "xlsx") rader = await xlsxTilRader(new Uint8Array(await fil.arrayBuffer()), pakkUt);
        else if (ende === "csv" || ende === "txt") rader = tekstTilRader(new TextDecoder().decode(await fil.arrayBuffer()));
        else throw new Error(ende === "xls" ? "Eldre Excel-filer (.xls) st\xF8ttes ikke. Lagre som .xlsx, eller merk cellene og lim dem inn." : "Filtypen st\xF8ttes ikke. Bruk .xlsx eller .csv, eller lim inn listen.");
      } else rader = tekstTilRader(f.tekst ?? "");
      if (!rader.length) throw new Error("Lim inn listen, eller velg en fil.");
      Object.assign(bokimport, tolkAksjonaerliste(rader));
    } catch (err) {
      bokside.feil = err?.message ?? "Listen kunne ikke leses";
    }
    await tegn(false);
    document.getElementById("bokforslag")?.scrollIntoView({ block: "start" });
    return;
  }
  if (skjema.dataset.skjema === "bok-opprett") {
    try {
      if (bokimport.selskap !== selskap2 || !bokimport.rader?.length) throw new Error("Les listen p\xE5 nytt.");
      const r = await bruker.rpc("opprett_aksjeeierbok", { selskap: selskap2, dato: bokimport.dato, eiere: JSON.stringify(bokimport.rader.map(({ linje: linje2, ...x }) => x)) });
      Object.keys(bokimport).forEach((k) => delete bokimport[k]);
      bokside.feil = null;
      bokside.melding = `Aksjeeierboken er opprettet med ${r.aksjer} aksjer fordelt p\xE5 ${r.eiere} ${r.eiere === 1 ? "eier" : "eiere"}.`;
    } catch (err) {
      bokside.feil = err?.message ?? String(err);
    }
    await tegn(false);
    return;
  }
  if (skjema.dataset.skjema === "last-opp") {
    const fil = skjema.querySelector("input[name=fil]")?.files?.[0];
    const felt = { organ: f.organ, motedato: f.motedato, tittel: f.tittel };
    Object.keys(opp).forEach((k) => delete opp[k]);
    Object.assign(opp, { selskap: selskap2, felt, apen: true });
    try {
      if (!fil) throw new Error("Velg en fil.");
      if (fil.size > 5 * 1024 * 1024) throw new Error("Filen er for stor. Grensen er 5 MB.");
      const ende = (fil.name.split(".").pop() ?? "").toLowerCase();
      const mime = { pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png" }[ende];
      if (!mime) throw new Error("Bare PDF, JPEG og PNG kan lastes opp.");
      const base64 = tilBase64(new Uint8Array(await fil.arrayBuffer()));
      const nyId = await bruker.rpc("last_opp_dokument", { selskap: selskap2, organ: f.organ || null, tittel: f.tittel, motedato: f.motedato || null, filnavn: fil.name, mime, base64 });
      Object.keys(opp).forEach((k) => delete opp[k]);
      location.hash = `#/selskap/${selskap2}/arkiv/dok/${nyId}`;
      return;
    } catch (err) {
      opp.feil = err?.message ?? "Filen kunne ikke lastes opp";
    }
    await tegn(false);
    return;
  }
  if (["styremote", "eogf", "generalforsamling"].includes(skjema.dataset.skjema)) {
    Object.keys(tolk3).forEach((k) => delete tolk3[k]);
    await lagMoteutkast(skjema.dataset.skjema, f, selskap2);
    await tegn(false);
    return;
  }
  if (skjema.dataset.skjema === "kravsjekk") {
    const o = await bruker.rpc("selskap_oversikt", { selskap: selskap2 });
    const utkast2 = utkastFraSkjema(f, o);
    dok.felt = f;
    dok.sjekk = kravsjekk(utkast2);
    dok.protokoll = protokollKapitalforhoyelse(utkast2);
    await tegn(false);
    return;
  }
  try {
    if (skjema.dataset.skjema === "fullmakt") await bruker.rpc("gi_fullmakt", { selskap: selskap2, orgnr: f.orgnr, omfang: `{${f.omfang}}`, bare_forberede: f.niva !== "bekrefte", gyldig_til: f.gyldig_til || null });
    if (skjema.dataset.skjema === "adresse") await bruker.rpc("sett_aksjonaer_adresse", f);
    if (skjema.dataset.skjema === "fodselsnummer") await bruker.rpc("sett_aksjonaer_fodselsnummer", f);
    else if (skjema.dataset.skjema === "utbytte") {
      await bruker.rpc("for_utbytte", { selskap: selskap2, dato: f.dato, belop: f.belop });
      bokside.melding = "Utbyttet er f\xF8rt.";
    } else if (skjema.dataset.skjema === "overdragelse") {
      await bruker.rpc("for_overdragelse", { selskap: selskap2, ...overdragelseFraSkjema(f) });
      bokside.melding = "Overdragelsen er f\xF8rt.";
    }
  } catch (err) {
    const tekst2 = String(err?.message ?? err);
    if (skjema.dataset.skjema === "adresse" || skjema.dataset.skjema === "fodselsnummer") send.feil = tekst2;
    else if (skjema.dataset.skjema === "fullmakt") tilgang.feil = tekst2;
    else bokside.feil = tekst2;
  }
  await tegn(false);
}
async function tegn(tilTopp = true) {
  try {
    const sti = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (sti[0] === "invitasjon" && sti[1]) {
      if (!/^[0-9a-f]{64}$/.test(sti[1])) {
        rot.innerHTML = invitasjonFeil(meg, "Lenken er ikke fullstendig. Kopier hele lenken fra invitasjonen.");
        return;
      }
      if (!uid) {
        ventende.skriv(sti[1]);
        rot.innerHTML = loggInn(await app.testpersoner(), { bankid: bankidPa(), ...innlogging, invitasjon: true });
        document.title = "Invitasjon \u2013 Styrbord";
        return;
      }
      ventende.slett();
      try {
        const r = await app.som(uid).rpc("godta_invitasjon", { kode: sti[1] });
        meg = await app.som(uid).rpc("meg");
        tilgang.melding = `Du er n\xE5 koblet til ${r.selskap}.`;
        history.replaceState(null, "", location.pathname + (r.dokument_id ? `#/signer/${r.dokument_id}` : `#/selskap/${r.selskap_id}`));
        return tegn();
      } catch (err) {
        rot.innerHTML = invitasjonFeil(meg, String(err?.message ?? err));
        document.title = "Invitasjon \u2013 Styrbord";
        return;
      }
    }
    if (uid && ventende.les()) {
      const k = ventende.les();
      ventende.slett();
      location.hash = `#/invitasjon/${k}`;
      return;
    }
    if (LIVE2 && uid && !meg) {
      const o = app.okt();
      rot.innerHTML = ikkeKoblet({ navn: o?.navn, testId: o?.test_id });
      document.title = "Logget inn \u2013 Styrbord";
      return;
    }
    if (LIVE2 && uid && !sti.length) {
      location.hash = "#/selskaper";
      return;
    }
    if (!uid || !sti.length) {
      rot.innerHTML = loggInn(await app.testpersoner(), { bankid: bankidPa(), ...innlogging });
      document.title = "Logg inn \u2013 Styrbord";
      return;
    }
    const bruker = app.som(uid);
    if (sti[0] === "selskap" && sti[1]) {
      const o = await bruker.rpc("selskap_oversikt", { selskap: sti[1] });
      if (!o) {
        rot.innerHTML = ingenTilgang(meg);
        return;
      }
      document.title = `${o.navn} \u2013 Styrbord`;
      if (o.bare_aksjonaer && sti[2] !== "arkiv" && sti[2] !== "personer") {
        location.hash = `#/selskap/${o.id}/arkiv`;
        return;
      }
      if (sti[2] === "arkiv") {
        const a = await bruker.rpc("selskap_arkiv", { selskap: o.id });
        if (!a) {
          rot.innerHTML = ingenTilgang(meg);
          return;
        }
        const d = sti[3] === "dok" && sti[4] ? await bruker.rpc("arkiv_dokument", { dokument: sti[4] }) : null;
        if (sti[3] === "dok" && !(d && d.selskap_id === o.id)) {
          rot.innerHTML = ingenTilgang(meg);
          return;
        }
        rot.innerHTML = d ? arkivDokument({ meg, o, a, d }) : arkiv({ meg, o, a, fane: sti[3] ?? "alle", opp: opp.selskap === o.id ? opp : {} });
        if (tilTopp === true) window.scrollTo(0, 0);
        return;
      }
      if (sti[2] === "aksjeeierbok") {
        rot.innerHTML = aksjeeierbok({ meg, o, bok: await bruker.rpc("selskap_aksjeeierbok", { selskap: o.id }), ...bokside, imp: bokimport.selskap === o.id ? bokimport : {} });
        bokside.melding = null;
      } else if (sti[2] === "personer") {
        const t = await bruker.rpc("selskap_tilganger", { selskap: o.id });
        const inv = o.kan_invitere ? await bruker.rpc("selskap_invitasjoner", { selskap: o.id }) : null;
        rot.innerHTML = personerOgTilgang({
          meg,
          o,
          t,
          inv,
          byraer: t.kan_gi_fullmakt ? await bruker.rpc("registrerte_byra") : [],
          ...tilgang,
          lenke: tilgang.ny ? `${location.origin}${location.pathname}#/invitasjon/${tilgang.ny.kode}` : ""
        });
        tilgang.melding = null;
      } else if (sti[2] === "signering") {
        const liste = await bruker.rpc("selskap_dokumenter", { selskap: o.id });
        const d = sti[3] ? await bruker.rpc("dokument_detalj", { dokument: sti[3] }) : null;
        rot.innerHTML = d && d.selskap_id === o.id ? signerDokument({ meg, o, d, liste, feil: sign.feil, lenker: sign.lenker?.dokument === d.id ? sign.lenker.liste : null, base: `${location.origin}${location.pathname}` }) : signering({ meg, o, liste, ny: sign.ny.selskap === o.id ? sign.ny : {}, base: `${location.origin}${location.pathname}` });
      } else if (sti[2] === "moter") rot.innerHTML = sti[3] === "styre" ? styremoteSide({
        meg,
        o,
        ...denne(sm, o),
        tolker: tolkFor(o, "styre"),
        plan: o.i_styret ? await bruker.rpc("selskap_styremoter", { selskap: o.id }) : null,
        planFeil: moteplan.feil,
        arkiv: o.i_styret ? await bruker.rpc("selskap_arkiv", { selskap: o.id }) : null,
        sorter: moteplan.sorter,
        idag: idag()
      }) : sti[3] === "eogf" ? eogfSide({ meg, o, ...denne(eo, o), tolker: tolkFor(o, "eogf") }) : moter({ meg, o, ...denne(gf, o), idag: idag(), tolker: tolkFor(o, "") });
      else if (sti[2] === "abonnement") {
        rot.innerHTML = abonnement({ meg, o, a: await bruker.rpc("selskap_abonnement", { selskap: o.id }), ...abo });
        abo.melding = null;
      } else if (sti[2] === "dokumenter") rot.innerHTML = dokumenter({ meg, o, ...dok });
      else if (sti[2] === "frister") {
        const frister2 = await bruker.rpc("selskap_frister", { selskap: o.id });
        const ar = frister2.find((f) => f.type === "aksjonaerregisteroppgave" && !f.levert_tid);
        rot.innerHTML = fristside({ meg, o, frister: frister2, plan: ar ? varslingsplan(ar) : null, ...frist });
      } else if (sti[2] === "innsending") rot.innerHTML = innsending({ meg, o, f: await bruker.rpc("forslag_detalj", { selskap: o.id }), ...send });
      else rot.innerHTML = sti[2] ? ikkeBygget({ meg, o, aktiv: MENYSTIER[sti[2]] ?? "Oversikt" }) : selskap({ meg, o, start: await bruker.rpc("selskap_kom_i_gang", { selskap: o.id }) });
    } else if (sti[0] === "signer" && sti[1]) {
      const d = await bruker.rpc("mitt_dokument", { dokument: sti[1] });
      document.title = `${d?.tittel ?? "Signering"} \u2013 Styrbord`;
      rot.innerHTML = d ? signerEnkel({ meg, d, feil: sign.feil }) : invitasjonFeil(meg, "Du er ikke bedt om \xE5 signere dette dokumentet, eller det er trukket tilbake.");
      if (tilTopp === true) window.scrollTo(0, 0);
      return;
    } else if (sti[0] === "kart") {
      const [selskaper, kart] = [await bruker.rpc("mine_selskaper"), await bruker.rpc("mitt_kart")];
      const valgt = sti[1] && selskaper.some((x) => x.id === sti[1]) ? await bruker.rpc("selskap_oversikt", { selskap: sti[1] }) : null;
      document.title = "Konsernkart \u2013 Styrbord";
      rot.innerHTML = konsernkart({ meg, selskaper, kart, valgt });
      if (tilTopp === true && !sti[1]) window.scrollTo(0, 0);
      if (sti[1]) document.getElementById("selskapskort")?.scrollIntoView({ block: "nearest" });
      return;
    } else if (sti[0] === "portefolje") {
      document.title = "Status for alle selskapene \u2013 Styrbord";
      rot.innerHTML = portefolje({ meg, rader: await bruker.rpc("min_portefolje") ?? [], idag: /* @__PURE__ */ new Date() });
    } else if (sti[0] === "byra") {
      document.title = "Klientliste \u2013 Styrbord";
      rot.innerHTML = byraKlienter({ meg, klienter: await bruker.rpc("byra_klienter"), ...byra });
    } else {
      const [selskaper, forslag] = [await bruker.rpc("mine_selskaper"), await bruker.rpc("mine_forslag")];
      document.title = "Mine selskaper \u2013 Styrbord";
      rot.innerHTML = mineSelskaper({ meg, selskaper, forslag, leggTil: LIVE2 ? leggTil : null, signeringer: await bruker.rpc("mine_signeringer"), ventende: await bruker.rpc("mine_ventende") });
    }
    if (tilTopp === true) window.scrollTo(0, 0);
  } catch (err) {
    rot.innerHTML = `<main class="innhold smal"><h1>Noe gikk galt</h1><p>${e(err?.message ?? err)}</p></main>`;
  }
}
start().catch((err) => {
  rot.innerHTML = `<main class="innhold smal"><h1>Testversjonen kunne ikke starte</h1><p>${e(err?.message ?? err)}</p></main>`;
});
