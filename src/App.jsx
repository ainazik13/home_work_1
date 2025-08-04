import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.scss'
import {Title} from "./components/Title/Title.jsx";
import {Card} from "./components/Card/Card.jsx";



const App = () => {
    return(
        <div>
            <h1 className="title">Genshin impact</h1>
            <Title/>
            <Card/>
        </div>
    )
}

export default App
