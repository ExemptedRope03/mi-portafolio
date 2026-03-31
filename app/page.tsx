'use client'
export default function Home() {

  const changeTheme = (theme: string) => {
    document.documentElement.setAttribute('data-theme', theme)
  }

  return(
    <>

      <div>
        <h1>
          Hola mundo
        </h1>
      </div>

      <div className="flex gap-2">
      <button onClick={() => changeTheme('dark')}>Dark</button>
      <button onClick={() => changeTheme('sunset')}>Sunset</button>
      <button onClick={() => changeTheme('default')}>Default</button>
    </div>

    </>
  );

}
