# Cloudflare inventory, 2 Dec 2026 (read-only API read by BOSS; no changes made)

Account zones: corporatetambola.com, lalkitabhorary.com, lucifertech.com, rajatsir.com, townhall-records.com, veridian-aios.com. NOT a Cloudflare zone: projexa-ai.com (DNS elsewhere, PROJEXA on Vercel).

## Workers (3): corporate-tambola-cron, moneypenny, moneypenny-chat

## Pages projects
| project | production branch | domains | latest deploy | date |
|---|---|---|---|---|
| corporatetambola-home | main | corporatetambola-home.pages.dev, corporatetambola.com, home.corporatetambola.com, www.corporatetambola.com | 1953cc6f | 2026-12-02 |
| corporate-bingo | main | corporate-bingo.pages.dev, bingo.corporatetambola.com | 003dc1b8 | 2026-12-01 |
| corporate-tambola | main | corporate-tambola.pages.dev, housie.corporatetambola.com | f6211af7 | 2026-12-01 |
| corporate-luckydraw | main | corporate-luckydraw.pages.dev, luckydraw.corporatetambola.com | 9e527f20 | 2026-12-01 |
| rajat-agarwal-startup-coach | main | rajat-agarwal-startup-coach.pages.dev, startup.rajatsir.com, www.rajatsir.com | c2464dde | 2026-12-01 |
| veridian-dpdp-app | main | veridian-dpdp-app.pages.dev, app.veridian-aios.com, dpdp.veridian-aios.com, veridian-aios.com, www.veridian-aios.com | 84a4c821 | 2026-12-01 |
| corporate-console | main | corporate-console.pages.dev, console.corporatetambola.com | 6888f90a | 2026-12-01 |
| townhall-site | main | townhall-site.pages.dev, hoa.townhall-records.com, townhall-records.com, www.townhall-records.com | 55a0a135 | 2026-12-01 |
| voter-list | main | voter-list.pages.dev, voterlist.townhall-records.com | 6321127e | 2026-12-01 |
| dailymarketingactivities | main | dailymarketingactivities.pages.dev | d94d0c39 | 2026-11-28 |
| corporate-luck-by-chance | main | corporate-luck-by-chance.pages.dev, luck.corporatetambola.com | dfd7b7c3 | 2026-11-27 |
| corporate-snakes-and-ladders | main | corporate-snakes-and-ladders.pages.dev, snakes.corporatetambola.com | c41b23d7 | 2026-11-27 |
| corporate-tic-tac-toe | main | corporate-tic-tac-toe.pages.dev, tictactoe.corporatetambola.com | e6a326c6 | 2026-11-27 |
| itservices-rajat-agarwal | main | itservices-rajat-agarwal.pages.dev | b533b4c2 | 2026-11-20 |
| mom-app | main | mom-app-ew7.pages.dev | 58d59817 | 2026-11-17 |
| veridian-api-hub | main | veridian-api-hub.pages.dev | 41d01501 | 2026-11-16 |
| review-demos-x7k2 | main | review-demos-x7k2.pages.dev | e30d4533 | 2026-11-09 |
| growth-partner | main | growth-partner-6q9.pages.dev | 7bd6e58e | 2026-11-09 |
| vedaadvisors | main | vedaadvisors.pages.dev | f74d277b | 2026-11-04 |
| corporate-games | main | corporate-games.pages.dev, games.corporatetambola.com | 69086f62 | 2026-11-03 |
| lucifer-site | main | lucifer-site.pages.dev, lucifertech.com, www.lucifertech.com | 5473ea83 | 2026-11-03 |
| proof-forge | main | proof-forge.pages.dev | 9f594b75 | 2026-10-15 |
| shobhakamalsolutions | main | shobhakamalsolutions.pages.dev | b0616318 | 2026-10-13 |
| projexa-static | main | projexa-static.pages.dev | 0b740063 | 2026-10-05 |
| projexa-link-pages | main | projexa-link-pages.pages.dev | fd630b71 | 2026-09-27 |

## DNS records per zone (type name -> target, proxied)


