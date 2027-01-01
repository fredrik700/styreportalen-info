var V={url:"https://qvcqmqcoriwbzpqhpndw.supabase.co",nokkel:"sb_publishable_JSniJn58sivtijItibpAmg_vB3UWAR2"};var Ne={meg:{sql:"select meg() as v",verdi:!0},mine_selskaper:{sql:"select * from mine_selskaper()"},mine_forslag:{sql:"select * from mine_forslag()"},mitt_kart:{sql:"select mitt_kart() as v",verdi:!0},selskap_oversikt:{sql:"select selskap_oversikt($1::uuid) as v",verdi:!0,args:["selskap"]},selskap_aksjeeierbok:{sql:"select selskap_aksjeeierbok($1::uuid) as v",verdi:!0,args:["selskap"]},forslag_detalj:{sql:"select forslag_detalj($1::uuid) as v",verdi:!0,args:["selskap"]},bekreft_forslag:{sql:"select bekreft_forslag($1::uuid, $2::text[]) as v",verdi:!0,args:["forslag","erklaringer"]},sett_aksjonaer_fodselsnummer:{sql:"select sett_aksjonaer_fodselsnummer($1::uuid, $2) as v",verdi:!0,args:["aksjonaer","fnr"]},sett_aksjonaer_adresse:{sql:"select sett_aksjonaer_adresse($1::uuid, $2, $3, $4) as v",verdi:!0,args:["aksjonaer","adresse","postnr","poststed"]},for_overdragelse:{sql:"select for_overdragelse($1::uuid, $2::bigint, $3::bigint, $4::jsonb, $5::date, $6::jsonb) as v",verdi:!0,args:["selskap","fra_nr","til_nr","til","dato","data"]},for_utbytte:{sql:"select for_utbytte($1::uuid, $2::date, $3::numeric) as v",verdi:!0,args:["selskap","dato","belop"]},selskap_frister:{sql:"select selskap_frister($1::uuid) as v",verdi:!0,args:["selskap"]},sett_forhandsbekreftelse:{sql:"select sett_forhandsbekreftelse($1::uuid, $2::boolean) as v",verdi:!0,args:["frist","pa"]},selskap_tilganger:{sql:"select selskap_tilganger($1::uuid) as v",verdi:!0,args:["selskap"]},registrerte_byra:{sql:"select * from registrerte_byra()"},gi_fullmakt:{sql:"select gi_fullmakt($1::uuid, $2, $3::forslag_type[], $4::boolean, $5::date) as v",verdi:!0,args:["selskap","orgnr","omfang","bare_forberede","gyldig_til"]},selskap_styremoter:{sql:"select selskap_styremoter($1::uuid) as v",verdi:!0,args:["selskap"]},planlegg_styremote:{sql:"select planlegg_styremote($1::uuid, $2::date, $3, $4, $5) as v",verdi:!0,args:["selskap","dato","klokkeslett","sted","slag"]},avlys_styremote:{sql:"select avlys_styremote($1::uuid) as v",verdi:!0,args:["mote"]},legg_inn_innspill:{sql:"select legg_inn_innspill($1::uuid, $2) as v",verdi:!0,args:["mote","tekst"]},trekk_innspill:{sql:"select trekk_innspill($1::uuid) as v",verdi:!0,args:["innspill"]},selskap_invitasjoner:{sql:"select selskap_invitasjoner($1::uuid) as v",verdi:!0,args:["selskap"]},inviter:{sql:"select inviter($1::uuid, $2::uuid, $3, $4, $5) as v",verdi:!0,args:["selskap","person","navn","epost","mobil"]},trekk_invitasjon:{sql:"select trekk_invitasjon($1::uuid) as v",verdi:!0,args:["invitasjon"]},godta_invitasjon:{sql:"select godta_invitasjon($1) as v",verdi:!0,args:["kode"]},trekk_fullmakt:{sql:"select trekk_fullmakt($1::uuid) as v",verdi:!0,args:["fullmakt"]},selskap_dokumenter:{sql:"select selskap_dokumenter($1::uuid) as v",verdi:!0,args:["selskap"]},dokument_detalj:{sql:"select dokument_detalj($1::uuid) as v",verdi:!0,args:["dokument"]},lag_dokument:{sql:"select lag_dokument($1::uuid, $2, $3, $4, $5::dokument_organ, $6::date) as v",verdi:!0,args:["selskap","type","tittel","innhold","organ","motedato"]},selskap_arkiv:{sql:"select selskap_arkiv($1::uuid) as v",verdi:!0,args:["selskap"]},arkiv_dokument:{sql:"select arkiv_dokument($1::uuid) as v",verdi:!0,args:["dokument"]},selskap_abonnement:{sql:"select selskap_abonnement($1::uuid) as v",verdi:!0,args:["selskap"]},bestill_abonnement:{sql:"select bestill_abonnement($1::uuid, $2, $3) as v",verdi:!0,args:["selskap","modul","periode"]},avslutt_abonnement:{sql:"select avslutt_abonnement($1::uuid, $2)::text as v",verdi:!0,args:["selskap","modul"]},bekreft_levert_eksternt:{sql:"select bekreft_levert_eksternt($1::uuid, $2::date, $3, $4::uuid)",args:["forslag","dato","referanse","dokument"]},last_opp_dokument:{sql:"select last_opp_dokument($1::uuid, $2::dokument_organ, $3, $4::date, $5, $6, $7) as v",verdi:!0,args:["selskap","organ","tittel","motedato","filnavn","mime","base64"]},dokument_fil_hent:{sql:"select dokument_fil_hent($1::uuid) as v",verdi:!0,args:["dokument"]},slett_opplastet_dokument:{sql:"select slett_opplastet_dokument($1::uuid)",args:["dokument"]},send_til_signering:{sql:"select send_til_signering($1::uuid, $2::uuid[]) as v",verdi:!0,args:["dokument","personer"]},send_til_signering_med_andre:{sql:"select send_til_signering_med_andre($1::uuid, $2::uuid[], $3::jsonb) as v",verdi:!0,args:["dokument","personer","andre"]},mine_signeringer:{sql:"select mine_signeringer() as v",verdi:!0,args:[]},mitt_dokument:{sql:"select mitt_dokument($1::uuid) as v",verdi:!0,args:["dokument"]},signer_dokument:{sql:"select signer_dokument($1::uuid, $2) as v",verdi:!0,args:["dokument","sha256"]},trekk_signering:{sql:"select trekk_signering($1::uuid) as v",verdi:!0,args:["dokument"]},slett_utkast:{sql:"select slett_utkast($1::uuid) as v",verdi:!0,args:["dokument"]},byra_klienter:{sql:"select * from byra_klienter()"},byra_godkjenn:{sql:"select * from byra_godkjenn($1::uuid[])",args:["forslag"]}},Pr=`
  create schema auth;
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  create role authenticated nologin; create role anon nologin;
  alter default privileges in schema public grant execute on functions to authenticated, anon;
  alter default privileges in schema public grant all on tables to authenticated, anon;`,Kr=`
  grant usage on schema public, auth to authenticated, anon;
  grant execute on function auth.uid() to authenticated, anon;`;async function xt(e,t){await e.exec(Pr);for(let n of t)await e.exec(n);await e.exec(Kr)}function St(e){let t=Promise.resolve(),n=l=>{let a=t.then(l,l);return t=a.catch(()=>{}),a},r=l=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(l);return{testpersoner:()=>n(async()=>(await e.query("select p.auth_user_id as uid, p.navn, t.beskrivelse from testperson t join person p on p.id = t.person_id order by t.rekkefolge")).rows),testHentRegisterPaNytt:()=>n(()=>e.exec("update selskap set brreg_hentet = now()")),tolkDokument:async()=>{throw Object.assign(new Error("AI-tolkeren kj\xF8rer ikke i testversjonen. Dokumentet er ikke sendt noe sted."),{kode:"testversjon"})},testFinnBruker:(l,a)=>n(async()=>{if(!l||!/^\d{4}-\d{2}-\d{2}$/.test(a??""))return null;let{rows:i}=await e.query("select auth_user_id as uid from person where lower(navn) = lower($1) and fodselsdato = $2::date and auth_user_id is not null",[l,a]);return i.length===1?i[0].uid:null}),som(l){if(!r(l))throw new Error("Ugyldig bruker");return{rpc:(a,i={})=>n(async()=>{let u=Ne[a];if(!u)throw new Error(`Ukjent kall: ${a}`);let o=(u.args??[]).map(p=>i[p]);await e.exec(`set role authenticated; select set_config('request.jwt.claim.sub', '${l}', false);`);try{let{rows:p}=await e.query(u.sql,o);return u.verdi?p[0]?.v??null:p}finally{await e.exec("reset role; select set_config('request.jwt.claim.sub', '', false);")}})}}}}var _e=(e,t,n)=>new Date(Date.UTC(e,t-1,n)),ve=e=>e.toISOString().slice(0,10),oe=(e,t)=>new Date(e.getTime()+t*864e5);function Gr(e){let t=e%19,n=Math.floor(e/100),r=e%100,l=Math.floor(n/4),a=n%4,i=Math.floor((n+8)/25),u=Math.floor((n-i+1)/3),o=(19*t+n-l-u+15)%30,p=Math.floor(r/4),d=r%4,k=(32+2*a+2*p-o-d)%7,_=Math.floor((t+11*o+22*k)/451),f=Math.floor((o+k-7*_+114)/31),g=(o+k-7*_+114)%31+1;return _e(e,f,g)}function Hr(e){let t=Gr(e);return new Set([_e(e,1,1),oe(t,-3),oe(t,-2),t,oe(t,1),_e(e,5,1),_e(e,5,17),oe(t,39),oe(t,49),oe(t,50),_e(e,12,25),_e(e,12,26)].map(ve))}function Dt(e){let t=e.getUTCDay();return t!==0&&t!==6&&!Hr(e.getUTCFullYear()).has(ve(e))}var Lt=(e,t)=>{let n=e;for(;!Dt(n);)n=oe(n,t);return n},Vr=[{type:"aksjonaerregisteroppgave",m:1,d:31,tittel:"Aksjon\xE6rregisteroppgaven",mottaker:"Skatteetaten",verifiser:"Om fristen flyttes til neste virkedag n\xE5r 31. januar er helg, m\xE5 bekreftes hos Skatteetaten for \xE5ret."},{type:"generalforsamling",m:6,d:30,tittel:"Ordin\xE6r generalforsamling",mottaker:"Aksjeloven",verifiser:"Aksjelovens frist er seks m\xE5neder etter regnskaps\xE5rets slutt. Gjelder kalender\xE5r som regnskaps\xE5r; avvikende regnskaps\xE5r er ikke st\xF8ttet."},{type:"arsregnskap",m:7,d:31,tittel:"\xC5rsregnskap",mottaker:"Regnskapsregisteret",verifiser:"Forsinkelsesgebyr l\xF8per etter 31. juli. Om fristen flyttes ved helg, m\xE5 bekreftes hos Regnskapsregisteret."}];function Cr(e,{stiftelsesaar:t=null}={}){return Vr.filter(()=>t===null||t<e).map(n=>{let r=_e(e,n.m,n.d),l=!Dt(r);return{type:n.type,tittel:n.tittel,mottaker:n.mottaker,periode:String(e-1),dato:ve(r),mal_dato:ve(Lt(r,-1)),utsatt_til:l?ve(Lt(r,1)):null,verifiser:l||n.type==="generalforsamling"?n.verifiser:null}})}var De={forslag:30,paminnelse:16,stedfortreder:9,styret:5,siste:3},zr={aksjonaerregisteroppgave:30,generalforsamling:60,arsregnskap:30};function At(e){let t=new Date(e.mal_dato),n=r=>ve(oe(t,-r));return[{trinn:"forslag",dato:n(zr[e.type]??De.forslag),tekst:"Portalen legger frem forslaget. Ansvarlig f\xE5r det til bekreftelse."},{trinn:"paminnelse",dato:n(De.paminnelse),tekst:"P\xE5minnelse p\xE5 e-post og SMS hvis forslaget ikke er bekreftet."},{trinn:"stedfortreder",dato:n(De.stedfortreder),tekst:"Stedfortreder f\xE5r forslaget og kan bekrefte."},{trinn:"styret",dato:n(De.styret),tekst:"Hele styret varsles hver dag til forslaget er bekreftet."},{trinn:"siste",dato:n(De.siste),tekst:e.forhandsbekreftelse?"Oppgaven sendes automatisk hvis ingen har bekreftet og aksjeeierboken er uendret. Styret f\xE5r kvittering.":"Varsel p\xE5 SMS til alle som kan bekrefte, hver dag til oppgaven er levert."}]}async function It(e,t,n){let{rows:r}=await e.query("select stiftelsesdato::text as s from selskap where id = $1",[t]),l=Cr(n,{stiftelsesaar:r[0]?.s?Number(r[0].s.slice(0,4)):null});return await e.query("select fristvakt_sett($1, $2::jsonb)",[t,JSON.stringify(l)]),l}var ye=e=>`00000000-0000-4000-8000-00000000000${e}`,le={fredrik:ye(1),ingrid:ye(2),jonas:ye(3),kari:ye(4),ola:ye(5)},he={navn:"Ingrid Havnes",fodselsdato:"1979-03-14"},Qe={navn:"Jonas Vik",fodselsdato:"1985-08-02"},Oe={navn:"Marte Solli",fodselsdato:"1990-11-23"},Ft={navn:"Fredrik Nord\xF8y",fodselsdato:"1994-06-10"},Xe={navn:"Havnes Holding AS",orgnr:"912345674"},be=(e,t,n,r,l,a={})=>({orgnr:e,navn:t,aksjekapital:n,antall_aksjer:r,vedtektsdato:l,stiftelsesdato:l,siste_arsregnskap:2025,konkurs:!1,under_avvikling:!1,...a});async function Et(e,{noraqEnhet:t,noraqRoller:n}){let r=B=>JSON.stringify(B),l=async(B,ne)=>(await e.query(B,ne)).rows[0],a=async(B,ne)=>(await l("select brreg_oppdater($1::jsonb, $2::jsonb) as id",[r(B),r(ne)])).id;await e.exec("create table testperson (person_id uuid primary key references person, beskrivelse text not null, rekkefolge int not null);");let i=await a(t,n),u=await a(be("912345671","Fjordlys Eiendom AS",3e4,30,"2019-05-03"),[{type:"styreleder",...he},{type:"styremedlem",...Qe},{type:"daglig_leder",...Oe},{type:"regnskapsforer",enhet_orgnr:"912345690",enhet_navn:"Kystregnskap AS"}]),o=await a(be("912345672","Nordvik Sj\xF8mat AS",1e5,100,"2016-09-12"),[{type:"styreleder",...he},{type:"styremedlem",...Oe},{type:"revisor",enhet_orgnr:"912345691",enhet_navn:"Helgeland Revisjon AS"}]),p=await a(be("912345674","Havnes Holding AS",3e4,100,"2018-02-01"),[{type:"styreleder",...he},{type:"daglig_leder",...he}]),d=async(B,ne)=>(await l("select knytt_innlogget($1, $2, $3) as id",[B,ne.navn,ne.fodselsdato])).id,k={fredrik:await d(le.fredrik,Ft),ingrid:await d(le.ingrid,he),jonas:await d(le.jonas,Qe),kari:await d(le.kari,{navn:"Kari Moen",fodselsdato:"1988-04-19"}),ola:await d(le.ola,{navn:"Ola Berg",fodselsdato:"1992-01-30"})},_={fredrik:"Styreleder i Noraq AS (registerdata)",ingrid:"Styreleder i tre selskaper",jonas:"Styremedlem i Fjordlys Eiendom AS",kari:"Regnskapsf\xF8rer i Kystregnskap AS, fem klienter",ola:"Ingen roller"},f=0;for(let B of Object.keys(k))await e.query("insert into testperson values ($1, $2, $3)",[k[B],_[B],f++]);let g={navn:"Anders Lie",fodselsdato:"1970-05-05"},c={navn:"Siri Dahl",fodselsdato:"1982-09-09"},v=await a(be("912345675","Kaikanten Drift AS",3e4,100,"2020-03-02"),[{type:"styreleder",...g}]),m=await a(be("912345681","Bryggekanten Kaf\xE9 AS",3e4,300,"2021-06-15"),[{type:"styreleder",...c}]),b=await a(be("912345683","Lie Entrepren\xF8r AS",2e5,200,"2012-01-10"),[{type:"styreleder",...g}]),J=async B=>(await l("select id from person where navn = $1 and fodselsdato = $2",[B.navn,B.fodselsdato])).id,A=(await l("insert into byra (orgnr, navn) values ('912345690', 'Kystregnskap AS') returning id")).id;await e.query("insert into byra_medarbeider values ($1, $2)",[A,k.kari]);let w=(B,ne,Ze)=>e.query("insert into fullmakt (selskap_id, byra_id, omfang, signert_av, bare_forberede) values ($1, $2, '{aksjonaerregisteroppgave}', $3, $4)",[B,A,ne,Ze]);await w(u,k.ingrid,!1),await w(o,k.ingrid,!0),await w(v,await J(g),!1),await w(b,await J(g),!0),await w(m,await J(c),!0);let O=(B,ne,Ze)=>e.query("select aksje_stiftelse($1, $2, $3::jsonb, $4::jsonb)",[B,ne,r(Ze),r({overkurs_per_aksje:0})]);await O(i,t.stiftelsesdato,[{...Ft,antall:t.antall_aksjer}]),await O(u,"2019-05-03",[{...Xe,antall:15},{...Qe,antall:9},{...Oe,antall:6}]),await O(p,"2018-02-01",[{...he,antall:100}]),await O(o,"2016-09-12",[{...Xe,antall:70},{...Oe,antall:30}]),await e.query("select aksje_kapitalforhoyelse($1, $2, $3::jsonb, $4::jsonb)",[o,"2026-12-10",r([{...Xe,antall:20}]),r({tegningskurs:2500})]),await O(v,"2020-03-02",[{...g,antall:100}]),await O(m,"2021-06-15",[{...c,antall:200},{...g,antall:100}]),await O(b,"2012-01-10",[{...g,antall:200}]),await e.query(`select aksje_utbytte($1, '2026-06-20', '{"belop_per_aksje": 50}')`,[m]);let ge=[u,v,m,b];await e.query("insert into privat.aksjonaer_fnr (aksjonaer_id, kryptert) select a.id, '\\x00' from aksjonaer a where a.person_id is not null and a.selskap_id = any($1) on conflict do nothing",[ge]),await e.query("update aksjonaer set adresse = 'Havnegata 1', postnr = '8800', poststed = 'Sandnessj\xF8en' where selskap_id = any($1)",[ge]);for(let B of[i,u,p,o,v,m,b])await e.query("select lag_aksjonaeroppgave($1, 2026)",[B]);for(let B of[i,u,p,o,v,m,b])await It(e,B,2027);return await e.query("update forslag set status = 'levert' where selskap_id = $1",[b]),await e.query("update privat.innstilling set verdi = 'ja' where navn = 'abonnement_testmodus'"),await e.query("insert into altinn_systembruker (selskap_id, status, avgjort) values ($1, 'godkjent', now())",[b]),{noraq:i,fjordlys:u,nordvik:o,holding:p,kaikanten:v,bryggekanten:m,lie:b,byra:A}}var et={navn:"Eva Strand",fodselsdato:"1975-10-08"};async function qt(e,{fjordlys:t}){let n=async(d,k)=>(await e.query(d,k)).rows[0],r=d=>JSON.stringify(d);le.eva=ye(6),await e.query("select aksje_overdragelse($1, 13, 15, $2::jsonb, $3, $4::jsonb)",[t,r(et),"2023-04-01",r({vederlag:45e3})]);let l=(await n("select knytt_innlogget($1, $2, $3) as id",[le.eva,et.navn,et.fodselsdato])).id;if((await n("select to_regclass('public.styremote') as t")).t){let d=(await n("select id from person where auth_user_id = $1",[le.ingrid])).id,k=(await n("select id from person where auth_user_id = $1",[le.jonas])).id,_=(await n(`insert into styremote (selskap_id, dato, klokkeslett, tid, sted, opprettet_av)
      values ($1, current_date + 21, '10:00', motestart(current_date + 21, '10:00'), 'Selskapets kontor, Bod\xF8', $2) returning id`,[t,d])).id;await e.query("insert into moteinnspill (mote_id, person_id, tekst) values ($1, $2, 'Tilbud p\xE5 nytt tak p\xE5 Storgata 12')",[_,k])}await e.query("insert into privat.aksjonaer_fnr (aksjonaer_id, kryptert) select a.id, '\\x00' from aksjonaer a where a.person_id is not null and a.person_id = $1 on conflict do nothing",[l]),await e.query("update aksjonaer set adresse = 'Strandveien 4', postnr = '8800', poststed = 'Sandnessj\xF8en' where selskap_id = $1 and person_id = $2",[t,l]),await e.query("select lag_aksjonaeroppgave($1, 2026)",[t]),(await n("select to_regclass('testperson') as t")).t&&await e.query("insert into testperson values ($1, $2, 5)",[l,"Aksjon\xE6r i Fjordlys Eiendom AS, ingen rolle"]);let a=async d=>(await n("select id from person where navn = $1",[d])).id,i={ingrid:await a("Ingrid Havnes"),jonas:await a("Jonas Vik"),marte:await a("Marte Solli"),eva:l},u=(d,k,_)=>`${d.toUpperCase()}
Fjordlys Eiendom AS, org.nr. 912 345 671
${k}

${_.map((f,g)=>`${g+1}. ${f}`).join(`
`)}

Oppdiktet eksempel til testversjonen.`,o=async({organ:d,type:k="protokoll",tittel:_,dato:f,punkter:g,signert:c=[],venter:v=[],status:m="signert"})=>{let b=u(_,f,g),J=`${f}T15:00:00+01`,A=(await n(`insert into dokument (selskap_id, type, tittel, status, innhold, opprettet_av, opprettet, organ, motedato, innhold_sha256, sendt_tid, signert_tid)
      values ($1, $2, $3, $4::dokument_status, $5::text, $6, $7::timestamptz, $8::dokument_organ, $9::date,
        case when $4::text = 'utkast' then null else fingeravtrykk($5::text) end, case when $4::text = 'utkast' then null else $7::timestamptz end,
        case when $4::text = 'signert' then $7::timestamptz end) returning id`,[t,k,_,m,b,i.ingrid,J,d,f])).id;for(let w of[...c,...v])await e.query("insert into signatar values ($1, $2)",[A,i[w]]);for(let w of c)await e.query("insert into signatur (dokument_id, person_id, signert_tid, metode) values ($1, $2, $3, 'test')",[A,i[w],J]);return A},p={};return p.vedtekter=await o({organ:"selskap",type:"vedtekter",tittel:"Vedtekter",dato:"2019-05-03",punkter:["Selskapets navn er Fjordlys Eiendom AS.","Aksjekapitalen er 30 000 kroner fordelt p\xE5 30 aksjer.","Styret har ett til tre medlemmer."]}),p.gf2025=await o({organ:"generalforsamling",tittel:"Protokoll fra ordin\xE6r generalforsamling 2025",dato:"2025-06-03",punkter:["\xC5rsregnskapet for 2024 ble godkjent.","Det ble ikke vedtatt utbytte."],signert:["ingrid","jonas"]}),p.gf2026=await o({organ:"generalforsamling",tittel:"Protokoll fra ordin\xE6r generalforsamling 2026",dato:"2026-05-20",punkter:["\xC5rsregnskapet for 2025 ble godkjent.","Det ble ikke vedtatt utbytte.","Styrets godtgj\xF8relse ble fastsatt."],signert:["ingrid","jonas"]}),p.eogf=await o({organ:"ekstraordinaer_generalforsamling",tittel:"Protokoll fra ekstraordin\xE6r generalforsamling",dato:"2026-10-14",punkter:["Jonas Vik ble gjenvalgt som styremedlem."],signert:["ingrid","jonas"]}),p.styre2=await o({organ:"styre",tittel:"Protokoll fra styrem\xF8te 2/2026",dato:"2026-08-27",punkter:["Halv\xE5rsregnskapet ble gjennomg\xE5tt.","Tilbud p\xE5 nytt tak i Havnegata 1 ble behandlet."],signert:["ingrid","jonas"]}),p.styre3=await o({organ:"styre",tittel:"Protokoll fra styrem\xF8te 3/2026",dato:"2026-11-18",punkter:["Budsjett for 2027 ble vedtatt.","Leieforholdet i andre etasje ble dr\xF8ftet."],signert:["ingrid","jonas"]}),p.styre4=await o({organ:"styre",tittel:"Protokoll fra styrem\xF8te 4/2026",dato:"2026-12-16",punkter:["Refinansiering av l\xE5net ble dr\xF8ftet."],signert:["ingrid"],venter:["jonas"],status:"til_signering"}),p.gfUtkast=await o({organ:"generalforsamling",tittel:"Utkast: protokoll fra ordin\xE6r generalforsamling 2027",dato:"2027-05-19",punkter:["\xC5rsregnskapet for 2026 legges fram."],status:"utkast"}),p.avtale=await o({organ:"avtale",type:"aksjonaeravtale",tittel:"Aksjon\xE6ravtale",dato:"2023-04-01",punkter:["Partene har forkj\xF8psrett ved salg av aksjer.","Avtalen gjelder s\xE5 lenge partene eier aksjer i selskapet."],signert:["ingrid","jonas","marte","eva"]}),p.opsjon=await o({organ:"avtale",type:"avtale",tittel:"Opsjonsavtale mellom Havnes Holding AS og Eva Strand",dato:"2024-02-12",punkter:["Eva Strand har rett til \xE5 kj\xF8pe ytterligere to aksjer innen 2028."],signert:["ingrid","eva"]}),{eva:l,...p}}var Yr=["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],Bt=e=>{let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e??"");return t?new Date(Date.UTC(+t[1],+t[2]-1,+t[3])):null},Jr=e=>e.toISOString().slice(0,10),P=e=>{let t=Bt(e);return t?`${t.getUTCDate()}. ${Yr[t.getUTCMonth()]} ${t.getUTCFullYear()}`:null},Ae=e=>Number.isFinite(e)?`${e<0?"\u2212":""}${String(Math.abs(Math.round(e))).replace(/\B(?=(\d{3})+(?!\d))/g," ")} kr`:null,Tt=e=>/^\d{9}$/.test(e??"")?`${e.slice(0,3)} ${e.slice(3,6)} ${e.slice(6)}`:null;function Mt({selskap:e={},roller:t=[],eiere:n=[],ar:r,mote:l={},sak:a={},idag:i=null}={}){let u=()=>{let w=[];return{mangler:w,felt:(O,ge)=>O==null||O===""?(w.push(ge),`[mangler: ${ge}]`):O}},o=t.find(w=>w.type==="styreleder")?.navn??null,p=t.some(w=>w.type==="revisor"),d=t.find(w=>w.type==="revisor")?.navn??null,k=n.reduce((w,O)=>w+(Number(O.antall)||0),0),_=Bt(l.dato),f=[],g=_?Jr(new Date(_.getTime()-7*864e5)):null;_&&Number.isInteger(r)&&(l.dato>`${r+1}-06-30`&&f.push(`M\xF8tedatoen er etter 30. juni ${r+1}, som er fristen for ordin\xE6r generalforsamling for regnskaps\xE5ret ${r}.`),l.dato<=`${r}-12-31`&&f.push(`M\xF8tedatoen er f\xF8r regnskaps\xE5ret ${r} er avsluttet.`)),g&&i&&i>g&&f.push(`Innkallingen skulle v\xE6rt sendt senest ${P(g)} for \xE5 rekke en ukes varsel.`),e.antall_aksjer!=null&&k!==Number(e.antall_aksjer)&&f.push(`Aksjeeierboken viser ${k} aksjer, mens selskapet har ${e.antall_aksjer} registrert. Rett dette f\xF8r protokollen brukes.`),Number.isFinite(a.utbytte)&&Number.isFinite(a.arsresultat)&&a.utbytte>0&&a.arsresultat<=0&&f.push("Det foresl\xE5s utbytte selv om \xE5rsresultatet ikke er positivt. Styret m\xE5 vurdere om selskapet har fri egenkapital og forsvarlig likviditet.");let c=["\xC5pning av m\xF8tet og opptak av fortegnelse over aksjeeiere som m\xF8ter","Valg av m\xF8teleder og en person til \xE5 undertegne protokollen sammen med m\xF8teleder","Godkjenning av innkalling og dagsorden",`Godkjenning av \xE5rsregnskapet for ${Number.isInteger(r)?r:"[mangler: regnskaps\xE5r]"}, herunder disponering av \xE5rsresultatet`,...p?["Godkjenning av revisors godtgj\xF8relse"]:[]],v=u(),m=["INNKALLING TIL ORDIN\xC6R GENERALFORSAMLING",`${v.felt(e.navn,"selskapets navn")}, org.nr. ${v.felt(Tt(e.orgnr),"organisasjonsnummer")}`,"",`Styret innkaller til ordin\xE6r generalforsamling ${v.felt(P(l.dato),"m\xF8tedato")} kl. ${v.felt(l.klokkeslett,"klokkeslett")}.`,`Sted: ${v.felt(l.sted,"m\xF8tested")}`,"","Til behandling foreligger:",...c.map((w,O)=>`${O+1}. ${w}`),"",`Styrets forslag til vedtak i sak 4: \xC5rsregnskapet for ${v.felt(Number.isInteger(r)?r:null,"regnskaps\xE5r")} godkjennes. \xC5rsresultatet p\xE5 ${v.felt(Ae(a.arsresultat),"\xE5rsresultat")} disponeres slik: ${Number.isFinite(a.utbytte)&&a.utbytte>0?`utbytte ${Ae(a.utbytte)}, resten overf\xF8res annen egenkapital`:Number.isFinite(a.utbytte)?"overf\xF8res annen egenkapital. Det deles ikke ut utbytte":v.felt(null,"forslag til utbytte")}.`,"","\xC5rsregnskapet f\xF8lger vedlagt.","Aksjeeiere som ikke kan m\xF8te, kan la seg representere ved fullmektig med skriftlig og datert fullmakt.","",`${v.felt(l.innkalt_dato?P(l.innkalt_dato):null,"dato for innkallingen")}`,`For styret i ${v.felt(e.navn,"selskapets navn")}`,`${v.felt(o,"styreleder")}, styreleder`];v.mangler.length===0&&g&&l.innkalt_dato>g&&f.push(`Innkallingen er datert ${P(l.innkalt_dato)}, som er mindre enn en uke f\xF8r m\xF8tet.`);let b=u(),J=n.length?n.map(w=>`   ${w.navn}: ${w.antall} aksjer`):[`   ${b.felt(null,"aksjeeiere i aksjeeierboken")}`],A=["PROTOKOLL FRA ORDIN\xC6R GENERALFORSAMLING",`${b.felt(e.navn,"selskapets navn")}, org.nr. ${b.felt(Tt(e.orgnr),"organisasjonsnummer")}`,"",`Ordin\xE6r generalforsamling ble holdt ${b.felt(P(l.dato),"m\xF8tedato")} kl. ${b.felt(l.klokkeslett,"klokkeslett")}. Sted: ${b.felt(l.sted,"m\xF8tested")}.`,"","1. \xC5pning og fortegnelse over aksjeeiere",`M\xF8tet ble \xE5pnet av ${b.felt(l.apnet_av??o,"hvem som \xE5pnet m\xF8tet")}. F\xF8lgende aksjeeiere var til stede eller representert:`,...J,n.length?`Til sammen var ${k} av ${b.felt(e.antall_aksjer,"antall aksjer i selskapet")} aksjer representert. Fortegnelsen forutsetter at alle aksjeeierne m\xF8tte. Rett den hvis noen var frav\xE6rende.`:"","","2. Valg av m\xF8teleder og medundertegner",`${b.felt(l.moteleder,"m\xF8teleder")} ble valgt til m\xF8teleder. ${b.felt(l.medundertegner,"person til \xE5 undertegne protokollen sammen med m\xF8teleder")} ble valgt til \xE5 undertegne protokollen sammen med m\xF8teleder.`,"","3. Godkjenning av innkalling og dagsorden","Innkalling og dagsorden ble godkjent.","",`4. Godkjenning av \xE5rsregnskapet for ${b.felt(Number.isInteger(r)?r:null,"regnskaps\xE5r")}`,`\xC5rsregnskapet for ${Number.isInteger(r)?r:"[mangler: regnskaps\xE5r]"} ble godkjent. \xC5rsresultatet p\xE5 ${b.felt(Ae(a.arsresultat),"\xE5rsresultat")} disponeres slik: ${Number.isFinite(a.utbytte)&&a.utbytte>0?`utbytte ${Ae(a.utbytte)}${k?` (${Ae(a.utbytte/k)} per aksje)`:""}, resten overf\xF8res annen egenkapital.`:Number.isFinite(a.utbytte)?"overf\xF8res annen egenkapital. Det deles ikke ut utbytte.":b.felt(null,"vedtak om utbytte")}`,...p?["","5. Godkjenning av revisors godtgj\xF8relse",`Godtgj\xF8relsen til ${d??"revisor"} ble godkjent etter regning.`]:[],"",a.enstemmig?"Alle vedtak var enstemmige.":b.felt(null,"stemmetall for vedtakene"),"","Det var ikke flere saker til behandling. M\xF8tet ble hevet.","",`M\xF8teleder: ${b.felt(l.moteleder,"m\xF8teleder")}   Signatur: ____________________`,`Medundertegner: ${b.felt(l.medundertegner,"person til \xE5 undertegne protokollen sammen med m\xF8teleder")}   Signatur: ____________________`].filter((w,O,ge)=>!(w===""&&ge[O-1]===""));return{saker:c,varsler:f,siste_innkalling:g,innkalling:{tekst:m.join(`
`),mangler:[...new Set(v.mangler)]},protokoll:{tekst:A.join(`
`),mangler:[...new Set(b.mangler)]}}}var Nt=e=>{let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e??"");return t?new Date(Date.UTC(+t[1],+t[2]-1,+t[3])):null},Wr=e=>e.toISOString().slice(0,10),Ue=e=>/^\d{9}$/.test(e??"")?`${e.slice(0,3)} ${e.slice(3,6)} ${e.slice(6)}`:null,Pe=()=>{let e=[];return{mangler:e,felt:(t,n)=>t==null||t===""?(e.push(n),`[mangler: ${n}]`):t}},Re=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} og ${e.at(-1)}`,je=e=>[...new Set(e)],Zr=7,Ot="Tekstene er utkast fra portalen. Lovkravene er lagt inn fra hukommelsen og er ikke kontrollert mot lovteksten eller av jurist. Ingenting er sendt eller signert.";function Rt(e){return String(e??"").split(`
`).map(t=>t.trim()).filter(Boolean).map(t=>{let n=t.indexOf(":");return n<0?{tittel:t,vedtak:""}:{tittel:t.slice(0,n).trim(),vedtak:t.slice(n+1).trim()}}).filter(t=>t.tittel)}var Ut=e=>je(String(e??"").split(/[,\n]/).map(t=>t.trim()).filter(Boolean));function Pt({selskap:e={},roller:t=[],mote:n={},saker:r=[],idag:l=null}={}){let a=t.find(A=>A.type==="styreleder")?.navn??null,i=je(t.filter(A=>A.type==="styreleder"||A.type==="styremedlem").map(A=>A.navn).filter(Boolean)),u=n.til_stede??[],o=u.filter(A=>i.includes(A)),p=Nt(n.dato)?.getUTCFullYear()??null,d=n.nummer?`${n.nummer}${p?`/${p}`:""}`:null,k=[];i.length&&u.length&&o.length*2<=i.length&&k.push(`Bare ${o.length} av ${i.length} styremedlemmer st\xE5r som til stede. Styret kan normalt bare treffe vedtak n\xE5r mer enn halvparten er til stede.`);let _=u.filter(A=>!t.some(w=>w.navn===A));_.length&&k.push(`${Re(_)} st\xE5r som til stede, men har ingen rolle i selskapet i Br\xF8nn\xF8ysund. Sjekk skrivem\xE5ten.`),n.dato&&n.innkalt_dato&&n.innkalt_dato>n.dato&&k.push("Innkallingen er datert etter m\xF8tet."),n.dato&&l&&n.dato<l&&!n.innkalt_dato&&k.push("M\xF8tet er holdt, men det er ikke oppgitt n\xE5r innkallingen ble sendt.");let f=Pe(),g=r.length?r.map((A,w)=>`${w+1}. ${A.tittel}`):[`1. ${f.felt(null,"saker til behandling")}`],c=[`INNKALLING TIL STYREM\xD8TE${d?` ${d}`:""}`,`${f.felt(e.navn,"selskapets navn")}, org.nr. ${f.felt(Ue(e.orgnr),"organisasjonsnummer")}`,"",`Til: ${f.felt(i.length?Re(i):null,"styremedlemmer")}`,"",`Det innkalles til styrem\xF8te ${f.felt(P(n.dato),"m\xF8tedato")} kl. ${f.felt(n.klokkeslett,"klokkeslett")}.`,`Sted: ${f.felt(n.sted,"m\xF8tested")}`,"","Saker til behandling:",...g,"","Gi beskjed til styreleder hvis du ikke kan m\xF8te.","",`${f.felt(n.innkalt_dato?P(n.innkalt_dato):null,"dato for innkallingen")}`,`${f.felt(a,"styreleder")}, styreleder`],v=Pe(),m=r.length?r.flatMap((A,w)=>["",`Sak ${w+1}. ${A.tittel}`,`Vedtak: ${v.felt(A.vedtak,`vedtak i sak ${w+1}`)}`]):["",`Sak 1. ${v.felt(null,"saker til behandling")}`],b=i.filter(A=>!u.includes(A)),J=[`PROTOKOLL FRA STYREM\xD8TE${d?` ${d}`:""}`,`${v.felt(e.navn,"selskapets navn")}, org.nr. ${v.felt(Ue(e.orgnr),"organisasjonsnummer")}`,"",`Styrem\xF8te ble holdt ${v.felt(P(n.dato),"m\xF8tedato")} kl. ${v.felt(n.klokkeslett,"klokkeslett")}. Sted: ${v.felt(n.sted,"m\xF8tested")}.`,`M\xF8teleder: ${v.felt(n.moteleder??a,"m\xF8teleder")}`,`Til stede: ${v.felt(u.length?Re(u):null,"hvem som var til stede")}`,...u.length&&b.length?[`Forfall: ${Re(b)}`]:[],`Innkallingen ble sendt ${v.felt(n.innkalt_dato?P(n.innkalt_dato):null,"dato for innkallingen")}. Det var ingen merknader til innkalling eller saksliste.`,...m,"",n.enstemmig?"Alle vedtak var enstemmige.":v.felt(null,"stemmetall for vedtakene"),"","Det var ikke flere saker til behandling. M\xF8tet ble hevet.","",...(o.length?o:[v.felt(null,"styremedlemmer som skal signere")]).map(A=>`${A}   Signatur: ____________________`)];return{organ:"styre",nummer:d,varsler:k,signerer:o,tittel:`Protokoll fra styrem\xF8te${d?` ${d}`:n.dato?` ${P(n.dato)}`:""}`,innkalling:{tekst:c.join(`
`),mangler:je(f.mangler)},protokoll:{tekst:J.join(`
`),mangler:je(v.mangler)}}}function Kt({selskap:e={},roller:t=[],eiere:n=[],mote:r={},saker:l=[],idag:a=null}={}){let i=t.find(m=>m.type==="styreleder")?.navn??null,u=n.reduce((m,b)=>m+(Number(b.antall)||0),0),o=Nt(r.dato),p=[],d=o?Wr(new Date(o.getTime()-Zr*864e5)):null;d&&a&&a>d&&!r.innkalt_dato&&p.push(`Innkallingen skulle v\xE6rt sendt senest ${P(d)} for \xE5 rekke en ukes varsel.`),d&&r.innkalt_dato&&r.innkalt_dato>d&&p.push(`Innkallingen er datert ${P(r.innkalt_dato)}, som er mindre enn en uke f\xF8r m\xF8tet. Kortere varsel krever normalt at alle aksjeeierne samtykker.`),e.antall_aksjer!=null&&u!==Number(e.antall_aksjer)&&p.push(`Aksjeeierboken viser ${u} aksjer, mens selskapet har ${e.antall_aksjer} registrert. Rett dette f\xF8r protokollen brukes.`),l.some(m=>/vedtekt|kapital|fusjon|fisjon|oppløs/i.test(m.tittel))&&p.push("Minst \xE9n sak ser ut til \xE5 kreve flertall som for vedtektsendring (to tredeler). Protokollen m\xE5 da vise stemmetallene, og vedtaket skal normalt meldes til Foretaksregisteret.");let k=Pe(),_=["\xC5pning av m\xF8tet og opptak av fortegnelse over aksjeeiere som m\xF8ter","Valg av m\xF8teleder og en person til \xE5 undertegne protokollen sammen med m\xF8teleder","Godkjenning av innkalling og dagsorden"],f=["INNKALLING TIL EKSTRAORDIN\xC6R GENERALFORSAMLING",`${k.felt(e.navn,"selskapets navn")}, org.nr. ${k.felt(Ue(e.orgnr),"organisasjonsnummer")}`,"",`Styret innkaller til ekstraordin\xE6r generalforsamling ${k.felt(P(r.dato),"m\xF8tedato")} kl. ${k.felt(r.klokkeslett,"klokkeslett")}.`,`Sted: ${k.felt(r.sted,"m\xF8tested")}`,...r.krevd_av?["",`Generalforsamlingen holdes etter krav fra ${r.krevd_av}.`]:[],"","Til behandling foreligger:",..._.map((m,b)=>`${b+1}. ${m}`),...l.length?l.map((m,b)=>`${b+4}. ${m.tittel}`):[`4. ${k.felt(null,"saker til behandling")}`],...l.flatMap((m,b)=>["",`Forslag til vedtak i sak ${b+4}: ${k.felt(m.vedtak,`forslag til vedtak i sak ${b+4}`)}`]),"","Aksjeeiere som ikke kan m\xF8te, kan la seg representere ved fullmektig med skriftlig og datert fullmakt.","",`${k.felt(r.innkalt_dato?P(r.innkalt_dato):null,"dato for innkallingen")}`,`For styret i ${k.felt(e.navn,"selskapets navn")}`,`${k.felt(i,"styreleder")}, styreleder`],g=Pe(),c=n.length?n.map(m=>`   ${m.navn}: ${m.antall} aksjer`):[`   ${g.felt(null,"aksjeeiere i aksjeeierboken")}`],v=["PROTOKOLL FRA EKSTRAORDIN\xC6R GENERALFORSAMLING",`${g.felt(e.navn,"selskapets navn")}, org.nr. ${g.felt(Ue(e.orgnr),"organisasjonsnummer")}`,"",`Ekstraordin\xE6r generalforsamling ble holdt ${g.felt(P(r.dato),"m\xF8tedato")} kl. ${g.felt(r.klokkeslett,"klokkeslett")}. Sted: ${g.felt(r.sted,"m\xF8tested")}.`,"","1. \xC5pning og fortegnelse over aksjeeiere",`M\xF8tet ble \xE5pnet av ${g.felt(r.apnet_av??i,"hvem som \xE5pnet m\xF8tet")}. F\xF8lgende aksjeeiere var til stede eller representert:`,...c,...n.length?[`Til sammen var ${u} av ${g.felt(e.antall_aksjer,"antall aksjer i selskapet")} aksjer representert. Fortegnelsen forutsetter at alle aksjeeierne m\xF8tte. Rett den hvis noen var frav\xE6rende.`]:[],"","2. Valg av m\xF8teleder og medundertegner",`${g.felt(r.moteleder??i,"m\xF8teleder")} ble valgt til m\xF8teleder. ${g.felt(r.medundertegner,"person til \xE5 undertegne protokollen sammen med m\xF8teleder")} ble valgt til \xE5 undertegne protokollen sammen med m\xF8teleder.`,"","3. Godkjenning av innkalling og dagsorden","Innkalling og dagsorden ble godkjent.",...l.length?l.flatMap((m,b)=>["",`${b+4}. ${m.tittel}`,`Vedtak: ${g.felt(m.vedtak,`vedtak i sak ${b+4}`)}`]):["",`4. ${g.felt(null,"saker til behandling")}`],"",r.enstemmig?"Alle vedtak var enstemmige.":g.felt(null,"stemmetall for vedtakene"),"","Det var ikke flere saker til behandling. M\xF8tet ble hevet.","",`M\xF8teleder: ${g.felt(r.moteleder??i,"m\xF8teleder")}   Signatur: ____________________`,`Medundertegner: ${g.felt(r.medundertegner,"person til \xE5 undertegne protokollen sammen med m\xF8teleder")}   Signatur: ____________________`];return{organ:"ekstraordinaer_generalforsamling",varsler:p,siste_innkalling:d,tittel:`Protokoll fra ekstraordin\xE6r generalforsamling${r.dato?` ${P(r.dato)}`:""}`,innkalling:{tekst:f.join(`
`),mangler:je(k.mangler)},protokoll:{tekst:v.join(`
`),mangler:je(g.mangler)}}}var Ie=(e,t,n)=>{let l=1+(2-new Date(Date.UTC(e,t-1,1)).getUTCDay()+7)%7+(n-1)*7;return`${e}-${String(t).padStart(2,"0")}-${String(l).padStart(2,"0")}`};function Qr({aar:e,antallEiere:t}){let n=(a,i,u)=>({slag:"styremote",dato:a,klokkeslett:"10.00",tema:i,kvartal:u}),r={slag:"generalforsamling",dato:Ie(e,6,2),klokkeslett:"10.00",tema:"Ordin\xE6r generalforsamling: \xE5rsregnskap og valg",kvartal:2},l=n(Ie(e,5,2),"\xC5rsregnskap og innkalling til generalforsamling",2);return t===1?[l,r]:[n(Ie(e,3,2),"Forel\xF8pig \xE5rsresultat og plan for \xE5ret",1),l,r,n(Ie(e,9,2),"Status etter f\xF8rste halv\xE5r",3),n(Ie(e,12,1),"Budsjett og m\xF8teplan for neste \xE5r",4)]}function Gt({aar:e,antallEiere:t,moter:n=[],idag:r}){let l=i=>Math.ceil(Number(String(i).slice(5,7))/3),a=n.filter(i=>String(i.dato).startsWith(String(e)));return Qr({aar:e,antallEiere:t}).filter(i=>i.dato>r&&!a.some(u=>u.slag===i.slag&&(i.slag==="generalforsamling"||l(u.dato)===i.kvartal)))}var s=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Xt=["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"];function y(e,t=!0){if(!e)return"";let n=e instanceof Date?e:new Date(e);return`${n.getUTCDate()}. ${Xt[n.getUTCMonth()]}${t?" "+n.getUTCFullYear():""}`}var de=e=>String(e).replace(/^(\d{3})(\d{3})(\d{3})$/,"$1 $2 $3"),C=e=>Number(e).toLocaleString("nb-NO").replace(/\u00a0|\u202f/g," "),K=(e,t,n)=>`${e} ${e===1?t:n}`,Xr=["Ingen","Ett","To","Tre","Fire","Fem","Seks","Sju","\xC5tte","Ni","Ti"],Fe={styreleder:"Styreleder",daglig_leder:"Daglig leder",styremedlem:"Styremedlem",varamedlem:"Varamedlem",revisor:"Revisor",regnskapsforer:"Regnskapsf\xF8rer"},en={aksjonaerregisteroppgave:"Aksjon\xE6rregisteroppgaven",registermelding:"Registermeldingen",protokoll:"Protokollen",arsregnskap:"\xC5rsregnskapet"};function Ce(e){return e.roller?.length?e.roller.map(t=>Fe[t]??t).join(" og ").replace(/ og (\w)/,(t,n)=>" og "+n.toLowerCase()):e.fullmakt?"Regnskapsf\xF8rer med fullmakt":e.niva?"Invitert, kan lese":e.aksjonaer?"Aksjon\xE6r":""}var F=(e,t="ok")=>`<span class="chip chip-${t}">${s(e)}</span>`,dt='<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><path d="M15.35 2.21L14.99 2.55L14.51 3.03L14.04 3.51L13.58 4L13.14 4.48L12.71 4.97L12.29 5.46L11.89 5.95L11.50 6.45L11.12 6.94L10.75 7.44L10.40 7.94L10.07 8.44L9.74 8.94L9.43 9.44L9.13 9.94L8.84 10.44L8.57 10.94L8.31 11.44L8.07 11.94L7.83 12.44L7.61 12.94L7.40 13.44L7.21 13.93L7.03 14.43L6.86 14.93L6.70 15.42L6.55 15.92L6.42 16.41L6.30 16.90L6.20 17.39L6.10 17.87L6.02 18.35L5.96 18.84L5.90 19.31L5.86 19.79L5.82 20.26L5.81 20.73L5.80 21.20L5.80 21.46L5.81 21.72L5.82 21.98L5.83 22.24L5.85 22.49L5.87 22.75L5.89 23L5.92 23.25L5.95 23.50L5.98 23.75L6.02 23.99L6.06 24.24L6.10 24.48L6.15 24.72L6.20 24.96L6.25 25.20L6.31 25.44L6.37 25.67L6.43 25.91L6.50 26.14L6.57 26.37L6.64 26.60L6.72 26.82L6.79 27.05L6.87 27.27L6.96 27.49L7.04 27.71L7.13 27.93L7.22 28.14L7.32 28.36L7.42 28.57L7.52 28.78L7.62 28.99L7.72 29.20L7.83 29.40L7.94 29.61L8.05 29.81L8.16 30.01L8.28 30.20L8.40 30.40L15.35 30.40L15.35 28L9.81 28L9.77 27.92L9.68 27.74L9.59 27.56L9.51 27.38L9.43 27.19L9.35 27.01L9.27 26.82L9.20 26.63L9.13 26.44L9.06 26.25L8.99 26.05L8.92 25.86L8.86 25.66L8.80 25.46L8.75 25.26L8.69 25.06L8.64 24.86L8.59 24.66L8.55 24.45L8.50 24.25L8.46 24.04L8.42 23.83L8.39 23.62L8.36 23.41L8.33 23.19L8.30 22.98L8.28 22.76L8.26 22.54L8.24 22.32L8.23 22.10L8.21 21.88L8.21 21.65L8.20 21.43L8.20 21.21L8.21 20.80L8.22 20.39L8.25 19.98L8.29 19.56L8.34 19.14L8.40 18.72L8.47 18.30L8.55 17.87L8.64 17.44L8.75 17L8.87 16.56L8.99 16.12L9.14 15.68L9.29 15.23L9.45 14.79L9.63 14.34L9.82 13.88L10.02 13.43L10.23 12.98L10.45 12.52L10.69 12.06L10.94 11.60L11.20 11.15L11.48 10.69L11.76 10.22L12.06 9.76L12.38 9.30L12.70 8.84L13.04 8.38L13.39 7.92L13.75 7.46L14.13 7L14.52 6.54L14.92 6.09L15.34 5.63L15.35 5.62Z" fill="#FFFFFF"></path><path d="M16.65 2.21L17.01 2.55L17.49 3.03L17.96 3.51L18.42 4L18.86 4.48L19.29 4.97L19.71 5.46L20.11 5.95L20.50 6.45L20.88 6.94L21.25 7.44L21.60 7.94L21.93 8.44L22.26 8.94L22.57 9.44L22.87 9.94L23.16 10.44L23.43 10.94L23.69 11.44L23.93 11.94L24.17 12.44L24.39 12.94L24.60 13.44L24.79 13.93L24.97 14.43L25.14 14.93L25.30 15.42L25.45 15.92L25.58 16.41L25.70 16.90L25.80 17.39L25.90 17.87L25.98 18.35L26.04 18.84L26.10 19.31L26.14 19.79L26.18 20.26L26.19 20.73L26.20 21.20L26.20 21.46L26.19 21.72L26.18 21.98L26.17 22.24L26.15 22.49L26.13 22.75L26.11 23L26.08 23.25L26.05 23.50L26.02 23.75L25.98 23.99L25.94 24.24L25.90 24.48L25.85 24.72L25.80 24.96L25.75 25.20L25.69 25.44L25.63 25.67L25.57 25.91L25.50 26.14L25.43 26.37L25.36 26.60L25.28 26.82L25.21 27.05L25.13 27.27L25.04 27.49L24.96 27.71L24.87 27.93L24.78 28.14L24.68 28.36L24.58 28.57L24.48 28.78L24.38 28.99L24.28 29.20L24.17 29.40L24.06 29.61L23.95 29.81L23.84 30.01L23.72 30.20L23.60 30.40L16.65 30.40Z" fill="#3CC48D"></path></svg>',ze=!1,tn=e=>{ze=!!e},E=()=>ze?'<div class="testbanner" role="note"><strong>Forh\xE5ndsversjon.</strong><span class="tb-kort"> Ingenting sendes inn.</span><span class="tb-mer"> Innlogging med BankIDs testmilj\xF8. Ingenting sendes til Br\xF8nn\xF8ysund eller Skatteetaten.</span></div>':'<div class="testbanner" role="note"><strong>Testversjon.</strong><span class="tb-kort"> Oppdiktede data. Ingenting sendes inn.</span><span class="tb-mer"> Oppdiktede selskaper og personer, unntatt registerdata for Noraq AS. Ingenting sendes til Br\xF8nn\xF8ysund eller Skatteetaten.</span></div>';function pt(e,{bankid:t=!1,feil:n=null,ukjent:r=null,invitasjon:l=!1}={}){return`${E()}<div class="login">
<div class="login-venstre"><a class="merke" href="#/">${dt}<span>styrbord</span></a>
<p class="login-slagord">Du logger inn som deg. Selskapene dine f\xF8lger med.</p></div>
<main class="login-hoyre"><div class="login-boks">
<h1>Logg inn</h1>
${l?'<div class="varsel-info" role="status"><p><strong>Du er invitert til et selskap i Styrbord.</strong></p><p>Logg inn for \xE5 bekrefte at det er deg. Invitasjonen tas i bruk n\xE5r du er inne.</p></div>':""}
${ze?'<p class="dempet">Du logger inn med BankID. Selskapene der du har en rolle i Br\xF8nn\xF8ysundregistrene, f\xF8lger med.</p>':'<p class="dempet">I den ferdige portalen logger du inn med BankID. I testversjonen velger du en testperson, og ser n\xF8yaktig det den personen har rett til \xE5 se.</p>'}
${n?`<p class="varsel-feil" role="alert">BankID-innloggingen ble ikke fullf\xF8rt: ${s(n)}</p>`:""}
${r?`<div class="varsel-info" role="status"><p><strong>Du er logget inn med test-BankID som ${s(r.navn??"ukjent navn")}.</strong></p><p>Ingen av testselskapene har en person med dette navnet og denne f\xF8dselsdatoen, s\xE5 det er ingenting \xE5 vise. Velg en testperson under for \xE5 se portalen.</p></div>`:""}
${t?`<p><button type="button" class="knapp primar" data-bankid>Logg inn med BankID (test)</button></p><p class="dempet liten">Bruker BankIDs testmilj\xF8 med testbrukere. Ekte BankID virker ikke her.</p>${e.length?'<p class="dempet">Eller velg en testperson:</p>':""}`:""}
<ul class="personer">${e.map(a=>`<li><button type="button" class="person" data-logginn="${s(a.uid)}"><span class="person-navn">${s(a.navn)}</span><span class="person-om">${s(a.beskrivelse)}</span></button></li>`).join("")}</ul>
</div></main></div>`}function me(e){return`<header class="topp"><div class="topp-inn"><a class="merke" href="#/selskaper">${dt}<span>styrbord</span></a>
<div class="topp-bruker"><span class="topp-navn">${s(e.navn)}</span><button type="button" class="lenkeknapp lys" data-loggut>Logg ut</button></div></div></header>`}var at=[["Oversikt",""],["Frister","frister"],["M\xF8ter og protokoller","moter"],["Signering","signering"],["Arkiv","arkiv"],["Aksjeeierbok","aksjeeierbok"],["Dokumenter","dokumenter"],["Innsending","innsending"],["Revisor","revisor"],["Personer og tilgang","personer"],["Abonnement","abonnement"]],G=e=>({kan_invitere:e.kan_invitere,venter_min_signatur:e.venter_min_signatur,id:e.id,navn:e.navn,fullmakt:e.fullmakt,niva:e.niva,aksjonaer:e.aksjonaer,bare_aksjonaer:e.bare_aksjonaer,roller:e.roller.filter(t=>t.meg).map(t=>t.type)});function H(e,t,n="Oversikt"){return`<div class="topp"><div class="topp-inn bred"><div class="topp-venstre"><a class="merke" href="#/selskaper">${dt}<span>styrbord</span></a>
<a class="bytt" href="#/selskaper" aria-label="Bytt selskap"><span class="bytt-tekst"><span class="bytt-navn">${s(t.navn)}</span><span class="bytt-rolle">${s(Ce(t))}</span></span>
<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="#C4CFDC" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6l3-3 3 3M5 10l3 3 3-3"></path></svg></a></div>
<div class="topp-bruker"><span class="topp-navn">${s(e.navn)}</span><button type="button" class="lenkeknapp lys" data-loggut>Logg ut</button></div></div></div>
<div class="meny"><nav aria-label="Hovedmeny">${(t.bare_aksjonaer?at.filter(([,r])=>r==="arkiv"||r==="personer"):at).map(([r,l])=>`<a href="#/selskap/${s(t.id)}${l?"/"+l:""}"${r===n?' aria-current="page"':""}>${s(r)}${l==="signering"&&t.venter_min_signatur>0?` <span class="menytall" aria-label="${s(t.venter_min_signatur)} venter p\xE5 din signatur">${s(t.venter_min_signatur)}</span>`:""}</a>`).join("")}</nav></div>`}function es(e){let t=`${en[e.type]??e.type}${e.periode?" for "+e.periode:""}`;return e.status==="mangler_opplysninger"?{tittel:`${t} mangler ${K(e.antall_mangler,"opplysning","opplysninger")}`,knapp:"Se hva som mangler",klar:!1}:{tittel:`${t} er fylt ut`,knapp:e.kan_bekrefte?"Se over og bekreft":"Se forslaget",klar:!0}}function kt(e){return e.bare_aksjonaer?["Innsyn i arkivet","noytral"]:e.avvik>0?["Avvik mot Br\xF8nn\xF8ysund","feil"]:e.klare>0?["Klar til bekreftelse","venter"]:e.mangler>0?["Mangler opplysninger","venter"]:["I orden","ok"]}var Ht=e=>e.i_selskapet?`#/selskap/${s(e.selskap_id)}/signering/${s(e.dokument_id)}`:`#/signer/${s(e.dokument_id)}`;function ts(e=[]){let t=e.filter(r=>r.min_tur),n=e.filter(r=>!r.min_tur).slice(0,5);return!t.length&&!n.length?"":`<section><div class="seksjonstopp"><h2>${t.length?"Venter p\xE5 din signatur":"Dine signeringer"}</h2></div>
${t.length?`<div class="kort">${t.map(r=>`<div class="forslagrad"><div class="forslagrad-tekst"><div class="forslagrad-tittel">${s(r.tittel)}</div><div class="dempet">${s(r.selskap)}.${r.sendt_tid?` Sendt ${s(y(String(r.sendt_tid).slice(0,10)))}.`:""}</div></div>
<a class="knapp primar" href="${Ht(r)}">Les og signer</a></div>`).join("")}</div>`:""}
${n.length?`<details class="kort"><summary>Signert av deg (${n.length})</summary>${n.map(r=>`<p><a href="${Ht(r)}">${s(r.tittel)}</a> <span class="dempet">\xB7 ${s(r.selskap)} \xB7 ${r.status==="signert"?"ferdig signert":"venter p\xE5 andre"}</span></p>`).join("")}</details>`:""}</section>`}function nn({meg:e,selskaper:t,forslag:n,leggTil:r=null,signeringer:l=[]}){let a=n.filter(k=>k.status!=="mangler_opplysninger"&&k.kan_bekrefte),i=l.filter(k=>k.min_tur).length,u=i&&!a.length?`${K(i,"dokument venter","dokumenter venter")} p\xE5 din signatur`:t.length?a.length?`${Xr[a.length]??a.length} forslag er ${a.length===1?"klart":"klare"} til bekreftelse`:n.length?"Ingenting er klart til bekreftelse enn\xE5":"Alt er i orden":"Du har ingen selskaper enn\xE5",o=n.length?`<div class="kort">${n.map(k=>{let _=es(k);return`<div class="forslagrad"><div class="forslagrad-tekst"><div class="forslagrad-tittel">${s(_.tittel)}</div><div class="dempet">${s(k.selskap)}.${k.frist?` Frist ${y(k.frist)}.`:""}</div></div>
<a class="knapp ${_.klar&&k.kan_bekrefte?"primar":"sekundar"}" href="#/selskap/${s(k.selskap_id)}/innsending">${s(_.knapp)}</a></div>`}).join("")}</div>`:"",p='<div class="kort tomt"><p>Portalen fant ingen selskaper der du har en rolle i Enhetsregisteret. Har du f\xE5tt en invitasjon, eller skal du representere et selskap p\xE5 annen m\xE5te, kan du be om tilgang.</p></div>',d=`<div class="kort rull"><table class="t" style="min-width: 760px">
<thead><tr><th scope="col" style="width: 34%">Selskap</th><th scope="col" style="width: 26%">Din rolle</th><th scope="col" style="width: 22%">Status</th><th scope="col" style="width: 18%">Neste frist</th></tr></thead>
<tbody>${t.map(k=>{let[_,f]=kt(k);return`<tr><th scope="row"><a class="selskapslenke" href="#/selskap/${s(k.id)}${k.bare_aksjonaer?"/arkiv":""}">${s(k.navn)}</a><div class="dempet normal">${s(de(k.orgnr))}</div></th><td>${s(Ce(k))}</td><td>${F(_,f)}</td><td>${s(y(k.neste_frist))}</td></tr>`}).join("")}</tbody></table></div>`;return`${E()}${me(e)}<main class="innhold smal">
<section><h1>${s(u)}</h1>${o}</section>
${ts(l)}
${(e.byra??[]).map(k=>`<section class="banner"><div class="banner-tekst"><h2>${s(k.navn)}</h2><p>Du arbeider i byr\xE5et. Klientlisten viser alle klientene dere har fullmakt fra.</p></div><a class="knapp hvit" href="#/byra">\xC5pne klientlisten</a></section>`).join("")}
<section><div class="seksjonstopp"><h2>Mine selskaper</h2>${t.length>1?'<a class="knapp sekundar" href="#/kart">Se konsernkartet</a>':""}</div>${t.length?d:p}</section>
${r?`<section><div class="seksjonstopp"><h2>Legg til selskap</h2></div><div class="kort">
<p class="dempet">Skriv organisasjonsnummeret. Portalen henter selskapet og rollene fra Br\xF8nn\xF8ysundregistrene. Du f\xE5r tilgang hvis du st\xE5r med en rolle der.</p>
${r.feil?`<p class="varsel-feil" role="alert">${s(r.feil)}</p>`:""}${r.melding?`<p class="varsel-info" role="status">${s(r.melding)}</p>`:""}
<form data-skjema="legg-til-selskap" class="skjemarad"><label>Organisasjonsnummer <input name="orgnr" inputmode="numeric" autocomplete="off" required pattern="[0-9 ]{9,11}" placeholder="9 siffer"></label><button class="knapp primar" type="submit">Hent selskapet</button></form>
</div></section>`:""}
</main>`}function ns(e,t=new Date){let n=t.getUTCFullYear(),r=(l,a)=>{let i=new Date(Date.UTC(n,l-1,a));return i<new Date(Date.UTC(n,t.getUTCMonth(),t.getUTCDate()))?new Date(Date.UTC(n+1,l-1,a)):i};return[{dato:r(1,31),tekst:"Aksjon\xE6rregisteroppgaven",sti:"innsending"},{dato:r(6,30),tekst:"Ordin\xE6r generalforsamling"},{dato:r(7,31),tekst:"\xC5rsregnskap til Regnskapsregisteret"}].sort((l,a)=>l.dato-a.dato)}function rn({meg:e,o:t,iDag:n=new Date}){let r=`#/selskap/${s(t.id)}`,l=_=>t.roller.filter(f=>f.type===_).map(f=>f.navn),a=[...l("styreleder").map(_=>`${_} (leder)`),...l("styremedlem")],i=t.forslag.find(_=>_.type==="aksjonaerregisteroppgave"),u=t.bok.kontroll.filter(_=>_.kode!=="tom"),o=t.brreg_hentet?new Date(t.brreg_hentet):null,p="";i?.status==="klar_til_kontroll"&&i.kan_bekrefte?p=`<section class="banner"><div class="banner-tekst"><h2>Aksjon\xE6rregisteroppgaven for ${s(i.periode)} er fylt ut</h2><p>Portalen har fylt den ut fra aksjeeierboken. Se over og bekreft. Frist ${s(y(i.frist))}.</p></div><a class="knapp hvit" href="${r}/innsending">Se over og bekreft</a></section>`:i?.status==="mangler_opplysninger"&&t.kan_redigere&&(p=`<section class="banner"><div class="banner-tekst"><h2>Aksjon\xE6rregisteroppgaven for ${s(i.periode)} mangler ${s(K(i.mangler.length,"opplysning","opplysninger"))}</h2><p>${s(i.mangler.map(_=>_.tekst).join(". "))}. Frist ${s(y(i.frist))}.</p></div><a class="knapp hvit" href="${r}/innsending">Se hva som mangler</a></section>`);let d=[];d.push(["Aksjeeierbok","aksjeeierbok",Number(t.bok.aksjer)?`${K(Number(t.bok.aksjer),"aksje","aksjer")} fordelt p\xE5 ${K(Number(t.bok.eiere),"eier","eiere")}`:"Ikke opprettet",Number(t.bok.aksjer)?u.length?["Avvik mot Br\xF8nn\xF8ysund","feil"]:["I orden","ok"]:["Mangler","venter"],u.map(_=>_.tekst).join(". ")]),d.push(["Aksjekapital",null,t.aksjekapital==null?"Ikke hentet":`${C(t.aksjekapital)} kr, ${K(Number(t.antall_aksjer),"aksje","aksjer")} \xE0 ${C(t.palydende)} kr i Foretaksregisteret`,t.brreg_avvik.length?["Avvik mot Br\xF8nn\xF8ysund","feil"]:["I orden","ok"],""]),d.push(["Styre og roller","personer",[a.length?`Styre: ${a.join(", ")}`:"Styreleder mangler",l("daglig_leder").length?`Daglig leder: ${l("daglig_leder").join(", ")}`:"Ingen daglig leder"].join(". "),l("styreleder").length?["I orden","ok"]:["Styreleder mangler","feil"],""]),i&&d.push([`Aksjon\xE6rregisteroppgaven ${i.periode}`,"innsending",i.status==="mangler_opplysninger"?`Mangler ${K(i.mangler.length,"opplysning","opplysninger")}`:i.status==="klar_til_kontroll"?"Fylt ut fra aksjeeierboken":"Bekreftet",i.status==="mangler_opplysninger"?["Mangler opplysninger","venter"]:i.status==="klar_til_kontroll"?["Klar til bekreftelse","venter"]:["I orden","ok"],""]),d.push(["\xC5rsregnskap",null,t.siste_arsregnskap?`Sist levert for ${t.siste_arsregnskap}`:"Ingen levert",["I orden","ok"],""]),d.push(["Revisor","revisor",l("revisor").join(", ")||"Ingen revisor registrert",["I orden","ok"],""]),l("regnskapsforer").length&&d.push(["Regnskapsf\xF8rer",null,l("regnskapsforer").join(", "),["I orden","ok"],""]);let k=[t.konkurs&&"Selskapet er registrert som konkurs",t.under_avvikling&&"Selskapet er under avvikling"].filter(Boolean);return`${E()}${H(e,G(t),"Oversikt")}<main class="innhold">
<div class="tittelrad"><div><h1>${s(t.navn)}</h1><p class="dempet">Org.nr. ${s(de(t.orgnr))}.${o?` Hentet fra Br\xF8nn\xF8ysundregistrene ${s(`${o.getDate()}. ${Xt[o.getMonth()]} ${o.getFullYear()}`)} kl. ${String(o.getHours()).padStart(2,"0")}.${String(o.getMinutes()).padStart(2,"0")}`:""}</p></div></div>
${k.map(_=>`<p class="alvor" role="alert">${s(_)}</p>`).join("")}
${p}
<section><h2>Status p\xE5 selskapet</h2>
<div class="kort rull"><table class="t" style="min-width: 720px">
<thead><tr><th scope="col" style="width: 26%">Omr\xE5de</th><th scope="col" style="width: 46%">N\xE5</th><th scope="col" style="width: 28%">Status</th></tr></thead>
<tbody>${d.map(([_,f,g,[c,v],m])=>`<tr><th scope="row">${f?`<a href="${r}/${f}">${s(_)}</a>`:s(_)}</th><td>${s(g)}${m?`<div class="dempet">${s(m)}</div>`:""}</td><td>${F(c,v)}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Frister fremover</h2>
<ol class="frister">${ns(t,n).map(_=>`<li><div class="frist-dato">${s(y(_.dato))}</div>${_.sti?`<a href="${r}/${_.sti}">${s(_.tekst)}</a>`:`<div class="morkdempet">${s(_.tekst)}</div>`}</li>`).join("")}</ol></section>
</main>`}var re=e=>`${C(e)} kr`;function rs(e){let t=e.antall?K(Number(e.antall),"aksje","aksjer"):"",n=e.fra_nr?` (nr. ${e.fra_nr===e.til_nr?e.fra_nr:`${e.fra_nr}\u2013${e.til_nr}`})`:"";return e.type==="stiftelse"?["Stiftelse",`${t} tegnet av ${(e.tegnere??[]).join(", ")}`]:e.type==="overdragelse"?["Overdragelse",`${t}${n} fra ${e.fra} til ${e.til}${e.vederlag?`, vederlag ${re(e.vederlag)}`:""}`]:e.type==="kapitalforhoyelse"?["Kapitalforh\xF8yelse",`${t}${n} tegnet av ${(e.tegnere??[]).join(", ")}${e.tegningskurs?`, tegningskurs ${re(e.tegningskurs)} per aksje`:""}`]:e.type==="utbytte"?["Utbytte",`${re(e.belop_per_aksje)} per aksje`]:[e.type,""]}function sn({meg:e,o:t,bok:n,feil:r=null,melding:l=null}){let a=n.kontroll.filter(u=>u.kode!=="tom"),i=!Number(n.aksjer);return`${E()}${H(e,G(t),"Aksjeeierbok")}<main class="innhold">
<div class="tittelrad"><div><h1>Aksjeeierbok</h1><p class="dempet">${s(t.navn)}. ${i?"Ikke opprettet enn\xE5.":`${s(K(Number(n.aksjer),"aksje","aksjer"))} \xE0 ${s(re(n.palydende))}, fordelt p\xE5 ${s(K(n.eiere.length,"eier","eiere"))}.`}</p></div>
${i?"":a.length?F("Avvik mot Br\xF8nn\xF8ysund","feil"):F("Stemmer med Foretaksregisteret","ok")}</div>
${a.map(u=>`<p class="alvor" role="alert">${s(u.tekst)}. Avviket forsvinner n\xE5r endringen er registrert i Foretaksregisteret.</p>`).join("")}
${i?'<div class="kort tomt"><p>Aksjeeierboken er ikke opprettet. Portalen kan ikke fylle ut aksjon\xE6rregisteroppgaven f\xF8r den finnes.</p></div>':`<section><h2>Aksjon\xE6rer i dag</h2>
<div class="kort rull"><table class="t" style="min-width: 760px">
<thead><tr><th scope="col" style="width: 34%">Aksjon\xE6r</th><th scope="col" style="width: 24%">Aksjenummer</th><th scope="col" class="hoyre" style="width: 12%">Antall</th><th scope="col" class="hoyre" style="width: 12%">Andel</th><th scope="col" style="width: 18%">Eier siden</th></tr></thead>
<tbody>${n.eiere.map(u=>`<tr><th scope="row">${s(u.navn)}<div class="dempet normal">${u.type==="selskap"?`Org.nr. ${s(de(u.orgnr))}`:"Privatperson"}</div></th><td>${s(u.aksjenummer)}</td><td class="hoyre">${s(C(u.antall))}</td><td class="hoyre">${s(String(Number(u.andel)).replace(".",","))} %</td><td>${s(y(u.forste_erverv))}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Historikk</h2>
<div class="kort rull"><table class="t" style="min-width: 640px">
<thead><tr><th scope="col" style="width: 22%">Dato</th><th scope="col" style="width: 24%">Hendelse</th><th scope="col" style="width: 54%">Hva som skjedde</th></tr></thead>
<tbody>${n.hendelser.map(u=>{let[o,p]=rs(u);return`<tr><td>${s(y(u.dato))}</td><th scope="row">${s(o)}</th><td>${s(p)}</td></tr>`}).join("")}</tbody></table></div>
<p class="dempet fot">Aksjeeierboken endres bare gjennom f\xF8ringer. Hver f\xF8ring blir st\xE5ende i historikken.</p></section>
${n.kan_redigere?`<section><h2>Ny f\xF8ring</h2>
${r?`<p class="alvor" role="alert">${s(r)}</p>`:""}${l?`<p class="kort resultat" role="status">${s(l)}</p>`:""}
<div class="foringer">
<form class="skjema kort" data-skjema="overdragelse"><fieldset><legend>Overdragelse</legend>
<label class="felt"><span>Fra aksjepost</span><select name="post" required>${n.poster.map(u=>`<option value="${s(u.fra_nr)}-${s(u.til_nr)}">${s(u.navn)}: nr. ${s(u.fra_nr===u.til_nr?u.fra_nr:`${u.fra_nr}\u2013${u.til_nr}`)}</option>`).join("")}</select></label>
<label class="felt smalt"><span>Antall aksjer</span><input name="antall" type="number" min="1" step="1" required></label>
<label class="felt"><span>Til</span><select name="til" required>${n.eiere.map(u=>`<option value="${s(u.aksjonaer_id)}">${s(u.navn)}</option>`).join("")}<option value="ny-person">Ny aksjon\xE6r: person</option><option value="ny-selskap">Ny aksjon\xE6r: selskap</option></select></label>
<div class="feltrad"><label class="felt bred"><span>Navn p\xE5 ny aksjon\xE6r</span><input name="navn" autocomplete="off"></label><label class="felt"><span>F\xF8dselsdato eller org.nr.</span><input name="ident" placeholder="\xC5\xC5\xC5\xC5-MM-DD eller 9 sifre" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>Dato</span><input name="dato" type="date" required></label><label class="felt"><span>Vederlag i kroner</span><input name="vederlag" type="number" min="0" step="1"></label></div>
<p class="dempet">De h\xF8yeste aksjenumrene i posten overdras. Navn og f\xF8dselsdato eller org.nr. fylles bare ut for ny aksjon\xE6r.</p>
<div><button class="knapp primar">F\xF8r overdragelsen</button></div></fieldset></form>
<form class="skjema kort" data-skjema="utbytte"><fieldset><legend>Utbytte</legend>
<div class="feltrad"><label class="felt"><span>Dato</span><input name="dato" type="date" required></label><label class="felt"><span>Kroner per aksje</span><input name="belop" type="number" min="0.01" step="0.01" required></label></div>
<div><button class="knapp primar">F\xF8r utbyttet</button></div></fieldset></form>
</div></section>`:""}`}
</main>`}function ss({f:e,levert:t,feil:n}){return`<details class="kort"${t?" open":""}><summary>Er oppgaven levert fra et annet system?</summary>
<form class="skjema" data-skjema="levert-eksternt" data-forslag="${s(e.id)}" data-tittel="Kvittering for aksjon\xE6rregisteroppgaven ${s(e.periode)}" style="max-width: 560px">
<p class="dempet">For eksempel fra regnskapsbyr\xE5ets program. Da markeres oppgaven som levert her, s\xE5 styret og eierne ser det. Styrbord sender ingenting.</p>
${n?`<p class="alvor" role="alert">${s(n)}</p>`:""}
<div class="feltrad"><label class="felt"><span>Levert dato</span><input type="date" name="dato" required value="${s(t?.dato??"")}"></label><label class="felt bred"><span>Referanse fra kvitteringen</span><input name="referanse" maxlength="100" autocomplete="off" value="${s(t?.referanse??"")}"></label></div>
<label class="felt"><span>Kvittering (PDF, JPEG eller PNG, inntil 5 MB)</span><input type="file" name="fil" accept=".pdf,.jpg,.jpeg,.png"></label>
<p class="dempet">Oppgi referansen, last opp kvitteringen, eller begge deler.</p>
<div><button class="knapp sekundar" type="submit">Bekreft at oppgaven er levert</button></div></form></details>`}function an({meg:e,o:t,f:n,avkrysset:r=[],feil:l=null,levert:a=null}){let i=`${E()}${H(e,G(t),"Innsending")}<main class="innhold">`;if(!n)return`${i}<div class="tittelrad"><div><h1>Innsending</h1><p class="dempet">${s(t.navn)}</p></div></div><div class="kort tomt"><p>Det er ikke laget noe forslag for dette selskapet enn\xE5.</p></div></main>`;let u=n.data,o=["bekreftet","sendt","levert"].includes(n.status),p=u.mangler??[],d=(u.bekreft??[]).every(g=>r.includes(g.kode)),k=o?F(n.status==="bekreftet"?"Bekreftet":"Levert","ok"):p.length?F("Mangler opplysninger","feil"):F(n.status==="venter_pa_kunde"?"Venter p\xE5 din bekreftelse":"Klar til bekreftelse","venter"),_=g=>g.antall_slutt-g.antall_start,f;if(o&&n.ekstern){let g=n.ekstern;f=`<section class="kort kvittering"><h2>Bekreftet levert ${s(y(g.levert_dato))}</h2>
<p>Levert fra et annet system enn Styrbord. Bekreftet av ${s(g.bekreftet_av)}${g.via_byra?" (regnskapsbyr\xE5 med fullmakt)":""} ${s(y(g.tid.slice(0,10)))}.</p>
<dl class="fakta"><div><dt>Referanse</dt><dd>${g.referanse?s(g.referanse):"Ikke oppgitt"}</dd></div><div><dt>Kvittering</dt><dd>${g.dokument_id?`<a href="#/selskap/${s(t.id)}/arkiv/dok/${s(g.dokument_id)}">\xC5pne kvitteringen i arkivet</a>`:"Ikke lastet opp"}</dd></div></dl>
<p class="morkdempet">Styrbord har ikke kontrollert leveringen mot Skatteetaten. Den bygger p\xE5 bekreftelsen over.</p></section>`}else if(o)f=`<section class="kort kvittering"><h2>${n.status==="bekreftet"?"Forslaget er bekreftet":"Oppgaven er levert"}</h2>
${n.bekreftelser.map(g=>`<p>Bekreftet av ${s(g.navn)} ${s(y(g.tid))}.</p>`).join("")}
<p class="morkdempet"><strong>Testversjon:</strong> ingenting er sendt til Skatteetaten. I den ferdige portalen sendes oppgaven n\xE5, og kvitteringen legges i arkivet.</p></section>`;else if(p.length){let g=p.filter(m=>m.kode==="adresse"&&m.aksjonaer_id),c=p.filter(m=>m.kode==="fodselsnummer"&&m.aksjonaer_id),v=p.filter(m=>!((m.kode==="adresse"||m.kode==="fodselsnummer")&&m.aksjonaer_id));f=`<section class="kort kvittering"><h2>Dette mangler f\xF8r oppgaven kan bekreftes</h2>
${l&&!a?`<p class="alvor" role="alert">${s(l)}</p>`:""}
${t.kan_redigere?g.map(m=>`<form class="skjema" data-skjema="adresse"><input type="hidden" name="aksjonaer" value="${s(m.aksjonaer_id)}"><fieldset><legend>${s(m.tekst)}</legend>
<div class="feltrad"><label class="felt bred"><span>Adresse</span><input name="adresse" autocomplete="street-address" required></label><label class="felt smalt"><span>Postnummer</span><input name="postnr" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="postal-code" required></label><label class="felt"><span>Poststed</span><input name="poststed" autocomplete="address-level2" required></label></div>
<div><button class="knapp sekundar">Lagre adressen</button></div></fieldset></form>`).join(""):""}
${t.kan_redigere?c.map(m=>`<form class="skjema" data-skjema="fodselsnummer" autocomplete="off"><input type="hidden" name="aksjonaer" value="${s(m.aksjonaer_id)}"><fieldset><legend>${s(m.tekst)}</legend>
${ze?`<div class="feltrad"><label class="felt"><span>F\xF8dselsnummer, 11 sifre</span><input name="fnr" inputmode="numeric" pattern="[0-9 ]{11,13}" maxlength="13" autocomplete="off" required></label></div>
<p class="dempet">Nummeret lagres kryptert og vises aldri igjen, heller ikke for deg. Det brukes bare i aksjon\xE6rregisteroppgaven.</p>
<div><button class="knapp sekundar">Lagre f\xF8dselsnummeret</button></div>`:'<p class="dempet">F\xF8dselsnummer kan ikke legges inn i testversjonen. Her skal det aldri ligge ekte f\xF8dselsnumre.</p>'}</fieldset></form>`).join(""):""}
${(t.kan_redigere?v:p).length?`<ul class="liste">${(t.kan_redigere?v:p).map(m=>`<li>${s(m.tekst)}</li>`).join("")}</ul>`:""}
<p class="morkdempet">Portalen gjetter ikke. N\xE5r opplysningene er lagt inn, lages forslaget p\xE5 nytt.</p></section>`}else n.kan_bekrefte?f=`<section class="kort kvittering"><h2>Bekreft og send</h2>
<p class="morkdempet">Dette har portalen utledet fordi ingenting annet er f\xF8rt. Bare du kan vite om det stemmer.</p>
<div class="erklaringer">${(u.bekreft??[]).map(g=>`<label class="erklaring"><input type="checkbox" class="hake" data-erklaring="${s(g.kode)}"${r.includes(g.kode)?" checked":""}><span>${s(g.tekst)}</span></label>`).join("")}</div>
${l&&!a?`<p class="alvor" role="alert">${s(l)}</p>`:""}
<div><button type="button" class="knapp primar stor" data-bekreft="${s(n.id)}"${d?"":" disabled"}>Bekreft og send</button></div>
<p class="dempet"><strong>Testversjon:</strong> bekreftelsen registreres, men ingenting sendes til Skatteetaten.</p></section>`:f='<section class="kort kvittering"><h2>Du kan se forslaget, men ikke bekrefte det</h2><p class="morkdempet">Bare styreleder, daglig leder eller et byr\xE5 med fullmakt for denne oppgaven kan bekrefte.</p></section>';return!o&&n.kan_bekrefte&&(f+=ss({f:n,levert:a,feil:a?l:null})),`${i}
<div class="tittelrad"><div><h1>Aksjon\xE6rregisteroppgaven ${s(n.periode)}</h1><p class="dempet">${s(t.navn)}. Fylt ut av portalen fra aksjeeierboken. Frist ${s(y(n.frist))}.${n.kontrollert_av?` Kontrollert av ${s(n.kontrollert_av)}.`:""}</p></div>${k}</div>
<section><h2>Selskapet</h2>
<dl class="fakta"><div><dt>Aksjekapital</dt><dd>${u.selskap.aksjekapital==null?"Ikke hentet":s(re(u.selskap.aksjekapital))}</dd></div><div><dt>Antall aksjer</dt><dd>${s(C(u.selskap.antall_aksjer_bok))}</dd></div><div><dt>P\xE5lydende</dt><dd>${u.selskap.palydende==null?"Ikke hentet":s(re(u.selskap.palydende))}</dd></div><div><dt>Utbytte per aksje</dt><dd>${u.utbytte_per_aksje==null?"Ikke f\xF8rt":s(re(u.utbytte_per_aksje))}</dd></div></dl></section>
<section><h2>Aksjon\xE6rer</h2>
<div class="kort rull"><table class="t" style="min-width: 720px">
<thead><tr><th scope="col" style="width: 36%">Aksjon\xE6r</th><th scope="col" class="hoyre" style="width: 16%">1. januar</th><th scope="col" class="hoyre" style="width: 16%">31. desember</th><th scope="col" class="hoyre" style="width: 14%">Endring</th><th scope="col" style="width: 18%">Aksjenummer</th></tr></thead>
<tbody>${u.aksjonaerer.map(g=>`<tr><th scope="row">${s(g.navn)}<div class="dempet normal">${g.type==="selskap"?`Org.nr. ${s(de(g.orgnr))}`:g.har_fodselsnummer?"F\xF8dselsnummer registrert":"F\xF8dselsnummer mangler"}</div></th><td class="hoyre">${s(C(g.antall_start))}</td><td class="hoyre">${s(C(g.antall_slutt))}</td><td class="hoyre">${_(g)===0?"Ingen":(_(g)>0?"+":"\u2212")+s(C(Math.abs(_(g))))}</td><td>${s(g.aksjenummer_slutt??"")}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Hendelser i ${s(n.periode)}</h2>
${u.hendelser.length?`<ul class="liste kort tomt">${u.hendelser.map(g=>`<li><strong>${s(y(g.dato))}:</strong> ${s({overdragelse:"Overdragelse",kapitalforhoyelse:"Kapitalforh\xF8yelse",utbytte:"Utbytte",stiftelse:"Stiftelse"}[g.type]??g.type)}${g.data?.antall?`, ${s(K(Number(g.data.antall),"aksje","aksjer"))}`:""}${g.data?.nye_aksjer?`, ${s(K(Number(g.data.nye_aksjer),"ny aksje","nye aksjer"))}`:""}${g.data?.belop_per_aksje?`, ${s(re(g.data.belop_per_aksje))} per aksje`:""}</li>`).join("")}</ul>`:`<div class="kort tomt"><p>Ingen hendelser er f\xF8rt i ${s(n.periode)}.</p></div>`}</section>
<section><h2>Portalens kontroller</h2>
<ul class="kontroller">${u.kontroller.map(g=>`<li><span class="kontroll-merke ${g.ok===!0?"ja":g.ok===!1?"nei":"spm"}" aria-hidden="true">${g.ok===!0?"\u2713":g.ok===!1?"!":"?"}</span><div><div class="kontroll-tittel">${s(g.tittel)}</div><div class="dempet">${s(g.detalj)}</div></div></li>`).join("")}</ul></section>
${f}
</main>`}function ln(e){let[t,n]=String(e.post).split("-").map(Number),r=Number(e.antall);if(!Number.isInteger(r)||r<1)throw new Error("Antall aksjer m\xE5 v\xE6re et helt tall");if(r>n-t+1)throw new Error(`Posten har bare ${n-t+1} aksjer`);let l;if(e.til==="ny-person"||e.til==="ny-selskap"){let a=String(e.ident??"").replace(/\s/g,"");if(!String(e.navn??"").trim())throw new Error("Navn p\xE5 ny aksjon\xE6r mangler");if(e.til==="ny-selskap"){if(!/^\d{9}$/.test(a))throw new Error("Organisasjonsnummeret m\xE5 ha ni sifre");l={navn:e.navn.trim(),orgnr:a}}else{if(!/^\d{4}-\d{2}-\d{2}$/.test(a))throw new Error("F\xF8dselsdato skrives som \xC5\xC5\xC5\xC5-MM-DD");l={navn:e.navn.trim(),fodselsdato:a}}}else l={aksjonaer_id:e.til};return{fra_nr:n-r+1,til_nr:n,til:JSON.stringify(l),dato:e.dato,data:JSON.stringify(e.vederlag!==""&&e.vederlag!=null?{vederlag:Number(e.vederlag)}:{})}}var lt={aksjonaerregisteroppgave:"Aksjon\xE6rregisteroppgaven",generalforsamling:"Ordin\xE6r generalforsamling",arsregnskap:"\xC5rsregnskap til Regnskapsregisteret"};function on({meg:e,o:t,frister:n,plan:r,iDag:l=new Date,feil:a=null}){let i=new Date(Date.UTC(l.getUTCFullYear(),l.getUTCMonth(),l.getUTCDate())),u=d=>Math.round((new Date(d)-i)/864e5),o=d=>d.levert_tid?["Levert","ok"]:d.forslag_status==="bekreftet"?["Bekreftet","ok"]:d.forslag_status==="mangler_opplysninger"?["Mangler opplysninger","feil"]:d.forslag_status?["Klar til bekreftelse","venter"]:["Ikke p\xE5begynt","noytral"],p=n.find(d=>d.type==="aksjonaerregisteroppgave"&&!d.levert_tid);return`${E()}${H(e,G(t),"Frister")}<main class="innhold">
<div class="tittelrad"><div><h1>Frister</h1><p class="dempet">${s(t.navn)}. Portalen styrer mot siste virkedag p\xE5 eller f\xF8r lovens frist.</p></div></div>
${n.length?`<section><div class="kort rull"><table class="t" style="min-width: 860px">
<thead><tr><th scope="col" style="width: 30%">Frist</th><th scope="col" style="width: 20%">Portalen styrer mot</th><th scope="col" style="width: 14%">Igjen</th><th scope="col" style="width: 18%">Ansvarlig</th><th scope="col" style="width: 18%">Status</th></tr></thead>
<tbody>${n.map(d=>{let[k,_]=o(d),f=u(d.mal_dato??d.dato);return`<tr><th scope="row">${s(lt[d.type]??d.type)}${d.periode?` ${s(d.periode)}`:""}<div class="dempet normal">Lovens frist ${s(y(d.dato))}</div></th><td>${s(y(d.mal_dato??d.dato))}</td><td>${d.levert_tid?"":f<0?`${-f} dager over`:`${f} ${f===1?"dag":"dager"}`}</td><td>${s(d.ansvarlig??"Ikke satt")}${d.stedfortreder?`<div class="dempet">Stedfortreder: ${s(d.stedfortreder)}</div>`:""}</td><td>${F(k,_)}</td></tr>`}).join("")}</tbody></table></div>
${n.filter(d=>d.verifiser).map(d=>`<p class="dempet fot"><strong>${s(lt[d.type]??d.type)}:</strong> ${s(d.verifiser)}${d.utsatt_til?` Mulig utsatt frist: ${s(y(d.utsatt_til))}.`:""}</p>`).join("")}</section>`:'<div class="kort tomt"><p>Det er ikke satt opp frister for dette selskapet enn\xE5.</p></div>'}
${p&&r?`<section><h2>Slik f\xF8lger portalen opp aksjon\xE6rregisteroppgaven</h2>
<ol class="lop">${r.map(d=>`<li${new Date(d.dato)<=i?' class="passert"':""}><div class="frist-dato">${s(y(d.dato))}</div><div>${s(d.tekst)}</div></li>`).join("")}</ol></section>
<section class="kort kvittering"><h2>Forh\xE5ndsbekreftelse</h2>
<p class="morkdempet">Med forh\xE5ndsbekreftelse sender portalen oppgaven tre dager f\xF8r fristen hvis ingen har bekreftet. Det skjer bare n\xE5r forslaget er komplett og aksjeeierboken er uendret siden du slo dette p\xE5. Ellers varsles alle som kan bekrefte.</p>
<p><strong>${p.forhandsbekreftelse?"Forh\xE5ndsbekreftelse er sl\xE5tt p\xE5.":"Forh\xE5ndsbekreftelse er sl\xE5tt av."}</strong></p>
${a?`<p class="alvor" role="alert">${s(a)}</p>`:""}
${t.niva==="administrator"?`<div><button type="button" class="knapp ${p.forhandsbekreftelse?"sekundar":"primar"}" data-forhand="${s(p.id)}" data-pa="${p.forhandsbekreftelse?"nei":"ja"}">${p.forhandsbekreftelse?"Sl\xE5 av forh\xE5ndsbekreftelse":"Sl\xE5 p\xE5 forh\xE5ndsbekreftelse"}</button></div>`:'<p class="dempet">Bare styreleder eller daglig leder kan endre dette.</p>'}
<p class="dempet"><strong>Testversjon:</strong> ingenting sendes, og ingen varsler g\xE5r ut.</p></section>`:""}
</main>`}var as={aksjonaer:"Aksjon\xE6r",annet:"Invitert"},ls={venter:["Venter p\xE5 innlogging","venter"],godtatt:["Godtatt","ok"],trukket:["Trukket","noytral"],utlopt:["Utl\xF8pt","noytral"]};function dn(e){let t=String(e.kontakt??"").trim();return{person:e.person||null,navn:e.navn||null,epost:t.includes("@")?t:null,mobil:t&&!t.includes("@")?t:null}}function pn(e,t){let n=e.dokument?`Til signering: ${e.dokument}`:`Invitasjon til ${e.selskap} i Styrbord`,r=e.dokument?`Hei ${e.navn.split(" ")[0]},

${e.fra} ber deg signere \xAB${e.dokument}\xBB for ${e.selskap}.

\xC5pne lenken, logg inn med BankID og les dokumentet f\xF8r du signerer:
${t}`:`Hei ${e.navn.split(" ")[0]},

${e.fra} inviterer deg til ${e.selskap} i Styrbord, portalen der styret og eierne har protokoller, aksjeeierbok og frister samlet.

\xC5pne lenken og logg inn med BankID for \xE5 bekrefte at det er deg:
${t}

Lenken er personlig og gjelder til ${y(e.utloper)}. Ikke send den videre.`;return{emne:n,tekst:r,epost:e.epost?`mailto:${encodeURIComponent(e.epost)}?subject=${encodeURIComponent(n)}&body=${encodeURIComponent(r)}`:null,sms:e.mobil?`sms:${String(e.mobil).replace(/[^+0-9]/g,"")}?&body=${encodeURIComponent(e.dokument?`${e.fra} ber deg signere \xAB${e.dokument}\xBB for ${e.selskap}. Logg inn med BankID: ${t}`:`${e.fra} inviterer deg til ${e.selskap} i Styrbord. Logg inn med BankID for \xE5 bekrefte: ${t}`)}`:null}}function Vt({o:e,inv:t,ny:n,invFeil:r,lenke:l}){if(!t?.kan_invitere)return"";let a=n?pn(n,l):null,i=o=>`<form class="invrad" data-skjema="inviter">${o?`<input type="hidden" name="person" value="${s(o)}">`:""}<label><span class="skjult">E-post eller mobilnummer</span><input name="kontakt" required autocomplete="off" placeholder="E-post eller mobilnummer"></label><button class="knapp sekundar" type="submit">Lag invitasjon</button></form>`,u=t.invitasjoner.filter(o=>o.status==="venter"||o.status==="godtatt");return`<section><h2>Inviter til selskapet</h2>
<p class="dempet">Alle i styret og alle eiere kan invitere. Den du inviterer, logger inn med BankID og bekrefter selv hvem den er. Invitasjonen gir ingen myndighet: rettighetene f\xF8lger rollen i Br\xF8nn\xF8ysundregistrene og aksjeeierboken.</p>
${r?`<p class="alvor" role="alert">${s(r)}</p>`:""}
${n?`<div class="kort invny" role="status"><h3>Invitasjonen til ${s(n.navn)} er klar</h3>
<p>Styrbord sender ikke e-post eller SMS selv enn\xE5. Send lenken fra din egen e-post eller telefon. Den vises bare n\xE5.</p>
<p class="invknapper">${a.epost?`<a class="knapp primar" href="${s(a.epost)}">\xC5pne e-post til ${s(n.epost)}</a>`:""}${a.sms?`<a class="knapp primar" href="${s(a.sms)}">\xC5pne SMS til ${s(n.mobil)}</a>`:""}</p>
<label class="felt"><span>Personlig lenke, gjelder til ${s(y(n.utloper))}</span><input readonly value="${s(l)}" onfocus="this.select()"></label></div>`:""}
${t.forslag.length?`<div class="kort rull"><table class="t" style="min-width: 760px">
<thead><tr><th scope="col" style="width: 26%">Forslag</th><th scope="col" style="width: 22%">Grunnlag</th><th scope="col" style="width: 52%">Invitasjon</th></tr></thead>
<tbody>${t.forslag.map(o=>`<tr><th scope="row">${s(o.navn)}</th><td>${s(o.grunnlag.map(p=>as[p]??Fe[p]??p).join(", "))}</td><td>${o.innlogget?F("Har logget inn","ok"):`${o.invitert?`<div>${F("Invitert, venter p\xE5 innlogging","venter")}</div>`:""}${i(o.person_id)}`}</td></tr>`).join("")}</tbody></table></div>`:'<div class="kort tomt"><p>Alle med rolle eller aksjer i selskapet har logget inn.</p></div>'}
${t.selskapseiere.length?`<p class="dempet fot">Aksjer eid av selskaper: ${t.selskapseiere.map(o=>`${s(o.navn)}${o.i_portalen?"":" (ikke i Styrbord enn\xE5)"}`).join(", ")}. Styreleder og daglig leder der f\xE5r selskapet opp n\xE5r de logger inn og holdingselskapet er lagt til.</p>`:""}
${t.kan_invitere_andre?'<details class="kort"><summary>Inviter en annen person med lesetilgang</summary><form class="skjema" data-skjema="inviter" style="max-width: 520px"><p class="dempet">For eksempel en r\xE5dgiver. Personen ser det samme som en aksjon\xE6r, og kan ikke endre eller sende inn noe.</p><label class="felt"><span>Fullt navn, slik det st\xE5r i BankID</span><input name="navn" required autocomplete="off"></label><label class="felt"><span>E-post eller mobilnummer</span><input name="kontakt" required autocomplete="off"></label><button class="knapp sekundar" type="submit">Lag invitasjon</button></form></details>':""}
${u.length?`<h3>Invitasjoner</h3><div class="kort rull"><table class="t" style="min-width: 760px">
<thead><tr><th scope="col" style="width: 26%">Navn</th><th scope="col" style="width: 24%">Sendes til</th><th scope="col" style="width: 20%">Invitert av</th><th scope="col" style="width: 20%">Status</th><th scope="col" style="width: 10%"><span class="skjult">Handling</span></th></tr></thead>
<tbody>${u.map(o=>`<tr><th scope="row">${s(o.navn)}</th><td>${s([o.epost,o.mobil].filter(Boolean).join(", ")||o.kanal)}</td><td>${s(o.invitert_av??"")}<div class="dempet">${s(y(o.opprettet))}</div></td><td>${F(...ls[o.status])}${o.status==="venter"?`<div class="dempet">Til ${s(y(o.utloper))}</div>`:""}</td><td>${o.kan_trekke?`<button type="button" class="lenkeknapp" data-trekk-invitasjon="${s(o.id)}">Trekk</button>`:""}</td></tr>`).join("")}</tbody></table></div>`:""}
</section>`}function Ye(e,t){return`${E()}${me(e??{navn:""})}<main class="innhold smal"><section><h1>Invitasjonen kunne ikke brukes</h1>
<div class="kort"><p>${s(t)}</p><p class="dempet">Be den som inviterte deg, om \xE5 lage en ny invitasjon. Navnet m\xE5 v\xE6re det samme som i BankID.</p><p><a href="#/selskaper">Til mine selskaper</a></p></div></section></main>`}var is={administrator:"Styrer selskapet i portalen og kan bekrefte",signerer:"Kan lese og signere",leser:"Kan lese"};function kn({meg:e,o:t,t:n,byraer:r=[],feil:l=null,inv:a=null,ny:i=null,invFeil:u=null,melding:o=null,lenke:p=""}){if(t.bare_aksjonaer)return`${E()}${H(e,G(t),"Personer og tilgang")}<main class="innhold">
<div class="tittelrad"><div><h1>Personer og tilgang</h1><p class="dempet">${s(t.navn)}. Du ser selskapet som eier.</p></div></div>
${o?`<p class="varsel-info" role="status">${s(o)}</p>`:""}${Vt({o:t,inv:a,ny:i,invFeil:u,lenke:p})}</main>`;let d=n.fullmakter.filter(f=>f.aktiv),k=n.fullmakter.filter(f=>!f.aktiv),_=f=>f.omfang.map(g=>en[g]??lt[g]??g).join(", ");return`${E()}${H(e,G(t),"Personer og tilgang")}<main class="innhold">
<div class="tittelrad"><div><h1>Personer og tilgang</h1><p class="dempet">${s(t.navn)}. Rollene hentes fra Br\xF8nn\xF8ysundregistrene og kan ikke endres her.</p></div></div>
${o?`<p class="varsel-info" role="status">${s(o)}</p>`:""}${Vt({o:t,inv:a,ny:i,invFeil:u,lenke:p})}
<section><h2>Roller i selskapet</h2>
<div class="kort rull"><table class="t" style="min-width: 680px">
<thead><tr><th scope="col" style="width: 32%">Navn</th><th scope="col" style="width: 24%">Rolle</th><th scope="col" style="width: 44%">Rettigheter i portalen</th></tr></thead>
<tbody>${n.roller.map(f=>`<tr><th scope="row">${s(f.navn)}</th><td>${s(Fe[f.type]??f.type)}</td><td>${f.niva?s(is[f.niva]):"Ingen, rollen holdes av et foretak"}${f.niva&&!f.innlogget?'<div class="dempet">Har ikke logget inn enn\xE5</div>':""}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Fullmakter til regnskapsbyr\xE5</h2>
${d.length?`<div class="kort rull"><table class="t" style="min-width: 820px">
<thead><tr><th scope="col" style="width: 26%">Byr\xE5</th><th scope="col" style="width: 26%">Gjelder</th><th scope="col" style="width: 22%">Hva byr\xE5et kan</th><th scope="col" style="width: 16%">Gitt av</th><th scope="col" style="width: 10%"><span class="skjult">Handling</span></th></tr></thead>
<tbody>${d.map(f=>`<tr><th scope="row">${s(f.byra)}<div class="dempet normal">${s(de(f.orgnr))}</div></th><td>${s(_(f))}${f.gyldig_til?`<div class="dempet">Til ${s(y(f.gyldig_til))}</div>`:""}</td><td>${f.bare_forberede?"Forberede. Dere bekrefter selv.":"Forberede og bekrefte"}</td><td>${s(f.signert_av??"")}<div class="dempet">${s(y(f.signert_tid))}</div></td><td>${n.kan_gi_fullmakt?`<button type="button" class="lenkeknapp" data-trekk="${s(f.id)}">Trekk</button>`:""}</td></tr>`).join("")}</tbody></table></div>`:'<div class="kort tomt"><p>Ingen byr\xE5 har fullmakt n\xE5.</p></div>'}
${k.length?`<p class="dempet fot">Tidligere fullmakter: ${k.map(f=>`${s(f.byra)} (${f.trukket_tid?`trukket ${s(y(f.trukket_tid))}`:`utl\xF8p ${s(y(f.gyldig_til))}`})`).join(", ")}.</p>`:""}
</section>
${n.kan_gi_fullmakt?`<section><form class="skjema kort" data-skjema="fullmakt" style="max-width: 640px"><fieldset><legend>Gi fullmakt</legend>
${l?`<p class="alvor" role="alert">${s(l)}</p>`:""}
<label class="felt"><span>Byr\xE5</span><select name="orgnr" required>${r.map(f=>`<option value="${s(f.orgnr)}">${s(f.navn)} (${s(de(f.orgnr))})</option>`).join("")}</select></label>
<label class="felt"><span>Oppgave</span><select name="omfang" required><option value="aksjonaerregisteroppgave">Aksjon\xE6rregisteroppgaven</option><option value="arsregnskap">\xC5rsregnskapet</option><option value="registermelding">Registermeldinger til Br\xF8nn\xF8ysund</option></select></label>
<label class="felt"><span>Hva byr\xE5et kan</span><select name="niva" required><option value="forberede">Forberede. Vi bekrefter selv.</option><option value="bekrefte">Forberede og bekrefte p\xE5 v\xE5re vegne</option></select></label>
<label class="felt smalt"><span>Gjelder til (valgfritt)</span><input name="gyldig_til" type="date"></label>
<p class="dempet">En fullmakt kan ikke utvides etterp\xE5. Den kan trekkes n\xE5r som helst, og en ny fullmakt til samme byr\xE5 erstatter den gamle.</p>
<div><button class="knapp primar">Gi fullmakt</button></div></fieldset></form></section>`:'<p class="dempet">Bare styreleder eller daglig leder kan gi og trekke fullmakter.</p>'}
</main>`}var Ct={ja:["Kontrollert","ok"],delvis:["Delvis kontrollert","venter"],nei:["Ikke kontrollert","feil"]};function un(e,t){let n=i=>i===""||i==null?void 0:Number(i),r=n(e.antall_nye_aksjer),l=n(t.palydende),a=r!=null&&l!=null?r*l:void 0;return{type:"kapitalforhoyelse",tekst:"Protokoll fra generalforsamling",selskap:{aksjekapital:n(t.aksjekapital),antall_aksjer:n(t.antall_aksjer),palydende:l,antall_aksjeeiere:Number(t.bok?.eiere??2)},mote:{selskap:t.navn,orgnr:t.orgnr,dato:e.dato||void 0,form:"forenklet",deltakere:e.deltakere?e.deltakere.split(",").map(i=>i.trim()).filter(Boolean):[],behandlet_etter_5_7:!0,signert_av:e.signert_av||void 0,enstemmig:e.enstemmig==="ja"||void 0,stemmer:e.enstemmig==="ja"?{for:1,mot:0}:void 0},vedtak:{styrets_forslag:e.styrets_forslag==="ja",belop:a,palydende:l,antall_nye_aksjer:r,tegningskurs:n(e.tegningskurs),tegnere:e.tegner?[{navn:e.tegner,antall:r}]:[],fortrinnsrett:e.fortrinnsrett||void 0,fortrinnsrett_begrunnelse:e.begrunnelse||void 0,tegningsfrist:e.tegningsfrist||void 0,tegningsmate:"protokoll",innbetalingsfrist:e.innbetalingsfrist||void 0,innbetaling_til:e.innbetaling_til||void 0,utbytte_fra:e.utbytte_fra||void 0,innskudd:"penger",bekreftes_av:e.bekreftes_av||void 0,ny_aksjekapital:a!=null&&t.aksjekapital!=null?Number(t.aksjekapital)+a:void 0}}}function gn({meg:e,o:t,felt:n={},sjekk:r=null,protokoll:l=null}){let a=o=>s(n[o]??""),i=(o,p)=>n[o]===p?" selected":"",u=r?`<section><h2>Kravsjekk: ${r.antall.oppfylt} av ${r.antall.krav} krav oppfylt</h2>
<p class="morkdempet" style="margin-bottom: 16px">${r.alle_oppfylt?"Alle kravene i sjekken er oppfylt.":`${s(K(r.antall.mangler,"krav mangler","krav mangler"))}.`} ${r.antall.uverifiserte} av kravene er ikke fullt kontrollert mot lovteksten, s\xE5 portalen kan ikke love at Br\xF8nn\xF8ysund godkjenner.${r.frister.map(o=>` ${s(o.hva)}: senest ${s(y(o.dato))}.`).join("")}</p>
<ul class="kontroller">${r.resultat.filter(o=>o.status!=="ikke_aktuelt").map(o=>`<li><span class="kontroll-merke ${o.status==="oppfylt"?"ja":"nei"}" aria-hidden="true">${o.status==="oppfylt"?"\u2713":"!"}</span><div><div class="kontroll-tittel">${s(o.tittel)}</div><div class="${o.status==="oppfylt"?"dempet":"mangeltekst"}">${o.status==="oppfylt"?"Oppfylt":"Mangler"}${o.detalj?`: ${s(o.detalj)}`:""}</div><div class="dempet liten">${F(Ct[o.verifisert][0],Ct[o.verifisert][1])} ${s(o.kilde)}</div></div></li>`).join("")}</ul></section>`:"";return`${E()}${H(e,G(t),"Dokumenter")}<main class="innhold">
<div class="tittelrad"><div><h1>Kapitalforh\xF8yelse</h1><p class="dempet">${s(t.navn)}. Fyll ut vedtaket, s\xE5 kontrollerer portalen det mot kravene til protokollen.</p></div></div>
<section><form class="skjema kort" data-skjema="kravsjekk"><fieldset><legend>Vedtaket</legend>
<div class="feltrad"><label class="felt"><span>Dato for beslutningen</span><input name="dato" type="date" value="${a("dato")}"></label><label class="felt"><span>Antall nye aksjer</span><input name="antall_nye_aksjer" type="number" min="1" step="1" value="${a("antall_nye_aksjer")}"></label><label class="felt"><span>Tegningskurs per aksje</span><input name="tegningskurs" type="number" min="0" step="1" value="${a("tegningskurs")}"></label></div>
<p class="dempet">P\xE5lydende er ${t.palydende==null?"ikke hentet":s(C(t.palydende))+" kr"}. Aksjekapitalen er ${t.aksjekapital==null?"ikke hentet":s(C(t.aksjekapital))+" kr"} i dag.</p>
<div class="feltrad"><label class="felt bred"><span>Hvem tegner aksjene</span><input name="tegner" value="${a("tegner")}" autocomplete="off"></label><label class="felt"><span>Fortrinnsrett</span><select name="fortrinnsrett"><option value="">Velg</option><option value="brukes"${i("fortrinnsrett","brukes")}>Aksjeeierne bruker fortrinnsretten</option><option value="fravikes"${i("fortrinnsrett","fravikes")}>Fortrinnsretten fravikes</option></select></label></div>
<label class="felt"><span>Begrunnelse hvis fortrinnsretten fravikes</span><input name="begrunnelse" value="${a("begrunnelse")}" autocomplete="off"></label>
<div class="feltrad"><label class="felt"><span>Tegningsfrist</span><input name="tegningsfrist" type="date" value="${a("tegningsfrist")}"></label><label class="felt"><span>Innbetalingsfrist</span><input name="innbetalingsfrist" type="date" value="${a("innbetalingsfrist")}"></label><label class="felt"><span>Betales til</span><input name="innbetaling_til" value="${a("innbetaling_til")}" placeholder="Kontonummer eller konto" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>Utbytterett fra regnskaps\xE5ret</span><input name="utbytte_fra" inputmode="numeric" value="${a("utbytte_fra")}"></label><label class="felt"><span>Innbetalingen bekreftes av</span><select name="bekreftes_av"><option value="">Velg</option>${[["revisor","Revisor"],["bank","Bank"],["advokat","Advokat"],["regnskapsforer","Regnskapsf\xF8rer"]].map(([o,p])=>`<option value="${o}"${i("bekreftes_av",o)}>${p}</option>`).join("")}</select></label></div>
<div class="feltrad"><label class="felt"><span>Har styret fremmet forslaget?</span><select name="styrets_forslag"><option value="nei">Nei</option><option value="ja"${i("styrets_forslag","ja")}>Ja</option></select></label><label class="felt"><span>Enstemmig?</span><select name="enstemmig"><option value="nei">Nei</option><option value="ja"${i("enstemmig","ja")}>Ja</option></select></label></div>
<div class="feltrad"><label class="felt bred"><span>Aksjeeiere som deltok (skill med komma)</span><input name="deltakere" value="${a("deltakere")}" autocomplete="off"></label><label class="felt"><span>Protokollen signeres av</span><input name="signert_av" value="${a("signert_av")}" autocomplete="off"></label></div>
<p class="dempet">Sjekken forutsetter forenklet generalforsamling (aksjeloven \xA7 5-7), tegning i protokollen og innskudd i penger.</p>
<div><button class="knapp primar">Kontroller vedtaket</button></div></fieldset></form></section>
${u}
${l?`<section><h2>Utkast til protokoll</h2>
<p class="morkdempet" style="margin-bottom: 16px">${l.mangler.length?`Utkastet er ikke komplett. ${s(K(l.mangler.length,"opplysning mangler","opplysninger mangler"))} og er merket i teksten: ${s(l.mangler.join(", "))}.`:"Alle feltene er fylt ut."} Teksten er et utkast fra portalen og er ikke kontrollert av jurist. Den er ikke signert eller sendt noe sted.</p>
<pre class="protokoll kort" tabindex="0" aria-label="Utkast til protokoll">${s(l.tekst)}</pre>${ut("kap-protokoll",l,t.kan_redigere)}</section>`:""}
</main>`}function _n(e,t,n,r){let l=a=>a===""||a==null?void 0:Number(String(a).replace(/\s/g,"").replace(",","."));return{selskap:{navn:t.navn,orgnr:t.orgnr,antall_aksjer:t.antall_aksjer},roller:t.roller??[],eiere:(n?.eiere??[]).map(a=>({navn:a.navn,antall:Number(a.antall)})),ar:/^\d{4}$/.test(e.ar??"")?Number(e.ar):void 0,mote:{dato:e.dato||void 0,klokkeslett:e.klokkeslett||void 0,sted:e.sted||void 0,moteleder:e.moteleder||void 0,medundertegner:e.medundertegner||void 0,innkalt_dato:e.innkalt_dato||void 0},sak:{arsresultat:l(e.arsresultat),utbytte:l(e.utbytte),enstemmig:e.enstemmig==="ja"},idag:r}}var ut=(e,t,n)=>n?t.mangler.length?'<p class="dempet fot">Utkastet kan lagres og sendes til signering n\xE5r ingenting mangler.</p>':`<form data-skjema="lagre-dokument" data-kilde="${s(e)}" style="margin-top: 16px"><button class="knapp primar">Lagre og g\xE5 til signering</button></form>`:"",He=(e,t,n="")=>`<section><h2>${s(e)}</h2>
<p class="morkdempet" style="margin-bottom: 16px">${t.mangler.length?`${s(K(t.mangler.length,"opplysning mangler","opplysninger mangler"))} og er merket i teksten: ${s(t.mangler.join(", "))}.`:"Alle feltene er fylt ut."}</p>
<pre class="protokoll kort" tabindex="0" aria-label="${s(e)}">${s(t.tekst)}</pre>${n}</section>`;function fn({meg:e,o:t,felt:n={},res:r=null,idag:l="",tolker:a={}}){let i=(p,d="")=>s(n[p]??d),u=(t.roller??[]).find(p=>p.type==="styreleder")?.navn??"",o=l?String(Number(l.slice(0,4))-1):"";return`${E()}${H(e,G(t),"M\xF8ter og protokoller")}<main class="innhold">
<div class="tittelrad"><div><h1>Ordin\xE6r generalforsamling</h1><p class="dempet">${s(t.navn)}. Portalen skriver innkalling og protokoll fra selskapets opplysninger og aksjeeierboken.</p></div></div>
${gt(t,"")}
${ft(t,a)}${mt(a)}
<section><form class="skjema kort" data-skjema="generalforsamling"><fieldset><legend>M\xF8tet</legend>
<div class="feltrad"><label class="felt smalt"><span>Regnskaps\xE5r</span><input name="ar" inputmode="numeric" value="${i("ar",o)}"></label><label class="felt"><span>M\xF8tedato</span><input name="dato" type="date" value="${i("dato")}"></label><label class="felt smalt"><span>Klokkeslett</span><input name="klokkeslett" value="${i("klokkeslett")}" placeholder="10.00" autocomplete="off"></label></div>
<label class="felt"><span>M\xF8tested</span><input name="sted" value="${i("sted")}" autocomplete="off"></label>
<div class="feltrad"><label class="felt"><span>M\xF8teleder</span><input name="moteleder" value="${i("moteleder",u)}" autocomplete="off"></label><label class="felt"><span>Undertegner sammen med m\xF8teleder</span><input name="medundertegner" value="${i("medundertegner")}" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>\xC5rsresultat i kroner</span><input name="arsresultat" inputmode="numeric" value="${i("arsresultat")}" autocomplete="off"></label><label class="felt"><span>Utbytte i kroner (0 hvis ikke utbytte)</span><input name="utbytte" inputmode="numeric" value="${i("utbytte")}" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>Dato innkallingen sendes</span><input name="innkalt_dato" type="date" value="${i("innkalt_dato")}"></label><label class="felt"><span>Var vedtakene enstemmige?</span><select name="enstemmig"><option value="nei">Ikke avklart</option><option value="ja"${n.enstemmig==="ja"?" selected":""}>Ja</option></select></label></div>
<p class="dempet">\xC5rsresultatet hentes ikke fra regnskapet enn\xE5, s\xE5 det m\xE5 fylles inn. Aksjeeierne hentes fra aksjeeierboken.</p>
<div><button class="knapp primar">Lag innkalling og protokoll</button></div></fieldset></form></section>
${r?`${r.varsler.length?`<section><h2>Dette b\xF8r du se p\xE5</h2><ul class="kontroller">${r.varsler.map(p=>`<li><span class="kontroll-merke nei" aria-hidden="true">!</span><div><div class="mangeltekst">${s(p)}</div></div></li>`).join("")}</ul></section>`:""}
<p class="morkdempet">${r.siste_innkalling?`Innkallingen b\xF8r v\xE6re sendt senest ${s(y(r.siste_innkalling))}. `:""}Tekstene er utkast fra portalen. Frister og innhold er ikke kontrollert mot lovteksten eller av jurist, og ingenting er sendt eller signert.</p>
${He("Utkast til innkalling",r.innkalling)}
${He("Utkast til protokoll",r.protokoll,ut("gf-protokoll",r.protokoll,t.kan_redigere))}`:""}
</main>`}var zt=[["","Ordin\xE6r generalforsamling"],["eogf","Ekstraordin\xE6r generalforsamling"],["styre","Styrem\xF8te"]],gt=(e,t)=>{let n=([r,l])=>`<a class="filterknapp" href="#/selskap/${s(e.id)}/moter${r?"/"+r:""}"${r===t?' aria-current="page"':""}>${s(l)}</a>`;return`<nav class="motegrupper" aria-label="M\xF8tetype">
<div class="motegruppe"><div class="motegruppe-navn">Eierne \xB7 generalforsamlingen</div><div class="filter">${zt.filter(([r])=>r!=="styre").map(n).join("")}</div><p class="dempet">Signerte protokoller blir synlige for alle aksjon\xE6rer.</p></div>
<div class="motegruppe"><div class="motegruppe-navn">Styret</div><div class="filter">${zt.filter(([r])=>r==="styre").map(n).join("")}</div><p class="dempet">Ses bare av styret og daglig leder.</p></div></nav>`},os=e=>[...new Set((e.roller??[]).filter(t=>t.type==="styreleder"||t.type==="styremedlem").map(t=>t.navn))];function _t(e,t,n,r){return{selskap:{navn:t.navn,orgnr:t.orgnr,antall_aksjer:t.antall_aksjer},roller:t.roller??[],eiere:(n?.eiere??[]).map(l=>({navn:l.navn,antall:Number(l.antall)})),mote:{nummer:/^\d+$/.test(e.nummer??"")?Number(e.nummer):void 0,dato:e.dato||void 0,klokkeslett:e.klokkeslett||void 0,sted:e.sted||void 0,moteleder:e.moteleder||void 0,medundertegner:e.medundertegner||void 0,innkalt_dato:e.innkalt_dato||void 0,til_stede:Ut(e.til_stede),krevd_av:e.krevd_av||void 0,enstemmig:e.enstemmig==="ja"},saker:Rt(e.saker),idag:r}}function ft(e,t={}){return e.kan_redigere?`<section aria-label="AI-tolker"><div class="kort slipp" data-slipp>
<div><h2>Har du et referat eller notater?</h2><p class="morkdempet">Slipp filen her, s\xE5 foresl\xE5r portalen m\xF8tetype, dato, deltakere, saker og vedtak. Du kontrollerer og retter f\xF8r protokollen lages.</p></div>
<div class="slipp-valg"><label class="knapp sekundar filknapp">Velg fil<input type="file" data-tolk accept=".pdf,.docx,.txt,.md,image/jpeg,image/png,image/webp,image/gif"></label>
<span class="dempet">PDF, Word, tekst eller bilde. H\xF8yst 8 MB.</span></div>
${t.status==="leser"?'<p role="status"><strong>Leser dokumentet \u2026</strong> Det tar vanligvis under et halvt minutt.</p>':""}
${t.feil?`<p class="${t.kode?"varsel-info":"varsel-feil"}" role="alert">${s(t.feil)}</p>${t.kode==="testversjon"?'<p><button class="knapp sekundar" type="button" data-tolk-eksempel>Vis et eksempel p\xE5 forslaget</button></p>':""}`:""}
<p class="dempet fot">Dokumentet sendes til Claude fra Anthropic for tolkning. Portalen lagrer det ikke. Slipp ikke dokumenter med f\xF8dselsnummer eller helseopplysninger.</p>
</div></section>`:""}var mt=(e={})=>e.fra?`<div class="varsel-info" role="status"><p><strong>${e.eksempel?"Eksempel p\xE5 forslag. Ikke lest fra et dokument.":`Forslag lest fra ${s(e.fra)}.`}</strong> Kontroller hvert felt. Tolkeren kan ta feil, og det den ikke fant, st\xE5r tomt.</p>${e.usikkert?.length?`<p>Tolkeren er usikker p\xE5 dette:</p><ul>${e.usikkert.map(t=>`<li>${s(t)}</li>`).join("")}</ul>`:""}</div>`:"",mn=(e,t,n,r,l)=>t?`${t.varsler.length?`<section><h2>Dette b\xF8r du se p\xE5</h2><ul class="kontroller">${t.varsler.map(a=>`<li><span class="kontroll-merke nei" aria-hidden="true">!</span><div><div class="mangeltekst">${s(a)}</div></div></li>`).join("")}</ul></section>`:""}
<p class="morkdempet">${t.siste_innkalling?`Innkallingen b\xF8r v\xE6re sendt senest ${s(y(t.siste_innkalling))}. `:""}${s(Ot)}</p>
${He("Utkast til innkalling",t.innkalling)}
${He("Utkast til protokoll",t.protokoll,r?ut(n,t.protokoll,!0):`<p class="dempet fot">${s(l)}</p>`)}`:"",cn=(e,t)=>`<label class="felt"><span>Saker, \xE9n per linje. Skriv vedtaket etter kolon.</span><textarea name="saker" rows="5" placeholder="${s(t)}">${e("saker")}</textarea></label>`,vn=e=>`<label class="felt"><span>Var vedtakene enstemmige?</span><select name="enstemmig"><option value="nei">Ikke avklart</option><option value="ja"${e.enstemmig==="ja"?" selected":""}>Ja</option></select></label>`,hn=e=>e.innspill.map(t=>`Eventuelt \u2013 ${t.tekst.replace(/\s*:\s*/g," \u2013 ")} (meldt av ${t.fra}):`),ds=["Januar","Februar","Mars","April","Mai","Juni","Juli","August","September","Oktober","November","Desember"],tt={styremote:"Styrem\xF8te",generalforsamling:"Generalforsamling"},bn=e=>String(e).replace(":",".");function ps(e,t){let n=Number(String(t).slice(0,4)),r=e.moter.filter(o=>String(o.dato).startsWith(String(n))),l=Gt({aar:n,antallEiere:e.antall_eiere,moter:e.moter,idag:t}),a=(o,p)=>o.filter(d=>Number(String(d.dato).slice(5,7))===p).sort((d,k)=>String(d.dato).localeCompare(String(k.dato))),i=o=>`${Number(String(o).slice(8,10))}.`,u=e.antall_eiere===1?"Selskapet har \xE9n eier. Forslaget er ett styrem\xF8te og ordin\xE6r generalforsamling i \xE5ret.":e.antall_eiere>1?`Selskapet har ${e.antall_eiere} eiere. Forslaget er fire styrem\xF8ter, ett per kvartal og ingen i juli og august, og ordin\xE6r generalforsamling i juni med styrem\xF8te i forkant.`:"Aksjeeierboken er ikke f\xF8rt. Forslaget forutsetter flere eiere: fire styrem\xF8ter og ordin\xE6r generalforsamling.";return`<section><h2>M\xF8tekalender ${n}</h2>
<p class="dempet">${s(u)} Ordin\xE6r generalforsamling m\xE5 holdes innen 30. juni.</p>
<ol class="arskal" aria-label="M\xF8tekalender ${n}">${ds.map((o,p)=>{let d=p+1,k=a(r,d),_=a(l,d),f=Number(String(t).slice(5,7))===d;return`<li class="arsmnd${f?" naa":""}${d===7||d===8?" ferie":""}"><div class="arsmnd-navn">${o}${f?' <span class="skjult">(denne m\xE5neden)</span>':""}</div>
${k.map(g=>`<div class="arsmote ${g.slag==="generalforsamling"?"gf":"styre"}${g.kommende?"":" holdt"}"><strong>${i(g.dato)}</strong> ${s(tt[g.slag])}<span class="dempet"> kl. ${s(bn(g.klokkeslett))}</span></div>`).join("")}
${_.map(g=>`<div class="arsmote forslag ${g.slag==="generalforsamling"?"gf":"styre"}"><strong>${i(g.dato)}</strong> ${s(tt[g.slag])}<span class="dempet"> forslag</span></div>`).join("")}
${d===6?'<div class="arsfrist">Frist for generalforsamling 30.</div>':""}${d===7?'<div class="dempet arsferie">Sommerferie</div>':""}</li>`}).join("")}</ol>
<p class="arsforklaring"><span class="arsmote styre">Styrem\xF8te</span><span class="arsmote gf">Generalforsamling</span><span class="arsmote forslag styre">Forslag, ikke satt opp</span></p>
${l.length?`<div class="kort rull"><table class="t" style="min-width: 720px">
<thead><tr><th scope="col" style="width: 24%">Forslag</th><th scope="col" style="width: 20%">M\xF8te</th><th scope="col" style="width: 40%">Hovedsak</th><th scope="col" style="width: 16%"><span class="skjult">Handling</span></th></tr></thead>
<tbody>${l.map(o=>`<tr><th scope="row">${s(y(o.dato))}<div class="dempet">tirsdag kl. ${s(o.klokkeslett)}</div></th><td>${s(tt[o.slag])}</td><td>${s(o.tema)}</td><td>${e.kan_planlegge?`<button type="button" class="knapp sekundar" data-sett-opp="${s(o.slag)}|${s(o.dato)}|${s(o.klokkeslett)}">Sett opp</button>`:""}</td></tr>`).join("")}</tbody></table></div>
${e.kan_planlegge?`<p><button type="button" class="knapp primar" data-sett-opp-alle="${s(l.map(o=>`${o.slag}|${o.dato}|${o.klokkeslett}`).join(","))}">Sett opp alle ${l.length} forslagene</button> <span class="dempet">Dato og sted kan du endre ved \xE5 avlyse og sette opp p\xE5 nytt.</span></p>`:'<p class="dempet fot">Styreleder eller daglig leder setter opp m\xF8tene.</p>'}`:`<p class="dempet fot">Alle m\xF8tene i forslaget for ${n} er satt opp eller passert.</p>`}
</section>`}function ks(e,t,n="nyeste"){if(!t)return"";let r=t.dokumenter.filter(i=>i.organ==="styre").sort((i,u)=>(n==="eldste"?1:-1)*String(i.dato).localeCompare(String(u.dato))),l=[...new Set(r.map(i=>String(i.dato).slice(0,4)))],a=`#/selskap/${s(e.id)}`;return`<section><h2>Tidligere styrem\xF8ter</h2>
${r.length?`<nav class="filter" aria-label="Rekkef\xF8lge">${[["nyeste","Nyeste f\xF8rst"],["eldste","Eldste f\xF8rst"]].map(([i,u])=>`<button type="button" class="filterknapp" data-sorter-moter="${i}" aria-pressed="${i===n}">${u}</button>`).join("")}<a class="filterlenke" href="${a}/arkiv/styre">\xC5pne i arkivet</a></nav>
${l.map(i=>`<h3>${s(i)}</h3><div class="kort"><ul class="tidslinje">${r.filter(u=>String(u.dato).startsWith(i)).map(u=>`<li>
<div class="tidslinje-dato">${s(y(u.dato,!1))}</div>
<div class="tidslinje-tekst"><a href="${a}/arkiv/dok/${s(u.id)}">${s(u.tittel)}</a><div class="dempet">${s(In(u))}</div></div>
<div class="tidslinje-merke">${u.kilde==="opplastet"?F("Lastet opp","noytral"):F(...Ee[u.status])}</div></li>`).join("")}</ul></div>`).join("")}`:'<div class="kort tomt"><p>Ingen styreprotokoller ligger i arkivet enn\xE5.</p><p class="dempet">Protokoller du lager under, havner her.</p></div>'}
<p class="dempet fot"><a href="${a}/arkiv/styre">Last opp eldre styreprotokoller i arkivet</a>. AI-tolkeren kan lese filen og foresl\xE5 m\xF8tedato og tittel, s\xE5 de havner riktig i rekkef\xF8lgen.</p></section>`}function us(e,t){if(!e)return"";let n=a=>`<article class="kort motekort"><div class="motehode"><div><h3>${a.slag==="generalforsamling"?"Generalforsamling ":""}${s(y(a.dato))} kl. ${s(bn(a.klokkeslett))}</h3><p class="dempet">${s(a.sted??"Sted er ikke satt")}</p></div>
<div class="moteknapper">${a.slag==="styremote"?`<button type="button" class="knapp sekundar" data-bruk-mote="${s(a.id)}">Bruk i innkalling og protokoll</button>`:""}${e.kan_planlegge&&a.kan_avlyses?`<button type="button" class="lenkeknapp" data-avlys-mote="${s(a.id)}">Avlys</button>`:""}</div></div>
${a.slag!=="styremote"?"":`<h4>Eventuelt</h4>
${a.innspill.length?`<ul class="innspill">${a.innspill.map(i=>`<li><div>${s(i.tekst)}</div><div class="dempet">${s(i.fra)}, ${s(y(String(i.opprettet).slice(0,10)))}${i.mitt&&a.apent?` <button type="button" class="lenkeknapp" data-trekk-innspill="${s(i.id)}">Trekk</button>`:""}</div></li>`).join("")}</ul>`:'<p class="dempet">Ingen har meldt saker enn\xE5.</p>'}
${a.apent?`<form class="invrad" data-skjema="innspill"><input type="hidden" name="mote" value="${s(a.id)}"><label><span class="skjult">Sak til Eventuelt</span><input name="tekst" required maxlength="1000" autocomplete="off" placeholder="Meld en sak til Eventuelt"></label><button class="knapp sekundar" type="submit">Meld inn</button></form>
<p class="dempet fot">Alle i styret og daglig leder kan melde saker helt fram til m\xF8tet starter.</p>`:'<p class="dempet fot">M\xF8tet har startet. Innspill kan ikke meldes inn lenger.</p>'}`}</article>`,r=e.moter.filter(a=>a.kommende),l=e.moter.filter(a=>!a.kommende&&a.slag==="styremote").slice(-2);return`<section><h2>Kommende m\xF8ter</h2>
${t?`<p class="alvor" role="alert">${s(t)}</p>`:""}
${r.length?r.map(n).join(""):'<div class="kort tomt"><p>Ingen m\xF8ter er satt opp. Bruk forslagene i kalenderen over, eller sett opp et m\xF8te selv.</p></div>'}
${e.kan_planlegge?'<details class="kort"><summary>Sett opp et m\xF8te med egen dato</summary><form class="skjema" data-skjema="planlegg-mote" style="max-width: 560px"><label class="felt"><span>M\xF8te</span><select name="slag"><option value="styremote">Styrem\xF8te</option><option value="generalforsamling">Generalforsamling</option></select></label><div class="feltrad"><label class="felt"><span>M\xF8tedato</span><input name="dato" type="date" required></label><label class="felt smalt"><span>Klokkeslett</span><input name="klokkeslett" required placeholder="10.00" autocomplete="off"></label></div><label class="felt"><span>M\xF8tested</span><input name="sted" autocomplete="off"></label><button class="knapp sekundar" type="submit">Sett opp m\xF8tet</button></form></details>':'<p class="dempet fot">Styreleder eller daglig leder setter opp m\xF8tene.</p>'}
${l.length?`<h3>Nylig avholdt</h3>${l.map(n).join("")}`:""}</section>`}function yn({meg:e,o:t,felt:n={},res:r=null,tolker:l={},plan:a=null,planFeil:i=null,arkiv:u=null,sorter:o="nyeste",idag:p=new Date().toISOString().slice(0,10)}){let d=(_,f="")=>s(n[_]??f),k=(t.roller??[]).find(_=>_.type==="styreleder")?.navn??"";return`${E()}${H(e,G(t),"M\xF8ter og protokoller")}<main class="innhold">
<div class="tittelrad"><div><h1>Styrem\xF8te</h1><p class="dempet">${s(t.navn)}. Portalen skriver innkalling og protokoll fra styret i Br\xF8nn\xF8ysund og det du fyller inn.</p></div></div>
${gt(t,"styre")}
${a?ps(a,p):""}${us(a,i)}
${a?ks(t,u,o):""}${ft(t,l)}${mt(l)}
<section id="moteskjema"><h2>Innkalling og protokoll</h2><form class="skjema kort" data-skjema="styremote"><fieldset><legend>M\xF8tet</legend>
<div class="feltrad"><label class="felt smalt"><span>M\xF8te nr.</span><input name="nummer" inputmode="numeric" value="${d("nummer")}" autocomplete="off"></label><label class="felt"><span>M\xF8tedato</span><input name="dato" type="date" value="${d("dato")}"></label><label class="felt smalt"><span>Klokkeslett</span><input name="klokkeslett" value="${d("klokkeslett")}" placeholder="10.00" autocomplete="off"></label></div>
<label class="felt"><span>M\xF8tested</span><input name="sted" value="${d("sted")}" autocomplete="off"></label>
<div class="feltrad"><label class="felt"><span>M\xF8teleder</span><input name="moteleder" value="${d("moteleder",k)}" autocomplete="off"></label><label class="felt"><span>Dato innkallingen sendes</span><input name="innkalt_dato" type="date" value="${d("innkalt_dato")}"></label></div>
<label class="felt"><span>Til stede, med komma mellom navnene</span><input name="til_stede" value="${d("til_stede",os(t).join(", "))}" autocomplete="off"></label>
${cn(d,"Budsjett 2027: Budsjettet ble vedtatt slik det ble lagt fram.")}
${vn(n)}
<p class="dempet">Styremedlemmene hentes fra Br\xF8nn\xF8ysund. De som st\xE5r som til stede, f\xF8res opp som signatarer i protokollen.</p>
<div><button class="knapp primar">Lag innkalling og protokoll</button></div></fieldset></form></section>
${mn(t,r,"styre-protokoll",t.i_styret,"Bare styret kan lagre styreprotokoller.")}
</main>`}function jn({meg:e,o:t,felt:n={},res:r=null,tolker:l={}}){let a=(u,o="")=>s(n[u]??o),i=(t.roller??[]).find(u=>u.type==="styreleder")?.navn??"";return`${E()}${H(e,G(t),"M\xF8ter og protokoller")}<main class="innhold">
<div class="tittelrad"><div><h1>Ekstraordin\xE6r generalforsamling</h1><p class="dempet">${s(t.navn)}. Portalen skriver innkalling og protokoll fra selskapets opplysninger og aksjeeierboken.</p></div></div>
${gt(t,"eogf")}
${ft(t,l)}${mt(l)}
<section><form class="skjema kort" data-skjema="eogf"><fieldset><legend>M\xF8tet</legend>
<div class="feltrad"><label class="felt"><span>M\xF8tedato</span><input name="dato" type="date" value="${a("dato")}"></label><label class="felt smalt"><span>Klokkeslett</span><input name="klokkeslett" value="${a("klokkeslett")}" placeholder="10.00" autocomplete="off"></label><label class="felt"><span>Dato innkallingen sendes</span><input name="innkalt_dato" type="date" value="${a("innkalt_dato")}"></label></div>
<label class="felt"><span>M\xF8tested</span><input name="sted" value="${a("sted")}" autocomplete="off"></label>
<div class="feltrad"><label class="felt"><span>M\xF8teleder</span><input name="moteleder" value="${a("moteleder",i)}" autocomplete="off"></label><label class="felt"><span>Undertegner sammen med m\xF8teleder</span><input name="medundertegner" value="${a("medundertegner")}" autocomplete="off"></label></div>
<label class="felt"><span>Krevd av (kan st\xE5 tomt)</span><input name="krevd_av" value="${a("krevd_av")}" autocomplete="off"></label>
${cn(a,"Valg av nytt styremedlem: Kari Hansen ble valgt som styremedlem.")}
${vn(n)}
<p class="dempet">Aksjeeierne hentes fra aksjeeierboken.</p>
<div><button class="knapp primar">Lag innkalling og protokoll</button></div></fieldset></form></section>
${mn(t,r,"eogf-protokoll",t.kan_redigere,"Du har ikke myndighet til \xE5 lagre dokumenter for selskapet.")}
</main>`}var Yt=(e,t)=>!!t?.navn&&String(e?.innhold??"").includes(`${t.navn}   Signatur:`),Ee={utkast:["Utkast","noytral"],til_signering:["Til signering","venter"],signert:["Signert","ok"],arkivert:["Arkivert","noytral"]},$e=e=>e?`${y(String(e).slice(0,10))} kl. ${new Date(e).toLocaleTimeString("nb-NO",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Oslo"}).replace(":",".")}`:"",$n=e=>`${e.signatarer.filter(t=>t.signert_tid).length} av ${e.signatarer.length}`,wn='<p class="dempet">Testsignering. BankID er ikke koblet p\xE5, s\xE5 signaturen er en registrering i portalen og ikke en elektronisk signatur.</p>',gs=[["Avtaler og andre dokumenter",e=>e.organ==="avtale"||e.organ==="selskap"||!e.organ],["Styret",e=>e.organ==="styre"],["Generalforsamlingen",e=>e.organ==="generalforsamling"||e.organ==="ekstraordinaer_generalforsamling"]],it={avtale:"Avtale",arbeidsavtale:"Arbeidsavtale",dokument:"Annet dokument"};function _s(e,t,n={}){if(!t.kan_redigere)return"";let r=l=>s(n.felt?.[l]??"");return`<section><details class="kort"${n.feil||n.apen?" open":""}><summary>Nytt dokument til signering</summary>
<form class="skjema" data-skjema="nytt-dokument"><p class="morkdempet">For avtaler, arbeidsavtaler og andre dokumenter som ikke h\xF8rer til styret eller generalforsamlingen. Dokumentet ses bare av deg og dem som skal signere.</p>
${n.feil?`<p class="varsel-feil" role="alert">${s(n.feil)}</p>`:""}
<div class="feltrad"><label class="felt"><span>Tittel</span><input name="tittel" value="${r("tittel")}" required maxlength="160" autocomplete="off" placeholder="Arbeidsavtale, Kari Hansen"></label>
<label class="felt smalt"><span>Slag</span><select name="slag">${Object.entries(it).map(([l,a])=>`<option value="${l}"${n.felt?.slag===l?" selected":""}>${a}</option>`).join("")}</select></label></div>
<label class="felt"><span>Teksten som skal signeres</span><textarea name="innhold" rows="12" required placeholder="Lim inn hele teksten her.">${r("innhold")}</textarea></label>
<p class="dempet">P\xE5 neste side velger du hvem som skal signere, ogs\xE5 personer uten rolle i selskapet. Teksten l\xE5ses n\xE5r dokumentet sendes.</p>
<div><button class="knapp primar">Lagre og velg hvem som skal signere</button></div></form></details></section>`}function fs(e,t,{o:n,base:r,kanPurre:l}){if(e.signert_tid)return`<li class="signatar signert"><span class="signmerke" aria-hidden="true">\u2713</span><span><span class="signnavn">${s(e.navn)}</span><span class="signnar">Signert ${s(y(String(e.signert_tid).slice(0,10)))}</span></span></li>`;let a=l&&!e.meg?ms(e,t,n,r):null;return`<li class="signatar venter"><span class="signmerke" aria-hidden="true">\u2026</span><span><span class="signnavn">${s(e.navn)}</span><span class="signnar">${t.status==="til_signering"?"Har ikke signert":"Skal signere"}</span></span>${a?`<a class="purr" href="${s(a.href)}" aria-label="Purr p\xE5 ${s(e.navn)}">Purr</a>`:""}</li>`}function ms(e,t,n,r){let a=`Hei ${String(e.navn).split(" ")[0]}. \xAB${t.tittel}\xBB for ${n.navn} venter p\xE5 din signatur i Styrbord: ${r}#/signer/${t.id}`;return e.epost?{kanal:"epost",href:`mailto:${encodeURIComponent(e.epost)}?subject=${encodeURIComponent(`Venter p\xE5 din signatur: ${t.tittel}`)}&body=${encodeURIComponent(a)}`}:e.mobil?{kanal:"sms",href:`sms:${encodeURIComponent(e.mobil)}?&body=${encodeURIComponent(a)}`}:{kanal:"epost",href:`mailto:?subject=${encodeURIComponent(`Venter p\xE5 din signatur: ${t.tittel}`)}&body=${encodeURIComponent(a)}`}}function xn({meg:e,o:t,liste:n,ny:r={},base:l=""}){let a={...n,dokumenter:n.dokumenter.filter(o=>o.status!=="arkivert")},i=a.dokumenter.filter(o=>o.min_tur),u=o=>`<ul class="signliste">${o.map(p=>{let d=p.status==="til_signering";return`<li class="signrad"><div class="signtopp"><div><a class="signtittel" href="#/selskap/${s(t.id)}/signering/${s(p.id)}">${s(p.tittel)}</a>${it[p.type]&&p.type!=="dokument"?`<div class="dempet">${it[p.type]}</div>`:""}</div><div class="signstatus">${F(...Ee[p.status])}<div class="dempet">Opprettet ${s(y(String(p.opprettet).slice(0,10)))}</div></div></div>
${p.signatarer.length||p.inviterte?.length?`<ul class="signatarer" aria-label="${s($n(p))} har signert">${p.signatarer.map(k=>fs(k,p,{o:t,base:l,kanPurre:a.kan_purre&&d})).join("")}${(p.inviterte??[]).map(k=>`<li class="signatar venter"><span class="signmerke" aria-hidden="true">\u2026</span><span><span class="signnavn">${s(k)}</span><span class="signnar">Har ikke logget inn enn\xE5</span></span></li>`).join("")}</ul>`:""}</li>`}).join("")}</ul>`;return`${E()}${H(e,G(t),"Signering")}<main class="innhold">
<div class="tittelrad"><div><h1>Signering</h1><p class="dempet">${s(t.navn)}. Alt som skal signeres, samlet: avtaler, styrets protokoller og generalforsamlingens.</p></div></div>
${i.length?`<section><div class="kort tomt"><p><strong>${s(K(i.length,"dokument venter","dokumenter venter"))} p\xE5 din signatur.</strong></p>${i.map(o=>`<p><a href="#/selskap/${s(t.id)}/signering/${s(o.id)}">${s(o.tittel)}</a></p>`).join("")}</div></section>`:""}
${_s(t,a,r)}
${a.dokumenter.length?gs.map(([o,p])=>{let d=a.dokumenter.filter(p);return d.length?`<section><h2>${o}</h2>${u(d)}</section>`:""}).join(""):`<section><div class="kort tomt"><p>Ingen dokumenter enn\xE5.</p><p class="dempet">Protokoller lages under <a href="#/selskap/${s(t.id)}/moter">M\xF8ter og protokoller</a>. Avtaler og andre dokumenter legger du inn over.</p></div></section>`}
</main>`}function cs(e,t){return e?.length?`<section><div class="kort invny" role="status"><h3>Send lenken til ${e.length===1?"den som skal signere":"dem som skal signere"}</h3>
<p>Styrbord sender ikke e-post eller SMS selv enn\xE5. Send hver lenke fra din egen e-post eller telefon. De vises bare n\xE5.</p>
${e.map(n=>{let r=`${t}#/invitasjon/${n.kode}`,l=pn(n,r);return`<div class="lenkerad"><p><strong>${s(n.navn)}</strong></p><p class="invknapper">${l.epost?`<a class="knapp sekundar" href="${s(l.epost)}">\xC5pne e-post til ${s(n.epost)}</a>`:""}${l.sms?`<a class="knapp sekundar" href="${s(l.sms)}">\xC5pne SMS til ${s(n.mobil)}</a>`:""}</p>
<label class="felt"><span>Personlig lenke, gjelder til ${s(y(n.utloper))}</span><input readonly value="${s(r)}" onfocus="this.select()"></label></div>`}).join("")}</div></section>`:""}var Sn=(e,t=[])=>e.signatarer.length||t.length?`<section><h2>Signaturer</h2><div class="kort rull"><table class="t" style="min-width: 520px">
<thead><tr><th scope="col" style="width: 50%">Navn</th><th scope="col" style="width: 50%">Status</th></tr></thead>
<tbody>${e.signatarer.map(n=>`<tr><th scope="row">${s(n.navn)}</th><td>${n.signert_tid?`Signert ${s($e(n.signert_tid))}`:"Venter"}</td></tr>`).join("")}${t.map(n=>`<tr><th scope="row">${s(n)}</th><td>Invitert, har ikke logget inn enn\xE5</td></tr>`).join("")}</tbody></table></div></section>`:"",Ln=(e,t)=>t.status==="til_signering"&&t.min_tur&&t.uendret?`<section><form class="skjema kort" data-skjema="signer" data-dokument="${s(t.id)}" data-sha="${s(t.sha256)}" style="max-width: 640px"><fieldset><legend>Din signatur</legend>
<label class="avkryss"><input type="checkbox" name="lest" value="ja" required><span>Jeg har lest dokumentet og signerer det som ${s(e.navn)}.</span></label>
${wn}<div><button class="knapp primar">Signer</button></div></fieldset></form></section>`:"";function Dn({meg:e,d:t,feil:n=null}){return`${E()}${me(e)}<main class="innhold smal">
<p><a href="#/selskaper">Til forsiden</a></p>
<div class="tittelrad"><div><h1>${s(t.tittel)}</h1><p class="dempet">${s(t.selskap)} \xB7 ${F(...Ee[t.status])}${t.signert_tid?` \xB7 Ferdig signert ${s($e(t.signert_tid))}`:""}</p></div></div>
${n?`<p class="alvor" role="alert">${s(n)}</p>`:""}
${t.uendret?"":'<p class="alvor" role="alert">Teksten er endret etter at dokumentet ble sendt til signering. Det kan ikke signeres.</p>'}
${t.status==="til_signering"&&!t.min_tur?'<p class="varsel-info" role="status">Du har signert. Dokumentet er ferdig n\xE5r alle har signert.</p>':""}
<section><pre class="protokoll kort" tabindex="0" aria-label="Dokumentets tekst">${s(t.innhold)}</pre>
<p class="dempet fot" style="overflow-wrap: anywhere">Fingeravtrykk av teksten (SHA-256): ${s(t.sha256)}</p></section>
${Ln(e,t)}${Sn(t,t.inviterte)}</main>`}function An({meg:e,o:t,d:n,liste:r,feil:l=null,lenker:a=null,base:i=""}){let u=n.signatarer.every(p=>!p.signert_tid),o=r.dokumenter.find(p=>p.id===n.id)?.inviterte??[];return`${E()}${H(e,G(t),"Signering")}<main class="innhold">
<p><a href="#/selskap/${s(t.id)}/signering">Alle dokumenter</a></p>
<div class="tittelrad"><div><h1>${s(n.tittel)}</h1><p class="dempet">${s(t.navn)} \xB7 ${F(...Ee[n.status])}${n.signert_tid?` \xB7 Ferdig signert ${s($e(n.signert_tid))}`:""}</p></div></div>
${l?`<p class="alvor" role="alert">${s(l)}</p>`:""}
${cs(a,i)}${n.uendret?"":'<p class="alvor" role="alert">Teksten er endret etter at dokumentet ble sendt til signering. Det kan ikke signeres.</p>'}
${n.fil?`<section><div class="kort filkort"><p><strong>${s(n.fil.filnavn)}</strong> \xB7 ${s(Fn(n.fil.storrelse))}</p>
<p class="morkdempet">Lastet opp ${s($e(n.fil.lastet_opp))}${n.fil.lastet_opp_av?` av ${s(n.fil.lastet_opp_av)}`:""}. Dokumentet er signert utenfor portalen, og portalen har ikke kontrollert signaturene.</p>
<div><button type="button" class="knapp primar" data-apne-fil="${s(n.id)}">\xC5pne filen</button></div></div>
<p class="dempet fot" style="overflow-wrap: anywhere">Fingeravtrykk av filen (SHA-256): ${s(n.sha256)}</p>
${n.kan_fjerne?`<p><button type="button" class="lenkeknapp" data-fjern-opplastet="${s(n.id)}">Fjern dokumentet fra arkivet</button></p>`:""}</section>`:`<section><pre class="protokoll kort" tabindex="0" aria-label="Dokumentets tekst">${s(n.innhold)}</pre>
<p class="dempet fot" style="overflow-wrap: anywhere">Fingeravtrykk av teksten (SHA-256): ${s(n.sha256)}</p></section>`}
${Sn(n,o)}
${Ln(e,n)}
${n.status==="utkast"&&n.kan_redigere?`<section><form class="skjema kort" data-skjema="send-signering" data-dokument="${s(n.id)}" style="max-width: 640px"><fieldset><legend>Hvem skal signere?</legend>
${r.kan_signere.map(p=>`<label class="avkryss"><input type="checkbox" name="person" value="${s(p.person_id)}"${Yt(n,p)?" checked":""}><span>${s(p.navn)}, ${s((Fe[p.rolle]??p.rolle).toLowerCase())}</span></label>`).join("")}
<p class="dempet">${r.kan_signere.some(p=>Yt(n,p))?"Portalen har krysset av dem som st\xE5r med signaturlinje i dokumentet. Rett hvis det ikke stemmer. ":""}N\xE5r dokumentet er sendt, kan teksten ikke endres.</p>
<h3>Andre som skal signere</h3><p class="dempet">For ansatte, motparter og andre uten rolle i selskapet. De f\xE5r en personlig lenke, logger inn med BankID og ser bare dette dokumentet. Navnet m\xE5 v\xE6re som i BankID.</p>
${[1,2,3].map(p=>`<div class="feltrad"><label class="felt"><span>Fullt navn${p>1?` (${p})`:""}</span><input name="andre_navn" autocomplete="off"></label><label class="felt"><span>E-post eller mobilnummer</span><input name="andre_kontakt" autocomplete="off"></label></div>`).join("")}
<div><button class="knapp primar">Send til signering</button></div></fieldset></form>
<p><button type="button" class="lenkeknapp" data-slett-utkast="${s(n.id)}">Slett utkastet</button></p></section>`:""}
${n.status==="til_signering"&&n.kan_redigere&&u?`<p><button type="button" class="lenkeknapp" data-trekk-signering="${s(n.id)}">Trekk dokumentet tilbake til utkast</button></p>`:""}
</main>`}var ct={styre:"Styret",generalforsamling:"Generalforsamling",ekstraordinaer_generalforsamling:"Ekstraordin\xE6r generalforsamling",selskap:"Selskapet",avtale:"Avtale"},nt={alle:["Alle",()=>!0],gf:["Generalforsamling",e=>e.organ==="generalforsamling"||e.organ==="ekstraordinaer_generalforsamling"],styre:["Styret",e=>e.organ==="styre"],selskap:["Selskapsdokumenter",e=>e.organ==="selskap"],avtaler:["Avtaler",e=>e.organ==="avtale"]};function vs(e){return e.i_styret?"Du ser arkivet som medlem av styret eller daglig leder: alt fra styret og generalforsamlingen, ogs\xE5 utkast. Avtaler ser du bare n\xE5r du er part.":e.fullmakt?"Du ser arkivet som regnskapsbyr\xE5 med fullmakt: generalforsamlingens og selskapets dokumenter. Styrets protokoller er bare for styret.":e.bare_aksjonaer?"Du ser arkivet som aksjon\xE6r: signerte protokoller fra generalforsamlingen og selskapets dokumenter. Styrets protokoller er bare for styret.":"Du ser signerte protokoller fra generalforsamlingen og selskapets dokumenter. Styrets protokoller er bare for styret."}var Ke=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} og ${e.at(-1)}`,In=e=>e.kilde==="opplastet"?"Lastet opp. Signert utenfor portalen.":e.status==="signert"&&e.signatarer.length?`Signert av ${Ke(e.signatarer.map(t=>t.navn))}`:e.status==="signert"||e.status==="arkivert"?"Gjeldende":e.status==="til_signering"?`Til signering, ${$n(e)} har signert`:"Utkast",Fn=e=>e>=1048576?`${(e/1048576).toFixed(1).replace(".",",")} MB`:`${Math.max(1,Math.round(e/1024))} kB`;function En(e){let t={styre:"styre","":"generalforsamling",eogf:"ekstraordinaer_generalforsamling"}[e?.fane];if(!t)return null;let n=e.felt??{},r=/^\d{4}-\d{2}-\d{2}$/.test(n.dato??"")?n.dato:"",l=r.slice(0,4),a=String(n.nummer??"").replace(/[^0-9]/g,"").slice(0,3),i=t==="styre"?`Protokoll fra styrem\xF8te${a?` ${a}${l?`/${l}`:""}`:r?` ${y(r)}`:""}`:t==="generalforsamling"?`Protokoll fra ordin\xE6r generalforsamling${l?` ${l}`:""}`:`Protokoll fra ekstraordin\xE6r generalforsamling${r?` ${y(r)}`:""}`;return{organ:t,motedato:r,tittel:i}}function hs(e,t,n={}){if(!t.kan_redigere)return"";let r=Object.entries(ct).filter(([a])=>a!=="styre"||t.i_styret),l=a=>s(n.felt?.[a]??"");return`<section><details class="kort opplasting"${n.feil||n.apen?" open":""}><summary>Legg inn et eldre dokument</summary>
<form class="skjema" data-skjema="last-opp"><p class="morkdempet">For protokoller og avtaler som er signert p\xE5 papir eller i et annet system. Portalen kan ikke kontrollere signaturene, og dokumentet merkes som lastet opp.</p>
${n.feil?`<p class="varsel-feil" role="alert">${s(n.feil)}</p>`:""}
<label class="felt"><span>Fil (PDF, JPEG eller PNG, h\xF8yst 5 MB)</span><input type="file" name="fil" accept=".pdf,image/jpeg,image/png" required></label>
<div class="tolkrad"><button type="button" class="knapp sekundar" data-tolk-opplasting>Foresl\xE5 organ, dato og tittel med AI</button><span class="dempet" data-tolk-status role="status">Dokumentet sendes da til Claude fra Anthropic. Portalen lagrer ikke det som sendes.</span></div>
<div class="feltrad"><label class="felt"><span>H\xF8rer til</span><select name="organ" required><option value="">Velg</option>${r.map(([a,i])=>`<option value="${s(a)}"${n.felt?.organ===a?" selected":""}>${s(i)}</option>`).join("")}</select></label>
<label class="felt"><span>M\xF8tedato eller dokumentets dato</span><input type="date" name="motedato" value="${l("motedato")}" required></label></div>
<label class="felt"><span>Tittel</span><input name="tittel" value="${l("tittel")}" placeholder="Protokoll fra ordin\xE6r generalforsamling 2024" autocomplete="off" required></label>
<p class="dempet">Organet avgj\xF8r hvem som f\xE5r se dokumentet. Protokoller fra generalforsamlingen blir synlige for aksjon\xE6rene med en gang. ${t.i_styret?"Styredokumenter ses bare av styret og daglig leder. ":""}En avtale ses forel\xF8pig bare av den som laster den opp.</p>
<div><button class="knapp primar"${n.status==="laster"?" disabled":""}>${n.status==="laster"?"Laster opp \u2026":"Last opp til arkivet"}</button></div></form></details></section>`}function qn({meg:e,o:t,a:n,fane:r="alle",opp:l={}}){let a=nt[r]?r:"alle",i=Object.entries(nt).filter(([d,[,k]])=>d==="alle"||n.dokumenter.some(k)||d==="styre"&&n.i_styret||d==="gf"),u=n.dokumenter.filter(nt[a][1]),o=[...new Set(u.map(d=>String(d.dato).slice(0,4)))],p=`#/selskap/${s(t.id)}/arkiv`;return`${E()}${H(e,G(t),"Arkiv")}<main class="innhold">
<div class="tittelrad"><div><h1>Arkiv</h1><p class="dempet">${s(t.navn)}. Protokoller og dokumenter, sortert etter organ og \xE5r.</p></div></div>
<p class="morkdempet">${s(vs(n))}</p>
<nav class="filter" aria-label="Organ">${i.map(([d,[k,_]])=>`<a class="filterknapp" href="${p}${d==="alle"?"":"/"+d}"${d===a?' aria-current="page"':""}>${s(k)} (${n.dokumenter.filter(_).length})</a>`).join("")}</nav>
${hs(t,n,l)}
${u.length?o.map(d=>`<section><h2>${s(d)}</h2><div class="kort"><ul class="tidslinje">${u.filter(k=>String(k.dato).startsWith(d)).map(k=>`<li>
<div class="tidslinje-dato">${s(y(k.dato,!1))}</div>
<div class="tidslinje-tekst"><a href="${p}/dok/${s(k.id)}">${s(k.tittel)}</a><div class="dempet">${s(In(k))}</div></div>
<div class="tidslinje-merke">${F(ct[k.organ]??k.organ,k.organ==="styre"?"ok":"noytral")}</div></li>`).join("")}</ul></div></section>`).join(""):`<div class="kort tomt"><p>${n.dokumenter.length?"Ingen dokumenter under dette organet.":"Det ligger ingen dokumenter i arkivet som du har innsyn i."}</p>${n.kan_redigere?`<p><a href="#/selskap/${s(t.id)}/moter">Lag protokoll for ordin\xE6r generalforsamling</a></p>`:""}</div>`}
</main>`}function Tn({meg:e,o:t,a:n,d:r}){return`${E()}${H(e,G(t),"Arkiv")}<main class="innhold">
<p><a href="#/selskap/${s(t.id)}/arkiv">Hele arkivet</a></p>
<div class="tittelrad"><div><h1>${s(r.tittel)}</h1><p class="dempet">${s(t.navn)} \xB7 ${F(ct[r.organ]??r.organ,r.organ==="styre"?"ok":"noytral")} ${r.kilde==="opplastet"?F("Lastet opp","noytral"):F(...Ee[r.status])}${r.motedato?` \xB7 ${s(y(r.motedato))}`:""}</p></div></div>
${r.uendret?"":'<p class="alvor" role="alert">Teksten stemmer ikke med fingeravtrykket fra signeringen.</p>'}
${r.fil?`<section><div class="kort filkort"><p><strong>${s(r.fil.filnavn)}</strong> \xB7 ${s(Fn(r.fil.storrelse))}</p>
<p class="morkdempet">Lastet opp ${s($e(r.fil.lastet_opp))}${r.fil.lastet_opp_av?` av ${s(r.fil.lastet_opp_av)}`:""}. Dokumentet er signert utenfor portalen, og portalen har ikke kontrollert signaturene.</p>
<div><button type="button" class="knapp primar" data-apne-fil="${s(r.id)}">\xC5pne filen</button></div></div>
<p class="dempet fot" style="overflow-wrap: anywhere">Fingeravtrykk av filen (SHA-256): ${s(r.sha256)}</p>
${r.kan_fjerne?`<p><button type="button" class="lenkeknapp" data-fjern-opplastet="${s(r.id)}">Fjern dokumentet fra arkivet</button></p>`:""}</section>`:`<section><pre class="protokoll kort" tabindex="0" aria-label="Dokumentets tekst">${s(r.innhold)}</pre>
<p class="dempet fot" style="overflow-wrap: anywhere">Fingeravtrykk av teksten (SHA-256): ${s(r.sha256)}</p></section>`}
${r.signatarer.length?`<section><h2>Signaturer</h2><div class="kort rull"><table class="t" style="min-width: 520px">
<thead><tr><th scope="col" style="width: 50%">Navn</th><th scope="col" style="width: 50%">Status</th></tr></thead>
<tbody>${r.signatarer.map(l=>`<tr><th scope="row">${s(l.navn)}</th><td>${l.signert_tid?`Signert ${s($e(l.signert_tid))}`:"Venter"}</td></tr>`).join("")}</tbody></table></div>${wn}</section>`:""}
${r.status!=="signert"&&r.kilde!=="opplastet"&&!n.bare_aksjonaer?`<p><a href="#/selskap/${s(t.id)}/signering/${s(r.id)}">\xC5pne i Signering</a></p>`:""}
</main>`}var fe=216,Ve=72,rt=28,Jt=76;function bs({meg:e,selskaper:t,kart:n}){let r=new Map([["meg",{id:"meg",navn:e.navn,type:"meg"}]]);for(let p of t)r.set(p.id,{id:p.id,navn:p.navn,type:"selskap",s:p});let l=[];for(let p of n.eierskap){if(!r.has(p.selskap_id))continue;let d=p.meg?"meg":p.eier_selskap_id;d||(d=`u:${p.eier_orgnr}`,r.has(d)||r.set(d,{id:d,navn:p.eier_navn,type:"utenfor",orgnr:p.eier_orgnr})),r.has(d)&&d!==p.selskap_id&&l.push({fra:d,til:p.selskap_id,andel:Number(p.andel)})}for(let p of r.values())p.type==="selskap"&&!l.some(d=>d.til===p.id)&&l.push({fra:"meg",til:p.id,rolle:!0});let a=new Map([...r.keys()].map(p=>[p,p==="meg"?0:1]));for(let p=0;p<r.size;p++){let d=!1;for(let k of l)a.get(k.til)<a.get(k.fra)+1&&a.get(k.fra)+1<=r.size&&(a.set(k.til,a.get(k.fra)+1),d=!0);if(!d)break}let i=[];for(let[p,d]of a)(i[d]??=[]).push(r.get(p));let u=i.filter(Boolean);for(let p of u)p.sort((d,k)=>d.navn.localeCompare(k.navn,"nb"));let o=Math.max(...u.map(p=>p.length*fe+(p.length-1)*rt))+2;return u.forEach((p,d)=>{let k=(o-(p.length*fe+(p.length-1)*rt))/2;p.forEach((_,f)=>{_.x=k+f*(fe+rt),_.y=1+d*(Ve+Jt)})}),{noder:[...r.values()],kanter:l,bredde:o,hoyde:u.length*Ve+(u.length-1)*Jt+2}}var Wt=(e,t)=>e.length>t?e.slice(0,t-1).trimEnd()+"\u2026":e,Ge=e=>`${String(e).replace(/\.0$/,"").replace(".",",")} %`;function Bn({meg:e,selskaper:t,kart:n,valgt:r=null}){let l=bs({meg:e,selskaper:t,kart:n}),a=o=>l.noder.find(p=>p.id===o),i=l.kanter.map(o=>{let[p,d]=[a(o.fra),a(o.til)],[k,_,f,g]=[p.x+fe/2,p.y+Ve,d.x+fe/2,d.y],c=(_+g)/2;return`<path d="M${k} ${_} C${k} ${c} ${f} ${c} ${f} ${g}" fill="none" stroke="${o.rolle?"#8A8D93":"#1A3A6B"}" stroke-width="1.5"${o.rolle?' stroke-dasharray="5 5"':""}></path>${o.rolle?"":`<g><rect x="${(k+f)/2-30}" y="${c-12}" width="60" height="24" rx="4" fill="#F4F4F1"></rect><text x="${(k+f)/2}" y="${c+5}" text-anchor="middle" class="kart-andel">${s(Ge(o.andel))}</text></g>`}`}).join(""),u=l.noder.map(o=>{let p=o.type==="meg"?"Deg":o.type==="utenfor"?"Ikke i portalen":Ce(o.s)||"Innsyn",d=o.type==="selskap"?kt(o.s):null,k=d&&d[1]!=="ok"&&d[1]!=="noytral"?`<circle cx="${fe-16}" cy="16" r="5" fill="${d[1]==="feil"?"#B3261E":"#B98900"}"><title>${s(d[0])}</title></circle>`:"",_=`<rect width="${fe}" height="${Ve}" rx="6" class="kart-boks kart-${o.type}${r&&r.id===o.id?" valgt":""}"></rect>
<text x="16" y="30" class="kart-navn${o.type==="meg"?" lys":""}">${s(Wt(o.navn,24))}</text><text x="16" y="52" class="kart-under${o.type==="meg"?" lys":""}">${s(Wt(p,30))}</text>${k}`;return o.type==="selskap"?`<a href="#/kart/${s(o.id)}" aria-label="${s(o.navn)}, ${s(p)}. Vis selskapskortet."${r&&r.id===o.id?' aria-current="true"':""}><g transform="translate(${o.x} ${o.y})">${_}</g></a>`:`<g transform="translate(${o.x} ${o.y})">${_}</g>`}).join("");return`${E()}${me(e)}<main class="innhold">
<p><a href="#/selskaper">Mine selskaper</a></p>
<div class="tittelrad"><div><h1>Konsernkart</h1><p class="dempet">Selskapene du er involvert i, ordnet etter hvem som eier hva. Trykk p\xE5 et selskap for \xE5 se selskapskortet.</p></div></div>
${t.length?`<section><div class="kort rull kartflate"><svg viewBox="0 0 ${l.bredde} ${l.hoyde}" width="${l.bredde}" height="${l.hoyde}" role="group" aria-label="Konsernkart">${i}${u}</svg></div>
<p class="dempet fot">Hel linje viser eierskap fra aksjeeierboken i portalen, med eierandel. Stiplet linje viser at du har en rolle uten at eierskapet st\xE5r i kartet. Andre personers eierandeler vises ikke i kartet.</p></section>`:'<div class="kort tomt"><p>Du har ingen selskaper i portalen enn\xE5.</p></div>'}
${r?js({o:r,s:t.find(o=>o.id===r.id),kart:n,selskaper:t}):""}
</main>`}var Zt={godkjent:["Godkjent","ok",e=>e.avgjort?`Selskapet godkjente Styrbord ${y(e.avgjort.slice(0,10))}.`:""],venter:["Venter p\xE5 godkjenning","venter",()=>"Daglig leder eller styreleder m\xE5 godkjenne Styrbord i Altinn."],avvist:["Avvist i Altinn","feil",()=>"Oppgaver kan ikke sendes f\xF8r selskapet godkjenner."],trukket:["Trukket i Altinn","feil",()=>"Oppgaver kan ikke sendes f\xF8r selskapet godkjenner p\xE5 nytt."],ikke_koblet:["Ikke godkjent enn\xE5","venter",()=>"Oppgaver kan ikke sendes f\xF8r selskapet har godkjent Styrbord i Altinn."]};function ys(e){if(!e)return"";let[t,n,r]=Zt[e.status]??Zt.ikke_koblet;return`${F(t,n)} <span class="dempet">${s(r(e))}</span>`}function js({o:e,s:t,kart:n,selskaper:r}){let[l,a]=kt(t),i=n.eierskap.filter(k=>k.selskap_id===e.id).map(k=>`${k.meg?"Deg":k.eier_navn} ${Ge(k.andel)}`),u=n.andre?.[e.id];u&&i.push(`andre personer ${Ge(u)}`);let o=n.eierskap.filter(k=>k.eier_selskap_id===e.id).map(k=>`${r.find(_=>_.id===k.selskap_id)?.navn??""} ${Ge(k.andel)}`),p=(e.roller??[]).map(k=>`${k.navn}, ${(Fe[k.type]??k.type).toLowerCase()}`),d=(k,_)=>_?`<div><dt>${s(k)}</dt><dd>${_}</dd></div>`:"";return`<section id="selskapskort" aria-label="Selskapskort"><div class="kort selskapskort">
<div class="selskapskort-topp"><div><h2>${s(e.navn)}</h2><p class="dempet">Org.nr. ${s(de(e.orgnr))} \xB7 ${s(Ce(t)||"Innsyn")}</p></div><div>${F(l,a)}</div></div>
<dl class="kortfakta">
${d("Eies av",i.length?s(Ke(i)):t.bare_aksjonaer?"":"Ingen aksjer er f\xF8rt i aksjeeierboken")}
${d("Eier aksjer i",o.length?s(Ke(o)):"")}
${d("Aksjekapital",e.aksjekapital!=null?`${s(C(e.aksjekapital))} kroner fordelt p\xE5 ${s(C(e.antall_aksjer))} aksjer`:"")}
${d("Stiftet",e.stiftelsesdato?s(y(e.stiftelsesdato)):"")}
${d("Styre og ledelse",p.length?s(Ke(p)):"")}
${d("Neste frist",t.neste_frist?s(y(t.neste_frist)):"")}
${d("Altinn",ys(e.altinn))}
</dl>
<div class="selskapskort-knapper">${t.bare_aksjonaer?"":`<a class="knapp primar" href="#/selskap/${s(e.id)}">\xC5pne selskapet</a>`}<a class="knapp ${t.bare_aksjonaer?"primar":"sekundar"}" href="#/selskap/${s(e.id)}/arkiv">Arkiv</a>${t.bare_aksjonaer?"":`<a class="knapp sekundar" href="#/selskap/${s(e.id)}/aksjeeierbok">Aksjeeierbok</a>`}</div>
</div></section>`}var $s={kontroll:["Klar til kontroll","venter"],mangler:["Mangler opplysninger","feil"],ingen:["Ikke laget","feil"],kunde:["Venter p\xE5 kunden","noytral"],bekreftet:["Bekreftet","ok"],levert:["Levert","ok"]},ot={alle:["Alle",()=>!0],deg:["Trenger deg",e=>["kontroll","mangler","ingen"].includes(e.status)],kunde:["Venter p\xE5 kunden",e=>e.status==="kunde"],ferdig:["Bekreftet eller levert",e=>["bekreftet","levert"].includes(e.status)]},Qt=(e,t)=>e.filter((ot[t]??ot.alle)[1]);function Mn({meg:e,klienter:t,filter:n="alle",valgt:r=[],resultat:l=null}){let a=t[0]?.byra??e.byra?.[0]?.navn??"",i=t.map(_=>_.frist).filter(Boolean).sort()[0],u=_=>Qt(t,_).length,o=t.filter(_=>_.status==="kontroll").map(_=>_.forslag_id),p=r.filter(_=>o.includes(_)).length,d=Qt(t,n),k=l?`<div class="kort resultat" role="status">${l.map(_=>`<p>${_.utfall==="bekreftet"?`<strong>${s(_.selskap)}:</strong> bekreftet p\xE5 fullmakt.`:_.utfall==="sendt_til_kunde"?`<strong>${s(_.selskap)}:</strong> kontrollert og sendt til kunden for bekreftelse.`:`<strong>${s(_.selskap??"Ukjent")}:</strong> ikke godkjent. ${s(_.melding)}`}</p>`).join("")}</div>`:"";return`${E()}${me(e)}<main class="innhold smal">
<section><div class="tittelrad"><div><p class="dempet">${s(a)}</p><h1 style="margin-bottom: 8px">Aksjon\xE6rregisteroppgaven 2026</h1><p class="morkdempet">Portalen har fylt ut for alle klientene. Du kontrollerer. Kunden bekrefter, eller dere bekrefter p\xE5 fullmakt.${i?` Frist ${s(y(i))}.`:""}</p></div>
<button type="button" class="knapp primar" data-godkjenn${p?"":" disabled"}>${p?`Godkjenn ${s(K(p,"kontrollert forslag","kontrollerte forslag"))}`:"Velg forslag du har kontrollert"}</button></div></section>
${k}
<section>
<dl class="tall">${[["Klienter","alle"],["Trenger deg","deg"],["Venter p\xE5 kunden","kunde"],["Bekreftet eller levert","ferdig"]].map(([_,f])=>`<div><dt>${_}</dt><dd>${u(f)}</dd></div>`).join("")}</dl>
<div class="filter" role="group" aria-label="Vis">${Object.entries(ot).map(([_,[f]])=>`<button type="button" class="filterknapp" data-filter="${_}" aria-pressed="${_===n}">${s(f)} (${u(_)})</button>`).join("")}</div>
${d.length?`<div class="kort rull"><table class="t" style="min-width: 880px">
<thead><tr><th scope="col" style="width: 6%"><span class="skjult">Kontrollert</span></th><th scope="col" style="width: 27%">Klient</th><th scope="col" style="width: 19%">Hvem bekrefter</th><th scope="col" style="width: 20%">Status</th><th scope="col" style="width: 28%">Hva portalen har gjort</th></tr></thead>
<tbody>${d.map(_=>{let[f,g]=$s[_.status]??[_.status,"noytral"];return`<tr><td>${_.status==="kontroll"?`<input type="checkbox" class="hake" data-velg="${s(_.forslag_id)}" aria-label="Kontrollert: ${s(_.navn)}"${r.includes(_.forslag_id)?" checked":""}>`:""}</td>
<th scope="row"><a class="selskapslenke" href="#/selskap/${s(_.selskap_id)}">${s(_.navn)}</a><div class="dempet normal">${s(de(_.orgnr))}</div></th><td>${_.hvem_bekrefter==="byraet"?"Byr\xE5et p\xE5 fullmakt":"Kunden"}</td><td>${F(f,g)}</td><td>${s(_.notat.charAt(0).toUpperCase()+_.notat.slice(1))}</td></tr>`}).join("")}</tbody></table></div>`:`<div class="kort tomt"><p>${t.length?"Ingen klienter i dette utvalget.":"Byr\xE5et har ingen klienter med fullmakt enn\xE5."}</p></div>`}
</section></main>`}function Nn({meg:e,o:t,aktiv:n}){return`${E()}${H(e,G(t),n)}<main class="innhold"><div class="tittelrad"><div><h1>${s(n)}</h1><p class="dempet">${s(t.navn)}</p></div></div>
<div class="kort tomt"><p>Denne delen er tegnet i designet, men ikke bygget i testversjonen enn\xE5.</p><p><a href="#/selskap/${s(t.id)}">Tilbake til oversikten</a></p></div></main>`}function On({navn:e,testId:t}){return`${E()}${me({navn:e??""})}
<main class="innhold smal"><section><h1>Du er logget inn</h1>
<div class="kort"><p>Innloggingen med BankID gikk bra${e?`, ${s(e)}`:""}.</p>
${t?`<p>Dette er en forh\xE5ndsversjon som bruker BankIDs testmilj\xF8. Der kan hvem som helst lage en testbruker, og derfor kobles en testinnlogging bare til selskaper n\xE5r den er godkjent av Styrbord.</p><p>Din test-ID: <strong>${s(t)}</strong></p><p class="dempet">Send test-ID-en til den som har gitt deg tilgang, og logg inn p\xE5 nytt n\xE5r den er godkjent.</p>`:"<p>Portalen fikk ikke f\xF8dselsdato fra BankID, og kan derfor ikke finne rollene dine.</p>"}</div></section></main>`}function Je(e){return`${E()}${me(e)}<main class="innhold smal"><section><h1>Du har ikke tilgang til dette selskapet</h1>
<div class="kort tomt"><p>Selskapet finnes ikke blant dine, eller du har ikke f\xE5tt tilgang til det.</p><p><a href="#/selskaper">Til mine selskaper</a></p></div></section></main>`}var Rn=Object.fromEntries(at.map(([e,t])=>[t,e])),st={grunn:{navn:"Styrbord grunnpris",pris:39,enhet:"per bruker per m\xE5ned",punkter:["Styreportal, aksjeeierbok, frister, arkiv og innsending","Signering av protokoller fra styret og generalforsamlingen","Regnskapsf\xF8rer og revisor betaler ingenting"]},signering:{navn:"Signering av avtaler",pris:39,enhet:"per bruker som sender, per m\xE5ned",punkter:["Arbeidsavtaler, kundeavtaler og andre dokumenter","Den som bare signerer, betaler ingenting","Kan brukes uten resten av portalen"]}};function Un({meg:e,o:t,a:n,feil:r=null,melding:l=null}){let a=`${E()}${H(e,G(t),"Abonnement")}<main class="innhold">
<div class="tittelrad"><div><h1>Abonnement</h1><p class="dempet">${s(t.navn)} er abonnent og f\xE5r fakturaen. Regnskapsf\xF8rer og revisor betaler ingenting.</p></div></div>`;if(!n)return`${a}<div class="kort tomt"><p>Du har ikke tilgang til abonnementet for dette selskapet.</p></div></main>`;let i=k=>k.status==="aktiv",u=n.moduler.find(k=>k.modul==="grunn"),o=n.moduler.find(k=>k.modul==="signering"),p=(i(u)?n.brukere*st.grunn.pris:0)+(i(o)?n.forbruk.sendere*st.signering.pris:0),d=k=>{let _=st[k.modul],[f,g]=k.status==="aktiv"?k.avsluttes?[`Sagt opp, varer til ${y(k.avsluttes)}`,"venter"]:["Aktiv","ok"]:k.status==="venter"?["Venter p\xE5 betaling","venter"]:["Ikke bestilt","noytral"];return`<article class="kort modulkort"><div class="modultopp"><h3>${s(_.navn)}</h3>${F(f,g)}</div>
<p class="modulpris"><strong>${s(re(_.pris))}</strong> <span class="dempet">${s(_.enhet)}</span></p>
<ul class="liste">${_.punkter.map(c=>`<li>${s(c)}</li>`).join("")}</ul>
${k.status==="aktiv"?`<p class="dempet">${k.periode==="ar"?"Betales per \xE5r.":"Betales per m\xE5ned."}${k.bestilt_av?` Bestilt av ${s(k.bestilt_av)}.`:""}</p>`:""}
${n.kan_endre?k.status==="aktiv"&&!k.avsluttes?`<div><button type="button" class="knapp sekundar" data-avslutt-modul="${s(k.modul)}">Avslutt abonnement</button></div>`:k.status==="venter"?`<div><button type="button" class="knapp sekundar" data-avslutt-modul="${s(k.modul)}">Trekk bestillingen</button></div>`:`<form class="skjema" data-skjema="bestill-modul"><input type="hidden" name="modul" value="${s(k.modul)}"><fieldset class="valgrad"><legend class="sr">Betaling</legend><label><input type="radio" name="periode" value="maned" checked> Per m\xE5ned</label><label><input type="radio" name="periode" value="ar"> Per \xE5r, to m\xE5neder gratis</label></fieldset><div><button class="knapp primar" type="submit">Abonner</button></div></form>`:""}</article>`};return`${a}
${r?`<p class="alvor" role="alert">${s(r)}</p>`:""}${l?`<p class="varsel-info" role="status">${s(l)}</p>`:""}
<section><h2>Moduler</h2><div class="modulrad">${n.moduler.map(d).join("")}</div>
${n.kan_endre?"":'<p class="dempet">Bare styreleder og daglig leder kan bestille eller si opp for selskapet.</p>'}
<p class="dempet">${n.testmodus?"<strong>Testversjon:</strong> bestillingen blir aktiv med en gang, og ingen betaler noe.":"Betaling er ikke \xE5pnet enn\xE5. En bestilling blir st\xE5ende som \xABVenter p\xE5 betaling\xBB og koster ingenting."}</p></section>
<section><h2>Forbruk denne m\xE5neden</h2>
<dl class="fakta"><div><dt>Brukere i selskapet</dt><dd>${s(C(n.brukere))}</dd></div><div><dt>Brukere som har sendt avtaler</dt><dd>${s(C(n.forbruk.sendere))}</dd></div><div><dt>Signaturer</dt><dd>${s(C(n.forbruk.signaturer))}</dd></div><div><dt>Ansl\xE5tt pris per m\xE5ned</dt><dd>${s(re(p))}</dd></div></dl>
<p class="dempet">Anslaget er uten merverdiavgift og f\xF8lger modulene som er aktive. Brukere er alle med rolle eller tilgang i selskapet. Regnskapsbyr\xE5 med fullmakt telles ikke.</p></section>
<section><h2>Faktureringshistorikk</h2><div class="kort tomt"><p>Ingen fakturaer enn\xE5.</p></div></section>
</main>`}var X="https://www.brreg.no/?p=13330",we="https://www.brreg.no/aksjeselskap/endre-opplysninger-for-et-aksjeselskap/",Pn="https://www.brreg.no/aksjeselskap/aksjekapital/",q="https://lovdata.no/lov/1997-06-13-44",M=e=>e!=null&&e!==""&&!(Array.isArray(e)&&e.length===0),I=e=>typeof e=="number"&&Number.isFinite(e),j=(e="")=>({status:"oppfylt",detalj:e}),h=e=>({status:"mangler",detalj:e}),z=e=>({status:"ikke_aktuelt",detalj:e}),qe=(e,t)=>M(e)?j():h(`${t} er ikke oppgitt`);function Kn(e){let t=e.mote?.stemmer;if(e.mote?.enstemmig)return j("Enstemmig");if(!t||!I(t.for)||!I(t.mot))return h("Antall stemmer for og mot er ikke oppgitt");let n=t.for+t.mot;if(n===0)return h("Ingen stemmer er avgitt");if(t.for*3<n*2)return h(`${t.for} av ${n} stemmer er under to tredeler`);let r=e.mote?.aksjer_representert;return I(r)&&I(t.aksjer_for)&&t.aksjer_for*3<r*2?h("Under to tredeler av den representerte aksjekapitalen"):j(`${t.for} av ${n} stemmer`)}var xs=[{id:"p-selskap",tittel:"Protokollen sier hvilket selskap som holder generalforsamling",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:X,sjekk:e=>M(e.mote?.selskap)&&/^\d{9}$/.test(String(e.mote?.orgnr??"").replace(/\s/g,""))?j():h("Selskapets navn og organisasjonsnummer m\xE5 st\xE5 i protokollen")},{id:"p-dato",tittel:"Protokollen er datert",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:X,sjekk:e=>/^\d{4}-\d{2}-\d{2}$/.test(e.mote?.dato??"")?j():h("Datoen for generalforsamlingen mangler")},{id:"p-form",tittel:"Det g\xE5r frem om generalforsamlingen er holdt som m\xF8te eller forenklet (\xA7 5-7)",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:X,sjekk:e=>["mote","forenklet"].includes(e.mote?.form)?j():h("Oppgi om saken er behandlet i m\xF8te eller forenklet")},{id:"p-representert",tittel:"M\xF8te: antall aksjer som var representert",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:X,sjekk:e=>e.mote?.form!=="mote"?z("Gjelder m\xF8te"):I(e.mote.aksjer_representert)&&e.mote.aksjer_representert>0?I(e.selskap?.antall_aksjer)&&e.mote.aksjer_representert>e.selskap.antall_aksjer?h("Flere aksjer representert enn selskapet har"):j(`${e.mote.aksjer_representert} aksjer`):h("Antall representerte aksjer mangler")},{id:"p-fortegnelse",tittel:"M\xF8te: fortegnelsen over aksjeeierne som m\xF8tte er tatt inn eller lagt ved",verifisert:"delvis",kilde:"Aksjeloven \xA7 5-16, jf. \xA7 5-13. Lest i utdrag fra lovdata.no (lovteksten fra 1997 og gjeldende tredje ledd).",url:q,sjekk:e=>e.mote?.form!=="mote"?z("Gjelder m\xF8te"):e.mote.fortegnelse===!0?j():h("Fortegnelsen over de m\xF8tende mangler")},{id:"p-utfall",tittel:"M\xF8te: utfallet av avstemningene g\xE5r frem",verifisert:"ja",kilde:"Aksjeloven \xA7 5-16, slik Lovdata gjengir kravet i \xABGeneralforsamlinger og \xE5rsm\xF8ter\xBB",url:"https://lovdata.no/artikkel/generalforsamlinger_og_arsmoter/91",sjekk:e=>e.mote?.form!=="mote"?z("Gjelder m\xF8te"):e.mote.enstemmig===!0||I(e.mote.stemmer?.for)&&I(e.mote.stemmer?.mot)?j():h("Stemmetall eller \xABenstemmig\xBB mangler")},{id:"p-innkalling",tittel:"M\xF8te: innkallingen er godkjent",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:X,sjekk:e=>e.mote?.form!=="mote"?z("Gjelder m\xF8te"):e.mote.innkalling_godkjent===!0?j():h("Protokollen m\xE5 vise at innkallingen ble godkjent")},{id:"p-signatur-mote",tittel:"M\xF8te: signert av m\xF8telederen og minst \xE9n annen valgt blant de som var til stede",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:X,sjekk:e=>e.mote?.form!=="mote"?z("Gjelder m\xF8te"):M(e.mote.moteleder)?M(e.mote.medundertegner)?e.mote.medundertegner===e.mote.moteleder?h("Medundertegner m\xE5 v\xE6re en annen enn m\xF8telederen"):j():h("Det m\xE5 velges \xE9n til \xE5 signere sammen med m\xF8telederen"):h("M\xF8teleder er ikke oppgitt")},{id:"p-deltakere",tittel:"Forenklet: fortegnelse over aksjeeierne som deltok",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:X,sjekk:e=>e.mote?.form!=="forenklet"?z("Gjelder forenklet behandling"):M(e.mote.deltakere)?j(`${e.mote.deltakere.length} deltok`):h("Listen over aksjeeiere som deltok mangler")},{id:"p-5-7",tittel:"Forenklet: protokollen sier at saken er behandlet etter aksjeloven \xA7 5-7",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap. Aksjeloven \xA7 5-7 a (lovvedtak 99, 2016\u20132017)",url:X,sjekk:e=>e.mote?.form!=="forenklet"?z("Gjelder forenklet behandling"):e.mote.behandlet_etter_5_7===!0?j():h("Protokollen m\xE5 si at saken er behandlet etter \xA7 5-7")},{id:"p-stemmetall",tittel:"Forenklet, flere aksjeeiere: antall avgitte stemmer, og for og imot",verifisert:"delvis",kilde:"Aksjeloven \xA7 5-7 a annet ledd (lovvedtak 99, 2016\u20132017). Ikke kontrollert mot gjeldende lovtekst.",url:q,sjekk:e=>e.mote?.form!=="forenklet"?z("Gjelder forenklet behandling"):(e.selskap?.antall_aksjeeiere??2)<=1?z("\xC9n aksjeeier"):I(e.mote.stemmer?.for)&&I(e.mote.stemmer?.mot)?j():h("Stemmetallene mangler")},{id:"p-signatur-forenklet",tittel:"Forenklet: datert og signert av styrets leder, eller av den generalforsamlingen utpeker",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:X,sjekk:e=>e.mote?.form!=="forenklet"?z("Gjelder forenklet behandling"):qe(e.mote.signert_av,"Hvem som signerer")},{id:"p-vedtak",tittel:"Sakene som ble behandlet og vedtakene er tatt inn",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:X,sjekk:e=>M(e.vedtak)&&M(e.tekst)?j():h("Vedtaket eller protokollteksten mangler")}],Ss=[{id:"k-forslag",tittel:"Styret har fremmet forslaget",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-3 (omtalt i Revisjon og Regnskap 6/2010). Ikke kontrollert mot gjeldende lovtekst.",url:q,sjekk:e=>e.vedtak?.styrets_forslag===!0?j():h("Generalforsamlingen kan ikke vedta kapitalforh\xF8yelse uten forslag fra styret")},{id:"k-belop",tittel:"Bel\xF8pet aksjekapitalen forh\xF8yes med",verifisert:"ja",kilde:"Aksjeloven \xA7 10-1 annet ledd nr. 1. Lest i utdrag av gjeldende lov p\xE5 lovdata.no.",url:q,sjekk:e=>I(e.vedtak?.belop)&&e.vedtak.belop>0?j(`${e.vedtak.belop} kr`):h("Forh\xF8yelsesbel\xF8pet mangler")},{id:"k-palydende",tittel:"Aksjenes p\xE5lydende",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-1 annet ledd nr. 2. Lest i utdrag av lovteksten fra 1997 p\xE5 lovdata.no, ikke i gjeldende versjon.",url:q,sjekk:e=>I(e.vedtak?.palydende)?I(e.selskap?.palydende)&&e.vedtak.palydende!==e.selskap.palydende&&e.vedtak.metode!=="okt_palydende"?h(`P\xE5lydende ${e.vedtak.palydende} avviker fra selskapets ${e.selskap.palydende}`):j():h("P\xE5lydende mangler")},{id:"k-regnestykke",tittel:"Bel\xF8p, antall nye aksjer og p\xE5lydende henger sammen",verifisert:"ja",kilde:"Regnekontroll i portalen (ikke et lovkrav i seg selv)",url:null,sjekk:e=>{let t=e.vedtak??{};return[t.belop,t.palydende,t.antall_nye_aksjer].every(I)?t.antall_nye_aksjer*t.palydende===t.belop?j(`${t.antall_nye_aksjer} \xD7 ${t.palydende} = ${t.belop}`):h(`${t.antall_nye_aksjer} \xD7 ${t.palydende} er ikke ${t.belop}`):h("Kan ikke kontrolleres f\xF8r bel\xF8p, p\xE5lydende og antall er oppgitt")}},{id:"k-kurs",tittel:"Bel\xF8pet som skal betales for hver aksje (tegningskurs), ikke under p\xE5lydende",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-1. Tegningskurs bekreftet i Altinns eksempelprotokoll. Forbudet mot underkurs er ikke sl\xE5tt opp.",url:q,sjekk:e=>I(e.vedtak?.tegningskurs)?I(e.vedtak.palydende)&&e.vedtak.tegningskurs<e.vedtak.palydende?h("Tegningskursen er lavere enn p\xE5lydende"):j(`${e.vedtak.tegningskurs} kr per aksje`):h("Tegningskurs mangler")},{id:"k-tegnere",tittel:"Hvem som kan tegne de nye aksjene: aksjeeierne eller bestemte navngitte personer",verifisert:"ja",kilde:"Aksjeloven \xA7 10-1 f\xF8rste ledd. Lest i utdrag av gjeldende lov p\xE5 lovdata.no.",url:q,sjekk:e=>{let t=e.vedtak?.tegnere;if(!M(t))return h("Tegnerne er ikke oppgitt");if(t.some(r=>!M(r.navn)||!I(r.antall)))return h("Hver tegner m\xE5 ha navn og antall aksjer");let n=t.reduce((r,l)=>r+l.antall,0);return I(e.vedtak.antall_nye_aksjer)&&n!==e.vedtak.antall_nye_aksjer?h(`Tegnerne har ${n} aksjer, vedtaket gjelder ${e.vedtak.antall_nye_aksjer}`):j()}},{id:"k-fortrinnsrett",tittel:"Aksjeeiernes fortrinnsrett: brukt, eller fraveket med begrunnelse",verifisert:"nei",kilde:"Aksjeloven \xA7 10-4 og \xA7 10-5. Ikke sl\xE5tt opp.",url:q,sjekk:e=>e.vedtak?.fortrinnsrett==="brukes"?j("Fortrinnsretten brukes"):e.vedtak?.fortrinnsrett==="fravikes"?M(e.vedtak.fortrinnsrett_begrunnelse)?j("Fraveket, med begrunnelse"):h("Fravikelsen er ikke begrunnet"):h("Det g\xE5r ikke frem hva som gjelder for fortrinnsretten")},{id:"k-tegningsfrist",tittel:"Frist for \xE5 tegne aksjene",verifisert:"nei",kilde:"Aksjeloven \xA7 10-1. Ikke sl\xE5tt opp.",url:q,sjekk:e=>qe(e.vedtak?.tegningsfrist,"Tegningsfristen")},{id:"k-tegning",tittel:"Tegning i protokollen eller p\xE5 s\xE6rskilt tegningsblankett",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-7 f\xF8rste ledd, slik den er gjengitt i Altinns eksempelprotokoll.",url:q,sjekk:e=>["protokoll","blankett"].includes(e.vedtak?.tegningsmate)?j():h("Oppgi om aksjene tegnes i protokollen eller p\xE5 blankett")},{id:"k-innbetaling",tittel:"Tid og sted for oppgj\xF8r av aksjeinnskuddet",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-1 annet ledd. Lest i utdrag av lovteksten fra 1997 p\xE5 lovdata.no, og i Altinns eksempelprotokoll.",url:q,sjekk:e=>M(e.vedtak?.innbetalingsfrist)?M(e.vedtak?.innbetaling_til)?M(e.mote?.dato)&&e.vedtak.innbetalingsfrist>Gn(e.mote.dato)?h("Innbetalingsfristen er senere enn fristen for \xE5 melde forh\xF8yelsen"):j():h("Det er ikke oppgitt hvor innskuddet skal betales (konto)"):h("Innbetalingsfristen mangler")},{id:"k-utbytte",tittel:"Fra hvilket regnskaps\xE5r de nye aksjene gir rett til utbytte",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-1 annet ledd. Lest i utdrag av lovteksten fra 1997 p\xE5 lovdata.no, og i Altinns eksempelprotokoll.",url:q,sjekk:e=>qe(e.vedtak?.utbytte_fra,"Utbytterett for de nye aksjene")},{id:"k-tingsinnskudd",tittel:"Innskudd i annet enn penger: redegj\xF8relse, bekreftet av revisor",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-2. Br\xF8nn\xF8ysundregistrene: Aksjekapital (revisor m\xE5 bekrefte tingsinnskudd).",url:Pn,sjekk:e=>e.vedtak?.innskudd!=="ting"?z("Innskudd i penger"):e.vedtak.redegjorelse===!0&&e.vedtak.revisor_bekrefter===!0?j():h("Tingsinnskudd krever redegj\xF8relse og bekreftelse fra revisor")},{id:"k-bekreftelse",tittel:"Innbetalingen skal bekreftes av revisor, bank, advokat eller regnskapsf\xF8rer",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Aksjekapital",url:Pn,sjekk:e=>["revisor","bank","advokat","regnskapsforer"].includes(e.vedtak?.bekreftes_av)?e.vedtak.innskudd==="ting"&&e.vedtak.bekreftes_av!=="revisor"?h("Tingsinnskudd m\xE5 bekreftes av revisor"):j():h("Det er ikke oppgitt hvem som skal bekrefte innbetalingen")},{id:"k-vedtekter",tittel:"Vedtektenes bestemmelse om aksjekapital endres tilsvarende",verifisert:"nei",kilde:"Aksjeloven \xA7 2-2 og \xA7 10-1. Ikke sl\xE5tt opp.",url:q,sjekk:e=>{let t=e.vedtak?.ny_aksjekapital;return I(t)?I(e.selskap?.aksjekapital)&&I(e.vedtak.belop)&&t!==e.selskap.aksjekapital+e.vedtak.belop?h(`Ny aksjekapital skal v\xE6re ${e.selskap.aksjekapital+e.vedtak.belop} kr`):j(`${t} kr`):h("Ny aksjekapital i vedtektene er ikke oppgitt")}},{id:"k-flertall",tittel:"Vedtatt med flertall som for vedtektsendring (to tredeler)",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-1 og \xA7 5-18. To tredels flertall etter \xA7 5-18 er bekreftet i H\xF8yesteretts dom i sak 2012/518; at \xA7 10-1 krever samme flertall er ikke sl\xE5tt opp.",url:q,sjekk:Kn}],Ls=[{id:"s-helt-styre",tittel:"Hele styret slik det er etter valget, ogs\xE5 varamedlemmer",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap",url:we,sjekk:e=>{let t=e.vedtak?.nytt_styre;return M(t)?t.every(n=>M(n.navn)&&["leder","medlem","vara"].includes(n.rolle))?j(`${t.length} personer`):h("Hvert medlem m\xE5 ha navn og rolle"):h("Styret etter valget er ikke listet")}},{id:"s-leder",tittel:"Styret har medlemmer, og \xE9n leder n\xE5r det er flere",verifisert:"nei",kilde:"Aksjeloven \xA7 6-1. Ikke sl\xE5tt opp.",url:q,sjekk:e=>{let t=(e.vedtak?.nytt_styre??[]).filter(r=>r.rolle!=="vara"),n=t.filter(r=>r.rolle==="leder").length;return t.length?n>1?h("Styret kan bare ha \xE9n leder"):t.length>1&&n===0?h("Styret har flere medlemmer, men ingen leder"):j():h("Styret har ingen medlemmer")}},{id:"s-vedtekter",tittel:"Antall styremedlemmer er innenfor vedtektene",verifisert:"ja",kilde:"Selskapets egne vedtekter (kontroll i portalen)",url:null,sjekk:e=>{let t=(e.vedtak?.nytt_styre??[]).filter(r=>r.rolle!=="vara").length,n=e.selskap?.vedtekter;return!I(n?.styre_min)&&!I(n?.styre_max)?z("Vedtektene angir ikke antall"):I(n.styre_min)&&t<n.styre_min||I(n.styre_max)&&t>n.styre_max?h(`Vedtektene sier ${n.styre_min??""}\u2013${n.styre_max??""} medlemmer, valgt er ${t}`):j()}},{id:"s-valgt-av",tittel:"Styremedlemmene er valgt av generalforsamlingen",verifisert:"delvis",kilde:"Aksjeloven \xA7 6-3 (omtalt i Revisjon og Regnskap 3/2019). Ansattvalgte dokumenteres s\xE6rskilt, jf. Br\xF8nn\xF8ysundregistrene.",url:we,sjekk:e=>e.vedtak?.valgt_av==="generalforsamling"?j():h("Det g\xE5r ikke frem at generalforsamlingen har valgt styret")},{id:"s-samtykke",tittel:"Nye styremedlemmer og varamedlemmer har sagt ja til vervet og signerer meldingen",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap",url:we,sjekk:e=>{let t=(e.vedtak?.nytt_styre??[]).filter(n=>n.ny&&n.samtykke!==!0).map(n=>n.navn);return t.length?h(`Mangler samtykke fra ${t.join(", ")}`):j()}},{id:"s-fodselsnummer",tittel:"F\xF8dselsnummer eller d-nummer for alle som meldes",verifisert:"delvis",kilde:"Kreves i Samordnet registermelding. Bekreftet for foreninger hos Br\xF8nn\xF8ysundregistrene, ikke s\xE6rskilt for aksjeselskap.",url:we,sjekk:e=>{let t=(e.vedtak?.nytt_styre??[]).filter(n=>n.har_fodselsnummer!==!0).map(n=>n.navn);return t.length?h(`Mangler f\xF8dselsnummer for ${t.join(", ")}`):j()}},{id:"s-tjenestetid",tittel:"Tjenestetid: to \xE5r hvis ikke vedtektene sier noe annet",verifisert:"delvis",kilde:"Aksjeloven \xA7 6-6 f\xF8rste ledd (lovvedtak 99, 2016\u20132017). Ikke kontrollert mot gjeldende lovtekst.",url:q,sjekk:e=>M(e.vedtak?.tjenestetid)?j(String(e.vedtak.tjenestetid)):j("Ikke oppgitt: lovens to \xE5r gjelder hvis vedtektene ikke sier noe annet")},{id:"s-kjonn",tittel:"Krav til kj\xF8nnssammensetning i styret (gjelder st\xF8rre selskaper)",verifisert:"nei",kilde:"Aksjeloven \xA7 6-11 a. Tersklene og innfasingen er ikke sl\xE5tt opp. Portalen kan ikke avgj\xF8re om kravet gjelder.",url:q,sjekk:e=>e.selskap?.omfattet_av_kjonnskrav===!1?z("Selskapet er oppgitt \xE5 ikke v\xE6re omfattet"):h("Det er ikke avklart om selskapet er omfattet av kravet")},{id:"s-vedlegg",tittel:"Generalforsamlingsprotokollen legges ved meldingen",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap",url:we,sjekk:()=>j("Portalen legger ved protokollen")}],Ds=[{id:"v-endringer",tittel:"Hvilke bestemmelser som endres, med ny ordlyd",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: protokollen skal vise sakene og vedtakene",url:X,sjekk:e=>{let t=e.vedtak?.endringer;return M(t)?t.every(n=>M(n.paragraf)&&M(n.ny_tekst))?j(`${t.length} ${t.length===1?"endring":"endringer"}`):h("Hver endring m\xE5 ha paragraf og ny ordlyd"):h("Ingen endringer er oppgitt")}},{id:"v-innkalling",tittel:"Forslaget var gjengitt i innkallingen",verifisert:"delvis",kilde:"Aksjeloven \xA7 5-10. Bekreftet i sekund\xE6rkilde, ikke mot lovteksten.",url:q,sjekk:e=>e.mote?.form==="forenklet"?z("Forenklet behandling: ingen innkalling"):e.vedtak?.forslag_i_innkalling===!0?j():h("Forslaget til vedtektsendring m\xE5 v\xE6re gjengitt i innkallingen")},{id:"v-flertall",tittel:"Vedtatt med to tredels flertall",verifisert:"delvis",kilde:"Aksjeloven \xA7 5-18 f\xF8rste ledd, bekreftet i H\xF8yesteretts dom i sak 2012/518. S\xE6rregler om strengere flertall (\xA7 5-19, \xA7 5-20) er ikke kontrollert.",url:q,sjekk:Kn},{id:"v-navn",tittel:"Vedtektene angir foretaksnavn, med \xABAS\xBB eller \xABaksjeselskap\xBB",verifisert:"delvis",kilde:"Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 1 (Innst. 347 L, 2012\u20132013). Kravet til betegnelsen AS er ikke sl\xE5tt opp.",url:q,sjekk:e=>{let t=e.vedtak?.nye_vedtekter?.foretaksnavn;return M(t)?/(^|\s)(AS|aksjeselskap)$/i.test(t.trim())?j(t):h("Foretaksnavnet m\xE5 inneholde AS eller aksjeselskap"):h("Foretaksnavn mangler i vedtektene")}},{id:"v-kommune",tittel:"Vedtektene angir kommunen der selskapet har forretningskontor",verifisert:"delvis",kilde:"Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 2 (Innst. 347 L, 2012\u20132013)",url:q,sjekk:e=>qe(e.vedtak?.nye_vedtekter?.kommune,"Forretningskommune")},{id:"v-virksomhet",tittel:"Vedtektene angir selskapets virksomhet",verifisert:"delvis",kilde:"Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 3 (Innst. 347 L, 2012\u20132013)",url:q,sjekk:e=>qe(e.vedtak?.nye_vedtekter?.virksomhet,"Virksomhet")},{id:"v-kapital",tittel:"Vedtektene angir aksjekapitalen, og den stemmer med registeret",verifisert:"delvis",kilde:"Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 4 (Innst. 347 L, 2012\u20132013)",url:q,sjekk:e=>{let t=e.vedtak?.nye_vedtekter?.aksjekapital;return I(t)?t<3e4?h("Aksjekapitalen m\xE5 v\xE6re minst 30 000 kr"):I(e.selskap?.aksjekapital)&&t!==e.selskap.aksjekapital?h(`Vedtektene sier ${t} kr, registeret ${e.selskap.aksjekapital} kr. Endring av aksjekapital m\xE5 gj\xF8res som kapitalforh\xF8yelse eller -nedsettelse.`):j(`${t} kr`):h("Aksjekapital mangler i vedtektene")}},{id:"v-palydende",tittel:"Vedtektene angir aksjenes p\xE5lydende",verifisert:"nei",kilde:"Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 5. Sto i loven fra 1997; ikke kontrollert om kravet fortsatt gjelder.",url:q,sjekk:e=>{let t=e.vedtak?.nye_vedtekter;return I(t?.palydende)?I(t.aksjekapital)&&I(e.selskap?.antall_aksjer)&&t.palydende*e.selskap.antall_aksjer!==t.aksjekapital?h("P\xE5lydende ganger antall aksjer gir ikke aksjekapitalen"):j():h("P\xE5lydende mangler i vedtektene")}},{id:"v-vedlegg",tittel:"Oppdaterte vedtekter og generalforsamlingsprotokollen legges ved meldingen",verifisert:"delvis",kilde:"Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap (uttrykkelig for navneendring)",url:we,sjekk:e=>M(e.vedtak?.nye_vedtekter)?j("Portalen legger ved begge"):h("Fullstendige nye vedtekter mangler")}],As={kapitalforhoyelse:Ss,styreendring:Ls,vedtektsendring:Ds};function Gn(e){let[t,n,r]=e.split("-").map(Number),l=new Date(Date.UTC(t,n+3,0)).getUTCDate();return new Date(Date.UTC(t,n-1+3,Math.min(r,l))).toISOString().slice(0,10)}function Hn(e){let t=As[e?.type];if(!t)throw new Error(`Ukjent dokumenttype: ${e?.type}`);let n=[...xs,...t].map(a=>{let i;try{i=a.sjekk(e)}catch{i=h("Kunne ikke kontrolleres: utkastet har feil form")}return{id:a.id,tittel:a.tittel,status:i.status,detalj:i.detalj??"",kilde:a.kilde,url:a.url,verifisert:a.verifisert}}),r=n.filter(a=>a.status!=="ikke_aktuelt"),l=r.filter(a=>a.status==="mangler");return{type:e.type,resultat:n,antall:{krav:r.length,oppfylt:r.length-l.length,mangler:l.length,uverifiserte:r.filter(a=>a.verifisert!=="ja").length},alle_oppfylt:l.length===0,kan_loves_godkjent:!1,frister:e.type==="kapitalforhoyelse"&&/^\d{4}-\d{2}-\d{2}$/.test(e.mote?.dato??"")?[{hva:"Melding til Foretaksregisteret",dato:Gn(e.mote.dato),kilde:"Aksjeloven \xA7 10-9 (tre m\xE5neder). Meldes den ikke innen fristen, kan forh\xF8yelsen ikke registreres, og tegningene er ikke lenger bindende."}]:[]}}var Is=["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],vt=e=>{let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e??"");return t?`${Number(t[3])}. ${Is[Number(t[2])-1]} ${t[1]}`:null},ie=e=>Number.isFinite(e)?`${String(Math.round(e)).replace(/\B(?=(\d{3})+(?!\d))/g," ")} kr`:null,Fs=e=>/^\d{9}$/.test(e??"")?`${e.slice(0,3)} ${e.slice(3,6)} ${e.slice(6)}`:null,Es={revisor:"revisor",bank:"en finansinstitusjon",advokat:"en advokat",regnskapsforer:"en autorisert regnskapsf\xF8rer"};function Vn(e){let t=e?.mote??{},n=e?.vedtak??{},r=e?.selskap??{},l=[],a=(_,f)=>_==null||_===""?(l.push(f),`[mangler: ${f}]`):_,i=(n.tegnere??[]).filter(_=>_?.navn),u=Number.isFinite(n.tegningskurs)&&Number.isFinite(n.palydende)?n.tegningskurs-n.palydende:null,o=Number.isFinite(n.tegningskurs)&&Number.isFinite(n.antall_nye_aksjer)?n.tegningskurs*n.antall_nye_aksjer:null,p=Number.isFinite(r.antall_aksjer)&&Number.isFinite(n.antall_nye_aksjer)?r.antall_aksjer+n.antall_nye_aksjer:null,d=n.fortrinnsrett==="brukes"?"Aksjeeierne har fortrinnsrett til de nye aksjene i samme forhold som de fra f\xF8r eier aksjer i selskapet.":n.fortrinnsrett==="fravikes"?`Aksjeeiernes fortrinnsrett etter aksjeloven \xA7 10-4 fravikes. Begrunnelse: ${a(n.fortrinnsrett_begrunnelse,"begrunnelse for \xE5 fravike fortrinnsretten")}`:a(null,"om fortrinnsretten brukes eller fravikes");return{tekst:["PROTOKOLL FRA GENERALFORSAMLING",`${a(t.selskap,"selskapets navn")}, org.nr. ${a(Fs(t.orgnr),"organisasjonsnummer")}`,"",`Den ${a(vt(t.dato),"dato for beslutningen")} ble det truffet beslutning av generalforsamlingen uten m\xF8te, etter reglene om forenklet generalforsamling i aksjeloven \xA7 5-7.`,"",`F\xF8lgende aksjeeiere deltok i behandlingen: ${a((t.deltakere??[]).join(", "),"aksjeeiere som deltok")}.`,"Alle aksjeeierne har f\xE5tt mulighet til \xE5 delta, og ingen har krevd at saken behandles i m\xF8te.","","Sak: Forh\xF8yelse av aksjekapitalen ved nytegning av aksjer","",n.styrets_forslag?"Styret har fremmet forslag om kapitalforh\xF8yelse.":a(null,"styrets forslag om kapitalforh\xF8yelse"),"","Generalforsamlingen traff f\xF8lgende vedtak:","",`1. Aksjekapitalen forh\xF8yes med ${a(ie(n.belop),"bel\xF8pet aksjekapitalen forh\xF8yes med")}, fra ${a(ie(r.aksjekapital),"aksjekapital f\xF8r forh\xF8yelsen")} til ${a(ie(n.ny_aksjekapital),"ny aksjekapital")}, ved utstedelse av ${a(n.antall_nye_aksjer,"antall nye aksjer")} nye aksjer.`,`2. Aksjenes p\xE5lydende er ${a(ie(n.palydende),"p\xE5lydende")}.`,`3. Det skal betales ${a(ie(n.tegningskurs),"tegningskurs")} for hver aksje${u>0?`, hvorav ${ie(u)} er overkurs`:""}. Samlet innskudd er ${a(ie(o),"samlet innskudd")}.`,`4. De nye aksjene tegnes av: ${a(i.map(_=>`${_.navn}${Number.isFinite(_.antall)?` (${_.antall} aksjer)`:""}`).join(", "),"hvem som tegner aksjene")}.`,`5. ${d}`,`6. Aksjene tegnes i denne protokollen innen ${a(vt(n.tegningsfrist),"tegningsfrist")}.`,`7. Innskuddet gj\xF8res opp i penger og betales til ${a(n.innbetaling_til,"konto innskuddet betales til")} innen ${a(vt(n.innbetalingsfrist),"innbetalingsfrist")}.`,`8. De nye aksjene gir rett til utbytte fra og med regnskaps\xE5ret ${a(n.utbytte_fra,"fra hvilket regnskaps\xE5r aksjene gir rett til utbytte")}.`,`9. Vedtektenes bestemmelse om aksjekapitalen endres til: \xABSelskapets aksjekapital er ${a(ie(n.ny_aksjekapital),"ny aksjekapital")}, fordelt p\xE5 ${a(p,"antall aksjer etter forh\xF8yelsen")} aksjer, hver p\xE5lydende ${a(ie(n.palydende),"p\xE5lydende")}.\xBB`,"",t.enstemmig?"Vedtaket var enstemmig.":a(null,"stemmetall for vedtaket"),"",`At innskuddet er mottatt, skal bekreftes av ${a(Es[n.bekreftes_av],"hvem som bekrefter innbetalingen")} f\xF8r kapitalforh\xF8yelsen meldes til Foretaksregisteret.`,"","Tegning av aksjer",...i.length?i.map(_=>`${_.navn} tegner ${Number.isFinite(_.antall)?_.antall:"[mangler: antall]"} aksjer p\xE5 vilk\xE5rene over.   Signatur: ____________________`):[a(null,"tegnernes signatur")],"",`Protokollen signeres av: ${a(t.signert_av,"hvem som signerer protokollen")}`,"Dato og signatur: ____________________"].join(`
`),mangler:[...new Set(l)]}}var qs=["image/jpeg","image/png","image/webp","image/gif"],Pa=["application/pdf","text/plain",...qs],W={type:"string"},Ts={type:"object",additionalProperties:!1,required:["motetype","dato","klokkeslett","sted","moteleder","medundertegner","motenummer","regnskapsar","arsresultat","utbytte","enstemmig","til_stede","saker","usikkert"],properties:{motetype:{type:"string",enum:["styremote","ordinaer_generalforsamling","ekstraordinaer_generalforsamling","ukjent"]},dato:W,klokkeslett:W,sted:W,moteleder:W,medundertegner:W,motenummer:W,regnskapsar:W,arsresultat:W,utbytte:W,enstemmig:{type:"string",enum:["ja","nei","ukjent"]},til_stede:{type:"array",items:W},saker:{type:"array",items:{type:"object",additionalProperties:!1,required:["tittel","vedtak"],properties:{tittel:W,vedtak:W}}},usikkert:{type:"array",items:W}}};var Z=(e,t=200)=>String(e??"").replace(/[\u0000-\u001f\u007f]+/g," ").replace(/\s+/g," ").trim().slice(0,t),Cn=e=>{let t=String(e??"").replace(/[\s\u00a0.]/g,"").replace("\u2212","-");return/^-?\d{1,15}$/.test(t)?t:""};function zn(e){if(!e||e.type==="error")throw new Error("Tolkeren svarte med en feil.");if(e.stop_reason!=="end_turn")throw new Error(e.stop_reason==="refusal"?"Tolkeren ville ikke behandle dokumentet.":"Tolkeren ble ikke ferdig med dokumentet.");let t=(e.content??[]).filter(l=>l.type==="text").at(-1)?.text,n;try{n=JSON.parse(t)}catch{throw new Error("Tolkeren ga et svar som ikke kunne leses.")}if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Tolkeren ga et svar som ikke kunne leses.");let r=l=>Array.isArray(l)?l:[];return{motetype:Ts.properties.motetype.enum.includes(n.motetype)?n.motetype:"ukjent",dato:/^\d{4}-\d{2}-\d{2}$/.test(n.dato??"")&&!Number.isNaN(Date.parse(n.dato))?n.dato:"",klokkeslett:/^\d{1,2}[.:]\d{2}$/.test(Z(n.klokkeslett))?Z(n.klokkeslett).replace(":","."):"",sted:Z(n.sted),moteleder:Z(n.moteleder,100),medundertegner:Z(n.medundertegner,100),motenummer:/^\d{1,3}$/.test(Z(n.motenummer))?Z(n.motenummer):"",regnskapsar:/^(19|20)\d{2}$/.test(Z(n.regnskapsar))?Z(n.regnskapsar):"",arsresultat:Cn(n.arsresultat),utbytte:Cn(n.utbytte),enstemmig:n.enstemmig==="ja"?"ja":"nei",til_stede:[...new Set(r(n.til_stede).map(l=>Z(String(l??"").replace(/,/g," "),100)).filter(Boolean))].slice(0,30),saker:r(n.saker).map(l=>({tittel:Z(l?.tittel,160).replace(/:/g," \u2013"),vedtak:Z(l?.vedtak,1500)})).filter(l=>l.tittel).slice(0,30),usikkert:r(n.usikkert).map(l=>Z(l,300)).filter(Boolean).slice(0,15)}}function ht(e){let t=e.saker.map(r=>r.vedtak?`${r.tittel}: ${r.vedtak}`:r.tittel).join(`
`),n={dato:e.dato,klokkeslett:e.klokkeslett,sted:e.sted,...e.moteleder?{moteleder:e.moteleder}:{},enstemmig:e.enstemmig};return e.motetype==="styremote"?{fane:"styre",felt:{...n,nummer:e.motenummer,saker:t,...e.til_stede.length?{til_stede:e.til_stede.join(", ")}:{}}}:e.motetype==="ordinaer_generalforsamling"?{fane:"",felt:{...n,medundertegner:e.medundertegner,...e.regnskapsar?{ar:e.regnskapsar}:{},arsresultat:e.arsresultat,utbytte:e.utbytte}}:e.motetype==="ekstraordinaer_generalforsamling"?{fane:"eogf",felt:{...n,medundertegner:e.medundertegner,saker:t}}:null}async function Yn(e,t){let n=e instanceof Uint8Array?e:new Uint8Array(e),r=new DataView(n.buffer,n.byteOffset,n.byteLength),l=-1;for(let u=n.length-22;u>=Math.max(0,n.length-66e3);u--)if(r.getUint32(u,!0)===101010256){l=u;break}if(l<0)throw new Error("Filen er ikke et gyldig Word-dokument.");let a=r.getUint32(l+16,!0),i=r.getUint16(l+10,!0);for(let u=0;u<i&&a+46<=n.length&&r.getUint32(a,!0)===33639248;u++){let o=r.getUint16(a+10,!0),p=r.getUint32(a+20,!0),d=r.getUint32(a+24,!0),[k,_,f]=[r.getUint16(a+28,!0),r.getUint16(a+30,!0),r.getUint16(a+32,!0)];if(new TextDecoder().decode(n.subarray(a+46,a+46+k))==="word/document.xml"){if(d>20*1024*1024)throw new Error("Word-dokumentet er for stort.");let c=r.getUint32(a+42,!0),v=c+30+r.getUint16(c+26,!0)+r.getUint16(c+28,!0),m=n.subarray(v,v+p);return new TextDecoder().decode(o===0?m:o===8?await t(m):(()=>{throw new Error("Word-dokumentet kunne ikke pakkes ut.")})()).replace(/<w:tab\b[^>]*\/>/g,"	").replace(/<w:br\b[^>]*\/>/g,`
`).replace(/<\/w:p>/g,`
`).replace(/<\/w:tc>/g,"	").replace(/<[^>]+>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&#(\d+);/g,(J,A)=>String.fromCodePoint(+A)).replace(/&amp;/g,"&").replace(/[ \t]+\n/g,`
`).replace(/\n{3,}/g,`

`).trim()}a+=46+k+_+f}throw new Error("Fant ingen tekst i Word-dokumentet.")}var Bs={LEDE:"styreleder",DAGL:"daglig_leder",NEST:"styremedlem",MEDL:"styremedlem",VARA:"varamedlem",REVI:"revisor",REGN:"regnskapsforer"};function Jn(e){if(!e||!e.organisasjonsnummer)throw new Error("Svaret fra Enhetsregisteret mangler organisasjonsnummer");let t=e.kapital??{};return{orgnr:e.organisasjonsnummer,navn:e.navn,organisasjonsform:e.organisasjonsform?.kode??null,aksjekapital:t.belop!=null?Number(t.belop):null,antall_aksjer:t.antallAksjer!=null?Number(t.antallAksjer):null,vedtektsdato:e.vedtektsdato??null,stiftelsesdato:e.stiftelsesdato??null,siste_arsregnskap:e.sisteInnsendteAarsregnskap!=null?Number(e.sisteInnsendteAarsregnskap):null,konkurs:!!e.konkurs,under_avvikling:!!(e.underAvvikling||e.underTvangsavviklingEllerTvangsopplosning),slettet:!!e.slettedato}}function Wn(e){let t=[];for(let n of e?.rollegrupper??[])for(let r of n.roller??[]){let l=Bs[r.type?.kode];if(!(!l||r.fratraadt||r.avregistrert)){if(r.person){if(r.person.erDoed)continue;let a=r.person.navn??{},i=[a.fornavn,a.mellomnavn,a.etternavn].filter(Boolean).join(" ");t.push({type:l,navn:i,fodselsdato:r.person.fodselsdato??null})}else if(r.enhet){let a=Array.isArray(r.enhet.navn)?r.enhet.navn.join(" "):r.enhet.navn;t.push({type:l,enhet_orgnr:r.enhet.organisasjonsnummer,enhet_navn:a})}}}return t}var R=class extends Error{constructor(t,n){super(t),this.name="BankidFeil",this.kode=n}},Ms={bankid:"urn:grn:authn:no:bankid",biometri:"urn:grn:authn:no:bankid:substantial"},Qn=e=>btoa(String.fromCharCode(...new Uint8Array(e))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),bt=e=>Uint8Array.from(atob(e.replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(e.length/4)*4,"=")),t=>t.charCodeAt(0)),Zn=e=>new TextDecoder().decode(e);function yt(e=32,t=globalThis.crypto){return Qn(t.getRandomValues(new Uint8Array(e)))}async function Ns(e,t=globalThis.crypto){return Qn(await t.subtle.digest("SHA-256",new TextEncoder().encode(e)))}function Xn({domene:e,klientId:t,redirect:n,hent:r=globalThis.fetch,krypto:l=globalThis.crypto,na:a=()=>Date.now()}){if(!/^[a-z0-9.-]+$/.test(e??""))throw new R("Ugyldig domene","oppsett");if(!t||!n)throw new R("Klient-ID og returadresse m\xE5 v\xE6re satt","oppsett");let i=`https://${e}`,u=null,o=null,p=async(k,_)=>{let f=await r(k,_),g=await f.json().catch(()=>null);if(!f.ok)throw new R(g?.error_description??g?.error??`Feil fra innloggingstjenesten (${f.status})`,g?.error??"tjeneste");return g},d=async()=>{if(!u){u=await p(`${i}/.well-known/openid-configuration`);for(let k of["authorization_endpoint","token_endpoint","jwks_uri"])if(new URL(u[k]).host!==e)throw u=null,new R(`Uventet adresse for ${k}`,"oppsett")}return u};return{async start({acr:k=Ms.bankid}={}){let _=await d(),f={verifiserer:yt(48,l),state:yt(16,l),nonce:yt(16,l)},g=new URL(_.authorization_endpoint);for(let[c,v]of Object.entries({response_type:"code",response_mode:"query",client_id:t,redirect_uri:n,scope:"openid",acr_values:k,state:f.state,nonce:f.nonce,code_challenge:await Ns(f.verifiserer,l),code_challenge_method:"S256"}))g.searchParams.set(c,v);return{url:g.href,husk:f}},async fullfor({sok:k,husk:_}){let f=new URLSearchParams(k);if(f.get("error"))throw new R(f.get("error_description")??f.get("error"),f.get("error"));if(!_?.state||f.get("state")!==_.state)throw new R("Innloggingen h\xF8rer ikke til denne nettleser\xF8kten","state");if(!f.get("code"))throw new R("Mangler kode fra innloggingstjenesten","kode");let g=await d(),c=await p(g.token_endpoint,{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({grant_type:"authorization_code",code:f.get("code"),redirect_uri:n,client_id:t,code_verifier:_.verifiserer})});if(!c?.id_token)throw new R("Fikk ikke ID-token","token");return this.kontroller(c.id_token,_.nonce)},async kontroller(k,_){let f=String(k).split(".");if(f.length!==3)throw new R("ID-tokenet har feil form","token");let g,c;try{g=JSON.parse(Zn(bt(f[0]))),c=JSON.parse(Zn(bt(f[1])))}catch{throw new R("ID-tokenet kan ikke leses","token")}if(g.alg!=="RS256")throw new R("ID-tokenet er signert med en algoritme vi ikke godtar","signatur");let v=await d(),m=async()=>(o??=(await p(v.jwks_uri)).keys??[]).find(O=>O.kid===g.kid&&O.kty==="RSA"),b=await m();if(b||(o=null,b=await m()),!b)throw new R("Fant ikke n\xF8kkelen ID-tokenet er signert med","signatur");let J=await l.subtle.importKey("jwk",{kty:b.kty,n:b.n,e:b.e,alg:"RS256",ext:!0},{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},!1,["verify"]);if(!await l.subtle.verify("RSASSA-PKCS1-v1_5",J,bt(f[2]),new TextEncoder().encode(`${f[0]}.${f[1]}`)))throw new R("Signaturen p\xE5 ID-tokenet stemmer ikke","signatur");if(c.iss!==v.issuer||v.issuer!==i)throw new R("ID-tokenet kommer fra feil utsteder","utsteder");if(![].concat(c.aud).includes(t))throw new R("ID-tokenet er utstedt til en annen applikasjon","mottaker");if(!_||c.nonce!==_)throw new R("ID-tokenet h\xF8rer ikke til denne innloggingen","nonce");let w=a()/1e3;if(!(c.exp>w-60))throw new R("ID-tokenet er utl\xF8pt","utlopt");if(c.nbf&&c.nbf>w+60)throw new R("ID-tokenet er ikke gyldig enn\xE5","utlopt");return Os(c)}}}function Os(e){let t=e.birthdate??e.dateofbirth??null;return{id:e.uniqueuserid??e.sub??null,navn:e.name??[e.given_name,e.family_name].filter(Boolean).join(" ")??null,fodselsdato:/^\d{4}-\d{2}-\d{2}$/.test(t??"")?t:null,niva:e.acr??e.authenticationtype??null,land:e.country??null}}var Rs={for_utbytte:{belop:"p_belop_per_aksje"},gi_fullmakt:{orgnr:"p_byra_orgnr"}},Us=(e,t={})=>Object.fromEntries((Ne[e]?.args??[]).map(n=>[Rs[e]?.[n]??`p_${n}`,t[n]??null]));function er({url:e,nokkel:t,hent:n=(...a)=>fetch(...a),lager:r=sessionStorage,opphav:l=location.origin}){let a=()=>{try{return JSON.parse(r.getItem("okt")??"null")}catch{return null}},i=_=>{_?r.setItem("okt",JSON.stringify(_)):r.removeItem("okt")},u=_=>({apikey:t,authorization:`Bearer ${_??t}`,"content-type":"application/json"}),o=async _=>{let f=await _.json().catch(()=>null);return new Error(f?.feil??f?.message??f?.error_description??`Feil fra tjeneren (${_.status})`)};async function p(){let _=a();if(!_?.refresh_token)return null;let f=await n(`${e}/auth/v1/token?grant_type=refresh_token`,{method:"POST",headers:u(),body:JSON.stringify({refresh_token:_.refresh_token})});if(!f.ok)return i(null),null;let g=await f.json(),c={..._,access_token:g.access_token,refresh_token:g.refresh_token,expires_at:g.expires_at};return i(c),c}async function d(_){let f=a();if(!f)throw new Error("Du er ikke innlogget");if(f.expires_at&&f.expires_at*1e3<Date.now()+3e4&&(f=await p()),!f)throw new Error("\xD8kten er utl\xF8pt. Logg inn p\xE5 nytt.");let g=await _(f.access_token);if(g.status===401){if(f=await p(),!f)throw new Error("\xD8kten er utl\xF8pt. Logg inn p\xE5 nytt.");g=await _(f.access_token)}if(!g.ok)throw await o(g);return g.status===204?null:g.json()}let k=(_,f,g)=>n(`${e}/functions/v1/${_}`,{method:"POST",headers:{...u(g),origin:l},body:JSON.stringify(f)});return{live:!0,okt:a,loggUt:()=>i(null),testpersoner:async()=>[],async loggInn({kode:_,verifiserer:f,nonce:g,redirect:c}){let v=await k("bankid-innlogging",{kode:_,verifiserer:f,nonce:g,redirect:c});if(!v.ok)throw await o(v);let m=await v.json();return i(m),m},leggTilSelskap:_=>d(f=>k("hent-selskap",{orgnr:_},f)),async tolkDokument(_,f){let g=()=>Object.assign(new Error("AI-tolkeren er ikke sl\xE5tt p\xE5 enn\xE5."),{kode:"ikke_slatt_pa"}),c=a();if(!c)throw new Error("Du er ikke innlogget");if(c.expires_at&&c.expires_at*1e3<Date.now()+3e4&&(c=await p()),!c)throw new Error("\xD8kten er utl\xF8pt. Logg inn p\xE5 nytt.");let v=await k("tolk-dokument",{selskap:_,fil:f},c.access_token);if(v.status===404)throw g();let m=await v.json().catch(()=>null);if(m?.kode==="ikke_slatt_pa")throw g();if(!v.ok||!m?.felt)throw new Error(m?.feil??"Dokumentet kunne ikke tolkes");return m.felt},som(){return{rpc:(_,f={})=>Ne[_]?d(g=>n(`${e}/rest/v1/rpc/${_}`,{method:"POST",headers:u(g),body:JSON.stringify(Us(_,f))})):Promise.reject(new Error(`Ukjent kall: ${_}`))}}}}var tr=`-- Styreportalen.ai: grunnmodell og tilgangsregler
-- Prinsipp: \xE5 se og \xE5 sende er to ulike rettigheter. Bare styreleder, daglig leder
-- eller et byr\xE5 med signert fullmakt kan bekrefte en innsending, og rollene m\xE5 v\xE6re
-- hentet fra Br\xF8nn\xF8ysund like f\xF8r bekreftelsen.

create extension if not exists btree_gist;

create type rolle_type as enum ('styreleder','daglig_leder','styremedlem','varamedlem','revisor','regnskapsforer');
create type tilgang_niva as enum ('leser','signerer','administrator');
create type tilgang_grunnlag as enum ('invitasjon','foresporsel');
create type tilgang_status as enum ('venter','aktiv','avslatt','trukket');
create type hendelse_type as enum ('stiftelse','overdragelse','kapitalforhoyelse','kapitalnedsettelse','splitt','utbytte');
create type dokument_status as enum ('utkast','til_signering','signert','arkivert');
create type forslag_type as enum ('aksjonaerregisteroppgave','registermelding','protokoll','arsregnskap');
create type forslag_status as enum ('mangler_opplysninger','klar_til_kontroll','venter_pa_kunde','bekreftet','sendt','levert');

create table person (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique,
  navn text not null,
  fodselsdato date,
  fnr_kryptert bytea,            -- f\xF8dselsnummer lagres aldri i klartekst
  epost text,
  mobil text,
  opprettet timestamptz not null default now()
);

create table selskap (
  id uuid primary key default gen_random_uuid(),
  orgnr text not null unique check (orgnr ~ '^[0-9]{9}$'),
  navn text not null,
  aksjekapital numeric(16,2),
  antall_aksjer bigint,
  palydende numeric(16,4),
  vedtektsdato date,
  signaturbestemmelse text,
  kreves_bekreftelser int not null default 1 check (kreves_bekreftelser between 1 and 5),
  brreg_hentet timestamptz,       -- siste gang selskap og roller ble hentet fra Br\xF8nn\xF8ysund
  opprettet timestamptz not null default now()
);

create table rolle (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  person_id uuid not null references person on delete cascade,
  type rolle_type not null,
  gyldig_fra date,
  gyldig_til date,                -- settes n\xE5r rollen ikke lenger st\xE5r i registeret
  unique (selskap_id, person_id, type)
);

create table tilgang (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  person_id uuid not null references person on delete cascade,
  niva tilgang_niva not null default 'leser',
  grunnlag tilgang_grunnlag not null,
  status tilgang_status not null default 'venter',
  godkjent_av uuid references person,
  godkjent_tid timestamptz,
  opprettet timestamptz not null default now(),
  unique (selskap_id, person_id)
);

create table byra (
  id uuid primary key default gen_random_uuid(),
  orgnr text not null unique check (orgnr ~ '^[0-9]{9}$'),
  navn text not null
);

create table byra_medarbeider (
  byra_id uuid not null references byra on delete cascade,
  person_id uuid not null references person on delete cascade,
  primary key (byra_id, person_id)
);

create table fullmakt (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  byra_id uuid not null references byra on delete cascade,
  omfang forslag_type[] not null check (cardinality(omfang) > 0),
  signert_av uuid not null references person,
  signert_tid timestamptz not null default now(),
  gyldig_til date,
  trukket_tid timestamptz
);

create table aksjeklasse (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  navn text not null default 'Ordin\xE6re aksjer',
  unique (selskap_id, navn)
);

create table aksjonaer (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  person_id uuid references person,
  eier_orgnr text check (eier_orgnr ~ '^[0-9]{9}$'),
  navn text not null,
  check (person_id is not null or eier_orgnr is not null)
);

create table aksjepost (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  klasse_id uuid not null references aksjeklasse on delete cascade,
  aksjonaer_id uuid not null references aksjonaer on delete cascade,
  fra_nr bigint not null check (fra_nr >= 1),
  til_nr bigint not null,
  ervervet date not null,
  avhendet date,
  check (til_nr >= fra_nr),
  -- ett aksjenummer kan bare ha \xE9n eier om gangen
  exclude using gist (klasse_id with =, int8range(fra_nr, til_nr, '[]') with &&) where (avhendet is null)
);

create table dokument (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  type text not null,
  tittel text not null,
  status dokument_status not null default 'utkast',
  innhold text,
  kravsjekk jsonb,
  opprettet_av uuid references person,
  opprettet timestamptz not null default now()
);

create table signatur (
  id uuid primary key default gen_random_uuid(),
  dokument_id uuid not null references dokument on delete cascade,
  person_id uuid not null references person,
  signert_tid timestamptz not null default now(),
  metode text not null default 'bankid',
  unique (dokument_id, person_id)
);

create table hendelse (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  type hendelse_type not null,
  dato date not null,
  data jsonb not null default '{}',
  dokument_id uuid references dokument
);

create table forslag (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  type forslag_type not null,
  periode text,
  status forslag_status not null default 'klar_til_kontroll',
  data jsonb not null default '{}',
  frist date,
  opprettet timestamptz not null default now()
);

create table bekreftelse (
  id uuid primary key default gen_random_uuid(),
  forslag_id uuid not null references forslag on delete cascade,
  person_id uuid not null references person,
  tid timestamptz not null default now(),
  rolle_sjekket_tid timestamptz not null,
  unique (forslag_id, person_id)
);

create table frist (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  type forslag_type not null,
  dato date not null,
  ansvarlig uuid references person,
  stedfortreder uuid references person,
  forhandsbekreftelse boolean not null default false,
  levert_tid timestamptz
);

create table varsel (
  id uuid primary key default gen_random_uuid(),
  frist_id uuid not null references frist on delete cascade,
  person_id uuid not null references person,
  kanal text not null check (kanal in ('epost','sms')),
  planlagt timestamptz not null,
  sendt timestamptz
);

create table logg (
  id bigint generated always as identity primary key,
  selskap_id uuid references selskap on delete cascade,
  person_id uuid references person,
  handling text not null,
  detaljer jsonb not null default '{}',
  tid timestamptz not null default now()
);

create index on rolle (person_id) where gyldig_til is null;
create index on tilgang (person_id) where status = 'aktiv';
create index on aksjepost (selskap_id) where avhendet is null;
create index on forslag (selskap_id, status);
create index on frist (dato) where levert_tid is null;

-- ---------- Hjelpefunksjoner ----------

create function min_person_id() returns uuid
language sql stable security definer set search_path = public as $$
  select id from person where auth_user_id = auth.uid()
$$;

create function er_admin(p_selskap uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from rolle
    where selskap_id = p_selskap and person_id = min_person_id()
      and type in ('styreleder','daglig_leder') and gyldig_til is null)
$$;

create function har_fullmakt(p_selskap uuid, p_oppgave forslag_type default null) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from fullmakt f
    join byra_medarbeider m on m.byra_id = f.byra_id
    where f.selskap_id = p_selskap and m.person_id = min_person_id()
      and f.trukket_tid is null
      and (f.gyldig_til is null or f.gyldig_til >= current_date)
      and (p_oppgave is null or p_oppgave = any (f.omfang)))
$$;

create function har_tilgang(p_selskap uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from rolle where selskap_id = p_selskap and person_id = min_person_id() and gyldig_til is null)
      or exists (select 1 from tilgang where selskap_id = p_selskap and person_id = min_person_id() and status = 'aktiv')
      or har_fullmakt(p_selskap)
$$;

create function kan_redigere(p_selskap uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select er_admin(p_selskap) or har_fullmakt(p_selskap)
$$;

create function kan_sende(p_selskap uuid, p_oppgave forslag_type) returns boolean
language sql stable security definer set search_path = public as $$
  select er_admin(p_selskap) or har_fullmakt(p_selskap, p_oppgave)
$$;

-- ---------- Bekreftelse: siste kontroll f\xF8r noe kan sendes ----------

create function bekreftelse_kontroll() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  f forslag;
  s selskap;
  antall int;
begin
  select * into f from forslag where id = new.forslag_id;
  select * into s from selskap where id = f.selskap_id;
  new.person_id := min_person_id();
  if new.person_id is null then
    raise exception 'Ikke innlogget';
  end if;
  if f.status not in ('klar_til_kontroll','venter_pa_kunde') then
    raise exception 'Forslaget kan ikke bekreftes i status %', f.status;
  end if;
  if not kan_sende(f.selskap_id, f.type) then
    raise exception 'Du har ikke myndighet til \xE5 bekrefte for %', s.navn;
  end if;
  if s.brreg_hentet is null or s.brreg_hentet < now() - interval '15 minutes' then
    raise exception 'Roller m\xE5 hentes p\xE5 nytt fra Br\xF8nn\xF8ysund f\xF8r bekreftelse';
  end if;
  new.tid := now();
  new.rolle_sjekket_tid := s.brreg_hentet;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (f.selskap_id, new.person_id, 'bekreftet_forslag', jsonb_build_object('forslag', f.id, 'type', f.type, 'periode', f.periode));
  select count(*) + 1 into antall from bekreftelse where forslag_id = f.id;
  if antall >= s.kreves_bekreftelser then
    update forslag set status = 'bekreftet' where id = f.id;
  end if;
  return new;
end $$;

create trigger bekreftelse_kontroll before insert on bekreftelse
for each row execute function bekreftelse_kontroll();

create function logg_er_endelig() returns trigger language plpgsql as $$
begin raise exception 'Loggen kan ikke endres'; end $$;
create trigger logg_er_endelig before update or delete on logg
for each row execute function logg_er_endelig();

-- ---------- Radniv\xE5sikkerhet ----------

alter table person enable row level security;
alter table selskap enable row level security;
alter table rolle enable row level security;
alter table tilgang enable row level security;
alter table byra enable row level security;
alter table byra_medarbeider enable row level security;
alter table fullmakt enable row level security;
alter table aksjeklasse enable row level security;
alter table aksjonaer enable row level security;
alter table aksjepost enable row level security;
alter table dokument enable row level security;
alter table signatur enable row level security;
alter table hendelse enable row level security;
alter table forslag enable row level security;
alter table bekreftelse enable row level security;
alter table frist enable row level security;
alter table varsel enable row level security;
alter table logg enable row level security;

-- Selskap, roller og register: lesing for dem med tilgang. Skriving skjer bare fra serveren (Br\xF8nn\xF8ysund-synk).
create policy les on selskap for select to authenticated using (har_tilgang(id));
create policy les on rolle for select to authenticated using (har_tilgang(selskap_id));
create policy les on person for select to authenticated using (
  auth_user_id = auth.uid()
  or exists (select 1 from rolle r where r.person_id = person.id and har_tilgang(r.selskap_id)));

-- Tilgang: alle kan be om tilgang for seg selv, bare administrator kan godkjenne.
create policy les on tilgang for select to authenticated using (person_id = min_person_id() or er_admin(selskap_id));
create policy be_om on tilgang for insert to authenticated with check (
  person_id = min_person_id() and status = 'venter' and grunnlag = 'foresporsel' and niva = 'leser' and godkjent_av is null);
create policy inviter on tilgang for insert to authenticated with check (er_admin(selskap_id) and grunnlag = 'invitasjon');
create policy godkjenn on tilgang for update to authenticated using (er_admin(selskap_id)) with check (er_admin(selskap_id));

-- Byr\xE5 og fullmakt: bare en med myndighet i selskapet kan gi eller trekke fullmakt.
create policy les on byra for select to authenticated using (
  exists (select 1 from byra_medarbeider m where m.byra_id = byra.id and m.person_id = min_person_id())
  or exists (select 1 from fullmakt f where f.byra_id = byra.id and har_tilgang(f.selskap_id)));
create policy les on byra_medarbeider for select to authenticated using (person_id = min_person_id());
create policy les on fullmakt for select to authenticated using (
  har_tilgang(selskap_id)
  or exists (select 1 from byra_medarbeider m where m.byra_id = fullmakt.byra_id and m.person_id = min_person_id()));
create policy gi on fullmakt for insert to authenticated with check (er_admin(selskap_id) and signert_av = min_person_id());
create policy trekk on fullmakt for update to authenticated using (er_admin(selskap_id)) with check (er_admin(selskap_id));

-- Selskapets innhold: lese med tilgang, endre med myndighet eller fullmakt.
create policy les on aksjeklasse for select to authenticated using (har_tilgang(selskap_id));
create policy endre on aksjeklasse for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));
create policy les on aksjonaer for select to authenticated using (har_tilgang(selskap_id));
create policy endre on aksjonaer for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));
create policy les on aksjepost for select to authenticated using (har_tilgang(selskap_id));
create policy endre on aksjepost for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));
create policy les on hendelse for select to authenticated using (har_tilgang(selskap_id));
create policy endre on hendelse for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));
create policy les on dokument for select to authenticated using (har_tilgang(selskap_id));
create policy endre on dokument for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));
create policy les on forslag for select to authenticated using (har_tilgang(selskap_id));
create policy endre on forslag for all to authenticated using (kan_redigere(selskap_id)) with check (kan_redigere(selskap_id));
create policy les on frist for select to authenticated using (har_tilgang(selskap_id));
create policy endre on frist for all to authenticated using (er_admin(selskap_id)) with check (er_admin(selskap_id));
create policy les on varsel for select to authenticated using (person_id = min_person_id());

-- Signatur: man signerer bare for seg selv, og bare med rolle i selskapet.
create policy les on signatur for select to authenticated using (
  exists (select 1 from dokument d where d.id = signatur.dokument_id and har_tilgang(d.selskap_id)));
create policy signer on signatur for insert to authenticated with check (
  person_id = min_person_id()
  and exists (select 1 from dokument d join rolle r on r.selskap_id = d.selskap_id
              where d.id = signatur.dokument_id and d.status = 'til_signering'
                and r.person_id = min_person_id() and r.gyldig_til is null));

-- Bekreftelse: bare den som kan sende. Triggeren gj\xF8r kontrollen en gang til.
create policy les on bekreftelse for select to authenticated using (
  exists (select 1 from forslag f where f.id = bekreftelse.forslag_id and har_tilgang(f.selskap_id)));
create policy bekreft on bekreftelse for insert to authenticated with check (
  exists (select 1 from forslag f where f.id = bekreftelse.forslag_id and kan_sende(f.selskap_id, f.type)));

-- Logg: bare administrator kan lese. Ingen kan skrive direkte.
create policy les on logg for select to authenticated using (er_admin(selskap_id));
`;var nr=`-- Status "bekreftet", "sendt" og "levert" kan bare settes av serveren eller via en gyldig bekreftelse,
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
`;var rr=`-- Styreportalen: kobling mot Enhetsregisteret og automatiske rettigheter
-- Selskap og roller hentes fra Br\xF8nn\xF8ysund og er eneste kilde til hvem som har myndighet.

alter table selskap
  add column stiftelsesdato date,
  add column siste_arsregnskap int,            -- siste regnskaps\xE5r som er levert til Regnskapsregisteret
  add column konkurs boolean not null default false,
  add column under_avvikling boolean not null default false,
  add column brreg_avvik jsonb not null default '[]';  -- avvik mellom registeret og portalen ved siste henting

-- Revisor og regnskapsf\xF8rer er som regel foretak, ikke personer
alter table rolle
  alter column person_id drop not null,
  add column enhet_orgnr text check (enhet_orgnr ~ '^[0-9]{9}$'),
  add column enhet_navn text,
  add constraint rolle_person_eller_enhet check ((person_id is null) <> (enhet_orgnr is null));
create unique index rolle_enhet_unik on rolle (selskap_id, enhet_orgnr, type) where enhet_orgnr is not null;

-- Hvilket niv\xE5 en rolle gir. Styreleder og daglig leder styrer selskapet i portalen,
-- styremedlem kan signere, \xF8vrige roller kan lese.
create function niva_for_rolle(p_type rolle_type) returns tilgang_niva
language sql immutable as $$
  select case p_type
    when 'styreleder' then 'administrator'
    when 'daglig_leder' then 'administrator'
    when 'styremedlem' then 'signerer'
    else 'leser' end::tilgang_niva
$$;

-- Innlogget brukers niv\xE5 i et selskap: det h\xF8yeste av rolle i registeret og godkjent tilgang.
create function mitt_niva(p_selskap uuid) returns tilgang_niva
language sql stable security definer set search_path = public as $$
  select max(niva) from (
    select niva_for_rolle(type) as niva from rolle
      where selskap_id = p_selskap and person_id = min_person_id() and gyldig_til is null
    union all
    select niva from tilgang
      where selskap_id = p_selskap and person_id = min_person_id() and status = 'aktiv'
  ) n
$$;

-- Skriver ferdig tolkede data fra Enhetsregisteret inn i modellen, i \xE9n transaksjon.
-- p_enhet:  {orgnr, navn, aksjekapital, antall_aksjer, vedtektsdato, stiftelsesdato, siste_arsregnskap, konkurs, under_avvikling}
-- p_roller: [{type, navn, fodselsdato} | {type, enhet_orgnr, enhet_navn}]
-- Kalles bare fra tjeneren (ikke av innloggede brukere).
create function brreg_oppdater(p_enhet jsonb, p_roller jsonb) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_selskap uuid;
  v_gammel selskap;
  v_avvik jsonb := '[]';
  r jsonb;
  v_person uuid;
  v_sett uuid[] := '{}';
  v_rolle uuid;
begin
  if (p_enhet->>'orgnr') !~ '^[0-9]{9}$' then raise exception 'Ugyldig organisasjonsnummer'; end if;
  select * into v_gammel from selskap where orgnr = p_enhet->>'orgnr';

  -- Avvik: portalen har egne tall (aksjeeierbok, vedtekter) som ikke stemmer med registeret
  if v_gammel.id is not null then
    if v_gammel.aksjekapital is distinct from (p_enhet->>'aksjekapital')::numeric and v_gammel.aksjekapital is not null then
      v_avvik := v_avvik || jsonb_build_object('felt','aksjekapital','portal',v_gammel.aksjekapital,'register',(p_enhet->>'aksjekapital')::numeric);
    end if;
    if v_gammel.antall_aksjer is distinct from (p_enhet->>'antall_aksjer')::bigint and v_gammel.antall_aksjer is not null then
      v_avvik := v_avvik || jsonb_build_object('felt','antall_aksjer','portal',v_gammel.antall_aksjer,'register',(p_enhet->>'antall_aksjer')::bigint);
    end if;
    if v_gammel.vedtektsdato is distinct from (p_enhet->>'vedtektsdato')::date and v_gammel.vedtektsdato is not null then
      v_avvik := v_avvik || jsonb_build_object('felt','vedtektsdato','portal',v_gammel.vedtektsdato,'register',(p_enhet->>'vedtektsdato')::date);
    end if;
  end if;

  insert into selskap (orgnr, navn, aksjekapital, antall_aksjer, palydende, vedtektsdato, stiftelsesdato,
                       siste_arsregnskap, konkurs, under_avvikling, brreg_hentet, brreg_avvik)
  values (p_enhet->>'orgnr', p_enhet->>'navn', (p_enhet->>'aksjekapital')::numeric, (p_enhet->>'antall_aksjer')::bigint,
          case when (p_enhet->>'antall_aksjer')::bigint > 0 then (p_enhet->>'aksjekapital')::numeric / (p_enhet->>'antall_aksjer')::bigint end,
          (p_enhet->>'vedtektsdato')::date, (p_enhet->>'stiftelsesdato')::date, (p_enhet->>'siste_arsregnskap')::int,
          coalesce((p_enhet->>'konkurs')::boolean, false), coalesce((p_enhet->>'under_avvikling')::boolean, false), now(), '[]')
  on conflict (orgnr) do update set
    navn = excluded.navn,
    -- Registeret overstyrer ikke portalens tall n\xE5r de avviker: avviket vises til kunden, som avgj\xF8r.
    aksjekapital = case when v_avvik = '[]' then excluded.aksjekapital else selskap.aksjekapital end,
    antall_aksjer = case when v_avvik = '[]' then excluded.antall_aksjer else selskap.antall_aksjer end,
    palydende = case when v_avvik = '[]' then excluded.palydende else selskap.palydende end,
    vedtektsdato = case when v_avvik = '[]' then excluded.vedtektsdato else selskap.vedtektsdato end,
    stiftelsesdato = excluded.stiftelsesdato,
    siste_arsregnskap = excluded.siste_arsregnskap,
    konkurs = excluded.konkurs,
    under_avvikling = excluded.under_avvikling,
    brreg_hentet = now(),
    brreg_avvik = v_avvik
  returning id into v_selskap;

  for r in select * from jsonb_array_elements(p_roller) loop
    if r ? 'enhet_orgnr' then
      insert into rolle (selskap_id, enhet_orgnr, enhet_navn, type, gyldig_til)
      values (v_selskap, r->>'enhet_orgnr', r->>'enhet_navn', (r->>'type')::rolle_type, null)
      on conflict (selskap_id, enhet_orgnr, type) where enhet_orgnr is not null
        do update set gyldig_til = null, enhet_navn = excluded.enhet_navn
      returning id into v_rolle;
    else
      -- \xC5pne data gir bare navn og f\xF8dselsdato. En person uten f\xF8dselsdato kan ikke knyttes sikkert og hoppes over.
      if r->>'fodselsdato' is null then continue; end if;
      select id into v_person from person
        where lower(navn) = lower(r->>'navn') and fodselsdato = (r->>'fodselsdato')::date
        order by (auth_user_id is not null) desc, opprettet limit 1;
      if v_person is null then
        insert into person (navn, fodselsdato) values (r->>'navn', (r->>'fodselsdato')::date) returning id into v_person;
      end if;
      insert into rolle (selskap_id, person_id, type, gyldig_til)
      values (v_selskap, v_person, (r->>'type')::rolle_type, null)
      on conflict (selskap_id, person_id, type) do update set gyldig_til = null
      returning id into v_rolle;
    end if;
    v_sett := v_sett || v_rolle;
  end loop;

  -- Roller som ikke lenger st\xE5r i registeret avsluttes. Da faller rettighetene bort med en gang.
  update rolle set gyldig_til = current_date
    where selskap_id = v_selskap and gyldig_til is null and not (id = any (v_sett));

  insert into logg (selskap_id, handling, detaljer)
  values (v_selskap, 'brreg_hentet', jsonb_build_object('roller', jsonb_array_length(p_roller), 'avvik', v_avvik));
  return v_selskap;
end $$;

-- Knytter en nettopp innlogget bruker til personen som st\xE5r i registeret.
-- Kalles bare fra tjeneren, etter at BankID har bekreftet navn og f\xF8dselsdato.
-- Flere treff (samme navn og f\xF8dselsdato) gir ingen kobling: da m\xE5 f\xF8dselsnummer avgj\xF8re.
create function knytt_innlogget(p_auth_user uuid, p_navn text, p_fodselsdato date) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_person uuid;
  v_antall int;
begin
  select id into v_person from person where auth_user_id = p_auth_user;
  if v_person is not null then return v_person; end if;
  select count(*), (array_agg(id))[1] into v_antall, v_person from person
    where auth_user_id is null and lower(navn) = lower(p_navn) and fodselsdato = p_fodselsdato;
  if v_antall > 1 then raise exception 'Flere personer med samme navn og f\xF8dselsdato. M\xE5 avgj\xF8res med f\xF8dselsnummer.'; end if;
  if v_antall = 1 then
    update person set auth_user_id = p_auth_user where id = v_person;
  else
    insert into person (auth_user_id, navn, fodselsdato) values (p_auth_user, p_navn, p_fodselsdato) returning id into v_person;
  end if;
  insert into logg (person_id, handling) values (v_person, 'innlogget_knyttet');
  return v_person;
end $$;

-- Supabase gir som standard alle roller rett til \xE5 kj\xF8re funksjoner i public. Disse to er bare for tjeneren.
revoke execute on function brreg_oppdater(jsonb, jsonb) from public;
revoke execute on function knytt_innlogget(uuid, text, date) from public;
do $$
declare r text;
begin
  foreach r in array array['anon','authenticated'] loop
    if exists (select 1 from pg_roles where rolname = r) then
      execute format('revoke execute on function brreg_oppdater(jsonb, jsonb) from %I', r);
      execute format('revoke execute on function knytt_innlogget(uuid, text, date) from %I', r);
    end if;
  end loop;
end $$;
`;var sr=`-- Styreportalen: aksjeeierbok med aksjenummer, og forslag til aksjon\xE6rregisteroppgaven.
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
`;var ar=`-- Styreportalen: det nettappen leser. Alle funksjonene kj\xF8rer som innlogget bruker (ikke security definer),
-- s\xE5 radniv\xE5sikkerheten avgj\xF8r hva som kommer ut.

create function meg() returns jsonb language sql stable as $$
  select jsonb_build_object('id', id, 'navn', navn) from person where auth_user_id = auth.uid()
$$;

create function mine_selskaper()
returns table (id uuid, orgnr text, navn text, roller text[], niva tilgang_niva, fullmakt boolean,
               klare int, mangler int, neste_frist date, avvik int)
language sql stable as $$
  select s.id, s.orgnr, s.navn,
    coalesce((select array_agg(r.type::text order by r.type) from rolle r
              where r.selskap_id = s.id and r.person_id = min_person_id() and r.gyldig_til is null), '{}'),
    mitt_niva(s.id), har_fullmakt(s.id),
    (select count(*)::int from forslag f where f.selskap_id = s.id and f.status in ('klar_til_kontroll', 'venter_pa_kunde')),
    (select count(*)::int from forslag f where f.selskap_id = s.id and f.status = 'mangler_opplysninger'),
    (select min(f.frist) from forslag f where f.selskap_id = s.id and f.status not in ('sendt', 'levert')),
    jsonb_array_length(s.brreg_avvik)
      + (select count(*)::int from jsonb_array_elements(aksjeeierbok_kontroll(s.id)) k where k->>'kode' <> 'tom')
  from selskap s
  order by s.navn
$$;

create function mine_forslag()
returns table (id uuid, selskap_id uuid, selskap text, type forslag_type, periode text, status forslag_status,
               frist date, antall_mangler int, kan_bekrefte boolean)
language sql stable as $$
  select f.id, s.id, s.navn, f.type, f.periode, f.status, f.frist,
    coalesce(jsonb_array_length(f.data->'mangler'), 0), kan_sende(s.id, f.type)
  from forslag f join selskap s on s.id = f.selskap_id
  where f.status in ('mangler_opplysninger', 'klar_til_kontroll', 'venter_pa_kunde')
  order by f.frist nulls last, s.navn
$$;

create function selskap_oversikt(p_selskap uuid) returns jsonb language sql stable as $$
  select jsonb_build_object(
    'id', s.id, 'orgnr', s.orgnr, 'navn', s.navn,
    'aksjekapital', s.aksjekapital, 'antall_aksjer', s.antall_aksjer, 'palydende', s.palydende,
    'vedtektsdato', s.vedtektsdato, 'stiftelsesdato', s.stiftelsesdato, 'siste_arsregnskap', s.siste_arsregnskap,
    'konkurs', s.konkurs, 'under_avvikling', s.under_avvikling,
    'brreg_hentet', s.brreg_hentet, 'brreg_avvik', s.brreg_avvik,
    'niva', mitt_niva(s.id), 'fullmakt', har_fullmakt(s.id), 'kan_redigere', kan_redigere(s.id),
    'roller', coalesce((select jsonb_agg(jsonb_build_object('type', r.type, 'navn', coalesce(p.navn, r.enhet_navn),
                 'meg', r.person_id is not null and r.person_id = min_person_id()) order by r.type, coalesce(p.navn, r.enhet_navn))
               from rolle r left join person p on p.id = r.person_id
               where r.selskap_id = s.id and r.gyldig_til is null), '[]'),
    'bok', jsonb_build_object(
      'aksjer', (select coalesce(sum(antall), 0) from aksjeeierbok_per(s.id)),
      'eiere', (select count(*) from aksjeeierbok_per(s.id)),
      'kontroll', aksjeeierbok_kontroll(s.id)),
    'forslag', coalesce((select jsonb_agg(jsonb_build_object('id', f.id, 'type', f.type, 'periode', f.periode,
                 'status', f.status, 'frist', f.frist, 'mangler', coalesce(f.data->'mangler', '[]'),
                 'bekreft', coalesce(f.data->'bekreft', '[]'), 'kan_bekrefte', kan_sende(s.id, f.type)) order by f.frist)
               from forslag f where f.selskap_id = s.id), '[]'))
  from selskap s where s.id = p_selskap
$$;
`;var lr=`-- Egen fil: en ny enum-verdi kan ikke brukes i samme transaksjon som den legges til.
alter type forslag_type add value if not exists 'generalforsamling';
`;var ir=`-- Styreportalen: fristvakt. Fristreglene og varslingsl\xF8pet regnes ut i tjenerkoden (src/fristvakt.mjs).
-- Databasen lagrer fristene, hvem som har ansvar, og en logg over varsler. Ingenting sendes herfra.

alter table frist
  add column periode text,
  add column mal_dato date,           -- datoen portalen styrer mot: siste virkedag p\xE5 eller f\xF8r lovens dato
  add column utsatt_til date,         -- neste virkedag n\xE5r lovens dato faller p\xE5 helg eller helligdag. M\xE5 verifiseres f\xF8r den brukes.
  add column verifiser text,          -- hva som er usikkert ved denne fristen
  add column forhand_gitt_av uuid references person,
  add column forhand_gitt_tid timestamptz;
create unique index frist_en_per_periode on frist (selskap_id, type, periode) where periode is not null;

alter table varsel
  add column trinn text not null default '',
  add column dag date,
  add column handling text not null default 'varsel';
alter table varsel drop constraint varsel_kanal_check;
alter table varsel add constraint varsel_kanal_check check (kanal in ('epost', 'sms', 'system'));
alter table varsel alter column person_id drop not null;
create unique index varsel_en_per_dag on varsel (frist_id, coalesce(person_id, '00000000-0000-0000-0000-000000000000'), kanal, trinn, dag);

-- Fristene endres bare gjennom funksjonene, slik at endringer loggf\xF8res.
drop policy endre on frist;

-- Oppretter eller oppdaterer \xE5rets frister for et selskap. Bare tjeneren.
-- p_frister: [{type, periode, dato, mal_dato, utsatt_til, verifiser}]
create function fristvakt_sett(p_selskap uuid, p_frister jsonb) returns int
language plpgsql security definer set search_path = public as $$
declare f jsonb; n int := 0; v_leder uuid;
begin
  select person_id into v_leder from rolle
    where selskap_id = p_selskap and type = 'styreleder' and gyldig_til is null and person_id is not null limit 1;
  for f in select * from jsonb_array_elements(p_frister) loop
    insert into frist (selskap_id, type, periode, dato, mal_dato, utsatt_til, verifiser, ansvarlig)
    values (p_selskap, (f->>'type')::forslag_type, f->>'periode', (f->>'dato')::date, (f->>'mal_dato')::date,
            (f->>'utsatt_til')::date, f->>'verifiser', v_leder)
    on conflict (selskap_id, type, periode) where periode is not null
      do update set dato = excluded.dato, mal_dato = excluded.mal_dato, utsatt_til = excluded.utsatt_til, verifiser = excluded.verifiser;
    n := n + 1;
  end loop;
  return n;
end $$;

-- Ansvarlig og stedfortreder. Bare styreleder eller daglig leder, og bare personer med rolle i selskapet.
create function sett_fristansvar(p_frist uuid, p_ansvarlig uuid, p_stedfortreder uuid) returns void
language plpgsql security definer set search_path = public as $$
declare f frist;
begin
  select * into f from frist where id = p_frist;
  if f.id is null or (auth.uid() is not null and not er_admin(f.selskap_id)) then raise exception 'Du har ikke myndighet til \xE5 endre fristansvar'; end if;
  if p_ansvarlig is not null and p_ansvarlig = p_stedfortreder then raise exception 'Ansvarlig og stedfortreder m\xE5 v\xE6re to personer'; end if;
  if exists (select 1 from unnest(array[p_ansvarlig, p_stedfortreder]) x(pid)
             where pid is not null and not exists (select 1 from rolle r where r.selskap_id = f.selskap_id and r.person_id = pid and r.gyldig_til is null)) then
    raise exception 'Ansvarlig og stedfortreder m\xE5 ha en rolle i selskapet';
  end if;
  update frist set ansvarlig = p_ansvarlig, stedfortreder = p_stedfortreder where id = p_frist;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (f.selskap_id, min_person_id(), 'fristansvar_endret', jsonb_build_object('frist', p_frist, 'ansvarlig', p_ansvarlig, 'stedfortreder', p_stedfortreder));
end $$;

-- Forh\xE5ndsbekreftelse: sl\xE5s p\xE5 og av av styreleder eller daglig leder selv, aldri av tjeneren eller et byr\xE5.
create function sett_forhandsbekreftelse(p_frist uuid, p_pa boolean) returns void
language plpgsql security definer set search_path = public as $$
declare f frist;
begin
  select * into f from frist where id = p_frist;
  if f.id is null or min_person_id() is null or not er_admin(f.selskap_id) then
    raise exception 'Bare styreleder eller daglig leder kan gi forh\xE5ndsbekreftelse';
  end if;
  update frist set forhandsbekreftelse = p_pa,
    forhand_gitt_av = case when p_pa then min_person_id() end,
    forhand_gitt_tid = case when p_pa then now() end
  where id = p_frist;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (f.selskap_id, min_person_id(), case when p_pa then 'forhandsbekreftelse_gitt' else 'forhandsbekreftelse_trukket' end, jsonb_build_object('frist', p_frist));
end $$;

-- Alt fristvakten trenger for \xE5 avgj\xF8re dagens handlinger, for alle \xE5pne frister. Bare tjeneren.
create function fristvakt_grunnlag() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'frist_id', f.id, 'selskap_id', s.id, 'selskap', s.navn, 'type', f.type, 'periode', f.periode,
    'dato', f.dato, 'mal_dato', coalesce(f.mal_dato, f.dato),
    'ansvarlig', f.ansvarlig, 'stedfortreder', f.stedfortreder,
    'forhandsbekreftelse', f.forhandsbekreftelse, 'forhand_gitt_tid', f.forhand_gitt_tid,
    'forslag_id', fo.id, 'forslag_status', fo.status,
    'bok_endret_etter_forhand', f.forhand_gitt_tid is not null and exists (
       select 1 from hendelse h where h.selskap_id = s.id and h.opprettet > f.forhand_gitt_tid),
    'styre', coalesce((select jsonb_agg(distinct r.person_id) from rolle r
       where r.selskap_id = s.id and r.gyldig_til is null and r.person_id is not null and r.type in ('styreleder', 'styremedlem')), '[]'),
    'kan_bekrefte', coalesce((select jsonb_agg(distinct x.pid) from (
         select r.person_id as pid from rolle r
           where r.selskap_id = s.id and r.gyldig_til is null and r.person_id is not null and r.type in ('styreleder', 'daglig_leder')
         union
         select m.person_id from fullmakt fm join byra_medarbeider m on m.byra_id = fm.byra_id
           where fm.selskap_id = s.id and fm.trukket_tid is null and (fm.gyldig_til is null or fm.gyldig_til >= current_date)
             and f.type = any (fm.omfang)) x), '[]')
  ) order by f.dato, s.navn), '[]')
  from frist f
  join selskap s on s.id = f.selskap_id
  left join forslag fo on fo.selskap_id = f.selskap_id and fo.type = f.type and fo.periode = f.periode
  where f.levert_tid is null
$$;

-- F\xF8rer dagens handlinger i varselloggen. Samme handling f\xF8res bare \xE9n gang per dag. Bare tjeneren.
-- p_handlinger: [{frist_id, person_id, kanal, trinn, handling}]
create function fristvakt_logg(p_dag date, p_handlinger jsonb) returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  with ny as (
    insert into varsel (frist_id, person_id, kanal, trinn, handling, dag, planlagt)
    select (h->>'frist_id')::uuid, (h->>'person_id')::uuid, h->>'kanal', h->>'trinn', h->>'handling', p_dag, p_dag::timestamptz
    from jsonb_array_elements(p_handlinger) h
    on conflict do nothing
    returning 1)
  select count(*) into n from ny;
  return n;
end $$;

-- Fristoversikten for et selskap. Kj\xF8rer som innlogget bruker.
create function selskap_frister(p_selskap uuid) returns jsonb language sql stable as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', f.id, 'type', f.type, 'periode', f.periode, 'dato', f.dato, 'mal_dato', f.mal_dato, 'utsatt_til', f.utsatt_til,
    'verifiser', f.verifiser, 'levert_tid', f.levert_tid, 'forhandsbekreftelse', f.forhandsbekreftelse,
    'ansvarlig', (select navn from person where id = f.ansvarlig),
    'stedfortreder', (select navn from person where id = f.stedfortreder),
    'forslag_status', (select fo.status from forslag fo where fo.selskap_id = f.selskap_id and fo.type = f.type and fo.periode = f.periode)
  ) order by f.dato), '[]')
  from frist f where f.selskap_id = p_selskap
$$;

do $$
declare f text;
begin
  foreach f in array array['fristvakt_sett(uuid, jsonb)', 'fristvakt_grunnlag()', 'fristvakt_logg(date, jsonb)',
                           'sett_fristansvar(uuid, uuid, uuid)', 'sett_forhandsbekreftelse(uuid, boolean)'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
  end loop;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    revoke execute on function fristvakt_sett(uuid, jsonb) from authenticated;
    revoke execute on function fristvakt_grunnlag() from authenticated;
    revoke execute on function fristvakt_logg(date, jsonb) from authenticated;
  end if;
end $$;
`;var or=`-- Styreportalen: byr\xE5delen. Klientliste, kontroll og samlet godkjenning, og fullmakter med avgrenset omfang.
-- To niv\xE5er: et byr\xE5 kan forberede og kontrollere (kunden bekrefter selv), eller ogs\xE5 bekrefte p\xE5 fullmakt for oppgavene i omfanget.

alter table fullmakt add column bare_forberede boolean not null default false;
alter table forslag add column kontrollert_av uuid references person, add column kontrollert_tid timestamptz;

-- Fullmakt til \xE5 bekrefte en oppgave krever at fullmakten ikke er begrenset til forberedelse.
create or replace function har_fullmakt(p_selskap uuid, p_oppgave forslag_type default null) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from fullmakt f
    join byra_medarbeider m on m.byra_id = f.byra_id
    where f.selskap_id = p_selskap and m.person_id = min_person_id()
      and f.trukket_tid is null
      and (f.gyldig_til is null or f.gyldig_til >= current_date)
      and (p_oppgave is null or (not f.bare_forberede and p_oppgave = any (f.omfang))))
$$;

-- En fullmakt kan ikke utvides etter at den er signert. Den kan bare trekkes eller forkortes.
create function fullmakt_vern() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'UPDATE' then
    if (new.selskap_id, new.byra_id, new.omfang, new.signert_av, new.signert_tid, new.bare_forberede)
       is distinct from (old.selskap_id, old.byra_id, old.omfang, old.signert_av, old.signert_tid, old.bare_forberede) then
      raise exception 'En fullmakt kan ikke endres. Trekk den og gi en ny.';
    end if;
    if old.trukket_tid is not null and new.trukket_tid is distinct from old.trukket_tid then
      raise exception 'En trukket fullmakt kan ikke gjen\xE5pnes';
    end if;
    if old.gyldig_til is not null and (new.gyldig_til is null or new.gyldig_til > old.gyldig_til) then
      raise exception 'En fullmakt kan ikke forlenges. Gi en ny.';
    end if;
  end if;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (new.selskap_id, min_person_id(),
    case when tg_op = 'INSERT' then 'fullmakt_gitt' when new.trukket_tid is not null and old.trukket_tid is null then 'fullmakt_trukket' else 'fullmakt_endret' end,
    jsonb_build_object('fullmakt', new.id, 'byra', new.byra_id, 'omfang', new.omfang, 'bare_forberede', new.bare_forberede, 'gyldig_til', new.gyldig_til));
  return new;
end $$;
create trigger fullmakt_vern before insert or update on fullmakt for each row execute function fullmakt_vern();

-- Gi fullmakt. Bare styreleder eller daglig leder, innlogget som seg selv. Byr\xE5et m\xE5 v\xE6re registrert i portalen.
-- En ny fullmakt til samme byr\xE5 erstatter den gamle, som trekkes.
create function gi_fullmakt(p_selskap uuid, p_byra_orgnr text, p_omfang forslag_type[], p_bare_forberede boolean default false, p_gyldig_til date default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_byra uuid; v_id uuid;
begin
  if min_person_id() is null or not er_admin(p_selskap) then raise exception 'Bare styreleder eller daglig leder kan gi fullmakt'; end if;
  if p_omfang is null or cardinality(p_omfang) = 0 then raise exception 'Fullmakten m\xE5 gjelde minst \xE9n oppgave'; end if;
  if p_gyldig_til is not null and p_gyldig_til < current_date then raise exception 'Fullmakten kan ikke utl\xF8pe i fortiden'; end if;
  select id into v_byra from byra where orgnr = p_byra_orgnr;
  if v_byra is null then raise exception 'Byr\xE5et er ikke registrert i portalen'; end if;
  update fullmakt set trukket_tid = now() where selskap_id = p_selskap and byra_id = v_byra and trukket_tid is null;
  insert into fullmakt (selskap_id, byra_id, omfang, bare_forberede, signert_av, gyldig_til)
  values (p_selskap, v_byra, p_omfang, p_bare_forberede, min_person_id(), p_gyldig_til) returning id into v_id;
  return v_id;
end $$;

-- Trekke fullmakt. Selskapets styreleder eller daglig leder, eller byr\xE5et selv (som sier fra seg oppdraget).
create function trekk_fullmakt(p_fullmakt uuid) returns void
language plpgsql security definer set search_path = public as $$
declare f fullmakt;
begin
  select * into f from fullmakt where id = p_fullmakt;
  if f.id is null or min_person_id() is null or not (er_admin(f.selskap_id)
     or exists (select 1 from byra_medarbeider m where m.byra_id = f.byra_id and m.person_id = min_person_id())) then
    raise exception 'Du kan ikke trekke denne fullmakten';
  end if;
  update fullmakt set trukket_tid = now() where id = p_fullmakt and trukket_tid is null;
end $$;

-- Endres innholdet i et forslag etter kontroll, m\xE5 det kontrolleres p\xE5 nytt.
create function forslag_kontroll_nullstill() returns trigger language plpgsql as $$
begin
  if new.data is distinct from old.data then new.kontrollert_av := null; new.kontrollert_tid := null; end if;
  return new;
end $$;
create trigger forslag_kontroll_nullstill before update on forslag for each row execute function forslag_kontroll_nullstill();

-- Byr\xE5ets klientliste for \xE9n oppgave og periode. Kj\xF8rer som innlogget bruker.
create function byra_klienter(p_type forslag_type default 'aksjonaerregisteroppgave', p_periode text default null)
returns table (fullmakt_id uuid, byra text, selskap_id uuid, orgnr text, navn text, hvem_bekrefter text,
               forslag_id uuid, status text, notat text, frist date, gyldig_til date)
language sql stable as $$
  select fm.id, b.navn, s.id, s.orgnr, s.navn,
    case when not fm.bare_forberede and p_type = any (fm.omfang) then 'byraet' else 'kunden' end,
    fo.id,
    case when fo.id is null then 'ingen'
         when fo.status = 'mangler_opplysninger' then 'mangler'
         when fo.status = 'klar_til_kontroll' then 'kontroll'
         when fo.status = 'venter_pa_kunde' then 'kunde'
         when fo.status = 'bekreftet' then 'bekreftet'
         else 'levert' end,
    case when fo.id is null then 'Forslaget er ikke laget enn\xE5'
         when fo.status = 'mangler_opplysninger' then
           case when jsonb_array_length(fo.data->'mangler') = 1 then fo.data->'mangler'->0->>'tekst' || ' mangler'
                else format('%s opplysninger mangler', jsonb_array_length(fo.data->'mangler')) end
         when fo.status = 'venter_pa_kunde' then 'Kontrollert, sendt til kunden for bekreftelse'
         when fo.status = 'bekreftet' then 'Bekreftet, klar for innsending'
         when fo.status in ('sendt', 'levert') then 'Levert'
         when coalesce(jsonb_array_length(fo.data->'hendelser'), 0) = 0 then 'Ingen endringer i \xE5ret'
         else (select string_agg(tekst, ', ') from (
                 select case h->>'type' when 'overdragelse' then count(*) || case when count(*) = 1 then ' overdragelse' else ' overdragelser' end
                                        when 'kapitalforhoyelse' then 'kapitalforh\xF8yelse'
                                        when 'utbytte' then 'utbytte' else h->>'type' end as tekst
                 from jsonb_array_elements(fo.data->'hendelser') h group by h->>'type') x) || ' er f\xF8rt' end,
    fo.frist, fm.gyldig_til
  from fullmakt fm
  join byra b on b.id = fm.byra_id
  join byra_medarbeider m on m.byra_id = b.id and m.person_id = min_person_id()
  join selskap s on s.id = fm.selskap_id
  left join forslag fo on fo.selskap_id = s.id and fo.type = p_type
    and fo.periode = coalesce(p_periode, (select max(f2.periode) from forslag f2 where f2.selskap_id = s.id and f2.type = p_type))
  where fm.trukket_tid is null and (fm.gyldig_til is null or fm.gyldig_til >= current_date)
  order by s.navn
$$;

-- Samlet godkjenning av kontrollerte forslag. Hvert forslag behandles for seg, s\xE5 ett som feiler stopper ikke resten.
-- Har byr\xE5et fullmakt til oppgaven, bekreftes forslaget. Ellers sendes det til kunden for bekreftelse.
create function byra_godkjenn(p_forslag uuid[])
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
      update forslag set kontrollert_av = min_person_id(), kontrollert_tid = now() where id = v_id;
      if har_fullmakt(f.selskap_id, f.type) then
        insert into bekreftelse (forslag_id, person_id, rolle_sjekket_tid) values (v_id, min_person_id(), now());
        utfall := 'bekreftet';
      else
        update forslag set status = 'venter_pa_kunde' where id = v_id;
        utfall := 'sendt_til_kunde';
      end if;
    exception when others then
      utfall := 'feil'; melding := sqlerrm;
    end;
    return next;
  end loop;
end $$;

-- Hvem jeg er, og hvilke byr\xE5 jeg arbeider i.
create or replace function meg() returns jsonb language sql stable as $$
  select jsonb_build_object('id', p.id, 'navn', p.navn,
    'byra', coalesce((select jsonb_agg(jsonb_build_object('id', b.id, 'navn', b.navn) order by b.navn)
                      from byra_medarbeider m join byra b on b.id = m.byra_id where m.person_id = p.id), '[]'))
  from person p where p.auth_user_id = auth.uid()
$$;

do $$
declare f text;
begin
  foreach f in array array['gi_fullmakt(uuid, text, forslag_type[], boolean, date)', 'trekk_fullmakt(uuid)', 'byra_godkjenn(uuid[])'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
  end loop;
end $$;
`;var dr=`-- Styreportalen: det nettappen trenger for aksjeeierboken og for \xABBekreft og send\xBB.

alter table bekreftelse add column erklaringer jsonb not null default '[]';

-- Aksjeeierboken for visning: eiere med aksjenummer og andel, og historikken. Kj\xF8rer som innlogget bruker.
create function selskap_aksjeeierbok(p_selskap uuid) returns jsonb language sql stable as $$
  with eiere as (select * from aksjeeierbok_per(p_selskap)),
       total as (select coalesce(sum(antall), 0) as n from eiere)
  select jsonb_build_object(
    'aksjer', (select n from total),
    'register_aksjer', s.antall_aksjer, 'palydende', s.palydende, 'aksjekapital', s.aksjekapital,
    'kontroll', aksjeeierbok_kontroll(s.id),
    'kan_redigere', kan_redigere(s.id),
    'eiere', coalesce((select jsonb_agg(jsonb_build_object(
        'navn', e.navn, 'type', case when a.eier_orgnr is not null then 'selskap' else 'person' end, 'orgnr', a.eier_orgnr,
        'antall', e.antall, 'andel', round(100.0 * e.antall / nullif((select n from total), 0), 2),
        'aksjenummer', e.aksjenummer, 'forste_erverv', e.forste_erverv) order by e.antall desc, e.navn)
      from eiere e join aksjonaer a on a.id = e.aksjonaer_id), '[]'),
    'hendelser', coalesce((select jsonb_agg(jsonb_build_object(
        'dato', h.dato, 'type', h.type,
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

-- Ett forslag med alt som skal sees over f\xF8r bekreftelse.
create function forslag_detalj(p_selskap uuid, p_type forslag_type default 'aksjonaerregisteroppgave') returns jsonb language sql stable as $$
  select jsonb_build_object(
    'id', f.id, 'type', f.type, 'periode', f.periode, 'status', f.status, 'frist', f.frist, 'data', f.data,
    'kan_bekrefte', kan_sende(f.selskap_id, f.type),
    'kreves_bekreftelser', s.kreves_bekreftelser,
    'kontrollert_av', (select navn from person where id = f.kontrollert_av),
    'bekreftelser', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'tid', b.tid) order by b.tid)
                              from bekreftelse b join person p on p.id = b.person_id where b.forslag_id = f.id), '[]'))
  from forslag f join selskap s on s.id = f.selskap_id
  where f.selskap_id = p_selskap and f.type = p_type
  order by f.periode desc limit 1
$$;

-- Bekreft et forslag. Den som bekrefter m\xE5 selv ha krysset av for alt portalen bare har utledet (\xABbekreft\xBB-listen).
-- Selve bekreftelsen g\xE5r gjennom bekreftelse_kontroll: myndighet, ferske roller fra Br\xF8nn\xF8ysund, logg.
create function bekreft_forslag(p_forslag uuid, p_erklaringer text[]) returns jsonb
language plpgsql as $$
declare f forslag; v_mangler text;
begin
  select * into f from forslag where id = p_forslag;
  if f.id is null then raise exception 'Fant ikke forslaget'; end if;
  if jsonb_array_length(coalesce(f.data->'mangler', '[]')) > 0 then raise exception 'Forslaget mangler opplysninger og kan ikke bekreftes'; end if;
  select string_agg(b->>'tekst', '; ') into v_mangler from jsonb_array_elements(coalesce(f.data->'bekreft', '[]')) b
    where not (b->>'kode' = any (coalesce(p_erklaringer, '{}')));
  if v_mangler is not null then raise exception 'Du m\xE5 bekrefte: %', v_mangler; end if;
  insert into bekreftelse (forslag_id, person_id, rolle_sjekket_tid, erklaringer)
  values (p_forslag, min_person_id(), now(),
    coalesce((select jsonb_agg(b) from jsonb_array_elements(coalesce(f.data->'bekreft', '[]')) b), '[]'));
  return (select jsonb_build_object('status', status) from forslag where id = p_forslag);
end $$;

do $$
begin
  revoke execute on function bekreft_forslag(uuid, text[]) from public;
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke execute on function bekreft_forslag(uuid, text[]) from anon; end if;
end $$;
`;var pr=`-- Styreportalen: tetting etter sikkerhetsgjennomgangen 30.12.2026.

-- 1. Et forslag lages bare av portalen. Innloggede kan ikke opprette, slette eller endre innholdet,
--    ellers kunne \xABmangler\xBB-listen fjernes for h\xE5nd f\xF8r bekreftelse.
create function forslag_vern() returns trigger language plpgsql as $$
begin
  if current_user <> 'authenticated' then return coalesce(new, old); end if;
  if tg_op = 'INSERT' then raise exception 'Et forslag kan ikke opprettes direkte'; end if;
  if tg_op = 'DELETE' then raise exception 'Et forslag kan ikke slettes'; end if;
  if (new.data, new.type, new.periode, new.selskap_id, new.frist) is distinct from (old.data, old.type, old.periode, old.selskap_id, old.frist) then
    raise exception 'Innholdet i et forslag kan ikke endres direkte';
  end if;
  return new;
end $$;
create trigger forslag_vern before insert or update or delete on forslag for each row execute function forslag_vern();

-- 2. Bekreftelse: kravene h\xE5ndheves i selve kontrollen, uansett hvilken vei bekreftelsen kommer.
--    Forslaget kan ikke mangle opplysninger, og den som bekrefter m\xE5 ha erkl\xE6rt alt portalen bare har utledet.
create or replace function bekreftelse_kontroll() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  f forslag;
  s selskap;
  antall int;
  v_uten text;
begin
  select * into f from forslag where id = new.forslag_id;
  select * into s from selskap where id = f.selskap_id;
  new.person_id := min_person_id();
  if new.person_id is null then
    raise exception 'Ikke innlogget';
  end if;
  if f.status not in ('klar_til_kontroll','venter_pa_kunde') then
    raise exception 'Forslaget kan ikke bekreftes i status %', f.status;
  end if;
  if not kan_sende(f.selskap_id, f.type) then
    raise exception 'Du har ikke myndighet til \xE5 bekrefte for %', s.navn;
  end if;
  if jsonb_array_length(coalesce(f.data->'mangler', '[]')) > 0 then
    raise exception 'Forslaget mangler opplysninger og kan ikke bekreftes';
  end if;
  select string_agg(b->>'tekst', '; ') into v_uten from jsonb_array_elements(coalesce(f.data->'bekreft', '[]')) b
    where not exists (select 1 from jsonb_array_elements(coalesce(new.erklaringer, '[]')) e where e->>'kode' = b->>'kode');
  if v_uten is not null then
    raise exception 'Du m\xE5 bekrefte: %', v_uten;
  end if;
  if s.brreg_hentet is null or s.brreg_hentet < now() - interval '15 minutes' then
    raise exception 'Roller m\xE5 hentes p\xE5 nytt fra Br\xF8nn\xF8ysund f\xF8r bekreftelse';
  end if;
  new.tid := now();
  new.rolle_sjekket_tid := s.brreg_hentet;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (f.selskap_id, new.person_id, 'bekreftet_forslag',
    jsonb_build_object('forslag', f.id, 'type', f.type, 'periode', f.periode, 'erklaringer', new.erklaringer));
  select count(*) + 1 into antall from bekreftelse where forslag_id = f.id;
  if antall >= s.kreves_bekreftelser then
    update forslag set status = 'bekreftet' where id = f.id;
  end if;
  return new;
end $$;

-- Byr\xE5et som bekrefter p\xE5 fullmakt, st\xE5r inne for de samme erkl\xE6ringene. Det skal fremg\xE5 av skjermen.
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
      update forslag set kontrollert_av = min_person_id(), kontrollert_tid = now() where id = v_id;
      if har_fullmakt(f.selskap_id, f.type) then
        insert into bekreftelse (forslag_id, person_id, rolle_sjekket_tid, erklaringer)
        values (v_id, min_person_id(), now(), coalesce(f.data->'bekreft', '[]'));
        utfall := 'bekreftet';
      else
        update forslag set status = 'venter_pa_kunde' where id = v_id;
        utfall := 'sendt_til_kunde';
      end if;
    exception when others then
      utfall := 'feil'; melding := sqlerrm;
    end;
    return next;
  end loop;
end $$;

-- 3. Dokumenter: status \xABsignert\xBB og \xABarkivert\xBB settes av signeringen, ikke for h\xE5nd.
--    Et dokument som er til signering eller signert kan ikke endres eller slettes.
create function dokument_vern() returns trigger language plpgsql as $$
begin
  if current_user <> 'authenticated' then return coalesce(new, old); end if;
  if tg_op = 'DELETE' then
    if old.status <> 'utkast' then raise exception 'Bare utkast kan slettes'; end if;
    return old;
  end if;
  if new.status in ('signert', 'arkivert') and (tg_op = 'INSERT' or new.status is distinct from old.status) then
    raise exception 'Status % settes av signeringen', new.status;
  end if;
  if tg_op = 'UPDATE' and old.status <> 'utkast'
     and (new.innhold, new.tittel, new.type, new.selskap_id) is distinct from (old.innhold, old.tittel, old.type, old.selskap_id) then
    raise exception 'Et dokument som er sendt til signering kan ikke endres';
  end if;
  return new;
end $$;
create trigger dokument_vern before insert or update or delete on dokument for each row execute function dokument_vern();

-- 4. Kolonner. F\xF8dselsnummer skal aldri kunne leses av innloggede brukere, og p\xE5 en aksjon\xE6r kan bare adressen rettes.
do $$
declare r text;
begin
  foreach r in array array['anon', 'authenticated'] loop
    if exists (select 1 from pg_roles where rolname = r) then
      execute format('revoke select, insert, update, delete on person from %I', r);
      execute format('revoke insert, update, delete on aksjonaer from %I', r);
      execute format('revoke execute on function krev_redigering(uuid) from %I', r);
    end if;
  end loop;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    grant select (id, auth_user_id, navn, fodselsdato, epost, mobil, opprettet) on person to authenticated;
    grant update (adresse, postnr, poststed) on aksjonaer to authenticated;
  end if;
end $$;
`;var kr=`-- Styreportalen: det nettappen trenger for \xE5 legge inn manglende opplysninger og f\xF8re i aksjeeierboken.

-- Forslag som ikke er bekreftet lages p\xE5 nytt n\xE5r grunnlaget endres. Bare tjeneren og funksjonene under kaller denne.
create function oppdater_apne_forslag(p_selskap uuid) returns void
language plpgsql security definer set search_path = public as $$
declare f record;
begin
  for f in select periode from forslag where selskap_id = p_selskap and type = 'aksjonaerregisteroppgave'
             and status in ('mangler_opplysninger', 'klar_til_kontroll', 'venter_pa_kunde') and periode ~ '^[0-9]{4}$' loop
    perform lag_aksjonaeroppgave(p_selskap, f.periode::int);
  end loop;
end $$;

-- Postadresse for en aksjon\xE6r. Kj\xF8rer som innlogget bruker: bare den som kan redigere selskapet slipper gjennom.
create function sett_aksjonaer_adresse(p_aksjonaer uuid, p_adresse text, p_postnr text, p_poststed text) returns void
language plpgsql as $$
declare v_selskap uuid;
begin
  if coalesce(trim(p_adresse), '') = '' or coalesce(trim(p_poststed), '') = '' then raise exception 'Adresse og poststed m\xE5 fylles ut'; end if;
  if p_postnr !~ '^[0-9]{4}$' then raise exception 'Postnummeret m\xE5 ha fire sifre'; end if;
  update aksjonaer set adresse = trim(p_adresse), postnr = p_postnr, poststed = trim(p_poststed) where id = p_aksjonaer returning selskap_id into v_selskap;
  if v_selskap is null then raise exception 'Du kan ikke endre denne aksjon\xE6ren'; end if;
  perform oppdater_apne_forslag(v_selskap);
end $$;

-- F\xF8ringer fra nettappen: samme f\xF8ring som f\xF8r, og \xE5pne forslag oppdateres etterp\xE5.
create function for_overdragelse(p_selskap uuid, p_fra_nr bigint, p_til_nr bigint, p_til jsonb, p_dato date, p_data jsonb) returns uuid
language plpgsql as $$
declare v uuid;
begin
  if p_dato > current_date then raise exception 'Datoen kan ikke v\xE6re frem i tid'; end if;
  v := aksje_overdragelse(p_selskap, p_fra_nr, p_til_nr, p_til, p_dato, coalesce(p_data, '{}'));
  perform oppdater_apne_forslag(p_selskap);
  return v;
end $$;

create function for_utbytte(p_selskap uuid, p_dato date, p_belop_per_aksje numeric) returns uuid
language plpgsql as $$
declare v uuid;
begin
  if p_dato > current_date then raise exception 'Datoen kan ikke v\xE6re frem i tid'; end if;
  v := aksje_utbytte(p_selskap, p_dato, jsonb_build_object('belop_per_aksje', p_belop_per_aksje));
  perform oppdater_apne_forslag(p_selskap);
  return v;
end $$;

-- Aksjeeierboken for visning, n\xE5 ogs\xE5 med aksjon\xE6r-id og de enkelte postene, som f\xF8ringsskjemaet trenger.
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
        'dato', h.dato, 'type', h.type,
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

do $$
declare f text; r text;
begin
  foreach f in array array['oppdater_apne_forslag(uuid)', 'sett_aksjonaer_adresse(uuid, text, text, text)',
                           'for_overdragelse(uuid, bigint, bigint, jsonb, date, jsonb)', 'for_utbytte(uuid, date, numeric)'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
  end loop;
  -- oppdater_apne_forslag har forh\xF8yede rettigheter, men gj\xF8r bare det lag_aksjonaeroppgave tillater: den kontrollerer myndighet selv.
end $$;
`;var ur=`-- Styreportalen: det nettappen trenger for siden \xABPersoner og tilgang\xBB.

-- Byr\xE5ene som er registrert i portalen. Navn og organisasjonsnummer er \xE5pne opplysninger.
create function registrerte_byra() returns table (orgnr text, navn text)
language sql stable security definer set search_path = public as $$
  select orgnr, navn from byra order by navn
$$;

-- Roller og fullmakter for et selskap. Kj\xF8rer som innlogget bruker.
create function selskap_tilganger(p_selskap uuid) returns jsonb language sql stable as $$
  select jsonb_build_object(
    'kan_gi_fullmakt', er_admin(s.id),
    'roller', coalesce((select jsonb_agg(jsonb_build_object('type', r.type, 'navn', coalesce(p.navn, r.enhet_navn),
                 'niva', case when r.person_id is not null then niva_for_rolle(r.type) end, 'innlogget', p.auth_user_id is not null)
                 order by r.type, coalesce(p.navn, r.enhet_navn))
               from rolle r left join person p on p.id = r.person_id where r.selskap_id = s.id and r.gyldig_til is null), '[]'),
    'fullmakter', coalesce((select jsonb_agg(jsonb_build_object('id', f.id, 'byra', b.navn, 'orgnr', b.orgnr, 'omfang', f.omfang,
                 'bare_forberede', f.bare_forberede, 'gyldig_til', f.gyldig_til, 'signert_tid', f.signert_tid,
                 'signert_av', (select navn from person where id = f.signert_av),
                 'aktiv', f.trukket_tid is null and (f.gyldig_til is null or f.gyldig_til >= current_date), 'trukket_tid', f.trukket_tid)
                 order by f.signert_tid desc)
               from fullmakt f join byra b on b.id = f.byra_id where f.selskap_id = s.id), '[]'))
  from selskap s where s.id = p_selskap
$$;

do $$
begin
  revoke execute on function registrerte_byra() from public;
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke execute on function registrerte_byra() from anon; end if;
end $$;
`;var gr=`-- Styreportalen: signering av dokumenter.
-- Et dokument l\xE5ses n\xE5r det sendes til signering. Hver signatar signerer for seg selv, mot et fingeravtrykk av teksten.
-- Signaturen er forel\xF8pig en registrering i portalen (metode 'test'). BankID-signering er ikke bygget.

alter table dokument add column innhold_sha256 text, add column sendt_tid timestamptz, add column signert_tid timestamptz;

create table signatar (
  dokument_id uuid not null references dokument on delete cascade,
  person_id uuid not null references person,
  primary key (dokument_id, person_id)
);
alter table signatar enable row level security;
create policy les on signatar for select to authenticated using (
  exists (select 1 from dokument d where d.id = signatar.dokument_id and har_tilgang(d.selskap_id)));

-- All skriving g\xE5r gjennom funksjonene under. Direkte skriving stenges.
do $$
declare r text;
begin
  foreach r in array array['anon', 'authenticated'] loop
    if exists (select 1 from pg_roles where rolname = r) then
      execute format('revoke insert, update, delete on dokument, signatur, signatar from %I', r);
    end if;
  end loop;
end $$;

create function fingeravtrykk(p_tekst text) returns text language sql immutable as $$
  select encode(sha256(convert_to(coalesce(p_tekst, ''), 'UTF8')), 'hex')
$$;

create function lag_dokument(p_selskap uuid, p_type text, p_tittel text, p_innhold text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  if min_person_id() is null or not kan_redigere(p_selskap) then raise exception 'Du har ikke myndighet til \xE5 lage dokumenter for selskapet'; end if;
  if coalesce(btrim(p_tittel), '') = '' or coalesce(btrim(p_innhold), '') = '' then raise exception 'Dokumentet m\xE5 ha tittel og tekst'; end if;
  if p_innhold like '%[mangler:%' then raise exception 'Dokumentet mangler opplysninger og kan ikke lagres f\xF8r de er fylt inn'; end if;
  insert into dokument (selskap_id, type, tittel, innhold, opprettet_av)
  values (p_selskap, coalesce(nullif(btrim(p_type), ''), 'dokument'), btrim(p_tittel), p_innhold, min_person_id()) returning id into v_id;
  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, min_person_id(), 'dokument_opprettet', jsonb_build_object('dokument', v_id, 'tittel', btrim(p_tittel)));
  return v_id;
end $$;

create function send_til_signering(p_dokument uuid, p_personer uuid[]) returns void
language plpgsql security definer set search_path = public as $$
declare d dokument; v_uten int;
begin
  select * into d from dokument where id = p_dokument for update;
  if d.id is null or min_person_id() is null or not kan_redigere(d.selskap_id) then raise exception 'Du har ikke myndighet til \xE5 sende dokumentet til signering'; end if;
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

-- Signerer for den innloggede. p_sha256 er fingeravtrykket av teksten signataren fikk se.
create function signer_dokument(p_dokument uuid, p_sha256 text) returns text
language plpgsql security definer set search_path = public as $$
declare d dokument; v_meg uuid := min_person_id(); v_igjen int;
begin
  select * into d from dokument where id = p_dokument for update;
  if d.id is null or v_meg is null or not exists (select 1 from signatar where dokument_id = p_dokument and person_id = v_meg) then
    raise exception 'Du er ikke bedt om \xE5 signere dette dokumentet';
  end if;
  if d.status <> 'til_signering' then raise exception 'Dokumentet er ikke til signering'; end if;
  if not exists (select 1 from rolle r where r.selskap_id = d.selskap_id and r.person_id = v_meg and r.gyldig_til is null) then
    raise exception 'Du har ikke lenger en rolle i selskapet';
  end if;
  if d.innhold_sha256 is distinct from fingeravtrykk(d.innhold) or p_sha256 is distinct from d.innhold_sha256 then
    raise exception 'Teksten stemmer ikke med det som ble sendt til signering';
  end if;
  if exists (select 1 from signatur where dokument_id = p_dokument and person_id = v_meg) then raise exception 'Du har allerede signert'; end if;
  insert into signatur (dokument_id, person_id, metode) values (p_dokument, v_meg, 'test');
  insert into logg (selskap_id, person_id, handling, detaljer) values (d.selskap_id, v_meg, 'dokument_signert', jsonb_build_object('dokument', p_dokument, 'sha256', d.innhold_sha256, 'metode', 'test'));
  select count(*) into v_igjen from signatar s where s.dokument_id = p_dokument
     and not exists (select 1 from signatur g where g.dokument_id = s.dokument_id and g.person_id = s.person_id);
  if v_igjen = 0 then
    update dokument set status = 'signert', signert_tid = now() where id = p_dokument;
    insert into logg (selskap_id, handling, detaljer) values (d.selskap_id, 'dokument_ferdig_signert', jsonb_build_object('dokument', p_dokument));
    return 'signert';
  end if;
  return 'til_signering';
end $$;

-- Trekker dokumentet tilbake til utkast. Bare f\xF8r noen har signert.
create function trekk_signering(p_dokument uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d dokument;
begin
  select * into d from dokument where id = p_dokument for update;
  if d.id is null or min_person_id() is null or not kan_redigere(d.selskap_id) then raise exception 'Du har ikke myndighet til \xE5 trekke dokumentet'; end if;
  if d.status <> 'til_signering' then raise exception 'Dokumentet er ikke til signering'; end if;
  if exists (select 1 from signatur where dokument_id = p_dokument) then raise exception 'Noen har allerede signert. Dokumentet kan ikke trekkes'; end if;
  delete from signatar where dokument_id = p_dokument;
  update dokument set status = 'utkast', innhold_sha256 = null, sendt_tid = null where id = p_dokument;
  insert into logg (selskap_id, person_id, handling, detaljer) values (d.selskap_id, min_person_id(), 'signering_trukket', jsonb_build_object('dokument', p_dokument));
end $$;

create function slett_utkast(p_dokument uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d dokument;
begin
  select * into d from dokument where id = p_dokument for update;
  if d.id is null or min_person_id() is null or not kan_redigere(d.selskap_id) then raise exception 'Du har ikke myndighet til \xE5 slette dokumentet'; end if;
  if d.status <> 'utkast' then raise exception 'Bare utkast kan slettes'; end if;
  delete from dokument where id = p_dokument;
  insert into logg (selskap_id, person_id, handling, detaljer) values (d.selskap_id, min_person_id(), 'utkast_slettet', jsonb_build_object('dokument', p_dokument, 'tittel', d.tittel));
end $$;

-- Lesing. Kj\xF8rer som innlogget bruker, s\xE5 tilgangsreglene avgj\xF8r hva som vises.
create function selskap_dokumenter(p_selskap uuid) returns jsonb language sql stable as $$
  select jsonb_build_object(
    'kan_redigere', kan_redigere(p_selskap),
    'kan_signere', coalesce((select jsonb_agg(jsonb_build_object('person_id', p.id, 'navn', p.navn, 'rolle', r.type) order by r.type, p.navn)
        from (select distinct on (person_id) person_id, type from rolle where selskap_id = p_selskap and gyldig_til is null and person_id is not null order by person_id, type) r
        join person p on p.id = r.person_id), '[]'),
    'dokumenter', coalesce((select jsonb_agg(jsonb_build_object(
        'id', d.id, 'type', d.type, 'tittel', d.tittel, 'status', d.status, 'opprettet', d.opprettet, 'sendt_tid', d.sendt_tid, 'signert_tid', d.signert_tid,
        'min_tur', d.status = 'til_signering' and exists (select 1 from signatar s where s.dokument_id = d.id and s.person_id = min_person_id())
                   and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = min_person_id()),
        'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode) order by p.navn)
            from signatar s join person p on p.id = s.person_id left join signatur g on g.dokument_id = s.dokument_id and g.person_id = s.person_id
            where s.dokument_id = d.id), '[]')) order by d.opprettet desc)
      from dokument d where d.selskap_id = p_selskap), '[]'))
$$;

create function dokument_detalj(p_dokument uuid) returns jsonb language sql stable as $$
  select jsonb_build_object('id', d.id, 'selskap_id', d.selskap_id, 'tittel', d.tittel, 'type', d.type, 'status', d.status, 'innhold', d.innhold,
    'sha256', coalesce(d.innhold_sha256, fingeravtrykk(d.innhold)), 'uendret', d.innhold_sha256 is null or d.innhold_sha256 = fingeravtrykk(d.innhold),
    'sendt_tid', d.sendt_tid, 'signert_tid', d.signert_tid, 'kan_redigere', kan_redigere(d.selskap_id),
    'min_tur', d.status = 'til_signering' and exists (select 1 from signatar s where s.dokument_id = d.id and s.person_id = min_person_id())
               and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = min_person_id()),
    'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode) order by p.navn)
        from signatar s join person p on p.id = s.person_id left join signatur g on g.dokument_id = s.dokument_id and g.person_id = s.person_id
        where s.dokument_id = d.id), '[]'))
  from dokument d where d.id = p_dokument
$$;

do $$
declare f text;
begin
  foreach f in array array['lag_dokument(uuid, text, text, text)', 'send_til_signering(uuid, uuid[])', 'signer_dokument(uuid, text)', 'trekk_signering(uuid)', 'slett_utkast(uuid)'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;
  end loop;
end $$;
`;var _r=`-- Styrbord: dokumentarkiv med innsyn etter organ.
-- Hvert dokument h\xF8rer til ett organ. Hvem som f\xE5r se det, avgj\xF8res her i databasen og ikke i nettappen:
--   styre                             styret og daglig leder
--   generalforsamling og ekstraordin\xE6r  styret, og n\xE5r protokollen er signert: aksjon\xE6rer og andre med tilgang til selskapet
--   selskap (vedtekter o.l.)          som generalforsamling
--   avtale (aksjon\xE6ravtale o.l.)      bare partene, det vil si de som signerer, og den som la den inn
-- Utkast og dokumenter til signering ses bare av styret, av den som laget dem og av dem som skal signere.

create type dokument_organ as enum ('styre', 'generalforsamling', 'ekstraordinaer_generalforsamling', 'selskap', 'avtale');
alter table dokument add column organ dokument_organ not null default 'selskap', add column motedato date;
-- Dokumentene som finnes fra f\xF8r, er protokoller fra generalforsamling.
update dokument set organ = 'generalforsamling' where type = 'protokoll';
create index on dokument (selskap_id, organ);

create function i_styret(p_selskap uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from rolle where selskap_id = p_selskap and person_id = min_person_id() and gyldig_til is null
                   and type in ('styreleder', 'styremedlem', 'varamedlem', 'daglig_leder'))
$$;

-- Aksjon\xE6r: st\xE5r i aksjeeierboken som eier av minst \xE9n aksje i dag.
create function er_aksjonaer(p_selskap uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select min_person_id() is not null and exists (
    select 1 from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id
    where a.selskap_id = p_selskap and a.person_id = min_person_id() and p.avhendet is null)
$$;

create function kan_se_dokument(d dokument) returns boolean
language sql stable security definer set search_path = public as $$
  select min_person_id() is not null and (
    d.opprettet_av = min_person_id()
    or exists (select 1 from signatar s where s.dokument_id = d.id and s.person_id = min_person_id())
    or (d.organ <> 'avtale' and i_styret(d.selskap_id))
    or (d.organ in ('generalforsamling', 'ekstraordinaer_generalforsamling', 'selskap')
        and (har_fullmakt(d.selskap_id)
             or (d.status in ('signert', 'arkivert') and (har_tilgang(d.selskap_id) or er_aksjonaer(d.selskap_id))))))
$$;

drop policy les on dokument;
create policy les on dokument for select to authenticated using (kan_se_dokument(dokument));
drop policy les on signatar;
create policy les on signatar for select to authenticated using (
  exists (select 1 from dokument d where d.id = signatar.dokument_id and kan_se_dokument(d)));
drop policy les on signatur;
create policy les on signatur for select to authenticated using (
  exists (select 1 from dokument d where d.id = signatur.dokument_id and kan_se_dokument(d)));

-- Aksjon\xE6rer ser selskapet i listen sin, men ikke forslag, frister eller tilganger. De f\xF8lger fortsatt har_tilgang.
drop policy les on selskap;
create policy les on selskap for select to authenticated using (har_tilgang(id) or er_aksjonaer(id));

-- Nytt dokument, n\xE5 med organ og m\xF8tedato. Uten organ: protokoller legges til generalforsamlingen, resten til selskapet.
drop function lag_dokument(uuid, text, text, text);
create function lag_dokument(p_selskap uuid, p_type text, p_tittel text, p_innhold text, p_organ dokument_organ default null, p_motedato date default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_type text := coalesce(nullif(btrim(p_type), ''), 'dokument');
begin
  if min_person_id() is null or not kan_redigere(p_selskap) then raise exception 'Du har ikke myndighet til \xE5 lage dokumenter for selskapet'; end if;
  if coalesce(btrim(p_tittel), '') = '' or coalesce(btrim(p_innhold), '') = '' then raise exception 'Dokumentet m\xE5 ha tittel og tekst'; end if;
  if p_innhold like '%[mangler:%' then raise exception 'Dokumentet mangler opplysninger og kan ikke lagres f\xF8r de er fylt inn'; end if;
  if p_organ = 'styre' and not i_styret(p_selskap) then raise exception 'Bare styret kan lage styredokumenter'; end if;
  insert into dokument (selskap_id, type, tittel, innhold, opprettet_av, organ, motedato)
  values (p_selskap, v_type, btrim(p_tittel), p_innhold, min_person_id(),
          coalesce(p_organ, case when v_type = 'protokoll' then 'generalforsamling' else 'selskap' end::dokument_organ), p_motedato) returning id into v_id;
  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, min_person_id(), 'dokument_opprettet', jsonb_build_object('dokument', v_id, 'tittel', btrim(p_tittel)));
  return v_id;
end $$;

-- Mine selskaper, n\xE5 ogs\xE5 for aksjon\xE6rer.
drop function mine_selskaper();
create function mine_selskaper()
returns table (id uuid, orgnr text, navn text, roller text[], niva tilgang_niva, fullmakt boolean,
               klare int, mangler int, neste_frist date, avvik int, aksjonaer boolean, bare_aksjonaer boolean)
language sql stable as $$
  select s.id, s.orgnr, s.navn,
    coalesce((select array_agg(r.type::text order by r.type) from rolle r
              where r.selskap_id = s.id and r.person_id = min_person_id() and r.gyldig_til is null), '{}'),
    mitt_niva(s.id), har_fullmakt(s.id),
    (select count(*)::int from forslag f where f.selskap_id = s.id and f.status in ('klar_til_kontroll', 'venter_pa_kunde')),
    (select count(*)::int from forslag f where f.selskap_id = s.id and f.status = 'mangler_opplysninger'),
    (select min(f.frist) from forslag f where f.selskap_id = s.id and f.status not in ('sendt', 'levert')),
    case when har_tilgang(s.id) then jsonb_array_length(s.brreg_avvik)
      + (select count(*)::int from jsonb_array_elements(aksjeeierbok_kontroll(s.id)) k where k->>'kode' <> 'tom') else 0 end,
    er_aksjonaer(s.id), not har_tilgang(s.id)
  from selskap s
  order by s.navn
$$;

-- Selskapsoversikten f\xE5r med om den innloggede er aksjon\xE6r, og om det er det eneste grunnlaget for innsyn.
alter function selskap_oversikt(uuid) rename to selskap_oversikt_grunn;
create function selskap_oversikt(p_selskap uuid) returns jsonb language sql stable as $$
  select selskap_oversikt_grunn(p_selskap) || jsonb_build_object(
    'aksjonaer', er_aksjonaer(p_selskap), 'bare_aksjonaer', not har_tilgang(p_selskap), 'i_styret', i_styret(p_selskap))
$$;

-- Arkivet for ett selskap. Listen inneholder bare dokumentene den innloggede har innsyn i, og aldri selve teksten.
create function selskap_arkiv(p_selskap uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when min_person_id() is null or not (har_tilgang(p_selskap) or er_aksjonaer(p_selskap)) then null else jsonb_build_object(
    'selskap', jsonb_build_object('id', s.id, 'navn', s.navn, 'orgnr', s.orgnr),
    'i_styret', i_styret(p_selskap), 'aksjonaer', er_aksjonaer(p_selskap), 'fullmakt', har_fullmakt(p_selskap),
    'bare_aksjonaer', not har_tilgang(p_selskap), 'kan_redigere', kan_redigere(p_selskap),
    'dokumenter', coalesce((select jsonb_agg(jsonb_build_object(
        'id', d.id, 'organ', d.organ, 'type', d.type, 'tittel', d.tittel, 'status', d.status,
        'motedato', d.motedato, 'dato', coalesce(d.motedato, d.signert_tid::date, d.opprettet::date),
        'signert_tid', d.signert_tid,
        'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid) order by p.navn)
            from signatar x join person p on p.id = x.person_id left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id
            where x.dokument_id = d.id), '[]'))
        order by coalesce(d.motedato, d.signert_tid::date, d.opprettet::date) desc, d.opprettet desc)
      from dokument d where d.selskap_id = p_selskap and kan_se_dokument(d)), '[]')) end
  from selskap s where s.id = p_selskap
$$;

create function arkiv_dokument(p_dokument uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', d.id, 'selskap_id', d.selskap_id, 'organ', d.organ, 'type', d.type, 'tittel', d.tittel, 'status', d.status,
    'motedato', d.motedato, 'innhold', d.innhold, 'sha256', coalesce(d.innhold_sha256, fingeravtrykk(d.innhold)),
    'uendret', d.innhold_sha256 is null or d.innhold_sha256 = fingeravtrykk(d.innhold), 'signert_tid', d.signert_tid,
    'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode) order by p.navn)
        from signatar x join person p on p.id = x.person_id left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id
        where x.dokument_id = d.id), '[]'))
  from dokument d where d.id = p_dokument and kan_se_dokument(d)
$$;

do $$
declare f text;
begin
  foreach f in array array['lag_dokument(uuid, text, text, text, dokument_organ, date)', 'selskap_arkiv(uuid)', 'arkiv_dokument(uuid)',
                           'kan_se_dokument(dokument)', 'i_styret(uuid)', 'er_aksjonaer(uuid)'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;
  end loop;
end $$;
`;var fr=`-- Styrbord: eierskap gjennom holdingselskap, og konsernkartet.

-- Aksjon\xE6r: st\xE5r selv i aksjeeierboken, eller er styreleder eller daglig leder i et selskap som gj\xF8r det.
-- Bare ett ledd: den som leder holdingselskapet, f\xE5r aksjon\xE6rens innsyn i selskapet det eier aksjer i.
create or replace function er_aksjonaer(p_selskap uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select min_person_id() is not null and exists (
    select 1 from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id
    where a.selskap_id = p_selskap and p.avhendet is null
      and (a.person_id = min_person_id()
           or exists (select 1 from selskap h join rolle r on r.selskap_id = h.id
                      where h.orgnr = a.eier_orgnr and r.person_id = min_person_id() and r.gyldig_til is null
                        and r.type in ('styreleder', 'daglig_leder'))))
$$;

-- Kartet: hvem som eier hva blant selskapene den innloggede er involvert i.
-- Viser eierandeler som den innloggede selv har, og andeler eid av selskaper. Andre personers andeler sl\xE5s sammen til \xABandre\xBB.
create function mitt_kart() returns jsonb
language sql stable security definer set search_path = public as $$
  with mine as (select s.id, s.orgnr, s.navn from selskap s where har_tilgang(s.id) or er_aksjonaer(s.id)),
  eie as (
    select a.selskap_id, a.eier_orgnr, a.person_id, min(a.navn) as navn, sum(p.til_nr - p.fra_nr + 1) as antall
    from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null
    where a.selskap_id in (select id from mine)
    group by a.selskap_id, a.eier_orgnr, a.person_id),
  tot as (select selskap_id, sum(antall) as n from eie group by selskap_id)
  select case when min_person_id() is null then null else jsonb_build_object(
    'meg', (select jsonb_build_object('id', id, 'navn', navn) from person where id = min_person_id()),
    'eierskap', coalesce((select jsonb_agg(jsonb_build_object(
        'selskap_id', e.selskap_id,
        'meg', e.person_id is not null and e.person_id = min_person_id(),
        'eier_selskap_id', (select m.id from mine m where m.orgnr = e.eier_orgnr),
        'eier_orgnr', e.eier_orgnr, 'eier_navn', e.navn,
        'antall', e.antall, 'andel', round(100.0 * e.antall / t.n, 1)) order by e.antall desc)
      from eie e join tot t on t.selskap_id = e.selskap_id
      where e.eier_orgnr is not null or e.person_id = min_person_id()), '[]'),
    'andre', coalesce((select jsonb_object_agg(x.selskap_id, x.andel) from (
        select e.selskap_id, round(100.0 * sum(e.antall) / max(t.n), 1) as andel
        from eie e join tot t on t.selskap_id = e.selskap_id
        where e.eier_orgnr is null and e.person_id is distinct from min_person_id() group by e.selskap_id) x), '{}')) end
$$;

revoke execute on function mitt_kart() from public;
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke execute on function mitt_kart() from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then grant execute on function mitt_kart() to authenticated; end if;
end $$;
`;var mr=`-- Styrbord: opplasting av eldre, signerte dokumenter til arkivet.
-- Filen ligger i databasen og kan bare n\xE5s gjennom funksjonene her, som f\xF8lger de samme innsynsreglene som resten av arkivet.
-- Portalen kan ikke kontrollere signaturene p\xE5 et opplastet dokument. Det merkes derfor som opplastet, ikke som signert i portalen.

alter table dokument add column kilde text not null default 'portal' check (kilde in ('portal', 'opplastet'));

create table dokument_fil (
  dokument_id uuid primary key references dokument on delete cascade,
  filnavn text not null,
  mime text not null check (mime in ('application/pdf', 'image/jpeg', 'image/png')),
  storrelse int not null check (storrelse > 0 and storrelse <= 5242880),
  sha256 text not null,
  innhold bytea not null,
  lastet_opp_av uuid references person,
  lastet_opp timestamptz not null default now()
);
-- Ingen leseregel: tabellen n\xE5s bare gjennom funksjonene under.
alter table dokument_fil enable row level security;
revoke all on dokument_fil from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on dokument_fil from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on dokument_fil from authenticated; end if;
end $$;

create function last_opp_dokument(p_selskap uuid, p_organ dokument_organ, p_tittel text, p_motedato date, p_filnavn text, p_mime text, p_base64 text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_fil bytea; v_navn text := left(regexp_replace(coalesce(btrim(p_filnavn), ''), '[\\\\/[:cntrl:]]', '_', 'g'), 200);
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
  insert into dokument (selskap_id, type, tittel, status, innhold, opprettet_av, organ, motedato, kilde)
  values (p_selskap, case when p_organ = 'avtale' then 'avtale' when p_organ = 'selskap' then 'dokument' else 'protokoll' end,
          left(btrim(p_tittel), 200), 'arkivert', null, min_person_id(), p_organ, p_motedato, 'opplastet') returning id into v_id;
  insert into dokument_fil (dokument_id, filnavn, mime, storrelse, sha256, innhold, lastet_opp_av)
  values (v_id, v_navn, p_mime, length(v_fil), encode(sha256(v_fil), 'hex'), v_fil, min_person_id());
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (p_selskap, min_person_id(), 'dokument_lastet_opp', jsonb_build_object('dokument', v_id, 'tittel', left(btrim(p_tittel), 200), 'organ', p_organ, 'sha256', encode(sha256(v_fil), 'hex')));
  return v_id;
end $$;

-- Selve filen, for den som har innsyn i dokumentet.
create function dokument_fil_hent(p_dokument uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('filnavn', f.filnavn, 'mime', f.mime, 'storrelse', f.storrelse, 'sha256', f.sha256, 'base64', translate(encode(f.innhold, 'base64'), E'\\n', ''))
  from dokument d join dokument_fil f on f.dokument_id = d.id
  where d.id = p_dokument and kan_se_dokument(d)
$$;

-- Et opplastet dokument kan fjernes av den som la det inn, eller av styreleder og daglig leder. Det loggf\xF8res.
create function slett_opplastet_dokument(p_dokument uuid) returns void
language plpgsql security definer set search_path = public as $$
declare d dokument;
begin
  select * into d from dokument where id = p_dokument;
  if d.id is null or min_person_id() is null or not kan_se_dokument(d) then raise exception 'Dokumentet finnes ikke'; end if;
  if d.kilde <> 'opplastet' then raise exception 'Bare opplastede dokumenter kan fjernes her'; end if;
  if not (d.opprettet_av = min_person_id() or er_admin(d.selskap_id)) then raise exception 'Du har ikke myndighet til \xE5 fjerne dokumentet'; end if;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (d.selskap_id, min_person_id(), 'opplastet_dokument_fjernet', jsonb_build_object('dokument', d.id, 'tittel', d.tittel, 'organ', d.organ, 'sha256', (select sha256 from dokument_fil where dokument_id = d.id)));
  delete from dokument where id = d.id;
end $$;

-- Arkivlisten og dokumentvisningen f\xE5r med om dokumentet er lastet opp, og opplysninger om filen (ikke innholdet).
create or replace function selskap_arkiv(p_selskap uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when min_person_id() is null or not (har_tilgang(p_selskap) or er_aksjonaer(p_selskap)) then null else jsonb_build_object(
    'selskap', jsonb_build_object('id', s.id, 'navn', s.navn, 'orgnr', s.orgnr),
    'i_styret', i_styret(p_selskap), 'aksjonaer', er_aksjonaer(p_selskap), 'fullmakt', har_fullmakt(p_selskap),
    'bare_aksjonaer', not har_tilgang(p_selskap), 'kan_redigere', kan_redigere(p_selskap),
    'dokumenter', coalesce((select jsonb_agg(jsonb_build_object(
        'id', d.id, 'organ', d.organ, 'type', d.type, 'tittel', d.tittel, 'status', d.status, 'kilde', d.kilde,
        'motedato', d.motedato, 'dato', coalesce(d.motedato, d.signert_tid::date, d.opprettet::date),
        'signert_tid', d.signert_tid,
        'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid) order by p.navn)
            from signatar x join person p on p.id = x.person_id left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id
            where x.dokument_id = d.id), '[]'))
        order by coalesce(d.motedato, d.signert_tid::date, d.opprettet::date) desc, d.opprettet desc)
      from dokument d where d.selskap_id = p_selskap and kan_se_dokument(d)), '[]')) end
  from selskap s where s.id = p_selskap
$$;

create or replace function arkiv_dokument(p_dokument uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', d.id, 'selskap_id', d.selskap_id, 'organ', d.organ, 'type', d.type, 'tittel', d.tittel, 'status', d.status, 'kilde', d.kilde,
    'motedato', d.motedato, 'innhold', d.innhold, 'sha256', coalesce(f.sha256, d.innhold_sha256, fingeravtrykk(d.innhold)),
    'uendret', case when f.dokument_id is not null then f.sha256 = encode(sha256(f.innhold), 'hex') else d.innhold_sha256 is null or d.innhold_sha256 = fingeravtrykk(d.innhold) end,
    'signert_tid', d.signert_tid,
    'fil', case when f.dokument_id is null then null else jsonb_build_object('filnavn', f.filnavn, 'mime', f.mime, 'storrelse', f.storrelse, 'lastet_opp', f.lastet_opp, 'lastet_opp_av', (select navn from person where id = f.lastet_opp_av)) end,
    'kan_fjerne', d.kilde = 'opplastet' and (d.opprettet_av = min_person_id() or er_admin(d.selskap_id)),
    'signatarer', coalesce((select jsonb_agg(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode) order by p.navn)
        from signatar x join person p on p.id = x.person_id left join signatur g on g.dokument_id = x.dokument_id and g.person_id = x.person_id
        where x.dokument_id = d.id), '[]'))
  from dokument d left join dokument_fil f on f.dokument_id = d.id where d.id = p_dokument and kan_se_dokument(d)
$$;

do $$
declare f text;
begin
  foreach f in array array['last_opp_dokument(uuid, dokument_organ, text, date, text, text, text)', 'dokument_fil_hent(uuid)', 'slett_opplastet_dokument(uuid)'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;
  end loop;
end $$;
`;var cr=`-- Styrbord: kryptert lagring av f\xF8dselsnummer.
-- Nummeret skrives bare gjennom funksjonen under, lagres kryptert, og kan aldri leses av innloggede eller anonyme.
-- Krypteringsn\xF8kkelen ligger i et eget skjema som ikke er \xE5pent gjennom API-et. Den ligger likevel i samme database:
-- det beskytter mot lesing gjennom API-et og mot at tabellen kommer p\xE5 avveie, ikke mot en som har full tilgang til databasen.

do $$ begin
  begin create extension if not exists pgcrypto; exception when others then raise notice 'pgcrypto er ikke tilgjengelig. F\xF8dselsnummer kan ikke lagres i denne databasen.'; end;
end $$;

create schema if not exists privat;
revoke all on schema privat from public;
create table privat.nokkel (navn text primary key, verdi text not null, opprettet timestamptz not null default now());
create table privat.innstilling (navn text primary key, verdi text not null);
-- Radniv\xE5sikkerhet uten regler: bare funksjonene under, som kj\xF8rer som eier, n\xE5r tabellene.
alter table privat.nokkel enable row level security;
alter table privat.innstilling enable row level security;
revoke all on all tables in schema privat from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on schema privat from anon; revoke all on all tables in schema privat from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on schema privat from authenticated; revoke all on all tables in schema privat from authenticated; end if;
end $$;
-- N\xF8kkelen lages i databasen og forlater den aldri.
insert into privat.nokkel (navn, verdi) values ('fnr', replace(gen_random_uuid()::text || gen_random_uuid()::text || gen_random_uuid()::text, '-', ''));
-- Syntetiske testnumre (m\xE5ned + 80) godtas bare n\xE5r dette er sl\xE5tt p\xE5. Det er av i produksjon.
insert into privat.innstilling (navn, verdi) values ('tillat_syntetisk_fnr', 'nei');

-- Gyldig f\xF8dselsnummer eller D-nummer: elleve sifre, gyldig dato og to kontrollsifre.
create function gyldig_fodselsnummer(p_fnr text, p_syntetisk boolean default false) returns boolean
language plpgsql immutable as $$
declare s int[]; d int; m int; k1 int; k2 int; v1 int[] := array[3,7,6,1,8,9,4,5,2]; v2 int[] := array[5,4,3,2,7,6,5,4,3,2]; i int; sum1 int := 0; sum2 int := 0;
begin
  if p_fnr is null or p_fnr !~ '^[0-9]{11}$' then return false; end if;
  s := (select array_agg(c::int) from regexp_split_to_table(p_fnr, '') c);
  d := s[1] * 10 + s[2]; m := s[3] * 10 + s[4];
  if d > 40 then d := d - 40; end if;                       -- D-nummer
  if m > 80 then if not p_syntetisk then return false; end if; m := m - 80; end if;   -- syntetisk testnummer
  if d < 1 or d > 31 or m < 1 or m > 12 then return false; end if;
  for i in 1..9 loop sum1 := sum1 + s[i] * v1[i]; end loop;
  k1 := (11 - sum1 % 11) % 11;
  if k1 = 10 or k1 <> s[10] then return false; end if;
  for i in 1..10 loop sum2 := sum2 + s[i] * v2[i]; end loop;
  k2 := (11 - sum2 % 11) % 11;
  return k2 <> 10 and k2 = s[11];
end $$;

-- F\xF8dselsnummer for en aksjon\xE6r. Bare den som kan redigere selskapet, kan legge det inn.
-- Funksjonen gir aldri nummeret tilbake, og det skrives ikke i loggen.
create function sett_aksjonaer_fodselsnummer(p_aksjonaer uuid, p_fnr text) returns void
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
  update person set fnr_kryptert = pgp_sym_encrypt(v_fnr, (select verdi from privat.nokkel where navn = 'fnr')) where id = pe.id;
  insert into logg (selskap_id, person_id, handling, detaljer) values (a.selskap_id, min_person_id(), 'fodselsnummer_lagret', jsonb_build_object('aksjonaer', a.id));
  perform oppdater_apne_forslag(a.selskap_id);
end $$;

-- Bare tjeneren kan lese nummeret, n\xE5r oppgaven skal sendes til Skatteetaten. Verken innloggede eller anonyme kan kj\xF8re denne.
create function fodselsnummer_for_innsending(p_person uuid) returns text
language plpgsql stable security definer set search_path = public, extensions as $$
declare v bytea;
begin
  select fnr_kryptert into v from person where id = p_person;
  if v is null or length(v) < 2 then return null; end if;
  return pgp_sym_decrypt(v, (select verdi from privat.nokkel where navn = 'fnr'));
end $$;

revoke execute on function sett_aksjonaer_fodselsnummer(uuid, text) from public;
revoke execute on function fodselsnummer_for_innsending(uuid) from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    revoke execute on function sett_aksjonaer_fodselsnummer(uuid, text) from anon;
    revoke execute on function fodselsnummer_for_innsending(uuid) from anon;
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    grant execute on function sett_aksjonaer_fodselsnummer(uuid, text) to authenticated;
    revoke execute on function fodselsnummer_for_innsending(uuid) from authenticated;
  end if;
  if exists (select 1 from pg_roles where rolname = 'service_role') then grant execute on function fodselsnummer_for_innsending(uuid) to service_role; end if;
end $$;
`;var vr=`-- Styrbord: rettelser etter den uavhengige sikkerhetsgjennomgangen 31. desember (se GJENNOMGANG.md).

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
`;var hr=`-- Styrbord: invitasjoner, og eierskap gjennom flere ledd.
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
`;var br=`-- Styrbord: m\xF8tekalender for styret (styrem\xF8ter og generalforsamling), og innspill til \xABEventuelt\xBB
-- fra styremedlemmene helt fram til styrem\xF8tet starter.
-- Bare styret og daglig leder ser m\xF8tene og innspillene. Regnskapsbyr\xE5 og aksjon\xE6rer gj\xF8r det ikke.

create table styremote (
  id uuid primary key default gen_random_uuid(),
  selskap_id uuid not null references selskap on delete cascade,
  slag text not null default 'styremote' check (slag in ('styremote', 'generalforsamling')),
  dato date not null,
  klokkeslett text not null check (klokkeslett ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  tid timestamptz not null,                   -- m\xF8testart, norsk tid
  sted text,
  status text not null default 'planlagt' check (status in ('planlagt', 'avlyst')),
  opprettet_av uuid not null references person,
  opprettet timestamptz not null default now()
);
create index on styremote (selskap_id, tid);

create table moteinnspill (
  id uuid primary key default gen_random_uuid(),
  mote_id uuid not null references styremote on delete cascade,
  person_id uuid not null references person,
  tekst text not null check (length(tekst) between 1 and 1000),
  opprettet timestamptz not null default now()
);
create index on moteinnspill (mote_id);

-- Radniv\xE5sikkerhet uten regler: tabellene n\xE5s bare gjennom funksjonene under.
alter table styremote enable row level security;
alter table moteinnspill enable row level security;
revoke all on styremote, moteinnspill from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on styremote, moteinnspill from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on styremote, moteinnspill from authenticated; end if;
end $$;

create function motestart(p_dato date, p_klokkeslett text) returns timestamptz
language sql stable as $$ select (p_dato + p_klokkeslett::time) at time zone 'Europe/Oslo' $$;

-- Styreleder eller daglig leder setter opp m\xF8tet.
create function planlegg_styremote(p_selskap uuid, p_dato date, p_klokkeslett text, p_sted text, p_slag text default 'styremote') returns uuid
language plpgsql security definer set search_path = public as $$
declare v_kl text := replace(btrim(coalesce(p_klokkeslett, '')), '.', ':'); v_sted text := nullif(btrim(regexp_replace(coalesce(p_sted, ''), '\\s+', ' ', 'g')), ''); v_id uuid;
begin
  if min_person_id() is null or not er_admin(p_selskap) then raise exception 'Bare styreleder og daglig leder kan sette opp m\xF8ter'; end if;
  if coalesce(p_slag, '') not in ('styremote', 'generalforsamling') then raise exception 'Ukjent m\xF8teslag'; end if;
  if (select count(*) from styremote where selskap_id = p_selskap and status = 'planlagt' and tid > now()) >= 40 then raise exception 'Selskapet har for mange planlagte m\xF8ter'; end if;
  if p_dato is null then raise exception 'Velg m\xF8tedato'; end if;
  if v_kl ~ '^[0-9]:' then v_kl := '0' || v_kl; end if;
  if v_kl !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then raise exception 'Skriv klokkeslett som 10.00'; end if;
  if motestart(p_dato, v_kl) <= now() then raise exception 'M\xF8tet m\xE5 v\xE6re fram i tid'; end if;
  if length(coalesce(v_sted, '')) > 200 then raise exception 'M\xF8testedet er for langt'; end if;
  insert into styremote (selskap_id, slag, dato, klokkeslett, tid, sted, opprettet_av)
  values (p_selskap, p_slag, p_dato, v_kl, motestart(p_dato, v_kl), v_sted, min_person_id()) returning id into v_id;
  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, min_person_id(), 'styremote_planlagt', jsonb_build_object('mote', v_id, 'slag', p_slag, 'dato', p_dato));
  return v_id;
end $$;

create function avlys_styremote(p_mote uuid) returns void
language plpgsql security definer set search_path = public as $$
declare m styremote;
begin
  select * into m from styremote where id = p_mote for update;
  if m.id is null or min_person_id() is null or not er_admin(m.selskap_id) then raise exception 'Bare styreleder og daglig leder kan avlyse m\xF8ter'; end if;
  if m.status <> 'planlagt' or m.tid <= now() then raise exception 'M\xF8tet kan ikke avlyses'; end if;
  update styremote set status = 'avlyst' where id = m.id;
  insert into logg (selskap_id, person_id, handling, detaljer) values (m.selskap_id, min_person_id(), 'styremote_avlyst', jsonb_build_object('mote', m.id));
end $$;

-- Innspill til \xABEventuelt\xBB. \xC5pent for styret og daglig leder til m\xF8tet starter.
create function legg_inn_innspill(p_mote uuid, p_tekst text) returns uuid
language plpgsql security definer set search_path = public as $$
declare m styremote; v_tekst text := btrim(regexp_replace(coalesce(p_tekst, ''), '\\s+', ' ', 'g')); v_id uuid;
begin
  select * into m from styremote where id = p_mote;
  if m.id is null or min_person_id() is null or not i_styret(m.selskap_id) then raise exception 'Bare styret kan melde saker til styrem\xF8tet'; end if;
  if m.slag <> 'styremote' then raise exception 'Saker til Eventuelt meldes bare til styrem\xF8ter'; end if;
  if m.status <> 'planlagt' then raise exception 'M\xF8tet er avlyst'; end if;
  if m.tid <= now() then raise exception 'M\xF8tet har startet. Innspill kan ikke meldes inn lenger.'; end if;
  if v_tekst = '' then raise exception 'Skriv hva saken gjelder'; end if;
  if length(v_tekst) > 1000 then raise exception 'Innspillet er for langt (h\xF8yst 1000 tegn)'; end if;
  if (select count(*) from moteinnspill where mote_id = m.id) >= 50 then raise exception 'M\xF8tet har for mange innspill'; end if;
  insert into moteinnspill (mote_id, person_id, tekst) values (m.id, min_person_id(), v_tekst) returning id into v_id;
  insert into logg (selskap_id, person_id, handling, detaljer) values (m.selskap_id, min_person_id(), 'moteinnspill_meldt', jsonb_build_object('mote', m.id, 'innspill', v_id));
  return v_id;
end $$;

-- Den som meldte saken, kan trekke den til m\xF8tet starter.
create function trekk_innspill(p_innspill uuid) returns void
language plpgsql security definer set search_path = public as $$
declare i moteinnspill; m styremote;
begin
  select * into i from moteinnspill where id = p_innspill;
  select * into m from styremote where id = i.mote_id;
  if i.id is null or min_person_id() is null or i.person_id <> min_person_id() or not i_styret(m.selskap_id) then raise exception 'Du kan bare trekke dine egne innspill'; end if;
  if m.tid <= now() then raise exception 'M\xF8tet har startet. Innspillet kan ikke trekkes.'; end if;
  delete from moteinnspill where id = i.id;
  insert into logg (selskap_id, person_id, handling, detaljer) values (m.selskap_id, min_person_id(), 'moteinnspill_trukket', jsonb_build_object('mote', m.id, 'innspill', i.id));
end $$;

-- M\xF8tene fra og med 1. januar i \xE5r, med innspillene, og hvor mange eiere selskapet har (styrer forslaget til \xE5rsplan).
create function selskap_styremoter(p_selskap uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when min_person_id() is null or not i_styret(p_selskap) then null else jsonb_build_object(
    'kan_planlegge', er_admin(p_selskap),
    'antall_eiere', (select count(distinct a.id) from aksjonaer a join aksjepost p on p.aksjonaer_id = a.id and p.avhendet is null where a.selskap_id = p_selskap),
    'moter', coalesce((select jsonb_agg(jsonb_build_object(
        'id', m.id, 'slag', m.slag, 'dato', m.dato, 'klokkeslett', m.klokkeslett, 'sted', m.sted, 'status', m.status,
        'kommende', m.tid > now(), 'apent', m.slag = 'styremote' and m.tid > now(), 'kan_avlyses', m.tid > now(),
        'innspill', coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'tekst', i.tekst, 'fra', pe.navn, 'opprettet', i.opprettet,
              'mitt', i.person_id = min_person_id()) order by i.opprettet)
            from moteinnspill i join person pe on pe.id = i.person_id where i.mote_id = m.id), '[]')) order by m.tid)
      from styremote m where m.selskap_id = p_selskap and m.status = 'planlagt' and m.dato >= date_trunc('year', current_date)::date), '[]')) end
$$;

do $$
declare f text;
begin
  foreach f in array array['planlegg_styremote(uuid, date, text, text, text)', 'avlys_styremote(uuid)', 'legg_inn_innspill(uuid, text)',
                           'trekk_innspill(uuid)', 'selskap_styremoter(uuid)'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;
  end loop;
end $$;
`;var yr=`-- Styrbord: enkel signering for alle i og rundt selskapet.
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
`;var jr=`-- Styrbord: selskapets godkjenning av Styrbord i Altinn (systembruker).
-- Altinn avgj\xF8r hvem som har myndighet: daglig leder, styreleder eller en tilgangsstyrer godkjenner der.
-- Styrbord lagrer bare utfallet. Ingen oppgave kan settes til \xABsendt\xBB f\xF8r selskapet har godkjent.
-- Statusen settes av serveren etter svar fra Altinn, aldri av en innlogget bruker.

create table altinn_systembruker (
  selskap_id uuid primary key references selskap on delete cascade,
  status text not null default 'venter' check (status in ('venter', 'godkjent', 'avvist', 'trukket')),
  altinn_id text,                              -- systembrukerens id i Altinn, n\xE5r den finnes
  bedt_av uuid references person,
  bedt timestamptz not null default now(),
  avgjort timestamptz,
  check ((status = 'venter') = (avgjort is null))
);

-- Radniv\xE5sikkerhet uten regler: tabellen n\xE5s bare gjennom funksjonene under.
alter table altinn_systembruker enable row level security;
revoke all on altinn_systembruker from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on altinn_systembruker from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on altinn_systembruker from authenticated; end if;
end $$;

create function altinn_godkjent(p_selskap uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from altinn_systembruker where selskap_id = p_selskap and status = 'godkjent')
$$;

-- Serveren registrerer at en foresp\xF8rsel er sendt til Altinn, og hvem i Styrbord som ba om den.
create function altinn_registrer_foresporsel(p_selskap uuid, p_person uuid, p_altinn_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from rolle r where r.selskap_id = p_selskap and r.person_id = p_person
                 and r.type in ('styreleder', 'daglig_leder') and r.gyldig_til is null) then
    raise exception 'Bare styreleder og daglig leder kan be om godkjenning i Altinn';
  end if;
  insert into altinn_systembruker (selskap_id, status, altinn_id, bedt_av) values (p_selskap, 'venter', nullif(btrim(p_altinn_id), ''), p_person)
  on conflict (selskap_id) do update set status = 'venter', altinn_id = excluded.altinn_id, bedt_av = excluded.bedt_av, bedt = now(), avgjort = null
    where altinn_systembruker.status <> 'godkjent';
end $$;

-- Serveren registrerer svaret fra Altinn.
create function altinn_registrer_svar(p_selskap uuid, p_status text, p_altinn_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_status not in ('godkjent', 'avvist', 'trukket') then raise exception 'Ukjent status fra Altinn'; end if;
  update altinn_systembruker set status = p_status, altinn_id = coalesce(nullif(btrim(p_altinn_id), ''), altinn_id), avgjort = now()
   where selskap_id = p_selskap;
  if not found then raise exception 'Det er ikke bedt om godkjenning for dette selskapet'; end if;
end $$;

-- Ingen oppgave sendes uten at selskapet har godkjent Styrbord i Altinn.
create function forslag_altinn_sperre() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'sendt' and (tg_op = 'INSERT' or old.status is distinct from 'sendt') and not altinn_godkjent(new.selskap_id) then
    raise exception 'Selskapet har ikke godkjent Styrbord i Altinn. Oppgaven kan ikke sendes.';
  end if;
  return new;
end $$;
-- Navnet gj\xF8r at den kj\xF8rer etter de andre statussperrene.
create trigger forslag_zz_altinn_sperre before insert or update on forslag
for each row execute function forslag_altinn_sperre();

-- Oversikten sier hvor selskapet st\xE5r i Altinn. Bare de som har tilgang til selskapet f\xE5r vite det.
create function altinn_status(p_selskap uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when har_tilgang(p_selskap) then jsonb_build_object(
      'status', coalesce((select a.status from altinn_systembruker a where a.selskap_id = p_selskap), 'ikke_koblet'),
      'bedt', (select a.bedt from altinn_systembruker a where a.selskap_id = p_selskap),
      'avgjort', (select a.avgjort from altinn_systembruker a where a.selskap_id = p_selskap)) end
$$;

alter function selskap_oversikt(uuid) rename to selskap_oversikt_for_altinn;
create function selskap_oversikt(p_selskap uuid) returns jsonb language sql stable as $$
  select o || jsonb_strip_nulls(jsonb_build_object('altinn', altinn_status(p_selskap)))
  from (select selskap_oversikt_for_altinn(p_selskap) as o) x
$$;

do $$
declare f text;
begin
  foreach f in array array['altinn_godkjent(uuid)', 'altinn_registrer_foresporsel(uuid, uuid, text)', 'altinn_registrer_svar(uuid, text, text)', 'selskap_oversikt(uuid)', 'selskap_oversikt_for_altinn(uuid)', 'altinn_status(uuid)', 'forslag_altinn_sperre()'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
  end loop;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    grant execute on function selskap_oversikt(uuid) to authenticated;
    grant execute on function selskap_oversikt_for_altinn(uuid) to authenticated;
    grant execute on function altinn_status(uuid) to authenticated;
    revoke execute on function forslag_altinn_sperre() from authenticated;
    revoke execute on function altinn_godkjent(uuid) from authenticated;
    revoke execute on function altinn_registrer_foresporsel(uuid, uuid, text) from authenticated;
    revoke execute on function altinn_registrer_svar(uuid, text, text) from authenticated;
  end if;
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant execute on function altinn_registrer_foresporsel(uuid, uuid, text) to service_role;
    grant execute on function altinn_registrer_svar(uuid, text, text) to service_role;
    grant execute on function altinn_godkjent(uuid) to service_role;
  end if;
end $$;
`;var $r=`-- Styrbord: bekreftelse p\xE5 at en oppgave er levert fra et annet system enn Styrbord.
-- Eier og daglig leder skal kunne se at oppgaven er levert, ogs\xE5 n\xE5r regnskapsbyr\xE5et leverer fra sitt eget program.
-- Styrbord kan ikke kontrollere dette mot Skatteetaten. Derfor kreves referanse eller kvittering, og det st\xE5r hvem som bekreftet.

create table ekstern_levering (
  forslag_id uuid primary key references forslag on delete cascade,
  levert_dato date not null,
  referanse text check (referanse is null or length(referanse) between 1 and 100),
  dokument_id uuid references dokument on delete set null,     -- kvitteringen, lagt i arkivet
  bekreftet_av uuid not null references person,
  via_byra boolean not null default false,
  tid timestamptz not null default now()
);

-- Radniv\xE5sikkerhet uten regler: tabellen n\xE5s bare gjennom funksjonene under.
alter table ekstern_levering enable row level security;
revoke all on ekstern_levering from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on ekstern_levering from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on ekstern_levering from authenticated; end if;
end $$;

-- Styreleder, daglig leder eller et byr\xE5 med fullmakt for oppgaven bekrefter at den er levert et annet sted.
create function bekreft_levert_eksternt(p_forslag uuid, p_dato date, p_referanse text, p_dokument uuid) returns void
language plpgsql security definer set search_path = public as $$
declare f forslag; v_ref text := nullif(btrim(regexp_replace(coalesce(p_referanse, ''), '\\s+', ' ', 'g')), '');
begin
  select * into f from forslag where id = p_forslag;
  if f.id is null or min_person_id() is null or not har_tilgang(f.selskap_id) then raise exception 'Fant ikke oppgaven'; end if;
  if not kan_sende(f.selskap_id, f.type) then raise exception 'Bare styreleder, daglig leder eller et byr\xE5 med fullmakt for oppgaven kan bekrefte at den er levert'; end if;
  if f.status in ('sendt', 'levert') then raise exception 'Oppgaven er allerede levert'; end if;
  if p_dato is null then raise exception 'Oppgi datoen oppgaven ble levert'; end if;
  if p_dato > (now() at time zone 'Europe/Oslo')::date then raise exception 'Leveringsdatoen kan ikke v\xE6re fram i tid'; end if;
  if f.periode ~ '^[0-9]{4}$' and p_dato < make_date(f.periode::int + 1, 1, 1) and f.type = 'aksjonaerregisteroppgave' then
    raise exception 'Oppgaven for % kan ikke v\xE6re levert f\xF8r \xE5ret er omme', f.periode;
  end if;
  if v_ref is null and p_dokument is null then raise exception 'Oppgi referansen fra kvitteringen, eller last opp kvitteringen'; end if;
  if length(coalesce(v_ref, 'x')) > 100 then raise exception 'Referansen er for lang'; end if;
  if p_dokument is not null and not exists (select 1 from dokument d where d.id = p_dokument and d.selskap_id = f.selskap_id and d.kilde = 'opplastet') then
    raise exception 'Kvitteringen h\xF8rer ikke til dette selskapet';
  end if;
  insert into ekstern_levering (forslag_id, levert_dato, referanse, dokument_id, bekreftet_av, via_byra)
  values (f.id, p_dato, v_ref, p_dokument, min_person_id(), not er_admin(f.selskap_id));
  update forslag set status = 'levert' where id = f.id;
  insert into logg (selskap_id, person_id, handling, detaljer)
  values (f.selskap_id, min_person_id(), 'bekreftet_levert_eksternt', jsonb_build_object('forslag', f.id, 'dato', p_dato, 'referanse', v_ref, 'dokument', p_dokument));
end $$;

-- Opplysningene om leveringen, til dem som har tilgang til selskapet.
create function ekstern_levering_info(p_forslag uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('levert_dato', x.levert_dato, 'referanse', x.referanse, 'dokument_id', x.dokument_id,
      'bekreftet_av', (select navn from person where id = x.bekreftet_av), 'via_byra', x.via_byra, 'tid', x.tid)
  from ekstern_levering x join forslag f on f.id = x.forslag_id
  where x.forslag_id = p_forslag and har_tilgang(f.selskap_id)
$$;

alter function forslag_detalj(uuid, forslag_type) rename to forslag_detalj_grunn;
create function forslag_detalj(p_selskap uuid, p_type forslag_type default 'aksjonaerregisteroppgave') returns jsonb language sql stable as $$
  select d || jsonb_strip_nulls(jsonb_build_object('ekstern', ekstern_levering_info((d->>'id')::uuid)))
  from (select forslag_detalj_grunn(p_selskap, p_type) as d) x where d is not null
$$;

do $$
declare f text;
begin
  foreach f in array array['bekreft_levert_eksternt(uuid, date, text, uuid)', 'ekstern_levering_info(uuid)', 'forslag_detalj(uuid, forslag_type)', 'forslag_detalj_grunn(uuid, forslag_type)'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('grant execute on function %s to authenticated', f); end if;
  end loop;
end $$;
`;var wr=`-- Styrbord: abonnement per selskap og modul.
-- Selskapet er abonnent og f\xE5r fakturaen. Regnskapsf\xF8rer og revisor betaler ikke.
-- En innlogget bruker kan bestille og si opp, men kan aldri selv sette et abonnement som aktivt:
-- det gj\xF8r serveren n\xE5r betalingen er bekreftet. Unntaket er testmodus, som bare er sl\xE5tt p\xE5 i testversjonen.

create table abonnement (
  selskap_id uuid not null references selskap on delete cascade,
  modul text not null check (modul in ('grunn', 'signering')),
  status text not null default 'venter' check (status in ('venter', 'aktiv', 'avsluttet')),
  periode text not null default 'maned' check (periode in ('maned', 'ar')),
  betaling text not null default 'kort' check (betaling in ('kort', 'faktura')),
  bestilt_av uuid references person,
  bestilt timestamptz not null default now(),
  aktiv_fra timestamptz,
  avsluttes date,                               -- satt n\xE5r abonnementet er sagt opp: siste dag med tilgang
  ekstern_id text,                              -- abonnementets id hos betalingsleverand\xF8ren
  primary key (selskap_id, modul),
  check (status <> 'aktiv' or aktiv_fra is not null)
);

alter table abonnement enable row level security;
revoke all on abonnement from public;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'anon') then revoke all on abonnement from anon; end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then revoke all on abonnement from authenticated; end if;
end $$;

insert into privat.innstilling (navn, verdi) values ('abonnement_testmodus', 'nei'), ('krev_abonnement', 'nei') on conflict (navn) do nothing;

create function privat_innstilling(p_navn text) returns text
language sql stable security definer set search_path = public as $$
  select verdi from privat.innstilling where navn = p_navn
$$;

-- Hvem som teller som bruker i selskapet: alle med gjeldende rolle eller aktiv tilgang. Byr\xE5 med fullmakt teller ikke.
create function abonnement_brukere(p_selskap uuid) returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from (
    select person_id from rolle where selskap_id = p_selskap and gyldig_til is null
    union
    select person_id from tilgang where selskap_id = p_selskap and status = 'aktiv') x
$$;

create function har_modul(p_selskap uuid, p_modul text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from abonnement a where a.selskap_id = p_selskap and a.modul = p_modul and a.status = 'aktiv'
                 and (a.avsluttes is null or a.avsluttes >= (now() at time zone 'Europe/Oslo')::date))
$$;

-- Oversikten over abonnementet, til alle som har tilgang til selskapet.
create function selskap_abonnement(p_selskap uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select case when har_tilgang(p_selskap) then jsonb_build_object(
    'kan_endre', er_admin(p_selskap),
    'brukere', abonnement_brukere(p_selskap),
    'testmodus', privat_innstilling('abonnement_testmodus') = 'ja',
    'moduler', (select jsonb_agg(jsonb_build_object('modul', m.modul, 'status', coalesce(a.status, 'ingen'), 'periode', a.periode, 'betaling', a.betaling,
        'aktiv_fra', a.aktiv_fra, 'avsluttes', a.avsluttes, 'bestilt_av', (select navn from person where id = a.bestilt_av)) order by m.nr)
      from (values (1, 'grunn'), (2, 'signering')) m(nr, modul) left join abonnement a on a.selskap_id = p_selskap and a.modul = m.modul),
    'forbruk', jsonb_build_object(
      'maned', to_char((now() at time zone 'Europe/Oslo')::date, 'YYYY-MM'),
      'signaturer', (select count(*)::int from signatur g join dokument d on d.id = g.dokument_id
                     where d.selskap_id = p_selskap and date_trunc('month', g.signert_tid at time zone 'Europe/Oslo') = date_trunc('month', now() at time zone 'Europe/Oslo')),
      'avtalesignaturer', (select count(*)::int from signatur g join dokument d on d.id = g.dokument_id
                     where d.selskap_id = p_selskap and d.organ = 'avtale' and date_trunc('month', g.signert_tid at time zone 'Europe/Oslo') = date_trunc('month', now() at time zone 'Europe/Oslo')),
      'sendere', (select count(distinct d.opprettet_av)::int from dokument d
                  where d.selskap_id = p_selskap and d.organ = 'avtale' and d.kilde = 'portal' and d.status in ('til_signering', 'signert', 'arkivert')
                    and date_trunc('month', d.opprettet at time zone 'Europe/Oslo') = date_trunc('month', now() at time zone 'Europe/Oslo')))
  ) end
$$;

-- Styreleder eller daglig leder bestiller en modul for selskapet.
create function bestill_abonnement(p_selskap uuid, p_modul text, p_periode text) returns text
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
  on conflict (selskap_id, modul) do update set status = case when v_test then 'aktiv' else case when abonnement.status = 'aktiv' then 'aktiv' else 'venter' end end,
    periode = excluded.periode, bestilt_av = excluded.bestilt_av, bestilt = now(), avsluttes = null,
    aktiv_fra = case when v_test then now() else abonnement.aktiv_fra end;
  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, min_person_id(), 'abonnement_bestilt', jsonb_build_object('modul', p_modul, 'periode', p_periode));
  return case when v_test then 'aktiv' else 'venter' end;
end $$;

-- Oppsigelse: tilgangen varer ut perioden som er betalt.
create function avslutt_abonnement(p_selskap uuid, p_modul text) returns date
language plpgsql security definer set search_path = public as $$
declare a abonnement; v_dag date := (now() at time zone 'Europe/Oslo')::date; v_slutt date;
begin
  if min_person_id() is null or not har_tilgang(p_selskap) then raise exception 'Fant ikke selskapet'; end if;
  if not er_admin(p_selskap) then raise exception 'Bare styreleder og daglig leder kan si opp for selskapet'; end if;
  select * into a from abonnement where selskap_id = p_selskap and modul = p_modul;
  if a.selskap_id is null or a.status = 'avsluttet' then raise exception 'Selskapet har ikke denne modulen'; end if;
  if a.status = 'venter' then
    delete from abonnement where selskap_id = p_selskap and modul = p_modul;
    v_slutt := v_dag;
  else
    if a.avsluttes is not null then raise exception 'Modulen er allerede sagt opp'; end if;
    v_slutt := case when a.periode = 'ar' then ((a.aktiv_fra at time zone 'Europe/Oslo')::date
        + make_interval(years => (extract(year from age(v_dag, (a.aktiv_fra at time zone 'Europe/Oslo')::date))::int + 1)))::date - 1
      else (date_trunc('month', v_dag) + interval '1 month')::date - 1 end;
    update abonnement set avsluttes = v_slutt where selskap_id = p_selskap and modul = p_modul;
  end if;
  insert into logg (selskap_id, person_id, handling, detaljer) values (p_selskap, min_person_id(), 'abonnement_sagt_opp', jsonb_build_object('modul', p_modul, 'siste_dag', v_slutt));
  return v_slutt;
end $$;

-- Serveren setter status n\xE5r betalingsleverand\xF8ren har bekreftet betaling, oppsigelse eller manglende betaling.
create function abonnement_sett(p_selskap uuid, p_modul text, p_status text, p_periode text, p_betaling text, p_ekstern_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_status not in ('aktiv', 'avsluttet') then raise exception 'Ukjent status'; end if;
  insert into abonnement (selskap_id, modul, status, periode, betaling, aktiv_fra, ekstern_id)
  values (p_selskap, p_modul, p_status, coalesce(p_periode, 'maned'), coalesce(p_betaling, 'kort'), now(), p_ekstern_id)
  on conflict (selskap_id, modul) do update set status = excluded.status, periode = coalesce(p_periode, abonnement.periode), betaling = coalesce(p_betaling, abonnement.betaling),
    aktiv_fra = case when excluded.status = 'aktiv' then coalesce(abonnement.aktiv_fra, now()) else abonnement.aktiv_fra end,
    ekstern_id = coalesce(p_ekstern_id, abonnement.ekstern_id);
end $$;

-- N\xE5r abonnement kreves, kan avtaler bare sendes til signering av selskap som har signeringsmodulen.
-- Protokoller fra styret og generalforsamlingen er med i grunnprisen og rammes ikke.
create function dokument_modul_sperre() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'til_signering' and old.status is distinct from 'til_signering' and new.organ = 'avtale'
     and privat_innstilling('krev_abonnement') = 'ja' and not har_modul(new.selskap_id, 'signering') then
    raise exception 'Selskapet har ikke modulen \xABSignering av avtaler\xBB. Styreleder eller daglig leder kan bestille den under Abonnement.';
  end if;
  return new;
end $$;
create trigger dokument_zz_modul_sperre before update on dokument for each row execute function dokument_modul_sperre();

do $$
declare f text;
begin
  foreach f in array array['privat_innstilling(text)', 'abonnement_brukere(uuid)', 'har_modul(uuid, text)', 'selskap_abonnement(uuid)', 'bestill_abonnement(uuid, text, text)',
                           'avslutt_abonnement(uuid, text)', 'abonnement_sett(uuid, text, text, text, text, text)', 'dokument_modul_sperre()'] loop
    execute format('revoke execute on function %s from public', f);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke execute on function %s from anon', f); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('revoke execute on function %s from authenticated', f); end if;
  end loop;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    grant execute on function selskap_abonnement(uuid) to authenticated;
    grant execute on function bestill_abonnement(uuid, text, text) to authenticated;
    grant execute on function avslutt_abonnement(uuid, text) to authenticated;
  end if;
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant execute on function abonnement_sett(uuid, text, text, text, text, text) to service_role;
    grant execute on function har_modul(uuid, text) to service_role;
  end if;
end $$;
`;var xr=`-- Styrbord: signeringslisten viser hvem som har signert og hvem som gjenst\xE5r, med fullt navn.
-- Styreleder og daglig leder f\xE5r ogs\xE5 e-post og mobil til dem som gjenst\xE5r, s\xE5 de kan purre.
-- Andre f\xE5r bare navnene: kontaktopplysninger deles ikke med alle som har tilgang til selskapet.

create or replace function selskap_dokumenter(p_selskap uuid) returns jsonb language sql stable as $$
  select jsonb_build_object(
    'kan_redigere', kan_redigere(p_selskap),
    'kan_purre', er_admin(p_selskap),
    'kan_signere', coalesce((select jsonb_agg(jsonb_build_object('person_id', p.id, 'navn', p.navn, 'rolle', r.type) order by r.type, p.navn)
        from (select distinct on (person_id) person_id, type from rolle where selskap_id = p_selskap and gyldig_til is null and person_id is not null order by person_id, type) r
        join person p on p.id = r.person_id), '[]'),
    'dokumenter', coalesce((select jsonb_agg(jsonb_build_object(
        'id', d.id, 'type', d.type, 'organ', d.organ,
        'inviterte', coalesce((select jsonb_agg(i.navn order by i.navn) from invitasjon_venter(d.id) i), '[]'), 'tittel', d.tittel, 'status', d.status, 'opprettet', d.opprettet, 'sendt_tid', d.sendt_tid, 'signert_tid', d.signert_tid,
        'min_tur', d.status = 'til_signering' and exists (select 1 from signatar s where s.dokument_id = d.id and s.person_id = min_person_id())
                   and not exists (select 1 from signatur g where g.dokument_id = d.id and g.person_id = min_person_id()),
        'signatarer', coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('navn', p.navn, 'signert_tid', g.signert_tid, 'metode', g.metode,
              'meg', case when p.id = min_person_id() then true end,
              'epost', case when g.person_id is null and d.status = 'til_signering' and er_admin(p_selskap) then p.epost end,
              'mobil', case when g.person_id is null and d.status = 'til_signering' and er_admin(p_selskap) then p.mobil end)) order by p.navn)
            from signatar s join person p on p.id = s.person_id left join signatur g on g.dokument_id = s.dokument_id and g.person_id = s.person_id
            where s.dokument_id = d.id), '[]')) order by d.opprettet desc)
      from dokument d where d.selskap_id = p_selskap), '[]'))
$$;
`;var Sr={organisasjonsnummer:"931347837",navn:"NORAQ AS",organisasjonsform:{kode:"AS",beskrivelse:"Aksjeselskap"},registreringsdatoEnhetsregisteret:"2023-05-09",registrertIForetaksregisteret:!0,stiftelsesdato:"2023-02-24",vedtektsdato:"2023-02-24",sisteInnsendteAarsregnskap:"2025",kapital:{belop:32500,antallAksjer:13,type:"Aksjekapital",valuta:"NOK",innfortDato:"2023-05-09"},konkurs:!1,underAvvikling:!1,underTvangsavviklingEllerTvangsopplosning:!1};var Lr={rollegrupper:[{type:{kode:"STYR",beskrivelse:"Styre"},sistEndret:"2023-05-09",roller:[{type:{kode:"LEDE",beskrivelse:"Styrets leder"},person:{fodselsdato:"1994-06-10",navn:{fornavn:"Fredrik",etternavn:"Nord\xF8y"},erDoed:!1},fratraadt:!1,avregistrert:!1,rekkefolge:0}]}]};var x=document.getElementById("app");new MutationObserver(()=>{let e=x.querySelector(".meny nav"),t=e?.querySelector('a[aria-current="page"]');t&&e.scrollWidth>e.clientWidth&&(e.scrollLeft=t.offsetLeft-(e.clientWidth-t.offsetWidth)/2)}).observe(x,{childList:!0});var Q=typeof V<"u"?V:null;tn(Q);var ce={feil:null,melding:null},$,D=null,L=null,se={filter:"alle",valgt:[],resultat:null},N={avkrysset:[],feil:null},ke={feil:null,melding:null},ae={feil:null,melding:null},Me={feil:null},T={feil:null,ny:null,invFeil:null,melding:null},Te={les(){try{return sessionStorage.getItem("invitasjon")}catch{return null}},skriv(e){try{sessionStorage.setItem("invitasjon",e)}catch{}},slett(){try{sessionStorage.removeItem("invitasjon")}catch{}}},xe={felt:{},sjekk:null,protokoll:null},Se={felt:{},res:null},ee={felt:{},res:null},Le={felt:{},res:null},te={feil:null,sorter:"nyeste"},jt=(e,t)=>Y.selskap!==e.id?{}:Y.fra&&Y.fane!==t?{}:Y,pe={},Y={},$t=(e,t)=>e.selskap===t.id?{felt:e.felt,res:e.res}:{},U={feil:null,ny:{},lenker:null},ue={feil:null,ukjent:null},fa={domene:"noraq.test.idura.broker",klientId:"urn:my:application:identifier:274509"},wt=()=>!!Q||["https://styrbord.app","http://localhost:5173"].includes(location.origin),Tr=()=>Xn({...fa,redirect:`${location.origin}/bankid/callback`}),ma=Q?"/portal/":"/app/",Br={les(){try{let e=sessionStorage.getItem("bankid");return sessionStorage.removeItem("bankid"),e?JSON.parse(e):null}catch{return null}},skriv(e){sessionStorage.setItem("bankid",JSON.stringify(e)),sessionStorage.setItem("bankid_retur",ma)}};async function Mr(){if(!$.okt()){D=null,L=null;return}D="live",L=await $.som(D).rpc("meg").catch(()=>null)}async function Dr(){let e=location.hash.split("?")[1]??"",t=Br.les();if(history.replaceState(null,"",location.pathname+"#/"),Q){try{let n=new URLSearchParams(e);if(n.get("error"))throw new Error(n.get("error_description")??n.get("error"));if(!t?.state||n.get("state")!==t.state)throw new Error("Innloggingen h\xF8rer ikke til denne nettleser\xF8kten");await $.loggInn({kode:n.get("code"),verifiserer:t.verifiserer,nonce:t.nonce,redirect:`${location.origin}/bankid/callback`}),await Mr(),history.replaceState(null,"",location.pathname+"#/selskaper")}catch(n){ue.feil=n?.message??String(n)}return}try{let n=await Tr().fullfor({sok:e,husk:t}),r=await $.testFinnBruker(n.navn,n.fodselsdato);r?(D=r,L=await $.som(D).rpc("meg"),history.replaceState(null,"",location.pathname+"#/selskaper")):ue.ukjent={navn:n.navn}}catch(n){ue.feil=n?.message??String(n)}}var Be=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`};async function ca(){if(Q){$=er(Q),location.hash.startsWith("#/bankid")?await Dr():await Mr(),window.addEventListener("hashchange",()=>{N.avkrysset=[],N.feil=null,N.levert=null,ae.feil=ae.melding=null,Me.feil=null,T.feil=null,T.invFeil=null,T.ny=null,U.feil=null,U.lenker=null,U.ny={},te.feil=null,ce.feil=ce.melding=null,S()}),x.addEventListener("click",Ar),x.addEventListener("submit",qr),Er(),await S();return}let e=new URL("./pglite/",document.baseURI),{PGlite:t}=await import(new URL("index.js",e).href),n=await(await fetch(new URL("pglite-data.wasm",e))).blob(),r=new URL(URL.createObjectURL(await(await fetch(new URL("btree-gist-tgz.wasm",e))).blob())),l={name:"btree_gist",setup:async()=>({bundlePath:r})},a=new t({fsBundle:n,extensions:{btree_gist:l}});await xt(a,[tr,nr,rr,sr,ar,lr,ir,or,dr,pr,kr,ur,gr,_r,fr,mr,cr,vr,hr,br,yr,jr,$r,wr,xr]),await qt(a,await Et(a,{noraqEnhet:Jn(Sr),noraqRoller:Wn(Lr)})),$=St(a),wt()&&location.hash.startsWith("#/bankid")&&await Dr(),window.addEventListener("hashchange",()=>{N.avkrysset=[],N.feil=null,N.levert=null,ae.feil=ae.melding=null,Me.feil=null,T.feil=null,T.invFeil=null,T.ny=null,U.feil=null,U.lenker=null,U.ny={},te.feil=null,S()}),x.addEventListener("click",Ar),x.addEventListener("submit",qr),Er(),await S()}async function Ar(e){if(e.target.closest("[data-bankid]")){try{let{url:g,husk:c}=await Tr().start();Br.skriv(c),location.assign(g)}catch(g){ue.feil=g?.message??String(g),await S()}return}let t=e.target.closest("[data-logginn]");if(t){ue.feil=ue.ukjent=null,D=t.dataset.logginn,L=await $.som(D).rpc("meg"),location.hash="#/selskaper",location.hash==="#/selskaper"&&await S();return}if(e.target.closest("[data-loggut]")){Q&&$.loggUt(),D=null,L=null,Object.assign(se,{filter:"alle",valgt:[],resultat:null}),location.hash="#/",await S();return}let n=e.target.closest("[data-sorter-moter]");if(n){te.sorter=n.dataset.sorterMoter==="eldste"?"eldste":"nyeste",await S(!1);return}let r=e.target.closest("[data-sett-opp], [data-sett-opp-alle]");if(r){let g=location.hash.split("/")[2];try{for(let c of(r.dataset.settOpp??r.dataset.settOppAlle).split(",")){let[v,m,b]=c.split("|");await $.som(D).rpc("planlegg_styremote",{selskap:g,dato:m,klokkeslett:b,sted:null,slag:v})}te.feil=null}catch(c){te.feil=String(c?.message??c)}await S(!1);return}let l=e.target.closest("[data-trekk-innspill], [data-avlys-mote], [data-bruk-mote]");if(l){let g=location.hash.split("/")[2];try{if(l.dataset.trekkInnspill)await $.som(D).rpc("trekk_innspill",{innspill:l.dataset.trekkInnspill});else if(l.dataset.avlysMote)await $.som(D).rpc("avlys_styremote",{mote:l.dataset.avlysMote});else{let v=(await $.som(D).rpc("selskap_styremoter",{selskap:g}))?.moter.find(m=>m.id===l.dataset.brukMote);if(v){let m=String(ee.selskap===g?ee.felt.saker??"":"").split(`
`).filter(b=>b.trim()&&!b.startsWith("Eventuelt \u2013 "));Object.assign(ee,{selskap:g,res:null,felt:{...ee.selskap===g?ee.felt:{},dato:v.dato,klokkeslett:v.klokkeslett.replace(":","."),sted:v.sted??"",saker:[...m,...hn(v)].join(`
`)}})}}te.feil=null}catch(c){te.feil=String(c?.message??c)}await S(!1),l.dataset.brukMote&&document.getElementById("moteskjema")?.scrollIntoView({block:"start"});return}let a=e.target.closest("[data-trekk-invitasjon]");if(a){try{await $.som(D).rpc("trekk_invitasjon",{invitasjon:a.dataset.trekkInvitasjon}),T.invFeil=null,T.ny=null}catch(g){T.invFeil=String(g?.message??g)}await S(!1);return}let i=e.target.closest("[data-erklaring]");if(i){N.avkrysset=i.checked?[...N.avkrysset,i.dataset.erklaring]:N.avkrysset.filter(g=>g!==i.dataset.erklaring),N.feil=null,await S(!1);return}let u=e.target.closest("[data-avslutt-modul]");if(u){let g=location.hash.split("/")[2];try{let c=await $.som(D).rpc("avslutt_abonnement",{selskap:g,modul:u.dataset.avsluttModul});ke.feil=null,ke.melding=`Sagt opp. Siste dag med tilgang er ${y(String(c))}.`}catch(c){ke.feil=c?.message??String(c)}await S(!1);return}let o=e.target.closest("[data-bekreft]");if(o&&!o.disabled){Q||await $.testHentRegisterPaNytt();try{await $.som(D).rpc("bekreft_forslag",{forslag:o.dataset.bekreft,erklaringer:N.avkrysset}),N.avkrysset=[],N.feil=null}catch(g){N.feil=g?.message??String(g)}await S(!1);return}let p=e.target.closest("[data-trekk]");if(p){try{await $.som(D).rpc("trekk_fullmakt",{fullmakt:p.dataset.trekk}),T.feil=null}catch(g){T.feil=g?.message??String(g)}await S(!1);return}let d=e.target.closest("[data-slett-utkast], [data-trekk-signering]");if(d){try{if(U.feil=null,d.dataset.slettUtkast){await $.som(D).rpc("slett_utkast",{dokument:d.dataset.slettUtkast}),location.hash=location.hash.replace(/\/signering\/.*$/,"/signering");return}await $.som(D).rpc("trekk_signering",{dokument:d.dataset.trekkSignering})}catch(g){U.feil=String(g?.message??g)}await S(!1);return}let k=e.target.closest("[data-forhand]");if(k){try{await $.som(D).rpc("sett_forhandsbekreftelse",{frist:k.dataset.forhand,pa:k.dataset.pa==="ja"}),Me.feil=null}catch(g){Me.feil=g?.message??String(g)}await S(!1);return}let _=e.target.closest("[data-filter]");if(_){se.filter=_.dataset.filter,await S(!1);return}let f=e.target.closest("[data-velg]");if(f){se.valgt=f.checked?[...se.valgt,f.dataset.velg]:se.valgt.filter(g=>g!==f.dataset.velg),await S(!1);return}e.target.closest("[data-godkjenn]")&&se.valgt.length&&(Q||await $.testHentRegisterPaNytt(),se.resultat=await $.som(D).rpc("byra_godkjenn",{forslag:se.valgt}),se.valgt=[],await S(!1))}async function Nr(e,t,n){let r=$.som(D),l=await r.rpc("selskap_oversikt",{selskap:n}),a=e==="styremote"?null:await r.rpc("selskap_aksjeeierbok",{selskap:n});e==="generalforsamling"?Object.assign(Se,{selskap:n,felt:t,res:Mt(_n(t,l,a,Be()))}):e==="styremote"?Object.assign(ee,{selskap:n,felt:t,res:Pt(_t(t,l,a,Be()))}):Object.assign(Le,{selskap:n,felt:t,res:Kt(_t(t,l,a,Be()))})}var We=e=>{let t="";for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)},va=async e=>new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),Ir={jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp",gif:"image/gif"};async function Or(e){if(e.size>8388608)throw new Error("Filen er for stor. Grensen er 8 MB.");let t=(e.name.split(".").pop()??"").toLowerCase(),n=new Uint8Array(await e.arrayBuffer());if(t==="pdf")return{type:"application/pdf",base64:We(n)};if(t==="docx")return{type:"text/plain",tekst:await Yn(n,va)};if(t==="txt"||t==="md")return{type:"text/plain",tekst:new TextDecoder().decode(n)};if(Ir[t])return{type:Ir[t],base64:We(n)};throw new Error(t==="doc"?"Eldre Word-filer (.doc) st\xF8ttes ikke. Lagre som .docx eller PDF.":"Filtypen st\xF8ttes ikke. Bruk PDF, Word, ren tekst eller bilde.")}async function Rr(e,t,n){let r=ht(e);if(!r){Object.assign(Y,{status:null,feil:"Portalen fant ikke ut hvilken type m\xF8te dokumentet gjelder. Velg m\xF8tetype og fyll inn selv."}),await S(!1);return}let l=Object.fromEntries(Object.entries(r.felt).filter(([,i])=>i!==""&&i!=null));await Nr({styre:"styremote",eogf:"eogf","":"generalforsamling"}[r.fane],l,t),Object.keys(Y).forEach(i=>delete Y[i]),Object.assign(Y,{selskap:t,fane:r.fane,usikkert:e.usikkert,...n});let a=`#/selskap/${t}/moter${r.fane?"/"+r.fane:""}`;location.hash===a?await S(!1):location.hash=a}async function Fr(e){let t=location.hash.split("/")[2];Object.keys(Y).forEach(n=>delete Y[n]),Object.assign(Y,{selskap:t,status:"leser"}),await S(!1);try{let n=await Or(e),r=await $.tolkDokument(t,n);await Rr(r,t,{fra:e.name})}catch(n){Object.assign(Y,{status:null,feil:n?.message??"Dokumentet kunne ikke tolkes",kode:n?.kode??null}),await S(!1)}}async function ha(){let e=location.hash.split("/")[2],n=((await $.som(D).rpc("selskap_oversikt",{selskap:e})).roller??[]).filter(l=>l.type==="styreleder"||l.type==="styremedlem").map(l=>l.navn),r=zn({stop_reason:"end_turn",content:[{type:"text",text:JSON.stringify({motetype:"styremote",dato:"2027-01-14",klokkeslett:"10.00",sted:"Selskapets kontor",moteleder:n[0]??"",medundertegner:"",motenummer:"1",regnskapsar:"",arsresultat:"",utbytte:"",enstemmig:"ja",til_stede:n,saker:[{tittel:"Budsjett 2027",vedtak:"Budsjettet ble vedtatt slik det ble lagt fram."},{tittel:"Ny leieavtale",vedtak:""}],usikkert:["Det st\xE5r ikke hva styret vedtok om ny leieavtale."]})}]});await Rr(r,e,{fra:"eksempel",eksempel:!0})}async function ba(e){let t=e.closest("form"),n=t.querySelector("[data-tolk-status]"),r=t.elements.fil?.files?.[0],l=a=>{n.textContent=a};if(!r){l("Velg filen f\xF8rst.");return}e.disabled=!0,l("Leser dokumentet \u2026 Det tar vanligvis under et halvt minutt.");try{let a=En(ht(await $.tolkDokument(location.hash.split("/")[2],await Or(r))));if(!a){l("Tolkeren fant ikke ut hva slags dokument dette er. Fyll ut feltene selv.");return}let i=(u,o)=>{let p=t.elements[u];p&&!p.value&&o&&(p.tagName!=="SELECT"||[...p.options].some(d=>d.value===o))&&(p.value=o)};i("organ",a.organ),i("motedato",a.motedato),i("tittel",a.tittel),l("Forslag fra AI-tolkeren. Kontroller organ, dato og tittel f\xF8r du laster opp. Tolkeren kan ta feil.")}catch(a){l(a?.kode==="testversjon"?"AI-tolkeren kj\xF8rer ikke i testversjonen. Fyll ut feltene selv.":(a?.message??"Dokumentet kunne ikke tolkes")+" Fyll ut feltene selv.")}finally{e.disabled=!1}}function Er(){x.addEventListener("click",e=>{let t=e.target.closest("[data-tolk-opplasting]");t&&ba(t)}),x.addEventListener("change",e=>{let t=e.target.closest("input[data-tolk]");t?.files?.[0]&&Fr(t.files[0])}),x.addEventListener("dragover",e=>{let t=e.target.closest("[data-slipp]");t&&(e.preventDefault(),t.classList.add("over"))}),x.addEventListener("dragleave",e=>e.target.closest("[data-slipp]")?.classList.remove("over")),x.addEventListener("drop",e=>{let t=e.target.closest("[data-slipp]");if(!t)return;e.preventDefault(),t.classList.remove("over");let n=e.dataTransfer?.files?.[0];n&&Fr(n)}),x.addEventListener("click",e=>{e.target.closest("[data-tolk-eksempel]")&&ha()}),x.addEventListener("click",async e=>{let t=e.target.closest("[data-apne-fil]"),n=e.target.closest("[data-fjern-opplastet]");if(!(!t&&!n))try{if(t){let r=await $.som(D).rpc("dokument_fil_hent",{dokument:t.dataset.apneFil});if(!r)throw new Error("Filen finnes ikke, eller du har ikke innsyn i den.");let l=Uint8Array.from(atob(r.base64),u=>u.charCodeAt(0)),a=URL.createObjectURL(new Blob([l],{type:r.mime})),i=Object.assign(document.createElement("a"),{href:a,download:r.filnavn});document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(a),6e4)}else window.confirm("Fjerne dokumentet fra arkivet? Det kan ikke angres.")&&(await $.som(D).rpc("slett_opplastet_dokument",{dokument:n.dataset.fjernOpplastet}),location.hash=location.hash.replace(/\/arkiv\/.*$/,"/arkiv"))}catch(r){window.alert(r?.message??"Det gikk ikke")}})}async function qr(e){let t=e.target.closest("[data-skjema]");if(!t)return;e.preventDefault();let n=Object.fromEntries(new FormData(t)),r=location.hash.split("/")[2],l=$.som(D);if(N.feil=ae.feil=ae.melding=null,T.feil=null,T.invFeil=null,T.ny=null,t.dataset.skjema==="planlegg-mote"||t.dataset.skjema==="innspill"){try{t.dataset.skjema==="innspill"?await l.rpc("legg_inn_innspill",{mote:n.mote,tekst:n.tekst}):await l.rpc("planlegg_styremote",{selskap:r,dato:n.dato||null,klokkeslett:n.klokkeslett,sted:n.sted,slag:n.slag||"styremote"}),te.feil=null}catch(a){te.feil=String(a?.message??a)}await S(!1);return}if(t.dataset.skjema==="inviter"){try{T.ny=await l.rpc("inviter",{selskap:r,...dn(n)})}catch(a){T.invFeil=String(a?.message??a)}await S(!1);return}if(t.dataset.skjema==="legg-til-selskap"){ce.feil=ce.melding=null;try{let a=await $.leggTilSelskap(n.orgnr);L=await $.som(D).rpc("meg").catch(()=>L),ce.melding=a.har_rolle?`${a.navn} er lagt til.`:`${a.navn} er hentet, men du st\xE5r ikke med en rolle i selskapet i Br\xF8nn\xF8ysundregistrene. Du har derfor ikke tilgang.`}catch(a){ce.feil=a?.message??String(a)}await S(!1);return}if(t.dataset.skjema==="nytt-dokument"){U.ny={selskap:r,felt:n,apen:!0,feil:null};try{let a=await l.rpc("lag_dokument",{selskap:r,type:["avtale","arbeidsavtale"].includes(n.slag)?n.slag:"dokument",tittel:n.tittel,innhold:n.innhold,organ:"avtale",motedato:null});U.ny={},location.hash=`#/selskap/${r}/signering/${a}`;return}catch(a){U.ny.feil=String(a?.message??a)}await S(!1);return}if(["lagre-dokument","send-signering","signer"].includes(t.dataset.skjema)){try{if(U.feil=null,t.dataset.skjema==="lagre-dokument"){let a=t.dataset.kilde,i={"gf-protokoll":()=>({u:Se.selskap===r?Se.res?.protokoll:null,tittel:`Protokoll fra ordin\xE6r generalforsamling ${Se.felt.ar??""}`.trim(),organ:"generalforsamling",motedato:Se.felt.dato}),"eogf-protokoll":()=>({u:Le.selskap===r?Le.res?.protokoll:null,tittel:Le.res?.tittel,organ:"ekstraordinaer_generalforsamling",motedato:Le.felt.dato}),"styre-protokoll":()=>({u:ee.selskap===r?ee.res?.protokoll:null,tittel:ee.res?.tittel,organ:"styre",motedato:ee.felt.dato})}[a]?.()??{u:xe.protokoll,tittel:"Protokoll om kapitalforh\xF8yelse",organ:"generalforsamling",motedato:xe.felt.dato},u=await l.rpc("lag_dokument",{selskap:r,type:"protokoll",tittel:i.tittel,innhold:i.u?.tekst??"",organ:i.organ,motedato:i.motedato||null});location.hash=`#/selskap/${r}/signering/${u}`;return}if(t.dataset.skjema==="send-signering"){let a=[...t.querySelectorAll('input[name="person"]:checked')].map(d=>d.value),i=[...t.querySelectorAll('input[name="andre_navn"]')].map(d=>d.value.trim()),u=[...t.querySelectorAll('input[name="andre_kontakt"]')].map(d=>d.value.trim()),o=i.map((d,k)=>({navn:d,epost:u[k]?.includes("@")?u[k]:null,mobil:u[k]&&!u[k].includes("@")?u[k]:null})).filter(d=>d.navn||d.epost||d.mobil),p=await l.rpc("send_til_signering_med_andre",{dokument:t.dataset.dokument,personer:`{${a.join(",")}}`,andre:JSON.stringify(o)});U.lenker=p?.length?{dokument:t.dataset.dokument,liste:p}:null}t.dataset.skjema==="signer"&&await l.rpc("signer_dokument",{dokument:t.dataset.dokument,sha256:t.dataset.sha})}catch(a){U.feil=String(a?.message??a)}await S(!1);return}if(t.dataset.skjema==="bestill-modul"){try{let a=await l.rpc("bestill_abonnement",{selskap:r,modul:n.modul,periode:n.periode||"maned"});ke.feil=null,ke.melding=a==="aktiv"?"Modulen er aktiv.":"Bestillingen er registrert. Den blir aktiv n\xE5r betaling er \xE5pnet."}catch(a){ke.feil=a?.message??String(a)}await S(!1);return}if(t.dataset.skjema==="levert-eksternt"){let a=t.querySelector("input[name=fil]")?.files?.[0];N.levert={dato:n.dato,referanse:n.referanse};try{if(!n.dato)throw new Error("Oppgi datoen oppgaven ble levert.");if(!a&&!(n.referanse??"").trim())throw new Error("Oppgi referansen fra kvitteringen, eller last opp kvitteringen.");let i=null;if(a){if(a.size>5*1024*1024)throw new Error("Filen er for stor. Grensen er 5 MB.");let u=(a.name.split(".").pop()??"").toLowerCase(),o={pdf:"application/pdf",jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png"}[u];if(!o)throw new Error("Bare PDF, JPEG og PNG kan lastes opp.");i=await l.rpc("last_opp_dokument",{selskap:r,organ:"selskap",tittel:t.dataset.tittel,motedato:n.dato,filnavn:a.name,mime:o,base64:We(new Uint8Array(await a.arrayBuffer()))})}await l.rpc("bekreft_levert_eksternt",{forslag:t.dataset.forslag,dato:n.dato,referanse:n.referanse||null,dokument:i}),N.feil=null,N.levert=null}catch(i){N.feil=i?.message??String(i)}await S(!1);return}if(t.dataset.skjema==="last-opp"){let a=t.querySelector("input[name=fil]")?.files?.[0],i={organ:n.organ,motedato:n.motedato,tittel:n.tittel};Object.keys(pe).forEach(u=>delete pe[u]),Object.assign(pe,{selskap:r,felt:i,apen:!0});try{if(!a)throw new Error("Velg en fil.");if(a.size>5*1024*1024)throw new Error("Filen er for stor. Grensen er 5 MB.");let u=(a.name.split(".").pop()??"").toLowerCase(),o={pdf:"application/pdf",jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png"}[u];if(!o)throw new Error("Bare PDF, JPEG og PNG kan lastes opp.");let p=We(new Uint8Array(await a.arrayBuffer())),d=await l.rpc("last_opp_dokument",{selskap:r,organ:n.organ||null,tittel:n.tittel,motedato:n.motedato||null,filnavn:a.name,mime:o,base64:p});Object.keys(pe).forEach(k=>delete pe[k]),location.hash=`#/selskap/${r}/arkiv/dok/${d}`;return}catch(u){pe.feil=u?.message??"Filen kunne ikke lastes opp"}await S(!1);return}if(["styremote","eogf","generalforsamling"].includes(t.dataset.skjema)){Object.keys(Y).forEach(a=>delete Y[a]),await Nr(t.dataset.skjema,n,r),await S(!1);return}if(t.dataset.skjema==="kravsjekk"){let a=await l.rpc("selskap_oversikt",{selskap:r}),i=un(n,a);xe.felt=n,xe.sjekk=Hn(i),xe.protokoll=Vn(i),await S(!1);return}try{t.dataset.skjema==="fullmakt"&&await l.rpc("gi_fullmakt",{selskap:r,orgnr:n.orgnr,omfang:`{${n.omfang}}`,bare_forberede:n.niva!=="bekrefte",gyldig_til:n.gyldig_til||null}),t.dataset.skjema==="adresse"&&await l.rpc("sett_aksjonaer_adresse",n),t.dataset.skjema==="fodselsnummer"?await l.rpc("sett_aksjonaer_fodselsnummer",n):t.dataset.skjema==="utbytte"?(await l.rpc("for_utbytte",{selskap:r,dato:n.dato,belop:n.belop}),ae.melding="Utbyttet er f\xF8rt."):t.dataset.skjema==="overdragelse"&&(await l.rpc("for_overdragelse",{selskap:r,...ln(n)}),ae.melding="Overdragelsen er f\xF8rt.")}catch(a){let i=String(a?.message??a);t.dataset.skjema==="adresse"||t.dataset.skjema==="fodselsnummer"?N.feil=i:t.dataset.skjema==="fullmakt"?T.feil=i:ae.feil=i}await S(!1)}async function S(e=!0){try{let t=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean);if(t[0]==="invitasjon"&&t[1]){if(!/^[0-9a-f]{64}$/.test(t[1])){x.innerHTML=Ye(L,"Lenken er ikke fullstendig. Kopier hele lenken fra invitasjonen.");return}if(!D){Te.skriv(t[1]),x.innerHTML=pt(await $.testpersoner(),{bankid:wt(),...ue,invitasjon:!0}),document.title="Invitasjon \u2013 Styrbord";return}Te.slett();try{let r=await $.som(D).rpc("godta_invitasjon",{kode:t[1]});return L=await $.som(D).rpc("meg"),T.melding=`Du er n\xE5 koblet til ${r.selskap}.`,history.replaceState(null,"",location.pathname+(r.dokument_id?`#/signer/${r.dokument_id}`:`#/selskap/${r.selskap_id}`)),S()}catch(r){x.innerHTML=Ye(L,String(r?.message??r)),document.title="Invitasjon \u2013 Styrbord";return}}if(D&&Te.les()){let r=Te.les();Te.slett(),location.hash=`#/invitasjon/${r}`;return}if(Q&&D&&!L){let r=$.okt();x.innerHTML=On({navn:r?.navn,testId:r?.test_id}),document.title="Logget inn \u2013 Styrbord";return}if(Q&&D&&!t.length){location.hash="#/selskaper";return}if(!D||!t.length){x.innerHTML=pt(await $.testpersoner(),{bankid:wt(),...ue}),document.title="Logg inn \u2013 Styrbord";return}let n=$.som(D);if(t[0]==="selskap"&&t[1]){let r=await n.rpc("selskap_oversikt",{selskap:t[1]});if(!r){x.innerHTML=Je(L);return}if(document.title=`${r.navn} \u2013 Styrbord`,r.bare_aksjonaer&&t[2]!=="arkiv"&&t[2]!=="personer"){location.hash=`#/selskap/${r.id}/arkiv`;return}if(t[2]==="arkiv"){let l=await n.rpc("selskap_arkiv",{selskap:r.id});if(!l){x.innerHTML=Je(L);return}let a=t[3]==="dok"&&t[4]?await n.rpc("arkiv_dokument",{dokument:t[4]}):null;if(t[3]==="dok"&&!(a&&a.selskap_id===r.id)){x.innerHTML=Je(L);return}x.innerHTML=a?Tn({meg:L,o:r,a:l,d:a}):qn({meg:L,o:r,a:l,fane:t[3]??"alle",opp:pe.selskap===r.id?pe:{}}),e===!0&&window.scrollTo(0,0);return}if(t[2]==="aksjeeierbok")x.innerHTML=sn({meg:L,o:r,bok:await n.rpc("selskap_aksjeeierbok",{selskap:r.id}),...ae});else if(t[2]==="personer"){let l=await n.rpc("selskap_tilganger",{selskap:r.id}),a=r.kan_invitere?await n.rpc("selskap_invitasjoner",{selskap:r.id}):null;x.innerHTML=kn({meg:L,o:r,t:l,inv:a,byraer:l.kan_gi_fullmakt?await n.rpc("registrerte_byra"):[],...T,lenke:T.ny?`${location.origin}${location.pathname}#/invitasjon/${T.ny.kode}`:""}),T.melding=null}else if(t[2]==="signering"){let l=await n.rpc("selskap_dokumenter",{selskap:r.id}),a=t[3]?await n.rpc("dokument_detalj",{dokument:t[3]}):null;x.innerHTML=a&&a.selskap_id===r.id?An({meg:L,o:r,d:a,liste:l,feil:U.feil,lenker:U.lenker?.dokument===a.id?U.lenker.liste:null,base:`${location.origin}${location.pathname}`}):xn({meg:L,o:r,liste:l,ny:U.ny.selskap===r.id?U.ny:{},base:`${location.origin}${location.pathname}`})}else if(t[2]==="moter")x.innerHTML=t[3]==="styre"?yn({meg:L,o:r,...$t(ee,r),tolker:jt(r,"styre"),plan:r.i_styret?await n.rpc("selskap_styremoter",{selskap:r.id}):null,planFeil:te.feil,arkiv:r.i_styret?await n.rpc("selskap_arkiv",{selskap:r.id}):null,sorter:te.sorter,idag:Be()}):t[3]==="eogf"?jn({meg:L,o:r,...$t(Le,r),tolker:jt(r,"eogf")}):fn({meg:L,o:r,...$t(Se,r),idag:Be(),tolker:jt(r,"")});else if(t[2]==="abonnement")x.innerHTML=Un({meg:L,o:r,a:await n.rpc("selskap_abonnement",{selskap:r.id}),...ke}),ke.melding=null;else if(t[2]==="dokumenter")x.innerHTML=gn({meg:L,o:r,...xe});else if(t[2]==="frister"){let l=await n.rpc("selskap_frister",{selskap:r.id}),a=l.find(i=>i.type==="aksjonaerregisteroppgave"&&!i.levert_tid);x.innerHTML=on({meg:L,o:r,frister:l,plan:a?At(a):null,...Me})}else t[2]==="innsending"?x.innerHTML=an({meg:L,o:r,f:await n.rpc("forslag_detalj",{selskap:r.id}),...N}):x.innerHTML=t[2]?Nn({meg:L,o:r,aktiv:Rn[t[2]]??"Oversikt"}):rn({meg:L,o:r})}else if(t[0]==="signer"&&t[1]){let r=await n.rpc("mitt_dokument",{dokument:t[1]});document.title=`${r?.tittel??"Signering"} \u2013 Styrbord`,x.innerHTML=r?Dn({meg:L,d:r,feil:U.feil}):Ye(L,"Du er ikke bedt om \xE5 signere dette dokumentet, eller det er trukket tilbake."),e===!0&&window.scrollTo(0,0);return}else if(t[0]==="kart"){let[r,l]=[await n.rpc("mine_selskaper"),await n.rpc("mitt_kart")],a=t[1]&&r.some(i=>i.id===t[1])?await n.rpc("selskap_oversikt",{selskap:t[1]}):null;document.title="Konsernkart \u2013 Styrbord",x.innerHTML=Bn({meg:L,selskaper:r,kart:l,valgt:a}),e===!0&&!t[1]&&window.scrollTo(0,0),t[1]&&document.getElementById("selskapskort")?.scrollIntoView({block:"nearest"});return}else if(t[0]==="byra")document.title="Klientliste \u2013 Styrbord",x.innerHTML=Mn({meg:L,klienter:await n.rpc("byra_klienter"),...se});else{let[r,l]=[await n.rpc("mine_selskaper"),await n.rpc("mine_forslag")];document.title="Mine selskaper \u2013 Styrbord",x.innerHTML=nn({meg:L,selskaper:r,forslag:l,leggTil:Q?ce:null,signeringer:await n.rpc("mine_signeringer")})}e===!0&&window.scrollTo(0,0)}catch(t){x.innerHTML=`<main class="innhold smal"><h1>Noe gikk galt</h1><p>${s(t?.message??t)}</p></main>`}}ca().catch(e=>{x.innerHTML=`<main class="innhold smal"><h1>Testversjonen kunne ikke starte</h1><p>${s(e?.message??e)}</p></main>`});
