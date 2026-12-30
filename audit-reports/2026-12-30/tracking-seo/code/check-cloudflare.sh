#!/bin/sh
# Read-only check of analytics access. Needs CF_API_TOKEN and CF_ACCOUNT_ID in the environment. Prints no secret.
# Note: the GraphQL API is queried by POST although it only reads.
curl -s -o /dev/null -w "token verify: %{http_code}\n" -H "Authorization: Bearer $CF_API_TOKEN" https://api.cloudflare.com/client/v4/user/tokens/verify
curl -s -o /dev/null -w "web analytics site list: %{http_code}\n" -H "Authorization: Bearer $CF_API_TOKEN" "https://api.cloudflare.com/client/v4/accounts/$CF_ACCOUNT_ID/rum/site_info/list"
SINCE=$(date -u -d '7 days ago' +%Y-%m-%d)
curl -s https://api.cloudflare.com/client/v4/graphql -H "Authorization: Bearer $CF_API_TOKEN" -H "Content-Type: application/json" \
  --data "{\"query\":\"query{viewer{accounts(filter:{accountTag:\\\"$CF_ACCOUNT_ID\\\"}){rumPageloadEventsAdaptiveGroups(limit:20,filter:{date_geq:\\\"$SINCE\\\"}){count dimensions{requestHost}}}}}\"}"
echo