### corporatetambola.com (29 records)
- CNAME 82fc68de14a24757e9bc7f5545472c7a.home.corporatetambola.com -> verify.bing.com 
- CNAME bingo.corporatetambola.com -> corporate-bingo.pages.dev (proxied)
- CNAME console.corporatetambola.com -> corporate-console.pages.dev (proxied)
- CNAME corporatetambola.com -> corporatetambola-home.pages.dev (proxied)
- CNAME games.corporatetambola.com -> corporate-games.pages.dev (proxied)
- CNAME home.corporatetambola.com -> corporatetambola-home.pages.dev (proxied)
- CNAME housie.corporatetambola.com -> corporate-tambola.pages.dev (proxied)
- CNAME luck.corporatetambola.com -> corporate-luck-by-chance.pages.dev (proxied)
- CNAME luckydraw.corporatetambola.com -> corporate-luckydraw.pages.dev (proxied)
- CNAME rsend.corporatetambola.com -> send.forge.rmta.net 
- CNAME snakes.corporatetambola.com -> corporate-snakes-and-ladders.pages.dev (proxied)
- CNAME tictactoe.corporatetambola.com -> corporate-tic-tac-toe.pages.dev (proxied)
- CNAME www.corporatetambola.com -> corporatetambola-home.pages.dev (proxied)
- MX cf-bounce.corporatetambola.com -> route3.mx.cloudflare.net 
- MX cf-bounce.corporatetambola.com -> route2.mx.cloudflare.net 
- MX cf-bounce.corporatetambola.com -> route1.mx.cloudflare.net 
- MX corporatetambola.com -> route3.mx.cloudflare.net 
- MX corporatetambola.com -> route2.mx.cloudflare.net 
- MX corporatetambola.com -> route1.mx.cloudflare.net 
- MX send.corporatetambola.com -> feedback-smtp.ap-northeast-1.amazonses.com 
- TXT cf2024-1._domainkey.corporatetambola.com -> "v=DKIM1; h=sha256; k=rsa; p=M... 
- TXT cf-bounce.corporatetambola.com -> "v=spf1 include:_spf.mx.cloudf... 
- TXT cf-bounce._domainkey.corporatetambola.com -> "v=DKIM1; h=sha256; k=rsa; p=M... 
- TXT corporatetambola.com -> v=spf1 include:_spf.mx.cloudfl... 
- TXT _dmarc.corporatetambola.com -> v=DMARC1; p=none; adkim=r; asp... 
- TXT home.corporatetambola.com -> google-site-verification=p6IAu... 
- TXT resend._domainkey.corporatetambola.com -> p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN... 
- TXT send.corporatetambola.com -> v=spf1 include:amazonses.com ~... 
- AAAA moneypenny.corporatetambola.com -> 100:: (proxied)

### lalkitabhorary.com (7 records)
- A lalkitabhorary.com -> 127.0.0.1 
- A www.lalkitabhorary.com -> 127.0.0.1 
- MX lalkitabhorary.com -> route3.mx.cloudflare.net 
- MX lalkitabhorary.com -> route2.mx.cloudflare.net 
- MX lalkitabhorary.com -> route1.mx.cloudflare.net 
- TXT cf2024-1._domainkey.lalkitabhorary.com -> "v=DKIM1; h=sha256; k=rsa; p=M... 
- TXT lalkitabhorary.com -> "v=spf1 include:_spf.mx.cloudf... 

### lucifertech.com (7 records)
- CNAME lucifertech.com -> lucifer-site.pages.dev (proxied)
- CNAME www.lucifertech.com -> lucifer-site.pages.dev (proxied)
- MX lucifertech.com -> smtp.google.com 
- TXT _dmarc.lucifertech.com -> "v=DMARC1; p=none; rua=mailto:... 
- TXT google._domainkey.lucifertech.com -> "v=DKIM1; k=rsa; p=MIIBIjANBgk... 
- TXT lucifertech.com -> "v=spf1 include:_spf.google.co... 
- TXT lucifertech.com -> "google-site-verification=555N... 

