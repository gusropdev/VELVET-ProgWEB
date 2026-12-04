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

// Página inicial — redireciona para o feed de vídeos ou para o perfil profissional
router.get('/', async ({ auth, response }) => {
  const user = auth.user

  if (user) {
    await user.load('profile')

    if (user.profile) {
      return response.redirect().toRoute('dashboard')
    }
  }

  return response.redirect().toRoute('videos.index')
}).as('home')
// autenticação
router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create']).as('new_account.create')
    router.post('signup', [controllers.NewAccount, 'store']).as('new_account.store')

    router.get('login', [controllers.Session, 'create']).as('session.create')
    router.post('login', [controllers.Session, 'store']).as('session.store')
  })
  .use(middleware.guest())

// area autenticada
router
  .group(() => {
    router.get('/dashboard', [controllers.Dashboard, 'index']).as('dashboard')
    router.post('logout', [controllers.Session, 'destroy']).as('session.destroy')

    // Perfil profissional — criação
    router.get('/profiles/create', [controllers.ProfessionalProfiles, 'create']).as('profiles.create')
    router.post('/profiles', [controllers.ProfessionalProfiles, 'store']).as('profiles.store')
    router.get('/me/edit', [controllers.ProfessionalProfiles, 'edit']).as('profiles.edit')
    router.patch('/me', [controllers.ProfessionalProfiles, 'update']).as('profiles.update')
  })
  .use(middleware.auth())

// vídeos, publicação exige login
router
  .group(() => {
    router.get('/videos/create', [controllers.Videos, 'create']).as('videos.create')
    router.post('/videos', [controllers.Videos, 'store']).as('videos.store')
  })
  .use(middleware.auth())

// vídeos, feed e detalhes são públicos
router.get('/videos', [controllers.Videos, 'index']).as('videos.index')
router.get('/videos/:id', [controllers.Videos, 'show']).as('videos.show')
router.get('/profiles/:id', [controllers.ProfessionalProfiles, 'show']).as('profiles.show')


// backoffice
// Backoffice — exige login e papel de administrador
router
  .group(() => {
    router.get('/bo/users', [controllers.BoUsers, 'index']).as('bo.users.index')
    router.get('/bo/videos', [controllers.BoVideos, 'index']).as('bo.videos.index')
  })
  .use(middleware.auth())
  .use(middleware.admin())
