import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'remate',
  title: 'Remates',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título del Remate',
      type: 'string',
      description: 'Ej: Gran Remate de Equipamiento Gastronómico.',
      // El título lo dejamos obligatorio porque es necesario para armar el link de la web
      validation: (Rule) => Rule.required(), 
    }),
    defineField({
      name: 'slug',
      title: 'URL del Remate',
      type: 'slug',
      description: 'Apretá el botón "Generate" para crear el link automáticamente.',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Imagen de Portada',
      type: 'image',
      description: 'Esta es la foto principal que se va a ver en la página de inicio.',
      options: {
        hotspot: true, // Le permite a la secretaria recortar la foto desde el panel
      },
    }),
    defineField({
      name: 'date',
      title: 'Fecha y Horario',
      type: 'datetime',
      description: 'Opcional. ¿Cuándo se realiza?',
      options: {
        dateFormat: 'DD-MM-YYYY',
        timeFormat: 'HH:mm',
      },
    }),
    defineField({
      name: 'location',
      title: 'Dirección / Predio',
      type: 'string',
      description: 'Opcional. Ej: Av. Mitre 1234, Avellaneda.',
    }),
    defineField({
      name: 'archivoAdjunto',
      title: 'Archivo Adjunto (PDF, Word, Excel)',
      type: 'file',
      description: 'Opcional. Ideal para subir el listado completo de lotes o las bases y condiciones.',
      options: {
        accept: '.pdf,.doc,.docx,.xls,.xlsx'
      }
    }),
    defineField({
      name: 'gallery',
      title: 'Galería de Lotes',
      description: 'Opcional. Arrastrá y soltá acá todas las fotos secundarias juntas.',
      type: 'array',
      of: [{type: 'image'}],
      options: {
        layout: 'grid',
      },
    }),
    defineField({
      name: 'linkPlazaGanadera',
      title: 'Link de Plaza Ganadera',
      type: 'url',
      description: 'Opcional. El enlace externo para ir a ofertar.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'date',
      media: 'coverImage', // Ahora la miniatura del panel toma la foto de portada
    },
  },
})