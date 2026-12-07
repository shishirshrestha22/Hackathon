'use client'
import { useEffect, useState, type FormEvent } from 'react'
import { createClient, type Session } from '@supabase/supabase-js'
import { ArrowRight, GraduationCap, LogOut, BookOpen, Bell } from 'lucide-react'
import Academic, {type Api, type Profile} from './workspace'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
const auth = url && key ? createClient(url,key) : null
const origin = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
type Notice = {id:string,message:string,read_at:string|null}

export default function Home(){
  const [session,setSession]=useState<Session|null>(null)
  const [loading,setLoading]=useState(Boolean(auth))
  const [error,setError]=useState('')
  useEffect(()=>{
    if(!auth)return
    const {data}=auth.auth.onAuthStateChange((_event,s)=>{setSession(s);setLoading(false)})
    return ()=>data.subscription.unsubscribe()
  },[])
  return <><header><div className="brand"><GraduationCap size={28}/> MegaConnect <i>Ai</i></div><span>Mega College</span></header>
  <main>{loading?<p role="status">Opening your workspace…</p>:session?
    <Campus key={session.user.id} session={session}/>:<section className="welcome"><div className="seal"><BookOpen size={38}/></div><p className="eyebrow">MEGA COLLEGE</p><h1>Your campus<br/><em>workspace.</em></h1><p>One Campus. One Platform. Everything Connected.</p><button disabled={!auth} onClick={async()=>{
    try {const result=await auth!.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin}});if(result.error)throw result.error}
    catch{setError('Sign-in is unavailable. Please try again.')}
  }}>Continue with Google <ArrowRight size={18}/></button>{!auth&&<p role="status">Campus sign-in needs a configured Supabase connection.</p>}{error&&<p role="alert">{error}</p>}</section>}</main></>
}

function Campus({session}:{session:Session}){
  const [profile,setProfile]=useState<Profile|null|undefined>(undefined)
  const [inbox,setInbox]=useState<Notice[]>([])
  const [requests,setRequests]=useState<Profile[]>([])
  const [error,setError]=useState('')
  const [busy,setBusy]=useState(false)
  const [version,setVersion]=useState(0)
  const api:Api=async(path,body)=>{
    const response=await fetch(origin+'/api'+path,{method:body===undefined?'GET':'POST',headers:{Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)})
    if(!response.ok) throw Error(response.status===401?'Session expired. Sign in again.':'Unable to complete this request ('+response.status+'). Check your access and try again.')
    return response.json()
  }
  useEffect(()=>{
    let current=true
    async function load(){
      try{
        const {profile:p}=await api('/auth/me')
        const notices=p?await api('/notifications'):[]
        const queue=p?.role==='admin'?await api('/admin/teacher-requests'):[]
        if(current){setProfile(p);setInbox(notices);setRequests(queue);setError('')}
      }catch(e){if(current)setError((e as Error).message)}
    }
    load()
    return ()=>{current=false}
  },[session.access_token,version])
  async function act(path:string,body:object){
    setBusy(true);setError('')
    try{await api(path,body);setVersion(v=>v+1)}catch(e){setError((e as Error).message)}finally{setBusy(false)}
  }
  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();act('/auth/onboard',Object.fromEntries(new FormData(event.currentTarget)))
  }
  return <><div className="toolbar"><span className="eyebrow">{profile?.role||'ACCOUNT'} WORKSPACE</span><button className="quiet" onClick={async()=>{const result=await auth!.auth.signOut();if(result.error)setError(result.error.message)}}>Sign out <LogOut size={14}/></button></div>
  {error&&<div role="alert">{error} <button onClick={()=>setVersion(v=>v+1)}>Retry</button></div>}
  {profile===undefined?<p role="status">Loading profile…</p>:!profile?<section><h1>Join Mega College</h1><form onSubmit={submit}>{[['name','Full name'],['campus_id','College ID'],['department','Department']].map(([id,label])=><label key={id}>{label}<input name={id} maxLength={id==='campus_id'?80:100} required/></label>)}<label>Account type<select name="role"><option value="student">Student</option><option value="teacher">Teacher</option></select></label><button disabled={busy}>Create profile</button></form></section>:<>
  <h1>{profile.name}</h1><p>{profile.department} · {profile.campus_id}</p>
  {!profile.approved?<section><h2>Faculty verification pending</h2><p>Administration will check your college ID before granting class access.</p><button onClick={()=>setVersion(v=>v+1)}>Check approval</button></section>:<>
  {profile.role==='admin'&&<section><h2>Faculty verification</h2>{requests.length?requests.map(p=><div className="row" key={p.id}><span>{p.name} · {p.campus_id} · {p.department}</span><button disabled={busy} onClick={()=>act('/admin/teachers/'+p.id+'/approve',{})}>Approve</button></div>):<p>No pending faculty requests.</p>}</section>}
  <Academic api={api} profile={profile} revision={version}/></>}
  <section><h2><Bell size={20}/> Notifications</h2>{inbox.length?inbox.map(n=><div className="row" key={n.id}><span>{n.message}</span>{!n.read_at&&<button disabled={busy} onClick={()=>act('/notifications/'+n.id+'/read',{})}>Mark read</button>}</div>):<p>Your inbox is empty.</p>}</section></>}</>
}
