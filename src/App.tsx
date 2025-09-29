import React from 'react'
import Screen1_Load from './screens/Screen1_Load'
import Screen2_Summaries from './screens/Screen2_Summaries'
import Screen3_Feed from './screens/Screen3_Feed'
import Screen4_Article from './screens/Screen4_Article'

export default function App(){
  const [screen, setScreen] = React.useState(1);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const go = (n:number, id?:string) => { setSelectedId(id ?? null); setScreen(n); };

  return (
    <div className="app">
      <header className="app-header">
        <h1>AI Health News Curator</h1>
        <nav>
          <button onClick={() => go(1)}>Load</button>
          <button onClick={() => go(2)}>Summaries</button>
          <button onClick={() => go(3)}>Feed</button>
        </nav>
      </header>

      <main>
        {screen === 1 && <Screen1_Load onNext={() => go(2)} />}
        {screen === 2 && <Screen2_Summaries onNext={() => go(3)} onBack={() => go(1)} />}
        {screen === 3 && <Screen3_Feed onOpenArticle={(id) => go(4, id)} />}
        {screen === 4 && selectedId && <Screen4_Article id={selectedId} onBack={() => go(3)} />}
      </main>

      <footer className="app-footer">Made with ❤️</footer>
    </div>
  )
}