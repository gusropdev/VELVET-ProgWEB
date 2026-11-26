/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

// Página pública de entrada
router.on('/').render('pages/home').as('home')

// Autenticação — apenas visitantes não logados
router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create']).as('new_account.create')
    router.post('signup', [controllers.NewAccount, 'store']).as('new_account.store')

    router.get('login', [controllers.Session, 'create']).as('session.create')
    router.post('login', [controllers.Session, 'store']).as('session.store')
  })
  .use(middleware.guest())

// Área autenticada — requer login
router
  .group(() => {
    router.get('/dashboard', [controllers.Dashboard, 'index']).as('dashboard')
    router.post('logout', [controllers.Session, 'destroy']).as('session.destroy')

    // Perfil profissional — criação
    router.get('/profiles/create', [controllers.ProfessionalProfiles, 'create']).as('profiles.create')
    router.post('/profiles', [controllers.ProfessionalProfiles, 'store']).as('profiles.store')
  })
  .use(middleware.auth())

// Vídeos — publicação exige login (create antes de :id para garantir ordem)
router
  .group(() => {
    router.get('/videos/create', [controllers.Videos, 'create']).as('videos.create')
    router.post('/videos', [controllers.Videos, 'store']).as('videos.store')
  })
  .use(middleware.auth())

// Vídeos — feed e detalhes são públicos
router.get('/videos', [controllers.Videos, 'index']).as('videos.index')
router.get('/videos/:id', [controllers.Videos, 'show']).as('videos.show')
// Backoffice — sem proteção nesta entrega parcial
router.get('/bo/users', [controllers.BoUsers, 'index']).as('bo.users.index')
router.get('/bo/videos', [controllers.BoVideos, 'index']).as('bo.videos.index')
