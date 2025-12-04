import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Tamagotchi } from './components/Tamagotchi.jsx'

// Buscar el contenedor del Tamagotchi
const tamagotchiContainer = document.getElementById('tamagotchi-root')
if (tamagotchiContainer) {
  createRoot(tamagotchiContainer).render(
    <StrictMode>
      <Tamagotchi />
    </StrictMode>
  )
}