### rajatsir.com (91 records)
- A autoconfig.drdigital.rajatsir.com -> 162.241.122.224 
- A autoconfig.rajatsir.com -> 162.241.122.224 
- A autoconfig.societyaffair.rajatsir.com -> 162.241.122.224 
- A autoconfig.taxi-cab-bike-ad-agency.com.rajatsir.com -> 162.241.122.224 
- A autodiscover.drdigital.rajatsir.com -> 162.241.122.224 
- A autodiscover.rajatsir.com -> 162.241.122.224 
- A autodiscover.societyaffair.rajatsir.com -> 162.241.122.224 
- A autodiscover.taxi-cab-bike-ad-agency.com.rajatsir.com -> 162.241.122.224 
- A cpanel.drdigital.rajatsir.com -> 162.241.122.224 
- A cpanel.societyaffair.rajatsir.com -> 162.241.122.224 
- A cpanel.taxi-cab-bike-ad-agency.com.rajatsir.com -> 162.241.122.224 
- A cpcalendars.drdigital.rajatsir.com -> 162.241.122.224 
- A cpcalendars.rajatsir.com -> 162.241.122.224 
- A cpcalendars.societyaffair.rajatsir.com -> 162.241.122.224 
- A cpcalendars.taxi-cab-bike-ad-agency.com.rajatsir.com -> 162.241.122.224 
- A cpcontacts.drdigital.rajatsir.com -> 162.241.122.224 
- A cpcontacts.rajatsir.com -> 162.241.122.224 
- A cpcontacts.societyaffair.rajatsir.com -> 162.241.122.224 
- A cpcontacts.taxi-cab-bike-ad-agency.com.rajatsir.com -> 162.241.122.224 
- A drdigital.rajatsir.com -> 162.241.122.224 
- A localhost.rajatsir.com -> 127.0.0.1 
- A mail.rajatsir.com -> 162.241.122.224 
- A rajatsir.com -> 162.241.122.224 (proxied)
- A societyaffair.rajatsir.com -> 162.241.122.224 
- A taxi-cab-bike-ad-agency.com.rajatsir.com -> 162.241.122.224 
- A webdisk.drdigital.rajatsir.com -> 162.241.122.224 
- A webdisk.rajatsir.com -> 162.241.122.224 
- A webdisk.societyaffair.rajatsir.com -> 162.241.122.224 
- A webdisk.taxi-cab-bike-ad-agency.com.rajatsir.com -> 162.241.122.224 
- A webmail.drdigital.rajatsir.com -> 162.241.122.224 
- A webmail.societyaffair.rajatsir.com -> 162.241.122.224 
- A webmail.taxi-cab-bike-ad-agency.com.rajatsir.com -> 162.241.122.224 
- A whm.drdigital.rajatsir.com -> 162.241.122.224 
- A whm.rajatsir.com -> 162.241.122.224 
- A whm.societyaffair.rajatsir.com -> 162.241.122.224 
- A whm.taxi-cab-bike-ad-agency.com.rajatsir.com -> 162.241.122.224 
- A www.drdigital.rajatsir.com -> 162.241.122.224 
- A www.societyaffair.rajatsir.com -> 162.241.122.224 
- A www.taxi-cab-bike-ad-agency.com.rajatsir.com -> 162.241.122.224 
- CNAME cpanel.rajatsir.com -> rajatsir.com 
- CNAME ftp.rajatsir.com -> rajatsir.com 
- CNAME startup.rajatsir.com -> rajat-agarwal-startup-coach.pages.dev 
- CNAME webmail.rajatsir.com -> rajatsir.com 
- CNAME www.rajatsir.com -> rajat-agarwal-startup-coach.pages.dev (proxied)
- MX rajatsir.com -> route3.mx.cloudflare.net 
- MX rajatsir.com -> route2.mx.cloudflare.net 
- MX rajatsir.com -> route1.mx.cloudflare.net 
- SRV _autodiscover._tcp.drdigital.rajatsir.com -> 0 443 cpanelemaildiscovery.cpanel.net 
- SRV _autodiscover._tcp.rajatsir.com -> 0 443 cpanelemaildiscovery.cpanel.net 
- SRV _autodiscover._tcp.societyaffair.rajatsir.com -> 0 443 cpanelemaildiscovery.cpanel.net 
- SRV _autodiscover._tcp.taxi-cab-bike-ad-agency.com.rajatsir.com -> 0 443 cpanelemaildiscovery.cpanel.net 
- SRV _caldavs._tcp.drdigital.rajatsir.com -> 0 2080 md-ht-3.webhostbox.net 
- SRV _caldavs._tcp.rajatsir.com -> 0 2080 md-ht-3.webhostbox.net 
- SRV _caldavs._tcp.societyaffair.rajatsir.com -> 0 2080 md-ht-3.webhostbox.net 
- SRV _caldavs._tcp.taxi-cab-bike-ad-agency.com.rajatsir.com -> 0 2080 md-ht-3.webhostbox.net 
- SRV _caldav._tcp.drdigital.rajatsir.com -> 0 2079 md-ht-3.webhostbox.net 
- SRV _caldav._tcp.rajatsir.com -> 0 2079 md-ht-3.webhostbox.net 
- SRV _caldav._tcp.societyaffair.rajatsir.com -> 0 2079 md-ht-3.webhostbox.net 
- SRV _caldav._tcp.taxi-cab-bike-ad-agency.com.rajatsir.com -> 0 2079 md-ht-3.webhostbox.net 
- SRV _carddavs._tcp.drdigital.rajatsir.com -> 0 2080 md-ht-3.webhostbox.net 
- SRV _carddavs._tcp.rajatsir.com -> 0 2080 md-ht-3.webhostbox.net 
- SRV _carddavs._tcp.societyaffair.rajatsir.com -> 0 2080 md-ht-3.webhostbox.net 
- SRV _carddavs._tcp.taxi-cab-bike-ad-agency.com.rajatsir.com -> 0 2080 md-ht-3.webhostbox.net 
- SRV _carddav._tcp.drdigital.rajatsir.com -> 0 2079 md-ht-3.webhostbox.net 
- SRV _carddav._tcp.rajatsir.com -> 0 2079 md-ht-3.webhostbox.net 
- SRV _carddav._tcp.societyaffair.rajatsir.com -> 0 2079 md-ht-3.webhostbox.net 
- SRV _carddav._tcp.taxi-cab-bike-ad-agency.com.rajatsir.com -> 0 2079 md-ht-3.webhostbox.net 
- TXT _acme-challenge.rajatsir.com -> "jmZkAN7QzhhJxsgJvaIfvdUmzCtrr... 
- TXT _caldavs._tcp.drdigital.rajatsir.com -> path=/ 
- TXT _caldavs._tcp.rajatsir.com -> "path=/" 
- TXT _caldavs._tcp.societyaffair.rajatsir.com -> path=/ 
- TXT _caldavs._tcp.taxi-cab-bike-ad-agency.com.rajatsir.com -> path=/ 
- TXT _caldav._tcp.drdigital.rajatsir.com -> path=/ 
- TXT _caldav._tcp.rajatsir.com -> "path=/" 
- TXT _caldav._tcp.societyaffair.rajatsir.com -> path=/ 
- TXT _caldav._tcp.taxi-cab-bike-ad-agency.com.rajatsir.com -> path=/ 
- TXT _carddavs._tcp.drdigital.rajatsir.com -> path=/ 
- TXT _carddavs._tcp.rajatsir.com -> "path=/" 
- TXT _carddavs._tcp.societyaffair.rajatsir.com -> path=/ 
- TXT _carddavs._tcp.taxi-cab-bike-ad-agency.com.rajatsir.com -> path=/ 
- TXT _carddav._tcp.drdigital.rajatsir.com -> path=/ 
- TXT _carddav._tcp.rajatsir.com -> "path=/" 
- TXT _carddav._tcp.societyaffair.rajatsir.com -> path=/ 
- TXT _carddav._tcp.taxi-cab-bike-ad-agency.com.rajatsir.com -> path=/ 
- TXT cf2024-1._domainkey.rajatsir.com -> "v=DKIM1; h=sha256; k=rsa; p=M... 
- TXT _cpanel-dcv-test-record.rajatsir.com -> "_cpanel-dcv-test-record=hMzIi... 
- TXT default._domainkey.drdigital.rajatsir.com -> v=DKIM1; k=rsa; p=MIIBIjANBgkq... 
- TXT default._domainkey.rajatsir.com -> "v=DKIM1; k=rsa; p=MIIBIjANBgk... 
- TXT default._domainkey.societyaffair.rajatsir.com -> v=DKIM1; k=rsa; p=MIIBIjANBgkq... 
- TXT default._domainkey.taxi-cab-bike-ad-agency.com.rajatsir.com -> v=DKIM1; k=rsa; p=MIIBIjANBgkq... 
- TXT rajatsir.com -> v=spf1 include:_spf.mx.cloudfl... 

