const path = require('path')
const LTI = require('ltijs').Provider

// === Config LTI ===
// Usa almacenamiento en memoria (sin MongoDB)
const lti = new LTI('EXPERIENCIA_KEY', { url: false })

// Evento cuando un alumno entra desde Moodle
lti.onConnect((token, req, res) => {
  return res.sendFile(path.join(__dirname, '/public/index.html'))
})

// Endpoint para "entregar tarea"
lti.app.post('/api/entregar', async (req, res) => {
  try {
    const token = res.locals.token
    // Enviar calificación 100/100 a Moodle
    await lti.Grade.submitScore(token, {
      userId: token.user,
      scoreGiven: 100,
      scoreMaximum: 100,
      activityProgress: 'Completed',
      gradingProgress: 'FullyGraded'
    })
    res.json({ ok: true })
  } catch (err) {
    console.error('Error enviando nota:', err)
    res.status(500).json({ ok: false, error: err.message })
  }
})

// === Inicializa ===
lti.deploy({ serverless: false, port: process.env.PORT || 3000 })
