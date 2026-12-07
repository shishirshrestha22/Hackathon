'use client'
import {useEffect,useState} from 'react'
import type {Api} from './workspace'
type Thread={id:string,title:string}
type Message={id:number,role:string,content:string}
export default function AttendanceAssistant({api,offering}:{api:Api,offering:string}){
 const [threads,setThreads]=useState<Thread[]>([]),[thread,setThread]=useState('')
 const [messages,setMessages]=useState<Message[]>([]),[error,setError]=useState('')
 const [busy,setBusy]=useState(false),[revision,refresh]=useState(0)
 useEffect(()=>{let active=true
 Promise.all([api('/ai/conversations'),thread?api('/ai/conversations/'+thread+'/messages'):Promise.resolve([])])
 .then(([list,history])=>{if(active){setThreads(list);setMessages(history)}}).catch(e=>{if(active)setError(e.message)})
 return ()=>{active=false}
 },[thread,revision])
 async function ask(){
 setBusy(true);setError('')
 try{const id=await api('/ai/attendance',{offering,conversation:thread||null});setThread(id);refresh(v=>v+1)}
 catch(e){setError((e as Error).message)}finally{setBusy(false)}
 }
 return <details><summary>Attendance assistant</summary><label>Conversation<select value={thread} disabled={busy} onChange={e=>{setMessages([]);setThread(e.target.value)}}><option value="">New conversation</option>{threads.map(t=><option key={t.id} value={t.id}>{t.title}</option>)}</select></label>
 {messages.map(m=><p key={m.id}><strong>{m.role==='user'?'You':'Campus records'}</strong><br/>{m.content}</p>)}
 <button disabled={!offering||busy} onClick={ask}>Summarize this offering’s attendance</button>{error&&<p role="alert">{error}</p>}</details>
}