### townhall-records.com (17 records)
- CNAME 1aa6ae83f5fbc99b8bc72d3691d86056.townhall-records.com -> verify.bing.com 
- CNAME hoa.townhall-records.com -> townhall-site.pages.dev (proxied)
- CNAME townhall-records.com -> townhall-site.pages.dev (proxied)
- CNAME voterlist.townhall-records.com -> voter-list.pages.dev (proxied)
- CNAME www.townhall-records.com -> townhall-site.pages.dev (proxied)
- MX cf-bounce.townhall-records.com -> route3.mx.cloudflare.net 
- MX cf-bounce.townhall-records.com -> route2.mx.cloudflare.net 
- MX cf-bounce.townhall-records.com -> route1.mx.cloudflare.net 
- MX townhall-records.com -> route3.mx.cloudflare.net 
- MX townhall-records.com -> route2.mx.cloudflare.net 
- MX townhall-records.com -> route1.mx.cloudflare.net 
- TXT cf2024-1._domainkey.townhall-records.com -> "v=DKIM1; h=sha256; k=rsa; p=M... 
- TXT cf-bounce._domainkey.townhall-records.com -> "v=DKIM1; h=sha256; k=rsa; p=M... 
- TXT cf-bounce.townhall-records.com -> "v=spf1 include:_spf.mx.cloudf... 
- TXT _dmarc.townhall-records.com -> "v=DMARC1; p=reject;" 
- TXT townhall-records.com -> google-site-verification=eMO8V... 
- TXT townhall-records.com -> "v=spf1 include:_spf.mx.cloudf... 

