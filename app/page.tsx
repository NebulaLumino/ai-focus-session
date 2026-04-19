'use client';
import { useState } from 'react';
export default function FocusSessionPage() {
  const [form, setForm] = useState({ taskName:'', taskType:'deep-work', estimatedDuration:'60', difficulty:'medium', energyLevel:'medium', interruptions:'moderate', context:'', tools:'', preferredMethod:'pomodoro' });
  const [output, setOutput] = useState(''); const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const gen = async () => { setLoading(true); setError(''); setOutput(''); try { const r = await fetch('/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)}); const d = await r.json(); if(!r.ok)throw new Error(d.error||'failed'); setOutput(d.result); }catch(e:any){setError(e.message);}finally{setLoading(false);} };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10"><h1 className="text-4xl font-bold text-rose-400 mb-2">🧠 AI Focus Session Configurator</h1><p className="text-gray-400">Set up productive focus sessions with distraction blocking strategies.</p></header>
        <div className="space-y-6">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-rose-400">Session Setup</h2>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm text-gray-400 mb-1">Task / project name</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500" placeholder="e.g. Write Q2 report" value={form.taskName} onChange={e=>setForm({...form,taskName:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Task type</label><select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500" value={form.taskType} onChange={e=>setForm({...form,taskType:e.target.value})}>{['deep-work','creative','writing','coding','reading','problem-solving','learning'].map(t=><option key={t}>{t}</option>)}</select></div>
              <div><label className="block text-sm text-gray-400 mb-1">Estimated duration (min)</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500" placeholder="60" value={form.estimatedDuration} onChange={e=>setForm({...form,estimatedDuration:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Difficulty</label><select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500" value={form.difficulty} onChange={e=>setForm({...form,difficulty:e.target.value})}>{['easy','medium','hard','very-hard'].map(d=><option key={d}>{d}</option>)}</select></div>
              <div><label className="block text-sm text-gray-400 mb-1">Current energy</label><select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500" value={form.energyLevel} onChange={e=>setForm({...form,energyLevel:e.target.value})}>{['low','medium','high'].map(e=><option key={e}>{e}</option>)}</select></div>
              <div><label className="block text-sm text-gray-400 mb-1">Expected interruptions</label><select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500" value={form.interruptions} onChange={e=>setForm({...form,interruptions:e.target.value})}>{['none','low','moderate','high'].map(i=><option key={i}>{i}</option>)}</select></div>
              <div><label className="block text-sm text-gray-400 mb-1">Preferred method</label><select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500" value={form.preferredMethod} onChange={e=>setForm({...form,preferredMethod:e.target.value})}>{['pomodoro','time-blocking','deep-work','sport-timer','free-focus'].map(m=><option key={m}>{m}</option>)}</select></div>
              <div><label className="block text-sm text-gray-400 mb-1">Tools available</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500" placeholder="e.g. noise-cancelling headphones, notepad" value={form.tools} onChange={e=>setForm({...form,tools:e.target.value})}/></div>
            </div>
            <div><label className="block text-sm text-gray-400 mb-1">Session context / notes</label><textarea className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500" rows={2} placeholder="Any context about this focus session..." value={form.context} onChange={e=>setForm({...form,context:e.target.value})}/></div>
            <button onClick={gen} disabled={loading} className="w-full py-3 rounded-lg font-semibold bg-rose-600 hover:bg-rose-500 transition-all disabled:opacity-50">{loading?'Configuring...':'✨ Configure Session'}</button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          {output && <div className="bg-gray-800/50 border border-rose-500/30 rounded-xl p-6"><h3 className="text-lg font-semibold text-rose-400 mb-4">Focus Session Plan & Distraction Blocker</h3><div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div></div>}
        </div>
      </div>
    </div>
  );
}
