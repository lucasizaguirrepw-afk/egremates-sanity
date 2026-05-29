import React from 'react'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import { media } from 'sanity-plugin-media'

// IMPORTAMOS EL LOGO DIRECTAMENTE DESDE LA RAÍZ
// @ts-ignore
import logoEg from './logo-eg.jpg'

const LogoPersonalizado = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <img 
        src={logoEg} 
        alt="Egremates Logo" 
        style={{ height: '30px', objectFit: 'contain' }} 
      />
      <span style={{ color: '#f37021', fontWeight: 'bold', fontSize: '16px', letterSpacing: '0.5px' }}>
        Panel de Gestión
      </span>
    </div>
  )
}

export default defineConfig({
  name: 'default',
  title: 'Egremates | Desarrollado por Agencia Izag', 

  projectId: 'dpgi02cy',
  dataset: 'production',

  plugins: [structureTool(), visionTool(), media()],

  schema: {
    types: schemaTypes,
  },
  
  studio: {
    components: {
      logo: LogoPersonalizado,
    }
  }
})