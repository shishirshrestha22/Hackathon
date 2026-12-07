import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

test('unconfigured campus entry page explains the disabled sign-in action',async()=>{
 const html=await readFile(new URL('../.next/server/app/index.html',import.meta.url),'utf8')
 assert.match(html,/<html lang="en"/)
 assert.match(html,/Continue with Google/)
 assert.match(html,/<button disabled=""/)
 assert.match(html,/Campus sign-in needs a configured Supabase connection/)
})
