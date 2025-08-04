import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <div>
    <h1 class="text-3xl font-bold underline bg-amber-200">
    Hello world!
  </h1>
`

setupCounter(document.querySelector('#counter'))