### veridian-aios.com (30 records)
- CAA veridian-aios.com -> 0 issue "sectigo.com" 
- CAA veridian-aios.com -> 0 issue "pki.goog" 
- CAA veridian-aios.com -> 0 issue "letsencrypt.org" 
- CNAME app.veridian-aios.com -> veridian-dpdp-app.pages.dev (proxied)
- CNAME dpdp.veridian-aios.com -> veridian-dpdp-app.pages.dev (proxied)
- CNAME rsend.send.veridian-aios.com -> send.forge.rmta.net 
- CNAME rsend.veridian-aios.com -> send.forge.rmta.net 
- CNAME veridian-aios.com -> veridian-dpdp-app.pages.dev (proxied)
- CNAME www.veridian-aios.com -> veridian-dpdp-app.pages.dev (proxied)
- MX cf-bounce.mail.veridian-aios.com -> route3.mx.cloudflare.net 
- MX cf-bounce.mail.veridian-aios.com -> route2.mx.cloudflare.net 
- MX cf-bounce.mail.veridian-aios.com -> route1.mx.cloudflare.net 
- MX cf-bounce.veridian-aios.com -> route3.mx.cloudflare.net 
- MX cf-bounce.veridian-aios.com -> route2.mx.cloudflare.net 
- MX cf-bounce.veridian-aios.com -> route1.mx.cloudflare.net 
- MX send.send.veridian-aios.com -> feedback-smtp.ap-northeast-1.amazonses.com 
- MX send.veridian-aios.com -> feedback-smtp.ap-northeast-1.amazonses.com 
- MX veridian-aios.com -> inbound-smtp.ap-northeast-1.amazonaws.com 
- TXT cf-bounce._domainkey.mail.veridian-aios.com -> "v=DKIM1; h=sha256; k=rsa; p=M... 
- TXT cf-bounce._domainkey.veridian-aios.com -> "v=DKIM1; h=sha256; k=rsa; p=M... 
- TXT cf-bounce.mail.veridian-aios.com -> "v=spf1 include:_spf.mx.cloudf... 
- TXT cf-bounce.veridian-aios.com -> "v=spf1 include:_spf.mx.cloudf... 
- TXT _dmarc.mail.veridian-aios.com -> "v=DMARC1; p=reject;" 
- TXT _dmarc.send.veridian-aios.com -> v=DMARC1; p=none; 
- TXT _dmarc.veridian-aios.com -> v=DMARC1; p=quarantine; adkim=... 
- TXT resend._domainkey.send.veridian-aios.com -> p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN... 
- TXT resend._domainkey.veridian-aios.com -> p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN... 
- TXT send.send.veridian-aios.com -> v=spf1 include:amazonses.com ~... 
- TXT send.veridian-aios.com -> v=spf1 include:amazonses.com ~... 
- TXT veridian-aios.com -> "google-site-verification=n2T-... 

## Findings (BOSS)
1. 25 Pages projects, 3 Workers (corporate-tambola-cron, moneypenny, moneypenny-chat), 6 zones. Latest deploy ids match our records for home 1953cc6f, bingo 003dc1b8, console 6888f90a, townhall-site 55a0a135, voter-list 6321127e, dpdp 84a4c821.
2. Townhall DNS: only hoa., voterlist. (no hyphen), apex, www exist. voter-list., attendance., meetings., elections. have NO record: confirmed. Need Pages projects first (only townhall-site and voter-list exist).
3. Stray or old Pages projects to review (owner decision before deleting anything): mom-app (serves unrelated page; MoM dropped), review-demos-x7k2, growth-partner, shobhakamalsolutions, projexa-static, projexa-link-pages, proof-forge, vedaadvisors (Veda 13th segment), dailymarketingactivities, itservices-rajat-agarwal.
4. Hidden games still deployed (tictactoe, snakes, luck) as placeholders.
5. projexa-ai.com is NOT in this Cloudflare account; PROJEXA DNS and hosting are elsewhere (Vercel), so the Cloudflare-only rule does not cover it.
6. Workers: no route/address read (routes need a separate zone-level read); moneypenny + moneypenny-chat exist as Workers, matching the "built, chat dark" finding.
7. NOT checked: anything behind a login (signed-in screens), Cloudflare dashboard-only settings (Web Analytics, Email Routing rules content, WAF), Worker secrets/vars (never read). Those need the owner's sign-in or are secrets.
