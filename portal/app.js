var M={url:"https://qvcqmqcoriwbzpqhpndw.supabase.co",nokkel:"sb_publishable_JSniJn58sivtijItibpAmg_vB3UWAR2"};var be={meg:{sql:"select meg() as v",verdi:!0},mine_selskaper:{sql:"select * from mine_selskaper()"},mine_forslag:{sql:"select * from mine_forslag()"},selskap_oversikt:{sql:"select selskap_oversikt($1::uuid) as v",verdi:!0,args:["selskap"]},selskap_aksjeeierbok:{sql:"select selskap_aksjeeierbok($1::uuid) as v",verdi:!0,args:["selskap"]},forslag_detalj:{sql:"select forslag_detalj($1::uuid) as v",verdi:!0,args:["selskap"]},bekreft_forslag:{sql:"select bekreft_forslag($1::uuid, $2::text[]) as v",verdi:!0,args:["forslag","erklaringer"]},sett_aksjonaer_adresse:{sql:"select sett_aksjonaer_adresse($1::uuid, $2, $3, $4) as v",verdi:!0,args:["aksjonaer","adresse","postnr","poststed"]},for_overdragelse:{sql:"select for_overdragelse($1::uuid, $2::bigint, $3::bigint, $4::jsonb, $5::date, $6::jsonb) as v",verdi:!0,args:["selskap","fra_nr","til_nr","til","dato","data"]},for_utbytte:{sql:"select for_utbytte($1::uuid, $2::date, $3::numeric) as v",verdi:!0,args:["selskap","dato","belop"]},selskap_frister:{sql:"select selskap_frister($1::uuid) as v",verdi:!0,args:["selskap"]},sett_forhandsbekreftelse:{sql:"select sett_forhandsbekreftelse($1::uuid, $2::boolean) as v",verdi:!0,args:["frist","pa"]},selskap_tilganger:{sql:"select selskap_tilganger($1::uuid) as v",verdi:!0,args:["selskap"]},registrerte_byra:{sql:"select * from registrerte_byra()"},gi_fullmakt:{sql:"select gi_fullmakt($1::uuid, $2, $3::forslag_type[], $4::boolean, $5::date) as v",verdi:!0,args:["selskap","orgnr","omfang","bare_forberede","gyldig_til"]},trekk_fullmakt:{sql:"select trekk_fullmakt($1::uuid) as v",verdi:!0,args:["fullmakt"]},selskap_dokumenter:{sql:"select selskap_dokumenter($1::uuid) as v",verdi:!0,args:["selskap"]},dokument_detalj:{sql:"select dokument_detalj($1::uuid) as v",verdi:!0,args:["dokument"]},lag_dokument:{sql:"select lag_dokument($1::uuid, $2, $3, $4) as v",verdi:!0,args:["selskap","type","tittel","innhold"]},send_til_signering:{sql:"select send_til_signering($1::uuid, $2::uuid[]) as v",verdi:!0,args:["dokument","personer"]},signer_dokument:{sql:"select signer_dokument($1::uuid, $2) as v",verdi:!0,args:["dokument","sha256"]},trekk_signering:{sql:"select trekk_signering($1::uuid) as v",verdi:!0,args:["dokument"]},slett_utkast:{sql:"select slett_utkast($1::uuid) as v",verdi:!0,args:["dokument"]},byra_klienter:{sql:"select * from byra_klienter()"},byra_godkjenn:{sql:"select * from byra_godkjenn($1::uuid[])",args:["forslag"]}},nn=`
  create schema auth;
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  create role authenticated nologin; create role anon nologin;
  alter default privileges in schema public grant execute on functions to authenticated, anon;
  alter default privileges in schema public grant all on tables to authenticated, anon;`,rn=`
  grant usage on schema public, auth to authenticated, anon;
  grant execute on function auth.uid() to authenticated, anon;`;async function qe(e,t){await e.exec(nn);for(let n of t)await e.exec(n);await e.exec(rn)}function Ne(e){let t=Promise.resolve(),n=l=>{let a=t.then(l,l);return t=a.catch(()=>{}),a},s=l=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(l);return{testpersoner:()=>n(async()=>(await e.query("select p.auth_user_id as uid, p.navn, t.beskrivelse from testperson t join person p on p.id = t.person_id order by t.rekkefolge")).rows),testHentRegisterPaNytt:()=>n(()=>e.exec("update selskap set brreg_hentet = now()")),testFinnBruker:(l,a)=>n(async()=>{if(!l||!/^\d{4}-\d{2}-\d{2}$/.test(a??""))return null;let{rows:i}=await e.query("select auth_user_id as uid from person where lower(navn) = lower($1) and fodselsdato = $2::date and auth_user_id is not null",[l,a]);return i.length===1?i[0].uid:null}),som(l){if(!s(l))throw new Error("Ugyldig bruker");return{rpc:(a,i={})=>n(async()=>{let g=be[a];if(!g)throw new Error(`Ukjent kall: ${a}`);let k=(g.args??[]).map(p=>i[p]);await e.exec(`set role authenticated; select set_config('request.jwt.claim.sub', '${l}', false);`);try{let{rows:p}=await e.query(g.sql,k);return g.verdi?p[0]?.v??null:p}finally{await e.exec("reset role; select set_config('request.jwt.claim.sub', '', false);")}})}}}}var ee=(e,t,n)=>new Date(Date.UTC(e,t-1,n)),ie=e=>e.toISOString().slice(0,10),W=(e,t)=>new Date(e.getTime()+t*864e5);function sn(e){let t=e%19,n=Math.floor(e/100),s=e%100,l=Math.floor(n/4),a=n%4,i=Math.floor((n+8)/25),g=Math.floor((n-i+1)/3),k=(19*t+n-l-g+15)%30,p=Math.floor(s/4),u=s%4,m=(32+2*a+2*p-k-u)%7,o=Math.floor((t+11*k+22*m)/451),d=Math.floor((k+m-7*o+114)/31),_=(k+m-7*o+114)%31+1;return ee(e,d,_)}function an(e){let t=sn(e);return new Set([ee(e,1,1),W(t,-3),W(t,-2),t,W(t,1),ee(e,5,1),ee(e,5,17),W(t,39),W(t,49),W(t,50),ee(e,12,25),ee(e,12,26)].map(ie))}function Re(e){let t=e.getUTCDay();return t!==0&&t!==6&&!an(e.getUTCFullYear()).has(ie(e))}var Be=(e,t)=>{let n=e;for(;!Re(n);)n=W(n,t);return n},ln=[{type:"aksjonaerregisteroppgave",m:1,d:31,tittel:"Aksjon\xE6rregisteroppgaven",mottaker:"Skatteetaten",verifiser:"Om fristen flyttes til neste virkedag n\xE5r 31. januar er helg, m\xE5 bekreftes hos Skatteetaten for \xE5ret."},{type:"generalforsamling",m:6,d:30,tittel:"Ordin\xE6r generalforsamling",mottaker:"Aksjeloven",verifiser:"Aksjelovens frist er seks m\xE5neder etter regnskaps\xE5rets slutt. Gjelder kalender\xE5r som regnskaps\xE5r; avvikende regnskaps\xE5r er ikke st\xF8ttet."},{type:"arsregnskap",m:7,d:31,tittel:"\xC5rsregnskap",mottaker:"Regnskapsregisteret",verifiser:"Forsinkelsesgebyr l\xF8per etter 31. juli. Om fristen flyttes ved helg, m\xE5 bekreftes hos Regnskapsregisteret."}];function on(e,{stiftelsesaar:t=null}={}){return ln.filter(()=>t===null||t<e).map(n=>{let s=ee(e,n.m,n.d),l=!Re(s);return{type:n.type,tittel:n.tittel,mottaker:n.mottaker,periode:String(e-1),dato:ie(s),mal_dato:ie(Be(s,-1)),utsatt_til:l?ie(Be(s,1)):null,verifiser:l||n.type==="generalforsamling"?n.verifiser:null}})}var pe={forslag:30,paminnelse:16,stedfortreder:9,styret:5,siste:3},dn={aksjonaerregisteroppgave:30,generalforsamling:60,arsregnskap:30};function Oe(e){let t=new Date(e.mal_dato),n=s=>ie(W(t,-s));return[{trinn:"forslag",dato:n(dn[e.type]??pe.forslag),tekst:"Portalen legger frem forslaget. Ansvarlig f\xE5r det til bekreftelse."},{trinn:"paminnelse",dato:n(pe.paminnelse),tekst:"P\xE5minnelse p\xE5 e-post og SMS hvis forslaget ikke er bekreftet."},{trinn:"stedfortreder",dato:n(pe.stedfortreder),tekst:"Stedfortreder f\xE5r forslaget og kan bekrefte."},{trinn:"styret",dato:n(pe.styret),tekst:"Hele styret varsles hver dag til forslaget er bekreftet."},{trinn:"siste",dato:n(pe.siste),tekst:e.forhandsbekreftelse?"Oppgaven sendes automatisk hvis ingen har bekreftet og aksjeeierboken er uendret. Styret f\xE5r kvittering.":"Varsel p\xE5 SMS til alle som kan bekrefte, hver dag til oppgaven er levert."}]}async function Me(e,t,n){let{rows:s}=await e.query("select stiftelsesdato::text as s from selskap where id = $1",[t]),l=on(n,{stiftelsesaar:s[0]?.s?Number(s[0].s.slice(0,4)):null});return await e.query("select fristvakt_sett($1, $2::jsonb)",[t,JSON.stringify(l)]),l}var ge=e=>`00000000-0000-4000-8000-00000000000${e}`,ue={fredrik:ge(1),ingrid:ge(2),jonas:ge(3),kari:ge(4),ola:ge(5)},oe={navn:"Ingrid Havnes",fodselsdato:"1979-03-14"},we={navn:"Jonas Vik",fodselsdato:"1985-08-02"},ye={navn:"Marte Solli",fodselsdato:"1990-11-23"},Ue={navn:"Fredrik Nord\xF8y",fodselsdato:"1994-06-10"},xe={navn:"Havnes Holding AS",orgnr:"912345674"},de=(e,t,n,s,l,a={})=>({orgnr:e,navn:t,aksjekapital:n,antall_aksjer:s,vedtektsdato:l,stiftelsesdato:l,siste_arsregnskap:2025,konkurs:!1,under_avvikling:!1,...a});async function Ke(e,{noraqEnhet:t,noraqRoller:n}){let s=L=>JSON.stringify(L),l=async(L,G)=>(await e.query(L,G)).rows[0],a=async(L,G)=>(await l("select brreg_oppdater($1::jsonb, $2::jsonb) as id",[s(L),s(G)])).id;await e.exec("create table testperson (person_id uuid primary key references person, beskrivelse text not null, rekkefolge int not null);");let i=await a(t,n),g=await a(de("912345671","Fjordlys Eiendom AS",3e4,30,"2019-05-03"),[{type:"styreleder",...oe},{type:"styremedlem",...we},{type:"daglig_leder",...ye},{type:"regnskapsforer",enhet_orgnr:"912345690",enhet_navn:"Kystregnskap AS"}]),k=await a(de("912345672","Nordvik Sj\xF8mat AS",1e5,100,"2016-09-12"),[{type:"styreleder",...oe},{type:"styremedlem",...ye},{type:"revisor",enhet_orgnr:"912345691",enhet_navn:"Helgeland Revisjon AS"}]),p=await a(de("912345674","Havnes Holding AS",3e4,100,"2018-02-01"),[{type:"styreleder",...oe},{type:"daglig_leder",...oe}]),u=async(L,G)=>(await l("select knytt_innlogget($1, $2, $3) as id",[L,G.navn,G.fodselsdato])).id,m={fredrik:await u(ue.fredrik,Ue),ingrid:await u(ue.ingrid,oe),jonas:await u(ue.jonas,we),kari:await u(ue.kari,{navn:"Kari Moen",fodselsdato:"1988-04-19"}),ola:await u(ue.ola,{navn:"Ola Berg",fodselsdato:"1992-01-30"})},o={fredrik:"Styreleder i Noraq AS (registerdata)",ingrid:"Styreleder i tre selskaper",jonas:"Styremedlem i Fjordlys Eiendom AS",kari:"Regnskapsf\xF8rer i Kystregnskap AS, fem klienter",ola:"Ingen roller"},d=0;for(let L of Object.keys(m))await e.query("insert into testperson values ($1, $2, $3)",[m[L],o[L],d++]);let _={navn:"Anders Lie",fodselsdato:"1970-05-05"},v={navn:"Siri Dahl",fodselsdato:"1982-09-09"},h=await a(de("912345675","Kaikanten Drift AS",3e4,100,"2020-03-02"),[{type:"styreleder",..._}]),q=await a(de("912345681","Bryggekanten Kaf\xE9 AS",3e4,300,"2021-06-15"),[{type:"styreleder",...v}]),b=await a(de("912345683","Lie Entrepren\xF8r AS",2e5,200,"2012-01-10"),[{type:"styreleder",..._}]),Q=async L=>(await l("select id from person where navn = $1 and fodselsdato = $2",[L.navn,L.fodselsdato])).id,le=(await l("insert into byra (orgnr, navn) values ('912345690', 'Kystregnskap AS') returning id")).id;await e.query("insert into byra_medarbeider values ($1, $2)",[le,m.kari]);let j=(L,G,$e)=>e.query("insert into fullmakt (selskap_id, byra_id, omfang, signert_av, bare_forberede) values ($1, $2, '{aksjonaerregisteroppgave}', $3, $4)",[L,le,G,$e]);await j(g,m.ingrid,!1),await j(k,m.ingrid,!0),await j(h,await Q(_),!1),await j(b,await Q(_),!0),await j(q,await Q(v),!0);let D=(L,G,$e)=>e.query("select aksje_stiftelse($1, $2, $3::jsonb, $4::jsonb)",[L,G,s($e),s({overkurs_per_aksje:0})]);await D(i,t.stiftelsesdato,[{...Ue,antall:t.antall_aksjer}]),await D(g,"2019-05-03",[{...xe,antall:15},{...we,antall:9},{...ye,antall:6}]),await D(p,"2018-02-01",[{...oe,antall:100}]),await D(k,"2016-09-12",[{...xe,antall:70},{...ye,antall:30}]),await e.query("select aksje_kapitalforhoyelse($1, $2, $3::jsonb, $4::jsonb)",[k,"2026-12-10",s([{...xe,antall:20}]),s({tegningskurs:2500})]),await D(h,"2020-03-02",[{..._,antall:100}]),await D(q,"2021-06-15",[{...v,antall:200},{..._,antall:100}]),await D(b,"2012-01-10",[{..._,antall:200}]),await e.query(`select aksje_utbytte($1, '2026-06-20', '{"belop_per_aksje": 50}')`,[q]);let X=[g,h,q,b];await e.query("update person set fnr_kryptert = '\\x00' where id in (select person_id from aksjonaer where selskap_id = any($1))",[X]),await e.query("update aksjonaer set adresse = 'Havnegata 1', postnr = '8800', poststed = 'Sandnessj\xF8en' where selskap_id = any($1)",[X]);for(let L of[i,g,p,k,h,q,b])await e.query("select lag_aksjonaeroppgave($1, 2026)",[L]);for(let L of[i,g,p,k,h,q,b])await Me(e,L,2027);return await e.query("update forslag set status = 'levert' where selskap_id = $1",[b]),{noraq:i,fjordlys:g,nordvik:k,holding:p,kaikanten:h,bryggekanten:q,lie:b,byra:le}}var r=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ce=["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"];function w(e,t=!0){if(!e)return"";let n=e instanceof Date?e:new Date(e);return`${n.getUTCDate()}. ${Ce[n.getUTCMonth()]}${t?" "+n.getUTCFullYear():""}`}var te=e=>String(e).replace(/^(\d{3})(\d{3})(\d{3})$/,"$1 $2 $3"),H=e=>Number(e).toLocaleString("nb-NO").replace(/\u00a0|\u202f/g," "),N=(e,t,n)=>`${e} ${e===1?t:n}`,kn=["Ingen","Ett","To","Tre","Fire","Fem","Seks","Sju","\xC5tte","Ni","Ti"],Ae={styreleder:"Styreleder",daglig_leder:"Daglig leder",styremedlem:"Styremedlem",varamedlem:"Varamedlem",revisor:"Revisor",regnskapsforer:"Regnskapsf\xF8rer"},ze={aksjonaerregisteroppgave:"Aksjon\xE6rregisteroppgaven",registermelding:"Registermeldingen",protokoll:"Protokollen",arsregnskap:"\xC5rsregnskapet"};function Ye(e){return e.roller?.length?e.roller.map(t=>Ae[t]??t).join(" og ").replace(/ og (\w)/,(t,n)=>" og "+n.toLowerCase()):e.fullmakt?"Regnskapsf\xF8rer med fullmakt":e.niva?"Invitert, kan lese":""}var U=(e,t="ok")=>`<span class="chip chip-${t}">${r(e)}</span>`,De='<svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><path d="M15.35 2.21L14.99 2.55L14.51 3.03L14.04 3.51L13.58 4L13.14 4.48L12.71 4.97L12.29 5.46L11.89 5.95L11.50 6.45L11.12 6.94L10.75 7.44L10.40 7.94L10.07 8.44L9.74 8.94L9.43 9.44L9.13 9.94L8.84 10.44L8.57 10.94L8.31 11.44L8.07 11.94L7.83 12.44L7.61 12.94L7.40 13.44L7.21 13.93L7.03 14.43L6.86 14.93L6.70 15.42L6.55 15.92L6.42 16.41L6.30 16.90L6.20 17.39L6.10 17.87L6.02 18.35L5.96 18.84L5.90 19.31L5.86 19.79L5.82 20.26L5.81 20.73L5.80 21.20L5.80 21.46L5.81 21.72L5.82 21.98L5.83 22.24L5.85 22.49L5.87 22.75L5.89 23L5.92 23.25L5.95 23.50L5.98 23.75L6.02 23.99L6.06 24.24L6.10 24.48L6.15 24.72L6.20 24.96L6.25 25.20L6.31 25.44L6.37 25.67L6.43 25.91L6.50 26.14L6.57 26.37L6.64 26.60L6.72 26.82L6.79 27.05L6.87 27.27L6.96 27.49L7.04 27.71L7.13 27.93L7.22 28.14L7.32 28.36L7.42 28.57L7.52 28.78L7.62 28.99L7.72 29.20L7.83 29.40L7.94 29.61L8.05 29.81L8.16 30.01L8.28 30.20L8.40 30.40L15.35 30.40L15.35 28L9.81 28L9.77 27.92L9.68 27.74L9.59 27.56L9.51 27.38L9.43 27.19L9.35 27.01L9.27 26.82L9.20 26.63L9.13 26.44L9.06 26.25L8.99 26.05L8.92 25.86L8.86 25.66L8.80 25.46L8.75 25.26L8.69 25.06L8.64 24.86L8.59 24.66L8.55 24.45L8.50 24.25L8.46 24.04L8.42 23.83L8.39 23.62L8.36 23.41L8.33 23.19L8.30 22.98L8.28 22.76L8.26 22.54L8.24 22.32L8.23 22.10L8.21 21.88L8.21 21.65L8.20 21.43L8.20 21.21L8.21 20.80L8.22 20.39L8.25 19.98L8.29 19.56L8.34 19.14L8.40 18.72L8.47 18.30L8.55 17.87L8.64 17.44L8.75 17L8.87 16.56L8.99 16.12L9.14 15.68L9.29 15.23L9.45 14.79L9.63 14.34L9.82 13.88L10.02 13.43L10.23 12.98L10.45 12.52L10.69 12.06L10.94 11.60L11.20 11.15L11.48 10.69L11.76 10.22L12.06 9.76L12.38 9.30L12.70 8.84L13.04 8.38L13.39 7.92L13.75 7.46L14.13 7L14.52 6.54L14.92 6.09L15.34 5.63L15.35 5.62Z" fill="#FFFFFF"></path><path d="M16.65 2.21L17.01 2.55L17.49 3.03L17.96 3.51L18.42 4L18.86 4.48L19.29 4.97L19.71 5.46L20.11 5.95L20.50 6.45L20.88 6.94L21.25 7.44L21.60 7.94L21.93 8.44L22.26 8.94L22.57 9.44L22.87 9.94L23.16 10.44L23.43 10.94L23.69 11.44L23.93 11.94L24.17 12.44L24.39 12.94L24.60 13.44L24.79 13.93L24.97 14.43L25.14 14.93L25.30 15.42L25.45 15.92L25.58 16.41L25.70 16.90L25.80 17.39L25.90 17.87L25.98 18.35L26.04 18.84L26.10 19.31L26.14 19.79L26.18 20.26L26.19 20.73L26.20 21.20L26.20 21.46L26.19 21.72L26.18 21.98L26.17 22.24L26.15 22.49L26.13 22.75L26.11 23L26.08 23.25L26.05 23.50L26.02 23.75L25.98 23.99L25.94 24.24L25.90 24.48L25.85 24.72L25.80 24.96L25.75 25.20L25.69 25.44L25.63 25.67L25.57 25.91L25.50 26.14L25.43 26.37L25.36 26.60L25.28 26.82L25.21 27.05L25.13 27.27L25.04 27.49L24.96 27.71L24.87 27.93L24.78 28.14L24.68 28.36L24.58 28.57L24.48 28.78L24.38 28.99L24.28 29.20L24.17 29.40L24.06 29.61L23.95 29.81L23.84 30.01L23.72 30.20L23.60 30.40L16.65 30.40Z" fill="#3CC48D"></path></svg>',Ie=!1,Je=e=>{Ie=!!e},B=()=>Ie?'<div class="testbanner" role="note"><strong>Forh\xE5ndsversjon.</strong> Innlogging med BankIDs testmilj\xF8. Ingenting sendes til Br\xF8nn\xF8ysund eller Skatteetaten.</div>':'<div class="testbanner" role="note"><strong>Testversjon.</strong> Oppdiktede selskaper og personer, unntatt registerdata for Noraq AS. Ingenting sendes til Br\xF8nn\xF8ysund eller Skatteetaten.</div>';function We(e,{bankid:t=!1,feil:n=null,ukjent:s=null}={}){return`${B()}<div class="login">
<div class="login-venstre"><a class="merke" href="#/">${De}<span>styrbord</span></a>
<p class="login-slagord">Du logger inn som deg. Selskapene dine f\xF8lger med.</p></div>
<main class="login-hoyre"><div class="login-boks">
<h1>Logg inn</h1>
${Ie?'<p class="dempet">Du logger inn med BankID. Selskapene der du har en rolle i Br\xF8nn\xF8ysundregistrene, f\xF8lger med.</p>':'<p class="dempet">I den ferdige portalen logger du inn med BankID. I testversjonen velger du en testperson, og ser n\xF8yaktig det den personen har rett til \xE5 se.</p>'}
${n?`<p class="varsel-feil" role="alert">BankID-innloggingen ble ikke fullf\xF8rt: ${r(n)}</p>`:""}
${s?`<div class="varsel-info" role="status"><p><strong>Du er logget inn med test-BankID som ${r(s.navn??"ukjent navn")}.</strong></p><p>Ingen av testselskapene har en person med dette navnet og denne f\xF8dselsdatoen, s\xE5 det er ingenting \xE5 vise. Velg en testperson under for \xE5 se portalen.</p></div>`:""}
${t?`<p><button type="button" class="knapp primar" data-bankid>Logg inn med BankID (test)</button></p><p class="dempet liten">Bruker BankIDs testmilj\xF8 med testbrukere. Ekte BankID virker ikke her.</p>${e.length?'<p class="dempet">Eller velg en testperson:</p>':""}`:""}
<ul class="personer">${e.map(l=>`<li><button type="button" class="person" data-logginn="${r(l.uid)}"><span class="person-navn">${r(l.navn)}</span><span class="person-om">${r(l.beskrivelse)}</span></button></li>`).join("")}</ul>
</div></main></div>`}function je(e){return`<header class="topp"><div class="topp-inn"><a class="merke" href="#/selskaper">${De}<span>styrbord</span></a>
<div class="topp-bruker"><span class="topp-navn">${r(e.navn)}</span><button type="button" class="lenkeknapp lys" data-loggut>Logg ut</button></div></div></header>`}var Ze=[["Oversikt",""],["Frister","frister"],["M\xF8ter og protokoller","moter"],["Signering","signering"],["Aksjeeierbok","aksjeeierbok"],["Dokumenter","dokumenter"],["Innsending","innsending"],["Revisor","revisor"],["Personer og tilgang","personer"]],V=e=>({id:e.id,navn:e.navn,fullmakt:e.fullmakt,niva:e.niva,roller:e.roller.filter(t=>t.meg).map(t=>t.type)});function C(e,t,n="Oversikt"){return`<div class="topp"><div class="topp-inn bred"><div class="topp-venstre"><a class="merke" href="#/selskaper">${De}<span>styrbord</span></a>
<a class="bytt" href="#/selskaper" aria-label="Bytt selskap"><span class="bytt-tekst"><span class="bytt-navn">${r(t.navn)}</span><span class="bytt-rolle">${r(Ye(t))}</span></span>
<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="#C4CFDC" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6l3-3 3 3M5 10l3 3 3-3"></path></svg></a></div>
<div class="topp-bruker"><span class="topp-navn">${r(e.navn)}</span><button type="button" class="lenkeknapp lys" data-loggut>Logg ut</button></div></div></div>
<div class="meny"><nav aria-label="Hovedmeny">${Ze.map(([s,l])=>`<a href="#/selskap/${r(t.id)}${l?"/"+l:""}"${s===n?' aria-current="page"':""}>${r(s)}</a>`).join("")}</nav></div>`}function pn(e){let t=`${ze[e.type]??e.type}${e.periode?" for "+e.periode:""}`;return e.status==="mangler_opplysninger"?{tittel:`${t} mangler ${N(e.antall_mangler,"opplysning","opplysninger")}`,knapp:"Se hva som mangler",klar:!1}:{tittel:`${t} er fylt ut`,knapp:e.kan_bekrefte?"Se over og bekreft":"Se forslaget",klar:!0}}function gn(e){return e.avvik>0?["Avvik mot Br\xF8nn\xF8ysund","feil"]:e.klare>0?["Klar til bekreftelse","venter"]:e.mangler>0?["Mangler opplysninger","venter"]:["I orden","ok"]}function Qe({meg:e,selskaper:t,forslag:n,leggTil:s=null}){let l=n.filter(p=>p.status!=="mangler_opplysninger"&&p.kan_bekrefte),a=t.length?l.length?`${kn[l.length]??l.length} forslag er ${l.length===1?"klart":"klare"} til bekreftelse`:n.length?"Ingenting er klart til bekreftelse enn\xE5":"Alt er i orden":"Du har ingen selskaper enn\xE5",i=n.length?`<div class="kort">${n.map(p=>{let u=pn(p);return`<div class="forslagrad"><div class="forslagrad-tekst"><div class="forslagrad-tittel">${r(u.tittel)}</div><div class="dempet">${r(p.selskap)}.${p.frist?` Frist ${w(p.frist)}.`:""}</div></div>
<a class="knapp ${u.klar&&p.kan_bekrefte?"primar":"sekundar"}" href="#/selskap/${r(p.selskap_id)}/innsending">${r(u.knapp)}</a></div>`}).join("")}</div>`:"",g='<div class="kort tomt"><p>Portalen fant ingen selskaper der du har en rolle i Enhetsregisteret. Har du f\xE5tt en invitasjon, eller skal du representere et selskap p\xE5 annen m\xE5te, kan du be om tilgang.</p></div>',k=`<div class="kort rull"><table class="t" style="min-width: 760px">
<thead><tr><th scope="col" style="width: 34%">Selskap</th><th scope="col" style="width: 26%">Din rolle</th><th scope="col" style="width: 22%">Status</th><th scope="col" style="width: 18%">Neste frist</th></tr></thead>
<tbody>${t.map(p=>{let[u,m]=gn(p);return`<tr><th scope="row"><a class="selskapslenke" href="#/selskap/${r(p.id)}">${r(p.navn)}</a><div class="dempet normal">${r(te(p.orgnr))}</div></th><td>${r(Ye(p))}</td><td>${U(u,m)}</td><td>${r(w(p.neste_frist))}</td></tr>`}).join("")}</tbody></table></div>`;return`${B()}${je(e)}<main class="innhold smal">
<section><h1>${r(a)}</h1>${i}</section>
${(e.byra??[]).map(p=>`<section class="banner"><div class="banner-tekst"><h2>${r(p.navn)}</h2><p>Du arbeider i byr\xE5et. Klientlisten viser alle klientene dere har fullmakt fra.</p></div><a class="knapp hvit" href="#/byra">\xC5pne klientlisten</a></section>`).join("")}
<section><div class="seksjonstopp"><h2>Mine selskaper</h2></div>${t.length?k:g}</section>
${s?`<section><div class="seksjonstopp"><h2>Legg til selskap</h2></div><div class="kort">
<p class="dempet">Skriv organisasjonsnummeret. Portalen henter selskapet og rollene fra Br\xF8nn\xF8ysundregistrene. Du f\xE5r tilgang hvis du st\xE5r med en rolle der.</p>
${s.feil?`<p class="varsel-feil" role="alert">${r(s.feil)}</p>`:""}${s.melding?`<p class="varsel-info" role="status">${r(s.melding)}</p>`:""}
<form data-skjema="legg-til-selskap" class="skjemarad"><label>Organisasjonsnummer <input name="orgnr" inputmode="numeric" autocomplete="off" required pattern="[0-9 ]{9,11}" placeholder="9 siffer"></label><button class="knapp primar" type="submit">Hent selskapet</button></form>
</div></section>`:""}
</main>`}function un(e,t=new Date){let n=t.getUTCFullYear(),s=(l,a)=>{let i=new Date(Date.UTC(n,l-1,a));return i<new Date(Date.UTC(n,t.getUTCMonth(),t.getUTCDate()))?new Date(Date.UTC(n+1,l-1,a)):i};return[{dato:s(1,31),tekst:"Aksjon\xE6rregisteroppgaven",sti:"innsending"},{dato:s(6,30),tekst:"Ordin\xE6r generalforsamling"},{dato:s(7,31),tekst:"\xC5rsregnskap til Regnskapsregisteret"}].sort((l,a)=>l.dato-a.dato)}function Xe({meg:e,o:t,iDag:n=new Date}){let s=`#/selskap/${r(t.id)}`,l=o=>t.roller.filter(d=>d.type===o).map(d=>d.navn),a=[...l("styreleder").map(o=>`${o} (leder)`),...l("styremedlem")],i=t.forslag.find(o=>o.type==="aksjonaerregisteroppgave"),g=t.bok.kontroll.filter(o=>o.kode!=="tom"),k=t.brreg_hentet?new Date(t.brreg_hentet):null,p="";i?.status==="klar_til_kontroll"&&i.kan_bekrefte?p=`<section class="banner"><div class="banner-tekst"><h2>Aksjon\xE6rregisteroppgaven for ${r(i.periode)} er fylt ut</h2><p>Portalen har fylt den ut fra aksjeeierboken. Se over og bekreft. Frist ${r(w(i.frist))}.</p></div><a class="knapp hvit" href="${s}/innsending">Se over og bekreft</a></section>`:i?.status==="mangler_opplysninger"&&t.kan_redigere&&(p=`<section class="banner"><div class="banner-tekst"><h2>Aksjon\xE6rregisteroppgaven for ${r(i.periode)} mangler ${r(N(i.mangler.length,"opplysning","opplysninger"))}</h2><p>${r(i.mangler.map(o=>o.tekst).join(". "))}. Frist ${r(w(i.frist))}.</p></div><a class="knapp hvit" href="${s}/innsending">Se hva som mangler</a></section>`);let u=[];u.push(["Aksjeeierbok","aksjeeierbok",Number(t.bok.aksjer)?`${N(Number(t.bok.aksjer),"aksje","aksjer")} fordelt p\xE5 ${N(Number(t.bok.eiere),"eier","eiere")}`:"Ikke opprettet",Number(t.bok.aksjer)?g.length?["Avvik mot Br\xF8nn\xF8ysund","feil"]:["I orden","ok"]:["Mangler","venter"],g.map(o=>o.tekst).join(". ")]),u.push(["Aksjekapital",null,t.aksjekapital==null?"Ikke hentet":`${H(t.aksjekapital)} kr, ${N(Number(t.antall_aksjer),"aksje","aksjer")} \xE0 ${H(t.palydende)} kr i Foretaksregisteret`,t.brreg_avvik.length?["Avvik mot Br\xF8nn\xF8ysund","feil"]:["I orden","ok"],""]),u.push(["Styre og roller","personer",[a.length?`Styre: ${a.join(", ")}`:"Styreleder mangler",l("daglig_leder").length?`Daglig leder: ${l("daglig_leder").join(", ")}`:"Ingen daglig leder"].join(". "),l("styreleder").length?["I orden","ok"]:["Styreleder mangler","feil"],""]),i&&u.push([`Aksjon\xE6rregisteroppgaven ${i.periode}`,"innsending",i.status==="mangler_opplysninger"?`Mangler ${N(i.mangler.length,"opplysning","opplysninger")}`:i.status==="klar_til_kontroll"?"Fylt ut fra aksjeeierboken":"Bekreftet",i.status==="mangler_opplysninger"?["Mangler opplysninger","venter"]:i.status==="klar_til_kontroll"?["Klar til bekreftelse","venter"]:["I orden","ok"],""]),u.push(["\xC5rsregnskap",null,t.siste_arsregnskap?`Sist levert for ${t.siste_arsregnskap}`:"Ingen levert",["I orden","ok"],""]),u.push(["Revisor","revisor",l("revisor").join(", ")||"Ingen revisor registrert",["I orden","ok"],""]),l("regnskapsforer").length&&u.push(["Regnskapsf\xF8rer",null,l("regnskapsforer").join(", "),["I orden","ok"],""]);let m=[t.konkurs&&"Selskapet er registrert som konkurs",t.under_avvikling&&"Selskapet er under avvikling"].filter(Boolean);return`${B()}${C(e,V(t),"Oversikt")}<main class="innhold">
<div class="tittelrad"><div><h1>${r(t.navn)}</h1><p class="dempet">Org.nr. ${r(te(t.orgnr))}.${k?` Hentet fra Br\xF8nn\xF8ysundregistrene ${r(`${k.getDate()}. ${Ce[k.getMonth()]} ${k.getFullYear()}`)} kl. ${String(k.getHours()).padStart(2,"0")}.${String(k.getMinutes()).padStart(2,"0")}`:""}</p></div></div>
${m.map(o=>`<p class="alvor" role="alert">${r(o)}</p>`).join("")}
${p}
<section><h2>Status p\xE5 selskapet</h2>
<div class="kort rull"><table class="t" style="min-width: 720px">
<thead><tr><th scope="col" style="width: 26%">Omr\xE5de</th><th scope="col" style="width: 46%">N\xE5</th><th scope="col" style="width: 28%">Status</th></tr></thead>
<tbody>${u.map(([o,d,_,[v,h],q])=>`<tr><th scope="row">${d?`<a href="${s}/${d}">${r(o)}</a>`:r(o)}</th><td>${r(_)}${q?`<div class="dempet">${r(q)}</div>`:""}</td><td>${U(v,h)}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Frister fremover</h2>
<ol class="frister">${un(t,n).map(o=>`<li><div class="frist-dato">${r(w(o.dato))}</div>${o.sti?`<a href="${s}/${o.sti}">${r(o.tekst)}</a>`:`<div class="morkdempet">${r(o.tekst)}</div>`}</li>`).join("")}</ol></section>
</main>`}var Z=e=>`${H(e)} kr`;function fn(e){let t=e.antall?N(Number(e.antall),"aksje","aksjer"):"",n=e.fra_nr?` (nr. ${e.fra_nr===e.til_nr?e.fra_nr:`${e.fra_nr}\u2013${e.til_nr}`})`:"";return e.type==="stiftelse"?["Stiftelse",`${t} tegnet av ${(e.tegnere??[]).join(", ")}`]:e.type==="overdragelse"?["Overdragelse",`${t}${n} fra ${e.fra} til ${e.til}${e.vederlag?`, vederlag ${Z(e.vederlag)}`:""}`]:e.type==="kapitalforhoyelse"?["Kapitalforh\xF8yelse",`${t}${n} tegnet av ${(e.tegnere??[]).join(", ")}${e.tegningskurs?`, tegningskurs ${Z(e.tegningskurs)} per aksje`:""}`]:e.type==="utbytte"?["Utbytte",`${Z(e.belop_per_aksje)} per aksje`]:[e.type,""]}function et({meg:e,o:t,bok:n,feil:s=null,melding:l=null}){let a=n.kontroll.filter(g=>g.kode!=="tom"),i=!Number(n.aksjer);return`${B()}${C(e,V(t),"Aksjeeierbok")}<main class="innhold">
<div class="tittelrad"><div><h1>Aksjeeierbok</h1><p class="dempet">${r(t.navn)}. ${i?"Ikke opprettet enn\xE5.":`${r(N(Number(n.aksjer),"aksje","aksjer"))} \xE0 ${r(Z(n.palydende))}, fordelt p\xE5 ${r(N(n.eiere.length,"eier","eiere"))}.`}</p></div>
${i?"":a.length?U("Avvik mot Br\xF8nn\xF8ysund","feil"):U("Stemmer med Foretaksregisteret","ok")}</div>
${a.map(g=>`<p class="alvor" role="alert">${r(g.tekst)}. Avviket forsvinner n\xE5r endringen er registrert i Foretaksregisteret.</p>`).join("")}
${i?'<div class="kort tomt"><p>Aksjeeierboken er ikke opprettet. Portalen kan ikke fylle ut aksjon\xE6rregisteroppgaven f\xF8r den finnes.</p></div>':`<section><h2>Aksjon\xE6rer i dag</h2>
<div class="kort rull"><table class="t" style="min-width: 760px">
<thead><tr><th scope="col" style="width: 34%">Aksjon\xE6r</th><th scope="col" style="width: 24%">Aksjenummer</th><th scope="col" class="hoyre" style="width: 12%">Antall</th><th scope="col" class="hoyre" style="width: 12%">Andel</th><th scope="col" style="width: 18%">Eier siden</th></tr></thead>
<tbody>${n.eiere.map(g=>`<tr><th scope="row">${r(g.navn)}<div class="dempet normal">${g.type==="selskap"?`Org.nr. ${r(te(g.orgnr))}`:"Privatperson"}</div></th><td>${r(g.aksjenummer)}</td><td class="hoyre">${r(H(g.antall))}</td><td class="hoyre">${r(String(Number(g.andel)).replace(".",","))} %</td><td>${r(w(g.forste_erverv))}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Historikk</h2>
<div class="kort rull"><table class="t" style="min-width: 640px">
<thead><tr><th scope="col" style="width: 22%">Dato</th><th scope="col" style="width: 24%">Hendelse</th><th scope="col" style="width: 54%">Hva som skjedde</th></tr></thead>
<tbody>${n.hendelser.map(g=>{let[k,p]=fn(g);return`<tr><td>${r(w(g.dato))}</td><th scope="row">${r(k)}</th><td>${r(p)}</td></tr>`}).join("")}</tbody></table></div>
<p class="dempet fot">Aksjeeierboken endres bare gjennom f\xF8ringer. Hver f\xF8ring blir st\xE5ende i historikken.</p></section>
${n.kan_redigere?`<section><h2>Ny f\xF8ring</h2>
${s?`<p class="alvor" role="alert">${r(s)}</p>`:""}${l?`<p class="kort resultat" role="status">${r(l)}</p>`:""}
<div class="foringer">
<form class="skjema kort" data-skjema="overdragelse"><fieldset><legend>Overdragelse</legend>
<label class="felt"><span>Fra aksjepost</span><select name="post" required>${n.poster.map(g=>`<option value="${r(g.fra_nr)}-${r(g.til_nr)}">${r(g.navn)}: nr. ${r(g.fra_nr===g.til_nr?g.fra_nr:`${g.fra_nr}\u2013${g.til_nr}`)}</option>`).join("")}</select></label>
<label class="felt smalt"><span>Antall aksjer</span><input name="antall" type="number" min="1" step="1" required></label>
<label class="felt"><span>Til</span><select name="til" required>${n.eiere.map(g=>`<option value="${r(g.aksjonaer_id)}">${r(g.navn)}</option>`).join("")}<option value="ny-person">Ny aksjon\xE6r: person</option><option value="ny-selskap">Ny aksjon\xE6r: selskap</option></select></label>
<div class="feltrad"><label class="felt bred"><span>Navn p\xE5 ny aksjon\xE6r</span><input name="navn" autocomplete="off"></label><label class="felt"><span>F\xF8dselsdato eller org.nr.</span><input name="ident" placeholder="\xC5\xC5\xC5\xC5-MM-DD eller 9 sifre" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>Dato</span><input name="dato" type="date" required></label><label class="felt"><span>Vederlag i kroner</span><input name="vederlag" type="number" min="0" step="1"></label></div>
<p class="dempet">De h\xF8yeste aksjenumrene i posten overdras. Navn og f\xF8dselsdato eller org.nr. fylles bare ut for ny aksjon\xE6r.</p>
<div><button class="knapp primar">F\xF8r overdragelsen</button></div></fieldset></form>
<form class="skjema kort" data-skjema="utbytte"><fieldset><legend>Utbytte</legend>
<div class="feltrad"><label class="felt"><span>Dato</span><input name="dato" type="date" required></label><label class="felt"><span>Kroner per aksje</span><input name="belop" type="number" min="0.01" step="0.01" required></label></div>
<div><button class="knapp primar">F\xF8r utbyttet</button></div></fieldset></form>
</div></section>`:""}`}
</main>`}function tt({meg:e,o:t,f:n,avkrysset:s=[],feil:l=null}){let a=`${B()}${C(e,V(t),"Innsending")}<main class="innhold">`;if(!n)return`${a}<div class="tittelrad"><div><h1>Innsending</h1><p class="dempet">${r(t.navn)}</p></div></div><div class="kort tomt"><p>Det er ikke laget noe forslag for dette selskapet enn\xE5.</p></div></main>`;let i=n.data,g=["bekreftet","sendt","levert"].includes(n.status),k=i.mangler??[],p=(i.bekreft??[]).every(d=>s.includes(d.kode)),u=g?U(n.status==="bekreftet"?"Bekreftet":"Levert","ok"):k.length?U("Mangler opplysninger","feil"):U(n.status==="venter_pa_kunde"?"Venter p\xE5 din bekreftelse":"Klar til bekreftelse","venter"),m=d=>d.antall_slutt-d.antall_start,o;if(g)o=`<section class="kort kvittering"><h2>${n.status==="bekreftet"?"Forslaget er bekreftet":"Oppgaven er levert"}</h2>
${n.bekreftelser.map(d=>`<p>Bekreftet av ${r(d.navn)} ${r(w(d.tid))}.</p>`).join("")}
<p class="morkdempet"><strong>Testversjon:</strong> ingenting er sendt til Skatteetaten. I den ferdige portalen sendes oppgaven n\xE5, og kvitteringen legges i arkivet.</p></section>`;else if(k.length){let d=k.filter(v=>v.kode==="adresse"&&v.aksjonaer_id),_=k.filter(v=>!(v.kode==="adresse"&&v.aksjonaer_id));o=`<section class="kort kvittering"><h2>Dette mangler f\xF8r oppgaven kan bekreftes</h2>
${l?`<p class="alvor" role="alert">${r(l)}</p>`:""}
${t.kan_redigere?d.map(v=>`<form class="skjema" data-skjema="adresse"><input type="hidden" name="aksjonaer" value="${r(v.aksjonaer_id)}"><fieldset><legend>${r(v.tekst)}</legend>
<div class="feltrad"><label class="felt bred"><span>Adresse</span><input name="adresse" autocomplete="street-address" required></label><label class="felt smalt"><span>Postnummer</span><input name="postnr" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="postal-code" required></label><label class="felt"><span>Poststed</span><input name="poststed" autocomplete="address-level2" required></label></div>
<div><button class="knapp sekundar">Lagre adressen</button></div></fieldset></form>`).join(""):""}
${(t.kan_redigere?_:k).length?`<ul class="liste">${(t.kan_redigere?_:k).map(v=>`<li>${r(v.tekst)}${v.kode==="fodselsnummer"?' <span class="dempet">(kan ikke legges inn i testversjonen: kryptert lagring er ikke bygget)</span>':""}</li>`).join("")}</ul>`:""}
<p class="morkdempet">Portalen gjetter ikke. N\xE5r opplysningene er lagt inn, lages forslaget p\xE5 nytt.</p></section>`}else n.kan_bekrefte?o=`<section class="kort kvittering"><h2>Bekreft og send</h2>
<p class="morkdempet">Dette har portalen utledet fordi ingenting annet er f\xF8rt. Bare du kan vite om det stemmer.</p>
<div class="erklaringer">${(i.bekreft??[]).map(d=>`<label class="erklaring"><input type="checkbox" class="hake" data-erklaring="${r(d.kode)}"${s.includes(d.kode)?" checked":""}><span>${r(d.tekst)}</span></label>`).join("")}</div>
${l?`<p class="alvor" role="alert">${r(l)}</p>`:""}
<div><button type="button" class="knapp primar stor" data-bekreft="${r(n.id)}"${p?"":" disabled"}>Bekreft og send</button></div>
<p class="dempet"><strong>Testversjon:</strong> bekreftelsen registreres, men ingenting sendes til Skatteetaten.</p></section>`:o='<section class="kort kvittering"><h2>Du kan se forslaget, men ikke bekrefte det</h2><p class="morkdempet">Bare styreleder, daglig leder eller et byr\xE5 med fullmakt for denne oppgaven kan bekrefte.</p></section>';return`${a}
<div class="tittelrad"><div><h1>Aksjon\xE6rregisteroppgaven ${r(n.periode)}</h1><p class="dempet">${r(t.navn)}. Fylt ut av portalen fra aksjeeierboken. Frist ${r(w(n.frist))}.${n.kontrollert_av?` Kontrollert av ${r(n.kontrollert_av)}.`:""}</p></div>${u}</div>
<section><h2>Selskapet</h2>
<dl class="fakta"><div><dt>Aksjekapital</dt><dd>${i.selskap.aksjekapital==null?"Ikke hentet":r(Z(i.selskap.aksjekapital))}</dd></div><div><dt>Antall aksjer</dt><dd>${r(H(i.selskap.antall_aksjer_bok))}</dd></div><div><dt>P\xE5lydende</dt><dd>${i.selskap.palydende==null?"Ikke hentet":r(Z(i.selskap.palydende))}</dd></div><div><dt>Utbytte per aksje</dt><dd>${i.utbytte_per_aksje==null?"Ikke f\xF8rt":r(Z(i.utbytte_per_aksje))}</dd></div></dl></section>
<section><h2>Aksjon\xE6rer</h2>
<div class="kort rull"><table class="t" style="min-width: 720px">
<thead><tr><th scope="col" style="width: 36%">Aksjon\xE6r</th><th scope="col" class="hoyre" style="width: 16%">1. januar</th><th scope="col" class="hoyre" style="width: 16%">31. desember</th><th scope="col" class="hoyre" style="width: 14%">Endring</th><th scope="col" style="width: 18%">Aksjenummer</th></tr></thead>
<tbody>${i.aksjonaerer.map(d=>`<tr><th scope="row">${r(d.navn)}<div class="dempet normal">${d.type==="selskap"?`Org.nr. ${r(te(d.orgnr))}`:d.har_fodselsnummer?"F\xF8dselsnummer registrert":"F\xF8dselsnummer mangler"}</div></th><td class="hoyre">${r(H(d.antall_start))}</td><td class="hoyre">${r(H(d.antall_slutt))}</td><td class="hoyre">${m(d)===0?"Ingen":(m(d)>0?"+":"\u2212")+r(H(Math.abs(m(d))))}</td><td>${r(d.aksjenummer_slutt??"")}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Hendelser i ${r(n.periode)}</h2>
${i.hendelser.length?`<ul class="liste kort tomt">${i.hendelser.map(d=>`<li><strong>${r(w(d.dato))}:</strong> ${r({overdragelse:"Overdragelse",kapitalforhoyelse:"Kapitalforh\xF8yelse",utbytte:"Utbytte",stiftelse:"Stiftelse"}[d.type]??d.type)}${d.data?.antall?`, ${r(N(Number(d.data.antall),"aksje","aksjer"))}`:""}${d.data?.nye_aksjer?`, ${r(N(Number(d.data.nye_aksjer),"ny aksje","nye aksjer"))}`:""}${d.data?.belop_per_aksje?`, ${r(Z(d.data.belop_per_aksje))} per aksje`:""}</li>`).join("")}</ul>`:`<div class="kort tomt"><p>Ingen hendelser er f\xF8rt i ${r(n.periode)}.</p></div>`}</section>
<section><h2>Portalens kontroller</h2>
<ul class="kontroller">${i.kontroller.map(d=>`<li><span class="kontroll-merke ${d.ok===!0?"ja":d.ok===!1?"nei":"spm"}" aria-hidden="true">${d.ok===!0?"\u2713":d.ok===!1?"!":"?"}</span><div><div class="kontroll-tittel">${r(d.tittel)}</div><div class="dempet">${r(d.detalj)}</div></div></li>`).join("")}</ul></section>
${o}
</main>`}function nt(e){let[t,n]=String(e.post).split("-").map(Number),s=Number(e.antall);if(!Number.isInteger(s)||s<1)throw new Error("Antall aksjer m\xE5 v\xE6re et helt tall");if(s>n-t+1)throw new Error(`Posten har bare ${n-t+1} aksjer`);let l;if(e.til==="ny-person"||e.til==="ny-selskap"){let a=String(e.ident??"").replace(/\s/g,"");if(!String(e.navn??"").trim())throw new Error("Navn p\xE5 ny aksjon\xE6r mangler");if(e.til==="ny-selskap"){if(!/^\d{9}$/.test(a))throw new Error("Organisasjonsnummeret m\xE5 ha ni sifre");l={navn:e.navn.trim(),orgnr:a}}else{if(!/^\d{4}-\d{2}-\d{2}$/.test(a))throw new Error("F\xF8dselsdato skrives som \xC5\xC5\xC5\xC5-MM-DD");l={navn:e.navn.trim(),fodselsdato:a}}}else l={aksjonaer_id:e.til};return{fra_nr:n-s+1,til_nr:n,til:JSON.stringify(l),dato:e.dato,data:JSON.stringify(e.vederlag!==""&&e.vederlag!=null?{vederlag:Number(e.vederlag)}:{})}}var Le={aksjonaerregisteroppgave:"Aksjon\xE6rregisteroppgaven",generalforsamling:"Ordin\xE6r generalforsamling",arsregnskap:"\xC5rsregnskap til Regnskapsregisteret"};function rt({meg:e,o:t,frister:n,plan:s,iDag:l=new Date,feil:a=null}){let i=new Date(Date.UTC(l.getUTCFullYear(),l.getUTCMonth(),l.getUTCDate())),g=u=>Math.round((new Date(u)-i)/864e5),k=u=>u.levert_tid?["Levert","ok"]:u.forslag_status==="bekreftet"?["Bekreftet","ok"]:u.forslag_status==="mangler_opplysninger"?["Mangler opplysninger","feil"]:u.forslag_status?["Klar til bekreftelse","venter"]:["Ikke p\xE5begynt","noytral"],p=n.find(u=>u.type==="aksjonaerregisteroppgave"&&!u.levert_tid);return`${B()}${C(e,V(t),"Frister")}<main class="innhold">
<div class="tittelrad"><div><h1>Frister</h1><p class="dempet">${r(t.navn)}. Portalen styrer mot siste virkedag p\xE5 eller f\xF8r lovens frist.</p></div></div>
${n.length?`<section><div class="kort rull"><table class="t" style="min-width: 860px">
<thead><tr><th scope="col" style="width: 30%">Frist</th><th scope="col" style="width: 20%">Portalen styrer mot</th><th scope="col" style="width: 14%">Igjen</th><th scope="col" style="width: 18%">Ansvarlig</th><th scope="col" style="width: 18%">Status</th></tr></thead>
<tbody>${n.map(u=>{let[m,o]=k(u),d=g(u.mal_dato??u.dato);return`<tr><th scope="row">${r(Le[u.type]??u.type)}${u.periode?` ${r(u.periode)}`:""}<div class="dempet normal">Lovens frist ${r(w(u.dato))}</div></th><td>${r(w(u.mal_dato??u.dato))}</td><td>${u.levert_tid?"":d<0?`${-d} dager over`:`${d} ${d===1?"dag":"dager"}`}</td><td>${r(u.ansvarlig??"Ikke satt")}${u.stedfortreder?`<div class="dempet">Stedfortreder: ${r(u.stedfortreder)}</div>`:""}</td><td>${U(m,o)}</td></tr>`}).join("")}</tbody></table></div>
${n.filter(u=>u.verifiser).map(u=>`<p class="dempet fot"><strong>${r(Le[u.type]??u.type)}:</strong> ${r(u.verifiser)}${u.utsatt_til?` Mulig utsatt frist: ${r(w(u.utsatt_til))}.`:""}</p>`).join("")}</section>`:'<div class="kort tomt"><p>Det er ikke satt opp frister for dette selskapet enn\xE5.</p></div>'}
${p&&s?`<section><h2>Slik f\xF8lger portalen opp aksjon\xE6rregisteroppgaven</h2>
<ol class="lop">${s.map(u=>`<li${new Date(u.dato)<=i?' class="passert"':""}><div class="frist-dato">${r(w(u.dato))}</div><div>${r(u.tekst)}</div></li>`).join("")}</ol></section>
<section class="kort kvittering"><h2>Forh\xE5ndsbekreftelse</h2>
<p class="morkdempet">Med forh\xE5ndsbekreftelse sender portalen oppgaven tre dager f\xF8r fristen hvis ingen har bekreftet. Det skjer bare n\xE5r forslaget er komplett og aksjeeierboken er uendret siden du slo dette p\xE5. Ellers varsles alle som kan bekrefte.</p>
<p><strong>${p.forhandsbekreftelse?"Forh\xE5ndsbekreftelse er sl\xE5tt p\xE5.":"Forh\xE5ndsbekreftelse er sl\xE5tt av."}</strong></p>
${a?`<p class="alvor" role="alert">${r(a)}</p>`:""}
${t.niva==="administrator"?`<div><button type="button" class="knapp ${p.forhandsbekreftelse?"sekundar":"primar"}" data-forhand="${r(p.id)}" data-pa="${p.forhandsbekreftelse?"nei":"ja"}">${p.forhandsbekreftelse?"Sl\xE5 av forh\xE5ndsbekreftelse":"Sl\xE5 p\xE5 forh\xE5ndsbekreftelse"}</button></div>`:'<p class="dempet">Bare styreleder eller daglig leder kan endre dette.</p>'}
<p class="dempet"><strong>Testversjon:</strong> ingenting sendes, og ingen varsler g\xE5r ut.</p></section>`:""}
</main>`}var _n={administrator:"Styrer selskapet i portalen og kan bekrefte",signerer:"Kan lese og signere",leser:"Kan lese"};function st({meg:e,o:t,t:n,byraer:s=[],feil:l=null}){let a=n.fullmakter.filter(k=>k.aktiv),i=n.fullmakter.filter(k=>!k.aktiv),g=k=>k.omfang.map(p=>ze[p]??Le[p]??p).join(", ");return`${B()}${C(e,V(t),"Personer og tilgang")}<main class="innhold">
<div class="tittelrad"><div><h1>Personer og tilgang</h1><p class="dempet">${r(t.navn)}. Rollene hentes fra Br\xF8nn\xF8ysundregistrene og kan ikke endres her.</p></div></div>
<section><h2>Roller i selskapet</h2>
<div class="kort rull"><table class="t" style="min-width: 680px">
<thead><tr><th scope="col" style="width: 32%">Navn</th><th scope="col" style="width: 24%">Rolle</th><th scope="col" style="width: 44%">Rettigheter i portalen</th></tr></thead>
<tbody>${n.roller.map(k=>`<tr><th scope="row">${r(k.navn)}</th><td>${r(Ae[k.type]??k.type)}</td><td>${k.niva?r(_n[k.niva]):"Ingen, rollen holdes av et foretak"}${k.niva&&!k.innlogget?'<div class="dempet">Har ikke logget inn enn\xE5</div>':""}</td></tr>`).join("")}</tbody></table></div></section>
<section><h2>Fullmakter til regnskapsbyr\xE5</h2>
${a.length?`<div class="kort rull"><table class="t" style="min-width: 820px">
<thead><tr><th scope="col" style="width: 26%">Byr\xE5</th><th scope="col" style="width: 26%">Gjelder</th><th scope="col" style="width: 22%">Hva byr\xE5et kan</th><th scope="col" style="width: 16%">Gitt av</th><th scope="col" style="width: 10%"><span class="skjult">Handling</span></th></tr></thead>
<tbody>${a.map(k=>`<tr><th scope="row">${r(k.byra)}<div class="dempet normal">${r(te(k.orgnr))}</div></th><td>${r(g(k))}${k.gyldig_til?`<div class="dempet">Til ${r(w(k.gyldig_til))}</div>`:""}</td><td>${k.bare_forberede?"Forberede. Dere bekrefter selv.":"Forberede og bekrefte"}</td><td>${r(k.signert_av??"")}<div class="dempet">${r(w(k.signert_tid))}</div></td><td>${n.kan_gi_fullmakt?`<button type="button" class="lenkeknapp" data-trekk="${r(k.id)}">Trekk</button>`:""}</td></tr>`).join("")}</tbody></table></div>`:'<div class="kort tomt"><p>Ingen byr\xE5 har fullmakt n\xE5.</p></div>'}
${i.length?`<p class="dempet fot">Tidligere fullmakter: ${i.map(k=>`${r(k.byra)} (${k.trukket_tid?`trukket ${r(w(k.trukket_tid))}`:`utl\xF8p ${r(w(k.gyldig_til))}`})`).join(", ")}.</p>`:""}
</section>
${n.kan_gi_fullmakt?`<section><form class="skjema kort" data-skjema="fullmakt" style="max-width: 640px"><fieldset><legend>Gi fullmakt</legend>
${l?`<p class="alvor" role="alert">${r(l)}</p>`:""}
<label class="felt"><span>Byr\xE5</span><select name="orgnr" required>${s.map(k=>`<option value="${r(k.orgnr)}">${r(k.navn)} (${r(te(k.orgnr))})</option>`).join("")}</select></label>
<label class="felt"><span>Oppgave</span><select name="omfang" required><option value="aksjonaerregisteroppgave">Aksjon\xE6rregisteroppgaven</option><option value="arsregnskap">\xC5rsregnskapet</option><option value="registermelding">Registermeldinger til Br\xF8nn\xF8ysund</option></select></label>
<label class="felt"><span>Hva byr\xE5et kan</span><select name="niva" required><option value="forberede">Forberede. Vi bekrefter selv.</option><option value="bekrefte">Forberede og bekrefte p\xE5 v\xE5re vegne</option></select></label>
<label class="felt smalt"><span>Gjelder til (valgfritt)</span><input name="gyldig_til" type="date"></label>
<p class="dempet">En fullmakt kan ikke utvides etterp\xE5. Den kan trekkes n\xE5r som helst, og en ny fullmakt til samme byr\xE5 erstatter den gamle.</p>
<div><button class="knapp primar">Gi fullmakt</button></div></fieldset></form></section>`:'<p class="dempet">Bare styreleder eller daglig leder kan gi og trekke fullmakter.</p>'}
</main>`}var Pe={ja:["Kontrollert","ok"],delvis:["Delvis kontrollert","venter"],nei:["Ikke kontrollert","feil"]};function at(e,t){let n=i=>i===""||i==null?void 0:Number(i),s=n(e.antall_nye_aksjer),l=n(t.palydende),a=s!=null&&l!=null?s*l:void 0;return{type:"kapitalforhoyelse",tekst:"Protokoll fra generalforsamling",selskap:{aksjekapital:n(t.aksjekapital),antall_aksjer:n(t.antall_aksjer),palydende:l,antall_aksjeeiere:Number(t.bok?.eiere??2)},mote:{selskap:t.navn,orgnr:t.orgnr,dato:e.dato||void 0,form:"forenklet",deltakere:e.deltakere?e.deltakere.split(",").map(i=>i.trim()).filter(Boolean):[],behandlet_etter_5_7:!0,signert_av:e.signert_av||void 0,enstemmig:e.enstemmig==="ja"||void 0,stemmer:e.enstemmig==="ja"?{for:1,mot:0}:void 0},vedtak:{styrets_forslag:e.styrets_forslag==="ja",belop:a,palydende:l,antall_nye_aksjer:s,tegningskurs:n(e.tegningskurs),tegnere:e.tegner?[{navn:e.tegner,antall:s}]:[],fortrinnsrett:e.fortrinnsrett||void 0,fortrinnsrett_begrunnelse:e.begrunnelse||void 0,tegningsfrist:e.tegningsfrist||void 0,tegningsmate:"protokoll",innbetalingsfrist:e.innbetalingsfrist||void 0,innbetaling_til:e.innbetaling_til||void 0,utbytte_fra:e.utbytte_fra||void 0,innskudd:"penger",bekreftes_av:e.bekreftes_av||void 0,ny_aksjekapital:a!=null&&t.aksjekapital!=null?Number(t.aksjekapital)+a:void 0}}}function lt({meg:e,o:t,felt:n={},sjekk:s=null,protokoll:l=null}){let a=k=>r(n[k]??""),i=(k,p)=>n[k]===p?" selected":"",g=s?`<section><h2>Kravsjekk: ${s.antall.oppfylt} av ${s.antall.krav} krav oppfylt</h2>
<p class="morkdempet" style="margin-bottom: 16px">${s.alle_oppfylt?"Alle kravene i sjekken er oppfylt.":`${r(N(s.antall.mangler,"krav mangler","krav mangler"))}.`} ${s.antall.uverifiserte} av kravene er ikke fullt kontrollert mot lovteksten, s\xE5 portalen kan ikke love at Br\xF8nn\xF8ysund godkjenner.${s.frister.map(k=>` ${r(k.hva)}: senest ${r(w(k.dato))}.`).join("")}</p>
<ul class="kontroller">${s.resultat.filter(k=>k.status!=="ikke_aktuelt").map(k=>`<li><span class="kontroll-merke ${k.status==="oppfylt"?"ja":"nei"}" aria-hidden="true">${k.status==="oppfylt"?"\u2713":"!"}</span><div><div class="kontroll-tittel">${r(k.tittel)}</div><div class="${k.status==="oppfylt"?"dempet":"mangeltekst"}">${k.status==="oppfylt"?"Oppfylt":"Mangler"}${k.detalj?`: ${r(k.detalj)}`:""}</div><div class="dempet liten">${U(Pe[k.verifisert][0],Pe[k.verifisert][1])} ${r(k.kilde)}</div></div></li>`).join("")}</ul></section>`:"";return`${B()}${C(e,V(t),"Dokumenter")}<main class="innhold">
<div class="tittelrad"><div><h1>Kapitalforh\xF8yelse</h1><p class="dempet">${r(t.navn)}. Fyll ut vedtaket, s\xE5 kontrollerer portalen det mot kravene til protokollen.</p></div></div>
<section><form class="skjema kort" data-skjema="kravsjekk"><fieldset><legend>Vedtaket</legend>
<div class="feltrad"><label class="felt"><span>Dato for beslutningen</span><input name="dato" type="date" value="${a("dato")}"></label><label class="felt"><span>Antall nye aksjer</span><input name="antall_nye_aksjer" type="number" min="1" step="1" value="${a("antall_nye_aksjer")}"></label><label class="felt"><span>Tegningskurs per aksje</span><input name="tegningskurs" type="number" min="0" step="1" value="${a("tegningskurs")}"></label></div>
<p class="dempet">P\xE5lydende er ${t.palydende==null?"ikke hentet":r(H(t.palydende))+" kr"}. Aksjekapitalen er ${t.aksjekapital==null?"ikke hentet":r(H(t.aksjekapital))+" kr"} i dag.</p>
<div class="feltrad"><label class="felt bred"><span>Hvem tegner aksjene</span><input name="tegner" value="${a("tegner")}" autocomplete="off"></label><label class="felt"><span>Fortrinnsrett</span><select name="fortrinnsrett"><option value="">Velg</option><option value="brukes"${i("fortrinnsrett","brukes")}>Aksjeeierne bruker fortrinnsretten</option><option value="fravikes"${i("fortrinnsrett","fravikes")}>Fortrinnsretten fravikes</option></select></label></div>
<label class="felt"><span>Begrunnelse hvis fortrinnsretten fravikes</span><input name="begrunnelse" value="${a("begrunnelse")}" autocomplete="off"></label>
<div class="feltrad"><label class="felt"><span>Tegningsfrist</span><input name="tegningsfrist" type="date" value="${a("tegningsfrist")}"></label><label class="felt"><span>Innbetalingsfrist</span><input name="innbetalingsfrist" type="date" value="${a("innbetalingsfrist")}"></label><label class="felt"><span>Betales til</span><input name="innbetaling_til" value="${a("innbetaling_til")}" placeholder="Kontonummer eller konto" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>Utbytterett fra regnskaps\xE5ret</span><input name="utbytte_fra" inputmode="numeric" value="${a("utbytte_fra")}"></label><label class="felt"><span>Innbetalingen bekreftes av</span><select name="bekreftes_av"><option value="">Velg</option>${[["revisor","Revisor"],["bank","Bank"],["advokat","Advokat"],["regnskapsforer","Regnskapsf\xF8rer"]].map(([k,p])=>`<option value="${k}"${i("bekreftes_av",k)}>${p}</option>`).join("")}</select></label></div>
<div class="feltrad"><label class="felt"><span>Har styret fremmet forslaget?</span><select name="styrets_forslag"><option value="nei">Nei</option><option value="ja"${i("styrets_forslag","ja")}>Ja</option></select></label><label class="felt"><span>Enstemmig?</span><select name="enstemmig"><option value="nei">Nei</option><option value="ja"${i("enstemmig","ja")}>Ja</option></select></label></div>
<div class="feltrad"><label class="felt bred"><span>Aksjeeiere som deltok (skill med komma)</span><input name="deltakere" value="${a("deltakere")}" autocomplete="off"></label><label class="felt"><span>Protokollen signeres av</span><input name="signert_av" value="${a("signert_av")}" autocomplete="off"></label></div>
<p class="dempet">Sjekken forutsetter forenklet generalforsamling (aksjeloven \xA7 5-7), tegning i protokollen og innskudd i penger.</p>
<div><button class="knapp primar">Kontroller vedtaket</button></div></fieldset></form></section>
${g}
${l?`<section><h2>Utkast til protokoll</h2>
<p class="morkdempet" style="margin-bottom: 16px">${l.mangler.length?`Utkastet er ikke komplett. ${r(N(l.mangler.length,"opplysning mangler","opplysninger mangler"))} og er merket i teksten: ${r(l.mangler.join(", "))}.`:"Alle feltene er fylt ut."} Teksten er et utkast fra portalen og er ikke kontrollert av jurist. Den er ikke signert eller sendt noe sted.</p>
<pre class="protokoll kort" tabindex="0" aria-label="Utkast til protokoll">${r(l.tekst)}</pre>${ot("kap-protokoll",l,t.kan_redigere)}</section>`:""}
</main>`}function it(e,t,n,s){let l=a=>a===""||a==null?void 0:Number(String(a).replace(/\s/g,"").replace(",","."));return{selskap:{navn:t.navn,orgnr:t.orgnr,antall_aksjer:t.antall_aksjer},roller:t.roller??[],eiere:(n?.eiere??[]).map(a=>({navn:a.navn,antall:Number(a.antall)})),ar:/^\d{4}$/.test(e.ar??"")?Number(e.ar):void 0,mote:{dato:e.dato||void 0,klokkeslett:e.klokkeslett||void 0,sted:e.sted||void 0,moteleder:e.moteleder||void 0,medundertegner:e.medundertegner||void 0,innkalt_dato:e.innkalt_dato||void 0},sak:{arsresultat:l(e.arsresultat),utbytte:l(e.utbytte),enstemmig:e.enstemmig==="ja"},idag:s}}var ot=(e,t,n)=>n?t.mangler.length?'<p class="dempet fot">Utkastet kan lagres og sendes til signering n\xE5r ingenting mangler.</p>':`<form data-skjema="lagre-dokument" data-kilde="${r(e)}" style="margin-top: 16px"><button class="knapp primar">Lagre og g\xE5 til signering</button></form>`:"",Ge=(e,t,n="")=>`<section><h2>${r(e)}</h2>
<p class="morkdempet" style="margin-bottom: 16px">${t.mangler.length?`${r(N(t.mangler.length,"opplysning mangler","opplysninger mangler"))} og er merket i teksten: ${r(t.mangler.join(", "))}.`:"Alle feltene er fylt ut."}</p>
<pre class="protokoll kort" tabindex="0" aria-label="${r(e)}">${r(t.tekst)}</pre>${n}</section>`;function dt({meg:e,o:t,felt:n={},res:s=null,idag:l=""}){let a=(k,p="")=>r(n[k]??p),i=(t.roller??[]).find(k=>k.type==="styreleder")?.navn??"",g=l?String(Number(l.slice(0,4))-1):"";return`${B()}${C(e,V(t),"M\xF8ter og protokoller")}<main class="innhold">
<div class="tittelrad"><div><h1>Ordin\xE6r generalforsamling</h1><p class="dempet">${r(t.navn)}. Portalen skriver innkalling og protokoll fra selskapets opplysninger og aksjeeierboken.</p></div></div>
<section><form class="skjema kort" data-skjema="generalforsamling"><fieldset><legend>M\xF8tet</legend>
<div class="feltrad"><label class="felt smalt"><span>Regnskaps\xE5r</span><input name="ar" inputmode="numeric" value="${a("ar",g)}"></label><label class="felt"><span>M\xF8tedato</span><input name="dato" type="date" value="${a("dato")}"></label><label class="felt smalt"><span>Klokkeslett</span><input name="klokkeslett" value="${a("klokkeslett")}" placeholder="10.00" autocomplete="off"></label></div>
<label class="felt"><span>M\xF8tested</span><input name="sted" value="${a("sted")}" autocomplete="off"></label>
<div class="feltrad"><label class="felt"><span>M\xF8teleder</span><input name="moteleder" value="${a("moteleder",i)}" autocomplete="off"></label><label class="felt"><span>Undertegner sammen med m\xF8teleder</span><input name="medundertegner" value="${a("medundertegner")}" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>\xC5rsresultat i kroner</span><input name="arsresultat" inputmode="numeric" value="${a("arsresultat")}" autocomplete="off"></label><label class="felt"><span>Utbytte i kroner (0 hvis ikke utbytte)</span><input name="utbytte" inputmode="numeric" value="${a("utbytte")}" autocomplete="off"></label></div>
<div class="feltrad"><label class="felt"><span>Dato innkallingen sendes</span><input name="innkalt_dato" type="date" value="${a("innkalt_dato")}"></label><label class="felt"><span>Var vedtakene enstemmige?</span><select name="enstemmig"><option value="nei">Ikke avklart</option><option value="ja"${n.enstemmig==="ja"?" selected":""}>Ja</option></select></label></div>
<p class="dempet">\xC5rsresultatet hentes ikke fra regnskapet enn\xE5, s\xE5 det m\xE5 fylles inn. Aksjeeierne hentes fra aksjeeierboken.</p>
<div><button class="knapp primar">Lag innkalling og protokoll</button></div></fieldset></form></section>
${s?`${s.varsler.length?`<section><h2>Dette b\xF8r du se p\xE5</h2><ul class="kontroller">${s.varsler.map(k=>`<li><span class="kontroll-merke nei" aria-hidden="true">!</span><div><div class="mangeltekst">${r(k)}</div></div></li>`).join("")}</ul></section>`:""}
<p class="morkdempet">${s.siste_innkalling?`Innkallingen b\xF8r v\xE6re sendt senest ${r(w(s.siste_innkalling))}. `:""}Tekstene er utkast fra portalen. Frister og innhold er ikke kontrollert mot lovteksten eller av jurist, og ingenting er sendt eller signert.</p>
${Ge("Utkast til innkalling",s.innkalling)}
${Ge("Utkast til protokoll",s.protokoll,ot("gf-protokoll",s.protokoll,t.kan_redigere))}`:""}
</main>`}var kt={utkast:["Utkast","noytral"],til_signering:["Til signering","venter"],signert:["Signert","ok"],arkivert:["Arkivert","noytral"]},He=e=>e?`${w(String(e).slice(0,10))} kl. ${new Date(e).toLocaleTimeString("nb-NO",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Oslo"}).replace(":",".")}`:"",cn=e=>`${e.signatarer.filter(t=>t.signert_tid).length} av ${e.signatarer.length}`,mn='<p class="dempet">Testsignering. BankID er ikke koblet p\xE5, s\xE5 signaturen er en registrering i portalen og ikke en elektronisk signatur.</p>';function pt({meg:e,o:t,liste:n}){let s=n.dokumenter.filter(l=>l.min_tur);return`${B()}${C(e,V(t),"Signering")}<main class="innhold">
<div class="tittelrad"><div><h1>Signering</h1><p class="dempet">${r(t.navn)}. Dokumenter lages under M\xF8ter og protokoller eller Dokumenter.</p></div></div>
${s.length?`<section><div class="kort tomt"><p><strong>${r(N(s.length,"dokument venter","dokumenter venter"))} p\xE5 din signatur.</strong></p>${s.map(l=>`<p><a href="#/selskap/${r(t.id)}/signering/${r(l.id)}">${r(l.tittel)}</a></p>`).join("")}</div></section>`:""}
<section><h2>Dokumenter</h2>
${n.dokumenter.length?`<div class="kort rull"><table class="t" style="min-width: 720px">
<thead><tr><th scope="col" style="width: 40%">Dokument</th><th scope="col" style="width: 20%">Status</th><th scope="col" style="width: 20%">Signert</th><th scope="col" style="width: 20%">Opprettet</th></tr></thead>
<tbody>${n.dokumenter.map(l=>`<tr><th scope="row"><a href="#/selskap/${r(t.id)}/signering/${r(l.id)}">${r(l.tittel)}</a></th><td>${U(...kt[l.status])}</td><td>${l.signatarer.length?r(cn(l)):"\u2013"}</td><td>${r(w(String(l.opprettet).slice(0,10)))}</td></tr>`).join("")}</tbody></table></div>`:`<div class="kort tomt"><p>Ingen dokumenter enn\xE5.</p><p><a href="#/selskap/${r(t.id)}/moter">Lag protokoll for ordin\xE6r generalforsamling</a></p></div>`}
</section></main>`}function gt({meg:e,o:t,d:n,liste:s,feil:l=null}){let a=n.signatarer.every(i=>!i.signert_tid);return`${B()}${C(e,V(t),"Signering")}<main class="innhold">
<p><a href="#/selskap/${r(t.id)}/signering">Alle dokumenter</a></p>
<div class="tittelrad"><div><h1>${r(n.tittel)}</h1><p class="dempet">${r(t.navn)} \xB7 ${U(...kt[n.status])}${n.signert_tid?` \xB7 Ferdig signert ${r(He(n.signert_tid))}`:""}</p></div></div>
${l?`<p class="alvor" role="alert">${r(l)}</p>`:""}
${n.uendret?"":'<p class="alvor" role="alert">Teksten er endret etter at dokumentet ble sendt til signering. Det kan ikke signeres.</p>'}
<section><pre class="protokoll kort" tabindex="0" aria-label="Dokumentets tekst">${r(n.innhold)}</pre>
<p class="dempet fot" style="overflow-wrap: anywhere">Fingeravtrykk av teksten (SHA-256): ${r(n.sha256)}</p></section>
${n.signatarer.length?`<section><h2>Signaturer</h2><div class="kort rull"><table class="t" style="min-width: 520px">
<thead><tr><th scope="col" style="width: 50%">Navn</th><th scope="col" style="width: 50%">Status</th></tr></thead>
<tbody>${n.signatarer.map(i=>`<tr><th scope="row">${r(i.navn)}</th><td>${i.signert_tid?`Signert ${r(He(i.signert_tid))}`:"Venter"}</td></tr>`).join("")}</tbody></table></div></section>`:""}
${n.status==="til_signering"&&n.min_tur&&n.uendret?`<section><form class="skjema kort" data-skjema="signer" data-dokument="${r(n.id)}" data-sha="${r(n.sha256)}" style="max-width: 640px"><fieldset><legend>Din signatur</legend>
<label class="avkryss"><input type="checkbox" name="lest" value="ja" required><span>Jeg har lest dokumentet og signerer det som ${r(e.navn)}.</span></label>
${mn}<div><button class="knapp primar">Signer</button></div></fieldset></form></section>`:""}
${n.status==="utkast"&&n.kan_redigere?`<section><form class="skjema kort" data-skjema="send-signering" data-dokument="${r(n.id)}" style="max-width: 640px"><fieldset><legend>Hvem skal signere?</legend>
${s.kan_signere.map(i=>`<label class="avkryss"><input type="checkbox" name="person" value="${r(i.person_id)}"><span>${r(i.navn)}, ${r((Ae[i.rolle]??i.rolle).toLowerCase())}</span></label>`).join("")}
<p class="dempet">Bare personer med rolle i selskapet kan signere. N\xE5r dokumentet er sendt, kan teksten ikke endres.</p>
<div><button class="knapp primar">Send til signering</button></div></fieldset></form>
<p><button type="button" class="lenkeknapp" data-slett-utkast="${r(n.id)}">Slett utkastet</button></p></section>`:""}
${n.status==="til_signering"&&n.kan_redigere&&a?`<p><button type="button" class="lenkeknapp" data-trekk-signering="${r(n.id)}">Trekk dokumentet tilbake til utkast</button></p>`:""}
</main>`}var vn={kontroll:["Klar til kontroll","venter"],mangler:["Mangler opplysninger","feil"],ingen:["Ikke laget","feil"],kunde:["Venter p\xE5 kunden","noytral"],bekreftet:["Bekreftet","ok"],levert:["Levert","ok"]},Se={alle:["Alle",()=>!0],deg:["Trenger deg",e=>["kontroll","mangler","ingen"].includes(e.status)],kunde:["Venter p\xE5 kunden",e=>e.status==="kunde"],ferdig:["Bekreftet eller levert",e=>["bekreftet","levert"].includes(e.status)]},Ve=(e,t)=>e.filter((Se[t]??Se.alle)[1]);function ut({meg:e,klienter:t,filter:n="alle",valgt:s=[],resultat:l=null}){let a=t[0]?.byra??e.byra?.[0]?.navn??"",i=t.map(o=>o.frist).filter(Boolean).sort()[0],g=o=>Ve(t,o).length,k=t.filter(o=>o.status==="kontroll").map(o=>o.forslag_id),p=s.filter(o=>k.includes(o)).length,u=Ve(t,n),m=l?`<div class="kort resultat" role="status">${l.map(o=>`<p>${o.utfall==="bekreftet"?`<strong>${r(o.selskap)}:</strong> bekreftet p\xE5 fullmakt.`:o.utfall==="sendt_til_kunde"?`<strong>${r(o.selskap)}:</strong> kontrollert og sendt til kunden for bekreftelse.`:`<strong>${r(o.selskap??"Ukjent")}:</strong> ikke godkjent. ${r(o.melding)}`}</p>`).join("")}</div>`:"";return`${B()}${je(e)}<main class="innhold smal">
<section><div class="tittelrad"><div><p class="dempet">${r(a)}</p><h1 style="margin-bottom: 8px">Aksjon\xE6rregisteroppgaven 2026</h1><p class="morkdempet">Portalen har fylt ut for alle klientene. Du kontrollerer. Kunden bekrefter, eller dere bekrefter p\xE5 fullmakt.${i?` Frist ${r(w(i))}.`:""}</p></div>
<button type="button" class="knapp primar" data-godkjenn${p?"":" disabled"}>${p?`Godkjenn ${r(N(p,"kontrollert forslag","kontrollerte forslag"))}`:"Velg forslag du har kontrollert"}</button></div></section>
${m}
<section>
<dl class="tall">${[["Klienter","alle"],["Trenger deg","deg"],["Venter p\xE5 kunden","kunde"],["Bekreftet eller levert","ferdig"]].map(([o,d])=>`<div><dt>${o}</dt><dd>${g(d)}</dd></div>`).join("")}</dl>
<div class="filter" role="group" aria-label="Vis">${Object.entries(Se).map(([o,[d]])=>`<button type="button" class="filterknapp" data-filter="${o}" aria-pressed="${o===n}">${r(d)} (${g(o)})</button>`).join("")}</div>
${u.length?`<div class="kort rull"><table class="t" style="min-width: 880px">
<thead><tr><th scope="col" style="width: 6%"><span class="skjult">Kontrollert</span></th><th scope="col" style="width: 27%">Klient</th><th scope="col" style="width: 19%">Hvem bekrefter</th><th scope="col" style="width: 20%">Status</th><th scope="col" style="width: 28%">Hva portalen har gjort</th></tr></thead>
<tbody>${u.map(o=>{let[d,_]=vn[o.status]??[o.status,"noytral"];return`<tr><td>${o.status==="kontroll"?`<input type="checkbox" class="hake" data-velg="${r(o.forslag_id)}" aria-label="Kontrollert: ${r(o.navn)}"${s.includes(o.forslag_id)?" checked":""}>`:""}</td>
<th scope="row"><a class="selskapslenke" href="#/selskap/${r(o.selskap_id)}">${r(o.navn)}</a><div class="dempet normal">${r(te(o.orgnr))}</div></th><td>${o.hvem_bekrefter==="byraet"?"Byr\xE5et p\xE5 fullmakt":"Kunden"}</td><td>${U(d,_)}</td><td>${r(o.notat.charAt(0).toUpperCase()+o.notat.slice(1))}</td></tr>`}).join("")}</tbody></table></div>`:`<div class="kort tomt"><p>${t.length?"Ingen klienter i dette utvalget.":"Byr\xE5et har ingen klienter med fullmakt enn\xE5."}</p></div>`}
</section></main>`}function ft({meg:e,o:t,aktiv:n}){return`${B()}${C(e,V(t),n)}<main class="innhold"><div class="tittelrad"><div><h1>${r(n)}</h1><p class="dempet">${r(t.navn)}</p></div></div>
<div class="kort tomt"><p>Denne delen er tegnet i designet, men ikke bygget i testversjonen enn\xE5.</p><p><a href="#/selskap/${r(t.id)}">Tilbake til oversikten</a></p></div></main>`}function _t({navn:e,testId:t}){return`${B()}${je({navn:e??""})}
<main class="innhold smal"><section><h1>Du er logget inn</h1>
<div class="kort"><p>Innloggingen med BankID gikk bra${e?`, ${r(e)}`:""}.</p>
${t?`<p>Dette er en forh\xE5ndsversjon som bruker BankIDs testmilj\xF8. Der kan hvem som helst lage en testbruker, og derfor kobles en testinnlogging bare til selskaper n\xE5r den er godkjent av Styrbord.</p><p>Din test-ID: <strong>${r(t)}</strong></p><p class="dempet">Send test-ID-en til den som har gitt deg tilgang, og logg inn p\xE5 nytt n\xE5r den er godkjent.</p>`:"<p>Portalen fikk ikke f\xF8dselsdato fra BankID, og kan derfor ikke finne rollene dine.</p>"}</div></section></main>`}function ct(e){return`${B()}${je(e)}<main class="innhold smal"><section><h1>Du har ikke tilgang til dette selskapet</h1>
<div class="kort tomt"><p>Selskapet finnes ikke blant dine, eller du har ikke f\xE5tt tilgang til det.</p><p><a href="#/selskaper">Til mine selskaper</a></p></div></section></main>`}var mt=Object.fromEntries(Ze.map(([e,t])=>[t,e]));var P="https://www.brreg.no/?p=13330",ke="https://www.brreg.no/aksjeselskap/endre-opplysninger-for-et-aksjeselskap/",vt="https://www.brreg.no/aksjeselskap/aksjekapital/",$="https://lovdata.no/lov/1997-06-13-44",S=e=>e!=null&&e!==""&&!(Array.isArray(e)&&e.length===0),y=e=>typeof e=="number"&&Number.isFinite(e),c=(e="")=>({status:"oppfylt",detalj:e}),f=e=>({status:"mangler",detalj:e}),O=e=>({status:"ikke_aktuelt",detalj:e}),fe=(e,t)=>S(e)?c():f(`${t} er ikke oppgitt`);function ht(e){let t=e.mote?.stemmer;if(e.mote?.enstemmig)return c("Enstemmig");if(!t||!y(t.for)||!y(t.mot))return f("Antall stemmer for og mot er ikke oppgitt");let n=t.for+t.mot;if(n===0)return f("Ingen stemmer er avgitt");if(t.for*3<n*2)return f(`${t.for} av ${n} stemmer er under to tredeler`);let s=e.mote?.aksjer_representert;return y(s)&&y(t.aksjer_for)&&t.aksjer_for*3<s*2?f("Under to tredeler av den representerte aksjekapitalen"):c(`${t.for} av ${n} stemmer`)}var bn=[{id:"p-selskap",tittel:"Protokollen sier hvilket selskap som holder generalforsamling",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:P,sjekk:e=>S(e.mote?.selskap)&&/^\d{9}$/.test(String(e.mote?.orgnr??"").replace(/\s/g,""))?c():f("Selskapets navn og organisasjonsnummer m\xE5 st\xE5 i protokollen")},{id:"p-dato",tittel:"Protokollen er datert",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:P,sjekk:e=>/^\d{4}-\d{2}-\d{2}$/.test(e.mote?.dato??"")?c():f("Datoen for generalforsamlingen mangler")},{id:"p-form",tittel:"Det g\xE5r frem om generalforsamlingen er holdt som m\xF8te eller forenklet (\xA7 5-7)",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:P,sjekk:e=>["mote","forenklet"].includes(e.mote?.form)?c():f("Oppgi om saken er behandlet i m\xF8te eller forenklet")},{id:"p-representert",tittel:"M\xF8te: antall aksjer som var representert",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:P,sjekk:e=>e.mote?.form!=="mote"?O("Gjelder m\xF8te"):y(e.mote.aksjer_representert)&&e.mote.aksjer_representert>0?y(e.selskap?.antall_aksjer)&&e.mote.aksjer_representert>e.selskap.antall_aksjer?f("Flere aksjer representert enn selskapet har"):c(`${e.mote.aksjer_representert} aksjer`):f("Antall representerte aksjer mangler")},{id:"p-fortegnelse",tittel:"M\xF8te: fortegnelsen over aksjeeierne som m\xF8tte er tatt inn eller lagt ved",verifisert:"delvis",kilde:"Aksjeloven \xA7 5-16, jf. \xA7 5-13. Lest i utdrag fra lovdata.no (lovteksten fra 1997 og gjeldende tredje ledd).",url:$,sjekk:e=>e.mote?.form!=="mote"?O("Gjelder m\xF8te"):e.mote.fortegnelse===!0?c():f("Fortegnelsen over de m\xF8tende mangler")},{id:"p-utfall",tittel:"M\xF8te: utfallet av avstemningene g\xE5r frem",verifisert:"ja",kilde:"Aksjeloven \xA7 5-16, slik Lovdata gjengir kravet i \xABGeneralforsamlinger og \xE5rsm\xF8ter\xBB",url:"https://lovdata.no/artikkel/generalforsamlinger_og_arsmoter/91",sjekk:e=>e.mote?.form!=="mote"?O("Gjelder m\xF8te"):e.mote.enstemmig===!0||y(e.mote.stemmer?.for)&&y(e.mote.stemmer?.mot)?c():f("Stemmetall eller \xABenstemmig\xBB mangler")},{id:"p-innkalling",tittel:"M\xF8te: innkallingen er godkjent",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:P,sjekk:e=>e.mote?.form!=="mote"?O("Gjelder m\xF8te"):e.mote.innkalling_godkjent===!0?c():f("Protokollen m\xE5 vise at innkallingen ble godkjent")},{id:"p-signatur-mote",tittel:"M\xF8te: signert av m\xF8telederen og minst \xE9n annen valgt blant de som var til stede",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:P,sjekk:e=>e.mote?.form!=="mote"?O("Gjelder m\xF8te"):S(e.mote.moteleder)?S(e.mote.medundertegner)?e.mote.medundertegner===e.mote.moteleder?f("Medundertegner m\xE5 v\xE6re en annen enn m\xF8telederen"):c():f("Det m\xE5 velges \xE9n til \xE5 signere sammen med m\xF8telederen"):f("M\xF8teleder er ikke oppgitt")},{id:"p-deltakere",tittel:"Forenklet: fortegnelse over aksjeeierne som deltok",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:P,sjekk:e=>e.mote?.form!=="forenklet"?O("Gjelder forenklet behandling"):S(e.mote.deltakere)?c(`${e.mote.deltakere.length} deltok`):f("Listen over aksjeeiere som deltok mangler")},{id:"p-5-7",tittel:"Forenklet: protokollen sier at saken er behandlet etter aksjeloven \xA7 5-7",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap. Aksjeloven \xA7 5-7 a (lovvedtak 99, 2016\u20132017)",url:P,sjekk:e=>e.mote?.form!=="forenklet"?O("Gjelder forenklet behandling"):e.mote.behandlet_etter_5_7===!0?c():f("Protokollen m\xE5 si at saken er behandlet etter \xA7 5-7")},{id:"p-stemmetall",tittel:"Forenklet, flere aksjeeiere: antall avgitte stemmer, og for og imot",verifisert:"delvis",kilde:"Aksjeloven \xA7 5-7 a annet ledd (lovvedtak 99, 2016\u20132017). Ikke kontrollert mot gjeldende lovtekst.",url:$,sjekk:e=>e.mote?.form!=="forenklet"?O("Gjelder forenklet behandling"):(e.selskap?.antall_aksjeeiere??2)<=1?O("\xC9n aksjeeier"):y(e.mote.stemmer?.for)&&y(e.mote.stemmer?.mot)?c():f("Stemmetallene mangler")},{id:"p-signatur-forenklet",tittel:"Forenklet: datert og signert av styrets leder, eller av den generalforsamlingen utpeker",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:P,sjekk:e=>e.mote?.form!=="forenklet"?O("Gjelder forenklet behandling"):fe(e.mote.signert_av,"Hvem som signerer")},{id:"p-vedtak",tittel:"Sakene som ble behandlet og vedtakene er tatt inn",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Generalforsamling i aksjeselskap",url:P,sjekk:e=>S(e.vedtak)&&S(e.tekst)?c():f("Vedtaket eller protokollteksten mangler")}],yn=[{id:"k-forslag",tittel:"Styret har fremmet forslaget",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-3 (omtalt i Revisjon og Regnskap 6/2010). Ikke kontrollert mot gjeldende lovtekst.",url:$,sjekk:e=>e.vedtak?.styrets_forslag===!0?c():f("Generalforsamlingen kan ikke vedta kapitalforh\xF8yelse uten forslag fra styret")},{id:"k-belop",tittel:"Bel\xF8pet aksjekapitalen forh\xF8yes med",verifisert:"ja",kilde:"Aksjeloven \xA7 10-1 annet ledd nr. 1. Lest i utdrag av gjeldende lov p\xE5 lovdata.no.",url:$,sjekk:e=>y(e.vedtak?.belop)&&e.vedtak.belop>0?c(`${e.vedtak.belop} kr`):f("Forh\xF8yelsesbel\xF8pet mangler")},{id:"k-palydende",tittel:"Aksjenes p\xE5lydende",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-1 annet ledd nr. 2. Lest i utdrag av lovteksten fra 1997 p\xE5 lovdata.no, ikke i gjeldende versjon.",url:$,sjekk:e=>y(e.vedtak?.palydende)?y(e.selskap?.palydende)&&e.vedtak.palydende!==e.selskap.palydende&&e.vedtak.metode!=="okt_palydende"?f(`P\xE5lydende ${e.vedtak.palydende} avviker fra selskapets ${e.selskap.palydende}`):c():f("P\xE5lydende mangler")},{id:"k-regnestykke",tittel:"Bel\xF8p, antall nye aksjer og p\xE5lydende henger sammen",verifisert:"ja",kilde:"Regnekontroll i portalen (ikke et lovkrav i seg selv)",url:null,sjekk:e=>{let t=e.vedtak??{};return[t.belop,t.palydende,t.antall_nye_aksjer].every(y)?t.antall_nye_aksjer*t.palydende===t.belop?c(`${t.antall_nye_aksjer} \xD7 ${t.palydende} = ${t.belop}`):f(`${t.antall_nye_aksjer} \xD7 ${t.palydende} er ikke ${t.belop}`):f("Kan ikke kontrolleres f\xF8r bel\xF8p, p\xE5lydende og antall er oppgitt")}},{id:"k-kurs",tittel:"Bel\xF8pet som skal betales for hver aksje (tegningskurs), ikke under p\xE5lydende",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-1. Tegningskurs bekreftet i Altinns eksempelprotokoll. Forbudet mot underkurs er ikke sl\xE5tt opp.",url:$,sjekk:e=>y(e.vedtak?.tegningskurs)?y(e.vedtak.palydende)&&e.vedtak.tegningskurs<e.vedtak.palydende?f("Tegningskursen er lavere enn p\xE5lydende"):c(`${e.vedtak.tegningskurs} kr per aksje`):f("Tegningskurs mangler")},{id:"k-tegnere",tittel:"Hvem som kan tegne de nye aksjene: aksjeeierne eller bestemte navngitte personer",verifisert:"ja",kilde:"Aksjeloven \xA7 10-1 f\xF8rste ledd. Lest i utdrag av gjeldende lov p\xE5 lovdata.no.",url:$,sjekk:e=>{let t=e.vedtak?.tegnere;if(!S(t))return f("Tegnerne er ikke oppgitt");if(t.some(s=>!S(s.navn)||!y(s.antall)))return f("Hver tegner m\xE5 ha navn og antall aksjer");let n=t.reduce((s,l)=>s+l.antall,0);return y(e.vedtak.antall_nye_aksjer)&&n!==e.vedtak.antall_nye_aksjer?f(`Tegnerne har ${n} aksjer, vedtaket gjelder ${e.vedtak.antall_nye_aksjer}`):c()}},{id:"k-fortrinnsrett",tittel:"Aksjeeiernes fortrinnsrett: brukt, eller fraveket med begrunnelse",verifisert:"nei",kilde:"Aksjeloven \xA7 10-4 og \xA7 10-5. Ikke sl\xE5tt opp.",url:$,sjekk:e=>e.vedtak?.fortrinnsrett==="brukes"?c("Fortrinnsretten brukes"):e.vedtak?.fortrinnsrett==="fravikes"?S(e.vedtak.fortrinnsrett_begrunnelse)?c("Fraveket, med begrunnelse"):f("Fravikelsen er ikke begrunnet"):f("Det g\xE5r ikke frem hva som gjelder for fortrinnsretten")},{id:"k-tegningsfrist",tittel:"Frist for \xE5 tegne aksjene",verifisert:"nei",kilde:"Aksjeloven \xA7 10-1. Ikke sl\xE5tt opp.",url:$,sjekk:e=>fe(e.vedtak?.tegningsfrist,"Tegningsfristen")},{id:"k-tegning",tittel:"Tegning i protokollen eller p\xE5 s\xE6rskilt tegningsblankett",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-7 f\xF8rste ledd, slik den er gjengitt i Altinns eksempelprotokoll.",url:$,sjekk:e=>["protokoll","blankett"].includes(e.vedtak?.tegningsmate)?c():f("Oppgi om aksjene tegnes i protokollen eller p\xE5 blankett")},{id:"k-innbetaling",tittel:"Tid og sted for oppgj\xF8r av aksjeinnskuddet",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-1 annet ledd. Lest i utdrag av lovteksten fra 1997 p\xE5 lovdata.no, og i Altinns eksempelprotokoll.",url:$,sjekk:e=>S(e.vedtak?.innbetalingsfrist)?S(e.vedtak?.innbetaling_til)?S(e.mote?.dato)&&e.vedtak.innbetalingsfrist>bt(e.mote.dato)?f("Innbetalingsfristen er senere enn fristen for \xE5 melde forh\xF8yelsen"):c():f("Det er ikke oppgitt hvor innskuddet skal betales (konto)"):f("Innbetalingsfristen mangler")},{id:"k-utbytte",tittel:"Fra hvilket regnskaps\xE5r de nye aksjene gir rett til utbytte",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-1 annet ledd. Lest i utdrag av lovteksten fra 1997 p\xE5 lovdata.no, og i Altinns eksempelprotokoll.",url:$,sjekk:e=>fe(e.vedtak?.utbytte_fra,"Utbytterett for de nye aksjene")},{id:"k-tingsinnskudd",tittel:"Innskudd i annet enn penger: redegj\xF8relse, bekreftet av revisor",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-2. Br\xF8nn\xF8ysundregistrene: Aksjekapital (revisor m\xE5 bekrefte tingsinnskudd).",url:vt,sjekk:e=>e.vedtak?.innskudd!=="ting"?O("Innskudd i penger"):e.vedtak.redegjorelse===!0&&e.vedtak.revisor_bekrefter===!0?c():f("Tingsinnskudd krever redegj\xF8relse og bekreftelse fra revisor")},{id:"k-bekreftelse",tittel:"Innbetalingen skal bekreftes av revisor, bank, advokat eller regnskapsf\xF8rer",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Aksjekapital",url:vt,sjekk:e=>["revisor","bank","advokat","regnskapsforer"].includes(e.vedtak?.bekreftes_av)?e.vedtak.innskudd==="ting"&&e.vedtak.bekreftes_av!=="revisor"?f("Tingsinnskudd m\xE5 bekreftes av revisor"):c():f("Det er ikke oppgitt hvem som skal bekrefte innbetalingen")},{id:"k-vedtekter",tittel:"Vedtektenes bestemmelse om aksjekapital endres tilsvarende",verifisert:"nei",kilde:"Aksjeloven \xA7 2-2 og \xA7 10-1. Ikke sl\xE5tt opp.",url:$,sjekk:e=>{let t=e.vedtak?.ny_aksjekapital;return y(t)?y(e.selskap?.aksjekapital)&&y(e.vedtak.belop)&&t!==e.selskap.aksjekapital+e.vedtak.belop?f(`Ny aksjekapital skal v\xE6re ${e.selskap.aksjekapital+e.vedtak.belop} kr`):c(`${t} kr`):f("Ny aksjekapital i vedtektene er ikke oppgitt")}},{id:"k-flertall",tittel:"Vedtatt med flertall som for vedtektsendring (to tredeler)",verifisert:"delvis",kilde:"Aksjeloven \xA7 10-1 og \xA7 5-18. To tredels flertall etter \xA7 5-18 er bekreftet i H\xF8yesteretts dom i sak 2012/518; at \xA7 10-1 krever samme flertall er ikke sl\xE5tt opp.",url:$,sjekk:ht}],jn=[{id:"s-helt-styre",tittel:"Hele styret slik det er etter valget, ogs\xE5 varamedlemmer",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap",url:ke,sjekk:e=>{let t=e.vedtak?.nytt_styre;return S(t)?t.every(n=>S(n.navn)&&["leder","medlem","vara"].includes(n.rolle))?c(`${t.length} personer`):f("Hvert medlem m\xE5 ha navn og rolle"):f("Styret etter valget er ikke listet")}},{id:"s-leder",tittel:"Styret har medlemmer, og \xE9n leder n\xE5r det er flere",verifisert:"nei",kilde:"Aksjeloven \xA7 6-1. Ikke sl\xE5tt opp.",url:$,sjekk:e=>{let t=(e.vedtak?.nytt_styre??[]).filter(s=>s.rolle!=="vara"),n=t.filter(s=>s.rolle==="leder").length;return t.length?n>1?f("Styret kan bare ha \xE9n leder"):t.length>1&&n===0?f("Styret har flere medlemmer, men ingen leder"):c():f("Styret har ingen medlemmer")}},{id:"s-vedtekter",tittel:"Antall styremedlemmer er innenfor vedtektene",verifisert:"ja",kilde:"Selskapets egne vedtekter (kontroll i portalen)",url:null,sjekk:e=>{let t=(e.vedtak?.nytt_styre??[]).filter(s=>s.rolle!=="vara").length,n=e.selskap?.vedtekter;return!y(n?.styre_min)&&!y(n?.styre_max)?O("Vedtektene angir ikke antall"):y(n.styre_min)&&t<n.styre_min||y(n.styre_max)&&t>n.styre_max?f(`Vedtektene sier ${n.styre_min??""}\u2013${n.styre_max??""} medlemmer, valgt er ${t}`):c()}},{id:"s-valgt-av",tittel:"Styremedlemmene er valgt av generalforsamlingen",verifisert:"delvis",kilde:"Aksjeloven \xA7 6-3 (omtalt i Revisjon og Regnskap 3/2019). Ansattvalgte dokumenteres s\xE6rskilt, jf. Br\xF8nn\xF8ysundregistrene.",url:ke,sjekk:e=>e.vedtak?.valgt_av==="generalforsamling"?c():f("Det g\xE5r ikke frem at generalforsamlingen har valgt styret")},{id:"s-samtykke",tittel:"Nye styremedlemmer og varamedlemmer har sagt ja til vervet og signerer meldingen",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap",url:ke,sjekk:e=>{let t=(e.vedtak?.nytt_styre??[]).filter(n=>n.ny&&n.samtykke!==!0).map(n=>n.navn);return t.length?f(`Mangler samtykke fra ${t.join(", ")}`):c()}},{id:"s-fodselsnummer",tittel:"F\xF8dselsnummer eller d-nummer for alle som meldes",verifisert:"delvis",kilde:"Kreves i Samordnet registermelding. Bekreftet for foreninger hos Br\xF8nn\xF8ysundregistrene, ikke s\xE6rskilt for aksjeselskap.",url:ke,sjekk:e=>{let t=(e.vedtak?.nytt_styre??[]).filter(n=>n.har_fodselsnummer!==!0).map(n=>n.navn);return t.length?f(`Mangler f\xF8dselsnummer for ${t.join(", ")}`):c()}},{id:"s-tjenestetid",tittel:"Tjenestetid: to \xE5r hvis ikke vedtektene sier noe annet",verifisert:"delvis",kilde:"Aksjeloven \xA7 6-6 f\xF8rste ledd (lovvedtak 99, 2016\u20132017). Ikke kontrollert mot gjeldende lovtekst.",url:$,sjekk:e=>S(e.vedtak?.tjenestetid)?c(String(e.vedtak.tjenestetid)):c("Ikke oppgitt: lovens to \xE5r gjelder hvis vedtektene ikke sier noe annet")},{id:"s-kjonn",tittel:"Krav til kj\xF8nnssammensetning i styret (gjelder st\xF8rre selskaper)",verifisert:"nei",kilde:"Aksjeloven \xA7 6-11 a. Tersklene og innfasingen er ikke sl\xE5tt opp. Portalen kan ikke avgj\xF8re om kravet gjelder.",url:$,sjekk:e=>e.selskap?.omfattet_av_kjonnskrav===!1?O("Selskapet er oppgitt \xE5 ikke v\xE6re omfattet"):f("Det er ikke avklart om selskapet er omfattet av kravet")},{id:"s-vedlegg",tittel:"Generalforsamlingsprotokollen legges ved meldingen",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap",url:ke,sjekk:()=>c("Portalen legger ved protokollen")}],$n=[{id:"v-endringer",tittel:"Hvilke bestemmelser som endres, med ny ordlyd",verifisert:"ja",kilde:"Br\xF8nn\xF8ysundregistrene: protokollen skal vise sakene og vedtakene",url:P,sjekk:e=>{let t=e.vedtak?.endringer;return S(t)?t.every(n=>S(n.paragraf)&&S(n.ny_tekst))?c(`${t.length} ${t.length===1?"endring":"endringer"}`):f("Hver endring m\xE5 ha paragraf og ny ordlyd"):f("Ingen endringer er oppgitt")}},{id:"v-innkalling",tittel:"Forslaget var gjengitt i innkallingen",verifisert:"delvis",kilde:"Aksjeloven \xA7 5-10. Bekreftet i sekund\xE6rkilde, ikke mot lovteksten.",url:$,sjekk:e=>e.mote?.form==="forenklet"?O("Forenklet behandling: ingen innkalling"):e.vedtak?.forslag_i_innkalling===!0?c():f("Forslaget til vedtektsendring m\xE5 v\xE6re gjengitt i innkallingen")},{id:"v-flertall",tittel:"Vedtatt med to tredels flertall",verifisert:"delvis",kilde:"Aksjeloven \xA7 5-18 f\xF8rste ledd, bekreftet i H\xF8yesteretts dom i sak 2012/518. S\xE6rregler om strengere flertall (\xA7 5-19, \xA7 5-20) er ikke kontrollert.",url:$,sjekk:ht},{id:"v-navn",tittel:"Vedtektene angir foretaksnavn, med \xABAS\xBB eller \xABaksjeselskap\xBB",verifisert:"delvis",kilde:"Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 1 (Innst. 347 L, 2012\u20132013). Kravet til betegnelsen AS er ikke sl\xE5tt opp.",url:$,sjekk:e=>{let t=e.vedtak?.nye_vedtekter?.foretaksnavn;return S(t)?/(^|\s)(AS|aksjeselskap)$/i.test(t.trim())?c(t):f("Foretaksnavnet m\xE5 inneholde AS eller aksjeselskap"):f("Foretaksnavn mangler i vedtektene")}},{id:"v-kommune",tittel:"Vedtektene angir kommunen der selskapet har forretningskontor",verifisert:"delvis",kilde:"Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 2 (Innst. 347 L, 2012\u20132013)",url:$,sjekk:e=>fe(e.vedtak?.nye_vedtekter?.kommune,"Forretningskommune")},{id:"v-virksomhet",tittel:"Vedtektene angir selskapets virksomhet",verifisert:"delvis",kilde:"Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 3 (Innst. 347 L, 2012\u20132013)",url:$,sjekk:e=>fe(e.vedtak?.nye_vedtekter?.virksomhet,"Virksomhet")},{id:"v-kapital",tittel:"Vedtektene angir aksjekapitalen, og den stemmer med registeret",verifisert:"delvis",kilde:"Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 4 (Innst. 347 L, 2012\u20132013)",url:$,sjekk:e=>{let t=e.vedtak?.nye_vedtekter?.aksjekapital;return y(t)?t<3e4?f("Aksjekapitalen m\xE5 v\xE6re minst 30 000 kr"):y(e.selskap?.aksjekapital)&&t!==e.selskap.aksjekapital?f(`Vedtektene sier ${t} kr, registeret ${e.selskap.aksjekapital} kr. Endring av aksjekapital m\xE5 gj\xF8res som kapitalforh\xF8yelse eller -nedsettelse.`):c(`${t} kr`):f("Aksjekapital mangler i vedtektene")}},{id:"v-palydende",tittel:"Vedtektene angir aksjenes p\xE5lydende",verifisert:"nei",kilde:"Aksjeloven \xA7 2-2 f\xF8rste ledd nr. 5. Sto i loven fra 1997; ikke kontrollert om kravet fortsatt gjelder.",url:$,sjekk:e=>{let t=e.vedtak?.nye_vedtekter;return y(t?.palydende)?y(t.aksjekapital)&&y(e.selskap?.antall_aksjer)&&t.palydende*e.selskap.antall_aksjer!==t.aksjekapital?f("P\xE5lydende ganger antall aksjer gir ikke aksjekapitalen"):c():f("P\xE5lydende mangler i vedtektene")}},{id:"v-vedlegg",tittel:"Oppdaterte vedtekter og generalforsamlingsprotokollen legges ved meldingen",verifisert:"delvis",kilde:"Br\xF8nn\xF8ysundregistrene: Endre opplysninger for et aksjeselskap (uttrykkelig for navneendring)",url:ke,sjekk:e=>S(e.vedtak?.nye_vedtekter)?c("Portalen legger ved begge"):f("Fullstendige nye vedtekter mangler")}],wn={kapitalforhoyelse:yn,styreendring:jn,vedtektsendring:$n};function bt(e){let[t,n,s]=e.split("-").map(Number),l=new Date(Date.UTC(t,n+3,0)).getUTCDate();return new Date(Date.UTC(t,n-1+3,Math.min(s,l))).toISOString().slice(0,10)}function yt(e){let t=wn[e?.type];if(!t)throw new Error(`Ukjent dokumenttype: ${e?.type}`);let n=[...bn,...t].map(a=>{let i;try{i=a.sjekk(e)}catch{i=f("Kunne ikke kontrolleres: utkastet har feil form")}return{id:a.id,tittel:a.tittel,status:i.status,detalj:i.detalj??"",kilde:a.kilde,url:a.url,verifisert:a.verifisert}}),s=n.filter(a=>a.status!=="ikke_aktuelt"),l=s.filter(a=>a.status==="mangler");return{type:e.type,resultat:n,antall:{krav:s.length,oppfylt:s.length-l.length,mangler:l.length,uverifiserte:s.filter(a=>a.verifisert!=="ja").length},alle_oppfylt:l.length===0,kan_loves_godkjent:!1,frister:e.type==="kapitalforhoyelse"&&/^\d{4}-\d{2}-\d{2}$/.test(e.mote?.dato??"")?[{hva:"Melding til Foretaksregisteret",dato:bt(e.mote.dato),kilde:"Aksjeloven \xA7 10-9 (tre m\xE5neder). Meldes den ikke innen fristen, kan forh\xF8yelsen ikke registreres, og tegningene er ikke lenger bindende."}]:[]}}var xn=["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],Fe=e=>{let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e??"");return t?`${Number(t[3])}. ${xn[Number(t[2])-1]} ${t[1]}`:null},J=e=>Number.isFinite(e)?`${String(Math.round(e)).replace(/\B(?=(\d{3})+(?!\d))/g," ")} kr`:null,Ln=e=>/^\d{9}$/.test(e??"")?`${e.slice(0,3)} ${e.slice(3,6)} ${e.slice(6)}`:null,Sn={revisor:"revisor",bank:"en finansinstitusjon",advokat:"en advokat",regnskapsforer:"en autorisert regnskapsf\xF8rer"};function jt(e){let t=e?.mote??{},n=e?.vedtak??{},s=e?.selskap??{},l=[],a=(o,d)=>o==null||o===""?(l.push(d),`[mangler: ${d}]`):o,i=(n.tegnere??[]).filter(o=>o?.navn),g=Number.isFinite(n.tegningskurs)&&Number.isFinite(n.palydende)?n.tegningskurs-n.palydende:null,k=Number.isFinite(n.tegningskurs)&&Number.isFinite(n.antall_nye_aksjer)?n.tegningskurs*n.antall_nye_aksjer:null,p=Number.isFinite(s.antall_aksjer)&&Number.isFinite(n.antall_nye_aksjer)?s.antall_aksjer+n.antall_nye_aksjer:null,u=n.fortrinnsrett==="brukes"?"Aksjeeierne har fortrinnsrett til de nye aksjene i samme forhold som de fra f\xF8r eier aksjer i selskapet.":n.fortrinnsrett==="fravikes"?`Aksjeeiernes fortrinnsrett etter aksjeloven \xA7 10-4 fravikes. Begrunnelse: ${a(n.fortrinnsrett_begrunnelse,"begrunnelse for \xE5 fravike fortrinnsretten")}`:a(null,"om fortrinnsretten brukes eller fravikes");return{tekst:["PROTOKOLL FRA GENERALFORSAMLING",`${a(t.selskap,"selskapets navn")}, org.nr. ${a(Ln(t.orgnr),"organisasjonsnummer")}`,"",`Den ${a(Fe(t.dato),"dato for beslutningen")} ble det truffet beslutning av generalforsamlingen uten m\xF8te, etter reglene om forenklet generalforsamling i aksjeloven \xA7 5-7.`,"",`F\xF8lgende aksjeeiere deltok i behandlingen: ${a((t.deltakere??[]).join(", "),"aksjeeiere som deltok")}.`,"Alle aksjeeierne har f\xE5tt mulighet til \xE5 delta, og ingen har krevd at saken behandles i m\xF8te.","","Sak: Forh\xF8yelse av aksjekapitalen ved nytegning av aksjer","",n.styrets_forslag?"Styret har fremmet forslag om kapitalforh\xF8yelse.":a(null,"styrets forslag om kapitalforh\xF8yelse"),"","Generalforsamlingen traff f\xF8lgende vedtak:","",`1. Aksjekapitalen forh\xF8yes med ${a(J(n.belop),"bel\xF8pet aksjekapitalen forh\xF8yes med")}, fra ${a(J(s.aksjekapital),"aksjekapital f\xF8r forh\xF8yelsen")} til ${a(J(n.ny_aksjekapital),"ny aksjekapital")}, ved utstedelse av ${a(n.antall_nye_aksjer,"antall nye aksjer")} nye aksjer.`,`2. Aksjenes p\xE5lydende er ${a(J(n.palydende),"p\xE5lydende")}.`,`3. Det skal betales ${a(J(n.tegningskurs),"tegningskurs")} for hver aksje${g>0?`, hvorav ${J(g)} er overkurs`:""}. Samlet innskudd er ${a(J(k),"samlet innskudd")}.`,`4. De nye aksjene tegnes av: ${a(i.map(o=>`${o.navn}${Number.isFinite(o.antall)?` (${o.antall} aksjer)`:""}`).join(", "),"hvem som tegner aksjene")}.`,`5. ${u}`,`6. Aksjene tegnes i denne protokollen innen ${a(Fe(n.tegningsfrist),"tegningsfrist")}.`,`7. Innskuddet gj\xF8res opp i penger og betales til ${a(n.innbetaling_til,"konto innskuddet betales til")} innen ${a(Fe(n.innbetalingsfrist),"innbetalingsfrist")}.`,`8. De nye aksjene gir rett til utbytte fra og med regnskaps\xE5ret ${a(n.utbytte_fra,"fra hvilket regnskaps\xE5r aksjene gir rett til utbytte")}.`,`9. Vedtektenes bestemmelse om aksjekapitalen endres til: \xABSelskapets aksjekapital er ${a(J(n.ny_aksjekapital),"ny aksjekapital")}, fordelt p\xE5 ${a(p,"antall aksjer etter forh\xF8yelsen")} aksjer, hver p\xE5lydende ${a(J(n.palydende),"p\xE5lydende")}.\xBB`,"",t.enstemmig?"Vedtaket var enstemmig.":a(null,"stemmetall for vedtaket"),"",`At innskuddet er mottatt, skal bekreftes av ${a(Sn[n.bekreftes_av],"hvem som bekrefter innbetalingen")} f\xF8r kapitalforh\xF8yelsen meldes til Foretaksregisteret.`,"","Tegning av aksjer",...i.length?i.map(o=>`${o.navn} tegner ${Number.isFinite(o.antall)?o.antall:"[mangler: antall]"} aksjer p\xE5 vilk\xE5rene over.   Signatur: ____________________`):[a(null,"tegnernes signatur")],"",`Protokollen signeres av: ${a(t.signert_av,"hvem som signerer protokollen")}`,"Dato og signatur: ____________________"].join(`
`),mangler:[...new Set(l)]}}var An=["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],wt=e=>{let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e??"");return t?new Date(Date.UTC(+t[1],+t[2]-1,+t[3])):null},Dn=e=>e.toISOString().slice(0,10),_e=e=>{let t=wt(e);return t?`${t.getUTCDate()}. ${An[t.getUTCMonth()]} ${t.getUTCFullYear()}`:null},ce=e=>Number.isFinite(e)?`${e<0?"\u2212":""}${String(Math.abs(Math.round(e))).replace(/\B(?=(\d{3})+(?!\d))/g," ")} kr`:null,$t=e=>/^\d{9}$/.test(e??"")?`${e.slice(0,3)} ${e.slice(3,6)} ${e.slice(6)}`:null;function xt({selskap:e={},roller:t=[],eiere:n=[],ar:s,mote:l={},sak:a={},idag:i=null}={}){let g=()=>{let j=[];return{mangler:j,felt:(D,X)=>D==null||D===""?(j.push(X),`[mangler: ${X}]`):D}},k=t.find(j=>j.type==="styreleder")?.navn??null,p=t.some(j=>j.type==="revisor"),u=t.find(j=>j.type==="revisor")?.navn??null,m=n.reduce((j,D)=>j+(Number(D.antall)||0),0),o=wt(l.dato),d=[],_=o?Dn(new Date(o.getTime()-7*864e5)):null;o&&Number.isInteger(s)&&(l.dato>`${s+1}-06-30`&&d.push(`M\xF8tedatoen er etter 30. juni ${s+1}, som er fristen for ordin\xE6r generalforsamling for regnskaps\xE5ret ${s}.`),l.dato<=`${s}-12-31`&&d.push(`M\xF8tedatoen er f\xF8r regnskaps\xE5ret ${s} er avsluttet.`)),_&&i&&i>_&&d.push(`Innkallingen skulle v\xE6rt sendt senest ${_e(_)} for \xE5 rekke en ukes varsel.`),e.antall_aksjer!=null&&m!==Number(e.antall_aksjer)&&d.push(`Aksjeeierboken viser ${m} aksjer, mens selskapet har ${e.antall_aksjer} registrert. Rett dette f\xF8r protokollen brukes.`),Number.isFinite(a.utbytte)&&Number.isFinite(a.arsresultat)&&a.utbytte>0&&a.arsresultat<=0&&d.push("Det foresl\xE5s utbytte selv om \xE5rsresultatet ikke er positivt. Styret m\xE5 vurdere om selskapet har fri egenkapital og forsvarlig likviditet.");let v=["\xC5pning av m\xF8tet og opptak av fortegnelse over aksjeeiere som m\xF8ter","Valg av m\xF8teleder og en person til \xE5 undertegne protokollen sammen med m\xF8teleder","Godkjenning av innkalling og dagsorden",`Godkjenning av \xE5rsregnskapet for ${Number.isInteger(s)?s:"[mangler: regnskaps\xE5r]"}, herunder disponering av \xE5rsresultatet`,...p?["Godkjenning av revisors godtgj\xF8relse"]:[]],h=g(),q=["INNKALLING TIL ORDIN\xC6R GENERALFORSAMLING",`${h.felt(e.navn,"selskapets navn")}, org.nr. ${h.felt($t(e.orgnr),"organisasjonsnummer")}`,"",`Styret innkaller til ordin\xE6r generalforsamling ${h.felt(_e(l.dato),"m\xF8tedato")} kl. ${h.felt(l.klokkeslett,"klokkeslett")}.`,`Sted: ${h.felt(l.sted,"m\xF8tested")}`,"","Til behandling foreligger:",...v.map((j,D)=>`${D+1}. ${j}`),"",`Styrets forslag til vedtak i sak 4: \xC5rsregnskapet for ${h.felt(Number.isInteger(s)?s:null,"regnskaps\xE5r")} godkjennes. \xC5rsresultatet p\xE5 ${h.felt(ce(a.arsresultat),"\xE5rsresultat")} disponeres slik: ${Number.isFinite(a.utbytte)&&a.utbytte>0?`utbytte ${ce(a.utbytte)}, resten overf\xF8res annen egenkapital`:Number.isFinite(a.utbytte)?"overf\xF8res annen egenkapital. Det deles ikke ut utbytte":h.felt(null,"forslag til utbytte")}.`,"","\xC5rsregnskapet f\xF8lger vedlagt.","Aksjeeiere som ikke kan m\xF8te, kan la seg representere ved fullmektig med skriftlig og datert fullmakt.","",`${h.felt(l.innkalt_dato?_e(l.innkalt_dato):null,"dato for innkallingen")}`,`For styret i ${h.felt(e.navn,"selskapets navn")}`,`${h.felt(k,"styreleder")}, styreleder`];h.mangler.length===0&&_&&l.innkalt_dato>_&&d.push(`Innkallingen er datert ${_e(l.innkalt_dato)}, som er mindre enn en uke f\xF8r m\xF8tet.`);let b=g(),Q=n.length?n.map(j=>`   ${j.navn}: ${j.antall} aksjer`):[`   ${b.felt(null,"aksjeeiere i aksjeeierboken")}`],le=["PROTOKOLL FRA ORDIN\xC6R GENERALFORSAMLING",`${b.felt(e.navn,"selskapets navn")}, org.nr. ${b.felt($t(e.orgnr),"organisasjonsnummer")}`,"",`Ordin\xE6r generalforsamling ble holdt ${b.felt(_e(l.dato),"m\xF8tedato")} kl. ${b.felt(l.klokkeslett,"klokkeslett")}. Sted: ${b.felt(l.sted,"m\xF8tested")}.`,"","1. \xC5pning og fortegnelse over aksjeeiere",`M\xF8tet ble \xE5pnet av ${b.felt(l.apnet_av??k,"hvem som \xE5pnet m\xF8tet")}. F\xF8lgende aksjeeiere var til stede eller representert:`,...Q,n.length?`Til sammen var ${m} av ${b.felt(e.antall_aksjer,"antall aksjer i selskapet")} aksjer representert. Fortegnelsen forutsetter at alle aksjeeierne m\xF8tte. Rett den hvis noen var frav\xE6rende.`:"","","2. Valg av m\xF8teleder og medundertegner",`${b.felt(l.moteleder,"m\xF8teleder")} ble valgt til m\xF8teleder. ${b.felt(l.medundertegner,"person til \xE5 undertegne protokollen sammen med m\xF8teleder")} ble valgt til \xE5 undertegne protokollen sammen med m\xF8teleder.`,"","3. Godkjenning av innkalling og dagsorden","Innkalling og dagsorden ble godkjent.","",`4. Godkjenning av \xE5rsregnskapet for ${b.felt(Number.isInteger(s)?s:null,"regnskaps\xE5r")}`,`\xC5rsregnskapet for ${Number.isInteger(s)?s:"[mangler: regnskaps\xE5r]"} ble godkjent. \xC5rsresultatet p\xE5 ${b.felt(ce(a.arsresultat),"\xE5rsresultat")} disponeres slik: ${Number.isFinite(a.utbytte)&&a.utbytte>0?`utbytte ${ce(a.utbytte)}${m?` (${ce(a.utbytte/m)} per aksje)`:""}, resten overf\xF8res annen egenkapital.`:Number.isFinite(a.utbytte)?"overf\xF8res annen egenkapital. Det deles ikke ut utbytte.":b.felt(null,"vedtak om utbytte")}`,...p?["","5. Godkjenning av revisors godtgj\xF8relse",`Godtgj\xF8relsen til ${u??"revisor"} ble godkjent etter regning.`]:[],"",a.enstemmig?"Alle vedtak var enstemmige.":b.felt(null,"stemmetall for vedtakene"),"","Det var ikke flere saker til behandling. M\xF8tet ble hevet.","",`M\xF8teleder: ${b.felt(l.moteleder,"m\xF8teleder")}   Signatur: ____________________`,`Medundertegner: ${b.felt(l.medundertegner,"person til \xE5 undertegne protokollen sammen med m\xF8teleder")}   Signatur: ____________________`].filter((j,D,X)=>!(j===""&&X[D-1]===""));return{saker:v,varsler:d,siste_innkalling:_,innkalling:{tekst:q.join(`
`),mangler:[...new Set(h.mangler)]},protokoll:{tekst:le.join(`
`),mangler:[...new Set(b.mangler)]}}}var In={LEDE:"styreleder",DAGL:"daglig_leder",NEST:"styremedlem",MEDL:"styremedlem",VARA:"varamedlem",REVI:"revisor",REGN:"regnskapsforer"};function Lt(e){if(!e||!e.organisasjonsnummer)throw new Error("Svaret fra Enhetsregisteret mangler organisasjonsnummer");let t=e.kapital??{};return{orgnr:e.organisasjonsnummer,navn:e.navn,organisasjonsform:e.organisasjonsform?.kode??null,aksjekapital:t.belop!=null?Number(t.belop):null,antall_aksjer:t.antallAksjer!=null?Number(t.antallAksjer):null,vedtektsdato:e.vedtektsdato??null,stiftelsesdato:e.stiftelsesdato??null,siste_arsregnskap:e.sisteInnsendteAarsregnskap!=null?Number(e.sisteInnsendteAarsregnskap):null,konkurs:!!e.konkurs,under_avvikling:!!(e.underAvvikling||e.underTvangsavviklingEllerTvangsopplosning),slettet:!!e.slettedato}}function St(e){let t=[];for(let n of e?.rollegrupper??[])for(let s of n.roller??[]){let l=In[s.type?.kode];if(!(!l||s.fratraadt||s.avregistrert)){if(s.person){if(s.person.erDoed)continue;let a=s.person.navn??{},i=[a.fornavn,a.mellomnavn,a.etternavn].filter(Boolean).join(" ");t.push({type:l,navn:i,fodselsdato:s.person.fodselsdato??null})}else if(s.enhet){let a=Array.isArray(s.enhet.navn)?s.enhet.navn.join(" "):s.enhet.navn;t.push({type:l,enhet_orgnr:s.enhet.organisasjonsnummer,enhet_navn:a})}}}return t}var I=class extends Error{constructor(t,n){super(t),this.name="BankidFeil",this.kode=n}},Fn={bankid:"urn:grn:authn:no:bankid",biometri:"urn:grn:authn:no:bankid:substantial"},Dt=e=>btoa(String.fromCharCode(...new Uint8Array(e))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Te=e=>Uint8Array.from(atob(e.replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(e.length/4)*4,"=")),t=>t.charCodeAt(0)),At=e=>new TextDecoder().decode(e);function Ee(e=32,t=globalThis.crypto){return Dt(t.getRandomValues(new Uint8Array(e)))}async function Tn(e,t=globalThis.crypto){return Dt(await t.subtle.digest("SHA-256",new TextEncoder().encode(e)))}function It({domene:e,klientId:t,redirect:n,hent:s=globalThis.fetch,krypto:l=globalThis.crypto,na:a=()=>Date.now()}){if(!/^[a-z0-9.-]+$/.test(e??""))throw new I("Ugyldig domene","oppsett");if(!t||!n)throw new I("Klient-ID og returadresse m\xE5 v\xE6re satt","oppsett");let i=`https://${e}`,g=null,k=null,p=async(m,o)=>{let d=await s(m,o),_=await d.json().catch(()=>null);if(!d.ok)throw new I(_?.error_description??_?.error??`Feil fra innloggingstjenesten (${d.status})`,_?.error??"tjeneste");return _},u=async()=>{if(!g){g=await p(`${i}/.well-known/openid-configuration`);for(let m of["authorization_endpoint","token_endpoint","jwks_uri"])if(new URL(g[m]).host!==e)throw g=null,new I(`Uventet adresse for ${m}`,"oppsett")}return g};return{async start({acr:m=Fn.bankid}={}){let o=await u(),d={verifiserer:Ee(48,l),state:Ee(16,l),nonce:Ee(16,l)},_=new URL(o.authorization_endpoint);for(let[v,h]of Object.entries({response_type:"code",response_mode:"query",client_id:t,redirect_uri:n,scope:"openid",acr_values:m,state:d.state,nonce:d.nonce,code_challenge:await Tn(d.verifiserer,l),code_challenge_method:"S256"}))_.searchParams.set(v,h);return{url:_.href,husk:d}},async fullfor({sok:m,husk:o}){let d=new URLSearchParams(m);if(d.get("error"))throw new I(d.get("error_description")??d.get("error"),d.get("error"));if(!o?.state||d.get("state")!==o.state)throw new I("Innloggingen h\xF8rer ikke til denne nettleser\xF8kten","state");if(!d.get("code"))throw new I("Mangler kode fra innloggingstjenesten","kode");let _=await u(),v=await p(_.token_endpoint,{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({grant_type:"authorization_code",code:d.get("code"),redirect_uri:n,client_id:t,code_verifier:o.verifiserer})});if(!v?.id_token)throw new I("Fikk ikke ID-token","token");return this.kontroller(v.id_token,o.nonce)},async kontroller(m,o){let d=String(m).split(".");if(d.length!==3)throw new I("ID-tokenet har feil form","token");let _,v;try{_=JSON.parse(At(Te(d[0]))),v=JSON.parse(At(Te(d[1])))}catch{throw new I("ID-tokenet kan ikke leses","token")}if(_.alg!=="RS256")throw new I("ID-tokenet er signert med en algoritme vi ikke godtar","signatur");let h=await u(),q=async()=>(k??=(await p(h.jwks_uri)).keys??[]).find(D=>D.kid===_.kid&&D.kty==="RSA"),b=await q();if(b||(k=null,b=await q()),!b)throw new I("Fant ikke n\xF8kkelen ID-tokenet er signert med","signatur");let Q=await l.subtle.importKey("jwk",{kty:b.kty,n:b.n,e:b.e,alg:"RS256",ext:!0},{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},!1,["verify"]);if(!await l.subtle.verify("RSASSA-PKCS1-v1_5",Q,Te(d[2]),new TextEncoder().encode(`${d[0]}.${d[1]}`)))throw new I("Signaturen p\xE5 ID-tokenet stemmer ikke","signatur");if(v.iss!==h.issuer||h.issuer!==i)throw new I("ID-tokenet kommer fra feil utsteder","utsteder");if(![].concat(v.aud).includes(t))throw new I("ID-tokenet er utstedt til en annen applikasjon","mottaker");if(!o||v.nonce!==o)throw new I("ID-tokenet h\xF8rer ikke til denne innloggingen","nonce");let j=a()/1e3;if(!(v.exp>j-60))throw new I("ID-tokenet er utl\xF8pt","utlopt");if(v.nbf&&v.nbf>j+60)throw new I("ID-tokenet er ikke gyldig enn\xE5","utlopt");return En(v)}}}function En(e){let t=e.birthdate??e.dateofbirth??null;return{id:e.uniqueuserid??e.sub??null,navn:e.name??[e.given_name,e.family_name].filter(Boolean).join(" ")??null,fodselsdato:/^\d{4}-\d{2}-\d{2}$/.test(t??"")?t:null,niva:e.acr??e.authenticationtype??null,land:e.country??null}}var qn={for_utbytte:{belop:"p_belop_per_aksje"},gi_fullmakt:{orgnr:"p_byra_orgnr"}},Nn=(e,t={})=>Object.fromEntries((be[e]?.args??[]).map(n=>[qn[e]?.[n]??`p_${n}`,t[n]??null]));function Ft({url:e,nokkel:t,hent:n=(...a)=>fetch(...a),lager:s=sessionStorage,opphav:l=location.origin}){let a=()=>{try{return JSON.parse(s.getItem("okt")??"null")}catch{return null}},i=o=>{o?s.setItem("okt",JSON.stringify(o)):s.removeItem("okt")},g=o=>({apikey:t,authorization:`Bearer ${o??t}`,"content-type":"application/json"}),k=async o=>{let d=await o.json().catch(()=>null);return new Error(d?.feil??d?.message??d?.error_description??`Feil fra tjeneren (${o.status})`)};async function p(){let o=a();if(!o?.refresh_token)return null;let d=await n(`${e}/auth/v1/token?grant_type=refresh_token`,{method:"POST",headers:g(),body:JSON.stringify({refresh_token:o.refresh_token})});if(!d.ok)return i(null),null;let _=await d.json(),v={...o,access_token:_.access_token,refresh_token:_.refresh_token,expires_at:_.expires_at};return i(v),v}async function u(o){let d=a();if(!d)throw new Error("Du er ikke innlogget");if(d.expires_at&&d.expires_at*1e3<Date.now()+3e4&&(d=await p()),!d)throw new Error("\xD8kten er utl\xF8pt. Logg inn p\xE5 nytt.");let _=await o(d.access_token);if(_.status===401){if(d=await p(),!d)throw new Error("\xD8kten er utl\xF8pt. Logg inn p\xE5 nytt.");_=await o(d.access_token)}if(!_.ok)throw await k(_);return _.status===204?null:_.json()}let m=(o,d,_)=>n(`${e}/functions/v1/${o}`,{method:"POST",headers:{...g(_),origin:l},body:JSON.stringify(d)});return{live:!0,okt:a,loggUt:()=>i(null),testpersoner:async()=>[],async loggInn({kode:o,verifiserer:d,nonce:_,redirect:v}){let h=await m("bankid-innlogging",{kode:o,verifiserer:d,nonce:_,redirect:v});if(!h.ok)throw await k(h);let q=await h.json();return i(q),q},leggTilSelskap:o=>u(d=>m("hent-selskap",{orgnr:o},d)),som(){return{rpc:(o,d={})=>be[o]?u(_=>n(`${e}/rest/v1/rpc/${o}`,{method:"POST",headers:g(_),body:JSON.stringify(Nn(o,d))})):Promise.reject(new Error(`Ukjent kall: ${o}`))}}}}var Tt=`-- Styreportalen.ai: grunnmodell og tilgangsregler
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
`;var Et=`-- Status "bekreftet", "sendt" og "levert" kan bare settes av serveren eller via en gyldig bekreftelse,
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
`;var qt=`-- Styreportalen: kobling mot Enhetsregisteret og automatiske rettigheter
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
`;var Nt=`-- Styreportalen: aksjeeierbok med aksjenummer, og forslag til aksjon\xE6rregisteroppgaven.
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
`;var Bt=`-- Styreportalen: det nettappen leser. Alle funksjonene kj\xF8rer som innlogget bruker (ikke security definer),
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
`;var Rt=`-- Egen fil: en ny enum-verdi kan ikke brukes i samme transaksjon som den legges til.
alter type forslag_type add value if not exists 'generalforsamling';
`;var Ot=`-- Styreportalen: fristvakt. Fristreglene og varslingsl\xF8pet regnes ut i tjenerkoden (src/fristvakt.mjs).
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
`;var Mt=`-- Styreportalen: byr\xE5delen. Klientliste, kontroll og samlet godkjenning, og fullmakter med avgrenset omfang.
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
`;var Ut=`-- Styreportalen: det nettappen trenger for aksjeeierboken og for \xABBekreft og send\xBB.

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
`;var Kt=`-- Styreportalen: tetting etter sikkerhetsgjennomgangen 30.12.2026.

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
`;var Pt=`-- Styreportalen: det nettappen trenger for \xE5 legge inn manglende opplysninger og f\xF8re i aksjeeierboken.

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
`;var Gt=`-- Styreportalen: det nettappen trenger for siden \xABPersoner og tilgang\xBB.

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
`;var Ht=`-- Styreportalen: signering av dokumenter.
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
`;var Vt={organisasjonsnummer:"931347837",navn:"NORAQ AS",organisasjonsform:{kode:"AS",beskrivelse:"Aksjeselskap"},registreringsdatoEnhetsregisteret:"2023-05-09",registrertIForetaksregisteret:!0,stiftelsesdato:"2023-02-24",vedtektsdato:"2023-02-24",sisteInnsendteAarsregnskap:"2025",kapital:{belop:32500,antallAksjer:13,type:"Aksjekapital",valuta:"NOK",innfortDato:"2023-05-09"},konkurs:!1,underAvvikling:!1,underTvangsavviklingEllerTvangsopplosning:!1};var Ct={rollegrupper:[{type:{kode:"STYR",beskrivelse:"Styre"},sistEndret:"2023-05-09",roller:[{type:{kode:"LEDE",beskrivelse:"Styrets leder"},person:{fodselsdato:"1994-06-10",navn:{fornavn:"Fredrik",etternavn:"Nord\xF8y"},erDoed:!1},fratraadt:!1,avregistrert:!1,rekkefolge:0}]}]};var E=document.getElementById("app"),K=typeof M<"u"?M:null;Je(K);var ne={feil:null,melding:null},x,T=null,A=null,z={filter:"alle",valgt:[],resultat:null},R={avkrysset:[],feil:null},Y={feil:null,melding:null},he={feil:null},se={feil:null},me={felt:{},sjekk:null,protokoll:null},ve={felt:{},res:null},ae={feil:null},re={feil:null,ukjent:null},Zn={domene:"noraq.test.idura.broker",klientId:"urn:my:application:identifier:274509"},Wt=()=>!!K||["https://styrbord.app","http://localhost:5173"].includes(location.origin),Zt=()=>It({...Zn,redirect:`${location.origin}/bankid/callback`}),Qn=K?"/portal/":"/app/",Qt={les(){try{let e=sessionStorage.getItem("bankid");return sessionStorage.removeItem("bankid"),e?JSON.parse(e):null}catch{return null}},skriv(e){sessionStorage.setItem("bankid",JSON.stringify(e)),sessionStorage.setItem("bankid_retur",Qn)}};async function Xt(){if(!x.okt()){T=null,A=null;return}T="live",A=await x.som(T).rpc("meg").catch(()=>null)}async function zt(){let e=location.hash.split("?")[1]??"",t=Qt.les();if(history.replaceState(null,"",location.pathname+"#/"),K){try{let n=new URLSearchParams(e);if(n.get("error"))throw new Error(n.get("error_description")??n.get("error"));if(!t?.state||n.get("state")!==t.state)throw new Error("Innloggingen h\xF8rer ikke til denne nettleser\xF8kten");await x.loggInn({kode:n.get("code"),verifiserer:t.verifiserer,nonce:t.nonce,redirect:`${location.origin}/bankid/callback`}),await Xt(),history.replaceState(null,"",location.pathname+"#/selskaper")}catch(n){re.feil=n?.message??String(n)}return}try{let n=await Zt().fullfor({sok:e,husk:t}),s=await x.testFinnBruker(n.navn,n.fodselsdato);s?(T=s,A=await x.som(T).rpc("meg"),history.replaceState(null,"",location.pathname+"#/selskaper")):re.ukjent={navn:n.navn}}catch(n){re.feil=n?.message??String(n)}}var en=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`};async function Xn(){if(K){x=Ft(K),location.hash.startsWith("#/bankid")?await zt():await Xt(),window.addEventListener("hashchange",()=>{R.avkrysset=[],R.feil=null,Y.feil=Y.melding=null,he.feil=null,se.feil=null,ae.feil=null,ne.feil=ne.melding=null,F()}),E.addEventListener("click",Yt),E.addEventListener("submit",Jt),await F();return}let e=new URL("./pglite/",document.baseURI),{PGlite:t}=await import(new URL("index.js",e).href),n=await(await fetch(new URL("pglite-data.wasm",e))).blob(),s=new URL(URL.createObjectURL(await(await fetch(new URL("btree-gist-tgz.wasm",e))).blob())),l={name:"btree_gist",setup:async()=>({bundlePath:s})},a=new t({fsBundle:n,extensions:{btree_gist:l}});await qe(a,[Tt,Et,qt,Nt,Bt,Rt,Ot,Mt,Ut,Kt,Pt,Gt,Ht]),await Ke(a,{noraqEnhet:Lt(Vt),noraqRoller:St(Ct)}),x=Ne(a),Wt()&&location.hash.startsWith("#/bankid")&&await zt(),window.addEventListener("hashchange",()=>{R.avkrysset=[],R.feil=null,Y.feil=Y.melding=null,he.feil=null,se.feil=null,ae.feil=null,F()}),E.addEventListener("click",Yt),E.addEventListener("submit",Jt),await F()}async function Yt(e){if(e.target.closest("[data-bankid]")){try{let{url:p,husk:u}=await Zt().start();Qt.skriv(u),location.assign(p)}catch(p){re.feil=p?.message??String(p),await F()}return}let t=e.target.closest("[data-logginn]");if(t){re.feil=re.ukjent=null,T=t.dataset.logginn,A=await x.som(T).rpc("meg"),location.hash="#/selskaper",location.hash==="#/selskaper"&&await F();return}if(e.target.closest("[data-loggut]")){K&&x.loggUt(),T=null,A=null,Object.assign(z,{filter:"alle",valgt:[],resultat:null}),location.hash="#/",await F();return}let n=e.target.closest("[data-erklaring]");if(n){R.avkrysset=n.checked?[...R.avkrysset,n.dataset.erklaring]:R.avkrysset.filter(p=>p!==n.dataset.erklaring),R.feil=null,await F(!1);return}let s=e.target.closest("[data-bekreft]");if(s&&!s.disabled){K||await x.testHentRegisterPaNytt();try{await x.som(T).rpc("bekreft_forslag",{forslag:s.dataset.bekreft,erklaringer:R.avkrysset}),R.avkrysset=[],R.feil=null}catch(p){R.feil=p?.message??String(p)}await F(!1);return}let l=e.target.closest("[data-trekk]");if(l){try{await x.som(T).rpc("trekk_fullmakt",{fullmakt:l.dataset.trekk}),se.feil=null}catch(p){se.feil=p?.message??String(p)}await F(!1);return}let a=e.target.closest("[data-slett-utkast], [data-trekk-signering]");if(a){try{if(ae.feil=null,a.dataset.slettUtkast){await x.som(T).rpc("slett_utkast",{dokument:a.dataset.slettUtkast}),location.hash=location.hash.replace(/\/signering\/.*$/,"/signering");return}await x.som(T).rpc("trekk_signering",{dokument:a.dataset.trekkSignering})}catch(p){ae.feil=String(p?.message??p)}await F(!1);return}let i=e.target.closest("[data-forhand]");if(i){try{await x.som(T).rpc("sett_forhandsbekreftelse",{frist:i.dataset.forhand,pa:i.dataset.pa==="ja"}),he.feil=null}catch(p){he.feil=p?.message??String(p)}await F(!1);return}let g=e.target.closest("[data-filter]");if(g){z.filter=g.dataset.filter,await F(!1);return}let k=e.target.closest("[data-velg]");if(k){z.valgt=k.checked?[...z.valgt,k.dataset.velg]:z.valgt.filter(p=>p!==k.dataset.velg),await F(!1);return}e.target.closest("[data-godkjenn]")&&z.valgt.length&&(K||await x.testHentRegisterPaNytt(),z.resultat=await x.som(T).rpc("byra_godkjenn",{forslag:z.valgt}),z.valgt=[],await F(!1))}async function Jt(e){let t=e.target.closest("[data-skjema]");if(!t)return;e.preventDefault();let n=Object.fromEntries(new FormData(t)),s=location.hash.split("/")[2],l=x.som(T);if(R.feil=Y.feil=Y.melding=null,se.feil=null,t.dataset.skjema==="legg-til-selskap"){ne.feil=ne.melding=null;try{let a=await x.leggTilSelskap(n.orgnr);A=await x.som(T).rpc("meg").catch(()=>A),ne.melding=a.har_rolle?`${a.navn} er lagt til.`:`${a.navn} er hentet, men du st\xE5r ikke med en rolle i selskapet i Br\xF8nn\xF8ysundregistrene. Du har derfor ikke tilgang.`}catch(a){ne.feil=a?.message??String(a)}await F(!1);return}if(["lagre-dokument","send-signering","signer"].includes(t.dataset.skjema)){try{if(ae.feil=null,t.dataset.skjema==="lagre-dokument"){let a=t.dataset.kilde,i=a==="gf-protokoll"?ve.res?.protokoll:me.protokoll,g=a==="gf-protokoll"?`Protokoll fra ordin\xE6r generalforsamling ${ve.felt.ar??""}`.trim():"Protokoll om kapitalforh\xF8yelse",k=await l.rpc("lag_dokument",{selskap:s,type:"protokoll",tittel:g,innhold:i?.tekst??""});location.hash=`#/selskap/${s}/signering/${k}`;return}if(t.dataset.skjema==="send-signering"){let a=[...t.querySelectorAll('input[name="person"]:checked')].map(i=>i.value);await l.rpc("send_til_signering",{dokument:t.dataset.dokument,personer:`{${a.join(",")}}`})}t.dataset.skjema==="signer"&&await l.rpc("signer_dokument",{dokument:t.dataset.dokument,sha256:t.dataset.sha})}catch(a){ae.feil=String(a?.message??a)}await F(!1);return}if(t.dataset.skjema==="generalforsamling"){let a=await l.rpc("selskap_oversikt",{selskap:s}),i=await l.rpc("selskap_aksjeeierbok",{selskap:s});ve.felt=n,ve.res=xt(it(n,a,i,en())),await F(!1);return}if(t.dataset.skjema==="kravsjekk"){let a=await l.rpc("selskap_oversikt",{selskap:s}),i=at(n,a);me.felt=n,me.sjekk=yt(i),me.protokoll=jt(i),await F(!1);return}try{t.dataset.skjema==="fullmakt"&&await l.rpc("gi_fullmakt",{selskap:s,orgnr:n.orgnr,omfang:`{${n.omfang}}`,bare_forberede:n.niva!=="bekrefte",gyldig_til:n.gyldig_til||null}),t.dataset.skjema==="adresse"?await l.rpc("sett_aksjonaer_adresse",n):t.dataset.skjema==="utbytte"?(await l.rpc("for_utbytte",{selskap:s,dato:n.dato,belop:n.belop}),Y.melding="Utbyttet er f\xF8rt."):t.dataset.skjema==="overdragelse"&&(await l.rpc("for_overdragelse",{selskap:s,...nt(n)}),Y.melding="Overdragelsen er f\xF8rt.")}catch(a){let i=String(a?.message??a);t.dataset.skjema==="adresse"?R.feil=i:t.dataset.skjema==="fullmakt"?se.feil=i:Y.feil=i}await F(!1)}async function F(e=!0){try{let t=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean);if(K&&T&&!A){let s=x.okt();E.innerHTML=_t({navn:s?.navn,testId:s?.test_id}),document.title="Logget inn \u2013 Styrbord";return}if(K&&T&&!t.length){location.hash="#/selskaper";return}if(!T||!t.length){E.innerHTML=We(await x.testpersoner(),{bankid:Wt(),...re}),document.title="Logg inn \u2013 Styrbord";return}let n=x.som(T);if(t[0]==="selskap"&&t[1]){let s=await n.rpc("selskap_oversikt",{selskap:t[1]});if(!s){E.innerHTML=ct(A);return}if(document.title=`${s.navn} \u2013 Styrbord`,t[2]==="aksjeeierbok")E.innerHTML=et({meg:A,o:s,bok:await n.rpc("selskap_aksjeeierbok",{selskap:s.id}),...Y});else if(t[2]==="personer"){let l=await n.rpc("selskap_tilganger",{selskap:s.id});E.innerHTML=st({meg:A,o:s,t:l,byraer:l.kan_gi_fullmakt?await n.rpc("registrerte_byra"):[],...se})}else if(t[2]==="signering"){let l=await n.rpc("selskap_dokumenter",{selskap:s.id}),a=t[3]?await n.rpc("dokument_detalj",{dokument:t[3]}):null;E.innerHTML=a&&a.selskap_id===s.id?gt({meg:A,o:s,d:a,liste:l,...ae}):pt({meg:A,o:s,liste:l})}else if(t[2]==="moter")E.innerHTML=dt({meg:A,o:s,...ve,idag:en()});else if(t[2]==="dokumenter")E.innerHTML=lt({meg:A,o:s,...me});else if(t[2]==="frister"){let l=await n.rpc("selskap_frister",{selskap:s.id}),a=l.find(i=>i.type==="aksjonaerregisteroppgave"&&!i.levert_tid);E.innerHTML=rt({meg:A,o:s,frister:l,plan:a?Oe(a):null,...he})}else t[2]==="innsending"?E.innerHTML=tt({meg:A,o:s,f:await n.rpc("forslag_detalj",{selskap:s.id}),...R}):E.innerHTML=t[2]?ft({meg:A,o:s,aktiv:mt[t[2]]??"Oversikt"}):Xe({meg:A,o:s})}else if(t[0]==="byra")document.title="Klientliste \u2013 Styrbord",E.innerHTML=ut({meg:A,klienter:await n.rpc("byra_klienter"),...z});else{let[s,l]=[await n.rpc("mine_selskaper"),await n.rpc("mine_forslag")];document.title="Mine selskaper \u2013 Styrbord",E.innerHTML=Qe({meg:A,selskaper:s,forslag:l,leggTil:K?ne:null})}e===!0&&window.scrollTo(0,0)}catch(t){E.innerHTML=`<main class="innhold smal"><h1>Noe gikk galt</h1><p>${r(t?.message??t)}</p></main>`}}Xn().catch(e=>{E.innerHTML=`<main class="innhold smal"><h1>Testversjonen kunne ikke starte</h1><p>${r(e?.message??e)}</p></main>`});
